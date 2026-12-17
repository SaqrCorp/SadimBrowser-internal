# Killer features: what users praise elsewhere, and what Sadim should take

Written 2026-12-17. Research only: nothing here is shipped code. Other products are named for research; Sadim's
interface and copy never name them (`SAQR_AGENT_INSTRUCTIONS.md` section 1.5). It builds on, and does not repeat,
`docs/RESEARCH.md` sections 11 to 14, `docs/research/browser-ux-feedback.md`, `docs/research/unique-features.md`,
`docs/research/home-page.md`, `docs/research/protection-benchmark.md` and the public repository's
`docs/research/competitors-2026-12-15.md` (that file is not in this checkout; it was read from
`SaqrCorp/SadimBrowser` `main` on 2026-12-17).

## 1. Method

- **Date.** Everything was read on 2026-12-17. Every link below has that access date unless a row says otherwise.
- **Sources.** 60 web searches (Brave Search through the workspace search tool), then direct reads of vendor pages
  (Kagi's Orion docs, Zen's docs, Arc's help page, Vivaldi's 7.9 post, Apple Support, Mozilla's blog, Google's Chrome
  Help, Opera's blog), PCWorld and PiunikaWeb articles, the Brave Community and Opera forums, Hacker News through
  its Algolia API, and 35 Reddit threads with their top comments.
- **Reddit.** reddit.com answers this sandbox with 403. Threads were read from the Arctic Shift archive
  (`arctic-shift.photon-reddit.com/api/posts/ids` and `/api/comments/search`), which stores the post and comment
  text. Links point at reddit.com. A Reddit quote here is from that archive copy, not from reddit.com itself.
- **UNVERIFIED** marks anything seen only in a search result snippet: the page itself was not opened or did not
  load (Mozilla Connect, Microsoft Support and some Reddit threads answered 403 or were not fetched).
- **Sadim's side** was read in this checkout (branch `iiGreenFOXYT/sadim-glass-sidebar`), with file paths. Read later
  and the data saver are not in this checkout; they were read in the public `SaqrCorp/SadimBrowser` `main` and are
  cited there.
- **Firefox's shortcuts** were read from `browser/base/content/browser-sets.inc` and `browserSets.ftl` in the
  `mozilla/gecko-dev` mirror (its last state, not the ESR 153.9.0 tarball, which this checkout does not hold). Treat
  the shortcut check in section 4 as a lead to confirm on `engine/` before building.
- **Limits.** Evidence for macOS-only products (Arc, Orion, Safari) comes from their docs and users, not from a run.
  Arabic-speaking users are thin in every thread found, as `docs/RESEARCH.md` section 11.3 already says. Quotes are
  cut to a few words. Several threads are from before 2025; each row gives its date.

## 2. Sadim's existing killer features: status

"Default" names the preference or file that sets it. "Found by" is how a user meets the feature without being told.

| Feature | On by default? | Found by | What is weak |
| --- | --- | --- | --- |
| Vertical tabs (Arc-style sidebar) | Yes on this branch: `pref("sidebar.verticalTabs", true)` (`settings/prefs.js:470`, owner 2026-12-16). The public `main` still has `false` (its `settings/prefs.js:561`), and `AGENTS.md` section 1 still says horizontal by default | First run's "Tabs: At the side / At the top" screen (`settings/firstrun.json`, `sadim-firstrun-tabs*` in `l10n/en-US/browser/browser/sadim/firstrun.ftl`); Settings, Tabs and browsing; the tab context menu item "Turn off vertical tabs" (`tabs/SadimTabs.sys.mjs:163-192`); the F2 action "Move tabs above the address bar" (`features/SadimQuickActions.sys.mjs:197-204`) | The two sources of truth disagree (this branch, `main`, `AGENTS.md`). Compact mode hides only the sidebar, never the toolbar (`tabs/SadimTabs.sys.mjs:224`), so there is no way to give the page the whole window short of F11. Compact mode's key, Ctrl+Alt+C, is shown only in Settings' description (`tabs/locales/en-US/tabs.ftl:21`) |
| Horizontal tabs | One switch away (same pref, `false`) | The same four places | Spaces and compact mode switch off in this layout (`tabs/SadimSpaces.sys.mjs:75-80`, `tabs/sadim-tabs-settings.mjs` shows both rows only while vertical tabs are on), so a user who prefers tabs on top loses spaces without being told |
| Spaces (containers) | Yes: `pref("sadim.spaces.enabled", true)` (`settings/prefs.js:514`), vertical layout only | The row of icons at the bottom of the sidebar; Ctrl+Alt+PageDown and PageUp (`tabs/SadimTabs.sys.mjs:137-141`); Settings, Tabs and browsing | A space is a container: cookies apart, but history, extensions and passwords shared. Arc users ask for work and personal profiles per space (`docs/RESEARCH.md` section 13, item 3). The space keys appear nowhere in menus |
| Split view | Yes: `pref("browser.tabs.splitView.enabled", true)` (`settings/prefs.js:50`) | Firefox's tab context menu "Add Split View"; F2 actions "Open split view" and "End split view" (`features/SadimQuickActions.sys.mjs:205-228`); the restyled picker (`patches/0096`) | No link context menu item, no drag-to-edge, no key, two panels only (`docs/research/unique-features.md` section 3). Whether ESR 153 has "Open link in split view" is UNVERIFIED; a Firefox user asked for it in December 2025 (section 3) |
| Tab search | Yes, as an action: F2 or ">" then "Search open tabs", which enters Firefox's "%" mode (`features/SadimQuickActions.sys.mjs:169-179`); `browser.urlbar.suggest.quickactions` true (`settings/prefs.js:305`) | Only by typing ">", F2 or "%". No button, no menu item | Invisible until you know the trick. No key of its own. The F2 list leads to it in two steps |
| SShield | Yes: `pref("sadim.shield.enabled", true)`, level `standard` (`settings/prefs.js:322-323`) | The site panel behind the padlock, its own section (`components/sadimshield/locales/en-US/shield.ftl`); Settings, Privacy and Security (`patches/0160`, `config/privacy.mjs`). No address bar button, by decision (`docs/design/protection.md`) | `PINNED_KEYS` is empty (`components/sadimshield/SadimShieldRules.sys.mjs:39`), so no list verifies and nothing is fetched; today SShield blocks nothing and the panel says it "has no lists yet". Counts live per page only (`SadimShieldStore.sys.mjs:98`, `#count` at 260), so no weekly total exists. The new tab's privacy card counts Firefox's trackers, not SShield's work (`homepage/lib/SadimHomeFeed.sys.mjs:382-387`) and is off (`sadim.home.stats` false, `settings/prefs.js:384`) |
| Private window with Tor | Available, not on: a command, only when tor is bundled (`patches/0061`) | File and app menu "New private window with Tor"; Alt+Shift+N on Windows and Linux, Cmd+Option+N on macOS (`patches/0061-sadim-tor-menu.patch:20-22`); F2 action "Open a new Tor window" (`features/SadimQuickActions.sys.mjs:253-261`); ".onion available" button (`sadim.tor.onionLocation.enabled` true, `settings/prefs.js:252`) | The File menu is hidden on Windows by default, so the app menu is the one visible door. Chrome uses the same Alt+Shift+N for split view (section 3), so users moving from Chrome will open a Tor window by accident |
| VPN handler | Off until the user adds a connection (`vpn/SadimVPNUI.sys.mjs:83-96`: the button joins the toolbar on the first connection) | Settings, VPN; then the toolbar button | Needs the user's own WireGuard file or proxy, so most users never see it. Nothing explains it before Settings |
| Wasl panel | Built in and in the sidebar (`extensions/wasl/extension/manifest.json:27-31`, `open_at_install` false); Firefox's chatbot entry beside it (`browser.ml.chat.*`, `settings/prefs.js:70-76`) | First run's last screen names it (`sadim-firstrun-ready-subtitle`); the sidebar; the page context submenu; four F2 actions; Ctrl+Alt+X opens the chatbot entry, not the add-on | Two Wasl entries in one sidebar until the add-on can sign in (`.agents/memory/assistant-is-wasl.md`). The add-on has no `commands` key, so its panel has no shortcut |
| Reader view and Read later | Reader view as Firefox (address bar icon, F9 on Windows, Ctrl+Alt+R elsewhere per `browserSets.ftl`), with Arabic type (`theme/toolkit/themes/shared/sadim/reader.css`, `patches/0091`). Read later is not in this checkout; in public `main`: page context menu item `context-sadim-read-later` and three F2 actions (`features/SadimReadLater.sys.mjs:47`, `features/locales/en-US/features.ftl:42-47`) | Reader icon; for Read later the context menu, the actions list and a hint "Find it in the Bookmarks menu" (`features.ftl:79`) | The list lives only in the Bookmarks menu (`SadimReadLater.sys.mjs:10-13`): no sidebar entry, no new tab card, no count. A Chrome user wonders if a reading list is "where links go to die" (section 3, notes row). No highlights or notes |
| Memory saver | Yes: `pref("sadim.memorysaver.enabled", true)`, 120 minutes (`settings/prefs.js:337-338`) | Settings, Performance (`components/sadimperformance/locales/en-US/performance.ftl:11-46`); unloaded tabs look faded (`browser.tabs.fadeOutUnloadedTabs`, `settings/prefs.js:57`) | No tab context menu item to keep one site awake or unload one tab now: exceptions live in a Settings dialog. Nothing says how much memory it saved |
| Energy saver | Yes: `pref("sadim.energysaver.enabled", true)`, at 20% battery (`settings/prefs.js:343-345`) | Settings, Performance, with a status line (`performance.ftl:53-77`) | It sets `gReduceMotionOverride` (`SadimEnergySaver.sys.mjs:137-139`), which reaches JavaScript checks only, so CSS motion keeps running (`docs/design/SYSTEM.md` section 5.8). No visible sign outside Settings while it is saving |
| Data saver | Off. Not in this checkout; in public `main`: `pref("sadim.datasaver.enabled", false)` (its `settings/prefs.js:409`) | Settings, Performance, "Use less data" (public `performance.ftl:81-82`) | Hidden in Settings; nobody on a metered connection is told it exists |
| Arc import | Listed when Arc's folder exists: `pref("browser.migrate.arc.enabled", true)` (`settings/prefs.js:451`) | Firefox's import wizard (Settings, Import data; File, Import) with "Spaces and pinned tabs" (`patches/0140` to `0145`) | First run does not offer it (`settings/firstrun.json` has language, tabs, default browser, ready). Arc closes on 2026-12-22 (`docs/RESEARCH.md` section 11.1), five days from this writing |

## 3. Ideas worth taking

Rank 1 to 8 is the top eight. "Later" rows meet the brief but rank lower. Every row follows Sadim's rules: no
copies, no upsell, no nag modals, nothing sponsored by default, regional features off by default, English and Arabic
equal, motion only to show where something came from or went (150 to 250 ms, instant under reduced motion).

| Idea | Where seen | What users say | How Sadim should do it, better | Effort | Rank |
| --- | --- | --- | --- | --- | --- |
| **Focus mode**: the page gets the whole window | Orion "Focus Mode", Shift+Cmd+F in and out ([Kagi docs](https://help.kagi.com/orion/features/focus-mode.html)); Arc Cmd+S ([Arc help](https://start.arc.net/find-focus)); Zen compact mode, Ctrl+S ([Zen docs](https://docs.zen-browser.app/user-manual/compact-mode)); Vivaldi 7.9 UI Auto-hide, Ctrl+F11 ([Vivaldi blog, 2026-03-19](https://vivaldi.com/blog/vivaldi-on-desktop-7-9/)); Brave behind a flag (user report, [Brave Community 652997](https://community.brave.app/t/feature-request-zen-mode-distraction-free-browser-chrome/652997)) | A Brave user asked for a mode that "hides the toolbar, tabs, and bookmarks until you hover" (652997, 2026-05-13, three +1s). An Opera GX student on a 15-inch laptop asked for "Focus Mode" with hover reveal ([Opera forum 58979](https://forums.opera.com/topic/58979/request-focus-mode-auto-hide-sidebar-and-address-bar), undated in the capture). A Vivaldi user "always liked" its autohide layout ([HN 48219560](https://news.ycombinator.com/item?id=48219560), 2026-05-21). An Arc user warned Cmd+S is "bind to the save action" on many sites ([r/ArcBrowser 11fx5qj](https://www.reddit.com/r/ArcBrowser/comments/11fx5qj/), 2023-03-02) | Section 4. One key in and out that no page's Save uses, a hover edge, a one-time hint that is not a dialog, both layouts, mirrored for Arabic. Built on compact mode's edge strip (`tabs/SadimTabs.sys.mjs:210-310`). No timer (the owner said no to a focus timer, competitors doc section 5) | M | 1 |
| **Quiet onboarding with an import offer** | Arc's first run is praised as "a whole experience" (Medium review, UNVERIFIED snippet); Firefox's loops are hated | "it shows me this onboarding screen. Afterwards, the toolbar is messed up" ([r/firefox 1kpj9lr](https://www.reddit.com/r/firefox/comments/1kpj9lr/), 2025-05-18). Chrome admins call first-launch prompts "super annoying" ([r/chrome 18t0p7x](https://www.reddit.com/r/chrome/comments/18t0p7x/), 2023, UNVERIFIED snippet) | Keep the three calm screens (`settings/firstrun.json`). Add one line on screen 1 only when another browser's data is found: "Bring your tabs and spaces from Arc" with Import and Not now, nothing ticked. After that, teach in place, never in a dialog: the F2 list shows each key, the empty Read later folder says how to fill it, compact mode's row names its key. Never show first run again after an update | S | 2 |
| **Peek**: open a link over the page, close it and keep your place | Arc Peek, Shift+click; Zen Glance, Alt+click, with Close, Expand and Split buttons ([Zen docs](https://docs.zen-browser.app/user-manual/glance)); Orion Link Previews (Kagi docs index); Firefox Labs link preview card, Shift+Alt over a link, on-device key points ([Mozilla blog, 2025-04-22](https://blog.mozilla.org/en/firefox/firefox-ai/ai-link-previews-firefox/)) | "maybe my favorite feature in Zen" ([r/zen_browser 1jhcddw](https://www.reddit.com/r/zen_browser/comments/1jhcddw/), 2025-03-22), with a comment asking for click and hold instead of a key. Alt+click "should not be enabled by default" ([1gl9yb1](https://www.reddit.com/r/zen_browser/comments/1gl9yb1/), 2024-11-19). "keyboard+mouse is a bad shortcut" ([r/browsers 1pqiu64](https://www.reddit.com/r/browsers/comments/1pqiu64/), 2025-12-19, a Helium user who rebuilt Glance). Arc leavers miss "Peek, Air Traffic Control, and Nested Folders" ([HN 50199454](https://news.ycombinator.com/item?id=50199454), 2026-10-22) | The real page in a panel over the current tab, same space and container, never in another window. Opened from the link context menu ("Peek link") and a long press on a link; a modifier click only if the user picks one in Settings, so Ctrl, Shift and Alt clicks keep Firefox's meaning. Three buttons: Close (also Esc while the panel has focus, and a click outside), Open as tab, Open in split view. No AI summary: Firefox's key points stay blocked (`browser.ai.control.linkPreviewKeyPoints`, `settings/prefs.js:81`). In private windows it stays private | L | 3 |
| **Split view you can find** | Chrome: "Open link in split view", drag a tab to the window edge, Shift+Alt+N ([Chrome Help](https://support.google.com/chrome/answer/16971124)); Vivaldi Follower Tab ([Vivaldi blog](https://vivaldi.com/blog/vivaldi-on-desktop-7-9/)) | "I hope they add an 'open link in split view' to the right-click menu" ([r/firefox 1pujeef](https://www.reddit.com/r/firefox/comments/1pujeef/), 2025-12-24, 249 points). An Edge user said an update made split screen "objectively worse" ([r/MicrosoftEdge 1o7anht](https://www.reddit.com/r/MicrosoftEdge/comments/1o7anht/), 2025-10-15) | Add "Open link in split view" to the link context menu, the Peek panel's Split button, and drop a dragged tab on the page's inline edge. Keep two panels. Do not copy Chrome's Shift+Alt+N: it is Sadim's Tor window key (`patches/0061`). Swapping panels follows the pointer, not the reading direction (`browser-ux-feedback.md` C6) | S | 4 |
| **Tab search and actions polish** | Chrome Tab Search; Vivaldi Quick Commands on F2 ([Vivaldi help](https://help.vivaldi.com/desktop/shortcuts/quick-commands/)); Arc's command bar | Chrome's move of Tab Search caused "constant misclicks" ([r/chrome 1ja7jj3](https://www.reddit.com/r/chrome/comments/1ja7jj3/), 2025-03-13); Google closed the request to move it back as Won't Fix ([PiunikaWeb, 2026-06-04](https://piunikaweb.com/2026/06/04/move-chrome-tab-search-icon-right/)). Dia users miss Arc's command bar (XDA and Composite, UNVERIFIED snippets) | F2 lists open tabs under the actions as you type, so tab search needs no second step. One fixed "Search tabs" button at the top of the vertical tab list that never moves, and the tab context menu item in horizontal tabs. Show every action's key in the list (already, `docs/research/unique-features.md` section 1). Make F2 changeable in about:keyboard when Firefox allows it | S | 5 |
| **New tab bottom cards** | Brave cards and stats (Brave Help, UNVERIFIED snippet); Firefox widgets for weather, clocks, lists, timers and sports ([r/firefox 1u0c5cj](https://www.reddit.com/r/firefox/comments/1u0c5cj/), Mozilla staff post, 2026-06-08) | Brave users ask how to stop the "Scroll for Brave News" prompt ([r/bravebrowser 12k2a1d](https://www.reddit.com/r/bravebrowser/comments/12k2a1d/), UNVERIFIED snippet). Edge's feed is "awful" ([r/MicrosoftEdge 13rl8tx](https://www.reddit.com/r/MicrosoftEdge/comments/13rl8tx/), UNVERIFIED snippet). Firefox users want widgets they can choose and build (1u0c5cj comments) | A row of at most three cards under the panel, each one switch in the customise panel, all off by default except what the layout preset turns on (`homepage/locales/en-US/newtab.ftl:57-64`). Cards: SShield this week (requests blocked per category from SShield's own counts, summed per day on the device; counts only, no time or bytes saved, because Sadim's benchmark found no load time saved, `docs/research/home-page.md` section 3); Nour news (three headlines, interface language, no images, no endless scroll, `sadim.home.news`); Continue reading (the three newest Read later items, or recently closed tabs, never in private windows); weather is already in the panel; prayer times only when Regional is on (`sadim.regional.prayer.enabled` false). No card fades in on load | M | 6 |
| **Screenshot with markup** | Edge Web capture with pen and eraser; Opera Snapshot (`docs/RESEARCH.md` section 14, row "Screenshot, annotate") | "you can mark up screenshots too which is brilliant" ([r/MicrosoftEdge 1jldfe5](https://www.reddit.com/r/MicrosoftEdge/comments/1jldfe5/), 2025-03-27); "especially that scrolling screenshot feature" (same thread). A Mozilla Connect idea asks for arrows and text (idea 58044, UNVERIFIED: 403) | Firefox's own Screenshots (Ctrl+Shift+S) gets box, arrow, pen, text and blur in its preview, in Sadim's tokens, then Copy or Save. Blur is the privacy tool, so it comes first in Arabic and English. Nothing uploads | M | 7 |
| **Hide an item on this site** (distraction control) | Safari Distraction Control ([Apple Support 120682](https://support.apple.com/en-us/120682), published 2026-06-15); Arc Boosts (PCWorld recalls them, [PCWorld, 2026-03-19](https://www.pcworld.com/article/3093794/vivaldis-new-auto-hide-browser-ui-tested-so-fresh-so-clean.html)) | A Brave user asked to "block insta reels" as it blocks YouTube Shorts (`docs/RESEARCH.md` section 13, item 12). Arc users say sharing Boosts "died quietly" ([r/ArcBrowser 1k9julo](https://www.reddit.com/r/ArcBrowser/comments/1k9julo/), UNVERIFIED snippet) | A "Hide something on this page" row in SShield's site panel section: pick an element, it becomes a local cosmetic rule for that site in SShield's store, listed and removable in the same section. Unlike Safari, it can hide items that change, because SShield's engine already does cosmetic and procedural rules (`components/sadimshield/SadimShieldProcedural.sys.mjs`). Stays on the device | M | 8 |
| Picture in picture polish | Firefox PiP, auto-open on tab switch from Firefox 130 | "Absolutely loving Picture-in-Picture auto-open on tab switch" ([r/firefox 1fal02z](https://www.reddit.com/r/firefox/comments/1fal02z/), 2024-09-06, 472 points); top reply: it pops up for autoplaying local news videos "I never asked for" (same thread) | Keep Firefox's PiP (Ctrl+Shift+]). Auto PiP only for a video the user started with a click, so autoplay never pops out. With the data saver on, no autoplay at all already. Controls mirror nothing in Arabic (media controls keep their direction, `browser-ux-feedback.md` C1) | S | Later |
| Notes and highlights on saved pages | Vivaldi Notes with captures (Vivaldi Help, UNVERIFIED snippet); Orion Notes (Kagi docs index); Safari Highlights is server-side AI (MacRumors, UNVERIFIED snippet) | A MacRumors commenter would not enable Highlights so as not "to share my browsing with Apple" (UNVERIFIED snippet). Pocket's closing left people looking for a home for saved reading ([r/firefox 1lmwssw](https://www.reddit.com/r/firefox/comments/1lmwssw/), 2025-06-28; one reply: "what Pocket does that a bookmark can't"). A Chrome user asks if its reading list is "where links go to die?" ([r/chrome 1xljyul](https://www.reddit.com/r/chrome/comments/1xljyul/), 2026-11-02) | User-made highlights and a short note inside Read later's reader view, saved with the article in the profile, exported with it. No AI picks highlights. Right to left selection works as in the reader | M | Later |
| Profiles alongside spaces | Firefox's profile switcher ([r/firefox 1mi38vp](https://www.reddit.com/r/firefox/comments/1mi38vp/), 2025-08-05, 277 points: "overdue"); Arc's profile per space | Praise, then "fundamentally broken" for people who launch with `-P` ([r/firefox 1pm9tso](https://www.reddit.com/r/firefox/comments/1pm9tso/), 2025-12-14, 136 points); a user hated the avatar stamped on the taskbar icon ([1k1m4r8](https://www.reddit.com/r/firefox/comments/1k1m4r8/), 2025-04-17) | Spaces stay containers. Offer "Open this space in its own profile" only for people who need separate extensions or passwords, using Firefox's profile service, no taskbar badge unless asked, `-P` keeps working. Explain the difference in one line in Settings | L | Later |
| Keep a site awake from the tab | Edge sleeping tabs; Chrome memory saver | "Resuming a sleeping tab is pretty much instantaneous" ([r/MicrosoftEdge 1hnninm](https://www.reddit.com/r/MicrosoftEdge/comments/1hnninm/), comment 2024-12-29); later in the same thread, a user with a fast PC calls it "forcing unwanted browser behavior" (2026-06-01). Edge's efficiency mode "is for power consumption not memory footprint" ([1k2hvx5](https://www.reddit.com/r/MicrosoftEdge/comments/1k2hvx5/), 2025-04-19) | Tab context menu: "Keep this site active" (adds it to the existing exceptions) and "Unload now". The unloaded tab's tooltip says why it was unloaded (`sadim-tab-unloaded`). No numbers that were not measured | S | Later |
| Weekly privacy summary | Orion Privacy Report (Kagi docs index); Firefox about:protections | A Firefox user liked about:protections but wanted "historical data dating further back than a week" ([r/firefox cpzmqp](https://www.reddit.com/r/firefox/comments/cpzmqp/), 2019, UNVERIFIED snippet) | Once SShield has a signed list: the same per-day counts as the new tab card, shown in the site panel's SShield section as "this week" and kept 30 days on the device. No estimate of time saved | M | Later |

### The top 8 in one line each

1. **Focus mode** (M): one key in and out, hover edges, a one-time hint; both layouts; Arabic mirrored.
2. **Quiet onboarding with an import offer** (S): one import line on first run when Arc or another browser is found; teach in place afterwards.
3. **Peek** (L): the real page over the current tab, from the context menu or a long press, with Close, Open as tab and Split.
4. **Split view you can find** (S): "Open link in split view", drag to the edge, Peek's Split button; never Chrome's Alt+Shift+N.
5. **Tab search and actions polish** (S): open tabs inside the F2 list and one fixed "Search tabs" button.
6. **New tab bottom cards** (M): SShield counts only, Nour news, Continue reading, prayer times only with Regional on; all off by default.
7. **Screenshot with markup** (M): box, arrow, pen, text and blur in Firefox's Screenshots preview.
8. **Hide an item on this site** (M): a local SShield cosmetic rule picked from the page, listed in the site panel.

## 4. Focus mode across browsers

| Browser | What hides | Shortcut | How you leave | Complaints or praise |
| --- | --- | --- | --- | --- |
| Arc | The sidebar | Cmd+S, or the sidebar icon ([Arc help](https://start.arc.net/find-focus)) | Same key; moving the pointer to the left edge shows it ([r/ArcBrowser 10zd4he](https://www.reddit.com/r/ArcBrowser/comments/10zd4he/), 2023-02-11) | Cmd+S is Save on many sites ([11fx5qj](https://www.reddit.com/r/ArcBrowser/comments/11fx5qj/), 2023-03-02); one user wanted the keyboard only, not the mouse (10zd4he) |
| Zen | Sidebar, top toolbar or both, by choice | Ctrl+S; Alt+Ctrl+S and Alt+Ctrl+W pin the bars out ([Zen docs](https://docs.zen-browser.app/user-manual/compact-mode)) | Same key, or hover the edge | Ctrl+S is Save; a user is "not used to hover my mouse to the side or up" ([r/zen_browser 1gt3a44](https://www.reddit.com/r/zen_browser/comments/1gt3a44/), 2024-11-17); its setup depends on the toolbar mode ([1ix4ijh](https://www.reddit.com/r/zen_browser/comments/1ix4ijh/), 2025-02-24) |
| Vivaldi | Tab bar, address bar, panel, status bar, bookmarks, each by choice | Ctrl+F11 (Cmd+F10 on macOS), or an arrow in the status bar ([Vivaldi blog](https://vivaldi.com/blog/vivaldi-on-desktop-7-9/)) | Same key; any screen edge shows the interface while the pointer is there | PCWorld found hiding tabs "a little disconcerting" and kept them ([PCWorld](https://www.pcworld.com/article/3093794/vivaldis-new-auto-hide-browser-ui-tested-so-fresh-so-clean.html)); users say 7.9 changed what Ctrl+F11 did ([forum 117039](https://forum.vivaldi.net/topic/117039/is-there-a-way-to-revert-ctrl-f11-behaviour), UNVERIFIED snippet) |
| Opera | No focus mode. Opera Air offers break reminders, not hidden chrome: a "gentle" flashing icon by default, a "strong" pop-out only if chosen ([Opera blog, 2025-07-17](https://blogs.opera.com/news/2025/07/opera-air-new-break-reminder/)) | Full screen only; Shift+Cmd+F toggles the toolbar in macOS full screen (Stack Overflow, UNVERIFIED snippet) | | A GX user asked for exactly this mode ([forum 58979](https://forums.opera.com/topic/58979/request-focus-mode-auto-hide-sidebar-and-address-bar)) |
| Orion | All toolbars | Shift+Cmd+F, or View, Enable Focus Mode ([Kagi docs](https://help.kagi.com/orion/features/focus-mode.html)) | Same key, or View, Disable Focus Mode | Reviews call it "a distraction-free app" (MacRumors, Techaeris, UNVERIFIED snippets) |
| Safari | No chrome-hiding mode in a window; Distraction Control hides page items, per site, not items that change often ([Apple Support 120682](https://support.apple.com/en-us/120682)) | Page menu, Hide Distracting Items | Page menu, Show Hidden Items | Reviews stress it "isn't an ad blocker" (UNVERIFIED snippet) |
| Edge | No focus mode. Full screen with F11; Immersive Reader with F9 (Microsoft Support, UNVERIFIED snippet) | F11, F9 | F11, F9 | |
| Brave | Toolbar, tab strip and bookmarks until a hover at the edge, behind `brave://flags/#brave-focus-mode` (user report in [652997](https://community.brave.app/t/feature-request-zen-mode-distraction-free-browser-chrome/652997), 2026-10-24; flag not checked) | Not stated | Hover | A linked request asks for "an instant show" option for the reveal (Brave Community 659239, quoted in 652997) |
| Firefox | F11 full screen: toolbars slide in from the top edge over 0.8 s (`docs/design/SYSTEM.md` section 5.3). Kiosk mode (`--kiosk`) is for public machines | F11; kiosk from the command line | F11; kiosk only by closing (Alt+F4) per AskVG, while a Super User answer says F11 works (both UNVERIFIED snippets) | Full screen takes over the whole screen, not the window |

### Sadim's design

> Superseded on 2026-12-17 by the owner's rule that the address bar stays at the top: the design below hid the
> whole frame and revealed it from the window's edges. The current design, the reading line, is
> `docs/research/2026-12-17-compact-focus-mode.md` section 4 and `.agents/memory/focus-mode.md`. This section is kept
> as the first proposal.

**What hides.** In the window, not the screen: the toolbar with the address bar, the tab strip (horizontal) or the
sidebar with its launcher (vertical), and the bookmarks toolbar. The page loses its 6 px inset and radius, as
`docs/research/browser-ux-feedback.md` "Changes implied" item 2 already asks for full screen.

**What stays.** The page. Anything that protects the user comes back on its own and keeps the toolbar out until it
is dealt with: permission prompts, the padlock's panels, notification bars, the download panel, the fullscreen
warning. On Windows the caption buttons live in the toolbar, so they return with the top edge. Private and Tor
windows keep their own colour on the revealed toolbar.

**Shortcut.** Ctrl+Shift+F on Windows and Linux, Control+Shift+F on macOS, as specified in
`docs/research/2026-12-17-compact-focus-mode.md` section 4.4, which supersedes the Control, Alt and F first proposed here:
Control and Alt with a letter is AltGr with that letter on Windows (in Polish, AltGr+C types "ć"), and Ctrl+Shift+F is unbound in ESR 153 and in DevTools. It is
reserved, so pages cannot swallow the way out, and remappable in about:keyboard.

**Where else to find it.** View menu and the app menu ("Focus mode"), the toolbar context menu, the F2 actions list
("Focus mode" / «وضع التركيز», words in both languages), and Settings, Tabs and browsing. Off by default; one pref for every window
(`docs/research/2026-12-17-compact-focus-mode.md` section 4.3).

**How to leave.** Esc belongs to pages, so it does nothing here. Three ways, all shown to the user:

1. The same key, Ctrl+Shift+F.
2. The pointer at the top edge brings the toolbar (and in vertical tabs, the sidebar's edge brings the sidebar) while
   the pointer is there, as compact mode does (`HIDE_DELAY` 300 ms, `tabs/SadimTabs.sys.mjs:41`). F6 and Tab into the
   toolbar also bring it. The revealed toolbar has a "Leave focus mode" button at its inline end.
3. The F2 action, the View menu and the app menu.

The **exit hint** follows `docs/research/2026-12-17-compact-focus-mode.md` section 4.10: shown once, no modal, no
timer, with a "Leave focus mode" button and a close button, using the Notice row of `docs/design/SYSTEM.md` section
5.3 (200 ms in, 150 ms out, opacity and 4 px).

**Both tab layouts.**

- Horizontal: the tab strip and the toolbar are one toolbox; the top edge reveals both together, over the page, so the
  page does not jump.
- Vertical: the toolbar reveals from the top edge; the sidebar reveals from its own edge with compact mode's strip and
  rule (`atRevealEdge`, `tabs/SadimTabsModel.sys.mjs:288-291`). Focus mode implies compact mode while it lasts and
  restores the user's choice after.
- Split view: both panels keep their split; the splitter stays, the footers stay.

**Arabic.** The sidebar's edge follows Firefox's side: `atRevealEdge` already takes `rtl` and `positionEnd`, so in an
Arabic window with the sidebar on the right the right edge reveals it. A side the user picked by name stays that side
(`browser-ux-feedback.md` C6). The sidebar slides in from its own edge; the toolbar from the top in both languages.
The key reads "Ctrl+Shift+F" in both languages, as Firefox's menus write keys. The hint and the menu items are written in
Arabic, not translated word for word.

## 5. Motion people praise and hate

**Praise.** Motion that shows where something came from:

- Arc Peek on Windows: "they actually nailed the animation" ([r/ArcBrowser 1axh5x2](https://www.reddit.com/r/ArcBrowser/comments/1axh5x2/), 2024-02-23); the same thread values that you "quickly close the peek window and continue where you left off".
- Arc's Peek "shrinks to where you've click them, so you can easily continue" ([r/ArcBrowser 1cbximp](https://www.reddit.com/r/ArcBrowser/comments/1cbximp/), UNVERIFIED snippet).
- Arc's UI: "Animations are sleek" (DEV Community, UNVERIFIED snippet); a blogger: well-done animations "make software a pleasure" (Havn, 2024-03-11, UNVERIFIED snippet).

**Hate.** Motion that delays the next action:

- A proposal to add tab animations to Zen: "its too distracting, should just be a plugin" (144 points); "they feel incredibly slow and make the browser seem less responsive" ([r/zen_browser 1j4baoq](https://www.reddit.com/r/zen_browser/comments/1j4baoq/), 2025-03-05).
- Zen's workspace switch: "painfully sluggish and distracting" ([r/zen_browser 1kxfsya](https://www.reddit.com/r/zen_browser/comments/1kxfsya/), 2025-05-28); one reply calls this "anti-animation propaganda" (5 points), so taste differs.
- An Arc leaver on the replacements: "laggy and animations are clunky" ([r/ArcBrowser 1xdsrlo](https://www.reddit.com/r/ArcBrowser/comments/1xdsrlo/), 2026-10-23, 60 points).
- Brave users asked for the choice of "a semi fast, smooth animation, or an instant show" for hover reveal (Brave Community 659239, quoted in [652997](https://community.brave.app/t/feature-request-zen-mode-distraction-free-browser-chrome/652997)).
- Firefox's own sidebar expand on hover takes 400 ms, which Sadim already cuts to 200 (`settings/prefs.js:515-519`).
- Chrome's download bubble animation was called "stupid" ([r/chrome 15h1mfb](https://www.reddit.com/r/chrome/comments/15h1mfb/), 2023, UNVERIFIED snippet).

The pattern: people praise motion that tells them where a thing went (Peek back to its link). They hate motion on
things they do many times a day (switching tabs or workspaces, new tabs) and motion that runs slowly on their machine.
That is `docs/design/SYSTEM.md` section 5.1's rule, and Apple's "avoid adding motion to UI interactions that occur
frequently" quoted there.

### Recommended durations for Sadim

All from `docs/design/SYSTEM.md` section 5.2's tokens. Every duration is 0 ms under reduced motion
(`ui.prefersReducedMotion` and `prefers-reduced-motion`). Rows marked new must join the section 5.3 table before they
ship, because nothing outside that table moves.

| Element | Duration | Easing | What moves | Status |
| --- | --- | --- | --- | --- |
| Open (a panel, a notice, a popover that comes from somewhere) | 200 ms (`--dur-open`) | `--ease-enter`, `cubic-bezier(0, 0, 0, 1)` | Opacity and position | In 5.3 |
| Close | 150 ms (`--dur-close`) | `--ease-exit`, `cubic-bezier(0.3, 0, 1, 1)` | Opacity and position | In 5.3 |
| Side panel (Wasl, and Peek) | 200 ms in, 150 ms out | `--ease-enter`, `--ease-exit` | Position over the page; the page narrows once at the end (Wasl) | Wasl in 5.3; Peek new |
| Peek open and close | 200 ms in from the side of the link, 150 ms out toward it while the link is on screen, else straight out | `--ease-enter`, `--ease-exit` | Opacity and position, no scale | New |
| Sidebar collapse and expand | 200 ms (`--dur-move`) | Firefox's ease-in-out (mockup `--ease-move`, `cubic-bezier(0.2, 0, 0, 1)`) | Width | In 5.3 |
| Compact sidebar reveal and hide | 200 ms in, 150 ms out | `--ease-enter`, `--ease-exit` | Position only (`tabs/tabs.css:176-184`) | In `tabs.css`; add to 5.3 |
| Focus mode enter (chrome leaves) | 150 ms | `--ease-exit` | Toolbar up, sidebar to its edge, position only | New |
| Focus mode exit (chrome returns) | 200 ms | `--ease-enter` | Position only | New |
| Focus line grows and hides (was the edge reveal) | 200 ms in, 150 ms out, after the 300 ms hide delay | `--ease-enter`, `--ease-exit` | Opacity and 4 px, over the page | In 5.3 as "Focus line grows" |
| Exit hint | 200 ms in, 150 ms out | `--ease-enter`, `--ease-exit` | Opacity and 4 px, as the Notice row | Notice row in 5.3 |
| New tab card reveal | None. Cards are there when the page paints; a card turned on in the customise panel appears at once | | Nothing | Page-load entrances and staggered lists are banned (5.1) |
| Hover, focus, press | Instant or 100 ms (`--dur-colour`) | linear | Colour only | In 5.3 |

## 6. Open questions for the owner

- Which tab layout is the default: this branch's sidebar (`settings/prefs.js:470`) or `main`'s and `AGENTS.md`'s
  horizontal tabs `[CONFIRM]`.
- Ctrl+Shift+F for focus mode, and whether session restore keeps it per window `[CONFIRM]`.
- Peek's trigger: context menu and long press only, or also a modifier click the user picks `[CONFIRM]`.
- The new tab cards' defaults under each layout preset, and whether "Continue reading" may show recently closed tabs
  `[CONFIRM]`.
- The SShield card and summary show once SShield has blocked something: the key is pinned and the live lists verify (2026-12-17).
