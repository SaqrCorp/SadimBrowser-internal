# Sadim: roadmap

Status: **proposal** (2026-12-10). No dates are promised: each milestone ends with a demo that can be recorded and a
dated build on the dev channel, and the next starts after it. Costs and limits are from `docs/RESEARCH.md` (checked
2026-12-08 to 2026-12-10); minutes are estimates until M1 measures them. Nour's milestones are in
`SaqrCorp/NourSearch` `docs/ROADMAP.md`; the two meet at Sadim M4.

Every milestone before the first stable release costs $0. "Free" names the free tier used and its limit; "Later"
names the first cost.

## Standing work: keeping up with Firefox

This starts at M1 and never stops. It is the largest recurring cost of a fork, and it comes before features.

- **Every two weeks:** Mozilla ships a Firefox ESR point release with security fixes on every Firefox release day.
  The Upstream check workflow tries it daily (owner's decision, 2026-12-10) and opens an issue and a pull request
  with the report (`scripts/rebase.sh`); CI builds it (measured 2026-12-10: Windows 21 to 25 minutes, 176 to 208 billed minutes;
  Linux 30 to 53 minutes, 248 to 424); the owner installs it, runs the budgets and the smoke list and merges
  (`docs/RELEASING.md`). Target: shipped within two days of Mozilla (`docs/research/README.md`, "Budgets"). Owner
  time: estimate 1 to 2 hours each, measured on the first release.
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
  remaining AI features, Mozilla's weather and Mozilla's default shortcuts off (since 2026-12-11 the new tab is a photo hero
  with Nour's weather and no default tiles, `.agents/memory/new-tab-hero.md`). Measured against the feature matrix in
  `docs/RESEARCH.md` section 9: Sadim misses only sync of the shared minimum.
- **Performance features (2026-12-10, in review):** a memory saver that unloads tabs not used for a chosen time (2
  hours by default `[CONFIRM]`) with a "Sites that stay active" list, an energy saver on battery (30 frames a second,
  slower background timers, no frame animations), and two preloads turned off that tell a server about a page the
  user has not chosen (`docs/research/performance.md`). Budgets against the same ESR on the same machine stay as
  above: no regression over 5% in cold start, memory with five sites or Speedometer 3.1; page load on five Arabic and
  English sites is now measured too. Measured 2026-12-11 on `e00dc01` (`docs/research/performance.md` section 6, 10
  pinned rounds, medians with interquartile ranges): cold start 8% faster, memory 1% lower and Speedometer 3.4% lower,
  all within the budget; page load cannot be judged in the sandbox.
- **Status (2026-12-10):** the build workflow, scripts, branding (the owner's Sadim mark), Saqr Icons on the frame's
  toolbar (back, forward, reload, stop, home, new tab, list all tabs, close tab, menu, downloads, extensions;
  `theme/`), preferences and English string overlays are in review. sccache (both builds) and the upstream-check
  workflow are in review in their own pull request, with the build minutes measured from the CI logs
  (`docs/ENGINEERING.md`, "Build minutes and sccache").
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
  Windows installer rebranded; Sadim's update-signing keys made offline and the first dev release published (the
  updater, update files, signing and release workflow are built, `docs/RELEASING-UPDATES.md`); privacy defaults
  (`docs/ARCHITECTURE.md` section 8) and the privacy page in Settings; the geolocation and region lookups tested.
- **Free:** update files and MARs on this repository's GitHub Releases (public), no Cloudflare request per update
  check; the website as Cloudflare static assets; crash summaries on a Worker and D1 within the free limits
  (`docs/RELEASE_ENGINEERING.md` sections 4 and 10); Blacksmith as above.
- **Later:** none.
- **Gate:** no public release, the dev channel included, until Sadim has its own Google Safe Browsing key and Google's
  agreement for commercial use (owner's decision, 2026-12-10). `release.yml` fails without the `SADIM_SAFEBROWSING_KEY`
  secret. The owner's steps (Google Cloud project, the Safe Browsing API, the commercial-use agreement or Web Risk
  terms, a key restricted to that API, a repository secret that only `release.yml` names) are in `docs/SECURITY.md`
  section 6. Google's terms decide the cost; Web Risk is billed through Google Cloud and needs a patch to Firefox's
  client.
- **Risks:** the size of the Arabic overlay and its upkeep on each rebase; losing the update key; Google's answer on
  Safe Browsing, which blocks the first public build until it comes.
- **Status, product UI (2026-12-10, `iiGreenFOXYT/product-ui`, in review):** Settings without Firefox's redesign
  card; the data collection section says Sadim sends nothing and hides the switches for reporting the build does not
  have (`patches/0042`); the About dialog's Mozilla terms link removed and its privacy link opens Sadim's privacy
  settings (`patches/0040`); Settings' About icon is the Sadim mark; `about:glean` and `about:third-party` name
  Mozilla where Mozilla is meant. Then, following the browser research (`docs/research/`): Nour as the default
  engine and suggestion source (`patches/0043`, `search/`); no trending searches; the new tab's four default shortcuts
  with bundled icons and Wasl named (`newtab/tippytop/`), replaced on 2026-12-11 by the photo hero with no default
  tiles, Shortcuts and News behind two switches (`.agents/memory/new-tab-hero.md`); Settings' first section called General, with no account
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
  | New tab background | A quiet palette colour, no picture. Superseded 2026-12-11: the picture of the day under one overlay (`.agents/memory/new-tab-hero.md`) | `theme/toolkit/themes/shared/sadim/content.css`, `homepage/` |
  | Default search | Nour, decided 2026-12-10: web search and suggestions answer (`scripts/check-nour.sh`), and Nour's health address says `degraded` only because its news index has no feeds. Suggestions took 0.33 s at the median from the build machine, under Firefox's 500 ms limit. Firefox's engines stay in the list as the fallback | `search/nour.json`, `patches/0043`, `docs/ARCHITECTURE.md` section 8 |
  | Translations | Firefox Translations, on the device | `docs/ARCHITECTURE.md` section 3 |
  | Arabic wordmark «سديم» | Left to the owner; the Latin wordmark stays | `docs/DESIGN.md`, Concepts |
  | Tiles | Rounded, Saqr tokens (16 px cards) | `docs/DESIGN.md`, New tab |
  | Default shortcuts | None. Superseded 2026-12-11: the owner replaced the four default tiles (Wikipedia, YouTube, Wasl, Al Jazeera) with the photo hero; `default.sites` is empty, nothing is pinned, and Shortcuts and News are off behind two switches under the search box (`.agents/memory/new-tab-hero.md`) | `settings/prefs.js`, `homepage/` |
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
- Safe Browsing on with Sadim's own key and Google's commercial-use agreement (from M2; owner's decision,
  2026-12-10).
- Signed installers on Windows and macOS. **This is the first milestone that needs money:** Apple Developer Program
  99 USD a year and a Windows certificate (SignPath free if accepted; otherwise about $150 to 300 a year).
- The website listing (from M2, with its status label) gains the release date.
- Sponsored shortcut, if the owner turns it on (`docs/MONETIZATION.md`, built and off since 2026-12-10): the signing
  key made on the owner's computer, its public half in `PINNED_KEYS`, a signed list on a static host, the list address
  in `settings/prefs.js`. Free on Cloudflare's static assets; the counting design waits for a sponsor who needs it.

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

## Proposals from user feedback (2026-12-11)

These are ranked proposals, not commitments. Nothing here is built until the owner picks it.
- **Evidence:** `docs/RESEARCH.md` sections 11 to 13; the "Sources" column cites the threads behind each row.
- **Cost:** on today's free tiers.
- **Effort:** S is days, M is one to two weeks, L is longer.
- **Risk:** privacy, licence, and upkeep across Firefox rebases.
- **Ranking:** user pain first, then cost and effort. The owner put the Arc importer first (2026-12-11).
- **Owner's picks (2026-12-11):** the recommendations were accepted as written; the last column says each one
  (`.agents/memory/decisions-2026-12-11.md`). Rank 3 is superseded by SShield (`docs/SHIELD.md`), and the new tab stays the photo hero with no
  default tiles (`.agents/memory/new-tab-hero.md`).

| Rank | Feature | User pain (sources) | Open PR | Cost | Effort | Risk | Recommendation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Arc importer**: Arc's spaces, pinned tabs and folders through Firefox's import wizard | Arc's end ([1xcn06q](https://www.reddit.com/r/ArcBrowser/comments/1xcn06q/), 1,118); Arc shuts down on 2026-12-22 | #26 (`arcimport/`) | $0 | S, Windows first | Upkeep: Arc's file format is UNVERIFIED [N3] | **First** (owner, 2026-12-11) |
| 2 | **Quiet by default, with a "what's on" list at first run** that names every network service Sadim uses and its switch | AI and bloat switched on by default: r/technology [1prfcid](https://www.reddit.com/r/technology/comments/1prfcid/) (16,354), r/brave_browser [1q3p9aj](https://www.reddit.com/r/brave_browser/comments/1q3p9aj/), Brave Community [600951](https://community.brave.com/t/600951) | Partly #17 (data collection section), #18 (`settings/firstrun.json`, nothing ticked), #21; checklist 59 | $0 | S | Low; the list must be checked against the prefs on each rebase | Do in M2, with the privacy page. **Owner, 2026-12-11: yes, M2** |
| 3 | ~~**uBlock Origin offered at first run**: an unticked box that installs it from AMO~~ Superseded 2026-12-11 by SShield | The top ask: [r/browsers 1tm0p6w](https://www.reddit.com/r/browsers/comments/1tm0p6w/), [1iuwj21](https://www.reddit.com/r/browsers/comments/1iuwj21/), [HN 43322922](https://news.ycombinator.com/item?id=43322922) (1,972) | Partly #21 (Strict tracking protection; a link to AMO from the site panel) | $0 (AMO hosts and updates it) | S | Licence: uBO is GPL-3.0, so installing it from AMO avoids shipping it [N1] | Superseded 2026-12-11: the owner built the blocker into Sadim as SShield (`docs/SHIELD.md`, `.agents/memory/decisions-2026-12-11.md`); nothing is offered at first run. Kept for its sources |
| 4 | **Tab sleep, then a "Later" list** for tabs untouched for days, with undo; never deletes | [r/productivity 1pwhfk3](https://www.reddit.com/r/productivity/comments/1pwhfk3/), Mozilla Connect [July 2026 top list](https://connect.mozilla.org/t5/discussions/mozilla-connect-monthly-recap-top-voted-ideas-for-july-2026/m-p/133701), Zen [#8822](https://github.com/zen-browser/desktop/issues/8822) | #22 memory saver covers the sleep part (unloads after a set time; "Sites that stay active") | $0 | M | Privacy none. Losing tabs is the mistake to avoid ([Zen #11994](https://github.com/zen-browser/desktop/issues/11994)) | After #22 merges; off by default. **Owner, 2026-12-11: yes, after #22's memory work, off by default** |
| 5 | **Workspaces on Firefox's containers and tab groups** | [Vivaldi 25289](https://forum.vivaldi.net/topic/25289) (695 votes), [Brave 598107](https://community.brave.com/t/598107) (278 likes), Arc's end ([1xcn06q](https://www.reddit.com/r/ArcBrowser/comments/1xcn06q/), 1,118) | None; containers and tab groups are on in Firefox 153 | $0 | M | Upkeep: Arc's file format is UNVERIFIED [N3]; Arc shuts down on 2026-12-22, before Sadim ships | After M6; the importer is rank 1. **Owner, 2026-12-11: yes, after the Arc importer** |
| 6 | **Ask Wasl about the attached page, with each claim citing a paragraph** | Made-up AI answers: [HN 45092925](https://news.ycombinator.com/item?id=45092925) (698), [r/google 1las2mk](https://www.reddit.com/r/google/comments/1las2mk/) (744) | #17 (Wasl add-on, attach-only); M4 demo cites `[1]` | Wasl's free model quota (Groq, 1,000 requests a day per model, shared) | M | Prompt injection; a shared quota | Keep in M4; make citations link to the paragraph. **Owner, 2026-12-11: yes, M4** |
| 7 | **Offline translation, Arabic included** | Praised, not asked for: [Mozilla Connect](https://connect.mozilla.org/t5/ideas/urdu-language-support/idc-p/124849) (2026-05-09) | None needed; Firefox 153 has it, Sadim keeps it | $0 from Mozilla. Hosting it ourselves: 118 directions at a median 24 MB is about 2.8 GB, inside R2's free 10 GB (ESTIMATE) | S | Depends on Mozilla's Remote Settings | Keep; list the download on the privacy page; decide on hosting in M2. **Owner, 2026-12-11: keep** |
| 8 | **Low-data mode**: one switch that blocks autoplay, preloading and large images | Thin: one Mozilla Connect idea (2025-10-09); metered connections in the region (no source) | None; Firefox has the parts (`media.autoplay.default`, `permissions.default.image`) | $0 | S | Low; sites that break with images off | Later, as a Settings switch. **Owner, 2026-12-11: later** |
| 9 | **Local full-text history search** | Thin: [Vivaldi 116801](https://forum.vivaldi.net/topic/116801) (4 votes) | None; Firefox's semantic history search is English-only and reads titles, not page text [N4] | $0; about 7 MB per 1,000 pages with text, or 2.6 MB as an index only (measured) [N5] | M to L | Privacy: it stores the text of every page, including sensitive ones. Arabic needs its own normalisation | Not now; reconsider as opt-in. **Owner, 2026-12-11: no for now** |
| 10 | **Watch this page for changes** | None in browsers; [Kagi 330](https://kagifeedback.org/d/330) (147, 2022) | None | $0 on the device | M | Background requests the user must see | Not now; add-ons do it. **Owner, 2026-12-11: no for now** |
| 11 | **Focus timer** | None found; nearest is [Brave 650039](https://community.brave.com/t/650039) (block short videos) | None; Firefox's `WebsiteFilter` policy can block sites | $0 | S | Low | Not now. **Owner, 2026-12-11: no for now** |

Sadim's own ideas, each tied to a source:

| Idea | Source | Cost | Effort | Recommendation |
| --- | --- | --- | --- | --- |
| **Network receipt**: a page listing every request Sadim itself made since start (not the pages'), grouped by purpose | "I do not care if there is a 'kill switch'" ([Mozilla Connect 117052](https://connect.mozilla.org/t5/discussions/keep-ai-off-my-browser/m-p/117052)); checklist 59 | $0 | M | Pairs with rank 1; M2 or M3 |
| **Update safety net**: keep the session from before each update and offer "Restore tabs from before the update" for 7 days | [Zen #11994](https://github.com/zen-browser/desktop/issues/11994) (119 comments), [Opera 89279](https://forums.opera.com/topic/89279) | $0 | S | Do with #16 (updater) |
| **What changed in this update**: release notes that name every default changed and feature removed, with the switch back | Edge's removals ([Q&A 6006705](https://learn.microsoft.com/en-us/answers/questions/6006705)), Firefox Nova locked ([Mozilla Connect 151200](https://connect.mozilla.org/t5/discussions/you-disabled-our-option-to-opt-out-of-round-corners-with-nova/m-p/151200)) | $0 | S | Every release from M2 |
| **Leave with everything**: a Settings button that explains how to open a Sadim profile in Firefox and exports bookmarks and passwords | Arc's end: "projects for people that can be abandoned" ([1xd5v20](https://www.reddit.com/r/browsers/comments/1xd5v20/)) | $0 | S | M2 |
| **Arabic-aware history and bookmark matching** in the address bar: ignore harakat and hamza forms (Regional) | The FTS5 test in `docs/RESEARCH.md` 11.3; [r/googleads 1s41ffw](https://www.reddit.com/r/googleads/comments/1s41ffw/) | $0 | M | First check whether Firefox already folds Arabic (UNVERIFIED) |

Notes for the proposals tables (read on 2026-12-11):

- [N1] uBlock Origin is GPL-3.0 (https://raw.githubusercontent.com/gorhill/uBlock/master/LICENSE.txt). Shipping it
  inside Sadim would likely be "aggregation" under GPL-3.0 section 5, which MPL-2.0 section 3.3 also allows, but
  Sadim would then owe uBO's source and notices (a reading, not legal advice). How others do it: LibreWolf installs
  it from AMO by enterprise policy, which makes Settings say "Your browser is being managed by your organization";
  Mullvad Browser puts the AMO-signed file in `distribution/extensions/`; Waterfox ships no uBO and blocks with
  Brave's `adblock-rs`.
- [N2] #21's measurement (`docs/research/privacy-security.md` on that branch): with uBO, ten sites made 14% fewer
  requests and transferred 6% fewer bytes, and memory with five tabs rose by 62 MB. The first page after start took
  2,944 ms instead of 714 ms. uBO's "Suspend network activity until all filter lists are loaded" is on by default in
  Firefox (https://github.com/gorhill/uBlock/wiki/Dashboard:-Filter-lists), which explains the wait.
- [N3] Arc keeps its sidebar in `StorableSidebar.json`. On macOS it is under `~/Library/Application Support/Arc/`;
  on Windows under `%LOCALAPPDATA%\Packages\TheBrowserCompany.Arc*\LocalCache\Local\Arc\`
  (https://github.com/ivnvxd/arc-export, MIT). arc.net says the latest Arc can export all data, but it does not
  document the format.
- [N4] Firefox ESR 153 source: `browser/app/profile/firefox.js` 720 to 737 and
  `PlacesSemanticHistoryManager.sys.mjs` 778.
- [N5] SQLite 3.45.1 FTS5, `unicode61`, 200 English and 50 Arabic Wikipedia articles trimmed to 20,000 characters,
  optimised and vacuumed. A trigram index is 15.6 MB per 1,000 pages.
- [N6] Hetzner cost-optimized servers (https://www.hetzner.com/cloud/cost-optimized/) and their traffic rules
  (https://docs.hetzner.com/robot/general/traffic/); DigitalOcean managed MySQL
  (https://docs.digitalocean.com/products/databases/mysql/details/pricing/); syncstorage-rs with Docker
  (https://mozilla-services.github.io/syncstorage-rs/how-to/how-to-run-with-docker.html); Firefox's sync timing
  (ESR 153 source, `all.js` 3753 to 3758).

### Paid wishes

These are the only proposals that cost money. Every figure is an **ESTIMATE**, built from vendor prices read on
2026-12-11 [N6].

**Cross-device sync** uses self-hosted syncstorage-rs (MPL-2.0), which bundles the token server and runs on MySQL or
PostgreSQL. The assumptions:
- 5 MB stored per user (UNVERIFIED).
- About 200 requests per user a day: Firefox syncs every 10 minutes when active and hourly when idle.
- Hetzner CX23 at €5.99 a month with 20 TB of traffic included; a managed database from $15 a month.

| Users | Data | Setup | Per month |
| --- | --- | --- | --- |
| 1,000 | 5 GB | One server with its own database | €6 to 8, or about €20 with a managed database |
| 10,000 | 50 GB | Two servers, a managed database | €40 to 80 |
| 100,000 | 500 GB | Three or four servers, a large database | €150 to 300 (database tier UNVERIFIED) |

**The accounts server is the harder part.** syncstorage-rs trusts Mozilla accounts by default, and using them for a
fork at scale is UNVERIFIED. There are three ways out:
- Run Mozilla's accounts stack (many services plus email sending; no self-hosting guide).
- Patch the token server to trust Wasl accounts `[CONFIRM]`.
- Start with bookmarks only.

**Saqr-run VPN** assumes WireGuard on Hetzner CX23 and 30 GB per user a month (UNVERIFIED). Overage is €1 per TB.

| Users | Traffic | Servers | Per month |
| --- | --- | --- | --- |
| 1,000 | 30 TB | 2 | about €12 |
| 10,000 | 300 TB | 15 | about €90 |
| 100,000 | 3 PB | 150 | about €900 |

Not counted: abuse handling, IP reputation, US servers (1 TB included), peak throughput, and countries that restrict
VPNs (Regional). Hetzner showed these servers as "not available" on 2026-12-11. #20 already lets users bring their
own WireGuard, at no cost to Saqr Tech; recommend staying there until there is revenue.
