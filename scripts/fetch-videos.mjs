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

if (!videos.length) throw new Error("Feed returned no videos; keeping the old videos.json");

const data = { channel: "https://www.youtube.com/@Medideutschmith", updated: new Date().toISOString(), videos };
const prev = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : null;
if (prev && JSON.stringify(prev.videos) === JSON.stringify(videos)) {
  console.log(`No change (${videos.length} videos).`);
} else {
  writeFileSync(OUT, JSON.stringify(data, null, 1) + "\n");
  console.log(`Wrote ${videos.length} videos.`);
}
