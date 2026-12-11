# Sadim: memory, energy and preloading

Date: 2026-12-10. The research behind Sadim's memory saver, energy saver and preloading defaults
(`components/sadimperformance/`, `settings/prefs.js`), and the benchmark against Firefox ESR 153.9.0, Firefox 162.0
and Brave 1.101.63. Every claim cites a page that was opened, a source file, or a measurement taken here; sources that
blocked the fetch are marked **UNVERIFIED**. Source links to other projects point to their main branch as fetched on
2026-12-10, so line numbers may drift. Firefox lines are from the pinned 153.9.0esr source (`upstream.txt`).

## 1. What other browsers do

| Browser | Unloads by time | Default and choices | Never unloaded | Unloaded tab looks | Energy saver |
| --- | --- | --- | --- | --- | --- |
| Chrome | Memory Saver; off on a new profile (seen in Chrome 159.0.8154.58 on Linux) | Moderate 6 h, Balanced 4 h (recommended), Maximum 2 h; a tab revisited often is not timed | Visible, audible or recently audible, picture in picture, PDF, user list, notifications allowed, camera, mirroring, screen capture, USB, pinned, DevTools open, form input, user edits | Optional dotted ring around the icon | Unplugged, or at 20% and lower; 30 Hz, aligned timer wake-ups, background tabs throttled |
| Edge | Sleeping tabs, on | 2 hours on the support page, 15 minutes in the policy page and on a new profile (seen in Edge 159.0.4402.55 on Linux); 30 s to 12 h | Visible, audio, capture, camera, microphone, mirroring, intranet, DevTools, WebUSB, user list | Dotted ring; fading retired | Unplugged, more at low battery; macOS from 20%, Linux off (seen off) |
| Brave | Chromium's Memory Saver, on System, off on a new profile (seen in 1.101.63 on Linux) | As Chrome when turned on | As Chrome, plus "Always keep these sites active" | As Chrome | As Chrome; no row on a machine without a battery |
| Vivaldi | Memory Saver | Adapts to how often a tab is visited | (not published) | Dimmed icon option | (not studied) |
| Opera | Tab snoozing, on | (not published) | (not published) | (not published) | Battery saver |
| Zen | Its own unloader until 2025-05, now Firefox's | 40 minutes when it had one | Pinned, selected, busy, split view, Glance, picture in picture, sound | Firefox's fade | None |
| Floorp | Tab Auto Unload, off | 10 minutes inactive, or over 2,048 MB | Current, pinned, audio, picture in picture, WebRTC, private, user list | (not studied) | None |
| Firefox 153 | No: only when the system is low on memory | `browser.tabs.min_inactive_duration_before_unload` 10 minutes as a floor | Selected, media, picture in picture, WebRTC, private; pinned weighted | Greyed icon for tabs unloaded by hand | None; EcoQoS for background processes on Windows 11 |

Sources:

