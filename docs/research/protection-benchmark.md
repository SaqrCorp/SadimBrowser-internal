# Sadim Protection: the lab benchmark

What blocking saves and costs on real sites, measured on one machine against the Firefox ESR Sadim is built from and
against Brave, and the two figures Sadim's privacy report uses for its estimates (`docs/design/protection.md`
section 5). Run on 2026-12-11. **Status: the start-up test (section 3) is done; the 50-site run is not done** (section
4). The harnesses (`protection_bench.py`, `ubo_startup.py`, the chart script and `sites.json`) were written in the
sandbox and are **not committed**; they belong under `tests/bench/` in a separate pull request, because a change
under `tests/` starts the build workflows.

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

Harness: `ubo_startup.py` (not committed yet; setups `none`, `ubo-20`, `ubo-selfie5-20`, `ubo-45`,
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

**Not done.** The full run (5 setups, 50 sites, YouTube, 3 rounds, interleaved) started at 04:26 UTC and was stopped
at the time limit at about 06:25 UTC, after rounds 1 and 2 (550 measurements) and 8 sites of round 3. Those results
were not analysed, so this file reports no per-site numbers, no chart and no lab cost per blocked request. Until a
full run is analysed, the two figures in `docs/design/protection.md` section 5 (time per blocked request and the check
of the data estimate) are UNVERIFIED.

A smoke test on 3 sites and 1 round (not evidence, listed only to show the harness works) completed on all five
setups with no breakage flags, and YouTube played in all five with no ad seen and no sign-in prompt from this address.

Next steps: rerun all three rounds on a quiet machine (about 3 hours), analyse with medians over rounds, add a run with
uBO's Arabic list (Liste AR) on, and commit the harness.

## 5. Limits

- One datacenter machine in the US, no GPU, a virtual display. Sites may serve it challenges, other ads or other
  content than a home connection in Cairo or Riyadh would get.
- Firefox under geckodriver reports `navigator.webdriver`; Brave's tabs are set to report it too, so the setups are
  treated the same.
- Service worker fetches are given to the site under test; a worker of another site that wakes up meanwhile is left
  out.
- Sites change between loads: read medians over rounds, not single loads.
- sadim-ubo ran with an English interface, so uBO's Arabic list (Liste AR) was off. A run with Liste AR on is next.

## 6. Rerun

When the harness is committed under `tests/bench/`:

```
cd tests/bench
python3 -m venv .venv && .venv/bin/pip install -r requirements.txt
Xvfb :86 -screen 0 1440x900x24 -nolisten tcp &
.venv/bin/python protection_bench.py --display :86 --rounds 3 --out out
.venv/bin/python protection_chart.py out/results.json out/chart.png
```

Binary paths are arguments (`--browsers name=engine:path`); `protection_bench.py --help` lists them.
