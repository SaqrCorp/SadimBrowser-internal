---
name: two-tab-layouts
description: Sadim has two tab layouts, horizontal by default and an Arc-style sidebar one switch away; neither may be dropped.
---

# Two tab layouts: horizontal by default, Arc-style sidebar one switch away

**Rule.** Sadim ships both tab layouts (owner, 2026-12-11): tabs above the address bar, the default for a new profile,
and vertical tabs in the sidebar laid out like Arc (the address field at the top of the sidebar, pinned tabs as a
grid, groups as folders, spaces at the bottom, compact mode). Switching keeps every tab, group, pin and space.

**Why.** The owner's words: "Make sure Sadim has both the normal tab placement and the vertical one like in that
browser that will shut down (Arc)." Arc users need somewhere to go, and most people expect tabs on top.

**How to apply.**

- Keep `sidebar.verticalTabs` false in `settings/prefs.js` and the horizontal `browser.uiCustomization.state`
  `[CONFIRM]` horizontal as the default.
- A change to the frame, the toolbar or the sidebar is checked in both layouts, in English and Arabic.
- Spaces are Firefox containers (`tabs/SadimSpaces.sys.mjs`); do not add a second tab-to-space store.
- Details: `docs/research/tab-layouts.md`, `tabs/`.
