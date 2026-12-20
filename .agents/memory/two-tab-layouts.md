---
name: two-tab-layouts
description: Sadim has two tab layouts, tabs above the address bar by default and the Arc-style sidebar one switch away (2026-12-11; the sidebar default tried on 2026-12-16 was withdrawn on 2026-12-17); neither may be dropped; the address bar stays at the top in both; Rooms (Karim, 2026-12-19; public SaqrCorp/SadimBrowser #137) draws both in a solid room with no glass by default and spaces in both.
---

# Two tab layouts: horizontal by default, the Arc-style sidebar one switch away

**Update, Karim 2026-12-19 (Rooms, `rooms-redesign.md`).** Both layouts stay, horizontal by default. Public
SaqrCorp/SadimBrowser #137 draws them in one solid ink room, with no glass by default: the page and the tabs sidebar
are cards, tabs are islands, and a chip naming the window's space opens the row of tabs or tops the sidebar, so spaces
work in both layouts. Above the address bar, Firefox's launcher moves to the window's end beside the side panel. The
glass rules below hold in this repository until #137 is ported.

**Rule.** Sadim ships both tab layouts (owner, 2026-12-11). A new profile starts with tabs above the address bar, as
public `main` does. The Arc-style sidebar (pinned tabs as a grid, groups as folders, one new tab button, spaces at the
bottom, focus mode, which replaced compact mode on 2026-12-17) on glass over the picture of the day is one switch
away: Settings, Tabs and browsing; the tab context menu; the toolbar context menu; the first-run screen, which offers
tabs on top first and preselected. The address field stays in the toolbar at the top of the window in both layouts
(owner, 2026-12-16: "keep the address bar at the top"); the sidebar holds tabs, pinned tabs and spaces only, and no
setting moves the address field into it. Switching keeps every tab, group, pin and space.

**Why.** The owner's words, 2026-12-11: "Make sure Sadim has both the normal tab placement and the vertical one like
in that browser that will shut down (Arc)." On 2026-12-16 the owner called Sadim's interface bad and asked for it to be
focused and glassy, and the redesign branch (SadimBrowser-internal #74) made the sidebar the default. On 2026-12-17
that default was withdrawn so #74 matches public `main` and this file: horizontal by default, the sidebar one switch
away. Glass stays with the sidebar layout and the new tab. Later that day the owner rejected a version that read as
a copy of Brave and Zen ("This is an absolute copy"): Sadim keeps its own steel and violet, Sora and IBM Plex Sans
Arabic, Firefox's shapes and the plain mark; glass is added to that look, not a replacement for it; ideas from other
browsers are taken, never copied, and improved on.

**How to apply.**

- `settings/prefs.js` sets `sidebar.verticalTabs` false and gives `browser.uiCustomization.state` in Firefox's
  horizontal shape (the tab list, new tab and all tabs in `TabsToolbar`, an empty `vertical-tabs`). Each is set once
  (`tests/defaults/test_defaults.py`); Firefox's CustomizableUI moves the tab list on the switch and back.
- A change to the frame, the toolbar or the sidebar is checked in both layouts, in English and Arabic
  (`tabs/tests/check_browser.py` on a build).
- Glass belongs to the sidebar layout only (`tabs/tabs.css`, "Glass"; `docs/design/SYSTEM.md` section 1.4); the
  horizontal layout keeps the flat frame. The owner asked on 2026-12-18 "on compact/focus mode why u removed the
  curved edges glassy?". SaqrCorp/SadimBrowser #129's answer (`.agents/memory/focus-mode.md`): the sidebar layout
  keeps its glass in focus mode, the line stays glass and the floating sidebar draws the frame's glass with the page
  card's rounded corners. This repository's `tabs/` still drops the glass in focus mode until #129 is ported.
- Spaces are Firefox containers (`tabs/SadimSpaces.sys.mjs`); do not add a second tab-to-space store.
- The owner asked on 2026-12-18 "why making new tab button is not clear? why there is two '+' buttons?".
  SaqrCorp/SadimBrowser #128's answer (`.agents/memory/decisions-2026-12-18.md`): in the sidebar, one written
  "+ New Tab" row as the window's only new tab button, no + for spaces, New space in the menu below the tabs and in
  the switcher's menu, and the switcher from the second space. This repository's `tabs/` still has the + alone and the
  spaces + until #128 is ported.
- Details: `docs/research/tab-layouts.md`, `tabs/`.
