# Sadim: tab layouts

Date: 2026-12-11. The owner's request, 2026-12-11: "Make sure Sadim has both the normal tab placement and the vertical
one like in that browser that will shut down (Arc)." This page records what Firefox ESR 153.9.0 already has, what the
browsers people compare Sadim with do, what Sadim builds on top, and what is left. The code is in `tabs/`; the
preferences are at the end of `settings/prefs.js`.

## 1. Decision

- Tabs start above the address bar (horizontal), as in Firefox, Chrome, Edge and Safari. A new profile has
  `sidebar.verticalTabs` false. The sidebar default this branch tried on 2026-12-16 was withdrawn on 2026-12-17 to
  match public `main` and `.agents/memory/two-tab-layouts.md`; the sidebar layout, on glass over the picture of the
  day (`docs/design/SYSTEM.md` section 1.4), is one switch away.
- The sidebar layout is Firefox's vertical tabs, laid out like Arc in the sidebar only: pinned tabs as a grid of icons,
  tab groups as folders, spaces at the bottom, and a compact mode that hides the sidebar until the pointer reaches the
  window's edge. The address field stays in the toolbar at the top of the window in both layouts (owner, 2026-12-16:
  "Keep the address bar at the top"), as in Firefox and every Sadim build before; the earlier option that moved it to
  the top of the sidebar (`sadim.tabs.addressInSidebar`) is removed.
