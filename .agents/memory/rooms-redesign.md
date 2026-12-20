---
name: rooms-redesign
description: Sadim's frame is direction B, Rooms, in direction A's ink (Karim, 2026-12-19): the window is one solid ink room with no glass by default (a glass option is its own pull request), the page, the side panel and the tabs sidebar are cards in it, tabs are islands after the space's chip, the address field shows the host at rest, the main menu opens on four tiles, the new tab is a card in the room, and side panels resize, remember their width, stay closed and move on springs; built in public SaqrCorp/SadimBrowser #137, not ported here yet.
---

# Rooms: the window is a room and the page a card

**Rule.** Karim picked direction B, Rooms, with direction A's ink as the room's colour on 2026-12-19, from the two
directions in the public repository's `docs/design/redesign-2026-12/` (SaqrCorp/SadimBrowser #134). He sent fixes the
same day: the new tab is a card in the room, cleanly apart from the frame and the panels; every side panel resizes,
remembers its width, closes and stays closed; and the panels move on springs, because closing the chat panel was
"horrible and not as organic". Public SaqrCorp/SadimBrowser #137 builds it; the public README's "Decision,
2026-12-19" holds every choice and measurement, and the public `docs/DESIGN.md` the rules that follow.

- **The room.** One solid ink, `#2b2242` in light and `#221935` in dark (`--sadim-room`). Islands are one step
  lighter (`#3b3057`, `#33284a`) and hover one more (`#4b3e6c`, `#43375e`). Text is `#f1edf8` / `#ece6f6`, muted
  text `#b7adcc` / `#a99dc0`; the selected tab is white in light and lilac `#cbbde6` in dark, and the focus line is
  lilac. Text keeps 4.5:1 and the focus line 3:1 on every room surface, theme and space tint (public
  `tabs/tests/rooms.test.mjs`). A space tints the room with 20% of its Firefox colour (18% in dark); `gray` has none.
- **No glass by default,** focus mode included, #137's choice where B's mockup drew the new tab's tabs and field as
  glass: a solid room keeps its text readable over any page and needs no copy of the picture behind the frame. This
  reverses the glass of 2026-12-16 (`two-tab-layouts.md`, `new-tab-hero.md`) and SaqrCorp/SadimBrowser #129's glass in
  focus mode (`focus-mode.md`); #129's curved edges stay. Karim asked the same day for a glass option in Sadim
  (`company/design/2026-12-19-motion-and-material.md`): a switch the person turns on, glass on the floating layer only,
  with a solid twin (its rules 7 and 8). The solid room is that option's default and fallback; the switch is its own
  public pull request.
- **Cards.** The page, the side panel and the tabs sidebar are cards with 14 px corners, 10 px apart, and each
  splitter is the gap between two cards.
- **Tabs and the toolbar.** A chip names the window's space at the start of the row of tabs or the top of the sidebar,
  so spaces work in both layouts. Tabs are islands, 34 px tall and at most 196 px wide. The navigation and tool groups
  are islands either side of the address field, at most 600 px wide, which shows the page's host alone at rest,
  centred, without `www.`. Above the address bar, Firefox's launcher moves to the window's end beside the side panel.
- **The main menu** opens on four tiles: New Tab, New Window, Private Window («نافذة خاصة») and Tor Window («نافذة
  تور»), three in a build without tor. Those two window names are the only existing strings #137 shortens; the others
  it adds or rewrites are for the room's own parts (the space chip and its setting, the panels' edges, the sheet's
  name).
- **Side panels.** Wasl's panel and Firefox's own are a card at the window's end, 360 px wide until dragged. Firefox
  already keeps a closed panel closed and a dragged width; #137 adds the keyboard (arrows 16 px, Shift 64 px, Home and
  End) and the motion: translate and clip-path only on two critically damped springs, smooth in (0.5 s perceptual,
  735 ms) and micro out (0.25 s, 368 ms), turned round from where they are drawn, a fade under reduced motion, no
  overshoot (public `tabs/SadimPanels.sys.mjs`, `patches/0195`). Settings' list of sections is not a side panel.
- **The new tab** is the picture in the page card with one opaque sheet at its bottom: the mark and name, the picture's
  credit and "Customize new tab" on its first line, then Today, Where you left off, SShield, prayer times in MENA once
  on, and Headlines. No search box and no mark in the middle: the address field, focused on a new tab, is the search.
  The sheet's mark is the gradient mark, as every mark in the public app since 2026-12-12 (public `tests/identity/`).

**Left for later.** Settings opening on an overview, every section a tile with its state, first run as a "Set up
Sadim" card beside a working new tab, and the glass option, each its own public pull request; the Arabic menu words
«العلامات» and «الامتدادات», for a words pull request (Karim asked #137 to leave every string the new layout does not
need); and site icons drawn for a light page, such as GitHub's, which stand dark on the islands in light, a design
call of its own.

**Why.** On 2026-12-16 Karim allowed glass on the sidebar layout's frame and the new tab (`docs/design/SYSTEM.md`
section 1.4). On 2026-12-19 he chose B in A's ink from the two directions and sent the fixes above; his motion and
material direction of the same day makes the panel fixes rules R1 to R3 for every product. #137 made the remaining
choices, each with its reason in the public README's Decision section.

**How to apply.** Until #137 is ported, this repository's `tabs/`, `theme/` and `homepage/` keep the glass, the
search box and the bottom row of cards (AGENTS.md section 7). Port #137 once it merges, whole and after #128 and
#129, as AGENTS.md section 7 lists. A change to the frame is checked in both layouts, in English and Arabic, in light
and dark.
