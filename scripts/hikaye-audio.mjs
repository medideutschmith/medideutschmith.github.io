#!/usr/bin/env node
/* Makes the read-aloud audio of the reading stories with ElevenLabs (with word timings for highlighting).
   node scripts/hikaye-audio.mjs           make what is missing or out of date
   node scripts/hikaye-audio.mjs --dry     only list
   node scripts/hikaye-audio.mjs band07-03 only these ids (made again even if ready) */
import { readStories, readSozluk, audioState, makeAudio, missingWords, spoken } from "./hikaye-lib.mjs";

const args = process.argv.slice(2);
const DRY = args.includes("--dry");
const ids = args.filter((a) => !a.startsWith("--"));
const soz = readSozluk();
const all = readStories().stories;
const todo = all.filter((s) => (ids.length ? ids.includes(s.id) : audioState(s) !== "hazır"));
all.forEach((s) => { const m = missingWords(s, soz); if (m.length) console.log(`${s.id}: sözlükte eksik ${m.length} kelime: ${m.join(", ")}`); });
console.log(`ses: ${todo.length} hikaye, ${todo.reduce((n, s) => n + spoken(s).length, 0)} karakter`);
if (DRY) process.exit(0);
for (const s of todo) {
  try { const r = await makeAudio(s); console.log(`${s.id}: hazır (${r.chars} karakter, ${r.words} kelime)`); }
  catch (e) { console.log(`${s.id}: durdu: ${e.message}`); if (/401|402|429|quota|credit/i.test(e.message)) break; }
}
