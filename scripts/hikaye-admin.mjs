#!/usr/bin/env node
/* Hikaye yöneticisi: add and edit reading stories, word meanings, questions and audio, then publish.
   Runs only on this computer (127.0.0.1). Visitors of the site cannot reach it: the site is static,
   and changes go live only through "Siteye yayınla" (git commit + push with this computer's GitHub login).

   node scripts/hikaye-admin.mjs            opens http://127.0.0.1:4848/admin
   The same server also shows the site itself, so a story can be previewed before it is published. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { execFile } from "node:child_process";
import { ROOT, STORIES, SOZLUK, readStories, readSozluk, writeJSON, audioState, makeAudio, missingWords } from "./hikaye-lib.mjs";

const PORT = +(process.env.PORT || 4848);
const ORIGIN = `http://127.0.0.1:${PORT}`;
const ADMIN = path.join(ROOT, "scripts", "hikaye-admin.html");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json; charset=utf-8", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp3": "audio/mpeg", ".mp4": "video/mp4", ".ico": "image/x-icon", ".pdf": "application/pdf" };
const ID = /^[a-z0-9][a-z0-9-]{1,60}$/;
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];

const send = (res, code, body, type = "application/json; charset=utf-8") => {
  res.writeHead(code, { "content-type": type, "cache-control": "no-store", "x-content-type-options": "nosniff" });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};
const body = (req, max = 12e6) => new Promise((ok, no) => {
  let n = 0; const parts = [];
  req.on("data", (c) => { n += c.length; if (n > max) { no(new Error("çok büyük")); req.destroy(); } else parts.push(c); });
  req.on("end", () => { try { ok(JSON.parse(Buffer.concat(parts).toString("utf8") || "{}")); } catch { no(new Error("bozuk JSON")); } });
});
const git = (args) => new Promise((ok) => execFile("git", args, { cwd: ROOT }, (e, out, err) => ok({ code: e ? e.code || 1 : 0, out: (out + err).trim() })));

function clean(s) {
  const str = (v, max = 4000) => String(v ?? "").trim().slice(0, max);
  if (!ID.test(s.id || "")) throw new Error("Kimlik (ID) sadece küçük harf, rakam ve tire olabilir.");
  if (!LEVELS.includes(s.level)) throw new Error("Seviye seç.");
  const text = (Array.isArray(s.text) ? s.text : []).map((p) => str(p)).filter(Boolean);
  if (!str(s.title) || !text.length) throw new Error("Başlık ve metin gerekli.");
  const questions = (s.questions || []).map((q, i) => {
    const n = `Soru ${i + 1}: `;
    const o = (q.o || []).map((x) => str(x, 300)).filter(Boolean);
    if (!str(q.q, 500)) throw new Error(n + "soru metni boş.");
    if (q.t === "mc") { if (o.length < 2) throw new Error(n + "en az 2 seçenek gerekli."); if (!(q.a >= 0 && q.a < o.length)) throw new Error(n + "doğru seçeneği işaretle."); return { t: "mc", q: str(q.q, 500), o, a: +q.a }; }
    if (q.t === "tf") return { t: "tf", q: str(q.q, 500), a: !!q.a, ...(str(q.why, 500) ? { why: str(q.why, 500) } : {}) };
    if (q.t === "order") {
      const a = (q.a || []).map(Number);
      if (o.length < 2 || a.length !== o.length || [...a].sort().join() !== o.map((_, k) => k + 1).join()) throw new Error(n + "her olaya farklı bir sıra numarası ver.");
      return { t: "order", q: str(q.q, 500) || "Nummeriere die Ereignisse.", o, a };
    }
    if (q.t === "open") { if (!str(q.a, 500)) throw new Error(n + "örnek cevap yaz."); return { t: "open", q: str(q.q, 500), a: str(q.a, 500) }; }
    throw new Error(n + "türü bilinmiyor.");
  });
  const vocab = (s.vocab || []).map((v) => [str(v[0], 120), str(v[1], 300), str(v[2], 200)]).filter((v) => v[0]);
  const out = { id: s.id, book: str(s.book, 120), level: s.level, title: str(s.title, 160), img: str(s.img, 200), text, questions, vocab };
  if (s.voice === "female" || s.voice === "male") out.voice = s.voice;
  return out;
}

async function api(req, res, url) {
  /* only this page may change data (blocks other websites and DNS rebinding) */
  if (req.method !== "GET" && req.headers.origin !== ORIGIN) return send(res, 403, { error: "izin yok" });
  const parts = url.pathname.split("/").filter(Boolean); /* api, x, id */
  const data = readStories();
  const find = (id) => data.stories.findIndex((s) => s.id === id);

  if (req.method === "GET" && parts[1] === "data") {
    const soz = readSozluk();
    return send(res, 200, { stories: data.stories.map((s) => ({ ...s, audio: audioState(s), missing: missingWords(s, soz) })), sozluk: soz });
  }
  if (req.method === "POST" && parts[1] === "story") {
    const b = await body(req);
    const s = clean(b.story || {});
    const i = find(s.id);
    if (b.isNew && i > -1) throw new Error("Bu kimlik (ID) zaten var: " + s.id);
    if (i > -1) data.stories[i] = s; else data.stories.push(s);
    writeJSON(STORIES, data);
    if (b.words && typeof b.words === "object") {
      const soz = readSozluk();
      for (const [k, v] of Object.entries(b.words)) {
        const key = String(k).trim().slice(0, 60), base = String(v?.[0] ?? "").trim().slice(0, 120), tr = String(v?.[1] ?? "").trim().slice(0, 300);
        if (!key || !/^[A-Za-zÄÖÜäöüß]+$/.test(key)) continue;
        if (tr) soz[key] = [base || key, tr]; else delete soz[key];
      }
      /* one word per line keeps the file short and its git diffs readable */
      const rows = Object.entries(soz).sort((a, b) => a[0].localeCompare(b[0], "de")).map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)}`);
      fs.writeFileSync(SOZLUK + ".tmp", "{\n" + rows.join(",\n") + "\n}\n"); fs.renameSync(SOZLUK + ".tmp", SOZLUK);
    }
    return send(res, 200, { ok: true, audio: audioState(s), missing: missingWords(s) });
  }
  if (req.method === "POST" && parts[1] === "move") {
    const b = await body(req); const i = find(b.id), j = i + (b.dir < 0 ? -1 : 1);
    if (i < 0 || j < 0 || j >= data.stories.length) return send(res, 200, { ok: true });
    [data.stories[i], data.stories[j]] = [data.stories[j], data.stories[i]];
    writeJSON(STORIES, data); return send(res, 200, { ok: true });
  }
  if (req.method === "DELETE" && parts[1] === "story" && ID.test(parts[2] || "")) {
    const i = find(parts[2]); if (i < 0) return send(res, 404, { error: "yok" });
    data.stories.splice(i, 1); writeJSON(STORIES, data);
    for (const f of [`audio/hikaye/${parts[2]}.mp3`, `audio/hikaye/${parts[2]}.json`, `hikayeler/img/${parts[2]}.jpg`]) fs.rmSync(path.join(ROOT, f), { force: true });
    return send(res, 200, { ok: true });
  }
  if (req.method === "POST" && parts[1] === "image" && ID.test(parts[2] || "")) {
    const b = await body(req);
    const buf = Buffer.from(String(b.data || "").replace(/^data:image\/jpeg;base64,/, ""), "base64");
    if (buf[0] !== 0xff || buf[1] !== 0xd8) throw new Error("Resim JPG olmalı.");
    const rel = `hikayeler/img/${parts[2]}.jpg`;
    fs.mkdirSync(path.join(ROOT, "hikayeler", "img"), { recursive: true });
    fs.writeFileSync(path.join(ROOT, rel), buf);
    return send(res, 200, { ok: true, img: rel });
  }
  if (req.method === "POST" && parts[1] === "audio" && ID.test(parts[2] || "")) {
    const s = data.stories[find(parts[2])]; if (!s) return send(res, 404, { error: "Önce hikayeyi kaydet." });
    const r = await makeAudio(s);
    return send(res, 200, { ok: true, ...r, audio: audioState(s) });
  }
  if (req.method === "POST" && parts[1] === "publish") {
    const paths = ["hikayeler", "audio/hikaye"];
    let r = await git(["add", "-A", "--", ...paths]);
    if (r.code) return send(res, 500, { error: r.out });
    const st = await git(["diff", "--cached", "--name-only", "--", ...paths]);
    if (!st.out) return send(res, 200, { ok: true, out: "Yayınlanacak yeni değişiklik yok." });
    r = await git(["-c", "user.name=pflegedeutschh-sys", "-c", "user.email=pflegedeutschh-sys@users.noreply.github.com", "commit", "-m", "Update reading stories\n\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>", "--", ...paths]);
    if (r.code) return send(res, 500, { error: r.out });
    r = await git(["push"]);
    if (r.code) return send(res, 500, { error: "Kaydedildi ama gönderilemedi: " + r.out });
    return send(res, 200, { ok: true, out: "Yayınlandı. Değişen dosyalar: " + st.out.split("\n").length + ". Site 1–2 dakika içinde güncellenir." });
  }
  return send(res, 404, { error: "yok" });
}

const server = http.createServer(async (req, res) => {
  try {
    const host = (req.headers.host || "").split(":")[0];
    if (host !== "127.0.0.1" && host !== "localhost") return send(res, 403, "forbidden", "text/plain");
    const url = new URL(req.url, ORIGIN);
    if (url.pathname.startsWith("/api/")) return await api(req, res, url);
    if (url.pathname === "/" || url.pathname === "/admin") return send(res, 200, fs.readFileSync(ADMIN), TYPES[".html"]);
    /* the site itself, read-only, for previews */
    const file = path.normalize(path.join(ROOT, decodeURIComponent(url.pathname)));
    if (!file.startsWith(ROOT + path.sep) || /[\\/]\.(git|claude)([\\/]|$)/.test(file) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return send(res, 404, "yok", "text/plain");
    send(res, 200, fs.readFileSync(file), TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
  } catch (e) {
    send(res, 400, { error: String(e.message || e) });
  }
});
server.listen(PORT, "127.0.0.1", () => {
  console.log(`Hikaye yöneticisi açık: ${ORIGIN}/admin  (kapatmak için bu pencerede Ctrl+C)`);
  if (!process.argv.includes("--no-open")) execFile("open", [`${ORIGIN}/admin`], () => {});
});
