# Sadim Protection: the lab benchmark

What blocking saves and costs on real sites, measured on one machine against the Firefox ESR Sadim is built from and
against Brave, and the two figures Sadim's privacy report uses for its estimates (`docs/design/protection.md`
section 5). Run on 2026-12-11: the start-up test (section 3) and all three rounds of the 50-site run (section 4).
The harnesses are in `tests/bench/`: `protection_bench.py`, `protection_chart.py`, `protection_rounds.py`,
`ubo_startup.py`, `sites.json` and `PROTECTION.md` (the method in full).

## 1. Setups

| Name | Build | Protection |
| --- | --- | --- |
| esr | Firefox ESR 153.9.0, fresh profile | Firefox's defaults: Enhanced Tracking Protection Standard |
| sadim | Newest Sadim Linux build (`iiGreenFOXYT/unique-features`, 2026-12-11 02:20 UTC, on ESR 153.9.0) | Sadim's `main` defaults: Standard |
| sadim-privacy | The #21 build (`iiGreenFOXYT/privacy-features`, 01:11 UTC) | Strict set once per profile, HTTPS-Only, DNS over HTTPS (Quad9) |
| sadim-ubo | sadim-privacy plus uBlock Origin 1.77.4 (the AMO file) | As sadim-privacy, plus uBO's default lists. English interface, so no Liste AR |
| brave | Brave 1.101.63 (Chromium 159) | Shields Standard, lists from its component updater |

Chrome and Edge are entries in the script but were not installed in the sandbox, so they were not measured.

## 2. Method

**Sites.** 50 fixed pages in `tests/bench/sites.json`: 25 international and 25 Arabic (news, reference, shopping,
sport, recipes, technology), plus one YouTube video (Big Buck Bunny, `aqz-KE-bpKQ`). A challenge or "access denied"
page counts as a failed load; no site is dropped.

**Profiles.** One persistent profile per setup. The first start loads Firefox's tracking lists and applies Strict in
sadim-privacy; uBO stays up 70 s so it writes its saved engine (section 3); Brave runs 90 s so its lists arrive.
Brave is started by the script and driven over the DevTools protocol, because Chromium drivers add
`--disable-component-update`, which leaves Shields without lists. The Gecko builds run under geckodriver 0.37.1; the
script undoes geckodriver's test preferences (a dummy Remote Settings server, the pop-up blocker off) so each browser
keeps its own defaults. Each round starts with a readiness check: an ad script injected into example.com must be
stopped by Strict, uBO and Brave, and is not stopped by Standard, by design.

**Order.** Per round, each site is loaded in every setup before the next site, and the first setup rotates by one
each site. Three rounds. Load average and other browser processes are recorded before each round.

**One measurement.** HTTP cache cleared, a new tab, the page, then:

| Measure | How |
| --- | --- |
| Page load | Navigation start to the end of the load event (Navigation Timing) |
| Network quiet | Navigation to the last request before 3 s without a new one, capped at 30 s |
| Data | Bytes over the wire, headers included, for the tab and the site's service worker. Firefox: `nsIHttpChannel.transferSize` of every channel; Brave: `encodedDataLength` |
| Requests, blocked | Every request, redirects per hop. Blocked: Firefox's classifier errors, an add-on's cancel (`EXTENSION_WEBREQUEST`), or a local stand-in script (SmartBlock shims, uBO surrogates); Brave's `requestAdblockInfoReceived` or `ERR_BLOCKED_BY_CLIENT`, stand-ins included. CSP, mixed content and aborted beacons are recorded apart |
| CPU time | User plus system time of the browser's whole process tree from navigation to network quiet, sampled every 200 ms from `/proc` |
| Memory | PSS of the whole process tree after network quiet, one blank tab and the page open |
| Breakage | A load error, under 500 characters of text, or a challenge title; a 1366 by 900 screenshot of every page |
| Video | YouTube: 60 s of playback; dropped and total frames, CPU, bytes, whether an ad played, any sign-in or ad-blocker wall |
| Battery | Not measurable here (no battery). CPU time is the proxy; a laptop run is needed before any battery claim |

**Summary.** Each site's median over rounds, then the median over sites (all 50, international, Arabic), with the
spread of per-round medians.

## 3. uBlock Origin start-up

#21 measured 714 ms from process start to a local page's load without uBO and 2,944 ms with it. Source reading
(`docs/RESEARCH.md` section 15.6) pointed at uBO's saved engine, the "selfie": uBO holds every request at start until
its filters are in memory, loads them fast from the selfie when one exists, and writes the selfie only 53 s after the
last list change. A first session shorter than that leaves none.