- One switch moves between them and keeps every tab, group and pin: Settings, Tabs and browsing, "Browser layout";
  "Turn on vertical tabs" in the tab context menu; the same item in the toolbar context menu (Firefox's).
- `[CONFIRM]` horizontal as the default. It replaces the vertical default of 2026-12-10 (`docs/DESIGN.md`, Frame) and
  of the first-run choice in PR #18.

## 2. What Firefox ESR 153.9.0 ships

Read from Mozilla's source at `FIREFOX_153_9_0esr_RELEASE`.

| Piece | Where | What it does |
| --- | --- | --- |
| Vertical tabs | `browser/app/profile/firefox.js:2214` (`sidebar.verticalTabs`, default false), `:2199` (`sidebar.revamp`) | Moves the tab list into the sidebar launcher (`#vertical-tabs`); Sadim already turns `sidebar.revamp` on |
| Moving toolbar items with the layout | `browser/components/customizableui/CustomizableUI.sys.mjs:5083` (`initializeForTabsOrientation`) | Moves the tab list, new tab and list-all-tabs between `TabsToolbar` and `vertical-tabs`/`nav-bar`, and back |
| Sidebar visibility | `firefox.js:2216` (`sidebar.visibility`: `always-show`, `expand-on-hover`, `hide-sidebar`), `:2221` (`sidebar.expandOnHover`) | Collapsed to icons, expand on hover over the page, or hidden; no mode hides the sidebar and the toolbar together |
| Sidebar motion | `firefox.js:2205-2207`, `browser-sidebar.js:1259-1263` (Web Animations, skipped with `gReduceMotion`, `:1448`) | 200 ms open and close, 400 ms expand on hover (`pref("sidebar.animation.expand-on-hover.duration-ms", 400);`, `firefox.js:2206`) after a 200 ms delay; Sadim sets the 400 to 200 |
| Pinned tabs in the sidebar | `browser/themes/shared/tabbrowser/tabs.css:2434` | Already a grid of icons (`repeat(auto-fit, minmax(--tab-pinned-min-width-expanded, auto))`) |
| Tab groups | `tabbrowser.js` (`addTabGroup`), `tabs.css` (`.tab-group-label`) | Coloured, collapsible labels in both layouts |
| Hiding tabs | `browser/components/tabbrowser/content/tabbrowser.js:6762` (`hideTab(tab, source)`) | Hidden tabs leave the tab list, Ctrl+Tab and Ctrl+1 to 8; the API extensions use for workspaces |
| Containers | `ContextualIdentityService.sys.mjs` | Named, coloured, iconed cookie jars; 4 by default, 9 colours and 13 icons |
| The switch | `browser/components/preferences/config/tabs-browsing.mjs:551-615` (`browserLayout`), `ToolbarContextMenu.sys.mjs:252-259` | A radio group in Settings and "Turn on/off Vertical Tabs" in the toolbar context menu |

What it lacks for an Arc-style sidebar: the address field stays above the page with the tab list beside it, so the
page loses a toolbar's height and a sidebar's width; no spaces; no mode that hides the sidebar and toolbar until the
pointer reaches the edge; groups look the same as in the horizontal strip.

## 3. Other browsers

Sources are the vendors' help pages unless a row says otherwise. Arc does not run on Linux, so Arc was not run for
this page.

| Browser | Layouts | Spaces | Hiding the sidebar | Source |
| --- | --- | --- | --- | --- |
| Arc (The Browser Company, maintenance only) | Sidebar only; the address field at its top; a top toolbar is optional (View, Show Toolbar) | Spaces at the bottom of the sidebar, each with its own pinned tabs and folders; Favorites shared by every space; a space can use its own profile | Cmd+S hides it; the pointer at the left edge brings it back over the page | Arc Help Center, "Organize" (https://resources.arc.net/hc/en-us/sections/19211839689111-Organize: Pinned Tabs, Favorites "Top Tabs Across Every Space", Folders, Auto Archive) and "How Do I Export My Data from Arc?" (a section per space listing Favorites, pinned tabs and folders). Space switching at the bottom and per-space profiles: third-party guides (allthings.how, Mac Power Users), not checked in Arc |
| Zen 1.26b (Firefox fork, MPL-2.0) | Sidebar ("single toolbar") or sidebar plus top toolbar | Workspaces, icons at the bottom of the sidebar, each can have a default container; Essentials shown in every workspace | Compact mode hides the sidebar (and, in other modes, the toolbar); hover the edge or Ctrl+Alt+S to show it | https://docs.zen-browser.app/user-manual/workspaces, https://docs.zen-browser.app/user-manual/compact-mode |
| Chrome 159 | Horizontal by default; vertical tabs since 2026 ("Show Tabs Vertically" in the tab strip's context menu) | Profiles, each in its own window | The vertical tab list collapses to icons | https://blog.google/products-and-platforms/products/chrome/new-chrome-productivity-features/ |
| Edge | Horizontal by default; vertical tabs in a pane that collapses to icons and expands on hover when not pinned | Workspaces (shared tab sets), profiles | Collapsed pane | Third-party guides (windowsforum.com, cloudspress.com); not checked in Edge for this page |
| Vivaldi 8.3 | Tab bar on any side; two-level tab stacks | Workspaces, a menu at the start of the tab bar (top of a vertical one); Ctrl+Shift+number switches | The panel and tab bar can be hidden | https://help.vivaldi.com/desktop/tabs/workspaces/ |
| Firefox 162 | As ESR 153; vertical rows now animate open and close (184 and 150 ms) | None | As ESR 153 | `docs/design/SYSTEM.md` section 5.3 (PR #28, measured) |

What they share: the horizontal strip stays the default everywhere except Arc and Zen; a vertical list that collapses
or hides; a set of tabs that shows in every space (Arc's Favorites, Zen's Essentials).

## 4. What Sadim does

### Horizontal

Firefox's tab strip above the toolbar. A fresh profile gets the toolbar from `browser.uiCustomization.state` in
`settings/prefs.js`: the tab list, new tab and list-all-tabs in `TabsToolbar`; sidebar, back, forward, reload, the
address bar between Firefox's two springs, downloads and extensions in `nav-bar`. The springs keep the address bar
and its list clear of a tab column (#17's checklist row 70). The selected tab is marked by tone, with no shadow.

### Sidebar (Arc-style)

- The toolbar stays at the top of the window, across it, with the address field between Firefox's two springs, as in
  the horizontal layout (owner, 2026-12-16). The sidebar under it holds tabs, pinned tabs and spaces only. Firefox's
  springs keep the opened address field and its list over the page, clear of the tab column.
- New tab is one + button at the end of the tab list, its name in the tooltip, so an open new tab is the only row
  that reads "New tab" (owner's review, 2026-12-16).
- Pinned tabs: Firefox's grid of icons, with no fill until hovered; the selected one on the page's tone.
- Tab groups read as folders: a folder icon (open or closed) in the group's colour, the name in bold, no filled label.
- Spaces at the bottom of the sidebar, below Firefox's tools: one 32 px button per space with its icon in its colour,
  the selected one on the selected tab's tone, and a button for a new space. Right-click a space to edit it (Firefox's
  container dialog: name, colour, icon) or remove it; its tabs then show in main.
- Focus mode (`sadim.focus.enabled`, off; Ctrl+Shift+F; Settings; `tabs/SadimFocus.sys.mjs`; spec in
  `.agents/memory/focus-mode.md`), in both layouts, replaced compact mode (`sadim.tabs.compact`, Ctrl+Alt+C) on
  2026-12-17. The toolbar thins to a 32 px line that keeps back, reload, a tab-count chip, the address, downloads, a
  leave button and the main menu; the tab strip or the sidebar leaves the window. Resting 200 ms on the line, Ctrl+Alt+Z
  or focus moving into the frame (F6, Tab) grows the frame over the page, the tab strip under the line or the sidebar
  from its edge; it hides 300 ms after the pointer and focus leave, unless a menu opened from it is still open. The
  sidebar's edge grows it only with `sadim.focus.revealOnEdge`.
- Right to left: the sidebar is on the right in Arabic, the toolbar above it, everything mirrored by logical
  properties.
- Settings, Tabs and browsing, under "Browser layout": "Focus mode" with its two reveal options nested under it (the
  edge one with vertical tabs only), and "Spaces" with vertical tabs only.

### Keys

| Key | Does | Note |
| --- | --- | --- |
| Ctrl+Alt+C | Compact mode on or off | Zen uses Ctrl+Alt+C on macOS too. `[CONFIRM]`: on Windows Ctrl+Alt is AltGr, and AltGr+C types a letter in some layouts (Polish "ć") |
| Ctrl+Alt+PageDown, Ctrl+Alt+PageUp | Next and previous space | Same AltGr question |

Firefox's own keys stay: Ctrl+Alt+Z toggles the sidebar, Ctrl+Alt+X the Wasl panel, Ctrl+Alt+U open tabs, Ctrl+Alt+R
Reader View on Linux.

## 5. Spaces: the model and why

A space is a Firefox container listed in `sadim.spaces.ids`. The main space is every tab with no container (or a
container that is not a space). A tab belongs to its container's space; a tab with no container keeps the space it
was opened in (session value `sadim-space`), or main if that space is gone. Each window shows one space; the others'
tabs are hidden with `gBrowser.hideTab(tab, "sadim-spaces")`. Main's pinned tabs show in every space, as Arc's
Favorites and Zen's Essentials do. A new tab (Ctrl+T, the new tab button) opens in the window's space's container
(`patches/0151-sadim-tabs-new-tab-space.patch`). Switching is one pass of hide and show, with no motion; a space with
no tabs opens one.

Why containers:

- A space keeps its sign-ins apart, which is what Arc users set up per-space profiles for, without a second profile
  and with one history and one set of add-ons. Zen does the same when a workspace has a default container.
- Containers already have a name, colour and icon, a dialog to edit them, and session restore. A tab in a container
  stays in its space after a restart without Sadim saving anything.
- Firefox profiles open in their own windows, so a space per profile would be a window per space (as in Chrome).
- Zen's workspaces are its own tab attribute plus patches to tab restore; that is more to carry on every rebase. Two
  patch lines (0151) are enough here.

Limits: history, bookmarks and add-ons are shared across spaces (as in Zen); a space removed in Settings, Containers
falls back to main; spaces apply only with vertical tabs, and with horizontal tabs every tab shows.

### API for the Arc importer (PR #26)

`moz-src:///browser/components/sadimtabs/SadimSpaces.sys.mjs`:

```js
SadimSpaces.add({ name, icon, color })   // -> userContextId, a new container and space
SadimSpaces.adopt(userContextId)         // an existing container becomes a space
SadimSpaces.switchTo(window, userContextId)
SadimSpaces.list()                       // [{ userContextId, name, icon, color }], main first
SadimSpaces.remove(userContextId)        // the space's tabs show in main
```

#26 maps an Arc space to a container and tab groups; with this API it can register that container as a space. Arc's
Favorites map to main's pinned tabs.

## 6. Design system check (PR #28, `docs/design/SYSTEM.md` at 1cde866)

| Rule | This change |
| --- | --- |
| Motion: none by default; opening and closing 150 to 250 ms, position or opacity | Compact sidebar: in 200 ms `cubic-bezier(0, 0, 0, 1)` (`--ease-enter`), out 150 ms `cubic-bezier(0.3, 0, 1, 1)` (`--ease-exit`), `translate` only |
| Colour changes 100 ms or instant | Space buttons and folder rows change colour at once (`transition: none` on the buttons; Firefox's group label has no colour transition) |
| Reduced motion is instant | Focus mode's transitions are inside `prefers-reduced-motion: no-preference` |
| Menus and panels open instantly | The space menu is a plain `menupopup` (not `.animatable-menupopup`), which Firefox opens with no motion |
| Vertical tab rows are instant | Switching spaces hides and shows tabs in one pass; Firefox ESR has no row motion in vertical tabs |
| Weights 400 and 700 | Folder names are 700 (Firefox's group label is 600); nothing else sets a weight |
| Type scale | No sizes set; Firefox's and the theme's |
| 4 px grid | 4, 8 and 32 px gaps, padding and sizes; 16 px icons |
| Radius 8 px for buttons and rows | Space buttons and folder rows 8 px (`--border-radius-medium`) |
| Selected by tone, gold only for focus | Selected space on `--tab-background-color-selected`; focus ring is Firefox's `--focus-outline` |
| Surfaces by tone, not lines | No lines in the sidebar layout; focus mode's sidebar over the page keeps Firefox's 1 px separator (`--chrome-content-separator-color`), as Firefox's expand-on-hover sidebar does |
| `--line-strong` #6f7682 / #7d8390 | Not used here; set in `tokens.css` (owner, 2026-12-11) |
| Sidebar expand on hover 200 ms (SYSTEM.md 5.3; Firefox 400 ms, over the 250 ms cap) | `sidebar.animation.expand-on-hover.duration-ms` 200 in `settings/prefs.js`; the pref sets the Web Animations duration in `browser-sidebar.js:1259-1263` |

Gaps left for #28 or the owner:

- SYSTEM.md's vertical tabs mockup draws groups with a chevron; this change uses a folder icon (open or closed), the
  Arc look the owner asked for. Decided 2026-12-11 (owner): the folder icon.
- Sidebar launcher labels and the splitter colour fade are Firefox's (SYSTEM.md 5.4); this change does not touch them.

## 7. Other pull requests

- **#17** (62a9dce) sets `browser.uiCustomization.state` for vertical tabs (nav-bar: sidebar, back, forward, reload,
  spring, spacer, address bar, spring, downloads, extensions). This change replaces it with the horizontal state: the
  same nav-bar row, springs included, and
  the tab list, new tab and list-all-tabs in `TabsToolbar`. Firefox moves them when vertical tabs are turned on and
  back when turned off. `browser.proton.toolbar.version` stays 3. Whichever merges second resolves `settings/prefs.js`
  to this change's block.
- **#17 checklist** (`docs/research/usable-browser-checklist.md`, on #13 and #17 only): rows that assume vertical tabs,
  with replacement text:
  - 29: "40 tabs | Horizontal: the strip scrolls; vertical: the list scrolls; the active tab stays in view in both".
  - 32: "Switch between horizontal and vertical tabs, three ways (Settings, tab context menu, toolbar context menu) |
    One switch; tabs, groups, pins and spaces kept".
  - 33: "Arabic | Horizontal: the strip runs right to left; vertical: the sidebar is on the right with the toolbar over
    it; the Wasl panel follows `[CONFIRM]`".
  - 68: "Toolbar order on starts 1 to 3, both layouts | Horizontal: tab strip above; sidebar, back, forward, reload,
    the address bar between two springs, downloads, extensions below. Vertical from the first start: the same row plus
    new tab and list-all-tabs, the tab list in the sidebar".
  - 70: "Type a word in a 1440 px window, both layouts | The list stays inside the content area, clear of the tab
    column, in English and Arabic; in the sidebar layout the field moves over the page to do so".
- **#18** first run offers the layout (`settings/firstrun.json`, `"selected": "side"`). Follow-up for #18: select
  `"top"` so the first-run default matches this one, and set `sidebar.verticalTabs` from the choice as it does now.
- **#19**: no overlap found; its split view splitter is in `features.css`.
- **#26** (Arc importer): see section 5, API.

## 8. Tests

- `node --test tabs/tests/*.test.mjs`: the rules in `SadimTabsModel.sys.mjs` (which space a tab is in, what a switch
  shows and hides, stepping, the reveal edge, the layout from the prefs). No build needed.
- `tabs/tests/check_browser.py --binary <sadim> --geckodriver <geckodriver>`: drives a built Sadim with WebDriver
  through both layouts, the three switches, spaces, a new tab in a space and compact mode, and prints PASS or FAIL per
  check.
- Run on stock Firefox ESR 153.9.0 with Sadim's preferences and `tabs/` loaded as a resource (no build), on
  2026-12-11: every check passes except "a new tab opens in the space", which needs patch 0151 and so a build. Row 68
  on that setup: horizontal and vertical-from-first-start each kept their order, springs included, on three starts;
  switching at run time moved the items and put them back. Row 70 (type "nebula", 1440 by 900), list against content
  area: horizontal 269 to 1243 in 0 to 1440, Arabic 192 to 1166; vertical with the address field above the page 269 to
  1171 in 250 to 1440; sidebar layout 263 to 1249 in 250 to 1440, Arabic 186 to 1172 in 0 to 1190, compact 263 to 1249
  with the tab column at 0 to 247.

## 9. Not done

- Arc's Today tabs that archive after 12 hours: PR #22's Later covers tabs not opened for 7 days `[CONFIRM]` whether
  to add Arc's rule.
- Per-space pinned tabs (Arc's pinned section per space): pinned tabs in a space's container stay in that space;
  pinned tabs with no container show everywhere. A per-space pinned area without containers needs more work.
- Dragging a tab onto a space button to move it; switching spaces by swiping.
- Little Arc, Boosts, Easels and Peek: not tab layouts.
- Windows and the AltGr question for the keys (section 4).
