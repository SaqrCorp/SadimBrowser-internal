# Sadim on old and low-RAM machines: sources for a performance round

Date: 2026-12-11. Research only: nothing here changes Sadim. This file collects the evidence for a performance round
aimed at old computers (2 cores, 2 to 4 GB of RAM), measured against Brave. It builds on
[performance.md](performance.md) (Sadim's memory saver, energy saver, preloading and the benchmark of 2026-12-11) and
does not repeat its tables.

How to read the marks:

- **Opened**: the page was fetched on 2026-12-11 and the quote is from it.
- **Source**: read in the Firefox 153.9.0esr source tree (`upstream.txt`), the same tree `scripts/fetch-source.sh`
  unpacks, and checked against Searchfox.
- **Search result only**: seen in a search engine's result list, not opened; treat as unverified.

Searchfox: `https://searchfox.org/mozilla-esr153/...` answers 301 to `https://searchfox.org/firefox-esr153/...`, so
the links below use the second form. Searchfox shows the tip of the ESR 153 branch, a later point release than
153.9.0. Every default below was read in both places and is the same in both; in `StaticPrefList.yaml` some line
numbers are up to 15 higher on Searchfox than in the 153.9.0 tarball. `firefox.js` and `all.js` line numbers match.

Short names for the three pref files in the links:

- Y: `https://searchfox.org/firefox-esr153/source/modules/libpref/init/StaticPrefList.yaml`
- F: `https://searchfox.org/firefox-esr153/source/browser/app/profile/firefox.js`
- A: `https://searchfox.org/firefox-esr153/source/modules/libpref/init/all.js`

So "Y#5546" means `https://searchfox.org/firefox-esr153/source/modules/libpref/init/StaticPrefList.yaml#5546`.

## 1. What Sadim has today

From the repository at the time of writing:

- `settings/prefs.js` already sets `browser.tabs.unloadOnLowMemory` true on every platform (Firefox leaves it off on
  Linux), a timed memory saver (`sadim.memorysaver.enabled` true, `sadim.memorysaver.timeoutMinutes` 120), an energy
  saver from 20% battery (`sadim.energysaver.*`), and turns off two kinds of speculative work:
  `browser.urlbar.speculativeConnect.enabled` and `dom.prefetch_dns_for_anchor_http_document`.
- `components/sadimperformance/SadimPerformanceRules.sys.mjs` holds the energy saver's values: `layout.frame_rate` 30,
  `dom.timeout.throttling_delay` 10000, `dom.timeout.background_budget_regeneration_rate` 200. They apply only on
  battery, so a desktop with no battery never gets them.
- `tests/bench/bench.py` measures cold start, PSS with five sites, Speedometer 3.1, page load and a smoke list. The
  2026-12-11 run (performance.md section 6) was on an 8 vCPU, 30 GB sandbox pinned to 4 cores: Sadim 1,356 MB and
  Brave 979 MB with five sites; Speedometer 3.1 Sadim 32.7, Brave 43.4. Nothing has been measured on 2 cores and
  4 GB yet.
- Startup work: the Tor component (`components/tor/SadimTor.manifest`) and the VPN handler
  (`patches/0070-sadim-vpn-component.patch`) start at `browser-before-ui-startup`, before the first window; the
  performance component waits for `browser-idle-startup`. The built-in Wasl add-on is Manifest V2 with
  `background.scripts` and no `persistent` key (`extensions/wasl/extension/manifest.json`); in MV2 `persistent`
  defaults to true (`toolkit/components/extensions/schemas/manifest.json`, the `persistent` entry), so its
  background page runs for the whole session.
- Fonts: IBM Plex Sans Arabic ships twice. `patches/0136-sadim-arabic-font.patch` installs the TTFs in the
  application's `fonts/` folder, and `theme/toolkit/themes/shared/sadim/tokens.css` declares nine `@font-face` rules
  (Sora and IBM Plex Sans Arabic as woff2 from `chrome://`) for every document that loads the theme.

## 2. Firefox's own tools

- **about:memory.** Opened: firefox-source-docs.mozilla.org/performance/memory/about_colon_memory.html. "lets you
  view, save, load, and diff detailed measurements of Firefox's memory usage". Reports are per process; "resident"
  is "Physical memory usage. If you want a single measurement to summarize memory usage, this is probably the best
  one". "Measure and save" writes a `.json.gz` that "Load and diff" compares, which is the before and after tool for
  each change below. "heap-unclassified" is "typically 10 to 20% of explicit".
- **about:processes.** Opened: hacks.mozilla.org/2021/05/introducing-firefox-new-site-isolation-security-architecture
  points to "our new process manager tool at about:processes" for how sites are grouped into processes. Mozilla's
  help page for it (support.mozilla.org/kb/task-manager-tabs-or-extensions-are-slowing-firefox) returned a browser
  challenge and could not be read. performance.md section 2 has the screenshot.
- **about:unloads.** Opened: hacks.mozilla.org/2021/10/tab-unloading-in-firefox-93: "a new page about:unloads has
  been added to display the tabs in their unload-priority-order and to manually trigger tab unloading".
- **Firefox Profiler.** profiler.firefox.com/docs/ is a script-built page; its source was opened instead:
  raw.githubusercontent.com/firefox-devtools/profiler/main/docs-user/guide-getting-started.md. It recommends the
  toolbar popup over the DevTools panel "so that the overhead caused by the other devtools is avoided", the `Firefox`
  preset for the whole browser, Ctrl+Shift+1 to start and Ctrl+Shift+2 to capture, and says "the data stays local to
  your computer until you upload it".
- **Power and wakeups.** Source: `docs/performance/power_profiling_overview.md` (published at
  firefox-source-docs.mozilla.org/performance/power_profiling_overview.html): "reducing wakeup frequency is one of the
  best ways to reduce power consumption", and the Gecko Profiler's 1000 Hz sampling "can trigger a wakeup", so power
  tools sample at about 1 Hz. It lists `perf` for "high-context wakeup measurements" on Linux and powertop
  (`docs/performance/index.md`) as the interactive Linux tool.
- **Startup.** Source: `toolkit/components/telemetry/pings/TelemetrySession.sys.mjs` lines 403 to 446 keep the
  startup milestones `main`, `firstPaint` and `sessionRestored` among the "Simple Measurements" shown in
  about:telemetry (`toolkit/content/aboutTelemetry.js` 2270). `browser/components/BrowserGlue.sys.mjs` 1311 fires
  `browser-startup-idle-tasks-finished` when the idle startup tasks are done, and
  `browser/components/StartupRecorder.sys.mjs` records what loaded before it when `browser.startup.record` is true
  (default false, Y#2060). Sadim turns telemetry off (`toolkit.telemetry.unified` false); whether about:telemetry
  still shows the milestones in Sadim is `[CONFIRM]` on a build. `Services.startup.getStartupInfo()` gives the same
  timestamps to a chrome script, which works without telemetry. Mozilla's own startup tests are Talos `ts_paint` and
  `sessionrestore` (`testing/perfdocs/generated/talos.rst`).

## 3. Preferences

Each entry: the name, the ESR 153 default and its Searchfox line, what it does, and the risk of changing it.

### 3.1 Processes and Fission

Opened: firefox-source-docs.mozilla.org/dom/ipc/process_model.html. With Fission, each site gets its own
`webIsolated=$SITE` process type ("will only load content from the named site"); the shared `web` type holds
"web content which cannot be attributed to a specific origin with Fission enabled, such as user-initiated data: URI
loads". Preallocated processes: "default count: 3 (dom.ipc.processPrelaunch.fission.number, ...) The count of
preallocated processes can vary depending on various factors, such as the memory available in the host system."
The 2021 announcement (opened, hacks.mozilla.org, 2021-05-18) says Fission exists to stop "Spectre-like attacks"
reading another site's memory, so the number of sites per process is the security line; the number of processes per
site is not.

- `fission.autostart` = true. Y#6631. Turns site isolation on. Risk if false: different sites can share a process
  again. Keep.
- `fission.webContentIsolationStrategy` = 1. Y#6675. Source: `dom/ipc/ProcessIsolation.cpp` 58 to 73: 0
  `IsolateNothing`, 1 `IsolateEverything`, 2 `IsolateHighValue` (only sites given a `highValue*` permission are
  isolated; Android uses it, per the comment above the pref). Risk of 0 or 2: weakens site isolation. Keep 1.
- `dom.ipc.processCount` = 8 on desktop. A#1865. The size of the shared `web` pool; under Fission it only hosts
  content that has no site. Lowering it (for example to 4) does not change site isolation. Risk: low; little web
  content uses this pool with Fission on.
- `dom.ipc.processCount.webIsolated` = 4 on desktop, 1 on Android. A#1889 and A#1887. "Maximum number of isolated
  content processes per-origin" (comment at A#1885). Lowering it to 1 puts all tabs of one site in one process; two
  different sites still never share. Risk: a heavy tab janks or crashes the other tabs of the same site.
- `dom.ipc.processPrelaunch.enabled` = true. F#2743. Keeps spare content processes started so a new site loads
  sooner.
- `dom.ipc.processPrelaunch.fission.number` = 3 on desktop, 1 on Android. Y#3669. Source:
  `dom/ipc/PreallocatedProcessManager.cpp` 172 to 178 drops it to 1 when the physical memory is at most
  `dom.ipc.processPrelaunch.lowmem_mb` = 4096 (Y#3680). So a 4 GB machine already gets one spare process.
  The size comes from `PR_GetPhysicalMemorySize`, which on Linux is `sysconf(_SC_PHYS_PAGES)`
  (`nsprpub/pr/src/misc/prsystem.c` 236 to 239): the machine's RAM, not a cgroup limit.
- `dom.ipc.keepProcessesAlive.privilegedabout` = 1. A#1898. Keeps the new tab's process alive "we do not want to
  throw content processes out every time we navigate away from about:newtab". Risk of 0: slower new tabs.
- `dom.ipc.processCount.extension` = 1. A#1876. All add-ons share one process ("Currently all extensions share a
  single content process", process model page).

### 3.2 Tab unloading on low memory

Opened: hacks.mozilla.org/2021/10/tab-unloading-in-firefox-93 (2021-10-05). Firefox unloads tabs when memory is "so
critically low that a crash is imminent", "in least-recently-used order"; sound, picture in picture, pinned and WebRTC
tabs "are weighted more heavily"; "Tabs in the foreground are never unloaded". In the Nightly experiment "we found an
overall significant decrease in browser crashes and content process crashes" and "people who had tab unloading
enabled were able to use the browser for longer periods of time". On Windows the trigger is the commit space falling
under `browser.low_commit_space_threshold_mb`. The author's reply in the comments: it can be turned off with
`browser.tabs.unloadOnLowMemory`.

Linux, opened through Bugzilla's REST API:

- Bug 1780058 (2022-07-18): unloads "very frequently on their linux machine, despite there being plenty of actually
  free memory" because ZFS caches were not counted; "Turn off tab unloading on Linux" landed on mozilla-central on
  2022-07-26. Still open in 2026: "If the unloading on low-memory stays disabled by default, could about:unloads at
  least say so?" (2026-08-15).
- Bug 1982423, ASSIGNED, not landed: use Linux pressure stall information (`/proc/pressure/memory`, `some_avg10`)
  to trigger unloading; the patch of 2026-03-23 adds a pref `browser.memory_psi_some_threshold` (default 10). ESR 153
  reads PSI for reporting (`xpcom/base/AvailableMemoryWatcherLinux.cpp` 29 to 175) but has no PSI pref; the trigger
  is still `/proc/meminfo`.
- Bug 1687173 (2021-01-17, UNCONFIRMED): with earlyoom, "browser.tabs.unloadOnLowMemory = true still gets Firefox
  killed by earlyoom". A reply: "earlyoom is very aggressive by default".

Prefs:

- `browser.tabs.unloadOnLowMemory` = true on Windows and macOS, false elsewhere. F#1138 and F#1140. Sadim sets true.
  Risk on Linux: the spurious unloads of bug 1780058.
- `browser.low_commit_space_threshold_mb` = 200 (Windows and Linux). Y#1798. On Linux, source:
  `AvailableMemoryWatcherLinux.cpp` 283 to 301: memory is low when `MemAvailable` is at most
  `browser.low_commit_space_threshold_percent` of `MemTotal` or under this many MB. It polls every 5 s, every 1 s
  while low (163 to 167).
- `browser.low_commit_space_threshold_percent` = 5 (Linux only). Y#1808. On a 4 GB machine 5% is about 205 MB, so the
  two thresholds meet. Raising it to 10 starts unloading at about 410 MB free. Risk: more unloads, and on ZFS or with
  a large page cache, unloads with memory to spare (bug 1780058). A Hacker News user suggests tuning this pref
  (opened, news.ycombinator.com/item?id=46417742, 2025-12-29).
- `browser.tabs.min_inactive_duration_before_unload` = 600000 (10 minutes). F#1145. A tab used in the last 10
  minutes is not unloaded for low memory.
- `browser.tabs.fadeOutExplicitlyUnloadedTabs` = true. F#2700. Greys the icon of a tab unloaded by hand (Sadim also
  marks timed unloads).
- macOS only: `browser.lowMemoryResponseMask` (0 on release, 3 on Nightly) and `browser.lowMemoryPollingIntervalMS`
  10000 (`firefox.js` 1148 to 1173).

### 3.3 Background timers

Opened: developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout, "Timeouts in inactive tabs": "Firefox Desktop has
a minimum timeout of 1 second for inactive tabs", "Firefox does not throttle inactive tabs if the tab contains an
AudioContext", and tracking scripts in background tabs get "10,000 ms ... 30 seconds after a document has first
loaded". Chrome's "intensive throttling" (Chrome 88, January 2021) checks timers "once per minute" after a page "has
been invisible for more than 5 minutes" and "silent for more than 30 seconds".

- `dom.min_timeout_value` = 4 ms. Y#3941. The clamp for nested timers. Keep.
- `dom.min_background_timeout_value` = 1000 ms. Y#3947. The background clamp. Risk if raised: pages that poll every
  second (chat, mail, dashboards) update late.
- `dom.min_background_timeout_value_without_budget_throttling` = 1000 ms. Y#3953. Used when budget throttling is off.
- `dom.timeout.enable_budget_timer_throttling` = true. Y#5503. Background tabs spend from a time budget.
- `dom.timeout.throttling_delay` = 30000 ms. Y#5546. "Delay in ms from document load until we start throttling
  background timeouts." Sadim's energy saver sets 10000.
- `dom.timeout.background_throttling_max_budget` = 50 ms. Y#5484. The most budget a background tab can bank.
- `dom.timeout.background_budget_regeneration_rate` = 100. Y#5471. "Time (in ms) that it takes to regenerate 1ms."
  So a background tab earns 1 ms of timer run time per 100 ms, about 1% of a core. Sadim's energy saver sets 200.
- `dom.timeout.budget_throttling_max_delay` = 15000 ms. Y#5497. "The maximum amount a timeout can be delayed by
  budget throttling." Raising it (Chrome waits up to a minute) saves more wakeups and delays more.
- `layout.frame_rate` = -1 (the display's rate). Y#11366. The energy saver sets 30.

### 3.4 Preloading and prefetching

- `network.prefetch-next` = true. A#1348. Fetches `<link rel="next">` and `<link rel="prefetch">`. Risk if false:
  pages that prefetch their next step load it on click instead; on a slow disk and network, true spends bandwidth and
  cache on pages that may never open.
- `network.dns.disablePrefetch` = false. Y#15367. "This preference can be used to turn off DNS prefetch."
- `network.dns.disablePrefetchFromHTTPS` = false. Y#15220. The same for pages served over HTTPS (that is, for
  `<link rel="dns-prefetch">`; anchors on HTTPS pages are already off, next entry).
- `dom.prefetch_dns_for_anchor_http_document` = true (Sadim false). Y#4218. `dom.prefetch_dns_for_anchor_https_document`
  = false. Y#4224.
- `network.predictor.enabled`: not in ESR 153. Bug 2006028 "Remove predictor code", FIXED 2025-12-19, target
  Firefox 148 (opened, Bugzilla REST). Only `network.predictor.enable-hover-on-ssl` = false is left (Y#14834).
- `network.http.speculative-parallel-limit` = 20. A#1228. Allows preconnects (mousedown on a link).
- `browser.urlbar.speculativeConnect.enabled` = true (Sadim false). F#408.
- `browser.places.speculativeConnect.enabled` = true. F#1545.
- `network.early-hints.enabled` = true. Y#15117. Speculation Rules are not in Firefox 153 (performance.md section 4).
- `browser.newtab.preload` = true. F#1838. "Activates preloading of the new tab url": a hidden new tab is kept ready.
  Risk if false: each new tab builds its page on open.
- `browser.startup.homepage.abouthome_cache.enabled` = true. F#311. A cached copy of the home page for the first
  window.

### 3.5 Session store and disk writes

- `browser.sessionstore.interval` = 15000 ms. Y#2017. "Minimal interval between two save operations in milliseconds
  (while the user is active)." At most 3600 / 15 = 240 writes of the session file an hour of active use; 120 at 30 s,
  60 at 60 s.
- `browser.sessionstore.interval.idle` = 3600000 (1 hour). F#1458. The interval while the user is idle.
- `browser.sessionstore.idleDelay` = 180 s. F#1462. When the user counts as idle.
- `browser.sessionstore.restore_on_demand` = true. F#1506. Restored tabs load only when selected.

Opened: servethehome.com/firefox-is-eating-your-ssd-here-is-how-to-fix-it (2016-09-23, Firefox 49 era): "it would
invariably write at least 10GB per day to the SSD" with browser windows idle, between `recovery.js` and the cookie
files; setting the interval to 30 minutes cut it to "about 2GB". A Mozilla Session Restore developer replied that a
real fix "requires completely re-architecturing Session Restore". These numbers are ten years old; the file is now
`recovery.jsonlz4` and the idle interval above did not exist then. Measure before acting (section 5).

### 3.6 Disk and memory cache

- `browser.cache.disk.enable` = true. Y#1098.
- `browser.cache.disk.smart_size.enabled` = true. Y#1155. Firefox sizes the disk cache itself.
- `browser.cache.disk.capacity` = 256000 KB. Y#1162. Used only when smart sizing is off.
- `browser.cache.memory.enable` = true. Y#1143. `browser.cache.memory.capacity` = -1 (automatic). Y#1168.
- `browser.cache.disk.metadata_memory_limit` = 1024 KB. Y#1149.

Risk of turning the disk cache off on an old machine: every visit downloads again, and a slow network costs more than
a slow disk. Not a candidate without a measurement.

### 3.7 Images

- `image.mem.discardable` = true. Y#8903. Decoded images can be thrown away and decoded again.
- `image.mem.animated.discardable` = true. Y#8910.
- `image.decode-immediately.enabled` = false. Y#8855. Images decode when needed, not on load.
- `image.mem.decode_bytes_at_a_time` = 16384. Y#8896. Decoding in slices keeps the main thread free.
- `image.mem.surfacecache.max_size_kb` = 2024 * 1024. Y#8954. `image.mem.surfacecache.size_factor` = 4. Y#8970.
  `image.mem.surfacecache.min_expiration_ms` = 60 * 1000. Y#8961. The decoded image cache is capped at the smaller of
  the maximum and a share of memory set by the size factor [the exact formula is in `image/SurfaceCache.cpp`, not read
  here].

The defaults already favour low memory. Not a candidate.

### 3.8 Fonts

- `gfx.downloadable_fonts.enabled` = true. A#378. Web fonts (`@font-face`) load.
- `gfx.downloadable_fonts.fallback_delay` = 3000 ms. A#379. How long text stays invisible while a web font loads;
  `gfx.downloadable_fonts.fallback_delay_short` = 100 ms. A#380.
- `gfx.downloadable_fonts.disable_cache` = false. Y#7641. Source: a user font is cached by its address and principal
  (`gfx/thebes/gfxUserFontSet.h` 350, `UserFontCache`); the cache is per process.
- `gfx.bundled-fonts.activate` = -1. Y#7730. Fonts in the application's `fonts/` folder are loaded as system fonts;
  -1 means "Auto behavior based on OS version (currently, disables loading on 'low-memory' Android devices)".
- `gfx.e10s.font-list.shared` = true. Y#7674. The system font list lives in shared memory for all processes.
- `layout.css.font-visibility` = 3. Y#10865. Which system fonts pages may match (3: user-installed too).

## 4. Other browsers

| Browser | Mechanism | Documented threshold or claim | Source |
| --- | --- | --- | --- |
| Chrome | Memory Saver, Energy Saver | Up to 40% and 10 GB less memory; Energy Saver from 20% battery | Opened |
| Edge | Sleeping tabs (freeze), discard | 2 hours; 32% less memory, 37% less CPU per sleeping tab | Opened |
| Brave | Chromium's Memory Saver | Off on a new profile; Brave's own test: 28% less memory | Opened |
| Opera GX | GX Control limiters | RAM "hard limits"; suggests 50 to 60% of RAM | Opened |
| Vivaldi | Memory Saver | Four levels; rarely visited tabs hibernate sooner | Opened |

Details:

- **Chrome.** Opened: blog.google/products/chrome/new-chrome-features-to-save-battery-and-make-browsing-smoother/:
  "two new performance settings so Chrome uses up to 40% and 10GB less memory"; Energy Saver acts "when your device
  battery level reaches 20%" by "limiting background activity and visual effects for websites with animations and
  videos". The fetched text carries no date; several search results date it December 2022 (search result only).
  Google publishes no method for the 40%. The 2, 4 and 6 hour modes and the protected tab list are in
  performance.md section 1, from Chromium's source.
- **Edge.** Opened: blogs.windows.com/msedgedev/2020/12/09/sleeping-tabs-beta-performance/ (2020-12-09): "Using
  sleeping tabs on Microsoft Edge typically reduces memory usage by 32% on average. It also increases your battery
  life as a sleeping tab uses 37% less CPU on average than a non-sleeping tab", "aggregated across ~40,000 devices"
  in Canary and Dev. Opened: support.microsoft.com/en-us/edge/learn-about-performance-features-in-microsoft-edge:
  "puts background tabs to sleep after two hours of inactivity"; "Sleeping tabs builds on the core of Chromium's
  freezing technology. Freezing pauses a tab's script timers"; a sleeping tab "simply pauses the page" while a
  discarded tab is unloaded; the never-sleep list (visible, sharing a BrowsingInstance, intranet, DevTools, camera or
  microphone, casting, the user's list, WebUSB). Energy saver was "formerly known as efficiency mode". A later Edge
  claim of the same 32% across "roughly 13000 devices" is search result only (bleepingcomputer.com).
- **Brave.** Brave's settings rename Chromium's Memory Saver and Energy Saver; no change to discarding was found in
  brave-core (performance.md section 1; Brave's help page returned 403 there). A Brave Community thread quotes
  Chromium's `HeuristicMemorySaverPolicy` discarding by "available physical memory" (search result only,
  community.brave.app/t/why-doesnt-the-memory-saver-function-work/492650). Brave's own benchmark is in section 5.
- **Opera GX.** Opened: opera.com/gx/features/gx-control: "RAM limiter Set hard limits or fine-tune exactly how much
  memory GX can use", "CPU control Throttle background tabs", "Enable hard limits if you want GX to immediately drop
  non-active tabs from memory", and for a mid-tier system "setting the limits so that Opera GX uses roughly 50-60% of
  your available RAM". No measured effect is published.
- **Vivaldi.** Opened: help.vivaldi.com/desktop/tabs/memory-saver/: "automatically hibernating tabs that haven't been
  used in a while"; "Tabs that you rarely visit will be hibernated a lot sooner than the ones you view often. Tabs
  playing media, including forms, updating frequently (e.g. a mailbox), etc. will be kept active for longer";
  levels "Never Save Memory, Minimum Savings, Balanced Savings, Maximum Savings"; a reactivated tab reloads, "you may
  lose your place on the page". No numbers.
- **Firefox.** Unloads only near out-of-memory (section 3.2); EcoQoS for background processes on Windows 11
  (`dom.ipc.processPriorityManager.backgroundUsesEcoQoS`, true in `firefox.js` 2718 on Windows; bug 1796525 in
  performance.md).

## 5. Benchmarks, 2024 to 2026

None of these used a 2 core, 4 GB machine. Methods differ (private working set, USS, RSS, PSS), so compare within one
row only.

- **MakeUseOf, 2026-07-17.** Windows; 10 sites; private working set every 2 s for 5 minutes; median of 3 runs.
  Memory: Brave 738.8 MB, Chrome 1,460.7, Edge 1,827.4, Opera 1,908.0, Firefox 2,018.5. Speedometer not run.
- **ComputingForGeeks, updated 2026-10-02.** Virtual machines on one host, no GPU; 10 tabs read after 90 s, median
  of 3. Memory on Ubuntu (USS): Firefox 2,483 MB; on Windows (private working set): Brave 943, Chrome 1,876, Firefox
  2,523. Speedometer 3.1, median of 5, Ubuntu: Chrome 21.6, Brave 20.4, Firefox 18.7, Edge 16.8; Windows: Chrome
  22.3, Edge 22.5, Brave 21.1, Firefox 18.5.
- **Notebookcheck, 2025-03-10.** Windows 10, Core i7-1195G7, 16 GB; tested 2025-03-09. Memory: Chrome 134 1,516 MB,
  Edge 1,486, Firefox 136 1,327, Brave 860. Speedometer not run.
- **TechWhack, updated 2026-11-24.** MacBook Pro M2 Max; 3 runs; Firefox driven by automation. Speedometer 3.1:
  Chrome 42.9, Edge 39.5, Brave 38.5, Firefox 28.8. Memory not measured.
- **Brave (the vendor), 2026-09-02.** Mac mini M2, 8 GB; 50 sites, 10 repeats, browser order randomized; RSS via
  `ps`. Memory: Brave about 1,200 MB, Chrome 1,750, Edge 1,620, Firefox 1,650. Speedometer 3.1: Brave, Chrome and
  Edge close, Firefox lower (chart only, no numbers in the text).
- **Sadim, 2026-12-11** (performance.md section 6). 8 vCPU sandbox pinned to 4 cores; five sites, PSS after 30 s;
  10 rounds. Memory: Sadim 1,356 MB, ESR 1,376, Brave 979. Speedometer 3.1: Sadim 32.7, ESR 33.9, Brave 43.4.

Sources, all opened:

- makeuseof.com/measured-which-browser-really-eats-most-ram-meme-out-of-date/ (Published Jul 17, 2026): "Firefox
  stayed heaviest"; Firefox "groups more work into fewer, larger processes"; average processes Brave 18.3, Chrome
  53.3, Firefox 47.7.
- computingforgeeks.com/best-web-browsers-for-windows-and-linux/ (Updated Oct 2, 2026): Speedometer and JetStream
  served locally "started with ?startAutomatically=true"; "There's no GPU passthrough"; Firefox "was also the heaviest
  browser on Ubuntu after Opera, at 2,483 MB for ten tabs"; on Windows Brave "943 MB for ten tabs, where Chrome used
  1,876 MB", with "21 to 23 processes there, against 56 to 82 for Chrome".
- notebookcheck.net/Checking-how-much-RAM-popular-Web-browsers-use.975889.0.html (Published 03/10/2025): written for
  "those of us stuck with low-RAM systems"; notes Windows takes "around 2 GB" of a 4 GB laptop. The page title says
  4 tabs (search result snippet); the opened text lists the results above.
- techwhack.com/apps/best-web-browser/ (Updated Nov 24, 2026): "we drove it with test automation, which can slow a
  browser down, so read that gap as a rough signal".
- brave.com/blog/brave-outperforms-other-browsers/ (Published Sep 2, 2026): "Uses on average 28% less memory";
  Firefox was "Playwright Gecko 146.0.1". A vendor test on its own product.
- Search result only, not opened: superchargebrowser.com says "As of July 2026, Firefox 152 uses the least RAM of the
  mainstream browsers", which contradicts the opened tests; admin365.blog (2026-01-19) lists Brave 45.7 on Speedometer
  3.1; kikostool.com lists Brave at 610 MB.

The pattern across the opened tests: Brave uses the least memory and Firefox the most or near the most; on Speedometer
3.1 the fastest Chromium browser leads Firefox by 15 to 50% depending on the machine. Brave's lead comes with its ad
blocker and Chromium's process model (performance.md section 6); Sadim's memory saver and Strict tracking protection
are its nearest equivalents.

## 6. What users say about old and low-RAM machines

All opened through api.pullpush.io (Reddit) and hn.algolia.com (Hacker News) on 2026-12-11; dates are the comment's.

1. Firefox, 2025-04-06: "next to impossible to run FF any more - with a couple of tabs and YT it consumes almost all
   RAM and freezes" (4 GB laptop, Linux Mint).
   https://www.reddit.com/r/firefox/comments/1jrrt4v/firefox_keeps_hogging_up_all_my_memory_how_do_i/mlp9obk/
2. Firefox, 2026-06-02: "Firefox is very slow on my old PC with Ryzen 5 3400G. Meanwhile, it works as fast as
   Chromium browsers on my laptop".
   https://www.reddit.com/r/firefox/comments/1tumai5/just_quit_edge/opaotp8/
3. Firefox, 2026-05-19: "I use a 20yr old laptop. Any 'extras' are v noticable. ... firefox now making it slow".
   https://www.reddit.com/r/firefox/comments/1thhg1d/ai_everywhere/omn37ks/
4. Firefox, 2026-10-04: "I only noticed it when using on really old hardware. Like laptop with 8GB ram using a few
   tabs." https://www.reddit.com/r/firefox/comments/1wwzwdq/firefox_1570_has_some_serious_memory_leaks/pdua202/
5. Firefox to Edge, 2024-01-31: "low-spec computer (Celeron 6305, 4GB Ram, Windows 11), and Firefox just did not run
   well on it. I switched over to Edge". https://news.ycombinator.com/item?id=39203131
6. Chrome, 2026-05-12: "old laptop with intel hd 4000, and Chrome downloaded the 4gb AI model, i have to disable it
   because of performance lost".
   https://www.reddit.com/r/chrome/comments/1tbebqq/latest_chrome_update_broke_fullscreen_playback_on/olgbbhv/
7. Brave, 2026-01-08: "My Brave is still consuming about 4GB-4,5GB (in Windows 11) of RAM".
   https://www.reddit.com/r/brave/comments/1q6b120/thoughts/nyd9s2t/
8. Edge, 2024-11-20: "I was wondering why my old laptop has trouble loading Edge now."
   https://www.reddit.com/r/MicrosoftEdge/comments/1guqvtd/reverting_tab_groups_change/ly2v1p7/
9. Edge, 2026-08-20, in a thread titled "youtube videos use 100% cpu": "In my old Intel 4th gen laptop, the hardware
   video decoding won't work unless I set video ram to 512MB in bios config".
   https://www.reddit.com/r/MicrosoftEdge/comments/1vq829i/youtube_videos_use_100_cpu/p4utqd6/
10. Any browser, 2026-05-17: an old Core 2 Duo with an SSD is "snappy and usable ... up until you open a web browser
    or Electron app. Then it all falls apart." https://news.ycombinator.com/item?id=48170043
11. Any browser, 2026-03-07: "It's got 4GB RAM and a modest Intel i3. KDE runs flawlessly. While modern web browsers
    struggle with more than a few tabs open." https://news.ycombinator.com/item?id=47284267
12. Firefox on Linux, 2022-12-14 (older, kept for the pref): "a machine with 3.23GB of RAM ... Currently I have out
    of memory crashes" after tab unloading was turned off on Linux.
    https://bugzilla.mozilla.org/show_bug.cgi?id=1780058

What repeats: video on old hardware, a few tabs filling 4 GB, and large downloads users did not ask for (an AI model).
Sadim already blocks Mozilla's AI features and Smart Tab Groups' model (`settings/prefs.js`).

## 7. Method: emulating an old machine on Linux

**Cores.** `taskset -c 0-1 <browser>` pins a process and its children to two cores, as `bench.py --cpus` already does
with four. The cgroup form is `systemd-run --user --scope -p AllowedCPUs=0-1 ...`. Opened:
freedesktop.org/software/systemd/man/latest/systemd.resource-control.html: `AllowedCPUs=` "Restrict processes to be
executed on specific CPUs".

**Memory.** Opened, same page: `MemoryMax=` "Specify the absolute limit on memory usage of the executed processes in
this unit. If memory usage cannot be contained under the limit, out-of-memory killer is invoked inside the unit. It is
recommended to use MemoryHigh= as the main control mechanism and use MemoryMax= as the last line of defense."
`MemorySwapMax=` limits swap. Opened: docs.kernel.org/admin-guide/cgroup-v2.html: `memory.max` "If a cgroup's memory
usage reaches this limit and can't be reduced, the OOM killer is invoked in the cgroup"; `memory.high` "Going over the
high limit never invokes the OOM killer".

**The catch for Firefox.** Firefox does not see a cgroup limit. Its Linux low-memory check reads `MemAvailable` and
`MemTotal` from `/proc/meminfo` (`AvailableMemoryWatcherLinux.cpp` 172 and 283 to 301), and its spare-process rule
reads the machine's RAM (`PR_GetPhysicalMemorySize`, section 3.1). Inside `systemd-run -p MemoryMax=4G` on a 30 GB
host, Firefox thinks it has 30 GB: tab unloading never fires, three spare processes start, and the cgroup's OOM killer
ends the run instead. Chromium's discarding may read memory differently `[CONFIRM]`. So:

- For tab unloading and the spare-process rule, use a virtual machine with 2 vCPUs and 4 GB (or 2 GB), for example
  QEMU with `-smp 2 -m 4G`, or boot the host with the kernel option `mem=4G` [the boot option is from the kernel's
  parameter list, not opened here].
- `systemd-run --user --scope -p MemoryHigh=3G -p MemoryMax=4G -p MemorySwapMax=1G -p AllowedCPUs=0-1 <browser>` is
  still useful for repeatable pressure on Speedometer and page load, and shows which browser survives a hard limit.
  Record OOM kills from `memory.events` in the scope's cgroup folder.

**Startup.** Cold start as `bench.py` does it (page cache dropped). For Gecko builds, also read
`Services.startup.getStartupInfo()` (`main`, `firstPaint`, `sessionRestored`) and the time to
`browser-startup-idle-tasks-finished` (section 2). Brave has no equivalent; compare first window only.

**Wakeups and CPU.** Opened: man7.org/linux/man-pages/man5/proc_pid_status.5.html lists `voluntary_ctxt_switches`
and `nonvoluntary_ctxt_switches` per process; sum the deltas over 5 minutes for every process of the browser with
ten background tabs and nothing in front. `powertop` and `perf` (Firefox's power docs, section 2) give the
system's wakeups per second and their sources. Firefox's own guidance: sample at low rates, because sampling causes
wakeups.

**Disk written.** Opened: man7.org/linux/man-pages/man5/proc_pid_io.5.html: `write_bytes` is "The number of bytes
really sent to the storage layer", minus `cancelled_write_bytes` for truncated writes. Read it for the parent process
(the session file and cookies are written there) at the start and after one hour idle and one hour of scripted use;
the difference is bytes written per hour. Note the counter includes "waited-for children".

**Speedometer.** Opened: browserbench.org/Speedometer3.1/about.html: it "measures Web application responsiveness by
timing simulated user interactions" across todo lists, rich text editors, charts and a news site, and "should not be
used as a way to compare the performance of different JavaScript frameworks". `bench.py` runs Speedometer 3.1 from
`https://browserbench.org/Speedometer3.1/?startAutomatically=true` or a local copy of the `release/3.1` branch. Keep
3.1 for every run in this round; a 3.0 score is not comparable.

**Memory.** PSS of the whole process tree (`bench.py`), plus an about:memory report saved for Gecko builds so the
difference can be read by process type.

## 8. Candidate changes for Sadim

Each candidate would be measured on the virtual machine of section 7 (2 vCPUs, 4 GB, then 2 GB), Sadim against Brave
and against Sadim without the change, with `bench.py`'s 10 rounds and the interquartile ranges. None is decided:
every one is `[CONFIRM]` with the owner.

### 8.1 Tab unloading on low memory, with an Efficiency setting

- **Mechanism.** Keep `browser.tabs.unloadOnLowMemory` true. Add a Settings, Performance choice "Efficiency" that,
  when on, sets `sadim.memorysaver.timeoutMinutes` to 30 (from 120), `browser.low_commit_space_threshold_percent` to
  10 (from 5, Y#1808) and `browser.low_commit_space_threshold_mb` to 400 (from 200, Y#1798). Turn Efficiency on by
  default when the machine has 4 GB or less, the same test Firefox uses for spare processes
  (`dom.ipc.processPrelaunch.lowmem_mb` 4096, `PreallocatedProcessManager.cpp` 172 to 178).
- **Expected effect.** Edge measured 32% less memory with sleeping tabs over about 40,000 devices; Chrome claims up to
  40%. Mozilla measured fewer crashes and longer sessions with low-memory unloading (section 3.2). These are other
  browsers' numbers; Sadim's has to be measured.
- **Risk.** Reloading a tab costs network and CPU, which an old machine has least of, and state a page keeps only in
  script is lost. On Linux, spurious unloads with ZFS or a large page cache (bug 1780058). Earlier unloading cannot
  help when a single tab is too large.
- **Measure.** Twenty tabs from `tests/bench/sites.json` opened one a minute: count unloads (the
  `sadim-memory-saver-unloaded` notification and about:unloads), PSS every 10 s, OOM kills, and the time to show an
  unloaded tab again.

### 8.2 Fewer content processes, only where Fission allows

- **Mechanism.** On Efficiency: `dom.ipc.processCount.webIsolated` 4 to 1 (A#1889; Android's value) and
  `dom.ipc.processCount` 8 to 4 (A#1865). Never change `fission.autostart` (Y#6631) or
  `fission.webContentIsolationStrategy` (Y#6675): strategy 2 is the one that weakens site isolation.
- **Expected effect.** Fewer processes when several tabs show the same site, and each Gecko process has a fixed cost.
  No Mozilla figure for this was found. MakeUseOf counted 47.7 processes for Firefox against 18.3 for Brave with 10
  tabs (section 5).
- **Risk.** Tabs of one site share one process: a heavy or crashing tab takes its same-site tabs with it. Two
  different sites still never share a process.
- **Measure.** Ten tabs, five of them on one site (for example five Wikipedia articles): process count in
  about:processes, PSS, and Speedometer 3.1 with those tabs open in the background.

### 8.3 Background timer throttling

- **Mechanism.** Apply the energy saver's timer values when Efficiency is on, not only on battery:
  `dom.timeout.throttling_delay` 30000 to 10000 (Y#5546), `dom.timeout.background_budget_regeneration_rate` 100 to
  200 (Y#5471). Leave `layout.frame_rate` at the display's rate (it affects the page in front) and
  `dom.min_background_timeout_value` at 1000 (Y#3947).
- **Expected effect.** Fewer wakeups from background tabs. Firefox's power docs: reducing wakeups is "one of the best
  ways to reduce power consumption". No published Mozilla number for these two prefs; Chrome's intensive throttling
  goes further (one check a minute, MDN).
- **Risk.** Chat, mail and dashboard tabs in the background update later. Tabs with an AudioContext are not
  throttled (MDN).
- **Measure.** Ten background tabs, five minutes, nothing in front: voluntary context switches per content process
  (`/proc/<pid>/status`), CPU time, and `powertop` wakeups per second; then a chat page's message delay.

### 8.4 Lazy-loading unused features

- **Mechanism.** Start the Tor and VPN components when the user first opens a Tor window or a VPN profile, not at
  `browser-before-ui-startup` (`components/tor/SadimTor.manifest`, `patches/0070-sadim-vpn-component.patch`), unless
  a kill switch or an Onion-Location check needs them earlier `[CONFIRM]` with their owners. Make the Wasl add-on's
  background an event page (`"persistent": false` in `extensions/wasl/extension/manifest.json`;
  `extensions.eventPages.enabled` is true, `all.js` 1766), so Firefox can stop it while the panel is closed.
- **Expected effect.** Less work before the first window and a smaller extension process. No external number applies;
  this is Sadim's own code.
- **Risk.** A late start must not open a window to the network before the VPN kill switch is in place; an event page
  loses in-memory state when it stops, so the Wasl add-on must keep its state in `storage`.
- **Measure.** Cold start to first window and to `browser-startup-idle-tasks-finished`; with `browser.startup.record`
  true (Y#2060), the modules loaded before idle; the extension process's PSS after 10 minutes with the panel closed.

### 8.5 A lighter new tab

- **Mechanism.** On Efficiency, the new tab shows the plain background instead of the picture of the day
  (`sadim.home.background`), and keeps the clock and the weather. Test `browser.newtab.preload` (F#1838) false
  against true; keep `dom.ipc.keepProcessesAlive.privilegedabout` 1 (A#1898).
- **Expected effect.** No picture download and decode per day, and, with preload off, no hidden new tab page in
  memory. No external number; measure.
- **Risk.** Preload off makes every new tab build its page on open, which an old CPU feels; the picture is part of
  Sadim's look.
- **Measure.** PSS of the privileged about process with preload on and off, time from Ctrl+T to the page's first
  paint, bytes downloaded per new tab.

### 8.6 Fonts loaded once

- **Mechanism.** Point the theme's IBM Plex Sans Arabic `@font-face` rules at the bundled copy
  (`src: local("IBM Plex Sans Arabic"), url(...)`), keeping `size-adjust` and the overrides, which only `@font-face`
  can carry. Bundle Sora the same way and do the same for it. The bundled fonts load once as system fonts
  (`gfx.bundled-fonts.activate` -1, Y#7730) into a font list shared by every process (`gfx.e10s.font-list.shared`
  true, Y#7674); `@font-face` files are cached per process (`UserFontCache`, section 3.8).
- **Expected effect.** Each process that shows a Sadim page stops decoding its own copy of up to nine font files. Size
  of the saving unknown; measure.
- **Risk.** Whether bundled fonts load on Linux with `-1` is `[CONFIRM]`; if `local()` misses, the `url()` still
  loads, so text never falls back to a wrong face. The Arabic face's metrics must stay as `tokens.css` sets them.
- **Measure.** about:memory diff of the parent, privileged about and one web process (font entries under
  `explicit/gfx`), before and after, with the new tab and Settings open; a screenshot comparison in Arabic and English.

### 8.7 Preload and prefetch defaults

- **Mechanism.** Keep what Sadim has (`browser.urlbar.speculativeConnect.enabled` false, F#408;
  `dom.prefetch_dns_for_anchor_http_document` false, Y#4218) and the click-time ones
  (`network.http.speculative-parallel-limit` 20, A#1228; `browser.places.speculativeConnect.enabled`, F#1545;
  `network.early-hints.enabled`, Y#15117). Test `network.prefetch-next` false (A#1348) on Efficiency.
  `network.predictor.enabled` needs nothing: the predictor is gone since Firefox 148 (bug 2006028).
- **Expected effect.** Less bandwidth and cache churn for pages the user never opens. No external number for Firefox.
- **Risk.** Sites that prefetch their next page (search results, articles split in pages) load it on click instead.
- **Measure.** Bytes received and connections opened (about:networking) over the page load set, and page load time
  under a slow network (`tc qdisc ... netem delay 100ms rate 2mbit`), prefetch on and off.

### Also seen, not in the list

- `browser.sessionstore.interval` 15000 to 60000 (Y#2017) would cap session writes at 60 an hour instead of 240
  (section 3.5). Measure `write_bytes` per hour first; the 2016 numbers predate today's idle interval. Risk: up to a
  minute of tab changes lost in a crash.
