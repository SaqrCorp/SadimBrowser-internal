---
name: focus-mode
description: One focus mode (owner, 2026-12-17) that merges compact mode and focus mode, off by default; the address bar stays at the top as Sadim's own 24 px line, the host only at rest (not Zen's or Arc's design); Ctrl+Shift+F or the focus button at the toolbar's end in and out; the pointer at the top of the window grows the line and at the window's edge brings the sidebar over the page as a rounded glass panel (SaqrCorp/SadimBrowser #129's answers to the problems the owner named on 2026-12-18); works in both tab layouts and in Arabic.
---

# Focus mode: the reading line, off until the user chooses it

**Update, Karim 2026-12-19 (Rooms, `rooms-redesign.md`).** Public SaqrCorp/SadimBrowser #137 has no glass by default,
focus mode included: the line and the sidebar brought in from the window's edge take the solid room, and #129's curved
edges stay. The glass below holds in this repository until #129 and #137 are ported.

**Rule.** Sadim has one mode that gives the page the window (owner, 2026-12-17: "one compact focus mode, merged with
focus mode"). It replaces compact mode (`sadim.tabs.compact`, Ctrl+Alt+C). Its name is "Focus mode", «وضع التركيز»
`[CONFIRM]` native review. `sadim.focus.enabled` is false; first run never offers it and Sadim never suggests it: no
doorhanger, no "try it", nothing after N days.

The address bar stays at the top in focus mode (owner, 2026-12-17), and the mode is Sadim's own design, not a copy of
Zen's or Arc's. While it is on, the toolbar thins to one 24 px **line** at the top of the window (owner, 2026-12-17,
second round) and the tab strip or the sidebar hides; the page keeps its card and inset (as beta b3 already did):

- At rest the line has no field box: the page's host only, 12 px and centred, Latin left to right in both languages,
  with SShield's shield beside it (the accent colour when something was blocked on the page); the tab-count chip (the
  selected tab's icon and the number of tabs, violet soft fill) at the inline start; leave (`minimize-2`, the focus key
  in its tooltip) and the main menu at the inline end; downloads only while one runs. Hover is a soft fill, no border.
- Back and reload come in at the inline start (150 ms, opacity and 6 px) while the pointer is within 120 px of it or
  keyboard focus reaches them.
- A load is a 1 px line in the accent along the bottom edge, no spinner, in place of reload and stop. The page's title
  shows for about 2 s after a load, then cross-fades to the host.
- A click on the host, Ctrl+L, Alt+D, F6 or typing on the new tab unfolds the field from the host to the line's width
  in 150 ms with the full address selected; Escape, leaving it or going to a page folds it back. Instant under reduced
  motion. What is Sadim's own: the host-only resting line, the load line and the unfold from the host.
- The chip opens the **tab shelf** under it like a menu (150 ms in, closes at once): a tab search field, pinned tabs,
  the open tabs, New tab. Ctrl+Tab and the other tab keys work as always.
- **Grow**: the pointer at the top of the window, on the line away from its buttons, for 50 ms
  (`sadim.focus.revealDelay`), or a trackpad or touch swipe down from the top, fills the line with the whole toolbar
  (with tabs on top, the tab strip hangs under it, over the page), never resizing the page; it goes 150 ms after the
  pointer moves off it (`sadim.focus.hideDelay`). Ctrl+Alt+Z shows the whole frame (the line and the tab strip or the
  sidebar) and keeps it out until pressed again; Escape hides it. A pointer that overshoots the window's edge leaves
  the frame out, choosing a tab keeps it out while the pointer is on it, and another window taking over hides it
  unless Ctrl+Alt+Z pinned it or it is in use. The top as a way in, the 50 and 150 ms delays and the overshoot and tab
  rules are SaqrCorp/SadimBrowser #129's answer to the owner's ask of 2026-12-18, "make easy gestures like in zen on
  compact mode".
- **Typing** works in the unfolded field: results drop below it without growing the frame.
- **Edge reveal** is on by default (`sadim.focus.revealOnEdge`, true) in any layout with a sidebar, replacing the
  opt-in of 2026-12-17: the pointer within 8 px of the window's edge on the sidebar's side (the right in Arabic), over
  the page too, brings the sidebar in after the same 50 ms, never while a mouse button is held; its Settings row shows
  whenever focus mode is on. This is #129's answer to the same ask. The sidebar comes as a floating panel on the page
  card's own edges, with the card's rounded corners and the frame's glass, no shadow: #129's answer to the owner's
  question of 2026-12-18, "on compact/focus mode why u removed the curved edges glassy?". No address peek and no
  floating mini bar.