Harness: `tests/bench/ubo_startup.py` (setups `none`, `ubo-20`, `ubo-selfie5-20`, `ubo-45`,
`ubo-selfie5-45`, `ubo-80`). Stock ESR 153.9.0 with
Sadim's preferences (`main`, #21 and #15's locked set), a fresh profile per setup, one warm-up session of a set length
(the first session after install, when uBO fetches its lists), then launches of 4 s each that open a local page as
soon as the browser is up. Setups run interleaved. Values are medians of the clean rounds, in ms; "navigation" is the
page's own navigation start to its load event, which excludes the browser's start.

| Setup | First session | Selfie after it | Process start to load | Navigation to load |
| --- | --- | --- | --- | --- |
| No uBO | | | 599 (586 to 660) | 106 (100 to 126) |
| uBO, uBO's default delay (53 s) | 20 s | No | 2,413 (811 to 2,499) | 1,955 (121 to 2,039) |
| uBO, delay 5 s | 20 s | No | 2,396 (804 to 2,544) | 1,945 (108 to 2,106) |
| uBO, default delay | 45 s | No | 1,672 (819 to 1,953) | 1,210 (124 to 1,340) |
| uBO, delay 5 s | 45 s | **Yes** | 917 (719 to 1,078) | 478 (115 to 577) |
| uBO, default delay | 80 s | Yes | 910 (718 to 1,111) | 489 (117 to 627) |

Clean rounds: 5 of 10 for the 20 s setups and 4 of 10 for the 80 s one (run of 03:56 UTC), 4 of 6 for the 45 s
setups (04:24 UTC); the no-uBO row joins both runs. Navigation times of the 20 s setups stayed the same in the other 5 rounds (1,885 to 1,962 ms).

What it shows:

- **The wait is the missing selfie.** With a selfie, uBO adds about 320 ms to the first page after start (917 against
  599 ms) and about 370 ms of navigation. Without one it adds 1.1 to 1.9 s.
- **A 5 s delay closes most of the gap**: after a 45 s first session the selfie exists and the first page waits as
  long as with an 80 s session. After a 20 s session neither delay helps, because uBO was still downloading its lists
  (it writes the selfie 5 s after the last list arrives).
- **The setting is applied through uBO's managed storage** (`advancedSettings`, `[["selfieDelayInSeconds", "5"]]`),
  read from a managed-storage file here. The test checked the profile afterwards: the selfie keys were present with
  the 5 s delay and absent with the default.
- **One launch in each setup was fast without a selfie** (round 1, about 120 ms of navigation): not explained.
- **Excluded rounds.** After about five minutes of launches in each run, every launch, uBO or not, took 5 s longer
  to start, and uBO launches stopped loading the page within 60 s. A run of the baseline alone a few minutes later was
  back to 608 ms. Cause not found (the sandbox's network is the likely suspect); those rounds are left out above and
  kept in the raw results.

Still to measure: uBO's list updates in later sessions (Quick fixes expire every 8 hours, and every update deletes
the selfie until it is rewritten), and the same test in a Sadim build with uBO in `distribution/extensions/`, on a
real Windows machine.

## 4. Results

All three rounds ran: 04:42 to 06:58 UTC on 2026-12-11, 765 measurements (5 setups, 50 sites and YouTube, 3 rounds),
no failed browser start, load average under 0.25 before each round. The tables come from
`protection_bench.py --summarize` and `protection_rounds.py` over the run's `out/results.json`.

[Benchmark chart](../GALLERY.md) (`docs/design/compare/protection/protection-bench-chart-2026-12-11.png`)

**All 50 sites.** Each site's median over the three rounds, then the median over sites and, in brackets, the 25th to
75th percentile over sites (the IQR). Loads that hit an error or a challenge page are kept here; the like-for-like
line below leaves them out.

