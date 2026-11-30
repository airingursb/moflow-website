#!/usr/bin/env node
// Turn raw app screenshots into the homepage's image slots.
//
//   node scripts/import-shots.mjs <raw-root> [locale ...]
//
// Reads <raw-root>/iphone/<locale>/<id>.png (capture.sh layout), falling back
// to <raw-root>/<locale>/<id>.png.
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
const [rawRoot, ...only] = process.argv.slice(2);
if (!rawRoot) {
  console.error("usage: node scripts/import-shots.mjs <raw-root> [locale ...]");
  process.exit(1);
}
const MAX_CROP_WIDTH = 1100;

for (const locale of only.length ? only : LOCALES) {
  const dir = [path.join(rawRoot, "iphone", locale), path.join(rawRoot, locale)].find((d) => fs.existsSync(d));
  if (!dir) continue;
  const out = path.join(root, "public/shots", locale);
  fs.mkdirSync(out, { recursive: true });
  for (const [id, slot] of Object.entries(config)) {
    if (id.startsWith("_")) continue;
    const src = ["png", "jpg", "jpeg"].map((e) => path.join(dir, `${id}.${e}`)).find((f) => fs.existsSync(f));
    if (!src) continue;
    const { width: W, height: H } = await sharp(src).metadata();
    if (slot.full > 0) {
      await sharp(src).resize({ width: Math.min(slot.full, W) }).webp({ quality: 84 }).toFile(path.join(out, `${id}.webp`));
      console.log(`${locale}/${id}.webp`);
    }
    for (const [name, [x, y, w, h]] of Object.entries(slot.crops ?? {})) {
      const box = { left: Math.round(x * W), top: Math.round(y * H), width: Math.round(w * W), height: Math.round(h * H) };
      await sharp(src)
        .extract(box)
        .resize({ width: Math.min(MAX_CROP_WIDTH, box.width) })
        .webp({ quality: 86 })
        .toFile(path.join(out, `${id}@${name}.webp`));
      console.log(`${locale}/${id}@${name}.webp`);
    }
  }
}
