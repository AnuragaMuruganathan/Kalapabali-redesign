// Downloads the original kalapabali.com imagery (full-size, not thumbnails)
// into public/images/<page>/ and writes a manifest with pixel dimensions.
// Usage: node scripts/fetch-assets.mjs [htmlOutDir]
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ORIGIN = "https://www.kalapabali.com";
const OUT = path.resolve("public/images");
const HTML_OUT = process.argv[2] ? path.resolve(process.argv[2]) : null;
const UA = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" };

const PAGES = {
  home: "/",
  "stay/vana": "/house/vana/",
  "stay/shambala": "/house/shambala/",
  "stay/samsara": "/house/samsara/",
  "stay/kama": "/house/kama/",
  "stay/joglo": "/house/joglo/",
  "stay/peranakan": "/house/peranakan/",
  "stay/tekuklulang": "/house/tekuklulang/",
  "stay/limasan": "/house/limasan/",
  "stay/moksa": "/house/moksa/",
  "stay/deluxe": "/house/deluxe/",
  rasa: "/menu/rasa-restaurant/",
  sva: "/menu/sva/",
  yoga: "/menu/yoga/",
  "packages/yoga": "/packages/yoga/",
  "packages/surfing": "/packages/surfing/",
  "packages/honeymoon": "/packages/honeymoon/",
  "packages/family-and-friends": "/packages/family-and-friends/",
  "packages/balinese-ritual": "/packages/balinese-ritual/",
  "site-plan": "/site-plan/",
};

const IMG_RE =
  /https?:\/\/www\.kalapabali\.com\/wp-content\/uploads\/(?!bfi_thumb|mk_assets|smile_fonts)[^"'\s)<>]+?\.(?:jpe?g|png|webp|gif)/gi;

const exists = (p) => access(p).then(() => true, () => false);

async function get(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: UA });
      if (res.ok) return res;
    } catch {}
  }
  return null;
}

const manifest = {};
const seen = new Map(); // full-size url -> local path (first page wins)

for (const [key, route] of Object.entries(PAGES)) {
  const res = await get(ORIGIN + route);
  if (!res) {
    console.warn("page failed", route);
    continue;
  }
  const html = await res.text();
  if (HTML_OUT) {
    await mkdir(HTML_OUT, { recursive: true });
    await writeFile(path.join(HTML_OUT, key.replace(/\//g, "__") + ".html"), html);
  }
  const urls = [
    ...new Set(
      [...html.matchAll(IMG_RE)].map((m) =>
        m[0].replace(/^http:/, "https:").replace(/-\d+x\d+(\.\w+)$/, "$1"),
      ),
    ),
  ];
  manifest[key] = [];
  await mkdir(path.join(OUT, key), { recursive: true });
  for (const url of urls) {
    if (seen.has(url)) {
      manifest[key].push(seen.get(url));
      continue;
    }
    const file = path.join(OUT, key, path.basename(url).toLowerCase());
    if (!(await exists(file))) {
      const img = await get(url);
      if (!img) {
        console.warn("  image failed", url);
        continue;
      }
      await writeFile(file, Buffer.from(await img.arrayBuffer()));
    }
    let meta = {};
    try {
      meta = await sharp(file).metadata();
    } catch {}
    const entry = {
      src: "/images/" + path.relative(OUT, file).replace(/\\/g, "/"),
      width: meta.width ?? 0,
      height: meta.height ?? 0,
      from: url,
    };
    seen.set(url, entry);
    manifest[key].push(entry);
  }
  console.log(key.padEnd(30), manifest[key].length, "images");
}

await writeFile(path.join(OUT, "manifest.json"), JSON.stringify(manifest, null, 2));
console.log("done");
