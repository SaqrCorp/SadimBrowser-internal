#!/usr/bin/env bash
# This Source Code Form is subject to the terms of the Mozilla Public
# License, v. 2.0. If a copy of the MPL was not distributed with this
# file, You can obtain one at http://mozilla.org/MPL/2.0/.
#
# Gives a GitHub-hosted runner (4 vCPU, 16 GB RAM, 3 GB swap) a larger swap
# file, so a Firefox link step that goes over the RAM slows down instead of
# being killed (docs/ARCHITECTURE.md section 11). Turns the runner's own small
# swap off, deletes it, and makes one file of the given size on /, which has
# 85 GB free once scripts/ci-disk.sh has run. Low swappiness: pages go to swap
# only under real pressure, not to make room for the page cache.
#
# Usage: scripts/ci-swap.sh [gigabytes, default 16]
set -euo pipefail

gb="${1:-16}"
file=/swapfile

echo "Before:"
free -h
sudo swapoff -a
sudo rm -f /mnt/swapfile "$file"
sudo fallocate -l "${gb}G" "$file"
sudo chmod 600 "$file"
sudo mkswap "$file" > /dev/null
sudo swapon "$file"
sudo sysctl -q vm.swappiness=10
echo "After:"
free -h
swapon --show
