---
name: decisions-2026-12-17
description: The owner's decisions of 2026-12-17 on SadimBrowser-internal #74: menus and toolbar panels open in 150 ms with a 4 px move and close at once, instant under reduced motion; tabs above the address bar stay the default, the sidebar one switch away; focus mode keeps the address bar at the top as Sadim's own reading line.
---

# Owner decisions, 2026-12-17

**Rule.**

- **Menus animate on open** (owner: "Yes, animate menus"). Menus and toolbar panels (the app menu and its
  subviews, downloads, site information, extensions, the bookmarks menu, and the page, tab and toolbar context menus)
  open in 150 ms (`--dur-menu`, `--sadim-dur-menu` in `theme/toolkit/themes/shared/sadim/tokens.css`) with opacity and
  a 4 px move from their anchor, `--ease-enter`. They close at once, with no fade. Reduced motion makes both instant.
  macOS keeps its native menus. This replaces the "no motion" row for menus in `docs/design/SYSTEM.md` section 5.3.
- **Tabs above the address bar are the default**, the Arc-style sidebar one switch away, as public `main` and
  `.agents/memory/two-tab-layouts.md` say. #74's sidebar default of 2026-12-16 is withdrawn; glass stays with the
  sidebar layout and the new tab.
- **Focus mode keeps the address bar at the top** and is Sadim's own design, not Zen's or Arc's (owner, relayed on
  2026-12-17). The toolbar thins to the reading line; the edge bar, the top reveal strip and the address peek of the
  first focus design are dropped; edge reveal is an opt-in setting for the sidebar layout
  (`.agents/memory/focus-mode.md`). The owner asked on 2026-12-18: "make easy gestures like in zen on compact mode".
  SaqrCorp/SadimBrowser #129's answer, his decision once this merges with or after #129: the window's edge brings the
  sidebar by default, in any layout with a sidebar, and the pointer at the top of the window grows the reading line
  itself, with no separate strip.

**Why.** The owner asked for smooth motion on 2026-12-17 and confirmed the proposed menu row. Firefox's own popups
move 70 px and fade over 180 ms each way (`popup.css`), longer than Sadim's 150 to 250 ms band and with a close nobody
needs to watch. The layout default had drifted between #74, public `main` and `AGENTS.md`.

**How to apply.** Keep Firefox's popup state machine (`animate="open"`, `animate="cancel"`); change only time,
distance and the close. Any new menu or panel follows the same row. Check both in a build before calling them done:
a popup with no close transition must hide at once, and a fresh profile must start with tabs on top.
