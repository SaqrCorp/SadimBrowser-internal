---
name: focus-mode
description: One focus mode (owner, 2026-12-17) that merges compact mode and focus mode; off by default, never turned on by first run or by Sadim; Ctrl+Shift+F in and out; edges, keys and swipes reveal the frame over the page; works in both tab layouts and in Arabic.
---

# Focus mode: one mode, off until the user chooses it

**Rule.** Sadim has one mode that hides the frame so the page gets the whole window (owner, 2026-12-17: "one compact
focus mode, merged with focus mode"). It replaces compact mode (`sadim.tabs.compact`, Ctrl+Alt+C). Its name is
"Focus mode", «وضع التركيز» `[CONFIRM]` native review. `sadim.focus.enabled` is false; first run never offers it and
Sadim never suggests it: no doorhanger, no "try it", nothing after N days. While it is on, the sidebar and the
toolbar (in the horizontal layout, the tab strip and toolbar together) hide; the page loses its inset.

- On and off by the same paths: Ctrl+Shift+F (Control+Shift+F on macOS), the sidebar's bottom-row button, a toolbar
  button in the Customize palette (not placed by default), the tab, page and toolbar context menus, the F2 actions
  list, View menu, Settings. Every path both turns it on and leaves it.
- Reveal over the page, never resizing it: a 4 px edge strip with a 200 ms dwell (`sadim.focus.revealDelay`),
  hiding 300 ms after the pointer leaves (`sadim.focus.hideDelay`); Ctrl+L, Alt+D, F6 and Ctrl+K show the address
  field alone; Ctrl+Alt+Z keeps the sidebar out; a trackpad or touch swipe from the edge; a mouse gesture, off by
  default. Escape hides and holds until the pointer leaves the edge once. A password field shows the real address.
- A first-use hint once, with "Leave focus mode", no modal and no timer (`sadim.focus.hintShown`).
- No floating mini bar and no per-site memory (reasons in the research file, sections 4.8 and 4.9).
- Motion: the rows "Focus mode on", "off", "edge reveal", "address peek" and "first-use hint" in
  `docs/design/SYSTEM.md` section 5.3; all instant under reduced motion.

**Why.** Users of Zen, Arc, Vivaldi, Brave and Opera ask for the page to have the whole window, and complain about
keys that take Save (Arc's Cmd+S, Zen's Ctrl+S), about edges that open by accident, and about not knowing how to
leave. Ctrl+Shift+F is free in Firefox ESR 153 and DevTools and has no AltGr clash. Details, sources and the full
spec: `docs/research/2026-12-17-compact-focus-mode.md` section 4; ideas table in
`docs/research/2026-12-17-killer-features.md` section 3.

**How to apply.** Designs: `docs/design/mockups/everywhere.html` (screens `focus`, `focus-hint`, `focus-reveal`,
`focus-peek`, `focus-horizontal`). Not built yet: `tabs/` still has compact mode; the change that builds focus mode
removes `sadim.tabs.compact` and Ctrl+Alt+C in the same commit (nothing is released, so nothing migrates) and checks
both layouts in English and Arabic. Turning it on by default, a per-site rule or a nag needs the owner.