- On and off by the same paths: Ctrl+Shift+F (Control+Shift+F on macOS), the focus button (Saqr Icons' `focus`)
  placed once at the toolbar's end with the key in its tooltip (#129's answer to the owner's ask of 2026-12-18, "the
  focus mode must have easy accessible button"; a user who removes it keeps it removed), the leave button, the
  sidebar's bottom-row button, the tab, page and toolbar context menus, the F2 actions list, View menu, Settings.
  Every path both turns it on and leaves it.
- A first-use hint once under the line, with "Leave focus mode", no modal and no timer (`sadim.focus.hintShown`).
- No per-site memory (reasons in the research file, section 4.9).
- Motion (#129's answer to the owner's ask of 2026-12-18, "the animations are not that smooth"): turning focus mode
  on or off moves the page, the line and the sidebar from where they were drawn to their new places in 250 ms by
  transform, never in one frame; things come in on CSS's ease-out and leave from rest; buttons fade where they stand.
  The rows "Focus mode on", "off", "Focus mode at the top and the edge", "Tab shelf" and "first-use hint" in
  `docs/design/SYSTEM.md` section 5.3; all instant under reduced motion.

**Why.** Users of Zen, Arc, Vivaldi, Brave and Opera ask for the page to have the whole window, and complain that a
hidden address bar means not knowing where they are, about keys that take Save (Arc's Cmd+S, Zen's Ctrl+S), about
edges that open by accident, and about not knowing how to leave. Keeping the address on screen answers the first; the
leave button and the hint answer the last. Ctrl+Shift+F is free in Firefox ESR 153 and DevTools and has no AltGr
clash. Details, sources and the full spec: `docs/research/2026-12-17-compact-focus-mode.md` section 4; ideas table in
`docs/research/2026-12-17-killer-features.md` section 3.

On 2026-12-18, after using beta 153.9.0.1b3, the owner wrote "gestures in focus mode are not working properly and
motions are not good and smooth make easy gestures like in zen on compact mode", "the animations are not that smooth",
"on compact/focus mode why u removed the curved edges glassy?", "the focus mode must have easy accessible button" and
"please do real research on the web and record and use browsers like zen and brave". The quotes describe only the
problems; every answer credited here to SaqrCorp/SadimBrowser #129 is #129's. Merge this file with or after #129:
merging it records #129's answers as the owner's decisions. Measured that day: b3 moved the page in one frame when
focus mode turned on or off, and grew the frame 270 to 350 ms after the pointer arrived, where Zen 1.27b and Brave
1.101.67 start in 0 to 33 ms. Accidental opening, the complaint above, is answered by the 50 ms dwell, the 8 px band
and nothing while a button is held. Ctrl+Alt+Z stays: it is Firefox's own sidebar key, which would otherwise fold a
launcher the user cannot see; Ctrl+Alt is AltGr on some layouts, so the button and the pointer are the easy paths.
Measurements and sources: public SadimBrowser `docs/research/2026-12-18-focus-mode-motion.md` (SadimBrowser #129).
The recordings of other browsers show other companies' products and stay private; SadimBrowser-internal #83 links
them.

**How to apply.** Designs: `docs/design/mockups/everywhere.html` (screens `focus`, `focus-hint`, `focus-grow`,
`focus-tabs`, `focus-typing`, `focus-sidebar`, `focus-sidebar-grow`). Built on 2026-12-17 (SadimBrowser-internal
#74): `tabs/SadimFocus.sys.mjs`, the "Focus mode" section of `tabs/tabs.css`, the Settings rows in
`tabs/sadim-tabs-settings.mjs`, the F2 actions in `features/SadimQuickActions.sys.mjs`; `sadim.tabs.compact` and
Ctrl+Alt+C are gone (nothing was released, so nothing migrates). The shelf is Firefox's list of all tabs. The compact line (host, shield, load
line, title, unfold, back and reload within reach, downloads only while one runs) is `initLine` in
`tabs/SadimFocus.sys.mjs` (#74, 2026-12-17). The 2026-12-18 changes (the top and the edge, the 50 and 150 ms delays,
the 250 ms move, the glass panel and the focus button) are built in public SadimBrowser #129: `initGrow`, `flip` and
`addButton` in `tabs/SadimFocus.sys.mjs`, the "Glass" and "Focus mode" parts of `tabs/tabs.css`, `FOCUS_DELAYS` and
`FOCUS_MOTION` in `tabs/SadimTabsModel.sys.mjs`; this repository's `tabs/` does not have them yet. Not built yet: the
swipe down, the sidebar's bottom-row button, a screen-reader announcement of the change and the window's controls on
the line. Hiding the address bar, turning the mode on by default, a per-site rule or a nag needs the owner.
