/* Shared code for the reading stories (okuma): data files, tokenizer, ElevenLabs audio with word timings.
   Used by scripts/hikaye-audio.mjs (command line) and scripts/hikaye-admin.mjs (local admin page).

   Data:  hikayeler/stories.json   { stories: [ { id, book, level, title, img, text: [paragraph], questions, vocab, voice? } ] }
          hikayeler/sozluk.json    { "<word form>": ["<base form>", "<Türkçe>"] }  exact form first, then lower case
   Audio: audio/hikaye/<id>.mp3 and audio/hikaye/<id>.json { v, words: [[start, end] per word token, seconds] }
   The key comes from ~/.elevenlabs_key or ELEVENLABS_API_KEY and is never printed. */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const STORIES = path.join(ROOT, "hikayeler", "stories.json");
export const SOZLUK = path.join(ROOT, "hikayeler", "sozluk.json");
export const AUDIO = path.join(ROOT, "audio", "hikaye");

/* the page splits words the same way (okuma.js WORD) */
export const WORD = /[A-Za-zÄÖÜäöüß]+/g;
export const words = (p) => p.match(WORD) || [];

export const readStories = () => JSON.parse(fs.readFileSync(STORIES, "utf8"));
export const readSozluk = () => JSON.parse(fs.readFileSync(SOZLUK, "utf8"));
export function writeJSON(file, data) {
  const tmp = file + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(data, null, 2) + "\n");
  fs.renameSync(tmp, file);
}

/* the text that is read aloud: title, then the paragraphs */
export const spoken = (s) => s.title + ".\n\n" + s.text.join("\n\n");
/* changes when the text changes, so old audio is never shown against a new text */
export const textHash = (s) => crypto.createHash("sha1").update(spoken(s)).digest("hex").slice(0, 10);

export function audioState(s) {
  const j = path.join(AUDIO, s.id + ".json");
  if (!fs.existsSync(j) || !fs.existsSync(path.join(AUDIO, s.id + ".mp3"))) return "yok";
  try { return JSON.parse(fs.readFileSync(j, "utf8")).v === textHash(s) ? "hazır" : "eski"; } catch { return "yok"; }
}

export function apiKey() {
  return (process.env.ELEVENLABS_API_KEY || (() => { try { return fs.readFileSync(path.join(os.homedir(), ".elevenlabs_key"), "utf8"); } catch { return ""; } })()).trim();
}
export function voices() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "audio", "voices.json"), "utf8"));
}

/* one call with timestamps; maps every word token of the paragraphs to its start and end time */
export async function makeAudio(s, { model = "eleven_multilingual_v2" } = {}) {
  const key = apiKey();
  if (!key) throw new Error("ElevenLabs anahtarı yok: ~/.elevenlabs_key dosyasına kaydet");
  const V = voices();
  const gender = s.voice || (["A1", "B1"].includes(s.level) ? "female" : "male");
  const text = spoken(s);
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${V[gender]}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": key, "content-type": "application/json" },
    body: JSON.stringify({ text, model_id: model, voice_settings: { stability: 0.55, similarity_boost: 0.8, style: 0.1, use_speaker_boost: true, speed: 0.92 } }),
  });
  if (!r.ok) { const t = (await r.text()).slice(0, 300).split(key).join("***"); throw new Error(`ElevenLabs HTTP ${r.status}: ${t}`); }
  const j = await r.json();
  const al = j.alignment || j.normalized_alignment;
  if (!al) throw new Error("ElevenLabs zaman bilgisi göndermedi");
  /* char offsets of word tokens inside `text` (paragraphs only, title skipped) */
  const starts = al.character_start_times_seconds, ends = al.character_end_times_seconds;
  const out = [];
  let off = s.title.length + 3;
  s.text.forEach((p) => {
    let m; const re = new RegExp(WORD.source, "g");
    while ((m = re.exec(p))) {
      const a = off + m.index, b = a + m[0].length - 1;
      out.push([+(starts[a] ?? 0).toFixed(3), +(ends[b] ?? starts[a] ?? 0).toFixed(3)]);
    }
    off += p.length + 2;
  });
  fs.mkdirSync(AUDIO, { recursive: true });
  fs.writeFileSync(path.join(AUDIO, s.id + ".mp3"), Buffer.from(j.audio_base64, "base64"));
  fs.writeFileSync(path.join(AUDIO, s.id + ".json"), JSON.stringify({ v: textHash(s), words: out }) + "\n");
  return { chars: text.length, words: out.length };
}

/* words of a story with no meaning in the dictionary */
export function missingWords(s, soz = readSozluk()) {
  const miss = new Set();
  s.text.forEach((p) => words(p).forEach((w) => { if (!soz[w] && !soz[w.toLowerCase()]) miss.add(w.toLowerCase()); }));
  return [...miss];
}
