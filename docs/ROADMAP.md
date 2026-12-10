# Sadim: roadmap

Status: **proposal** (2026-12-10). No dates are promised: each milestone ends with a demo that can be recorded and a
dated build on the dev channel, and the next starts after it. Costs and limits are from `docs/RESEARCH.md` (checked
2026-12-08 to 2026-12-10); minutes are estimates until M1 measures them. Nour's milestones are in
`SaqrCorp/NourSearch` `docs/ROADMAP.md`; the two meet at Sadim M4.

Every milestone before the first stable release costs $0. "Free" names the free tier used and its limit; "Later"
names the first cost.

## Standing work: keeping up with Firefox

This starts at M1 and never stops. It is the largest recurring cost of a fork, and it comes before features.

- **Every two weeks:** Mozilla ships a Firefox ESR point release with security fixes on every Firefox release day. A
  scheduled workflow opens a pull request with the new version; CI builds it (Windows: about 40 to 50 minutes, 160
  to 200 free-tier minutes); the owner installs it, runs the smoke list and merges. Target: shipped within 7 days of
  Mozilla `[CONFIRM]`. Owner time: estimate 1 to 2 hours each, measured in M1.
- **Once a year:** rebase onto the next ESR. ESR 175.0 ships 2027-06-29 and ESR 153 ends 2027-09-21, so the first
  rebase must land in that window. Budget weeks, not days: Tor calls this work "several months each year" for its
  team.
- **When it slips:** the download page says the build is behind Firefox and by how many days. Sadim never claims to
  be current when it is not.
- **Free:** about two Windows builds a month use 320 to 600 of Blacksmith's 3,000 free minutes; with Linux and macOS
  (from M5), about 840 to 1,620.

## M0: plan (this change)

