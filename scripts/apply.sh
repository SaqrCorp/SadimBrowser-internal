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
# The Settings Regional group's id in the Languages pane. The features patch
# (0093 on #19) lists the same id, so this one applies only when no earlier
# patch did; either can land first.
if grep -q '"sadimRegional"' "$src/browser/components/preferences/preferences.js"; then
  echo "  if-absent/0137-sadim-regional-group-id.patch: already listed, skipped"
else
  echo "  if-absent/0137-sadim-regional-group-id.patch"
  patch --directory="$src" --strip=1 --forward --silent < "$repo/patches/if-absent/0137-sadim-regional-group-id.patch"
fi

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

echo "International: international/"
# Sadim's own files for languages and regions (Franco-Arabic help, Settings'
# Regional group, their strings), new in Firefox's tree at the same paths and
# listed in its build by patches/0133 and 0134. Arabic strings go to
# l10n-base, so scripts/fetch-l10n.sh runs first. A target that exists fails
# here.
(cd "$repo/international" && find . -type f | sort) | while read -r f; do
  f="${f#./}"
  case "$f" in
    l10n-base/*)
      locale="${f#l10n-base/}"; locale="${locale%%/*}"
      [ -d "$src/l10n-base/$locale" ] || { echo "error: run scripts/fetch-l10n.sh $1 $locale first" >&2; exit 1; } ;;
  esac
  [ ! -e "$src/$f" ] || { echo "error: international/$f would replace a Firefox file" >&2; exit 1; }
  mkdir -p "$(dirname "$src/$f")"
  cp "$repo/international/$f" "$src/$f"
  echo "  $f"
done
# Mozilla's Arabic dictionary in every build (patches/0135).
hunspell="$src/l10n-base/ar/extensions/spellcheck/hunspell"
[ -f "$hunspell/ar.aff" ] && [ -f "$hunspell/ar.dic" ] || { echo "error: no Arabic dictionary; run scripts/fetch-l10n.sh $1 ar first" >&2; exit 1; }
mkdir -p "$src/extensions/spellcheck/locales/sadim"
cp "$hunspell/ar.aff" "$hunspell/ar.dic" "$src/extensions/spellcheck/locales/sadim/"
echo "  extensions/spellcheck/locales/sadim/ar.{aff,dic}"
# IBM Plex Sans Arabic for web pages (patches/0136), the theme's copy.
mkdir -p "$src/browser/fonts/sadim"
cp "$repo"/theme/toolkit/themes/shared/sadim/fonts/IBMPlexSansArabic-{Regular,Bold}.ttf "$src/browser/fonts/sadim/"
echo "  browser/fonts/sadim/IBMPlexSansArabic-{Regular,Bold}.ttf"

echo "mozconfig: $platform"
cp "$repo/mozconfigs/common" "$src/mozconfig-common"
cp "$repo/mozconfigs/$platform" "$src/mozconfig"
