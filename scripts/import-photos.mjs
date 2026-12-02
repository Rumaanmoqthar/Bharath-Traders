#!/usr/bin/env node
// Turn raw phone photos into web-ready product images.
//
//   node scripts/import-photos.mjs <folder-of-photos>            product photos
//   node scripts/import-photos.mjs <folder-of-photos> --awards   founder award photos
//
// Product photos must be named after the product id in lib/products.js (e.g. acc-cement.jpg).
// Each one is cropped to 4:3, resized to 1200×900, saved as WebP in
// public/products/<category-slug>/<id>.webp, and its `image` field in lib/products.js is filled in.
// Award photos keep their file name and go to public/founder/awards/.

import { readdir, mkdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const PRODUCTS_FILE = path.join(ROOT, "lib/products.js");
const PHOTO_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"]);
const WIDTH = 1200;
const HEIGHT = 900;
const QUALITY = 75; // matches Next.js 16's default `images.qualities`

const [inputDir, flag] = process.argv.slice(2);
if (!inputDir) {
  console.error("Usage: node scripts/import-photos.mjs <folder-of-photos> [--awards]");
  process.exit(1);
}

async function convert(src, dest) {
  await mkdir(path.dirname(dest), { recursive: true });
  await sharp(src)
    .rotate() // respect the phone's orientation
    .resize(WIDTH, HEIGHT, { fit: "cover", position: sharp.strategy.attention })
    .webp({ quality: QUALITY })
    .toFile(dest);
  return (await stat(dest)).size;
}

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

const files = (await readdir(inputDir)).filter((f) => PHOTO_EXT.has(path.extname(f).toLowerCase()));
const skipped = (await readdir(inputDir)).filter((f) => /\.(heic|heif)$/i.test(f));
if (skipped.length) {
  console.warn(`Skipped ${skipped.length} HEIC photo(s). Export them as JPG first: ${skipped.join(", ")}`);
}

if (flag === "--awards") {
  for (const file of files) {
    const name = path.basename(file, path.extname(file)).toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const dest = path.join(ROOT, "public/founder/awards", `${name}.webp`);
    const size = await convert(path.join(inputDir, file), dest);
    console.log(`✓ ${file} → /founder/awards/${name}.webp (${kb(size)})`);
  }
  console.log("\nAdd each award to ACHIEVEMENTS in lib/founder.js.");
  process.exit(0);
}

const { PRODUCTS, CATEGORIES } = await import(PRODUCTS_FILE);
const slugOf = Object.fromEntries(CATEGORIES.map((c) => [c.name, c.slug]));
const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
let source = await readFile(PRODUCTS_FILE, "utf8");

for (const file of files) {
  const id = path.basename(file, path.extname(file)).toLowerCase();
  const product = byId[id];
  if (!product) {
    console.warn(`✗ ${file}: no product with id "${id}" in lib/products.js`);
    continue;
  }
  const publicPath = `/products/${slugOf[product.category]}/${id}.webp`;
  const size = await convert(path.join(inputDir, file), path.join(ROOT, "public", publicPath));
  // Fill in the image field on this product's line.
  source = source.replace(
    new RegExp(`(\\{ id: "${id}",[^\\n]*?image: )(null|"[^"]*")`),
    `$1"${publicPath}"`
  );
  byId[id] = { ...product, image: publicPath };
  console.log(`✓ ${file} → ${publicPath} (${kb(size)})`);
}

await writeFile(PRODUCTS_FILE, source);

const missing = Object.values(byId).filter((p) => !p.image);
console.log(`\n${PRODUCTS.length - missing.length} of ${PRODUCTS.length} products have a photo.`);
if (missing.length) {
  console.log("Still missing:");
  for (const p of missing) console.log(`  ${p.id}.jpg  (${p.name})`);
}