- **Result:** `docs/VISION.md`, `RESEARCH.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `DESIGN.md`; `AGENTS.md` filled.
- **Decisions (2026-12-09):** the spelling Sadim; MPL-2.0 (`LICENSE`); unsigned until the first stable release; Wasl
  panel chats temporary by default; off the website until a demo exists.
- **Decisions (2026-12-10):** a Firefox fork on Gecko (replaces Tauri on the system WebView, decided 2026-12-09); an
  add-ons store, either Saqr Tech's own or a reskinned open-source one. Proposed, `[CONFIRM]`: Firefox ESR as the
  base; a Sadim catalogue over addons.mozilla.org's API.

## M1: Windows and Linux builds from CI

- **Demo:** the owner downloads the zip from the branch's draft release (Releases page) on the owner's Windows
  computer (or the tar.xz on a Linux one), unpacks it and runs Sadim in the system's language, English or Arabic, both
  built in and switchable in Settings: Sadim's name and
  icon, no "Firefox" in the English menus, the About dialog says it is based on Mozilla Firefox source code and not
  associated with Mozilla, `about:support` shows the ESR version; ten sites open; `about:telemetry` shows nothing
  sent.
- **Scope:** `upstream.txt`, `scripts/` (fetch and verify the ESR tarball, apply files), `mozconfigs/` (Windows
  cross-compile on Linux, and Linux x64 natively, added 2026-12-10 so the demo can be seen without Windows), `branding/sadim/` with every `brand.ftl` value replaced; telemetry, studies, crash
  reporter, Pocket and sponsored content off; sccache on the Actions cache; the scheduled upstream-check workflow.
  Measure the real build minutes and cache size and correct this file. English and Arabic built in, following the
  system (2026-12-10); Linux with PGO and LTO.
- **Performance gate:** `tests/bench/bench.py` on the Linux build against stock Firefox ESR of the same version on
  the same machine (medians, builds interleaved): cold start to first window with the page cache dropped, memory
  (PSS) with five sites open, Speedometer 3.1. A regression over 5% blocks ready. Also no startup console error from
  Sadim's branding, preferences or theme that stock Firefox does not have, and the ten-site smoke list opens.
  Stock Firefox ESR 153.9.0 in the sandbox (8 vCPU, Xvfb, software rendering), trial runs: cold start 799 to 872 ms,
  1,508 MB with five sites, Speedometer 3.1 24.0.
  First measured build (2026-12-10, `iiGreenFOXYT/sadim-m1` at `256ec39`, Linux x64 with PGO and LTO, same sandbox,
  medians of 7 starts, 3 memory runs and 3 Speedometer runs, interleaved with stock ESR 153.9.0):

  | Measure | Sadim | Stock ESR | Change |
  | --- | --- | --- | --- |
  | Cold start to first window | 688 ms | 753 ms | 8.6% faster |
  | Memory (PSS) with five sites | 1,202 MB | 1,218 MB | 1.3% less |
  | Speedometer 3.1 | 28.7 | 27.7 | 3.6% higher (runs ranged 24.3 to 30.1 on both) |

  No regression over 5%, so the gate passes. The ten-site smoke list opened in both. The only startup console line
  Sadim has that stock does not is a warning that the new tab could not take a thumbnail of the Wasl shortcut (Wasl
  refuses framing); no error.
- **Frame and features (2026-12-10):** Saqr tokens over Firefox's frame and pages in light and dark, Arabic in IBM
  Plex Sans Arabic and with «تبويب»; vertical tabs, tab groups and split view on; Wasl in the sidebar; Mozilla's
  remaining AI features, weather and default shortcuts off. Measured against the feature matrix in
  `docs/RESEARCH.md` section 9: Sadim misses only sync of the shared minimum.
- **Status (2026-12-10):** the build workflow, scripts, branding (the owner's Sadim mark), Saqr Icons on the frame's
  toolbar (back, forward, reload, stop, home, new tab, list all tabs, close tab, menu, downloads, extensions;
  `theme/`), preferences and English string overlays are in review. sccache and the upstream-check workflow follow in their own pull requests, after a cold
  build is measured.
- **Free:** Blacksmith, 3,000 minutes a month; one Windows build on 8 vCPU is an estimated 160 to 200 free-tier
  minutes. First builds are cold and some will fail: budget about 1,000 minutes for M1 (estimate). Blacksmith's cache,
  25 GB per repository per week.
- **Later:** none.
- **Delivery:** builds go on a draft release per branch, because the org's artifact storage (500 MB on GitHub Free
  for organizations, shared by every private repository) is full; release files do not count against it
  (docs.github.com: "GitHub Actions billing" and "About releases").
- **Risks:** the cross-compile setup (Visual Studio files fetched by Mozilla's `get_vs.py`, terms UNVERIFIED); a
  build over the estimate; the cache outgrowing 25 GB; Blacksmith's job time limit (UNVERIFIED).

## M2: Sadim's frame, in two languages, with its own updates

- **Demo:** first run in Arabic: the whole frame right to left, Sadim's words, the search choice screen with Nour;
  the new tab is a search box; switch to English and see it flip; install dev build N, publish N+1, and watch Sadim
  update itself from Sadim's server; a network capture with the assistant closed shows requests only to Sadim's
  update file and the Mozilla services listed on the privacy page.
- **Scope:** the Arabic locale built in, with the Sadim overlay if the owner chooses it (`docs/ARCHITECTURE.md`
  section 9); Saqr tokens in Sadim's chrome theme; Saqr Icons for the rest of the frame (site identity and padlock,
  bookmark star, sidebar, page actions, the overflow and panel menus, context menus, the reload and stop animation)
  and for every page Sadim adds (new tab, search choice screen, settings and privacy page), with reload and menu no
  longer mirrored right to left; new tab page; Sadim's search list with no partner codes; Firefox's
  Windows installer rebranded; Sadim's update-signing key and `update.xml` on R2; privacy defaults
  (`docs/ARCHITECTURE.md` section 8) and the privacy page in Settings; the geolocation and region lookups tested.
- **Free:** Cloudflare R2, 10 GB a month and free egress; Blacksmith as above.
- **Later:** none.
- **Risks:** the size of the Arabic overlay and its upkeep on each rebase; losing the update key; Safe Browsing off
  until the owner decides.
- **Status, product UI (2026-12-10, `iiGreenFOXYT/product-ui`, in review):** Settings without Firefox's redesign
  card; the data collection section says Sadim sends nothing and hides the switches for reporting the build does not
  have (`patches/0042`); the About dialog's Mozilla terms link removed and its privacy link opens Sadim's privacy
  settings (`patches/0040`); Settings' About icon is the Sadim mark; `about:glean` and `about:third-party` name
  Mozilla where Mozilla is meant. Then, following the browser research (`docs/research/`): Nour as the default
  engine and suggestion source (`patches/0043`, `search/`); no trending searches; the new tab's four default shortcuts
  with bundled icons and Wasl named (`newtab/tippytop/`); Settings' first section called General, with no account
  card or Firefox Labs (`patches/0045`); the default browser question at most twice (`patches/0044`); the crash
  restore page in Sadim's words; the session restored on every start; the toolbar's reload and sidebar buttons kept
  with vertical tabs; Firefox's "Ask" chatbot items hidden and the Wasl page actions in their place (Summarise and
  Ask on a page, Explain and Translate on a selection, and the same actions for the address bar through
  `window.SadimWasl`).
- **Owner decisions for the product UI (2026-12-10), each `[CONFIRM]` once seen in a build:**

  | Question | Decision | Where |
  | --- | --- | --- |
  | Wasl's address | `https://wasl.sqr.workers.dev` | `settings/prefs.js`, `patches/0003`, `extensions/wasl/extension/lib/address.js` |
  | Tabs | Vertical tabs by default | `settings/prefs.js` |
  | Side of the Wasl panel | The sidebar's side, mirrored in Arabic | `docs/DESIGN.md`, Wasl panel |
  | New tab background | A quiet palette colour, no picture | `theme/toolkit/themes/shared/sadim/content.css` |
  | Default search | Nour, decided 2026-12-10: web search and suggestions answer (`scripts/check-nour.sh`), and Nour's health address says `degraded` only because its news index has no feeds. Suggestions took 0.33 s at the median from the build machine, under Firefox's 500 ms limit. Firefox's engines stay in the list as the fallback | `search/nour.json`, `patches/0043`, `docs/ARCHITECTURE.md` section 8 |
  | Translations | Firefox Translations, on the device | `docs/ARCHITECTURE.md` section 3 |
  | Arabic wordmark «سديم» | Left to the owner; the Latin wordmark stays | `docs/DESIGN.md`, Concepts |
  | Tiles | Rounded, Saqr tokens (16 px cards) | `docs/DESIGN.md`, New tab |
  | Default shortcuts | Wikipedia, YouTube, Wasl and one news site, Al Jazeera `[CONFIRM]`; history fills the rest; no sponsored tile in this change | `settings/prefs.js`, `newtab/tippytop/` |
  | Start | Restore the last session on every start `[CONFIRM]` | `settings/prefs.js` |
  | Default browser question | At most twice, nothing pre-ticked `[CONFIRM]` | `patches/0044` |
  | Whole-page translation | Firefox Translations; Wasl translates a selection `[CONFIRM]` | `extensions/wasl/` |

  Open: measure Nour's suggestion time from the region Sadim's users are in; the build machine is not there.

