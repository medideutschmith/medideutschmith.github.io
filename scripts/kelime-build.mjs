#!/usr/bin/env node
/* Builds the word lists of the dictionary (Sözlük) from kelimeler/src/<cat>.txt into kelimeler/<cat>.json.
   Source line: "Almanca | Türkçe", "@Konu" starts a topic, "#" is a comment.
   A word already in an earlier list (A1 before A2 ... before Pflege) is skipped, so every word appears once.
   node scripts/kelime-build.mjs */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIR = path.join(ROOT, "kelimeler");
export const CATS = [
  ["a1", "A1", "Başlangıç"], ["a2", "A2", "Temel"], ["b1", "B1", "Orta"], ["b2", "B2", "İleri orta"],
  ["medizin", "Medizin", "Tıp"], ["pflege", "Pflege", "Hemşirelik ve bakım"],
];
const seen = new Set();
const out = { cats: [] };
let total = 0;
for (const [id, name, tr] of CATS) {
  const lines = fs.readFileSync(path.join(DIR, "src", id + ".txt"), "utf8").split("\n");
  const topics = [];
  let topic = null, dup = 0;
  for (const raw of lines) {
    const l = raw.trim();
    if (!l || l.startsWith("#")) continue;
    if (l.startsWith("@")) { topic = { t: l.slice(1).trim(), w: [] }; topics.push(topic); continue; }
    const [de, trw] = l.split("|").map((s) => s.trim());
    if (!de || !trw) throw new Error(`${id}: bozuk satır: ${l}`);
    const key = de.toLowerCase();
    if (seen.has(key)) { dup++; continue; }
    seen.add(key);
    topic.w.push([de, trw]);
  }
  const n = topics.reduce((a, t) => a + t.w.length, 0);
  total += n;
  const file = { id, name, tr, topics: topics.filter((t) => t.w.length) };
  fs.writeFileSync(path.join(DIR, id + ".json"), JSON.stringify(file) + "\n");
  out.cats.push({ id, name, tr, n });
  console.log(`${id}: ${n} kelime (${dup} tekrar atlandı)`);
}
out.total = total;
fs.writeFileSync(path.join(DIR, "index.json"), JSON.stringify(out) + "\n");
console.log("toplam", total);
