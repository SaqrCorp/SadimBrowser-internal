# Sadim's identity: direction A "Inset"

The owner's brief (2026-12-11): give Sadim's chrome its own identity, compared element by element with the major
browsers, on measured values. Every chrome change has one row in section 4 with the problem it fixes, the browser or
guideline it follows and a before and after capture; a change with no row does not ship. Changes go through theming
hooks only: chrome CSS (`theme/browser/themes/shared/sadim/browser.css`), tokens, or one documented patch.

Banned by the brief: gradients, glow, glass blur (one owner-approved exception, section 5), sparkle or AI icons, pills
and badges, decorative animation, oversized radii, decorative colour, copying one browser wholesale. Motion: open and
close 150 to 250 ms, colour 100 ms, instant under reduced motion.

## 1. Method

- Every browser at 1x, 1440 by 900, under Xvfb with no window manager or compositor, English light, English dark and
  Arabic dark; horizontal and vertical tabs where the browser has both. Chrome 159, Edge 159, Brave 1.101 (Chromium
  159), Vivaldi, Opera, Firefox 162 and Firefox ESR 153 (Linux builds), Zen 1.26b (Gecko 162). Arc runs only on macOS
  and Windows: its column is the vendor's own published images (start.arc.net video frames and Help Center images,
  fetched 2026-12-11), not measured.
- Measured with Pillow on the PNGs: colour runs along rows and columns, radii from the corner inset fitted to a
  circle (plus or minus 1 px), WCAG 2.2 contrast. Popups have no radius under Xvfb (no compositor), so popup radii
  are read from the CSS, not the pixels.
- Sadim "after" is the working tree packed into the 25fb9e2 Linux build (the CI build plus the changed theme files,
  strings and new tab); CI builds the real thing. Rows I9 to I16 were checked the same way on the 5149801 build, and
  their final captures are the CI build of the commit that adds them, beside Brave and Chrome at the same size, in
  pull request #31's description.

## 2. Element by element (measured)

| Element | Sadim before | Sadim A (this pass) | Chrome | Edge | Brave | Zen | Firefox 162 | Arc (vendor image) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frame | `#ececea`, page flush to the frame | `#ececea` light, `#0b0c0e` dark, page inset | tinted frame | tinted frame | tinted frame | tinted, page inset | GTK grey | tinted, page inset |
| Tab height, radius | 36 px, 10 | 32 px, 6 | 34 px, 12 | 36 px, 9 | 32 px, 8 | sidebar, 12 | 32 px, 16 | sidebar |
| Selected tab | white fill, shadow; dark fill 1.11:1 on the frame | raised fill and a 1 px outline: dark fill 1.25:1, outline 2.55:1; light fill 1.18:1, outline 1.63:1 | fill only | fill and shadow | fill only | fill | fill and shadow | fill |
| Address bar | 32 px, radius 10, grey fill 1.21:1 on the toolbar | 32 px, radius 6, raised fill, 1 px line; host text 17.95:1 light, 13.29:1 dark | 34 px, 17 | 32 px, 16, outlined | 32 px, 8 | 34 px, 12 | 32 px, 16 | rounded pill in the sidebar |
| Page | flush, square | inset 6 px, radius 8, 1 px line | flush | inset 3 px | flush | inset | flush | inset |
| Main menu | 302 px, 19 items at 32 px, no icons | 324 px, 19 items, Saqr Icons | 391 px, 30 px rows, icons | 416 px, 32 px rows, icons | 377 px, icons | 335 px, 34 px rows, icons | no icons | text menu |
| RTL reload, menu button | mirrored | not mirrored (Saqr Icons rule: only icons that point mirror) | not mirrored | not mirrored | not mirrored | mirrored | mirrored | no Arabic UI |

Raw numbers: `measure.json` beside each capture set (kept with the captures, not committed).

## 3. Directions

Three directions were drawn on the same build and sent to the owner on 2026-12-11.

- **A Inset (chosen).** A tinted frame with the page as an inset panel, outlined tabs and address bar, menu icons.
  It reads as Sadim's own at a glance (Zen and Arc inset the page; Edge by 3 px) without copying either: Sadim keeps
  horizontal tabs by default, square-cornered 6 px controls and the colours of its own mark (section 6).
