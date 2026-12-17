---
name: focus-mode
description: One focus mode (owner, 2026-12-17) that merges compact mode and focus mode, off by default; the address bar stays at the top as Sadim's own reading line (not Zen's or Arc's design); Ctrl+Shift+F in and out; resting on the line grows the full frame over the page; works in both tab layouts and in Arabic.
---

# Focus mode: the reading line, off until the user chooses it

**Rule.** Sadim has one mode that gives the page the window (owner, 2026-12-17: "one compact focus mode, merged with
focus mode"). It replaces compact mode (`sadim.tabs.compact`, Ctrl+Alt+C). Its name is "Focus mode", «وضع التركيز»
`[CONFIRM]` native review. `sadim.focus.enabled` is false; first run never offers it and Sadim never suggests it: no
doorhanger, no "try it", nothing after N days.

The address bar stays at the top in focus mode (owner, 2026-12-17), and the mode is Sadim's own design, not a copy of
Zen's or Arc's. While it is on, the toolbar thins to one 32 px **reading line** at the top of the window, the tab strip
or the sidebar hides and the page loses its inset:

- The line, in reading order: back, reload, a tab-count chip (the selected tab's icon and the number of tabs, violet
  soft fill), the address as its host only, between springs, downloads only while a download runs, leave
  (`minimize-2`, the focus key in its tooltip), the main menu. Nothing else moves onto it.
- The chip opens the **tab shelf** under it like a menu (150 ms in, closes at once): a tab search field, pinned tabs,
  the open tabs, New tab. Ctrl+Tab and the other tab keys work as always.
- **Grow**: the pointer resting 200 ms on the line (`sadim.focus.revealDelay`), a trackpad or touch swipe down from
  the top, or Ctrl+Alt+Z shows the full frame (tab strip and toolbar, or toolbar and sidebar) over the page, never
  resizing it; it hides 300 ms after the pointer leaves (`sadim.focus.hideDelay`). Ctrl+Alt+Z keeps it out until
  pressed again; Escape hides it.
- **Typing** works in the line's address field: Ctrl+L, Alt+D, F6 and Ctrl+K focus it, the full address shows while it
  has focus and results drop below it, without growing the frame. A password field shows the full address.
- **Edge reveal** is an opt-in setting, sidebar layout only (`sadim.focus.revealOnEdge`, false): a 4 px strip at the
  sidebar's edge with the same delays. No address peek, no floating mini bar, no top-edge strip.
- On and off by the same paths: Ctrl+Shift+F (Control+Shift+F on macOS), the leave button, the sidebar's bottom-row
  button, a toolbar button in the Customize palette (not placed by default), the tab, page and toolbar context menus,
  the F2 actions list, View menu, Settings. Every path both turns it on and leaves it.
- A first-use hint once under the line, with "Leave focus mode", no modal and no timer (`sadim.focus.hintShown`).
- No per-site memory (reasons in the research file, section 4.9).
- Motion: the rows "Focus mode on", "off", "Focus line grows", "Tab shelf" and "first-use hint" in
  `docs/design/SYSTEM.md` section 5.3; all instant under reduced motion.

**Why.** Users of Zen, Arc, Vivaldi, Brave and Opera ask for the page to have the whole window, and complain that a
hidden address bar means not knowing where they are, about keys that take Save (Arc's Cmd+S, Zen's Ctrl+S), about
edges that open by accident, and about not knowing how to leave. Keeping the address on screen answers the first; the
leave button and the hint answer the last. Ctrl+Shift+F is free in Firefox ESR 153 and DevTools and has no AltGr
clash. Details, sources and the full spec: `docs/research/2026-12-17-compact-focus-mode.md` section 4; ideas table in
`docs/research/2026-12-17-killer-features.md` section 3.

**How to apply.** Designs: `docs/design/mockups/everywhere.html` (screens `focus`, `focus-hint`, `focus-grow`,
`focus-tabs`, `focus-typing`, `focus-sidebar`, `focus-sidebar-grow`). Built on 2026-12-17 (SadimBrowser-internal
#74): `tabs/SadimFocus.sys.mjs`, the "Focus mode" section of `tabs/tabs.css`, the Settings rows in
`tabs/sadim-tabs-settings.mjs`, the F2 actions in `features/SadimQuickActions.sys.mjs`; `sadim.tabs.compact` and
Ctrl+Alt+C are gone (nothing was released, so nothing migrates). The shelf is Firefox's list of all tabs. Not built
yet: the address as its host only, downloads only while one runs, the swipe down, the sidebar's bottom-row button, the
Customize palette button, a screen-reader announcement of the change and the window's controls on the line. Hiding the address bar, turning the mode on by default, a per-site rule or a nag needs the owner.
