#!/usr/bin/env node
/* Reads every dictionary word aloud with ElevenLabs. Words go in groups of 50 per call ("der Mann.\ndie Frau.\n...");
   the character timings cut each word out of its group, so one mp3 per group plays any single word.
   Out: audio/kelime/<cat>-<n>.mp3 and kelimeler/ses-<cat>.json { g: [hash per group], w: { "<Almanca>": [group, start, end] } }
   node scripts/kelime-audio.mjs            all missing or changed groups
   node scripts/kelime-audio.mjs --dry      only count
   node scripts/kelime-audio.mjs a1 pflege  only these lists */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { ROOT, apiKey, voices } from "./hikaye-lib.mjs";

const CATS = ["a1", "a2", "b1", "b2", "medizin", "pflege"];
const SIZE = 50;
const args = process.argv.slice(2);
const DRY = args.includes("--dry");
const only = args.filter((a) => !a.startsWith("--"));
const OUT = path.join(ROOT, "audio", "kelime");
const key = apiKey();
if (!key && !DRY) { console.log("ElevenLabs anahtarı yok"); process.exit(1); }
const voice = voices().female;
const hash = (s) => crypto.createHash("sha1").update(voice + "|" + s).digest("hex").slice(0, 10);

async function say(text) {
  for (let tryNo = 1; ; tryNo++) {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}/with-timestamps?output_format=mp3_44100_64`, {
      method: "POST",
      headers: { "xi-api-key": key, "content-type": "application/json" },
      body: JSON.stringify({ text, model_id: "eleven_multilingual_v2", language_code: "de",
        voice_settings: { stability: 0.7, similarity_boost: 0.8, style: 0, use_speaker_boost: true, speed: 0.9 } }),
    });
    if (r.ok) return r.json();
    const t = (await r.text()).slice(0, 300).split(key).join("***");
    if (tryNo < 4 && (r.status === 429 || r.status >= 500)) { await new Promise((ok) => setTimeout(ok, 4000 * tryNo)); continue; }
    throw new Error(`ElevenLabs HTTP ${r.status}: ${t}`);
  }
}

fs.mkdirSync(OUT, { recursive: true });
let chars = 0, made = 0;
for (const id of CATS.filter((c) => !only.length || only.includes(c))) {
  const list = JSON.parse(fs.readFileSync(path.join(ROOT, "kelimeler", id + ".json"), "utf8"));
  const words = list.topics.flatMap((t) => t.w.map((w) => w[0]));
  const sesFile = path.join(ROOT, "kelimeler", `ses-${id}.json`);
  const old = fs.existsSync(sesFile) ? JSON.parse(fs.readFileSync(sesFile, "utf8")) : { g: [], w: {} };
  const ses = { g: [], w: {} };
  const groups = [];
  for (let i = 0; i < words.length; i += SIZE) groups.push(words.slice(i, i + SIZE));
  const jobs = groups.map((g, n) => ({ g, n, text: g.map((w) => w + ".").join("\n"), file: path.join(OUT, `${id}-${n}.mp3`) }));
  for (const j of jobs) {
    j.h = hash(j.text);
    j.keep = old.g[j.n] === j.h && fs.existsSync(j.file);
    if (j.keep) j.g.forEach((w) => { if (old.w[w]) ses.w[w] = old.w[w]; });
  }
  const todo = jobs.filter((j) => !j.keep);
  chars += todo.reduce((a, j) => a + j.text.length, 0);
  if (DRY) { console.log(`${id}: ${groups.length} grup, ${todo.length} yapılacak`); continue; }
  let stop = null;
  /* three calls at a time */
  for (let i = 0; i < todo.length && !stop; i += 3) {
    await Promise.all(todo.slice(i, i + 3).map(async (j) => {
      try {
        const r = await say(j.text);
        const al = r.alignment;
        if (!al || al.characters.length !== j.text.length) throw new Error("zaman bilgisi metinle uyuşmuyor");
        let off = 0;
        j.g.forEach((w) => {
          const a = off, b = off + w.length - 1;
          ses.w[w] = [j.n, +al.character_start_times_seconds[a].toFixed(3), +al.character_end_times_seconds[b].toFixed(3)];
          off += w.length + 2;
        });
        fs.writeFileSync(j.file, Buffer.from(r.audio_base64, "base64"));
        ses.g[j.n] = j.h; made++;
      } catch (e) { stop = e; }
    }));
  }
  for (const j of jobs) if (j.keep) ses.g[j.n] = j.h;
  for (let n = 0; n < jobs.length; n++) if (ses.g[n] == null) ses.g[n] = "";
  /* stale groups of a shorter list */
  fs.readdirSync(OUT).filter((f) => f.startsWith(id + "-") && +f.slice(id.length + 1, -4) >= jobs.length).forEach((f) => fs.rmSync(path.join(OUT, f)));
  fs.writeFileSync(sesFile, JSON.stringify(ses) + "\n");
  console.log(`${id}: ${Object.keys(ses.w).length}/${words.length} kelime sesli`);
  if (stop) { console.log("durdu:", stop.message); process.exit(1); }
}
console.log(DRY ? `toplam ${chars} karakter` : `${made} grup üretildi, ${chars} karakter`);
