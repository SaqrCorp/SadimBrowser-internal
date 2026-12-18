# Sadim and Nour: design system

Status: a proposal for the owner, 2026-12-11. Nothing here is built into Sadim or Nour yet. The mockups in
`docs/design/mockups/` are HTML and CSS drawn on these tokens and rendered with Playwright; the motion recordings come
from the same pages. The owner reviews the recordings before any motion ships.

This page sits under `docs/DESIGN.md` (principles) and Wasl's `docs/UI_PRINCIPLES.md` and `docs/VOICE.md`. Where it
changes an older line in `docs/DESIGN.md` (pills, the gold tab indicator, motion steps), this page is the newer rule
and `docs/DESIGN.md` points here. Colours stay Wasl's (`theme/toolkit/themes/shared/sadim/tokens.css`).

Where things come from:

- The reference board: `docs/design/inspiration/` (shipped products, search engines and their motion; see its
  `README.md`). The designer sites could not be used; the reasons are in that README.
- Firefox ESR 153.9.0's own tokens and motion, read from Mozilla's source at `FIREFOX_153_9_0esr_RELEASE`.
- Apple's Human Interface Guidelines, Material 3 and Fluent 2 for motion values, each cited in the Motion section.
- Before and after: `docs/design/BEFORE_AFTER.md`. Nour: `docs/design/NOUR.md`.

## 1. Colour

The values are Wasl's, already in `tokens.css`. Contrast is WCAG 2 relative luminance, measured for this page with the
hex values below; "field" is the address bar and inputs at rest (`--active` over the frame: `#d9d9d8` light,
`#232426` dark).

Light:

| Token | Value | Page `#ffffff` | Frame `#ececea` | Sidebar `#f7f7f5` | Muted `#f2f2ef` | Field `#d9d9d8` |
| --- | --- | --- | --- | --- | --- | --- |
| text | `#14171d` | 17.95 | 15.17 | 16.73 | 16.00 | 12.71 |
| text-muted | `#535b68` | 6.85 | 5.79 | 6.39 | 6.11 | 4.85 |
| gold-text | `#8a6420` | 5.35 | 4.52 | 4.99 | 4.77 | **3.79** |
| danger | `#b42318` | 6.57 | 5.56 | 6.13 | 5.86 | 4.65 |
| success | `#0f7b47` | 5.32 | 4.50 | 4.96 | 4.75 | **3.77** |
| line-strong, before 2026-12-11 | `#8b919c` | 3.17 | **2.68** | **2.95** | **2.82** | **2.24** |
| line-strong, now | `#6f7682` | 4.58 | 3.87 | 4.27 | 4.08 | 3.24 |

Dark:

| Token | Value | Page `#18191c` | Frame `#0b0c0e` | Sidebar `#111214` | Raised `#222328` | Muted `#2a2b30` | Field `#232426` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| text | `#ececee` | 14.90 | 16.59 | 15.89 | 13.29 | 11.97 | 13.17 |
| text-muted | `#a8adb6` | 7.80 | 8.68 | 8.32 | 6.96 | 6.27 | 6.89 |
| gold-text | `#daa842` | 8.09 | 9.00 | 8.62 | 7.21 | 6.50 | 7.15 |
| line-strong, before 2026-12-11 | `#6b7280` | 3.64 | 4.05 | 3.88 | 3.24 | **2.92** | 3.21 |
| line-strong, now | `#7d8390` | 4.62 | 5.14 | 4.93 | 4.12 | 3.71 | 4.08 |

Primary buttons: white on ink 17.95 (light), ink on `#ececee` 15.21 (dark). Ink on gold 8.26.

Rules:

- Text needs 4.5:1, control edges and focus rings 3:1. Bold figures above fail.
- Gold text (`--gold-text`) is for links and the focus ring on the page, frame and sidebar. Never gold text on a
  field (3.79). Success text never on a field either (3.77).
- `--line-strong` is `#6f7682` light and `#7d8390` dark, so field and checkbox edges reach 3:1 on every surface
  (owner, 2026-12-11). The old values failed on the frame, sidebar and muted surfaces. Set in `tokens.css`
  (`--sadim-line-strong`) and the Wasl panel's `panel.css`.
- Gold marks two things: keyboard focus and the one primary action on a screen (Wasl's send button). The selected tab
  is marked by tone (it takes the page surface), not a gold stripe. This replaces "the active tab indicator" in
  `docs/DESIGN.md`, Frame.
- Surfaces by tone, not lines: frame, then sidebar, then page. With horizontal tabs, the toolbar takes the page
  surface so the selected tab joins it (Chrome and Firefox both do this; `inspiration/products/`).
- Site icons are the sites' own. Dark icons (The New York Times' black "T") disappear on the dark frame; a favicon
  well (`--favicon-well`) behind dark icons is proposed `[CONFIRM]`. Chrome and Firefox show the icon as is.

### 1.4 Glass (owner, 2026-12-16)

Exception to "surfaces by tone" and to "no shadow, no gradient, no blur", decided by the owner on 2026-12-16: the
sidebar layout and the new tab may use glass, a translucent surface with a backdrop blur over the picture of the day
and a thin light line, with no shadow. It must be Sadim's own, not a copy of another browser. Nowhere else: menus,
panels, Settings, the horizontal layout and Firefox's pages stay flat.

