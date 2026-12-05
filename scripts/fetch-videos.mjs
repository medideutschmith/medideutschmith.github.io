// Fetches the latest videos of the Medideutschmit YouTube channel from its public RSS feed
// and writes them to videos.json, which the site's "Videolar" tab reads.
// Runs daily in .github/workflows/videos.yml. No API key needed. Node 18+.
import { writeFileSync, readFileSync, existsSync } from "node:fs";

const CHANNEL_ID = "UCMgMy4svNdcFMUvH-xlC2Ug";
const FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const OUT = new URL("../videos.json", import.meta.url);

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
   .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
const pick = (xml, re) => { const m = xml.match(re); return m ? decode(m[1].trim()) : ""; };

const res = await fetch(FEED, { headers: { "user-agent": "Mozilla/5.0 (videos.json updater)" } });
if (!res.ok) throw new Error(`Feed request failed: HTTP ${res.status}`);
const xml = await res.text();

const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
  const id = pick(e, /<yt:videoId>([^<]+)<\/yt:videoId>/);
  const link = pick(e, /<link rel="alternate" href="([^"]+)"/);
  return {
    id,
    title: pick(e, /<title>([\s\S]*?)<\/title>/),
    published: pick(e, /<published>([^<]+)<\/published>/),
    short: link.includes("/shorts/"),
    views: Number(pick(e, /<media:statistics views="(\d+)"/)) || 0,
  };
}).filter((v) => v.id);

// Only lesson videos: no Shorts, no live streams, nothing listed in haric-tutulan-videolar.txt.
const EXCLUDE_FILE = new URL("../haric-tutulan-videolar.txt", import.meta.url);
const excluded = existsSync(EXCLUDE_FILE)
  ? readFileSync(EXCLUDE_FILE, "utf8").split("\n").map((l) => l.replace(/#.*/, "").trim()).filter(Boolean)
  : [];
const NOT_LESSON = /canl[ıi] yay[ıi]n|livestream|live stream|streetview/i;
const lessons = videos.filter((v) => !v.short && !NOT_LESSON.test(v.title) && !excluded.includes(v.id));
videos.length = 0;
videos.push(...lessons);

if (!videos.length) throw new Error("Feed returned no videos; keeping the old videos.json");

// The feed only holds the newest 15 uploads, so keep earlier lessons from the old file
// (course series such as "Almanca A1 | Ders N" must not drop off the site).
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : null;
if (prev && Array.isArray(prev.videos)) {
  const seen = new Set(videos.map((v) => v.id));
  for (const v of prev.videos) if (!seen.has(v.id) && !excluded.includes(v.id)) videos.push(v);
}
videos.sort((a, b) => (b.published || "").localeCompare(a.published || ""));
if (videos.length > 80) videos.length = 80;

const data = { channel: "https://www.youtube.com/@Medideutschmith", updated: new Date().toISOString(), videos };
if (prev && JSON.stringify(prev.videos) === JSON.stringify(videos)) {
  console.log(`No change (${videos.length} videos).`);
} else {
  writeFileSync(OUT, JSON.stringify(data, null, 1) + "\n");
  console.log(`Wrote ${videos.length} videos.`);
}
