/**
 * Downloads licensed stock photos and videos from the official Pexels API
 * into the exact paths the site uses, optimises them, and records the
 * source, photographer and licence of every file in public/ASSETS-SOURCES.json.
 *
 * Pexels License: free for commercial use, no attribution required
 * (https://www.pexels.com/license/). Still review each pick — stock imagery
 * must not be presented as the Hi Greens farm.
 *
 * Usage:
 *   PEXELS_API_KEY=xxxx npm run fetch:assets            # everything missing
 *   PEXELS_API_KEY=xxxx npm run fetch:assets -- --force # re-download all
 *   npm run fetch:assets -- --only=products/spinach
 *
 * To pin a specific photo/video, set `id` on its entry below (the number in
 * the pexels.com URL) and re-run with --only=<path>.
 * Owner-supplied images (SUPPLIED below, plus the hero png) are never touched.
 */
import sharp from "sharp";
import { mkdirSync, writeFileSync, readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const pub = join(root, "public");
const KEY = process.env.PEXELS_API_KEY || "proxy-injected"; // a network secret may supply the real header
const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.find((a) => a.startsWith("--only="))?.split("=")[1];

const photos = [
  // farm
  { path: "images/farm/farm-wide-view.jpg", q: "greenhouse farm aerial", o: "landscape", w: 2400 },
  { path: "images/farm/leafy-greens-closeup.jpg", q: "fresh lettuce leaves close up", o: "landscape", w: 2400 },
  { path: "images/farm/farm-harvesting.jpg", q: "harvesting lettuce hands", o: "landscape", w: 2000 },
  { path: "images/farm/vegetable-packing.jpg", q: "fresh vegetables crate", o: "portrait", w: 1800 },
  { path: "images/farm/seedling-trays.jpg", q: "seedling tray sprouts", o: "landscape", w: 2000 },
  { path: "images/farm/farm-sunrise.jpg", q: "sunrise over green field", o: "portrait", w: 1800 },
  { path: "images/farm/produce-hero.jpg", q: "hydroponic farm vegetables", o: "landscape", w: 2400 },
  { path: "images/farm/final-cta.jpg", q: "greenhouse plants sunlight", o: "landscape", w: 2400 },
  { path: "images/farm/pathway-home.jpg", q: "salad bowl greens kitchen", o: "portrait", w: 1600 },
  { path: "images/farm/about-approach.jpg", q: "hydroponic system plants", o: "portrait", w: 1800 },
  { path: "images/farm/order-hero.jpg", q: "fresh greens kitchen table", o: "landscape", w: 2400 },
  { path: "images/farm/contact-hero.jpg", q: "farm field evening light", o: "landscape", w: 2400 },
  // business
  { path: "images/business/business-hero.jpg", q: "restaurant kitchen fresh vegetables", o: "landscape", w: 2400 },
  { path: "images/business/pathway-business.jpg", q: "chef fresh herbs", o: "portrait", w: 1600 },
  { path: "images/business/franchise.jpg", q: "greenhouse exterior farm", o: "landscape", w: 2400 },
  // process
  { path: "images/process/harvest.jpg", q: "hydroponic plant roots", o: "landscape", w: 1600 },
  { path: "images/process/deliver.jpg", q: "vegetable box delivery", o: "landscape", w: 1600 },
  // products (portrait 4:5)
  { path: "images/products/spinach.jpg", q: "spinach leaves", o: "portrait", w: 1000, crop: [4, 5] },
  { path: "images/products/green-sorrel.jpg", q: "sorrel leaves", o: "portrait", w: 1000, crop: [4, 5] },
  { path: "images/products/bok-choy.jpg", q: "bok choy", o: "portrait", w: 1000, crop: [4, 5] },
  { path: "images/products/italian-basil.jpg", q: "basil leaves", o: "portrait", w: 1000, crop: [4, 5] },
  { path: "images/products/coriander.jpg", q: "coriander cilantro", o: "portrait", w: 1000, crop: [4, 5] },
  { path: "images/products/lettuce.jpg", q: "green lettuce head", o: "portrait", w: 1000, crop: [4, 5] },
  { path: "images/products/red-amaranthus.jpg", q: "red amaranth leaves", o: "portrait", w: 1000, crop: [4, 5] },
  { path: "images/products/purple-cabbage.jpg", q: "red cabbage", o: "portrait", w: 1000, crop: [4, 5] },
  // instagram-ready tiles (replace with real @higreenfarms photos when available)
  ...[
    "microgreens", "lettuce farm", "herbs close up", "greenhouse plants", "leafy vegetables", "basil plant",
  ].map((q, i) => ({ path: `images/instagram/farm-update-${i + 1}.jpg`, q, o: "square", w: 1000, crop: [1, 1] })),
];

const clips = [
  { path: "videos/intro-sunrise.mp4", poster: "images/video-posters/sunrise-poster.jpg", q: "sunrise farm field" },
  { path: "videos/seed-growth.mp4", poster: "images/video-posters/seed-poster.jpg", q: "seed germination timelapse" },
  { path: "videos/polyhouse.mp4", poster: null, q: "hydroponic greenhouse" },
  { path: "videos/harvesting.mp4", poster: null, q: "harvesting lettuce" },
  { path: "videos/packing.mp4", poster: null, q: "packing vegetables" },
];

const ledgerPath = join(pub, "ASSETS-SOURCES.json");
const ledger = existsSync(ledgerPath) ? JSON.parse(readFileSync(ledgerPath, "utf8")) : {};
const used = new Set(Object.values(ledger).map((e) => e.pexelsId));

async function api(url) {
  const res = await fetch(url, { headers: { Authorization: KEY } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}
async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} downloading ${url}`);
  return Buffer.from(await res.arrayBuffer());
}
// Images supplied by Hi Greens — never replaced by stock photos.
const SUPPLIED = new Set([
  "images/farm/pathway-home.jpg",
  "images/business/pathway-business.jpg",
  "images/business/b2b-supply-chef.jpg",
  "images/business/business-hero.jpg",
  "images/business/franchise.jpg",
  ...["farm-sunrise", "seedling-closeup", "hydroponic-channels", "farm-harvesting", "vegetable-packing", "greenhouse-rows", "farm-wide-view", "seedling-trays", "home-basket"].map((n) => `images/farm/${n}.jpg`),
  ...["spinach", "green-sorrel", "bok-choy", "italian-basil", "coriander", "lettuce", "red-amaranthus", "purple-cabbage"].map((n) => `images/products/${n}.jpg`),
]);
const want = (p) => !SUPPLIED.has(p) && (!only || p.includes(only)) && (force || !ledger[p]);

for (const item of photos) {
  if (!want(item.path)) continue;
  try {
    const data = item.id
      ? { photos: [await api(`https://api.pexels.com/v1/photos/${item.id}`)] }
      : await api(`https://api.pexels.com/v1/search?query=${encodeURIComponent(item.q)}&orientation=${item.o}&per_page=15`);
    const pick = data.photos.find((p) => !used.has(p.id)) ?? data.photos[0];
    if (!pick) throw new Error("no results");
    used.add(pick.id);
    const buf = await download(pick.src.original + `?auto=compress&cs=tinysrgb&w=${item.w}`);
    const out = join(pub, item.path);
    mkdirSync(dirname(out), { recursive: true });
    let img = sharp(buf).rotate();
    img = item.crop ? img.resize(item.w, Math.round((item.w * item.crop[1]) / item.crop[0]), { fit: "cover", position: "attention" }) : img.resize({ width: item.w, withoutEnlargement: true });
    await img.jpeg({ quality: 80, mozjpeg: true, progressive: true }).toFile(out);
    ledger[item.path] = { pexelsId: pick.id, url: pick.url, photographer: pick.photographer, photographerUrl: pick.photographer_url, alt: pick.alt, licence: "Pexels License — https://www.pexels.com/license/", fetched: new Date().toISOString().slice(0, 10) };
    console.log("✓", item.path, "←", pick.url);
  } catch (e) {
    console.error("✗", item.path, e.message);
  }
}