- **B Ledger (rejected by the owner).** The chosen tab joined to a page-tone toolbar with an outlined address bar:
  too close to stock Firefox to be told apart.
- **C Space (kept for later).** The frame tinted by the space's colour, as Arc's spaces: needs spaces first.

## 4. Chrome changes, one row each

Boards (before, after, and Sadim beside the others):

- Sadim A beside Chrome, Edge, Brave, Zen and Arc: [English light](https://backend.blacksmith.sh/api/attachments/01a264d0-1559-7160-a2bc-17d085939745.83dddf2731f0aabe), [English dark](https://backend.blacksmith.sh/api/attachments/01a264d0-1b4c-70bb-aea1-b1c5638c037a.a264d07e31f89ef6), [Arabic dark](https://backend.blacksmith.sh/api/attachments/01a264d0-208b-717e-a469-574c76a60f97.cbb88d8c1e6ce251)
- Main menu beside Chrome, Edge, Brave and Zen: [board](https://backend.blacksmith.sh/api/attachments/01a264d0-3f30-708d-a99c-4734b75de16b.c39e7efc3f2ad6c2)

| Row | Change | Problem it fixes | Follows | Before and after |
| --- | --- | --- | --- | --- |
| I1 | Frame tone: the toolbar takes the frame colour (`--sadim-frame`) | The toolbar and the page were one surface, so nothing said "browser chrome" apart from stock Firefox | Chrome, Edge, Brave, Zen: a tinted frame around a white page | [English light](https://backend.blacksmith.sh/api/attachments/01a264d0-24fc-7008-9a6f-7368d02fdf93.54b0a66727485be8), [Arabic light](https://backend.blacksmith.sh/api/attachments/01a264d0-294f-704c-a933-997a696f6971.c97f11fbb4517b25) |
| I2 | Page inset 6 px with an 8 px radius and a 1 px line (`#tabbrowser-tabbox`), also under vertical tabs with the address bar in the sidebar | The page ran into the window edge; nothing framed it | Zen and Arc inset the page; Edge by 3 px | [vertical tabs, English light](https://backend.blacksmith.sh/api/attachments/01a264d0-4ec4-7211-adbf-a171cc4d4c8b.3f621ad8f0d54d46), [Arabic dark](https://backend.blacksmith.sh/api/attachments/01a264d0-536d-70ae-b556-9e69e709f988.f1dca9670cc1ed10) |
| I3 | Selected tab: raised fill and a 1 px outline (`--sadim-control-line`), no shadow | In dark mode the selected tab was 1.11:1 against the frame, hard to find | WCAG 2.2 1.4.11 asks 3:1 for a control's boundary; Brave and Chrome use fill alone, Sadim adds the line | [English dark](https://backend.blacksmith.sh/api/attachments/01a264d0-2d92-7003-9f96-3c9fcf6e57ca.4d04edf0c8b7785f), [Arabic dark](https://backend.blacksmith.sh/api/attachments/01a264d0-31ba-73c0-942a-7c3a912728de.49e2be98078fc926) |
| I4 | Radii: tabs and toolbar buttons 6 px, panels 8 px | Firefox's 10 to 16 px radii read soft and generic | Vivaldi 6, Brave 8; the brief bans oversized radii | in the frame boards above |
| I5 | Tab height 32 px with a 4 px block margin (normal density only) | 36 px tabs wasted height | Brave 32, Firefox 162 32 | in the frame boards above |
| I6 | Address bar: a 1 px line, 6 px radius, raised fill | The grey fill was 1.21:1 on the toolbar and the field's edge was unclear | Edge's outlined address bar; WCAG 2.2 1.4.11 | [dropdown](https://backend.blacksmith.sh/api/attachments/01a264d0-583b-726c-aa12-316b22048508.32a0329bff310eff) |
| I7 | Main menu: Saqr Icons on every item, 324 px wide | A text-only menu was slower to scan than every Chromium menu | Chrome, Edge, Brave and Zen menus all carry icons | [English light](https://backend.blacksmith.sh/api/attachments/01a264d0-3607-7355-a57c-bc9ae48e70f3.af6bbd88565e4b7a), [Arabic dark](https://backend.blacksmith.sh/api/attachments/01a264d0-3a9f-73ff-98ee-784c3f44f4af.9b0291bb08249074) |
| I8 | Right to left: reload and the menu button are not mirrored | Firefox flipped icons that do not point a direction, against Saqr Icons' rule | `.agents/memory/saqr-icons.md`; Chromium does not mirror them | [reload](https://backend.blacksmith.sh/api/attachments/01a264d0-4377-7223-80ed-e8518c3b9a09.5788bf6581ea83fe), [menu button](https://backend.blacksmith.sh/api/attachments/01a264d0-4a5d-7051-bafb-dafef5c230f7.16f20214ab3b9d56) |
| I9 | Type: Sora for Latin and IBM Plex Sans Arabic for Arabic on the whole chrome (tabs, address bar, menus, panels, tooltips, sidebar, Firefox's own pages, the new tab), bundled and loaded from `chrome://` (`patches/0152`, `patches/0154`); one UI size, 13 px (`--sadim-text-ui`), one small size, 12 px (`--sadim-text-small`); weight 500 for the selected tab's title and for headings | The chrome took the system's message-box face and size (15 px on GNOME, 12 px on Windows), so Sadim looked like whichever desktop it ran on, and Arabic fell back to a system face with a short letter body | Every browser captured draws its strip, address bar and menus in one face at one size; Zen and Arc set their own. Arabic legibility: section 7 | final boards in PR #31 |
| I10 | Focus: a 1 px line in `--sadim-focus` on the address bar and on the new tab's box; no ring, no glow, no shadow | Firefox drew a 2 px accent ring with an outer glow, the brief bans glow, and the owner asked for a quiet line | Chrome and Brave draw a 2 px ring with no dropdown and none with it open (section 8); WCAG 2.2 1.4.11 asks 3:1, Sadim's line is 4.73:1 or more against everything beside it | final boards in PR #31 |
| I11 | Menus and panels: Sadim's raised surface, text and line in place of the system's Menu, MenuText and ThreeDShadow; 8 px radius; rows inset 4 px with a 4 px radius and a neutral hover (`--sadim-active`); on Windows 11 Sadim draws them, not the mica backdrop (`widget.windows.mica.popups` 0). macOS keeps its native menus | The context menu and other popups were GTK's or Windows' own, unlike the frame and the main menu | Chrome, Edge and Arc draw their own menus with inset rows; macOS browsers keep native menus | final boards in PR #31 |
| I12 | Compact toolbar: the extensions button shows only when an extension needs it (`extensions.unifiedExtensions.button.always_visible` false); Extensions and themes stays in the main menu | A puzzle piece with nothing behind it took a toolbar slot on every window | Chrome and Brave show the puzzle piece; Arc and Zen keep it out of the bar; Firefox's own pref, the one "Remove from toolbar" sets | final boards in PR #31 |
| I13 | Icons: Saqr Icons on every toolbar, main menu, sidebar and address bar icon Firefox draws (114 icons over 133 files, `scripts/sync-icons.mjs`), the Extensions item included | Most menu, sidebar and identity icons were still Mozilla's, two families on one screen | `.agents/memory/saqr-icons.md`; every Chromium browser uses one icon family | final boards in PR #31 |
| I14 | The new tab's mark: the plain one-colour mark (`sadim-mark-plain.svg`, `context-fill`), black on light, white on dark and on the photo, no tile, gradient or background; the wordmark "Sadim" / «سديم» set the same way; the new tab's tab icon is the same plain mark | The new tab showed the gradient tile, and its tab icon the tile too | the owner, 2026-12-11; Chrome, Edge and Brave show a one-colour logo on their new tab | final boards in PR #31 |
| I15 | Settings: the page takes Sadim's tokens (accent on the selected section and the primary button, raised cards with the 1 px line, the faces of I9); no rule of its own | Settings took Saqr gold as its accent and the system's face | Chrome and Edge settings: one accent, flat cards | final boards in PR #31 |
| I16 | Colours from Sadim's mark, no Saqr Tech colour (section 6) | The accent, focus, private tile and new tab card were Saqr gold and ink, the company's colours, not the product's | the owner, 2026-12-11 (`.agents/memory/no-saqr-colours.md`) | final boards in PR #31 |

Every rule sits under `@media not ((forced-colors) or (prefers-contrast))` and `:root:not([lwtheme])`, so high
contrast and user themes keep Firefox's own look.

## 5. New tab

Owner decisions of 2026-12-11. The new tab and Nour's home (SaqrCorp/NourSearch #49 at f594907) read as one family.

### Clock and weather cards

Two cards side by side under the search box, together exactly its width (`--sadim-search`, 584 px), the same height,
12 px apart. They replace the clock and weather that sat as plain text in the top corner. Every value is copied from
Nour's home card (`.hw`, `worker/public/home.css` at f594907):

| Property | Nour f594907 | Sadim |
| --- | --- | --- |
| Tint on a picture | `--hw-tint: rgb(10 11 14 / 0.62)` | `--sadim-card-tint: rgb(10 11 14 / 0.62)` |
| Blur | `blur(14px) saturate(1.3)` | the same |
| Border | 1 px `rgb(255 255 255 / 0.22)` | the same |
| Radius | `--radius-lg` 16 px | `--sadim-radius-card` 16 px |
| Padding | 12 px by 16 px (8 by 12 px on a phone) | the same (below 736 px wide) |
| Gap between cards | 12 px (8 px on a phone) | the same |
| Gap between lines | 0.125rem, 2 px | `--sadim-card-gap` 2 px |
| Time, temperature | 1.75rem (28 px), weight 600, line height 1.15, tabular figures | `--sadim-card-big` 28 px, the same |
| Day period, sky | `--text-md` 16 px, weight 500 | `--sadim-card-words` 16 px |
| Icon | 1.5rem, 24 px | `--sadim-card-icon` 24 px |
| Other lines | `--text-sm` 14 px, white at 0.86, one line with an ellipsis | `--sadim-card-sub` 14 px, `rgb(255 255 255 / 0.86)` |
| Line height | 1.6, Arabic 1.8 | `--sadim-card-leading` 1.6, Arabic 1.8 |
| Plain page | `--surface` `#f7f7f5` / `#111214`, `--border` `#e6e6e2` / `#2e2f35` | the same |

Contrast on a pure white picture (WCAG 2.2), computed in `homepage/tests/rules.test.mjs` and measured on the
captures:

| Case | White text | Secondary text (0.86 white) |
| --- | --- | --- |
| The card's tint alone over white (no page scrim; the worst case, computed) | 5.6:1 | 4.6:1 |
| Over Sadim's page scrim `rgb(10 11 14 / 0.62)`, computed | 13.5:1 | 10.4:1 |
| Measured on the pure white captures at 5149801, under the earlier scrim `rgb(20 23 29 / 0.62)`, card pixel `#2f3235` (English) and `#2f3135` (Arabic) | 12.9:1 and 13.0:1 | 10.0:1 and 10.1:1 |
| Measured on the bright photo | 15.2:1 to 15.7:1 | 11.6:1 to 11.9:1 |

**The blur exception.** The brief bans glass blur. The owner approved it for these two cards only (2026-12-11), to
match Nour's home. A test (`homepage/tests/repo.test.mjs`) allows exactly one `backdrop-filter` with a blur on the
page; forced colours turn it off.

Rules kept: the time, the dates, the temperatures and the place are each isolated (`<bdi>`, `unicode-bidi: isolate`),
so «3:32 ص» and «22°C» keep their order in Arabic; the figures are set left to right and the day period follows them
smaller, as on Nour. The weather card is hidden on a failed call or a null reading, in private and Tor windows and
with the Weather switch off; the clock card then stays centred, one card wide, at the pair's three-line height.
Nothing animates on load.

Captures, English and Arabic, light and dark:
[close-up of the cards](https://backend.blacksmith.sh/api/attachments/01a264cf-fbd5-709a-993d-0bfd03ffaafb.6ff8a00a737df745),
[pure white picture](https://backend.blacksmith.sh/api/attachments/01a264d0-00ae-7379-9a3e-00e9795d48b5.0f9e4502d028547c),
[bright photo](https://backend.blacksmith.sh/api/attachments/01a264d0-06bb-7318-8fa1-f01f9791b3a2.691b69af2da3b452),
[tinted fallback and plain page](https://backend.blacksmith.sh/api/attachments/01a264d0-0bb0-7023-840f-70685bb4a460.a96f33e0c0ac720b),
[Weather off and private](https://backend.blacksmith.sh/api/attachments/01a264d0-1084-72b9-9e0a-f281b0c0b317.3bf83a22d65eeeff).

### Search box, wordmark, switches, placeholder

| Element | Before | After | Follows |
| --- | --- | --- | --- |
| Search box | 52 px, 8 px radius, `#d6d6d1` line, a gold border on focus | 52 px, fully round (26 px), 1 px `#e6e6e2` / `#2e2f35` line, raised fill; on focus the line turns `--sadim-focus` (steel), 1 px, no ring or shadow (row I10); on a picture the box stays light | Nour's `.search-home .search-field` at f594907; the owner's focus rule, 2026-12-11 |
| Mark and wordmark | the gradient tile; "Sadim" in English, none in Arabic | the plain mark (row I14) and "Sadim" in Sora SemiBold or «سديم» in IBM Plex Sans Arabic Bold, 40 px on the 64 px mark line, both in the wordmark colour (black on light, white on dark and on the picture), until the owner draws an Arabic wordmark `[CONFIRM]` | the owner, 2026-12-11 |
| Shortcuts and News | plain words with `aria-pressed` and an underline | Nour's words with a 16 px chevron; real buttons with `aria-expanded` and `aria-controls`; the chevron turns 180 degrees in 150 ms while the section shows, at once with reduced motion, mirrored in Arabic | Nour's `.home-toggle`; WAI-ARIA disclosure pattern |
| Arabic placeholder | «ابحث بـ نور أو أدخِل عنوانا» | «ابحث في نور أو أدخل عنوانًا» (`l10n/ar/browser/browser/newtab/newtab.ftl`) | the owner, 2026-12-11 |

## 6. Colours

The owner's rule (2026-12-11): no Saqr Tech colour in a product. Gold (`#DAA842`, `#c0902f`, `#8a6420`) and Saqr ink
(`#14171D`) as a brand colour are gone from everything Sadim draws; the Wasl panel and the Wasl chatbot entry keep
Wasl's colours, since they are Wasl. Sadim's colours come from its own mark: steel `#3a5a7a` and violet `#6c4f98`
(`scripts/make-branding-art.py`, `INDIGO, PURPLE`). `tests/identity/` fails on a Saqr colour in a shipped file.

| Token | Light | Dark | Contrast (WCAG 2.2) |
| --- | --- | --- | --- |
| Accent `--sadim-accent` (selected Settings section, primary buttons, tab loading, links on Sadim's pages) | `#6c4f98` violet | `#a795c1` | 6.54:1 on white; 5.32:1 on the light frame; 6.46:1 on the dark page `#18191c`; 5.76:1 on raised `#222328`; 6.89:1 on the dark frame |
| Text on the accent | white | `#14151b` | 6.54:1 and 6.69:1 |
| Focus `--sadim-focus` | `#3a5a7a` steel | `#899caf` | light: 5.84:1 on the frame `#e7e7ee`, 7.18:1 on a white field, 6.38:1 on `#f1f1f5`; dark: 6.64:1 on the frame `#11111b`, 5.55:1 on raised, 6.23:1 on the page; against the box's resting line 5.74:1 (`#e6e6e2`) and 4.73:1 (`#2e2f35`) |
| Strong line `--sadim-line-strong` | `#6f7682` | `#7d8390` | 3.72:1 on the light frame |
| New tab wallpaper (no picture) | `#191929` | the same | the mark's midpoint `#535489` at 30% over black; white on it 17.3:1 |
| Private window tile | `#2B203D` | the same | violet at 40% over black; white mark on it 15.3:1 |
| Scrim and card tint on a picture | `rgb(10 11 14 / 0.62)` | the same | white text over a pure white picture 5.6:1 under the card alone, 13.5:1 with the scrim (secondary 10.4:1) |

## 7. Type

Sora (Latin) and IBM Plex Sans Arabic (Arabic), both under the SIL Open Font License 1.1, from Fontsource 5.3.1 as
woff2, nine files (Sora 400, 500, 600 in its latin and latin-ext subsets; Plex Arabic 400, 500, 600 in its arabic
subset), registered in the global skin by `patches/0152-sadim-fonts.patch` and read from
`chrome://global/skin/sadim/fonts/` on Windows, Linux and macOS alike: no network font, no system font needed. The new
tab's Content Security Policy is `default-src 'none'`, so `patches/0154-sadim-newtab-font-src.patch` adds
`font-src chrome:` there; without it the new tab drew the system face. One family stack, `--sadim-font: "Sora", "IBM
Plex Sans Arabic", system-ui, sans-serif`: Sora has no Arabic letters, so Arabic falls to Plex Arabic in every string,
mixed ones too.

| Token | Value | Use |
| --- | --- | --- |
| `--sadim-text-ui` | 13 px | tabs, address bar, menus, panels, sidebar, tooltips |
| `--sadim-text-small` | 12 px | secondary lines, shortcuts in menus |
| `--sadim-weight-medium` | 500 | the selected tab's title, headings |

**Arabic at least as legible as Latin.** Sora's x-height is 534 units in 1,000; Plex Arabic's letter body (the height
of «م», «س», «و» above the line) is about 410. At the same size Arabic would read about a quarter smaller, so the
Plex Arabic faces carry `size-adjust: 130%`, with `ascent-override: 75%`, `descent-override: 22%` and
`line-gap-override: 0%` so a mixed line keeps Sora's line box. At 13 px that is 534 x 13 / 1000 = 6.94 px for Latin and
410 x 1.3 x 13 / 1000 = 6.93 px for Arabic. Measured in the built browser (5149801 with this pass packed in, canvas
`measureText` at 13 px in the chrome window, whole pixels): Sora «x» 7 px, Plex Arabic «مسو» 7 px; the system Arabic
face it replaces, 5 px. Fonts loaded in the window: Sora 400 and 500, IBM Plex Sans Arabic 400 and 500.

## 8. Focus

| Browser | Focused, no dropdown | Dropdown open |
| --- | --- | --- |
| Chrome 159 | 2 px ring, `#0b57d0` light (6.39:1), `#a8c7fa` dark (6.42:1) | no ring; the popup's soft shadow (1.23:1 light) |
| Brave 1.101 | 2 px ring, `#5b67e8` in both schemes: 4.62:1 light, 2.50:1 to 2.85:1 dark, under 3:1 | no ring; soft shadow (1.31:1 light) |
| Sadim | 1 px line, `--sadim-focus`: 5.84:1 to 7.18:1 light, 5.55:1 to 6.64:1 dark (section 6) | the same line on the field, no shadow |

Measured with Pillow on 1440 by 900 captures of Chrome and Brave, English and Arabic alike. The line keeps 3:1 against
both the frame and the field in each scheme, which Brave's dark ring does not.

## 9. Limitations

- The address bar's path stays dimmed by Firefox: `#8a8b8e` is 3.41:1 light, `#87888b` 4.42:1 dark, under 4.5:1.
- Popup radii cannot be checked in the captures: Xvfb has no compositor, so popups draw square.
- A Tor window does not open under Xvfb (cause unknown), so its new tab is not captured; its prefs turn the weather
  off (`components/tor/profile/tor-window-prefs.js`) and the page hides it in private windows.
- Arc is not measured: it has no Linux build; its column is the vendor's published images.
- The browser's own address bar still says «ابحث أو أدخل عنوانا» (Mozilla's Arabic); only the new tab's box changed.