| Setup | Load s | Network quiet s | Data MB | Requests | Blocked | CPU s | Memory MB |
| --- | --- | --- | --- | --- | --- | --- | --- |
| esr | 1.00 (0.53 to 1.74) | 5.5 (1.9 to 11.1) | 4.20 (2.56 to 8.62) | 182 (107 to 327) | 0 (0 to 0) | 3.25 (1.81 to 4.92) | 980 (892 to 1161) |
| sadim | 0.95 (0.46 to 1.71) | 6.0 (2.4 to 11.6) | 4.17 (2.57 to 8.70) | 192 (118 to 400) | 0 (0 to 0) | 3.37 (1.95 to 6.30) | 982 (889 to 1137) |
| sadim-privacy | 0.82 (0.55 to 1.18) | 2.6 (1.1 to 5.8) | 2.71 (1.79 to 5.62) | 139 (74 to 185) | 9 (4 to 22) | 1.57 (1.09 to 3.09) | 712 (648 to 823) |
| sadim-ubo | 0.83 (0.61 to 1.80) | 2.8 (1.1 to 5.9) | 2.36 (1.32 to 4.40) | 114 (52 to 172) | 9 (3 to 14) | 1.67 (0.91 to 2.81) | 805 (762 to 914) |
| brave | 0.64 (0.38 to 0.89) | 1.5 (0.7 to 3.8) | 2.25 (1.32 to 4.59) | 112 (58 to 192) | 8 (4 to 13) | 1.18 (0.64 to 2.47) | 660 (612 to 760) |