for (const c of clips) {
  if (!want(c.path)) continue;
  try {
    const data = c.id
      ? { videos: [await api(`https://api.pexels.com/videos/videos/${c.id}`)] }
      : await api(`https://api.pexels.com/videos/search?query=${encodeURIComponent(c.q)}&orientation=landscape&per_page=15`);
    const video = data.videos.find((v) => !used.has(v.id) && v.duration >= 6 && v.width >= 1280) ?? data.videos[0];
    if (!video) throw new Error("no results");
    used.add(video.id);
    // Prefer a ≤1920px H.264 rendition to keep the file light.
    const files = video.video_files.filter((f) => f.file_type === "video/mp4" && f.width && f.width <= 1920).sort((a, b) => b.width - a.width);
    const file = files[0] ?? video.video_files[0];
    const buf = await download(file.link);
    const out = join(pub, c.path);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, buf);
    if (c.poster) {
    const poster = await download(video.image);
    await sharp(poster).resize({ width: 1920, withoutEnlargement: true }).jpeg({ quality: 78, mozjpeg: true }).toFile(join(pub, c.poster));
    }
    ledger[c.path] = { pexelsId: video.id, url: video.url, photographer: video.user?.name, photographerUrl: video.user?.url, width: file.width, height: file.height, sizeMB: +(statSync(out).size / 1e6).toFixed(1), licence: "Pexels License — https://www.pexels.com/license/", fetched: new Date().toISOString().slice(0, 10) };
    console.log("✓", c.path, `${file.width}x${file.height}`, ledger[c.path].sizeMB + "MB", "←", video.url);
  } catch (e) {
    console.error("✗", c.path, e.message);
  }
}

writeFileSync(ledgerPath, JSON.stringify(ledger, null, 2) + "\n");
console.log(`\nRecorded ${Object.keys(ledger).length} sources in public/ASSETS-SOURCES.json`);