- **Website:** once this demo is recorded, Sadim may be listed on the Saqr Tech website with its status label
  (decided 2026-12-09 for "a browser that opens pages"; that demo is now M2 `[CONFIRM]`).

## M3: add-ons

- **Demo:** in Arabic, open Sadim's add-ons catalogue, search, read uBlock Origin's Arabic summary, install it with
  one permission prompt; it updates from AMO; an unsigned add-on file is refused. The same catalogue in English.
- **Scope:** step one, AMO directly with the recommendations pane off; step two, the catalogue in `catalogue/`
  (static, Arabic and English, right to left), install by file link, the catalogue origin pre-granted the install
  permission, `xpinstall.signatures.required` kept true, "Find more add-ons" pointing to the catalogue.
- **Free:** Cloudflare static assets (free, unlimited requests); a cache Worker only if needed (100,000 requests a
  day); AMO's API needs no key.
- **Later:** none.
- **Needs from the owner:** written permission from Mozilla's add-ons team for API use and listing text before the
  catalogue is public; a domain `[CONFIRM]`.
- **Risks:** Mozilla says no (fall back to AMO directly); AMO's API v5 changes without warning; rate limits are not
  published; little add-on text exists in Arabic.

## M4: Wasl beside the page

- **Demo:** attach an Arabic news article, ask «لخّص الخبر في ثلاث نقاط», get an answer with `[1]` citing the page;
  ask "open the report it mentions", see the card "Open … in a new tab", press Run; Nour is the default search.
- **Scope:** the built-in Wasl add-on (`extensions/wasl/`) with `sidebarAction`; the Wasl client ported to
  TypeScript; the playground's panel and cards; page chip with preview; app tools `app_read_page`, `app_open_tab`,
  `app_find_in_page`, `app_search`; temporary chats; sensitive-site list; prompt-injection test pages (hidden text,
  off-screen text, text in images, instructions in alt text). Most of it can be built and tried as a temporary add-on
  in Firefox ESR on the owner's computer, without a browser build.
- **Free:** Wasl's guest and account allowances; Groq free plan behind Wasl (30 RPM, 1,000 requests a day per model,
  organization-wide, shared with every Wasl user); Workers AI 10,000 neurons a day.
- **Later:** if Sadim's users push Wasl past Groq's free plan, Groq's Developer plan or Wasl's paid plans.
- **Status (2026-12-10, `iiGreenFOXYT/product-ui`, in review):** the built-in add-on with sign-in, attach with
  preview, streamed answers, Stop, temporary chats and Wasl's error sentences in English and Arabic, plus its rule
  tests (`addon-tests.yml`). The client is JavaScript, not TypeScript, so the add-on needs no build step. Not yet:
  app tools and cards, the sensitive-site list, the injection test pages.
- **Risks:** Wasl requires Turnstile for every sign-in and guest session (checked 2026-12-10), which an add-on page
  cannot run, so the panel cannot sign in to Wasl until Wasl accepts a Sadim client another way; Sadim
  traffic competes with Wasl's own users for the same free model quota; indirect prompt injection (reduced by
  confirm-first and attach-only context, not removed); Wasl's proprietary modules need the owner's release under
  MPL-2.0.

