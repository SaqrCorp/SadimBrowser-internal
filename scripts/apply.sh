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

# --- VPN handler (docs/research/vpn-handler.md) ------------------------------
# Sadim's VPN component, new in Firefox's tree as browser/components/sadimvpn
# and added to the build by patches/0070. It runs before the branding step, so
# scripts/check-prefs.py finds the sadim.vpn.* names it reads. The WireGuard
# bridge (wireproxy) is downloaded for this platform and must match the sha256
# pinned in vpn/wireproxy.json.
echo "VPN handler: vpn/"
vpn="$src/browser/components/sadimvpn"
[ ! -e "$vpn" ] || { echo "error: Firefox already has browser/components/sadimvpn" >&2; exit 1; }
mkdir -p "$vpn"
cp -R "$repo/vpn/." "$vpn/"
rm -rf "$vpn/locales" "$vpn/wireproxy.json"
python3 - "$repo/vpn/wireproxy.json" "$platform" "$vpn/bin" <<'PY'
import hashlib, io, json, os, sys, tarfile, time, urllib.request
pin = json.load(open(sys.argv[1], encoding="utf-8"))
p = pin["platforms"].get(sys.argv[2])
if not p:
    sys.exit(f"error: vpn/wireproxy.json has no wireproxy build for {sys.argv[2]}")
for attempt in range(3):
    try:
        data = urllib.request.urlopen(p["url"], timeout=120).read()
        break
    except OSError as e:
        if attempt == 2:
            sys.exit(f"error: cannot download {p['url']}: {e}")
        time.sleep(5)
got = hashlib.sha256(data).hexdigest()
if got != p["sha256"]:
    sys.exit(f"error: {p['url']} has sha256 {got}, vpn/wireproxy.json pins {p['sha256']}")
with tarfile.open(fileobj=io.BytesIO(data)) as tar:
    member = tar.getmember(p["member"])
    if not member.isfile():
        sys.exit(f"error: {p['member']} in the wireproxy archive is not a file")
    body = tar.extractfile(member).read()
os.makedirs(sys.argv[3], exist_ok=True)
out = os.path.join(sys.argv[3], p["target"])
with open(out, "wb") as f:
    f.write(body)
os.chmod(out, 0o755)
print(f"  wireproxy {pin['version']}, {len(body)} bytes, as {p['target']}")
PY
# Strings: en-US in the source tree, other locales in their l10n checkout.
cp "$repo/vpn/locales/en-US/sadim-vpn.ftl" "$src/browser/locales/en-US/browser/sadim-vpn.ftl"
for dir in "$repo"/vpn/locales/*/; do
  locale="$(basename "$dir")"
  [ "$locale" = en-US ] && continue
  [ -d "$src/l10n-base/$locale" ] || { echo "error: run scripts/fetch-l10n.sh $1 $locale first" >&2; exit 1; }
  cp "$dir/sadim-vpn.ftl" "$src/l10n-base/$locale/browser/browser/sadim-vpn.ftl"
done
# --- end of VPN handler ------------------------------------------------------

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
