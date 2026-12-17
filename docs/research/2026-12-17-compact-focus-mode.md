# Compact focus mode: what other browsers do, and Sadim's spec

Research for one Sadim mode that hides the sidebar and the toolbar until the user asks for them. Off by default. This
file is research and a proposal; nothing here is built. The owner decides the `[CONFIRM]` items.

## 1. Method

- Date: 2026-12-17. Every link below was read or searched on this date.
- Read first: `docs/design/SYSTEM.md` section 5 (motion: only opening and closing move, 150 to 250 ms, instant under
  reduced motion; anything not in its table 5.3 does not move) and `.agents/memory/two-tab-layouts.md` (the Arc-style
  sidebar is the default since 2026-12-16, horizontal tabs one switch away, the address field stays in the top
  toolbar in both).
- Read in this repository: `tabs/SadimTabs.sys.mjs`, `tabs/tabs.css`, `tabs/SadimTabsModel.sys.mjs`,
  `tabs/locales/*/tabs.ftl`, `features/` (F2 actions list), `settings/prefs.js`, `AGENTS.md` section 3,
  `docs/research/tab-layouts.md`, `docs/research/apple-and-sidebar-browsers.md`.
- Source code read (marked "source"): Zen's compact mode (`zen-browser/desktop`, branch `dev`:
  `src/zen/compact-mode/ZenCompactMode.mjs`, `prefs/zen/compact-mode.yaml`, `src/zen/compact-mode/sidebar.inc.css`,
  `src/browser/base/content/zen-keysets.inc.xhtml`); Firefox ESR 153.9.0 at tag `FIREFOX_153_9_0esr_RELEASE` on the
  `mozilla-firefox/firefox` GitHub mirror (`browser/base/content/browser-sets.inc.xhtml`,
  `browser/locales/en-US/browser/browserSets.ftl`, `browser/app/profile/firefox.js`,
  `browser/components/sidebar/browser-sidebar.js`, `browser/base/content/browser-fullScreenAndPointerLock.js`,
  `browser/components/customkeys/`, `devtools/startup/DevToolsStartup.sys.mjs` and its `key-shortcuts.ftl`,
  `modules/libpref/init/StaticPrefList.yaml`).
- Vendor pages read (marked "read"): Zen docs, Vivaldi help and forum, Brave's what's new page and community forum,
  Floorp docs, Apple support, Arc's "Find deep focus" page, Dia's changelog, Opera's help, Tab Islands page and press
  release, GitHub issues through GitHub's API.
- Limits:
  - Reddit refused every request from the sandbox (HTTP 403). Every Reddit quote is from a search result snippet only
    and is marked **UNVERIFIED**. Mozilla's support site (support.mozilla.org) answered with a bot check, so its pages
    are snippets too, and Firefox facts here come from its source instead.
  - Nothing was run. No browser was installed. Delays and behaviours of closed browsers (Arc, Edge, Opera, Safari,
    Brave, Vivaldi) come from their documents, forums and users, not from a measurement.
  - Sadim has no macOS build. macOS rows are for the record and for a later port.

## 2. Browser by browser

### 2.1 Zen (Firefox fork, MPL-2.0)

