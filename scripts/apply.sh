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

echo "Components: components/"
# Sadim's own browser components, new folders in Firefox's tree, each listed in
# browser/components/moz.build by its patch (patches/README.md). A folder Firefox
# adds under the same name fails here. A component's Fluent strings,
# components/<name>/locales/<locale>/*.ftl, become browser/sadim/*.ftl.
for dir in "$repo"/components/*/; do
  name="$(basename "$dir")"
  target="$src/browser/components/$name"
  [ ! -e "$target" ] || { echo "error: components/$name would replace a Firefox folder" >&2; exit 1; }
  mkdir -p "$target"
  (cd "$dir" && find . -type f -not -path './locales/*' | sort) | while read -r f; do
    mkdir -p "$(dirname "$target/$f")"
    cp "$dir/$f" "$target/$f"
  done
  for locale_dir in "$dir"locales/*/; do
    [ -d "$locale_dir" ] || continue
    locale="$(basename "$locale_dir")"
    if [ "$locale" = en-US ]; then
      strings="$src/browser/locales/en-US/browser/sadim"
    else
      [ -d "$src/l10n-base/$locale" ] || { echo "error: run scripts/fetch-l10n.sh $1 $locale first" >&2; exit 1; }
      strings="$src/l10n-base/$locale/browser/browser/sadim"
    fi
    mkdir -p "$strings"
    for ftl in "$locale_dir"*.ftl; do
      [ ! -e "$strings/$(basename "$ftl")" ] || { echo "error: browser/sadim/$(basename "$ftl") exists twice" >&2; exit 1; }
      cp "$ftl" "$strings/"
    done
  done
  echo "  browser/components/$name"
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
