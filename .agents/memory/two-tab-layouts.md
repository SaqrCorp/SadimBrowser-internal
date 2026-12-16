---
name: two-tab-layouts
description: Sadim has two tab layouts, the Arc-style sidebar by default (2026-12-16) and tabs above the address bar one switch away; neither may be dropped.
---

# Two tab layouts: the Arc-style sidebar by default, horizontal one switch away

**Rule.** Sadim ships both tab layouts (owner, 2026-12-11). Since the owner's decision of 2026-12-16 a new profile
starts with vertical tabs in the sidebar laid out like Arc (the address field at the top of the sidebar, pinned tabs
as a grid, groups as folders, spaces at the bottom, compact mode), on glass over the picture of the day. Tabs above
the address bar stay one switch away: Settings, Tabs and browsing; the tab context menu; the toolbar context menu;
the first-run screen, which offers the sidebar first and preselected. Switching keeps every tab, group, pin and space.

**Why.** The owner's words, 2026-12-11: "Make sure Sadim has both the normal tab placement and the vertical one like
in that browser that will shut down (Arc)." On 2026-12-16 the owner called Sadim's interface bad and asked for it to be
modelled on how Brave's and Zen's new tab look with vertical tabs: focused, glassy and original, with the Arc-style
sidebar as the default and horizontal one switch away. This replaces the 2026-12-11 default (horizontal), not the
rule that both ship.

**How to apply.**

- `settings/prefs.js` sets `sidebar.verticalTabs` true and gives `browser.uiCustomization.state` in Firefox's vertical
  shape (the tab list in `vertical-tabs`, an empty `TabsToolbar`), plus `browser.uiCustomization.horizontalTabstrip`,
  the tab strip Firefox restores on the switch to horizontal. Each is set once (`tests/defaults/test_defaults.py`).
- A change to the frame, the toolbar or the sidebar is checked in both layouts, in English and Arabic
  (`tabs/tests/check_browser.py` on a build).
- Glass belongs to the sidebar layout only (`tabs/tabs.css`, "Glass"; `docs/design/SYSTEM.md` section 1.4); the
  horizontal layout keeps the flat frame.
- Spaces are Firefox containers (`tabs/SadimSpaces.sys.mjs`); do not add a second tab-to-space store.
- Details: `docs/research/tab-layouts.md`, `tabs/`.
