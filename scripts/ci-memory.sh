#!/usr/bin/env bash
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
#
# Records the job's peak memory in use, so docs/ARCHITECTURE.md section 11 can
# say what a build needs. The job's cgroup `memory.peak` counts the page cache,
# which fills whatever is free and so shows a full machine whatever the build
# needs; this samples MemTotal minus MemAvailable (what programs hold, cache
# excluded) and the swap in use, every few seconds, and keeps the maxima.
#
# Usage:
#   scripts/ci-memory.sh start   starts the sampler in the background
#   scripts/ci-memory.sh report  prints "<peak used MB> <peak swap MB>" and stops it
# The state lives in $RUNNER_TEMP (or /tmp) so a later step can read it.
set -euo pipefail

dir="${RUNNER_TEMP:-/tmp}/sadim-memory"
interval="${SADIM_MEMORY_INTERVAL:-5}"

sample() {
  awk '
    /^MemTotal:/ { total = $2 }
    /^MemAvailable:/ { avail = $2 }
    /^SwapTotal:/ { stotal = $2 }
    /^SwapFree:/ { sfree = $2 }
    END { printf "%d %d\n", (total - avail) / 1024, (stotal - sfree) / 1024 }
  ' /proc/meminfo
}

case "${1:-}" in
  start)
    mkdir -p "$dir"
    echo "0 0" > "$dir/peak"
    (
      while true; do
        read -r used swap < <(sample)
        read -r pused pswap < "$dir/peak"
        [ "$used" -gt "$pused" ] && pused="$used"
        [ "$swap" -gt "$pswap" ] && pswap="$swap"
        echo "$pused $pswap" > "$dir/peak"
        sleep "$interval"
      done
    ) > /dev/null 2>&1 &
    echo $! > "$dir/pid"
    disown
    ;;
  report)
    if [ -f "$dir/pid" ]; then
      kill "$(cat "$dir/pid")" 2> /dev/null || true
    fi
    cat "$dir/peak" 2> /dev/null || echo "unknown unknown"
    ;;
  *)
    echo "usage: scripts/ci-memory.sh start|report" >&2
    exit 2
    ;;
esac
