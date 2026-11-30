// Per-locale app screenshots.
//
// Convention: public/shots/<locale>/<slot>.webp (see scripts/import-shots.sh).
// A slot missing for a locale falls back along FALLBACK, so a new screenshot
// only needs to be copied in; no code change.
import fs from "node:fs";
import path from "node:path";
import type { Locale } from "./locales";

export const SHOT_SLOTS = [
  "hero",
  "jar",
  "cabinet",
  "editor",
  "ritual",
  "notes",
  "weekly",
  "insights",
  "ipad",
] as const;
export type ShotSlot = (typeof SHOT_SLOTS)[number];

const FALLBACK: Record<Locale, Locale[]> = {
  "zh-Hans": ["zh-Hans"],
  "zh-Hant": ["zh-Hant", "zh-Hans"],
  en: ["en", "zh-Hans"],
  ja: ["ja", "en", "zh-Hans"],
  ko: ["ko", "en", "zh-Hans"],
};

const publicDir = path.resolve(process.cwd(), "public");

export function shot(locale: Locale, slot: ShotSlot): string {
  for (const l of FALLBACK[locale]) {
    const rel = `shots/${l}/${slot}.webp`;
    if (fs.existsSync(path.join(publicDir, rel))) return `/${rel}`;
  }
  throw new Error(`No screenshot for slot "${slot}" (locale ${locale})`);
}