- Chrome: support.google.com/chrome/answer/12929150 ("Chrome deactivates tabs that you aren't currently using. When
  you access an inactive tab, it automatically reloads"; the protected list; "the tab icon will be inside a ring").
  The times are in `chrome/browser/performance_manager/policies/memory_saver_mode_policy.cc` L225 to L230
  ("kConservative: return base::Hours(6); ... kMedium: return base::Hours(4); ... kAggressive: return
  base::Hours(2)"), mapped to the labels in `chrome/app/settings_strings.grdp` L990 to L1008; the mapping is a reading
  of the code, Google does not state it. The revisit limit is L163 and L237 to L242. The full protected list is
  `discard_eligibility_policy.cc` L285 to L449. Energy Saver: the support page ("works automatically whenever your
  device is unplugged, or when your battery is low"), `battery_saver_mode_manager.cc` L83
  (`StartThrottlingAllFrameSinks(base::Hertz(30))`) and L522 (`kLowBatteryThresholdPercent = 20`).
- Chrome and Edge, opened on new profiles on 2026-12-11 (Linux, 1440x900):

[Chrome 159's Performance settings on a new profile, Memory Saver off](../GALLERY.md) (`docs/research/img/chrome-settings-performance-en-2026-12-11.png`)

[Edge 159's Performance settings on a new profile, sleeping tabs on after 15 minutes, energy saver off](../GALLERY.md) (`docs/research/img/edge-settings-performance-en-2026-12-11.png`)

- Edge: support.microsoft.com, "Learn about performance features in Microsoft Edge" ("puts background tabs to sleep
  after two hours of inactivity"; "We no longer fade sleeping and discarded tabs. Dotted circles appear around
  inactive tabs"); learn.microsoft.com/en-us/deployedge/microsoft-edge-policies/sleepingtabstimeout ("By default,
  this timeout is 900 seconds (15 minutes)"). The two pages disagree; both are quoted. Microsoft's measured gain:
  blogs.windows.com/msedgedev/2020/12/09/sleeping-tabs-beta-performance ("typically reduces memory usage by 32% on
  average... a sleeping tab uses 37% less CPU on average", about 40,000 devices).
- Brave: `brave-core` `app/settings_brave_strings.grdp` L311 to L315 (its own names for Chromium's features),
  `browser/resources/settings/brave_routes.ts` L155 to L157 (the Performance page is folded into System); no change
  to how discarding works was found. Its help page returned 403 (**UNVERIFIED**). The settings page itself was opened
  in Brave 1.101.63 on a new profile on 2026-12-10:

[Brave's Memory section on its System settings page, Memory Saver off](../GALLERY.md) (`docs/research/img/brave-settings-performance-en-2026-12-10.png`)
- Vivaldi: help.vivaldi.com/desktop/tabs/memory-saver ("Tabs that you rarely visit will be hibernated a lot
  sooner"). Opera: help.opera.com/en/latest/features ("Tab Snoozing is enabled by default").
- Zen: github.com/zen-browser/desktop commit `ebfc885` ("Replace zen's tab unloader with firefox's one"); the old
  `ZenTabUnloader.mjs` at `9eb0aa0de4` checked every minute and skipped the tabs listed; the old default
  `zen.tab-unloader.timeout-minutes` 40.
- Floorp: docs.floorp.app/docs/features/performance ("Both are off by default"; "form state, scroll position, and
  video position are whatever the site restores").
- Firefox: mozilla.org Firefox 93 release notes ("When available system memory is critically low, Firefox on Windows
  will automatically unload tabs"); hacks.mozilla.org/2021/10/tab-unloading-in-firefox-93 ("Tabs in the foreground
  are never unloaded"); `browser/components/tabbrowser/TabUnloader.sys.mjs` (the weights); `firefox.js` 1136 to 1141
  (`browser.tabs.unloadOnLowMemory` false on Linux, which Sadim already sets true) and 2700
  (`fadeOutExplicitlyUnloadedTabs`); bugzilla.mozilla.org bug 1796525 (EcoQoS, Firefox 108, "power use caused by a
  background tab be divided by 5" in the developer's tests). Arc's 12-hour archive is from search snippets only
  (**UNVERIFIED**).

## 2. What Firefox 153 already has

Sadim adds as little as it can on top of this.

| Piece | Where | Use in Sadim |
| --- | --- | --- |
| Unload order and the rules for tabs that are never unloaded | `TabUnloader.getSortedTabs(minInactiveDuration)` and `isDiscardable` | The memory saver asks it for tabs older than the timeout, already sorted and filtered |
| Unloading a tab | `gBrowser.prepareDiscardBrowser` (saves session state) then `gBrowser.discardBrowser(tab, false)`, which calls `permitUnload("dontUnload")` and refuses a tab with a dialog (`tabbrowser.js` about 3056 to 3165) | The same calls, not forced, so a page with unsaved input says no |
| Coming back | Selecting the tab restores it from session state: address, history, scroll position, form text (`SessionStore`, `SSTabRestoring`) | Nothing to add; checked live: a Wikipedia page scrolled to 2,400 px came back at 2,400 px |
| The unloaded look | `[pending][discarded]` greys the icon when `browser.tabs.fadeOutExplicitlyUnloadedTabs` is true (`tabs.css` 495 to 530) | The memory saver sets `discarded` too; Sadim mutes the title in `performance.css` and drops Firefox's 1 s fade of the icon, so the change is instant |
| Unload by hand | "Unload Tab" in the tab menu (`browser.tabs.unloadTabInContextMenu`), `about:unloads` | Kept |
| Task Manager | `about:processes`, Shift+Esc, App menu, More tools, Task Manager | Kept; no new panel |
| Exceptions dialog | `preferences/dialogs/permissions.js`, used by IP protection's site list | Reused for "Sites that stay active" (permission `sadim-unload`, DENY) |
| Battery | `navigator.getBattery()`, privileged windows only (`Navigator.webidl` 135 to 138); UPower on Linux, the system on Windows and macOS | Read from a hidden chrome frame |
| Frame rate | `layout.frame_rate`, applied without a restart (`gfxPlatform::ReInitFrameRate`) | 30 while saving; measured 60 to 31.5 frames a second in a page |
| Background timers | `dom.timeout.throttling_delay` 30 s, `background_budget_regeneration_rate` 100, live (`StaticPrefList.yaml`) | 10 s and 200 while saving |
| Frame animations | `gReduceMotion` with the `gReduceMotionOverride` hook (`browser.js` 655 to 666) | Set while saving; pages are not told |

[Firefox's about:unloads, the order the memory saver follows](../GALLERY.md) (`docs/research/img/firefox-about-unloads-en-2026-12-10.png`)

[Firefox's Task Manager (about:processes), kept as it is](../GALLERY.md) (`docs/research/img/firefox-task-manager-en-2026-12-10.png`)

## 3. Sadim's memory saver and energy saver

**Memory saver.** On by default, after 2 hours `[CONFIRM]`. Two hours is the default on Edge's support page (a new
Edge 159 profile showed 15 minutes) and Chrome's shortest mode (a new Chrome 159 profile on Linux had it off); Chrome's recommended mode is 4 hours, and Zen used 40 minutes. A short default costs the user a reload
and any state a web app keeps only in script, so Sadim starts conservative; Settings offers 15 minutes to 12 hours
(Edge's range), including Chrome's 2, 4 and 6 hours. It checks once a minute, like Zen's unloader did, and first
looks for any candidate before asking Firefox for its order, which reads each process's memory.

It never unloads by time: the selected tab, the other page of a split view on screen, pinned tabs (Chrome protects
them; Firefox weights them), tabs playing sound, in picture in picture, using the camera, microphone or screen sharing,
private tabs, a tab still loading, a site allowed to show notifications (Chrome's `kNotificationsEnabled`: the page
must run to notify), and sites on "Sites that stay active". A page that refuses (`beforeunload`, an open dialog) is not
asked again until the user has been back to it. Firefox's low-memory unloading stays on as well.

Not taken, and why: Chrome's rule that tabs revisited often are never timed, which needs per-tab visit counting Firefox
does not keep (a later step); Edge's sleeping tabs, which freeze rather than unload and need engine work; Chrome's and
Edge's dotted ring, which would be a new icon state to draw and mirror. The greyed icon is Firefox's own, and the muted
title reads in the vertical tab list where titles are long.

**Energy saver.** On by default, from 20% battery (Chrome's and Edge's threshold), or whenever unplugged as a choice.
While on: 30 frames a second (Chrome's cap), background timers throttled after 10 s instead of 30 s and given half the
budget, and no frame animations. It changes nothing a page can read, so it cannot be used to fingerprint the battery.
Video is not touched (Chrome lowers video frame rates; Sadim does not, because playback is the one thing a user on a
train is watching). A desktop reports charging and full, so the saver stays off there. Settings shows whether it is
saving now and why.

## 4. Preloading

| Firefox 153 default | What it sends | arkenfox, LibreWolf, Tor | Sadim | Why |
| --- | --- | --- | --- | --- |
| `browser.urlbar.speculativeConnect.enabled` true | Opens a connection to the address bar's autofill guess while the user types | false | **false** | The site learns the user is typing its name before the user chooses it |
| `dom.prefetch_dns_for_anchor_http_document` true | Resolves the host of every link on an http page | DNS prefetch off | **false** | Every link's host goes to the resolver, chosen by the page, not the user; https pages already do not do it |
| `network.prefetch-next` true | Fetches what a page marks `rel=prefetch` | false | true | The page that asked already has the user; MDN: requests carry `Sec-Purpose: prefetch` |
| `network.http.speculative-parallel-limit` 20 | Allows preconnects, used on mousedown | 0 | 20 | A mousedown is the user's choice; turning it off makes every click slower |
| `browser.places.speculativeConnect.enabled` true | Preconnects on mousedown on a bookmark or history entry | false | true | Same: the user is already clicking |
| Link hover preconnect | On http pages only (`network.predictor.enable-hover-on-ssl` false, `nsDocShell.cpp` 12550) | off | kept | The network predictor itself was removed in Firefox 148 (bug 2006028) |

Speculation Rules (`<script type="speculationrules">`) are not in Firefox 153: `HTMLScriptElement::Supports` lists only
classic, module and importmap (`dom/html/HTMLScriptElement.cpp` 337 to 342). MDN's compatibility data lists Firefox as
"preview" with "prefetch of URL list only" (bug 2020702 is open), and Mozilla's standards position is positive on
navigational prefetch and neutral on prerender (github.com/mozilla/standards-positions/issues/620). Chrome's
extended preloading may send pages "through Google servers when requested by other sites" (`settings_strings.grdp`
L1237); Brave turns Chrome's prediction service off (`brave_profile_prefs.cc` L249 to L253). Sadim has nothing like
Chrome's server-assisted preloading and adds none.

Sources for the privacy column: arkenfox `user.js` L202 to L215 and L267 to L269 ("BLOCK IMPLICIT OUTBOUND"),
LibreWolf `librewolf.cfg` L157 and L221 to L229, Tor Browser `001-base-profile.js` L637 to L656 at
`tor-browser-153.9.0esr-16.0-1`. Sadim goes as far as the two prefs above and no further `[CONFIRM]`: the others cost
speed on every click for little privacy, since the page or the user already chose the destination.

## 5. Processes

Sadim keeps Firefox's process model: Fission (a process per site), `dom.ipc.processCount` 8 and
`dom.ipc.processCount.webIsolated` 4. Firefox hid the content process limit from Settings in Firefox 88 when Fission
came (bug 1685961), and the measurement below shows Sadim's memory with five sites no higher than Firefox's.
Task Manager (`about:processes`) already shows each tab's memory and CPU, opens with Shift+Esc and from App menu,
More tools, Task Manager (`menu_taskManager` in `browser-menubar.inc.xhtml`), and can close a tab. A second panel
would repeat it, so there is none.

## 6. Benchmark

Method: `tests/bench/bench.py` on one machine (the [code]smith sandbox: 8 vCPU, 30 GB, Xvfb, software rendering),
with nothing else running (checked with `uptime` and `ps` first) and the run pinned to cores 0 to 3 (`taskset -c 0-3`
and `--cpus 0-3`), so every browser had the same four cores. The builds take turns in every round, 10 rounds of each
measure: cold start with the page cache dropped, memory (PSS of every process with five sites open, after 30 s),
Speedometer 3.1, and page load (navigation start to the load event, each site on a fresh profile, summed over Arabic and
English Wikipedia, Al Jazeera, BBC Arabic and BBC News). Speedometer ran from a local copy of its `release/3.1` branch
(github.com/WebKit/Speedometer, commit `1386415`), because browserbench.org returned 503 in the middle of a run.

Builds: Sadim from this change's Linux CI build at `e00dc01` (BuildID 20261211014141), Firefox ESR 153.9.0 and Firefox
162.0 from archive.mozilla.org (sha256 checked against `SHA256SUMS`), Brave 1.101.63 (Chromium 159) from its GitHub
release `.deb`. Each cell is the median, then the interquartile range (first to third quartile). Run on 2026-12-11.

| | Sadim | Firefox ESR 153.9.0 | Firefox 162.0 | Brave 1.101.63 |
| --- | --- | --- | --- | --- |
| Cold start to first window (ms, lower is better) | 599 (593 to 604) | 649 (646 to 656) | 672 (669 to 678) | 324 (322 to 325) |
| Memory with five sites (MB PSS, lower is better) | 1,356 (1,315 to 1,370) | 1,376 (1,370 to 1,386) | 1,363 (1,337 to 1,386) | 979 (950 to 985) |
| Speedometer 3.1 (higher is better) | 32.7 (32.5 to 32.8) | 33.9 (33.7 to 34.0) | 36.9 (36.8 to 36.9) | 43.4 (43.1 to 43.6) |
| Page load, five sites (ms, lower is better) | 4,491 (4,082 to 4,996) | 4,127 (3,904 to 4,384) | 4,653 (3,629 to 5,020) | 2,673 (2,424 to 3,462) |
| Smoke list, sites that loaded | 10 of 10 | 10 of 10 | 10 of 10 | 10 of 10 |

Against the 5% budget in `docs/ROADMAP.md`, measured against ESR, judged only where the interquartile ranges do not
overlap:

- Cold start: within budget. Sadim is 8% faster and the ranges do not overlap.
- Memory: within budget. Sadim is 1% lower; the ranges do not overlap, by 0.1 MB.
- Speedometer: within budget, with a real gap. Sadim is 3.4% lower and the ranges do not overlap; even Sadim's first
  quartile against ESR's third is 4.4% lower, under 5%. The cause is not known yet; the theme, the vertical tab sidebar
  and the preferences in `settings/prefs.js` are the differences to test one at a time.
- Page load: this sandbox cannot tell. Sadim's median is 9% slower but the ranges overlap; live sites and the network
  move these numbers more than the browser does. Two earlier runs on 2026-12-10 put Sadim 17% behind and then 4% ahead,
  and the same run put this change within 0.5% of the build without it.

Earlier runs on 2026-12-10 (3 and 7 Speedometer rounds, no pinning on the first) had Speedometer spreads of 7 to 12
points and could not judge anything; pinning and an idle machine brought the interquartile ranges under half a point. Firefox 162's lead in
Speedometer is nine releases of engine work that Sadim gets at the ESR rebase. Brave's lead (half the start time, almost
a third less memory, the highest Speedometer score) comes from Chromium's engine and process model, not from Brave's
settings: its memory saver was off in these runs. No Sadim setting closes that gap, and Sadim does not try to.

The startup console of every Gecko build had the same warnings (no D-Bus accessibility bus, Nimbus recipes, the backup
service's documents folder). Sadim adds two: a failed new-tab thumbnail of Wasl's address (`BackgroundPageThumbs`), and
"Failed to enumerate devices of org.freedesktop.UPower" when the energy saver reads the battery on a machine without
UPower, after which the battery reads as charging and the energy saver stays off.

## 7. Later

- Count revisits per tab and never time out a tab the user returns to often (Chrome).
- Unload by memory pressure levels before the system is critically low (Floorp's threshold), once a Windows build is
  measured on an 8 GB machine.
- On Linux, follow the system's power profile (power-profiles-daemon) as well as the battery.
- Measure the energy saver's effect with a power meter on a laptop; the numbers above are frame rates, not watts.