| Where | Surface | Line | Blur | Text |
| --- | --- | --- | --- | --- |
| The frame round the page in the sidebar layout (`tabs/tabs.css`, Glass) | `--sadim-glass`: the frame tone at 65% light (`rgb(246 246 250 / 0.65)`), so the picture shows through, 74% dark (`rgb(17 17 27 / 0.74)`), over the new tab's picture | `--sadim-glass-line`, white at 60% light, 14% dark, round the page panel | 32 px, once, on the picture layer (`#sadim-frame-picture`); the toolbar and sidebar above it need none | `--sadim-text`; muted `--sadim-glass-text-muted` `#33373f` / `#c3c7ce` |
| Focus mode's floating sidebar over the page (SaqrCorp/SadimBrowser #129's answer to the owner's question of 2026-12-18, "on compact/focus mode why u removed the curved edges glassy?") | an opaque fill under its own copy of the frame's glass picture, laid where the window's picture lies so the two meet without a seam; on the page card's own edges with its radius (`--sadim-panel-radius`) | `--sadim-glass-line` | 32 px on the copy, as on the frame; no `backdrop-filter`, because Gecko 153 does not blur a page drawn by a content process (Mozilla bug 1799334), and a see-through panel let the page's text show through (real build, 2026-12-17) | as above |
| The customise panel and the buttons on the picture (`homepage/lib/home.css`) | the card tint `rgb(10 11 14 / 0.7)` | `rgb(255 255 255 / 0.22)` | 24 px backdrop blur | white; secondary white at 86% |
| The new tab's bottom cards (owner, 2026-12-17; `homepage/lib/home.css` `--sadim-home-card`, `SadimHomeRules.mjs` `HOME_CARD`) | light `rgb(250 250 252 / 0.78)`; dark a light grey `rgb(106 108 116 / 0.85)` over the picture halved (`brightness(0.5)`), so the card reads mid grey on any picture | none | 24 px, `saturate(0)`, so the picture gives no colour cast | light `#1c1e24`, secondary `#3d424b`; dark white, secondary `#f6f7fa`; secondary 14 px (15 px Arabic), hierarchy by size and weight |
| The new tab's centre search box (owner, 2026-12-17; `--sadim-home-search`, `SadimHomeRules.mjs` `SEARCH`) | neutral: light white at 92%, dark `rgb(34 35 41 / 0.86)` over the picture at 80% | none at rest; content.css's steel focus line only while focused | 24 px, `saturate(0)`: no colour from the picture | light `#3d424b`; dark white at 90% |

Measured contrast (WCAG 2), worst picture of black or white under the glass:

| Text | On | Over black | Over white |
| --- | --- | --- | --- |
| `#14151b` | frame glass, light | 6.97 | 17.35 |
| `#33373f` | frame glass, light | 4.57 | 11.37 |
| `#ececee` | frame glass, dark | 16.45 | 6.89 |
| `#c3c7ce` | frame glass, dark | 11.44 | 4.80 |
| white | new tab glass | 19.1 | 7.5 |
| white at 86% | new tab glass | 13.9 | 6.1 |
| focus line `#a9b8c6` | new tab glass | 9.90 | 3.72 |
| white | bottom card, dark | 6.7 | 5.0 |
| `#f6f7fa` | bottom card, dark | 6.25 | 4.7 |
| `#1c1e24` | bottom card, light | 9.5 | 16.1 |
| `#3d424b` | bottom card, light | 5.7 | 9.8 |
| white at 90% | centre search box, dark | 13.6 | 9.5 |
| `#3d424b` | centre search box, light | 8.4 | 10.1 |
| focus line `#3a5a7a` | centre search box, light | 6.0 | 7.2 |
| focus line `#899caf` | centre search box, dark | 5.9 | 4.0 |

Over the real picture, `mockups/tools/check-contrast.mjs` reads every background pixel under every text run of the
cards and the search box with the glyphs hidden and keeps the worst: on 2026-12-17 the lowest run was 5.62:1 (Arabic
dark, sidebar layout) and every run in English and Arabic, light and dark, passed AA. The shipped code is checked the same way by `homepage/tests/preview/render.mjs`, which runs `homepage/lib/` on a
stand-in of the new tab in Chromium (not a browser build): on 2026-12-17 the lowest run was 4.88:1 (Arabic dark, the
Headlines switch) and every run passed AA.

Rules: no shadow under or round glass; no gradient on it; the picture is never mirrored. A user theme, forced colours,
`prefers-contrast` and `prefers-reduced-transparency` get the flat frame and an opaque card. A private window shows no
picture behind the frame. `tabs/tests/glass.test.mjs` and `homepage/tests/` check every value above.

## 2. Type

One family, IBM Plex Sans Arabic, which `tokens.css` already ships (Regular and Bold). Weights 400 and 700 only.
Arabic sets one step larger with more line height, because Arabic letters sit smaller on the same size and need room
for marks above and below.

| Step | Latin size/line | Arabic size/line | Use |
| --- | --- | --- | --- |
| caption | 12/16 | 13/20 | Shortcut keys, licence lines, counts |
| ui | 13/18 | 14/22 | Tabs, menus, buttons, the address bar |
| body | 15/24 | 16/28 | Settings descriptions, Nour snippets |
| read | 16/27 | 17/31 | Wasl answers, reader-like text |
| title | 17/24 | 18/28 | Nour result titles, dialog titles |
| heading | 22/30 | 22/34 | Page headings |
| display | 28/36 | 28/42 | New tab, first run |

Arabic's smallest step is 13 px (`docs/DESIGN.md`, Checklist). No italics, no letter spacing, no uppercase.

## 3. Space, shape, density

- Space: Firefox's steps, 2, 4, 8, 12, 16, 24, 32, 48, 64 px (`--s-1` to `--s-9`).
- Radius: 4 px small controls (checkboxes, key caps, tags), 8 px buttons, fields, rows, tabs and menus, 12 px the
  largest (dialogs, cards). **No pills**: no fully rounded buttons, chips or search boxes. This replaces
  "pills for buttons and chips" and "24 px dialogs" in `docs/DESIGN.md`, Frame, and the "raised pill" search box on
  the new tab. Firefox's own button radius is 8 px, which this matches. Toggle switches keep their round track: it
  is the control's shape, not decoration.
- Density, regular and compact: rows 32 and 28 px, toolbar 40 and 34 px, tab height 32 and 28 px. Sidebar 248 px,
  collapsed rail 48 px. Firefox's own tab heights are 36 (regular), 29 (compact) and 32 px (vertical rows).
