#!/usr/bin/env node
// Split the marketing copy file (one object keyed by locale) into
// src/content/landing/<locale>.json, which the homepage reads.
//
//   node scripts/import-copy.mjs path/to/website.json
//
// Site chrome strings (nav, footer, download band, alt text) live in
// src/content/ui/<locale>.json and are edited by hand.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LOCALES = ["zh-Hans", "zh-Hant", "en", "ja", "ko"];
const src = process.argv[2];
if (!src) {
  console.error("usage: node scripts/import-copy.mjs <website.json>");
  process.exit(1);
}
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const all = JSON.parse(fs.readFileSync(src, "utf8"));
for (const locale of LOCALES) {
  if (!all[locale]) throw new Error(`missing locale ${locale} in ${src}`);
  const out = path.join(root, "src/content/landing", `${locale}.json`);
  fs.writeFileSync(out, JSON.stringify(all[locale], null, 2) + "\n");
  console.log(path.relative(root, out));
}
