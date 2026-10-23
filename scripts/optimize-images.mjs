// Shrinks public/images for deployment: converts every referenced photo to WebP
// (longest edge capped at 2000px), moves unreferenced files out of public/, and
// rewrites the paths in src/. Originals are kept in .image-originals/ (git/vercel-ignored).
// Usage: node scripts/optimize-images.mjs
import { readdir, readFile, writeFile, mkdir, rename, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const PUBLIC = path.resolve("public");
const IMAGES = path.join(PUBLIC, "images");
const BACKUP = path.resolve(".image-originals");
const SRC = path.resolve("src");
const MAX_EDGE = 2000;
const RASTER = /\.(png|jpe?g)$/i;

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    out.push(...(e.isDirectory() ? await walk(p) : [p]));
  }
  return out;
}

const toUrl = (file) => "/" + path.relative(PUBLIC, file).split(path.sep).join("/");

async function moveToBackup(file) {
  const dest = path.join(BACKUP, path.relative(PUBLIC, file));
  await mkdir(path.dirname(dest), { recursive: true });
  await rename(file, dest);
}

// Menu scans need crisper text; tiny badges keep detail and alpha
function qualityFor(url, width) {
  if (/\/(rasa|sva|site-plan)\//.test(url)) return 85;
  if (width <= 200) return 90;
  return 80;
}

const srcFiles = (await walk(SRC)).filter((f) => /\.(tsx?|css)$/.test(f));
const sources = new Map(await Promise.all(srcFiles.map(async (f) => [f, await readFile(f, "utf8")])));
const allSource = [...sources.values()].join("\n");

// spa.ts builds its menu paths from a template: `/images/sva/${file}.webp`
const isReferenced = (url) => allSource.includes(url) || (url.startsWith("/images/sva/") && allSource.includes("/images/sva/${file}"));

let before = 0;
let after = 0;
const converted = [];

for (const file of await walk(IMAGES)) {
  const url = toUrl(file);
  const size = (await stat(file)).size;
  before += size;

  if (!isReferenced(url) || !(RASTER.test(file) || file.endsWith(".webp"))) {
    await moveToBackup(file);
    console.log("moved out ", url);
    continue;
  }
  // Already converted on an earlier run
  if (file.endsWith(".webp")) {
    after += size;
    continue;
  }

  const img = sharp(file);
  const { width = 0, height = 0 } = await img.metadata();
  const out = file.replace(RASTER, ".webp");
  const buf = await img
    .rotate()
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true })
    .webp({ quality: qualityFor(url, width), effort: 6, smartSubsample: true })
    .toBuffer();
  await moveToBackup(file);
  await writeFile(out, buf);
  after += buf.length;
  converted.push(url);
  console.log(`${url.padEnd(70)} ${width}x${height}  ${(size / 1024).toFixed(0)}K -> ${(buf.length / 1024).toFixed(0)}K`);
}

// Rewrite references: /images/**/name.png|jpg|jpeg -> .webp
for (const [file, text] of sources) {
  const next = text
    .replace(/(\/images\/[^"'`\s)]+?)\.(png|jpe?g)\b/gi, "$1.webp")
    .replace("/images/sva/${file}.jpeg", "/images/sva/${file}.webp");
  if (next !== text) {
    await writeFile(file, next);
    console.log("rewrote   ", path.relative(process.cwd(), file));
  }
}

console.log(`\n${converted.length} images converted. public/images: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