By group, medians only (the IQRs are in the run's `summary.md`):

| Setup | International: load s, data MB, CPU s | Arabic: load s, data MB, CPU s |
| --- | --- | --- |
| esr | 1.13, 5.90, 4.78 | 0.95, 3.70, 2.71 |
| sadim | 1.02, 6.04, 5.10 | 0.93, 3.55, 2.65 |
| sadim-privacy | 0.91, 3.27, 1.96 | 0.73, 2.44, 1.50 |
| sadim-ubo | 0.94, 2.91, 2.38 | 0.82, 2.00, 1.11 |
| brave | 0.71, 2.56, 1.75 | 0.59, 2.24, 0.92 |

**Round to round**, the median over sites in each round, lowest to highest: load esr 0.87 to 1.09 s, sadim 0.93 to
0.97, sadim-privacy 0.70 to 2.07, sadim-ubo 0.73 to 1.21, brave 0.53 to 0.64; data esr 4.07 to 5.27 MB, sadim 4.26 to
4.46, sadim-privacy 2.70 to 2.90, sadim-ubo 2.33 to 2.40, brave 2.25 to 2.27. Data and CPU are stable; load time is
not, in the two setups that use DNS over HTTPS (below).

**Like for like** (the 43 sites every setup loaded without a flag in at least one round; ahram, alkhaleej, allrecipes,
amazon-com, forbes, imdb and nytimes left out): load esr 1.13 s, sadim 1.09, sadim-privacy 0.91, sadim-ubo 0.94, brave
0.66; data 5.02, 4.80, 3.27, 2.39 and 2.27 MB; memory 987, 1021, 748, 814 and 665 MB.

What it shows:

- **Strict alone (#21) is most of the gain.** Against Sadim's current defaults it cuts data by 35%, CPU time by 53%,
  memory by 27% and network quiet from 6.0 to 2.6 s (all-site medians).
- **uBO on top of Strict** cuts requests by another 18% and data by another 13% (2.71 to 2.36 MB; 2.44 to 2.00 MB on
  Arabic sites, without Liste AR). It costs about 93 MB of memory (712 to 805) and does not change CPU time or load
  time measurably.
- **Brave stays ahead** on load time (0.64 against 0.83 s), CPU (1.18 against 1.67 s) and memory (660 against 805 MB).
  On data, Sadim with uBO is level (2.36 against 2.25 MB, IQRs overlapping).
- **Slow windows in the DNS over HTTPS setups.** sadim-privacy had loads over 3 s with a slow DOM in clusters (04:43
  to 04:52 and 05:12 to 05:21 in round 1), sadim-ubo in 04:57 to 05:11 (round 1) and 06:18 to 06:39 (round 3). On
  those sites the other setups, and the same setup in round 2, loaded in about 1 s. Only these two setups resolve
  through Quad9 over HTTPS; the other three had 3 such loads in total. Cause UNVERIFIED. DoH is the suspect, not uBO:
  the windows hit one browser at a time, and sadim-privacy has no uBO. This is why the load-time figures below are
  noisy.

**Lab cost per blocked request.** Per site: the setup without protection minus the setup with it, divided by the
requests the protected setup blocked; sites that blocked nothing and flagged loads are left out. "Round medians" is
the same figure computed from each round alone. The rule (owner, 2026-12-11): a figure counts as verified only if all
three round medians fall inside the pooled IQR.

| Comparison | Measure | Sites | Pooled median (IQR) | Round 1, 2, 3 medians | Rounds inside IQR | IQR above 0 |
| --- | --- | --- | --- | --- | --- | --- |
| sadim vs sadim-ubo | data, KiB per blocked | 44 | 232 (85 to 406) | 212, 231, 262 | Yes | Yes |
| sadim vs sadim-ubo | load time, ms per blocked | 44 | 29 (-47 to 75) | 19, 22, -43 | Yes | **No** |
| sadim vs sadim-ubo | network quiet, ms per blocked | 44 | 300 (9 to 631) | 167, 260, 133 | Yes | Yes |
| sadim vs sadim-privacy | data, KiB per blocked | 42 | 98 (44 to 165) | 102, 116, 131 | Yes | Yes |
| sadim vs sadim-privacy | load time, ms per blocked | 42 | 19 (-5 to 46) | -3, 13, 22 | Yes | **No** |
| sadim vs sadim-privacy | network quiet, ms per blocked | 42 | 188 (17 to 365) | 31, 150, 200 | Yes | Yes |

Verdict:

- **Data saved: verified** as a lab figure for this machine and site list. With Strict plus uBO, each blocked request
  stands for a median 232 KiB not downloaded (IQR 85 to 406), stable across rounds. That is about 30 times the HTTP
  Archive size of a single script or image, because a blocked script also stops everything it would have loaded. Per
  request not made at all, the figure is 19.3 KiB (IQR 12.0 to 29.5). So the per-type table in
  `docs/design/protection.md` section 5 is a floor, and the lab figure is the better estimate.
- **Load time saved: still UNVERIFIED.** The round medians fall inside the IQR, but the IQR spans 0, 20 of 44 sites
  were slower with protection, and the pooled ratio (summed differences over summed blocked requests) is -10.8 ms. No
  load-time saving can be claimed from this run.
- **Network quiet saved** (how long the page keeps fetching) passes the rule: 300 ms per blocked request. It is not
  what a user sees as "loaded", so it is not proposed as the time figure without the owner's decision `[CONFIRM]`.

**YouTube** (Big Buck Bunny, 60 s, every round): no setup saw an ad, stock ESR included, so this address gets no ads
to block and the run says nothing about YouTube ad blocking. Every setup hit a player error at about 41 s (Brave once
at 51 s); data during play was 5.75 MB in every setup. sadim-ubo blocked 17 to 19 requests, Brave 20 to 24,
sadim-privacy 3. Brave autoplayed; the Gecko setups needed a play() call.

**Breakage.** Seven sites refused this machine in every setup (a challenge, "access denied" or almost no text):
nytimes, forbes, imdb, ahram, alkhaleej, alarabiya (rounds 2 and 3) and stackoverflow (one round each). Setup-specific
flags: amazon.com showed almost no text in Brave in all three rounds; walmart showed "Robot or human?" to sadim-ubo
once (round 3); mawdoo3 failed to load once in sadim-privacy (round 3); apnews, independent and fandom hit load errors
without protection (esr, sadim) in round 1. No site broke in every round with uBO and not without it. The run's
screenshots (765) are not committed.

Next: the same run with Liste AR on, a run from a home connection in the region, and a laptop run for battery.

## 5. Limits

- One datacenter machine in the US, no GPU, a virtual display. Sites may serve it challenges, other ads or other
  content than a home connection in Cairo or Riyadh would get.
- Firefox under geckodriver reports `navigator.webdriver`; Brave's tabs are set to report it too, so the setups are
  treated the same.
- Service worker fetches are given to the site under test; a worker of another site that wakes up meanwhile is left
  out.
- Sites change between loads: read medians over rounds, not single loads.
- sadim-ubo ran with an English interface, so uBO's Arabic list (Liste AR) was off. A run with Liste AR on is next.
- The two DNS over HTTPS setups had slow windows (section 4); load time in those setups is the least reliable measure.
- No YouTube ads were served to this address in any setup, so YouTube ad blocking is untested.

## 6. Rerun

```
cd tests/bench
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
Xvfb :86 -screen 0 1440x900x24 -nolisten tcp &
.venv/bin/python protection_bench.py --display :86 --rounds 3 --out out
.venv/bin/python protection_chart.py out/results.json out/chart.png
.venv/bin/python protection_rounds.py out/results.json
```

Binary paths are arguments (`--browsers name=engine:path`); `protection_bench.py --help` lists them.
