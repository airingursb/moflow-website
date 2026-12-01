#!/usr/bin/env node
// Turn raw app screenshots into the homepage's image slots.
//
//   node scripts/import-shots.mjs <raw-root> [--ids a,b] [locale ...]
//
// Reads <raw-root>/<device>/<locale>/<src|id>.png (capture.sh layout; device is
// "iphone" unless the slot says otherwise, e.g. fold -> ipad), falling back to
// <raw-root>/<locale>/<id>.png. --ids limits the run to some slots.
// <raw-root>/[iphone/]<locale>/<id>.png  ->  public/shots/<locale>/<id>.webp        (full screen, if configured)
//                                   public/shots/<locale>/<id>@<crop>.webp (each crop)
// Slots and crop boxes live in src/i18n/shots.json. A locale without a given
// shot falls back at build time (see src/i18n/shots.ts), so partial sets are fine.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(fs.readFileSync(path.join(root, "src/i18n/shots.json"), "utf8"));
const LOCALES = ["zh-Hans", "zh-Hant", "en", "ja", "ko"];
const args = process.argv.slice(2);
const idsAt = args.indexOf("--ids");
const ids = idsAt >= 0 ? args.splice(idsAt, 2)[1].split(",") : null;
const [rawRoot, ...only] = args;
if (!rawRoot) {
  console.error("usage: node scripts/import-shots.mjs <raw-root> [locale ...]");
  process.exit(1);
}
const MAX_CROP_WIDTH = 1100;

async function trimToDark(src, box) {
  const { data, info } = await sharp(src).extract(box).greyscale().raw().toBuffer({ resolveWithObject: true });
  let x0 = info.width, y0 = info.height, x1 = -1, y1 = -1;
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[y * info.width + x] < 110) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  if (x1 < 0) return box;
  return { left: box.left + x0, top: box.top + y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}

for (const locale of only.length ? only : LOCALES) {
  const out = path.join(root, "public/shots", locale);
  fs.mkdirSync(out, { recursive: true });
  for (const [id, slot] of Object.entries(config)) {
    if (id.startsWith("_") || (ids && !ids.includes(id))) continue;
    const dirs = [path.join(rawRoot, slot.device ?? "iphone", locale), path.join(rawRoot, locale)];
    const name = slot.src ?? id;
    const src = dirs.flatMap((d) => ["png", "jpg", "jpeg"].map((e) => path.join(d, `${name}.${e}`))).find((f) => fs.existsSync(f));
    if (!src) continue;
    const { width: W, height: H } = await sharp(src).metadata();
    if (slot.full > 0) {
      await sharp(src).resize({ width: Math.min(slot.full, W) }).webp({ quality: 84 }).toFile(path.join(out, `${id}.webp`));
      console.log(`${locale}/${id}.webp`);
    }
    for (const [name, [x, y, w, h]] of Object.entries(slot.crops ?? {})) {
      let box = { left: Math.round(x * W), top: Math.round(y * H), width: Math.round(w * W), height: Math.round(h * H) };
      // "dark": shrink the box to the dark element inside it (e.g. a toast pill whose width varies by language).
      if (slot.trim?.[name] === "dark") box = await trimToDark(src, box);
      await sharp(src)
        .extract(box)
        .resize({ width: Math.min(MAX_CROP_WIDTH, box.width) })
        .webp({ quality: 86 })
        .toFile(path.join(out, `${id}@${name}.webp`));
      console.log(`${locale}/${id}@${name}.webp`);
    }
  }
}