## M5: Linux and macOS

- **Demo:** the M2 and M4 demos on Linux and on an Apple silicon Mac.
- **Scope:** macOS arm64 cross-built on Linux; Flatpak; macOS disk image. The Linux x64 build and tarball moved to M1
  (2026-12-10).
- **Free:** each release adds about 65 to 85 minutes on 8 vCPU (260 to 340 free-tier minutes).
- **Later:** none before the first stable release.
- **Risks:** whether an unsigned cross-built arm64 app runs without an ad-hoc signature made on a Mac (UNVERIFIED);
  Flathub's view of a browser fork (UNVERIFIED); the free minutes get tight with three platforms.

## M6: tabs Wasl can organize, and a safer default

- **Demo:** with 20 tabs open, ask "close the shopping tabs and group the rest by topic"; the card lists each tab;
  Run; Undo brings them back. Show the privacy page: trackers blocked on a news site.
- **Scope:** `app_list_tabs` (with the "All tabs" chip), `app_switch_tab`, `app_close_tabs`, `app_group_tabs`;
  Enhanced Tracking Protection on Strict and HTTPS-Only Mode checked against Mozilla's pages; dev, alpha and beta
  channels; a reading list as a small built-in add-on (save the page, read it later offline), the one row of the
  feature matrix most other browsers have that Firefox dropped with Pocket (`docs/RESEARCH.md` section 9).
- **Free:** as M4.
- **Later:** none.
- **Risks:** a tab API missing in the ESR version (fall back to the next ESR).

## M7: forms with a review

- **Demo:** on a public test form, ask Wasl to fill a job application from a pasted CV; the card shows every value;
  Run fills them; password and payment fields stay empty and the card says why.
- **Scope:** `app_fill_form`; field detection on the attached tab; never password, payment, file or hidden fields;
  the sensitive-site list enforced in the add-on, not only in the prompt.
- **Free:** as M4.
- **Risks:** forms built from custom widgets; pages that change after reading.

## M8: an agent in its own container

- **Demo:** "find the opening hours of the three nearest branches on this bank's site" runs in an agent tab in its
  own container, with no cookies from the user's tabs; each click is a card or a step allowed for this site and task;
  the user pauses and takes over midway.
- **Scope:** agent container or profile (`docs/ARCHITECTURE.md` section 7); `app_click`, `app_navigate`; local rule
  check; stop conditions; a published write-up of the prompt-injection test results (open research).
- **Free:** as M4; each agent step is one model pass inside one Wasl message (six at most).
- **Risks:** the hardest milestone for safety; if the injection tests do not pass, it ships as "In development" on
  the dev channel only.

## M9: first stable release

- Every item in `docs/DESIGN.md` passes in both languages, light and dark, at 320 px and on desktop.
- The 50-site test passes 48 of 50 on Windows, macOS and Linux, failures listed in the release notes.
- The prompt-injection suite: no action without a click or an allowed step.
- Three months in a row of ESR point releases shipped within the target.
- The add-ons catalogue's terms with Mozilla settled, or the catalogue replaced by AMO directly.
- A security policy and a way to report issues (`.github/SECURITY.md`) tested end to end.
- Signed installers on Windows and macOS. **This is the first milestone that needs money:** Apple Developer Program
  99 USD a year and a Windows certificate (SignPath free if accepted; otherwise about $150 to 300 a year).
- The website listing (from M2, with its status label) gains the release date.

## After the first stable release: sync

- **Why:** sync across devices is in every major browser's minimum (`docs/RESEARCH.md` section 9) and the one row
  Sadim misses, because Firefox's sync needs a Mozilla account.
- **Scope:** Firefox's sync engines (bookmarks, history, passwords, open tabs) against a Saqr Tech sync service,
  encrypted on the device before upload, signed in with the Wasl account `[CONFIRM]`; or Mozilla's sync servers if
  Mozilla's terms allow a fork to use them by default (UNVERIFIED, section 3 of `docs/ARCHITECTURE.md`).
- **Risks:** running a storage service for user data; the key recovery story; Mozilla's sync server is open source
  (syncstorage-rs) but hosting costs money once users grow.

## After the first stable release: Android

- **Demo:** Sadim on an Android phone in Arabic: tabs, search with Nour, an add-on from the catalogue, the Wasl panel
  as a bottom sheet with the same cards.
- **Scope:** a Fenix fork on GeckoView built on Linux CI; the Wasl built-in extension through GeckoView; testers'
  builds.
- **Free:** Android developer verification's limited distribution account (free, up to 50 devices); ADB installs;
  F-Droid if the repository is public.
- **Later:** Play Console US$25 once, when it opens beyond 50 testers.
- **Risks:** a second fork to keep current every two weeks; Android builds use more CI minutes (UNVERIFIED how many);
  developer verification goes global in 2027.
