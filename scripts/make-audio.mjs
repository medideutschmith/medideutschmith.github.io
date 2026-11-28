#!/usr/bin/env node
/* Makes the site's audio with ElevenLabs: natural German voices instead of the browser's robot voice.
   Key: ~/.elevenlabs_key or ELEVENLABS_API_KEY (never printed).
   Output: audio/<hash>.mp3 and audio/index.json (the list the site reads; buttons show only where a file exists).
   Resumable: files that exist are skipped. Order: listening texts, speaking models, lesson examples, idioms, terms.

   node scripts/make-audio.mjs --dry          count characters, call nothing
   node scripts/make-audio.mjs                make what is missing (stops cleanly when the quota runs out)
   node scripts/make-audio.mjs --only hoeren,lessons --budget 8000
   Voices: audio/voices.json {"female": "<voice_id>", "male": "<voice_id>"}; without it the script looks for
   native German voices in the account and the voice library (the key then needs the Voices permission). */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "audio");
const args = process.argv.slice(2);
const flag = (n) => args.includes("--" + n);
const opt = (n, d) => { const i = args.indexOf("--" + n); return i > -1 ? args[i + 1] : d; };
const DRY = flag("dry");
const ONLY = opt("only", "");
const BUDGET = +opt("budget", "1e9");
const MODEL = opt("model", "eleven_multilingual_v2");

/* same hash as app.js hk() */
function hk(t) { let h = 0x811c9dc5; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return ("0000000" + h.toString(16)).slice(-8); }

const ctx = {}; ctx.window = ctx;
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "data.js"), "utf8"), ctx);
const M = ctx.MDM;

/* jobs: { group, text, parts: [[voice, text]] } ; voice is "female" | "male" */
const jobs = [];
const add = (group, text, parts) => { if (!jobs.some((j) => j.text === text)) jobs.push({ group, text, parts }); };
const dialog = (text, first) => {
  const turns = text.split(" – ");
  const other = first === "female" ? "male" : "female";
  return turns.map((t, i) => [i % 2 ? other : first, t]);
};
const MALE_FIRST = /Ich heiße Mehmet|Achtung an Gleis|Herzlich willkommen beim Bürgeramt/;
M.EXAM.filter((e) => e.skill === "hoeren").forEach((e) => add("hoeren", e.text, dialog(e.text, MALE_FIRST.test(e.text) ? "male" : "female")));
M.EXAM.filter((e) => e.skill === "sprechen").forEach((e) => add("sprechen", e.model, dialog(e.model, MALE_FIRST.test(e.model) ? "male" : "female")));
let n = 0;
M.LESSONS.forEach((l) => l.ex.forEach((e) => add("lessons", e[0], [[n++ % 2 ? "male" : "female", e[0]]])));
M.IDIOMS.forEach((i, k) => { const t = i.de + " " + i.ex; add("idioms", t, [[k % 2 ? "male" : "female", t]]); });
M.PFLEGE.forEach((p, k) => { const t = (p.art === "pl" ? "die" : p.art) + " " + p.w + ". " + p.ex; add("pflege", t, [[k % 2 ? "female" : "male", t]]); });

const todo = jobs.filter((j) => (!ONLY || ONLY.split(",").includes(j.group)) && !fs.existsSync(path.join(OUT, hk(j.text) + ".mp3")));
const chars = (list) => list.reduce((s, j) => s + j.text.length, 0);
const byGroup = {};
todo.forEach((j) => { byGroup[j.group] = (byGroup[j.group] || 0) + j.text.length; });
console.log("missing:", todo.length, "files,", chars(todo), "characters", JSON.stringify(byGroup));

function writeIndex() {
  fs.mkdirSync(OUT, { recursive: true });
  const have = jobs.map((j) => hk(j.text)).filter((h) => fs.existsSync(path.join(OUT, h + ".mp3")));
  fs.writeFileSync(path.join(OUT, "index.json"), JSON.stringify(have) + "\n");
  return have.length;
}
if (DRY) { console.log("ready files:", writeIndex(), "/", jobs.length); process.exit(0); }