- Horizontal tabs shrink to 112 px, then the strip scrolls (`browser.tabs.tabMinWidth`, Firefox's default is 76 px):
  at 76 px a title shows two or three letters, which is no help in Arabic.
- Elevation: one shadow step, for menus, panels and toasts only. No hover shadows. Glass (section 1.4, owner
  2026-12-16) has no shadow at all; its edge is a thin light line.
- The sidebar layout (one switch away; tabs above the address bar are the default): the page is a panel 6 px in from the window on every side, 8 px
  radius, with the glass line; the sidebar 248 px; pinned tabs a grid of four 40 px tiles; spaces at the bottom.

## 4. Icons

Saqr Icons only (`.agents/memory/saqr-icons.md`), 16 px in the frame, 20 px in empty states, 24 px nowhere in the
frame. The mockups use 75 of them at the commit `scripts/sync-icons.mjs` pins (`mockups/assets/icons/`, with their
licences). Icons that point a direction mirror in Arabic (back, forward, chevrons, send, the panel icons); others do
not. Site icons are the real ones (`mockups/assets/sites/`); Nour uses a letter tile because it fetches no favicons.

## 5. Motion

### 5.1 Rules (owner, 2026-12-11)

- The default is no animation. Something moves only to show where it came from or where it went.
- Allowed:
  - Opening and closing: opacity and position, 150 to 250 ms, ease-out in, ease-in out.
  - Colour changes on hover, focus and press: 100 ms or instant.
  - A determinate progress bar, where the progress is real.
- Banned: page-load entrances, staggered lists, fades on content being read, shimmer and skeleton sweeps (a still
  placeholder is fine), glows, pulses, bounces, overshooting springs, parallax, gradient motion, animated icons,
  hover lifts or shadows, scale on hover, count-ups, typing effects, confetti.
- Check every motion against Chrome, Safari and macOS. If they do not animate that element, Sadim does not either,
  unless the table names a reason.
- Reduced motion is instant. Sadim reads it from `ui.prefersReducedMotion` (unset follows the system: GTK's
  `gtk-enable-animations`, Windows' "Animation effects", macOS "Reduce motion") and the CSS media query
  `prefers-reduced-motion`, which Firefox computes from the same setting.

"Measured" below means recorded for this page on 2026-12-11: Chrome 159, Edge 159, Brave 1.101, Opera 142,
Vivaldi 8.3, Firefox 162, Firefox ESR 153.9 and Zen 1.26b on Linux, light, software rendering with no GPU or
compositor, median of three runs (`inspiration/motion/`). Without a compositor some menu fades may not show, so an
instant menu is a measured fact only for this setup. Safari and macOS cannot run in the Linux sandbox; their rows cite
Apple's documents or say not checked.

### 5.2 Tokens

| Token | Value | Source |
| --- | --- | --- |
| `--dur-colour` | 100ms | Material 3 `short2`, Fluent `durationFaster` |
| `--dur-open` | 200ms | Material 3 `short4`, Fluent `durationNormal` |
| `--dur-close` | 150ms | Material 3 `short3`, Fluent `durationFast` |
| `--dur-move` | 200ms | Firefox's `sidebar.animation.duration-ms` |
| `--ease-enter` | `cubic-bezier(0, 0, 0, 1)` | Material 3 `standard.decelerate`, the same curve as Fluent `curveDecelerateMid` |
| `--ease-exit` | `cubic-bezier(0.3, 0, 1, 1)` | Material 3 `standard.accelerate` |
| `--ease-move` | `cubic-bezier(0.2, 0, 0, 1)` | Material 3 `standard` (Wasl's `--ease-standard` has the same value) |
| `--dur-menu` | 150ms on open, 0 ms on close (`--sadim-dur-menu` in `tokens.css`) | Menus and toolbar panels; owner, 2026-12-17: "Yes, animate menus"; Material 3 `short3` |

Focus mode's moves (section 5.3) come in on CSS's `ease-out`, `cubic-bezier(0, 0, 0.58, 1)`, not `--ease-enter`:
SaqrCorp/SadimBrowser #129's answer to the owner's ask of 2026-12-18, "the animations are not that smooth".
`--ease-enter` starts infinitely fast and covers about 40% of a 200 ms move in its first 17 ms frame, which on a move
of 250 px reads as a jump; `ease-out` starts at 1.72 times its average speed, 11% of a 250 ms move in the first frame.
Menus and the other short moves keep `--ease-enter` (public SadimBrowser
`docs/research/2026-12-18-focus-mode-motion.md` section 4.2).

With reduced motion every duration is 0 ms. Values: Material 3 from Google's token file
(`material-components/material-web`, `tokens/versions/latest/sass/_md-sys-motion.scss` at `4370a22`), Fluent 2 from
`@fluentui/tokens` (`packages/tokens/src/global/durations.ts` and `curves.ts` at `69c362b`). Apple gives no values; its
motion page says to add motion "purposefully", to "avoid adding motion to UI interactions that occur frequently" and
to "let people cancel motion" (https://developer.apple.com/design/human-interface-guidelines/motion, read
2026-12-11).

`theme/toolkit/themes/shared/sadim/tokens.css` defines `--sadim-dur-menu` (150 ms, 0 ms under reduced motion), the
first of these tokens in the theme; the others join it when their motion lands in code.

Wasl's motion is not inherited. From Wasl's `tokens.css` and `motion.css` (Wasl `45d93e3`), only the 100, 150 and
200 ms durations and the three curves fit these rules. Banned here: the spring (`--ease-spring` overshoots to 1.06),
the 45 ms stagger, the rise, press and pop scales, the hover nudge and lifts, cheer and ring, the shimmer, caret,
pulse, spinner and progress sweep, the word-by-word typing, the 1.6 s "found" fade and the mark's rhythm. If Wasl's
web app runs in Sadim's sidebar, its own motion follows Wasl's code, so these need fixing in Wasl too.

### 5.3 Every animation in Sadim

This is the whole list. Anything not here does not move.

| Element | Trigger | Duration | Easing | Why | Reference |
| --- | --- | --- | --- | --- | --- |
| Sidebar (tabs, history, Wasl) open, close, rail to expanded | Sidebar button, shortcut | 200 ms width | Firefox's ease-in-out (mockup: `--ease-move`) | Opens from the window edge it lives on | Firefox `sidebar.animation.duration-ms` 200; measured in ESR 153.9: 234 ms each way, ease-in-out. Chrome's vertical tabs expand in 300 ms and collapse in 250 ms, Edge's in 100 ms (`inspiration/motion/`) |
| Sidebar expand on hover | Pointer rests on the rail | 200 ms (Firefox: 400 ms) | Firefox's | Same; 400 ms is over the cap | Set `sidebar.animation.expand-on-hover.duration-ms` to 200 |
| Wasl panel open and close | Wasl button, shortcut | 200 ms in, 150 ms out, position only | `--ease-enter`, `--ease-exit` | Slides in from the inline end, over the page; the page narrows once at the end | Measured: Chrome's side panel slides in over 233 ms and out over 317 ms, Edge's Copilot pane 217 and 300 ms; Brave's and Opera's panels open at once. A width animation lays the page out 26 times, the slide 8 (section 5.7) |
| Tab open and close, horizontal tabs only | New tab, close | Firefox's own: 100 ms width | ease-out | The tab arrives and leaves | Chrome 200 ms tab bounds, none with reduced motion (Chromium `tab_container.cc:1182-1183`). Firefox already skips it in vertical tabs, when the strip overflows and with reduced motion. 100 ms is under the 150 ms floor; kept to avoid a patch `[CONFIRM]` |
| Tab drag reorder | Dragging a tab | Firefox's 200 ms | Firefox's | Shows where the tab will land | Chrome, the same 200 ms |
| Toggle knob | Click a switch | 100 ms | `--ease-move` | The knob moves to its new side | Firefox `moz-toggle` 100 ms, Chrome `cr-toggle` 80 ms |
| Hover, focus, press | Pointer, keyboard | Instant or 100 ms, colour only | linear | Not movement | Owner. Chrome and Edge fade a toolbar button's hover fill over 217 ms and Chrome adds a press ripple; Sadim does not. Focus rings appear at once in both |
| Download and Tor progress | Real progress | Follows progress | ease-out | Real progress | Owner |
| Tab loading indicator | A page is loading | Firefox's 1.05 s loop; a still icon with reduced motion | steps | **Named exception**: a still icon cannot tell loading from stuck | Chrome and Edge show a spinner (measured; Chromium `tab_icon.cc:340-353`); Zen sweeps a bar along the top of the page |
| Notification bar | A page or Sadim shows a bar | 200 ms (Firefox: 300 ms) | ease-out in, ease-in out | Comes from the toolbar edge | Over the cap in Firefox |
| Bookmarks toolbar | Show or hide | Firefox's 170 ms | ease-out | Opens below the address bar | |
| Fullscreen warning | Enter fullscreen or pointer lock | 200 ms in, 150 ms out, opacity only (Firefox: 300 ms slide, ease-in) | `--ease-enter`, `--ease-exit` | Appears and leaves | Chrome fades it (Chromium `exclusive_access_bubble_views.cc`) |
| Toolbars in fullscreen | Pointer at the top edge | 200 ms (Firefox: 0.8 s) | ease-out | Comes from the top edge | macOS fullscreen |
| Link status panel | Hover a link | Firefox's 120 ms in, 200 ms out | ease-out | Appears with the pointer | Chrome 120 and 200 ms (Chromium `status_bubble_views.cc:83-84`) |
| Notice ("Moved to Later", "Link copied") | An action that has an undo | 200 ms in, 150 ms out, opacity and 4 px | `--ease-enter`, `--ease-exit` | Appears where the undo is, away from the pointer | Fluent 2, Enter and exit `[CONFIRM]`: not checked against a product |
| Focus mode on (added 2026-12-17; changed 2026-12-18, SadimBrowser #129) | Ctrl+Shift+F, the focus button, a menu, F2, Settings | The window is laid out once in its new state; the page, the line and the sidebar then move from where they were drawn to their new places in 250 ms by `transform`; with tabs on top the tab strip leaves upward with the line, fading. Buttons leaving the line fade out in 150 ms where they stand; the host fades in over 150 ms | CSS `ease-out` (section 5.2); the fades out on `--ease-exit` | Everything goes from where it was to where it lands, so the eye can follow it; the address stays at the top (owner, 2026-12-17). Beta b3 moved the page in one frame; the owner wrote on 2026-12-18 "the animations are not that smooth", and this 250 ms move is SaqrCorp/SadimBrowser #129's answer | Firefox's own technique for its sidebar (`_animateSidebarContainer`, `browser-sidebar.js` L1209-1426 at ESR 153.9.0). The page is laid out once (section 5.7): a page that gets wider takes its new size at the start, one that gets narrower keeps its old size past its end edge (the right one, the left in Arabic) until the end, so the side its lines start from stays put. Public SadimBrowser `docs/research/2026-12-18-focus-mode-motion.md` section 4.2 |
| Focus mode off (added 2026-12-17; changed 2026-12-18) | The same paths and the leave button | The same 250 ms move back; the toolbar's buttons and the field fade in where they stand over 200 ms as the line widens | CSS `ease-out` | The frame comes back from the edges it left by | Same. `tabs/tests/check_browser.py` checks that the move starts where the page was drawn |
| Focus mode at the top and the edge (added 2026-12-17 as "Focus line grows"; changed 2026-12-18) | The pointer at the top of the window, on the line away from its buttons, for 50 ms; the pointer within 8 px of the window's edge on the sidebar's side, over the page too, for 50 ms (`sadim.focus.revealOnEdge`, on, in any layout with a sidebar); Ctrl+Alt+Z, the whole frame; a swipe down from the top (not built) | The line's other buttons and the field fade in where they stand over 200 ms as the host fades out; with tabs on top the tab strip hangs under the line, opacity and 4 px, 200 ms; the sidebar comes in from the window's edge over 250 ms, position only. All go in 150 ms, 150 ms after the pointer moves off them | CSS `ease-out` in, `--ease-exit` out | The line fills in where it sits; the sidebar comes over the page as a glass panel on the page card's edges, their corners meeting; the page under them does not move | The delays are timing, not motion, and stay under reduced motion. Measured 2026-12-18: Zen 1.27b's sidebar starts 0 to 20 ms after the pointer arrives, comes in over 255 ms and goes in 153 ms; Brave 1.101.67 starts expanding about 33 ms after the pointer enters and takes about 133 ms. Zen #14163 and #520 were the reason for a 4 px strip with a dwell (2026-12-17); the owner asked on 2026-12-18 "make easy gestures like in zen on compact mode", and SaqrCorp/SadimBrowser #129's answer is 8 px with a 50 ms dwell, where a pointer thrown at the side comes to rest. Mockup `?screen=focus-grow` |
| Focus line unfolds (added 2026-12-17, second round) | A click on the host, Ctrl+L, Alt+D, F6, or typing on the new tab | The field opens from where the host sits to the line's width in 150 ms, a clip only, the address selected; folds back at once on Escape, leaving it or going to a page | `--ease-enter` | The field comes out of the host it stood for | Instant. The field is laid out once at its full width; only its clip moves (section 5.7). `tabs/SadimFocus.sys.mjs` `initLine` |
| Back and reload come in (added 2026-12-17, second round) | The pointer within 120 px of the line's start, or keyboard focus on them | 150 ms, opacity and 6 px from the line's start; their room opens at once | `--ease-enter`, `--ease-exit` | They come from the start of the line, where they sit outside focus mode | Opacity and position only. `tabs/tabs.css`, Focus mode |
| Load line (added 2026-12-17, second round) | A page loading in the selected tab | A 1 px accent line along the line's bottom edge, drawn from its start as the load comes in, 200 ms per step; gone at the end | `--ease-enter` | Shows how far the load has come, in place of the stop and reload sprite | Each step is instant; the line still shows the progress |
| Title after a load (added 2026-12-17, second round) | A page finishing its load | The page's title shows in the host's place for 2 s, then cross-fades back to the host over 200 ms | linear | Tells the reader which page arrived, then gets out of the way | Instant swap; the 2 s is timing and stays |
| Tab shelf in focus mode (added 2026-12-17) | The tab-count chip on the reading line, or Enter or Space on it | The menu row: 150 ms in, opacity and 4 px from the chip; closes at once | `--ease-enter` | A menu under its anchor. Typing in the line's address drops results below it the same way and grows nothing | The menu row's values. Mockups `?screen=focus-tabs`, `?screen=focus-typing` |
| Focus mode first-use hint (added 2026-12-17) | Focus mode turned on the first time in a profile | 200 ms in, 150 ms out, opacity and 4 px | `--ease-enter`, `--ease-exit` | Appears under the reading line at the inline start and waits for the user | The Notice row; no timer |
| Customise panel on the new tab (added 2026-12-17) | The customise button | 200 ms in, 150 ms out, position and opacity | `--ease-enter`, `--ease-exit` | Opens from the inline end, over the page; the cards do not move | Mockup `mockups/everywhere.html?screen=customise` |
| Quick window (added 2026-12-17) | A link's "Open link in a quick window", the app menu | 200 ms in, 150 ms out, opacity and 4 px | `--ease-enter`, `--ease-exit` | Opens over the page, closes back into it; no scale | `docs/research/2026-12-17-killer-features.md` row 3 (Peek); users praise Peek's motion because it shows where the page went |
| Split view open (added 2026-12-17) | "Open link beside this tab", drag a tab to the page's inline edge | 200 ms, position only, the new panel from the inline end | `--ease-enter` | The new page arrives from the side it will sit on; the first page narrows once, at the end | Same rule as the Wasl panel |
| Menus and toolbar panels: app menu and its subviews, downloads, site information, extensions, the bookmarks menu (owner, 2026-12-17: "Yes, animate menus") | Open | 150 ms (`--dur-menu`), opacity and 4 px from the anchor; closing is instant | `--ease-enter` | A menu comes from the button that opened it; it is read the moment it is there, so it never lingers on close | `tokens.css` keeps Firefox's popup state machine (`animate="open"`, `animate="cancel"`, `popup.css:116-190`) and changes its 180 ms and 70 px to 150 ms and 4 px, with no close fade. Context menus (page, tab, toolbar) follow it only where they carry Firefox's `animatable-menupopup` class; which ones do is to check in a build, and the rest get the class from `SadimFeatures.init`. Instant under reduced motion. Not yet checked in a build: Firefox's popup manager should hide a popup at once when its close has no transition |

No motion, by decision:

| Element | Why | Reference |
| --- | --- | --- |
| Switching tabs | The page changes in place; nothing comes or goes | Chrome and Edge swap in one frame (measured); Firefox the same |
| Menu close | A closed menu is gone; nothing to watch leave. Opening animates (owner, 2026-12-17, row above) | Chrome's and Edge's menus close in one or two frames (measured with software rendering) |
| A row opening or closing in vertical tabs, including a tab moved to Later | Firefox ESR skips its tab motion in vertical tabs (`tabbrowser.js`); moving to Later is a close, so it is the same | Measured: ESR 153.9 opens and closes the row in one frame. Firefox 162 now animates it (184 ms open, 150 ms close, ease-out) `[CONFIRM]` whether Sadim follows at the next rebase |
| The address bar results list and the F2 actions list | Typed results change with every key; Firefox opens the list with no animation | Chrome opens its list on the first key and replaces it per key. Vivaldi fades its Quick Commands in over 183 ms; Sadim does not |
| First run step changes | Content to read | PR #18 turns Firefox's staggered transitions off |
| Nour results | Results replace the page at once, with no fade and no layout shift; a still placeholder only past 300 ms | Section 5.6 |
| New tab cards (2026-12-17) | Cards are there when the page paints; a card turned on in the customise panel appears at once | Page-load entrances and staggered lists are banned (section 5.1) |

### 5.4 Firefox motion Sadim removes

From Firefox ESR 153.9.0. Paths are in Mozilla's source.

| Motion | Where | What Sadim does |
| --- | --- | --- |
| Tab sharing pulse: favicon and red device icon cross-fade, 3 s, forever | `browser/themes/shared/tabbrowser/tabs.css:473-488, 537-577` | Still icon (5.5) |
| Unloaded tab: 1 s grey fade of the icon | `tabs.css:513-530` | Removed by PR #22 (`performance.css:19-21`) |
| Tab loading burst: scale 1 to 40 and fade, 375 ms | `tabs.css:294-350` | Remove |
| Tab hover preview: 200 ms fade | `tab-hover-preview.css:209-216` | Instant |
| Tab group label drop highlight, 150 ms; pinned drop indicator growth, 250 ms | `tabs.css:2022-2028, 1090-1145` | Instant |
| Tab strip overflow fades, 150 ms; scroll button flash, 1 s | `tabs.css:2297-2313` | Instant |
| Stop and reload sprite, 250 and 583 ms | `toolbarbuttons.css:379-505` | Remove; the Saqr Icons swap at once (the sprite no longer matches them anyway) |
| Downloads button arrow and finish sprites, 267 ms and 2.1 s | `downloads/indicator.css:129-214` | Remove; the downloads panel already opens on each download |
| Indeterminate download shimmer, 1.5 s loop | `downloads/progressmeter.css:58-84` | Still bar; the determinate fill stays |
| Confirmation hint check mark sprite and overshooting scale | `panelUI-shared.css:414-490` | Remove; the hint opens and closes like a notice |
| Arrow panels and menus: 180 ms fade and 70 px slide | `toolkit/themes/shared/popup.css:116-190` | None (section 5.3) |
| App menu subview slide, 150 ms (measured 184 ms in ESR 153.9) | `PanelMultiView.sys.mjs:1239-1285`, `panelUI-shared.css:8, 199-221` | Instant; Chrome's app menu uses submenus, not a slide |
| Toolbar button moved to the overflow menu, 500 ms and a 52-frame sprite | `panelUI-shared.css:533-545`, `toolbarbuttons.css:320-377` | Remove |
| Sidebar launcher labels, 300 ms fade | `sidebar-main.css:178-183` | Instant |
| Sidebar and split view splitter hover, 0.5 s colour | `sidebar.css:94`, `content-area.css:79` | Instant (PR #19 fixes the split view one only under reduced motion; make it always) |
| Address bar breakout scale, 150 ms | `urlbar-searchbar.css:445-482` | Remove |
| Address bar action text slide-in, 350 ms | `urlbar/view-proton.css:709-760` | Remove |
| Zoom reset button pop (scale to 1.5) | `urlbar-searchbar.css:1130-1159` | Remove |
| Search mode drop marker rotation, 300 ms | `urlbar-searchbar.css:1365-1372` | Instant |
| Recommendation button motion | `urlbar-searchbar.css:846-976` | Remove |
| Breach warning pulse on the site icon, 1.2 s | `identity-block.css:398-500` | Still warning icon |
| Permission icon shake, 5 times | `notification-icons.css:264-281` | Remove |
| Inactive window title bar fade, 0.2 s | `browser-shared.css:151-346` | Instant |
| Settings search highlight fade, 0.5 s after 2 s | `preferences.css:238-275` | Clear at once |
| about:welcome staggered screens | `aboutwelcome.css` | Off (PR #18, `browser.aboutwelcome.transitions`) |
| New tab content fade on load, 200 ms | `activity-stream.css:366-372` (`.show-on-init`) | Remove |
| New tab widgets: confetti, celebrations, live pulse, weather skeleton, toast slide, story fades | `activity-stream.css` | Keep off (off in Sadim's prefs) |
| Smart tab group shimmer, 3 s with delays | `tabs.css:3062-3100` | Keep off (`settings/prefs.js`) |
| Sync spinner | `panelUI-shared.css:639-648` | Off with Sync; still icon if Sync returns |

Firefox ESR 153.9.0 has no bookmark star animation; nothing to remove there.

How to remove them: element by element in Sadim's theme CSS, each tested in a build. Not one blanket
`transition-duration: 0s`: a zero-length transition fires no `transitionend`, and Firefox waits for that event in the
app menu (`PanelMultiView.sys.mjs:1286-1320`), notification bars (`notificationbox.js:32`), the fullscreen warning and
the tab strip.

Firefox motion that ignores reduced motion today, which Sadim gates: the sharing pulse, the download shimmer, the
breach pulse, the fullscreen warning, the tab hover preview, the tab group width, the panel height, the overflow
indicators. Popups drop their slide under reduced motion but keep a 180 ms fade; Sadim makes them instant always (section 5.3).

### 5.5 Decision: the tab sharing indicator is still

Firefox pulses the camera, microphone or screen icon on a sharing tab every 3 s, forever, even with reduced motion.

- Chrome fades its recording indicator in and out twice, then holds it still (about 2.6 s;
  `alert_indicator_button.cc:40-80`).
- macOS shows an orange or green dot in the menu bar that appears and stays (https://support.apple.com/en-us/118449,
  read 2026-12-11).
- Safari shows icons in its interface and the menu bar (https://webkit.org/blog/7763/a-closer-look-into-webrtc/);
  no animation is described. Not observed directly.

Decision: static. Sadim shows the red device icon steadily on the tab (`animation: none` on the sharing icon and its
overlay); the address bar's sharing icons stay as they are. The privacy cue is the icon's colour and shape, not its
motion, and the two references that describe it hold still. Not a named exception. Still to check in a build: the
favicon and the icon share one spot, so the still layout may need the favicon hidden while sharing.

### 5.6 Nour

Nour today (`worker/public/nour.css` at NourSearch `882d296`) has colour transitions at 150 ms and a 250 ms slow step,
zeroed with reduced motion, and no other motion. Changes:

| Element | Trigger | Duration | Easing | Why |
| --- | --- | --- | --- | --- |
| Hover, focus, press on links, tabs, buttons, the search field | Pointer, keyboard | 100 ms (from 150) or instant, colour only | linear | Not movement |
| Ask Wasl answer panel | The Ask button | 200 ms in (Nour's plan says 300), 150 ms out; opacity and a short move from the button | `--ease-enter`, `--ease-exit` | Opens from its button |
| Suggestions list | Typing | Instant | | As today |
| Results | Search | Instant; after 300 ms with nothing back, a still placeholder with the words "Searching" | | No fade, no layout shift |
| Wasl at work | Waiting for an answer | Still words ("Wasl is reading 5 results"); text appears as it arrives, with no fade and no caret | | Replaces the planned shimmer line |

Remove from Nour's plans: the shimmer line (`docs/DESIGN.md:96` at Nour), the 300 ms panel (`:164`), skeleton sweeps,
entrance fades on results, count-ups and word-by-word fades. In Sadim's Tor window pages always see
`prefers-reduced-motion: no-preference` (resist fingerprinting), so Nour's motion must already be small there.

### 5.7 Recordings and frame times

Each recording plays one row of the tables above in the mockups (`mockups/motion.html?demo=<name>`). Every running
animation is paused and captured at 60 frames a second, then written as an animated WebP (`tools/record-motion.mjs`),
so the recordings show the exact curve, not a screen capture's timing. Reduced motion is recorded only where something
moves.

| Demo | What it shows | English, light | Arabic, dark | Reduced motion |
| --- | --- | --- | --- | --- |
| sidebar | Rail to expanded and back, 200 ms | `motion/sidebar-en-light.webp` | `motion/sidebar-ar-dark.webp` | `motion/sidebar-en-light-reduced.webp` |
| wasl | The Wasl panel slides in over the page, then the page narrows | `motion/wasl-en-light.webp` | `motion/wasl-ar-dark.webp` | `motion/wasl-en-light-reduced.webp` |
| menu | App menu: no motion, as in Chrome and Edge | `motion/menu-en-light.webp` | `motion/menu-ar-dark.webp` | |
| htabs | New tab and close in horizontal tabs, Firefox's 100 ms | `motion/htabs-en-light.webp` | `motion/htabs-ar-dark.webp` | `motion/htabs-en-light-reduced.webp` |
| later | A tab moves to Later: the row goes at once, the notice opens | `motion/later-en-light.webp` | `motion/later-ar-dark.webp` | `motion/later-en-light-reduced.webp` |
| newtab | New tab in vertical tabs: no motion | `motion/newtab-en-light.webp` | `motion/newtab-ar-dark.webp` | |
| switch | Switching tabs: no motion | `motion/switch-en-light.webp` | `motion/switch-ar-dark.webp` | |
| f2 | F2 opens and filters: no motion | `motion/f2-en-light.webp` | `motion/f2-ar-dark.webp` | |
| nour | Nour results arrive: no motion, a still placeholder past 300 ms | `motion/nour-en-light.webp` | `motion/nour-ar-dark.webp` | |

Frame times (`tools/frame-times.mjs`): each demo played in real time in Chromium 149 (Playwright 1.61.1), a visible
window on a virtual display, the CPU throttled four times through the DevTools protocol, 10 runs; requestAnimationFrame
intervals while the animations run, and Chromium's layout count over the run. "Wasl (width)" is the same panel
animated by width, kept to compare.

| Demo | Lang | Frames | Layouts per run | Median ms | p95 ms | Max ms | Over 25 ms |
| --- | --- | --- | --- | --- | --- | --- | --- |
| sidebar | en | 222 | 26 | 16.7 | 16.7 | 16.8 | 0 |
| wasl | en | 202 | 8 | 16.7 | 16.7 | 16.8 | 0 |
| wasl (width) | en | 231 | 26 | 16.7 | 16.7 | 16.8 | 0 |
| htabs | en | 104 | 12 | 16.7 | 16.7 | 16.8 | 0 |
| later | en | 119 | 1 | 16.7 | 16.7 | 16.8 | 0 |
| sidebar | ar | 223 | 26 | 16.7 | 16.7 | 16.8 | 0 |
| wasl | ar | 203 | 8 | 16.7 | 16.8 | 16.8 | 0 |
| wasl (width) | ar | 226 | 26 | 16.7 | 16.8 | 16.8 | 0 |
| htabs | ar | 106 | 13 | 16.7 | 16.7 | 16.8 | 0 |
| later | ar | 115 | 1 | 16.7 | 16.7 | 16.8 | 0 |

What this says, and what it does not:

- Every motion held 60 frames a second: no frame over 25 ms in 1,751. Earlier passes had a few slow frames (up to 6
  of 218 on the sidebar, 7 of 105 on the Wasl panel), which did not repeat between runs.
- Width animations lay the page out on every frame (sidebar 26, Wasl by width 26); the notice, which moves only
  opacity and position, lays out once. This is why the Wasl panel slides over the page and the page narrows once.
- These are the mockups in Chromium, not Sadim in Gecko. Sadim's own numbers come from a build: see
  `docs/design/BEFORE_AFTER.md` for the before measurements, and measure again when the motion changes land.

### 5.8 Open pull requests

From the diffs of #13 to #24 (heads listed in `BEFORE_AFTER.md`). #13, #14, #15, #16, #20 and #24 add no motion.

| PR | Where | Verdict |
| --- | --- | --- |
| #17 | `content.css:86-96, 123-126, 141-153` | Keep: removes main's hover shadow on new tab shortcuts and makes their hover and menu button instant |
| #17 | `docs/DESIGN.md` Motion section | Keep; it points here |
| #18 | `settings/prefs.js:24-29` | Keep: turns about:welcome's staggered transitions off |
| #19 | `features.css:141-145` | Change: the split view splitter's 0.5 s colour fade is off only with reduced motion; make it `transition: none` always, and the same for the sidebar splitter |
| #22 | `performance.css:19-21` | Keep: removes the 1 s unloaded-tab fade. Fix its comment: Chrome does fade its discard ring in (1 s) when the ring is on; the reason is the owner's rule, not Chrome |
| #22 | Energy saver (`SadimEnergySaver.sys.mjs:137-140`, `performance.ftl:55`) | Change: it sets `gReduceMotionOverride`, which only reaches JS checks; CSS motion keeps running (throbber, popups, sharing pulse). Gate those under the energy saver too, or reword the description |
| #23 | `aboutSadimTor.css:91-102` | Keep: the Tor progress bar follows real progress |
| #13 to #18 | `docs/research/apple-and-sidebar-browsers.md:377` | Change: "motion becomes a fade or nothing" becomes "motion becomes nothing" |
| #13, #17 | `docs/research/usable-browser-checklist.md:135-136` | Change: "No animation beyond Firefox's own" becomes "Only the motions in `docs/design/SYSTEM.md` section 5.3; instant with reduced motion" |
| main | `theme/toolkit/themes/shared/sadim/content.css:74-77` | Banned hover shadow; #17 removes it |
| main | `docs/DESIGN.md` Checklist item 5 | Changed in this PR to point here (300 ms is over the cap) |

## 6. States

- **Empty**: one icon (20 px), one line that says what will appear here and when, one action. No illustration.
- **Loading**: nothing for the first 300 ms. Then a still placeholder in the shape of the answer, with words
  ("Reading the page", «جارٍ قراءة الصفحة»). No shimmer, no spinner alone.
- **Error**: what happened, what to do, and the way out, in that order (Wasl's `docs/VOICE.md`). Retry is the primary
  button; Back is the second.
- **Offline**: the same pattern, with a way to the pages already on the device (Later, History).
- Mockup: `mockups/states.html`.

## 7. Right to left

- Logical properties everywhere (`inline-start`, `block-end`); no `left` or `right`.
- A tab or history title keeps its own direction (`dir` from its first strong letter) and aligns with
  `text-align: match-parent`, so an Arabic title in an English sidebar ends its ellipsis at its own end, and both
  line up with the interface's start. Without this, Firefox's horizontal tab strip and vertical tabs cut Arabic
  titles at the wrong end (`inspiration/products/`, Chrome and Firefox captures).
- Addresses are always left to right and isolated, in both languages.
- A result in the other language is isolated (`<bdi>`) after a label ("In Arabic", «بالإنجليزية»), so its words keep
  their order.
- Numbers: Arabic-Indic digits in Arabic interface text (١٢٣), Latin digits in addresses, shortcut keys and code.
- Motion mirrors: things that slide from the inline end come from the left in Arabic.

## 8. Focus and keyboard

- Focus ring: 2 px `--gold-text`, offset 2 px (Firefox's own focus outline width and offset). 4.52:1 on the frame,
  5.35:1 on the page, 8.09:1 dark.
- The focused address bar: a raised surface and the gold ring, 1 px inset so it fits the toolbar.
- A menu row shows its shortcut when it has one. F2 opens the actions list (PR #19); arrows move, Enter runs, Escape
  closes.
- Targets: 32 px in regular density, 28 px in compact; never under 24 px.

## 9. Screens

Each mockup comes in English and Arabic, light and dark (`<screen>-<en|ar>-<light|dark>.webp`). Sample headlines,
snippets and article text in the mockups were written for them, not quoted; site names and icons are real.

| Screen | Mockup | Rules | Traced to |
| --- | --- | --- | --- |
| New tab | `newtab.html` | The Sadim mark, a search field (8 px, not a pill), shortcuts on 8 px tiles with Add shortcut last; nothing else | Owner's concept `home-en.svg`; Chrome's and Firefox's new tab (`inspiration/products/`) |
| Vertical tabs | `tabs-vertical.html`, `sidebar.html` | Pins as four tiles, groups with a chevron and a bold name, the selected tab by tone, close on hover and on the selected tab, launcher at the bottom; the group menu opens beside the group | Firefox and Chrome vertical tabs, Zen (`inspiration/products/`) |
| Horizontal tabs | `tabs-horizontal.html` | Toolbar on the page surface, tabs from 112 px, then the strip scrolls | Chrome's 18-tab strip, Firefox |
| Compact | `tabs-compact.html` | 28 px rows, 34 px toolbar | Firefox compact density |
| Actions list (F2) | `command.html` | Inside the address bar's results, grouped, shortcuts at the row's end, a footer with keys; filtering is instant | Firefox's actions mode (`firefox-urlbar-actions-mode-*`), PR #19 |
| Later | `later.html` | A panel in the sidebar: tabs not opened for 7 days, grouped Today, This week, Earlier; a notice with Undo | PR #22's Later |
| History | `history.html` | Search first, then by day; Arabic and English titles each in their own direction | Firefox's Library and history sidebar, Chrome's history search |
| Settings | `settings.html` | One column, sections with headings, the Hijri switch under Languages and region | Firefox's and Chrome's settings |
| Wasl panel | `wasl.html` | At the inline end, the attached page as a row with a remove button, answer as plain text, sources as numbered links, action cards with Run and Dismiss | Firefox's chatbot sidebar (`firefox-chatbot-sidebar-*`), `docs/DESIGN.md` Wasl panel |
| First run | `firstrun.html` | One step per screen, "Step 1 of 3", Skip always visible, one primary button | Firefox's about:welcome |
| Installer | `installer.html` | Determinate progress with a percentage; per-user install, no administrator rights | |
| States | `states.html` | Section 6 | |

## 10. Open questions

- Decided 2026-12-11 (owner): `--line-strong` is `#6f7682` light and `#7d8390` dark (section 1).
- `[CONFIRM]` a favicon well behind dark site icons.
- Decided 2026-12-11 (owner): horizontal tabs keep Firefox's 100 ms open and close, under the 150 ms floor;
  vertical tab rows stay instant, as Firefox ESR draws them.
- Decided (owner, 2026-12-17): menus and panels open in 150 ms and close at once; macOS keeps its native menus.
- `[CONFIRM]` the notice's 200 ms in and 150 ms out: no product was checked for it.
- `[CONFIRM]` the tab loading indicator stays Firefox's loop (the one named exception) or becomes a determinate bar.
