#!/usr/bin/env bash
# Convert raw app screenshots into the site's per-locale webp slots.
#
#   scripts/import-shots.sh <src-dir> <locale>
#
# <src-dir> holds PNG/JPG files named by slot key (hero.png, jar.png, ...).
# <locale> is one of: zh-Hans zh-Hant en ja ko.
# Output: public/shots/<locale>/<key>.webp
#
# Slot keys used by the homepage (see src/i18n/shots.ts):
#   hero hero2 jar cabinet editor ritual notes weekly insights ipad
# A missing slot falls back (zh-Hant -> zh-Hans, others -> en -> zh-Hans),
# so swapping a screenshot is just dropping a file in and rebuilding.
set -euo pipefail
src="$1"; locale="$2"
root="$(cd "$(dirname "$0")/.." && pwd)"
out="$root/public/shots/$locale"
mkdir -p "$out"
for f in "$src"/*.png "$src"/*.jpg "$src"/*.jpeg; do
  [ -e "$f" ] || continue
  key="$(basename "${f%.*}")"
  width=660
  [ "$key" = "ipad" ] && width=1000
  cwebp -quiet -q 82 -resize "$width" 0 "$f" -o "$out/$key.webp"
  echo "$locale/$key.webp"
done
