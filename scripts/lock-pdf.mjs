#!/usr/bin/env node
/* Locks a PDF with a code so it can live in the public repo.
   The PDF is encrypted with AES-256-GCM; the key comes from the code via PBKDF2-SHA256.
   Only the encrypted file (pdf/<slug>.enc) and its salt/iv (pdf/locks.json) are published.
   The code itself is never written to the repo: keep it outside (the script prints it once).

   node scripts/lock-pdf.mjs <file.pdf> <slug> "<Title>" <PREFIX> [code]
     slug    file name on the site, e.g. gunluk-almanca
     PREFIX  start of the code, tells the page which PDF it opens, e.g. GUNLUK
     code    optional; without it a new random code is made (PREFIX-XXXX-XXXX)
   Re-running for the same slug replaces the file and the old code stops working. */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "pdf");
const ITER = 600000;
const [src, slug, title, prefixArg, codeArg] = process.argv.slice(2);
if (!src || !slug || !title || !prefixArg) {
  console.error('usage: node scripts/lock-pdf.mjs <file.pdf> <slug> "<Title>" <PREFIX> [code]');
  process.exit(1);
}
const PREFIX = prefixArg.toUpperCase().replace(/[^A-Z0-9]/g, "");
const ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; /* no 0/O, 1/I */
const rand = (n) => Array.from(crypto.randomBytes(n), (b) => ABC[b % 32]).join("");
const code = codeArg || `${PREFIX}-${rand(4)}-${rand(4)}`;
/* the page normalises the same way: upper case, letters and digits only */
const norm = code.toUpperCase().replace(/[^A-Z0-9]/g, "");
if (!norm.startsWith(PREFIX)) { console.error("code must start with " + PREFIX); process.exit(1); }

const data = fs.readFileSync(src);
if (data.subarray(0, 5).toString() !== "%PDF-") { console.error("not a PDF: " + src); process.exit(1); }
const salt = crypto.randomBytes(16);
const iv = crypto.randomBytes(12);
const key = crypto.pbkdf2Sync(norm, salt, ITER, 32, "sha256");
const c = crypto.createCipheriv("aes-256-gcm", key, iv);
const enc = Buffer.concat([c.update(data), c.final(), c.getAuthTag()]); /* WebCrypto wants tag at the end */

fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, slug + ".enc"), enc);
const lf = path.join(OUT, "locks.json");
const locks = fs.existsSync(lf) ? JSON.parse(fs.readFileSync(lf, "utf8")) : {};
for (const k of Object.keys(locks)) if (locks[k].prefix === PREFIX && k !== slug) { console.error(`prefix ${PREFIX} already used by ${k}`); process.exit(1); }
locks[slug] = {
  title, prefix: PREFIX, file: `pdf/${slug}.enc`, name: path.basename(src).replace(/\s+/g, "_"),
  size: data.length, iter: ITER, salt: salt.toString("base64"), iv: iv.toString("base64"),
  v: Date.now().toString(36),
};
fs.writeFileSync(lf, JSON.stringify(locks, null, 2) + "\n");
console.log(`${slug}: ${(data.length / 1048576).toFixed(1)} MB locked`);
console.log("CODE " + code);
