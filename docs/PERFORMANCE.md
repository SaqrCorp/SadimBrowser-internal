# Sadim: performance measurements

What Sadim costs on a machine, measured with `tests/bench/bench.py` against Brave on the same machine. The sources
and the reasoning behind each candidate change are in `docs/research/performance-sources.md`; Sadim's memory and
energy savers are in `docs/research/performance.md`. Nothing here is a claim about a machine it was not run on.

## 1. Method

- **Machine:** the [code]smith sandbox, Ubuntu 24.04, Xvfb at 1280 by 720, no GPU. Each browser is pinned to two
  cores (`taskset -c 0-1`) and run in a 4 GB memory scope without swap
  (`systemd-run --scope -p MemoryMax=4G -p MemorySwapMax=0`), to stand in for the owner's 8 GB, four-core laptop with
  other programs open. One browser runs at a time.
- **Builds:** Sadim from pull request #31 at d2236a1 (`sadim-153.9.0esr`, Linux x64, PGO and LTO, from the branch's
  draft release); Brave 1.101.63 (Chromium 159) from Brave's apt repository.
- **Statistics:** the median, with the interquartile range (IQR) where a run has five rounds or more. A difference
  smaller than the spread settles nothing (`AGENTS.md`, the `tests/bench/` row).
- **Limit:** Gecko on Linux reads `/proc/meminfo`, not the cgroup limit, so it never sees the 4 GB as low memory and a
  capped scope cannot test tab unloading. The 4 GB scope measures cost, not behaviour under pressure.

## 2. Sadim against Brave (d2236a1, 2026-12-11)

| Measure | Sadim | Brave | Rounds |
| --- | --- | --- | --- |
| Cold start | 636 ms | 302 ms | 10 |
| Warm start | about 500 ms | about 128 ms | 10 |
| Memory, 1 tab (three runs) | 723.5, 712.6, 585.1 MB in 11 processes | 528.9, 309.8, 298.5 MB in 9 processes | 3 |
| Memory, 10 tabs (five runs) | 1,733.6 to 1,888.8 MB in 22 to 25 processes | 1,663.3 to 1,700.9 MB in 31 processes | 5 |
| Memory, 50 tabs | not measured: the 4 GB scope was killed twice | not measured | |
| Speedometer 3.1 | 22.5 (IQR 22.2 to 23.6) | 27.4 (IQR 26.9 to 29.55) | 3 |
| Page load, sum of a round of `sites.json` | 4,807 ms (IQR 4,723 to 4,844) | 3,468 ms (IQR 3,388 to 3,473) | 5 |
| New tab: first contentful paint | 229 ms (IQR 227 to 258) | 120 ms | 5 |
| New tab: elements | 110 | 133 | 5 |
| New tab: web fonts loaded | 1 | 0 | 5 |
| New tab: pictures decoded | 9,600 KB | 14,400 KB | 5 |

Speedometer with three rounds and two cores is a rough figure; on four cores (pull request #22, e00dc01) it was 32.7
for Sadim and 43.4 for Brave.

Idle, one tab, 10 minutes:

| Measure | Sadim, run 1 | Sadim, run 2 | Brave |
| --- | --- | --- | --- |
| CPU | 12.19% | 12.34% | 7.73% |
| Wakeups a second | 367 | 367 | 496 |
| Disk writes an hour | 446.5 MB | 451.8 MB | 404 MB |

## 3. Pictures and packages

- **Picture of the day:** the new tab now asks Wikimedia Commons for 1280 px on a screen up to 1280 px wide and 1920 px
  above it. Over the pictures sampled, 1280 px files are about 367 KB (4.2 MB decoded) and 1920 px about 764 KB
  (9.4 MB decoded), medians.
- **Packages** on the branch's draft release at d2236a1: the Linux tar.xz is 94,425,752 bytes; the Windows installers
  are 98,008,211 (English) and 98,000,930 (Arabic) bytes; the Windows zip 147,654,770 bytes.

## 4. Measured, not changed

Two one-preference variants of the idle test were prepared with `bench.py --set`: background timers, and the session
store. Neither run produced numbers, so no preference was
changed for performance in this round. The idle disk writes (about 450 MB an hour) are the first thing to measure
again: the session store is a likely writer, UNVERIFIED.

Shipped in this round, each a look or a choice, not a measured saving: unloaded tabs fade
(`browser.tabs.fadeOutUnloadedTabs`) and compact density is listed in Customize (`browser.compactmode.show`), rows I27
and I28 of `docs/design/IDENTITY.md`.