const KEY = (process.env.ELEVENLABS_API_KEY || (() => { try { return fs.readFileSync(path.join(os.homedir(), ".elevenlabs_key"), "utf8"); } catch { return ""; } })()).trim();
if (!KEY) { console.error("No ElevenLabs key: save it to ~/.elevenlabs_key"); process.exit(1); }
const api = (p, o = {}) => fetch("https://api.elevenlabs.io" + p, { ...o, headers: { "xi-api-key": KEY, "content-type": "application/json", ...(o.headers || {}) } });

async function pickVoices() {
  const vf = path.join(OUT, "voices.json");
  if (fs.existsSync(vf)) return JSON.parse(fs.readFileSync(vf, "utf8"));
  const isDe = (v) => /german|deutsch/i.test(JSON.stringify(v.labels || {}) + " " + (v.verified_languages || []).map((x) => x.language + x.accent).join(" ") + " " + v.name) || (v.verified_languages || []).some((x) => x.language === "de");
  const got = {};
  const mine = await api("/v1/voices");
  if (mine.ok) {
    for (const v of (await mine.json()).voices || []) { const g = (v.labels || {}).gender; if (isDe(v) && (g === "female" || g === "male") && !got[g]) got[g] = { id: v.voice_id, name: v.name }; }
  }
  for (const g of ["female", "male"]) {
    if (got[g]) continue;
    const r = await api(`/v1/shared-voices?page_size=30&language=de&gender=${g}&category=professional&sort=usage_character_count_1y`);
    if (!r.ok) throw new Error(`voice library: HTTP ${r.status}. Give the key the Voices permission, or write audio/voices.json`);
    const v = ((await r.json()).voices || []).find((x) => (x.accent || "").match(/standard|german|hochdeutsch/i) || x.language === "de");
    if (!v) throw new Error("no German " + g + " voice found");
    const a = await api(`/v1/voices/add/${v.public_owner_id}/${v.voice_id}`, { method: "POST", body: JSON.stringify({ new_name: v.name }) });
    if (!a.ok) throw new Error(`could not add library voice: HTTP ${a.status} ${(await a.text()).slice(0, 160)}`);
    got[g] = { id: (await a.json()).voice_id, name: v.name };
  }
  const out = { female: got.female.id, male: got.male.id, names: { female: got.female.name, male: got.male.name } };
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(vf, JSON.stringify(out, null, 2) + "\n");
  return out;
}

async function tts(voice, text, prev, next) {
  const body = { text, model_id: MODEL, voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true } };
  if (prev) body.previous_text = prev;
  if (next) body.next_text = next;
  const r = await api(`/v1/text-to-speech/${voice}?output_format=mp3_44100_128`, { method: "POST", body: JSON.stringify(body) });
  if (!r.ok) { const t = await r.text(); const e = new Error(`HTTP ${r.status} ${t.slice(0, 200)}`); e.status = r.status; e.body = t; throw e; }
  return Buffer.from(await r.arrayBuffer());
}

const V = await pickVoices();
console.log("voices:", JSON.stringify(V.names || {}));
let spent = 0, made = 0;
for (const j of todo) {
  if (spent + j.text.length > BUDGET) { console.log("budget reached"); break; }
  try {
    const bufs = [];
    for (let k = 0; k < j.parts.length; k++) {
      const [g, t] = j.parts[k];
      bufs.push(await tts(V[g], t, j.parts.length === 1 ? "" : (j.parts[k - 1] || [])[1], j.parts.length === 1 ? "" : (j.parts[k + 1] || [])[1]));
    }
    fs.mkdirSync(OUT, { recursive: true });
    fs.writeFileSync(path.join(OUT, hk(j.text) + ".mp3"), Buffer.concat(bufs));
    spent += j.text.length; made++;
    process.stdout.write(`\r${made}/${todo.length} files · ${spent} characters`);
  } catch (e) {
    console.log("\nstopped:", e.message.replace(KEY, "***"));
    if (/quota|credits|limit/i.test(e.body || "") || e.status === 401 || e.status === 429) break;
  }
}
console.log("\nready files:", writeIndex(), "/", jobs.length);