| | |
| --- | --- |
| What hides | "Compact Mode" hides the tab sidebar; in the "Multiple toolbars" and "Collapsed toolbar" layouts the user picks "Hide sidebar", "Hide toolbar" or "Hide both" (docs, read). Defaults: `zen.view.compact.hide-tabbar` true, `zen.view.compact.hide-toolbar` false (source) |
| How it comes back | Pointer at the side edge (sidebar) or top edge (toolbar). Dwell: `zen.view.compact.hover-hack-delay`, default 0 ms (source). Leave delay: `zen.view.compact.toolbar-hide-after-hover.duration` 1000 ms; `zen.view.compact.sidebar-keep-hover.duration` 150 ms; the pointer may go 200 px sideways and 100 px up or down outside the window before it closes (`outside-window-edge-offset.*`, source). Native mouse trackers for Windows and macOS (`ZenMouseTracker*.cpp`, `.mm`). Keys: Ctrl+S (Cmd+S) toggles compact mode, Ctrl+Alt+S shows the sidebar and keeps it out until pressed again (`zen-keysets.inc.xhtml`, source); the docs add Ctrl+Alt+W for the toolbar (read) |
| Gestures | Trackpad swipe on the sidebar switches workspaces (`zen.workspaces.swipe-actions`, docs). No touch reveal: issue #13888, open |
| How you leave | Same key; toolbar or sidebar right-click menu, "Compact Mode" |
| Default | Off. `zen.view.compact.enable-at-startup` remembers the last state (source) |
| Extras | `zen.view.compact.toolbar-flash-popup` (off, 800 ms) shows the sidebar for a moment on a new tab; `zen.view.compact.show-background-tab-toast` (on) shows a toast when a tab opens in the background (docs) |
| Praise | "I tried Zen's Compact Mode and instantly fall in love" (r/browsers, https://www.reddit.com/r/browsers/comments/1eflvg4/, snippet, **UNVERIFIED**) |
| Complaints | Edge reveal hides page controls: "hovering close to the left edge of a webpage makes the sidebar pop out. Many websites, such as GitHub, YouTube etc. place important components right at that side" (#520, https://github.com/zen-browser/desktop/issues/520, read). Hides under the pointer: "the side bar doesn't stay open while my mouse is hovering over it" (#16054, read). Flicker from menus: "unfocusing it sometimes causes the sidebar to flicker open then close instantaneously" (#14645, open, read). Jitter: "Sidebar jitters rapidly and sometimes closes while the cursor is still over it" (#16004, read). Multi-monitor: the sidebar appears and disappears when the pointer leaves the window (#14163, read). Stuck open (#16896, read). Freeze: "multi-second main-thread freezes (8+ seconds per hover/unhover in a window with ~1,900 tabs" (#16727, read). Settings lost on restart (#11452, read). Ctrl+L with the toolbar hidden: "Top bar recommendations show but the input line is hidden" (#3913, read, fixed). Pages take the key: "pressing ⌘S triggers the page's save or export action instead of the assigned Zen command" (#9903, read). Touch: "i cannot hover to the sidebar by touch like swiping" (#13888, read). "How Do I Turn 'Compact Mode' Off?" (r/zen_browser, https://www.reddit.com/r/zen_browser/comments/1j0ukhl/, snippet, **UNVERIFIED**). "My main issues are related to the look and feel of compact mode" (r/zen_browser, https://www.reddit.com/r/zen_browser/comments/1jkexu4/, snippet, **UNVERIFIED**) |

Sources: https://docs.zen-browser.app/user-manual/compact-mode, https://docs.zen-browser.app/guides/about-config-flags,
https://github.com/zen-browser/desktop (files above).

### 2.2 Arc (The Browser Company; development stopped May 2025)

| | |
| --- | --- |
| What hides | The sidebar, which holds tabs, the address field and tools ("Focus Mode": "To hide or show your sidebar: Click the sidebar icon at the top left of the sidebar, CMD + S", https://start.arc.net/find-focus, read) |
| How it comes back | Pointer at the left edge. Delay "about 0.2-3 seconds on macOS" says one user (https://www.reddit.com/r/ArcBrowser/comments/1ai4rmp/, snippet, **UNVERIFIED**; the figure is probably 0.2 to 0.3 s). Ctrl+S on Windows (https://thetoolstrunk.com/arc-sidebar-not-hiding/, snippet, **UNVERIFIED**) |
| Gestures | Two-finger swipe switches Spaces (`docs/research/apple-and-sidebar-browsers.md` [A5]) |
| How you leave | Cmd+S again, or the sidebar icon |
| Default | Off; the sidebar shows |
| Praise | "Cmd + S to activate focus mode. It hides the sidebar. You can toggle between your open tabs using Control + Tab without opening the" sidebar (https://www.reddit.com/r/ArcBrowser/comments/10zd4he/, snippet, **UNVERIFIED**) |
| Complaints | "an issue arises with Arc's hover behavior, where the sidebar appears when the cursor touches the left edge of the window" (https://www.reddit.com/r/ArcBrowser/comments/1cbnreq/, snippet, **UNVERIFIED**). "I find the auto open annoying" (https://www.reddit.com/r/ArcBrowser/comments/1c5cdze/, snippet, **UNVERIFIED**). A user asked for a key that pops the sidebar out like hovering without unpinning it (https://www.reddit.com/r/ArcBrowser/comments/1fegsbs/, snippet, **UNVERIFIED**). Cmd+S takes Save Page |

### 2.3 Dia (The Browser Company)

| | |
| --- | --- |
| What hides | "Focus Mode: Hides the sidebar or top tabs to give pages more room, showing controls on hover and working with split view" (Windows 1.3.0, 2026-10-22). "Fully collapsing the sidebar enters Focus Mode" |
| How it comes back | Hover; "The sidebar toggle now stays in place and window controls appear in focus mode" (Mac 1.59.0, 2026-11-30). "Drag Windows from the Address Bar: Lets members move Focus Mode windows by dragging empty address-bar space" |
| Other | Dia 1.3.0 for Windows "Revises shortcuts so they no longer interfere with AltGr typing on international keyboards". Mac 1.59.0 brings Peek back: "Peek opens links from Chat, Favorites, or Shift-click in a quick preview" |
| Complaints | Before Focus Mode: "it's frustrating that they even added the sidebar without adding fundamental features like auto-hide" (https://www.reddit.com/r/diabrowser/comments/1ltu9sw/, snippet, **UNVERIFIED**) |

Source: https://www.diabrowser.com/changelog (read).

### 2.4 Vivaldi

| | |
| --- | --- |
| What hides | Two features. "Hide UI" hides every toolbar at once. "UI Auto-hide" hides the ones the user ticks: Tab Bar, Panel, Address Bar, Status Bar, Bookmarks Bar (help, read) |
| How it comes back | Hide UI: the same key, Ctrl+F11 (macOS Cmd+F10). Auto-hide: "Move the mouse cursor to the edge of the browser window"; also keyboard shortcuts, Quick Commands or mouse gestures that focus a toolbar. The delay is a hidden setting ("open settings and search for 'biscuit', hidden settings appear", forum, read) |
| Gestures | Mouse gestures: hold the right button (or Alt) and move; each action can get a gesture; "Perform Gestures with ALT Key" for trackpads; a sensitivity slider; rocker gestures (help, read) |
| How you leave | Ctrl+F11 / Cmd+F11 toggles auto-hide; a Status Bar button; Quick Commands; Window menu |
| Default | Off |
| Safety | Vivaldi's own help: "If you enable autohide of the address field, then a malicious web page can show you a fake address field when you interact with it" (read) |
| Praise | Accordion tabs keep groups closed until used (https://vivaldi.com/blog/vivaldi-introduces-accordion-tabs-and-command-chains/, snippet) |
| Complaints | Too slow: "i just hate when i had to wait a few sec to click my tab because i overshoot my mouse" (Kshatria, 2026-06-06). Too eager: auto-hide made a user "accidentally 'leak' info when my mouse moves from middle monitor to the left while recording or streaming"; asks for click to open and per-window auto-hide (saderius, 2026-06-06, https://forum.vivaldi.net/topic/118794, read). A mod's README: "Vivaldi's built-in UI Auto-hide opens bars the instant the mouse brushes an edge, which is annoying with several monitors, and they sometimes stay stuck open"; it adds per-edge delays, "Click-through keeps the page's scrollbar usable" and a key that opens a bar at once (https://github.com/Nukiver/vivaldi-better-autohide, read) |

Sources: https://help.vivaldi.com/desktop/appearance-customization/auto-hide-interface/,
https://help.vivaldi.com/desktop/appearance-customization/hide-browser-windows-user-interface/,
https://help.vivaldi.com/desktop/shortcuts/mouse-gestures/ (read).

### 2.5 Microsoft Edge

| | |
| --- | --- |
| What hides | Vertical tabs collapse to an icon rail; "Hide title bar while in vertical tabs" removes the title bar (since build 91.0.825.0, https://winaero.com/hide-title-bar-with-vertical-tabs-in-microsoft-edge/, read). Immersive Reader (F9) is the reading focus mode (Microsoft support, snippet) |
| How it comes back | The collapsed rail expands on hover; a hidden flag can lock it (https://winaero.com/disable-vertical-tabs-auto-expand-when-collapsed-in-microsoft-edge/, read). A Microsoft reply: "Vertical tabs can be in two states: always show and, auto-collapse/expand on mouse hover" (https://www.reddit.com/r/MicrosoftEdge/comments/1aiudt9/, snippet, **UNVERIFIED**). Expand in 100 ms (SYSTEM.md table 5.3, measured) |
| Gestures | Two-finger touchpad back and forward (users, snippet) |
| How you leave | The pane's pin button |
| Default | Horizontal tabs |
| Complaints | "Stop auto expending vertical tabs on hover" (same Reddit thread, **UNVERIFIED**). Rail does not expand on hover for some (https://learn.microsoft.com/en-us/answers/questions/2400198/, read title) |

### 2.6 Opera (Opera One and Opera Air)

| | |
| --- | --- |
| What hides | Opera One: the sidebar can be unpinned in Easy setup ("Unpinning the sidebar will make the sidebar only available from the start page", https://help.opera.com/en/latest/browser-window/, read); a forum post says "auto-hide" (https://forums.opera.com/topic/61763/workspaces, snippet, **UNVERIFIED**). Tab Islands collapse: "Collapse your islands to make room for your next idea" (https://www.opera.com/features/tab-islands, read). Opera Air hides nothing on demand; it "starts clean, with the freedom to add additional tools when needed", plus Soundscapes and Breaks (https://press.opera.com/2026/10/15/opera-air/, read) |
| Gestures | Hold the right button: left Back, right Forward, down New tab, up then down Reload, down then right Close tab; on links down then up opens in the background. "Enabling mouse gestures while using a Magic Mouse or trackpad can cause unpredictable behavior" (https://help.opera.com/en/latest/shortcuts/, read) |
| Take-away | Opera treats focus as less UI from the start, not as a mode |

### 2.7 Brave

| | |
| --- | --- |
| What hides | Since Brave 1.84, "Hide completely when minimized": "when you're not actively hovering on the vertical tabs panel, it will disappear completely" (https://brave.com/whats-new/hide-vertical-tabs/, read) |
| How it comes back | Hover; "Expand vertical tabs panel on mouseover when collapsed" setting (snippet). Ctrl+B for the sidebar; shortcuts editable (community, read) |
| Praise | "Brave vertical tabs are now (almost) fully collapsible! Looks so clean now" (https://www.reddit.com/r/brave/comments/1n8zn7o/, snippet, **UNVERIFIED**) |
| Complaints | Too eager: "every time the mouse passes over the vertical tabs, it opens, compressing the screen" (LimaoGrab, 2025-11-20, https://community.brave.app/t/645928, read). Too slow: "I have to wait a little after moving the cursor to the sidebar every time" (https://github.com/brave/brave-browser/issues/42052, read). Hover in one window expands all windows (#56842, snippet) |

### 2.8 Floorp (Firefox fork)

| | |
| --- | --- |
| What hides | "Zen Mode": "the tab bar, toolbar, and Panel Sidebar are completely hidden from sight and will only reappear while you hover your mouse cursor over them". "Rest Mode" hides everything until a button or Esc. "Share Mode" hides tabs, bookmarks and extension icons for screen sharing (https://docs.floorp.app/docs/features/hide-screen-display/, read) |
| How it comes back | Hover; toggled by keyboard shortcuts, mouse gestures and the command palette (same page) |
| Complaints | Auto-hide options change each other's behaviour (https://github.com/Floorp-Projects/Floorp/issues/1188, read title); a user asks for a configurable hide delay (https://github.com/Floorp-Projects/Floorp/discussions/1203, snippet, **UNVERIFIED**) |

### 2.9 Safari

| | |
| --- | --- |
| What hides | Distraction Control hides chosen page items per site, not the browser's frame: "Click the Page Menu button, then choose Hide Distracting Items"; it "doesn't permanently hide ads or other items that update frequently" (https://support.apple.com/en-us/120682, read). View, Hide Toolbar; View, Always Show Toolbar in Full Screen (https://apple.stackexchange.com/questions/49146/, snippet, **UNVERIFIED**) |
| Compact tab bar | Removed in macOS 26, back in macOS 26.4 (https://9to5mac.com/2026/03/26/macos-tahoe-26-4-and-ipados-26-4-add-compact-tab-bar-in-safari/, read). "The vertically compact design is the reason I use Safari over other browsers on my MacBook" (https://www.reddit.com/r/apple/comments/1nhwhqs/, snippet, **UNVERIFIED**) |
| Gestures | Two-finger swipe between pages is a macOS setting (Trackpad, More Gestures) |
| Take-away | Apple's sidebar key is Option-Command-S in Finder (https://support.apple.com/en-us/102650, read); Control-Command-F is full screen (same page) |

### 2.10 Firefox ESR 153 (Sadim's base)

| | |
| --- | --- |
| What hides | Three things. (1) Vertical tabs "Expand sidebar on hover" (`sidebar.visibility` `expand-on-hover`). (2) "Hide tabs and sidebar" (`hide-sidebar`): the toolbar button shows and hides the whole sidebar (`browser-sidebar.js:1506`). (3) Full screen (F11) hides the toolbox when `browser.fullscreen.autohide` is true (Windows and Linux; false on macOS, bug 1702563, `firefox.js:352-357`) |
| How it comes back | Expand on hover: a 200 ms dwell (`sidebar.animation.expand-on-hover.delay-duration-ms` 200) then a 400 ms expand (`firefox.js:2206-2207`; Sadim sets 200, `settings/prefs.js:519`); open popups block the hover state. Full screen: a strip at the top (`fullscr-toggler`) reveals on `mouseover`, `dragenter` and `touchmove`; it hides when the pointer leaves the page area plus 50 px; Ctrl+L and F6 reveal; Escape hides; an open popup, the open address results or a focused text field keep it out; hiding waits for the next key or click so a click is never split (`browser-fullScreenAndPointerLock.js:860-1010`); 0.8 s margin animation (`browser-shared.css`) |
| Escape | In expand on hover, Escape collapses the sidebar and it stays closed until the pointer leaves and comes back (`collapseOnEscape`, `browser-sidebar.js:2437-2460`) |
| Gestures | Two-finger swipe Back and Forward (`browser.gesture.swipe.left/right`, `firefox.js:1313-1314`), on by default (`widget.disable-swipe-tracker` false, `StaticPrefList.yaml:20857`) |
| Keys | Ctrl+Alt+Z toggles the sidebar (macOS Control+Z); Ctrl+Alt+X chatbot; Ctrl+Alt+U open tabs (`browser-sets.inc.xhtml:299-322`, `browserSets.ftl`) |
| Complaints | Full screen: "The toolbar popping up any time the mouse is near the top of the screen is too distracting. It should be an option" (https://support.mozilla.org/en-US/questions/1092572, snippet, **UNVERIFIED**). "Is there a way to hide the vertical tabs completely and only show them on hover? I want it to work like it does in Zen Browser and Brave" (https://www.reddit.com/r/firefox/comments/1v7sv9l/, snippet, **UNVERIFIED**) |

### 2.11 Sadim today (for comparison)

`sadim.tabs.compact` (false), Ctrl+Alt+C, Settings, Tabs and browsing. Only the sidebar hides; the toolbar stays
(`tabs/tabs.css:126-196`). The sidebar shows the moment the pointer enters a 4 px strip (`atRevealEdge`, edge 4,
`tabs/SadimTabsModel.sys.mjs`); there is no dwell. It hides 300 ms after the pointer and focus leave (`HIDE_DELAY`,
`tabs/SadimTabs.sys.mjs:41`), unless a menu opened from it is open. F6 or Tab into the sidebar shows it, Escape
returns focus to the page. Open 200 ms `--ease-enter`, close 150 ms `--ease-exit`, translate only, none under reduced
motion. Two problems found for this research: Ctrl+Alt+C is AltGr+C on Windows, which types "ć" in Polish
(`docs/research/tab-layouts.md` section 4 already flags it), and on macOS Firefox maps `accel,alt` to Cmd+Option, and
Cmd+Option+C is the DevTools Inspector (`DevToolsStartup.sys.mjs`: `isMac ? "accel,alt" : "accel,shift"` with key C).

## 3. Arc's features and Sadim

| Feature | What it does | What users said | Sadim today | Take and improve |
| --- | --- | --- | --- | --- |
| Little Arc | A small window for links opened from other apps; read, close, or move into the sidebar; macOS (`apple-and-sidebar-browsers.md` [A7]) | "Little arc is the thing that keeps me around. I haven't found another browser that does the same" (https://www.reddit.com/r/ArcBrowser/comments/1rsfme4/, **UNVERIFIED**). "I really love little Arc, and the lack of that in Dia has certainly been an adjustment" (https://www.reddit.com/r/ArcBrowser/comments/1voegd2/, **UNVERIFIED**) | None. Left out in `apple-and-sidebar-browsers.md` section 7.1 | Not part of focus mode. A later "quick window" for links from other apps is worth a separate proposal `[CONFIRM]`: it is the feature Arc users miss most in Dia |
| Focus / hide sidebar | Cmd+S hides the sidebar; hover the left edge to see it (https://start.arc.net/find-focus) | Loved for small screens; disliked for the edge popping out (section 2.2) | Compact mode, sidebar only, Ctrl+Alt+C (section 2.11) | Becomes focus mode (section 4): hides the toolbar too, a dwell against accidental reveals, a key that does not take Save |
| Command Bar | Cmd+T: one box for addresses, searches, tabs and actions ([A6], [A11]) | "it's by far the most efficient way to navigate all of your tabs" (https://www.reddit.com/r/ArcBrowser/comments/1lgrlot/, **UNVERIFIED**). "The best feature is surely command bar" (https://www.reddit.com/r/ArcBrowser/comments/1bodriv/, **UNVERIFIED**) | F2 actions list (`features/SadimActionsList.sys.mjs`, Firefox's Actions mode) and the address bar's tab search | In focus mode the reading line's address field (Ctrl+L) is the command bar: it stays on screen, so a user can switch tabs, search or run an action without growing the frame. F2 works the same way |
| Peek | A link clicked in a pinned tab opens in a floating preview that can become a tab or a split ([A10]) | "Opening in preview mode ... has been my most favorite feature in Arc" (https://www.reddit.com/r/ArcBrowser/comments/15c4uoc/, **UNVERIFIED**). "Now it only works on pinned and favourite tabs, but I want it everywhere" (https://www.reddit.com/r/ArcBrowser/comments/113ui8u/, **UNVERIFIED**). Dia brought it back in 1.59.0 | None built; listed as planned in `docs/research/competitors-2026-12-15.md` (SaqrCorp/SadimBrowser, per `AGENTS.md`). Firefox's link preview AI is blocked (`settings/prefs.js:81`) | Matters more in focus mode, where a new tab opens out of sight. Sadim's Peek, when built, should work from any tab with Shift-click (Dia's choice), not only pinned tabs |
| Boosts | User CSS and scripts per site ([A8]) | "I love Arc Boosts. I am a web developer, and if I don't like the functionalities of any website, I just add it myself with javascript" (https://www.reddit.com/r/ArcBrowser/comments/18wi7g0/, **UNVERIFIED**) | None; left out on purpose (scripts on any site widen the attack surface, section 7.1) | Keep out. Safari's Distraction Control (hide an element per site, no scripts) is the safe part; SShield already hides elements (`components/sadimshield/`), so a "hide this element" picker could live there `[CONFIRM]` |
| Split View | Two to four pages side by side; drag a tab to the page or Cmd+T "Add Split View" (https://start.arc.net/find-focus) | "Chrome now has one of the best features Arc introduced" (https://www.reddit.com/r/ArcBrowser/comments/1phld9j/, **UNVERIFIED**) | Firefox's split view on (`settings/prefs.js:50`), F2 actions Split and Unsplit, the picker (`patches/0096`) | Focus mode keeps split view as it is; a reveal shows one frame over both pages. Dia says its Focus Mode works with split view; Sadim's must too |
| Spaces | Separate areas with their own pinned tabs; switch by two-finger swipe or Control plus a number ([A5]) | Only 5.52% of daily users used more than one Space regularly (Arc's letter, [A3]) | Spaces as containers (`tabs/SadimSpaces.sys.mjs`), Ctrl+Alt+PageDown and PageUp | In focus mode a space switch shows nothing, so Sadim shows the space's name in a notice (section 4.7). No new gesture for spaces |
| Air Traffic Control | Rules that send links from other apps to a chosen Space (https://www.zdnet.com/home-and-office/work-life/arcs-air-traffic-control-is-a-great-way-to-keep-your-browser-organized/, snippet) | "Air Traffic Control is the feature I've been waiting for!" (https://www.reddit.com/r/ArcBrowser/comments/1398x52/, **UNVERIFIED**). Confusion about what it routes (https://www.reddit.com/r/ArcBrowser/comments/13i55jw/, **UNVERIFIED**) | None | Not focus mode. A later "open links from this site in this space" rule over containers is possible `[CONFIRM]`; Dia's Link Rules suggest rules and allow undo |

What stopped Arc, and why it matters here: "too different, with too many new things to learn, for too little reward"
(Arc's letter, [A3] in `apple-and-sidebar-browsers.md`). One user: "Too much learning curve, too many new concepts at
once" (https://www.reddit.com/r/ArcBrowser/comments/1nl5tmr/, **UNVERIFIED**). So focus mode adds one concept, works
with keys people already know (Ctrl+L, F6, Escape, Ctrl+Alt+Z), and is off until chosen.

## 4. Proposed spec: Sadim's focus mode

Revised 2026-12-17 after the owner's rule that the address bar stays at the top in focus mode and that the mode is
Sadim's own design, not Zen's or Arc's. The first draft hid the whole frame and brought it back from the window's
edges, with an address peek on Ctrl+L. This version keeps one thin line at the top instead: the **reading line**.

### 4.1 Name

| | English | Arabic |
| --- | --- | --- |
| Mode | Focus mode | «وضع التركيز» `[CONFIRM]` native review |
| Turn on | Turn on focus mode | «تشغيل وضع التركيز» `[CONFIRM]` |
| Leave | Leave focus mode | «الخروج من وضع التركيز» `[CONFIRM]` |

Why: "Focus mode" says what it is for. "Compact mode" (Zen's word and Sadim's today, «الوضع المضغوط») reads as file
compression in Arabic. Arc and Dia also say focus mode, but the word is generic (Windows has Focus too), and Sadim's
version differs in what it does. Alternative if the owner wants a name of Sadim's own: "Clear view" «العرض الصافي»
`[CONFIRM]`.

### 4.2 One mode, replacing compact mode

Focus mode replaces `sadim.tabs.compact` and Ctrl+Alt+C. Nothing is released, so no migration: the old pref and its
strings go in the same change. One mode, no "hide sidebar, hide toolbar, hide both" choice: Zen's three options led to
a menu that reports the wrong state (#17197) and settings that reset (#11452).

### 4.3 Preferences

| Pref | Default | What it does |
| --- | --- | --- |
| `sadim.focus.enabled` | `false` | Focus mode on in every normal and private window. Never set by first run, never offered by Sadim on its own |
| `sadim.focus.revealDelay` | `200` | Ms the pointer rests on the reading line (or the edge strip, when on) before the full frame grows. Clamped 0 to 500. 200 is Firefox's own hover delay (`sidebar.animation.expand-on-hover.delay-duration-ms`) |
| `sadim.focus.hideDelay` | `300` | Ms after the pointer leaves before the grown frame hides. Clamped 150 to 1000. 300 is today's `HIDE_DELAY` |
| `sadim.focus.revealOnLine` | `true` | Off: resting on the line does nothing; the swipe, Ctrl+Alt+Z and the chip still work (the Brave and Vivaldi users who want a click, section 2) |
| `sadim.focus.revealOnEdge` | `false` | Sidebar layout only: a 4 px strip at the sidebar's edge also grows the frame. Opt-in |
| `sadim.focus.gestures` | `true` | Trackpad and touch swipe down from the top (section 4.6) |
| `sadim.focus.hintShown` | `false` | Set to true once the first-use hint has shown |

Settings, Tabs and browsing, Browser layout, in both layouts: "Focus mode" with the switches under it ("Show your tabs
and tools when the pointer rests on the line", "Show them with a swipe down from the top", and in the sidebar layout
"Show the sidebar when the pointer rests at the window's edge"). The two delays stay in about:config. No per-site pref
(section 4.9). The right-button mouse gesture of the first draft is dropped: the line is always there to point at.

### 4.4 Every way on and off

Each path toggles the same pref, shows the same checked state and shows the shortcut where menus show shortcuts.

| Path | On | Off |
| --- | --- | --- |
| Keyboard | Ctrl+Shift+F (Windows, Linux); Control+Shift+F (macOS) | The same key |
| Sidebar button | One button in the sidebar's bottom row beside the spaces, in the sidebar layout; Saqr Icons outline icon, name `[CONFIRM]` | The same button, shown pressed whenever the sidebar is revealed |
| Toolbar button | In the Customize palette for the horizontal layout (not placed by default, so no new clutter) | Pressed state while revealed |
| Tab context menu | "Focus mode" checkbox after Sadim's "Turn on vertical tabs" item (`context_sadimToggleVerticalTabs`) | Unticked |
| Page context menu | "Focus mode" checkbox near the end, after "Take screenshot" | Unticked |
| Toolbar context menu | "Focus mode" beside Firefox's vertical tabs switch | Unticked |
| F2 actions list | Action "Focus mode" in the Sadim group, with its key shown (`SadimActionsList`); words "focus", "hide", «تركيز», «إخفاء» | Same action reads "Leave focus mode" |
| View menu | View, Focus mode (needed so about:keyboard lists the key, below) | Unticked |
| Settings | Tabs and browsing, Browser layout | Unticked |
| Customize mode | Entering about:customizing shows the frame; leaving returns to focus mode (today's `compactActive` already does this) | |

The shortcut, and why. Ctrl+Shift+F on Windows and Linux, Control+Shift+F on macOS: the same three keys on every
computer.

- Free in Firefox ESR 153. Checked against `browser-sets.inc.xhtml`, `browserSets.ftl` and the DevTools keys:
  Ctrl+Shift+F is not bound on any platform. Firefox's `accel,shift` keys use A, B, D, G, H, N, O, P, R, S
  (screenshot), T, W, X, Y (Linux downloads), Delete, ]; DevTools uses I, J, C, K, Z, E, M. On macOS Firefox's
  Control keys are Z, X, U and its `control,shift` keys are DevTools' 1, 2 and 5; Apple's own list has no
  Control-Shift-F (https://support.apple.com/en-us/102650).
- No AltGr risk. Ctrl+Alt+letter is AltGr+letter on Windows; AltGr+C types "ć" in Polish. Dia had to rework its keys
  for this ("so they no longer interfere with AltGr typing on international keyboards").
- Does not take a common command. Zen (Ctrl+S) and Arc (Cmd+S) take Save Page; Ctrl+Shift+S is Firefox's screenshot;
  Ctrl+Shift+L is Bitwarden's autofill (https://bitwarden.com/help/keyboard-shortcuts/, snippet).
- Not a function key. Vivaldi's Ctrl+F11 is a good precedent, but many laptops need Fn for F11, F2 is already Sadim's
  actions list, and macOS uses F keys for media.
- Known clashes, accepted: Microsoft Pinyin and fcitx use Ctrl+Shift+F to switch simplified and traditional Chinese,
  only while that input method is on (https://learn.microsoft.com/en-us/answers/questions/3874638/, snippet). Google
  Docs uses Ctrl+Shift+F for its own compact mode, the same idea (https://www.ionos.com/digitalguide/online-marketing/online-sales/google-docs-shortcuts/,
  snippet). vscode.dev uses it for search.
- Pages cannot take it. Zen #9903 shows a page swallowing the browser's key. Sadim marks the key `reserved="true"`,
  as Firefox does for Ctrl+T and Ctrl+W, so the way out always works. Cost: inside Google Docs the key toggles Sadim's
  mode, not Docs' menus `[CONFIRM]`.
- The user can change it. Firefox ESR 153 has about:keyboard (`browser/components/customkeys/`), which lists keys
  that sit on a menu bar item; that is why the View menu item exists.

### 4.5 The reading line: what stays and what hides

The toolbar thins to one 32 px line at the top of the window (the toolbar is 40 px, the tab strip 36 px). The line is
the toolbar itself with fewer items, not a new floating bar, so the page starts under it and nothing covers the page.

| On the line, in reading order | Hidden |
| --- | --- |
| Back, Reload | Forward (Alt+Right, the swipe) and Home |
| The tab-count chip: the selected tab's icon and the number of open tabs, in a violet soft fill; it opens the tab shelf (below) | The tab strip (horizontal layout) or the sidebar (sidebar layout) |
| The address, host only, between springs so it sits in the middle; the lock or the site panel's icon before it | The page actions inside the address field, the bookmark star |
| Downloads, only while a download runs | Extension buttons, the SShield and VPN buttons, the Wasl button |
| Leave (`minimize-2`, "Leave focus mode (Ctrl+Shift+F)"), the main menu | The bookmarks toolbar and the menu bar |

Stays as always: the page, find in page (Ctrl+F) at the bottom, the Wasl panel when open, the page's notification
bars, Firefox's sharing indicator window. Permission prompts and other doorhangers grow the frame they point at and
keep it out until answered; the downloads panel the same. Firefox full screen already refuses to hide while a popup is
open (`_isPopupOpen`); Sadim does the same.

**The tab shelf.** The chip opens a menu under it: a tab search field, pinned tabs as icons, the open tabs, and New
tab with its key. It is a menu (the menu row: 150 ms in, closes at once), so Escape, a click outside or picking a tab
closes it. Ctrl+Tab, Ctrl+1 to 9 and Ctrl+Shift+A work as always. In the sidebar layout the shelf shows the current
space's tabs, with the space's name at the top.

**Typing.** Ctrl+L, Alt+D, F6 and Ctrl+K focus the line's address field. While it has focus it shows the full
address, and the results list drops below the line as it always does; the frame does not grow. Enter, Escape or a
click on the page ends it. A password field getting focus shows the full address on the line until it loses focus
(Vivaldi warns a page can fake an address bar when the real one is hidden; here the real one never hides).

### 4.6 Growing the full frame, with delays

"Grow" brings the full frame (tab strip and toolbar, or toolbar and sidebar) over the page from the line, without
resizing the page. Hiding again follows the rules at the end.

| Method | Grows | Delay | Notes |
| --- | --- | --- | --- |
| Pointer rests on the reading line | The full frame | 200 ms (`revealDelay`) | The line is 32 px tall and spans the window, an easy target; in a maximized window the top edge is infinite to aim at. The rest restarts if the pointer leaves the line, so passing over it to a tab in another window grows nothing |
| Pointer over a line button | Nothing | | Back, Reload, the chip, Leave and the menu work as buttons; only the springs and the address count as resting on the line |
| Swipe down from the top, trackpad or touch | The full frame | Instant | Two fingers or a touch starting on the line and moving down 40 px. Elsewhere the trackpad's sideways swipe stays Back and Forward (`browser.gesture.swipe.*`). Windows keeps swipes from the screen's bezel for itself, so the zone is the line, inside the window |
| Ctrl+Alt+Z (macOS Control+Z), Firefox's own sidebar key | The full frame, kept out until the same key, Escape or a click on the page | Instant | Zen's Ctrl+Alt+S does this with a new key; Sadim reuses Firefox's |
| Alt pressed and released (Windows, Linux) | The full frame with the menu bar | Instant | Firefox already shows a hidden menu bar on Alt |
| F6 twice, Tab | Moves focus along the line, then into the grown frame | Instant | Today's compact mode reveals on focus; kept |
| Pointer at the sidebar's edge, opt-in (`revealOnEdge`, sidebar layout) | The sidebar | 200 ms dwell in a 4 px strip | Off by default. The dwell restarts if the pointer leaves the strip (Zen #14163, Vivaldi forum). Not a wider zone: Zen #520 shows a wide zone covers page menus |
| Ctrl+Shift+F | Leaves the mode | Instant | Section 4.4 |

Hiding again:

- 300 ms (`hideDelay`) after the pointer leaves the grown frame and 24 px beyond it, so a small overshoot does not
  close it. Firefox full screen allows 50 px; Zen allows 200 px sideways, which closes too late on a second monitor.
- At once on a click in the page, on Escape, or on the same key or gesture.
- Never while: focus is inside it, a menu or panel opened from it is open, a tab is being dragged, or a permission
  prompt waits. Today's code checks focus and popups; add the rest.
- Escape hides and holds: resting on the line grows nothing until the pointer has left the line once
  (`collapseOnEscape` in Firefox's sidebar). This stops the open, close, open loop Zen users report.
- When a hide is held back (a menu), retry on the next key or click, as Firefox full screen does, so a click is never
  split in two.

### 4.7 Small notices while the frame is hidden

Focus mode hides the cues the sidebar gives. Two notices, each the SYSTEM.md "Notice" row (200 ms in, 150 ms out,
opacity and 4 px), one line, polite to screen readers, away from the pointer:

- A link opened in a background tab: "Opened in a new tab" «فُتح في تبويب جديد» with "Show" «عرض». Zen shows a toast
  for this (`zen.view.compact.show-background-tab-toast`, on). `[CONFIRM]`
- A space switch (Ctrl+Alt+PageDown, PageUp): the space's name. `[CONFIRM]`

No flash of the sidebar on a new tab (Zen's `toolbar-flash-popup`, off there too): it moves for no reason the user
gave.

### 4.8 The floating mini bar: no

The idea: a small floating bar with back, the address and the SShield shield over the page while the frame is hidden.

- It sits over the page and covers page controls, the complaint of Zen #520, all the time instead of on hover.
- The reading line gives the same things without covering anything: it is the toolbar, thinner, and the page starts
  under it.
- A floating bar that moves with the window is a second toolbar to learn, the "too many new concepts" that stopped
  Arc (section 3).

### 4.9 Per-site memory: no

The idea: remember focus mode for some sites (on for a docs site, off for mail).

- The frame would appear and vanish as the user switches tabs, moving the pointer's target under it.
- "Why did my toolbar disappear?" is the support question Zen gets ("How Do I Turn 'Compact Mode' Off?"); a mode that
  turns on by itself makes it worse, against the owner's "never on unless chosen".
- It would store a list of sites the user visits, one more place to clear.
- Arc's numbers say such details are used by few (0.4% for Calendar Preview on Hover, [A3]).
- If users ask for it later, the clean form is a site permission in the site panel (`privacy/`), off by default
  `[CONFIRM]`.

### 4.10 First-use exit hint, shown once

- When focus mode turns on for the first time in a profile, a notice opens under the reading line at the inline
  start: "Focus mode is on. The address stays here. Point at this line to see your tabs and tools, or press
  Ctrl+Shift+F to leave." Arabic: «وضع التركيز مُفعَّل. يبقى العنوان هنا. أشِر إلى هذا السطر لترى تبويباتك وأدواتك، أو
  اضغط Ctrl+Shift+F للخروج.» `[CONFIRM]` native review.
- One button, "Leave focus mode" «الخروج من وضع التركيز», and a close button. Never a modal, no timer (it stays until a
  click, a key, or the close button), then `sadim.focus.hintShown` is true and it never shows again.
- No other offer anywhere: no "Try focus mode" doorhanger, nothing in first run, nothing after N days.

### 4.11 Both tab layouts

| | Horizontal layout (default) | Sidebar layout |
| --- | --- | --- |
| Hides | The tab strip; the toolbar thins to the line | The sidebar; the toolbar thins to the line |
| Grows | Tab strip and toolbar together, over the page from the top | Toolbar over the page from the top and the sidebar from its edge, together |
| Grown look | Flat frame, as the horizontal layout always is | Glass as today (`tabs.css`, "Glass") |
| Edge strip | None | Opt-in (`revealOnEdge`), at the sidebar's edge |
| Sidebar on the inline end (`sidebar-positionend`) | Not applicable | The sidebar grows from that edge; today's code already handles it |
| The line, the shelf, typing | Same in both | Same in both |

Switching layouts keeps focus mode on. Glass stays sidebar-only (`two-tab-layouts.md`).

### 4.12 Right to left

- Arabic: the line mirrors (back and the chip at the right, leave and the menu at the left), the shelf opens under the
  chip at the right, and the sidebar grows from the right (logical properties, `inline-start`; SYSTEM.md section 7).
- The address on the line stays an isolated left-to-right run, as in the full toolbar.
- Swipes are described as "down from the top", the same in both directions of text; Firefox's Back and Forward swipes
  keep their physical direction.
- The hint follows SYSTEM.md section 7: Latin characters for the key (Ctrl+Shift+F), Western digits in the chip.

### 4.13 Accessibility

- Keyboard only: every path in 4.4 and 4.6 works without a pointer. Focus never lands on something hidden: focus
  moving past the line into the tab strip or sidebar grows the frame first (today's `focusin` rule), and focus leaving
  hides it. The chip is a button with `aria-haspopup="menu"` and says "6 tabs: show them".
- Screen readers: the menu items are checkboxes with a checked state; the buttons expose pressed. Turning the mode on
  or off announces "Focus mode on" «تم تشغيل وضع التركيز» or "Focus mode off" «تم إيقاف وضع التركيز» `[CONFIRM]`
  through a polite live notice. Hidden chrome stays in the accessibility tree, so a screen reader user can still reach
  tabs, and reaching them reveals them.
- Reduced motion: every slide is instant (`ui.prefersReducedMotion` and `prefers-reduced-motion`). The dwell and hide
  delays stay; they are timing, not motion.
- High contrast and reduced transparency: solid backgrounds, as the compact sidebar already does.
- No timed content: the hint and notices wait for the user. The line is always on screen, so nobody has to find a
  hidden edge; the keys, the chip and the swipe all exist beside resting on it.

### 4.14 Motion

All within SYSTEM.md section 5; each row is in table 5.3.

| Element | Trigger | Duration | Easing | Why |
| --- | --- | --- | --- | --- |
| Turning the mode on | Any path | The frame thins to the line in 150 ms, position only, then the page takes the space once | `--ease-exit` | No height or width animation: a size change lays the page out every frame (SYSTEM.md 5.7) |
| Turning the mode off | Any path | The page gives the space back once, then the frame grows out of the line over 200 ms | `--ease-enter` | Same |
| The line grows | Resting on the line, swipe, Ctrl+Alt+Z, the opt-in edge | 200 ms in, 150 ms out, opacity and 4 px, over the page | `--ease-enter`, `--ease-exit` | Opens where the frame sits outside focus mode; replaces Firefox's 0.8 s full screen slide |
| Tab shelf and line results | The chip; typing | The menu row: 150 ms in, closes at once | `--ease-enter` | A menu under its anchor |
| Hint and notices | First use, background tab, space switch | 200 ms in, 150 ms out, opacity and 4 px | `--ease-enter`, `--ease-exit` | The existing Notice row |

Reduced motion: all 0 ms. Growing never resizes the page: the frame opens over it, so nothing under the pointer
moves. The sidebar stays laid out while hidden (translated, never `display: none`), so growing does not lay out the
tab list again; Zen's multi-second freeze on hover with 1,900 tabs (#16727) came from work done on each hover.

### 4.15 Where each idea comes from and what Sadim changes

| Idea | Source | Sadim's change |
| --- | --- | --- |
| Give the page the window | Zen, Arc, Brave, Vivaldi, Floorp | The address never leaves: the toolbar thins to one line instead of hiding, so the user always sees where they are (owner, 2026-12-17) |
| Reveal the frame on hover | Zen and Arc (window edges), Firefox full screen (top edge) | The target is the line itself, 32 px tall and always visible, not an invisible edge strip; edges are an opt-in for the sidebar |
| A dwell before reveal | Firefox expand on hover (200 ms), Arc (about 0.2 s, **UNVERIFIED**) | Dwell only on the line's springs and address, restarted on leaving; 0 to 500 ms in about:config (Brave #42052, Vivaldi forum) |
| Tabs reachable while hidden | Arc's Command Bar, Zen's compact sidebar, Safari's compact tab bar | A count on the line that opens a tab shelf like a menu; no strip of icons that never hides |
| Typing in a hidden address bar | Firefox full screen and Zen #3913 bring the toolbar back on Ctrl+L | Nothing comes back: the field is on the line and results drop below it |
| Hold the frame while a menu is in use | Firefox full screen (`_isPopupOpen`, focused input) | Also while dragging a tab and while a permission prompt waits; retry on the next key or click |
| Escape that stays closed until the pointer leaves | Firefox `collapseOnEscape` | Applies to the line and the opt-in edge |
| A key to toggle | Arc Cmd+S, Zen Ctrl+S, Vivaldi Ctrl+F11 | Ctrl+Shift+F: keeps Save and Screenshot, no AltGr clash, same keys on three systems, reserved so pages cannot swallow it, remappable in about:keyboard |
| A key that keeps the frame out | Zen Ctrl+Alt+S | Reuses Firefox's Ctrl+Alt+Z instead of a new key |
| Touch and trackpad reveal | Firefox full screen `touchmove`; Zen #13888 asks | One swipe, down from the line, the same in both directions of text |
| Background tab toast | Zen | The Notice pattern, only while the frame is hidden |
| Fake address bar warning | Vivaldi help | The real address is always on the line; a password field shows it in full |
| Window controls and drag in focus mode | Dia 1.59.0, Dia 1.3.0 | The line carries the window controls and its springs drag the window |
| Focus works with split view | Dia | One line and one grow over both pages |
| Settings that persist | Zen #11452 (lost on restart) | One pref, read at window start, tested across a restart |
| First-use exit hint | (none found doing it well; "How do I turn compact mode off?") | Once, no modal, no timer, with a "Leave" button; the line also carries a leave button |

## 5. Risks and what cannot be verified without a build

- Firefox's chrome may not hand Sadim the swipe early enough. The edge-zone swipe needs `MozSwipeGestureMayStart` (or
  its successor) in chrome code to decide before the Back animation starts. Untested; on Linux the swipe tracker
  depends on GTK and Wayland or X11 input.
- Touch on Linux: `touchmove` in chrome depends on the touch events backend. Untested.
- `reserved="true"` on a non-Firefox key: confirm in a build that pages can neither block it nor see it, and that the
  Google Docs trade is acceptable `[CONFIRM]`.
- about:keyboard listing: it reads `menuitem[key]` in the menu bar (`CustomKeysParent.sys.mjs`); confirm the View
  menu item makes Sadim's key appear and that a remap survives a restart.
- Ctrl+Shift+F on non-Latin layouts: Gecko matches the Latin key on Arabic layouts for Firefox's own shortcuts;
  confirm on Windows and Linux with the Arabic layout active.
- macOS: Control+Shift+F in text fields (Cocoa key bindings) and the trackpad's system swipe are unchecked; Sadim has
  no macOS build.
- Window move and resize: with the toolbar hidden in a window that is not maximized, the only drag area appears after
  the 200 ms dwell. Check on Windows 11, GNOME and KDE.
- Page edges: a 4 px strip over the page swallows clicks on the page's own 4 px. Vivaldi's mod offers "click-through"
  for scrollbars; Sadim's sidebar is on the inline-start side, away from the scrollbar in English, but in Arabic the
  page scrollbar may sit at the left while the sidebar is on the right. Check both.
- Multi-monitor: dwell should stop accidental reveals when the pointer crosses to a screen on the sidebar's side;
  measure on two screens.
- Performance: the `mousemove` listener runs on every move in capture phase (today's code). Keep it to a number
  comparison; measure reveal time with 1,000 tabs.
- Hidden sharing cue: the tab's camera or microphone icon is hidden with the sidebar. Firefox's separate indicator
  window should remain on Windows and Linux; confirm in a build.
- Hidden private-window cue: the private window's marks live in the frame. Consider keeping a cue `[CONFIRM]`.
- No loading indicator while hidden: the tab's loading icon is hidden. SYSTEM.md allows a determinate bar only for
  real progress, which Firefox does not expose for page loads; the user may not see that a page is still loading.
- Doorhangers anchored to hidden icons: confirm every PopupNotification reveals the toolbar and keeps it while open.
- Firefox full screen together with focus mode: confirm F11 hands over to Firefox's full screen rules and that leaving
  full screen returns to focus mode, and that a video's DOM full screen is untouched.
- AltGr: the claim that Ctrl+Alt+letter clashes comes from known layouts (Polish "ć") and Dia's changelog; Firefox's
  own Ctrl+Alt+Z, X and U carry the same risk and are not changed here.
- Every Reddit quote is **UNVERIFIED** (snippet only). Arc's hover delay is a user's estimate. Edge's and Opera's
  auto-hide details are from snippets.
- Implementation follows the repository rules: strings in both languages in `tabs/locales/`, the new prefs read by
  Sadim's code so `scripts/check-prefs.py` passes, model rules in `SadimTabsModel.sys.mjs` with Node tests, and a run
  of `tabs/tests/check_browser.py` in both layouts, English and Arabic, before it is called done. `AGENTS.md`,
  `docs/research/tab-layouts.md` and SYSTEM.md table 5.3 change in the same pull request.

## Sources (all accessed 2026-12-17)

Read in full or in part: https://docs.zen-browser.app/user-manual/compact-mode,
https://docs.zen-browser.app/guides/about-config-flags, https://github.com/zen-browser/desktop (source files in
section 1; issues 520, 3913, 9903, 11452, 12705, 13888, 14163, 14645, 15633, 16004, 16054, 16477, 16727, 16896),
https://start.arc.net/find-focus, https://www.diabrowser.com/changelog,
https://help.vivaldi.com/desktop/appearance-customization/auto-hide-interface/,
https://help.vivaldi.com/desktop/appearance-customization/hide-browser-windows-user-interface/,
https://help.vivaldi.com/desktop/shortcuts/mouse-gestures/, https://forum.vivaldi.net/topic/118794,
https://github.com/Nukiver/vivaldi-better-autohide, https://brave.com/whats-new/hide-vertical-tabs/,
https://community.brave.app/t/645928, https://github.com/brave/brave-browser/issues/42052,
https://docs.floorp.app/docs/features/hide-screen-display/, https://github.com/Floorp-Projects/Floorp/issues/1188,
https://support.apple.com/en-us/120682, https://support.apple.com/en-us/102650,
https://support.apple.com/guide/safari/keyboard-shortcuts-cpsh003/mac,
https://9to5mac.com/2026/03/26/macos-tahoe-26-4-and-ipados-26-4-add-compact-tab-bar-in-safari/,
https://help.opera.com/en/latest/shortcuts/, https://help.opera.com/en/latest/browser-window/,
https://www.opera.com/features/tab-islands, https://press.opera.com/2026/10/15/opera-air/,
https://winaero.com/hide-title-bar-with-vertical-tabs-in-microsoft-edge/,
https://winaero.com/disable-vertical-tabs-auto-expand-when-collapsed-in-microsoft-edge/, Firefox ESR 153.9.0 source
at `FIREFOX_153_9_0esr_RELEASE` (files in section 1).

Search snippets only (**UNVERIFIED**): every reddit.com link above, https://support.mozilla.org/en-US/questions/1092572,
https://thetoolstrunk.com/arc-sidebar-not-hiding/, https://forums.opera.com/topic/61763/workspaces,
https://github.com/Floorp-Projects/Floorp/discussions/1203, https://apple.stackexchange.com/questions/49146/,
https://learn.microsoft.com/en-us/answers/questions/3874638/, https://bitwarden.com/help/keyboard-shortcuts/,
https://www.ionos.com/digitalguide/online-marketing/online-sales/google-docs-shortcuts/,
https://www.zdnet.com/home-and-office/work-life/arcs-air-traffic-control-is-a-great-way-to-keep-your-browser-organized/,
https://support.microsoft.com/en-us/windows/hardware/input-devices/touch-gestures-for-windows.
