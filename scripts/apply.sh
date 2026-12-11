#!/usr/bin/env bash
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
#
# Turn an extracted Firefox source tree into Sadim's: branding, icons, preferences,
# string overlays, patches and the mozconfig for one platform.
#
# Usage: scripts/apply.sh <firefox-source> <platform>
#   platform: a file name in mozconfigs/, for example windows-x86_64
set -euo pipefail

repo="$(cd "$(dirname "$0")/.." && pwd)"
src="$(cd "${1:?usage: scripts/apply.sh <firefox-source> <platform>}" && pwd)"
platform="${2:?usage: scripts/apply.sh <firefox-source> <platform>}"
[ -f "$repo/mozconfigs/$platform" ] || { echo "error: no mozconfigs/$platform" >&2; exit 1; }

echo "Patches"
for p in "$repo"/patches/*.patch; do
  [ -e "$p" ] || continue
  echo "  $(basename "$p")"
  patch --directory="$src" --strip=1 --forward --silent < "$p"
done

echo "Branding: browser/branding/sadim"
branding="$src/browser/branding/sadim"
rm -rf "$branding"
# Start from Mozilla's unofficial branding for its build files (moz.build,
# jar.mn), then replace every text and image with Sadim's.
cp -R "$src/browser/branding/unofficial" "$branding"
cp -R "$repo/branding/sadim/." "$branding/"
cp "$repo/settings/prefs.js" "$branding/pref/firefox-branding.js"

echo "Icons: theme/"
# Saqr Icons over the Firefox files they replace (scripts/sync-icons.mjs). Each
# target must exist, so a file Firefox renames fails here, not silently.
(cd "$repo/theme" && find . -type f -name '*.svg' -not -path '*/sadim/*' | sort) | while read -r f; do
  [ -f "$src/$f" ] || { echo "error: theme/${f#./} replaces a file Firefox no longer has" >&2; exit 1; }
  cp "$repo/theme/$f" "$src/$f"
  echo "  ${f#./}"
done

echo "Theme: theme/**/sadim/"
# Sadim's own theme files (tokens, styles, the Arabic font, the Wasl mark), new
# in Firefox's tree and registered by patches/0002-sadim-theme.patch. Each
# target must not exist yet, so a file Firefox adds under the same name fails
# here.
(cd "$repo/theme" && find . -type f -path '*/sadim/*' | sort) | while read -r f; do
  [ ! -e "$src/$f" ] || { echo "error: theme/${f#./} would replace a Firefox file" >&2; exit 1; }
  mkdir -p "$(dirname "$src/$f")"
  cp "$repo/theme/$f" "$src/$f"
  echo "  ${f#./}"
done

# --- Arc import (arcimport/, docs/research/arc-import.md) ---------------------
# The Arc migrator, new in Firefox's tree as browser/components/migration/sadim
# and added to the build by patches/0140. Its Fluent file is read by the
# import wizard (patches/0142); Arabic needs scripts/fetch-l10n.sh first. A
# target that exists fails here.
echo "Arc import: arcimport/ to browser/components/migration/sadim"
arc="$src/browser/components/migration/sadim"
[ ! -e "$arc" ] || { echo "error: browser/components/migration/sadim already exists in Firefox" >&2; exit 1; }
mkdir -p "$arc"
cp "$repo"/arcimport/moz.build "$repo"/arcimport/*.sys.mjs "$arc/"
for dir in "$repo"/arcimport/locales/*/; do
  locale="$(basename "$dir")"
  if [ "$locale" = en-US ]; then
    ftl="$src/browser/locales/en-US/browser/sadim/arc-import.ftl"
  else
    [ -d "$src/l10n-base/$locale" ] || { echo "error: run scripts/fetch-l10n.sh $1 $locale first" >&2; exit 1; }
    ftl="$src/l10n-base/$locale/browser/browser/sadim/arc-import.ftl"
  fi
  [ ! -e "$ftl" ] || { echo "error: ${ftl#"$src"/} already exists" >&2; exit 1; }
  mkdir -p "$(dirname "$ftl")"
  cp "$dir/arc-import.ftl" "$ftl"
  echo "  arc-import.ftl ($locale)"
done
# --- end of Arc import --------------------------------------------------------

echo "Illustrations: the Sadim tile for Mozilla's mascot"
# Firefox shows its fox mascot (Kit, a Mozilla mark) in Settings' default
# browser card and the PDF viewer's promo. The Sadim tile takes its place.
for f in kit-happy kit-concerned kit-in-circle; do
  target="$src/toolkit/themes/shared/illustrations/$f.svg"
  [ -f "$target" ] || { echo "error: Firefox no longer has illustrations/$f.svg" >&2; exit 1; }
  cp "$repo/brand/sadim/sadim-tile.svg" "$target"
  echo "  $f.svg"
done

echo "Strings"
python3 "$repo/scripts/apply-l10n.py" "$src" --locale en-US
# Built-in locales other than en-US, fetched by scripts/fetch-l10n.sh.
for dir in "$repo"/l10n/*/; do
  locale="$(basename "$dir")"
  [ "$locale" = en-US ] && continue
  [ -d "$src/l10n-base/$locale" ] || { echo "error: run scripts/fetch-l10n.sh $1 $locale first" >&2; exit 1; }
  python3 "$repo/scripts/apply-l10n.py" "$src" --l10n-root "$src/l10n-base" --locale "$locale"
  # Sadim's brand names in that locale, read by branding/sadim/locales/jar.mn.
  mkdir -p "$src/l10n-base/$locale/browser/branding/sadim"
  cp "$repo/branding/sadim/locales/$locale/"* "$src/l10n-base/$locale/browser/branding/sadim/"
done

echo "mozconfig: $platform"
cp "$repo/mozconfigs/common" "$src/mozconfig-common"
cp "$repo/mozconfigs/$platform" "$src/mozconfig"
