#!/usr/bin/env bash
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
#
# Is Nour ready to be Sadim's search engine? Checks the three addresses Sadim
# would use (docs/ARCHITECTURE.md section 8): health, search and suggestions.
# Run it before adding Nour to Sadim's engines (docs/ROADMAP.md, M2).
#
# Usage: scripts/check-nour.sh [origin]   (default https://search.nourengine.workers.dev)
# Exit status: 0 when all three answer, 1 otherwise.
set -uo pipefail

origin="${1:-https://search.nourengine.workers.dev}"
failed=0

check() {
  local name="$1" url="$2" want="$3"
  local out code type
  out="$(curl -sS --max-time 15 -o /tmp/check-nour.$$ -w '%{http_code} %{content_type}' "$url" 2>/dev/null)" || true
  code="${out%% *}"
  type="${out#* }"
  if [ "$code" = 200 ] && [[ "$type" == *"$want"* ]]; then
    echo "ok    $name ($code, $type)"
  else
    [ "$code" = 000 ] && out="no answer"
    echo "fail  $name: $url: ${out:-no answer}"
    failed=1
  fi
}

check health "$origin/api/v1/health" json
if [ -s /tmp/check-nour.$$ ]; then
  status="$(python3 -c 'import json,sys; print(json.load(open(sys.argv[1])).get("status",""))' /tmp/check-nour.$$ 2>/dev/null)"
  echo "      status: ${status:-unknown}"
  [ "$status" = ok ] || failed=1
fi
check search "$origin/search?q=sadim" html
check suggest "$origin/api/v1/suggest?q=sad" json
rm -f /tmp/check-nour.$$
exit "$failed"
