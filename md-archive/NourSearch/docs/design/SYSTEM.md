# Nour: design system

Status: written 2026-12-11 from the board of real products (`docs/design/board/`), the designer references kept for
study (`docs/design/inspiration/`) and Nour's stylesheets as they are on `iiGreenFOXYT/quiet-results`
(`worker/public/nour.css`, `home.css`, `answers.css`). The before and after mockups built from it are in
`docs/design/mockups/`.

`docs/DESIGN.md` says what each screen shows and why; this file says what every screen is built from: type, space,
colour, icons, motion, density, states, direction, phone and keyboard. Wasl's `docs/UI_PRINCIPLES.md` and
`docs/VOICE.md` win over both, then `SAQR_AGENT_INSTRUCTIONS.md` section 2 and `brand/SAQR_TECH.md`. A token written as
`--name` exists in `nour.css` today; one marked **(proposed)** does not yet, and no product code changes until the
owner accepts it.

Since then (2026-12-11) the stylesheets adopted the type and size tokens marked proposed below (`--text-display`,
`--text-display-sm`, `--text-answer-sm`, `--leading-title-ar`, `--thumb`, `--panel-pic`, `--facts-label`, `--edge`;
`--panel-pic` gave way to the panel's picture grid in round 10) and fixed findings 1, 2, 4 and 5 at the end of this file; `--menu`, the shortcuts in the hero's column and the
components below are still proposals.

On 2026-12-12 the interface round (`docs/research/INTERFACE.md`, I1 to I20; `docs/DESIGN.md`, "The field", "Chips",
"Settings", "The article panel" and "Home") replaced Filter with chips, put the Search or Ask Wasl switch and Clear
inside the field, made the suggestion list one surface with the field, gave each result a breadcrumb, made the panel
a hairline card from 64rem, and turned Settings into a menu of grouped rows with segmented radios. Where this file
says Filter, read the chips; where it says the Settings panel, read the menu. The settings menu's rules are in
`menu.css` and the suggestion list's in `suggest.css`, both linked only when used. No token was added.

## Headline rules

| # | Rule | Check |
| --- | --- | --- |
| 1 | The results are the page. One reading column of `--column` (40.75rem, 652 px) from x 160, the side column only from 64rem | First result title within 190 px of the top on a desktop, and 260 px on a phone, with a panel or without (the panel follows the first result: `RESULTS.md`, R16); a spelling line or the results' language line adds its height; nothing above it but the tabs, a spelling line or an instant answer |
| 2 | Black and white, as Nour's mark: ink on white, light on dark, no other accent. No Saqr Tech colour (the owner, 2026-12-11) | No gold, Saqr ink `#14171D` or slate `#535B68` anywhere (`worker/test/home.test.ts`, "Nour's colours"); links are `--link` (ink) |
| 3 | Every text pair clears 4.5:1 and every control edge 3:1, measured, in both themes | The contrast table below; a new colour gets a row before it ships |
| 4 | Two families, two weights, ten sizes. Arabic one step larger and looser | Sora and IBM Plex Sans Arabic at 400 and 600 only; sizes from the type table |
| 5 | A 4 px grid in eight steps | Every gap and padding is a `--space-*` token |
| 6 | Icons are Saqr Icons, never decoration | One icon per control that needs it; a site's own icon, 18 px in a round hairline frame, in its head; nothing on every line |
| 7 | Motion only answers the reader | `--dur-state` (100 ms) colour changes on hover and press; `--dur-open` (200 ms) and `--dur-close` (150 ms) for a popup; 0 ms with reduced motion; nothing moves by itself |
| 8 | No boxes | No filled cards, drop shadows, pills, badges or gradients; a popup is set apart by a 1 px hairline |
| 9 | Every state is a sentence in both languages, with what to do next | The states table; never a blank page, a code or a spinner alone |
| 10 | One stylesheet for both directions | Logical properties only; Arabic mirrors the layout and direction icons, never digits, logos, code or left-to-right runs |
| 11 | Reachable by everyone | Targets 24 px with a pointer and 44 px on touch; every action by keyboard in reading order; everything works without script |

## What the board and the references showed

From `docs/design/board/README.md` and `docs/design/inspiration/README.md`. The sandbox is in a data centre, so
Google's results pages, DuckDuckGo's, Kagi's and Brave's desktop pages were blocked; each row says what it rests on.

| Finding | Evidence | What Nour does with it |
| --- | --- | --- |
| Nour's first result sits higher than Bing's on a desktop (167 px against 220 px for "climate change") and level on a phone (223 px against 207 px) | `nour-all-desktop.jpg`, `bing-all-desktop.jpg`, `bing-all-phone.jpg`; the gallery task's DOM measures | Keep it: rule 1 |
| Brave's phone page puts an AI answer and an ad above the first organic result (about 525 to 800 px down) | `brave-all-phone.jpg` | Ask Wasl stays a request, never automatic, and Settings can hide it (rule "Ask Wasl" below) |
| Every settings page that loaded (Bing, DuckDuckGo, Brave, Startpage) is rows: the label and a hint at the start, the control at the end, grouped under short headings | `bing-settings-desktop.jpg`, `duckduckgo-settings-desktop.jpg`, `brave-settings-desktop.jpg`, `startpage-settings-desktop.jpg`; references 16 to 19 | Settings rows (Components) |
| Region and language sit in settings, not on the results page, on every engine checked | `google-settings-region-desktop.jpg`, `brave-settings-desktop.jpg`, `startpage-settings-desktop.jpg` | The Regional section lives in Settings, every switch off |
| DuckDuckGo, Brave and Startpage follow the device's dark setting on the home; Bing's home did not change with `prefers-color-scheme` | `*-home-dark-desktop.jpg` | Nour already follows the device; keep the theme switch in Settings |
| Image results are grids of pictures with the title and site under each (Bing, Startpage, Brave) | `bing-images-desktop.jpg`, `startpage-images-desktop.jpg`, `brave-images-phone.jpg` | The Images grid (Components), equal tiles rather than a masonry wall |
| A unit conversion gets an editable converter on Brave and Startpage and none on Bing | `brave-instant-phone.jpg`, `startpage-instant-desktop.jpg`, `bing-instant-desktop.jpg` | Nour keeps a plain answer and adds one muted line of equivalents (no form, no script) |
| Browser new tab pages that shipped (Chrome, Brave) put the shortcuts in the box's column, under it, centred | references 01 to 04 | The home's shortcuts move into the hero's column |
| Command palettes keep the result list in plain rows with the keys at the end and a footer of shortcuts | references 06 to 10 | The suggestion list and a future command bar follow it: rows, keys at the end, no cards |

## Type

Families: `--font`, Sora for Latin and IBM Plex Sans Arabic for Arabic, both served by Nour with
`font-display: swap`, weights 400 and 600 only (the files shipped). No italics, no letter spacing, no light weights.
Arabic overrides live on `:root[dir="rtl"]`.

| Token | Latin | Arabic | Line height | Use |
| --- | --- | --- | --- | --- |
| `--text-xs` | 12 px | 13 px | inherits | Site line, time, "Also in", credits, footer |
| `--text-sm` | 14 px | 14 px | inherits | Tabs, Filter, notes, panel text, settings hints |
| `--text-md` | 16 px | 16 px | `--leading-tight` | Section headings, story titles, the search field |
| `--text-read` | 16 px | 17 px | `--leading` 1.6 / 1.8 | Body text, settings labels |
| `--text-snippet` | 16 px | 17 px | `--leading-snippet` 1.6 / 1.7 | Snippets in ink, clamped to two lines (three on a phone); `var(--text-read)` (`RESULTS.md`, R11) |
| `--text-title` | 24 px | 24 px | `--leading-tight` 1.35, Arabic titles 1.5 | Result titles, notice titles |
| `--text-brand` | 18 px | 18 px | 1.15 | The name beside the mark in the header |
| `--text-panel` | 28 px | 28 px | `--leading-tight` | The article panel's heading |
| `--text-answer` | 32 px, 26 px on a phone | same | `--leading-tight` | An instant answer |
| `--text-display` **(proposed)** | 48 px, 40 px on a phone | same | 1.1 | The home's name under the mark (today literals in `home.css`) |

Proposed with it: `--leading-title-ar` (1.5, today a literal on `.result-title:lang(ar)`) and `--text-answer-sm`
(26 px, today `1.625rem` in the phone block). Line length: 50 to 75 characters in the reading column.

## Space and size

The grid is 4 px: `--space-1` 4, `--space-2` 8, `--space-3` 12, `--space-4` 16, `--space-5` 20, `--space-6` 24,
`--space-8` 32, `--space-12` 48.

| Token | Value | Use |
| --- | --- | --- |
| `--wide` | 80rem | Widest page; `--gutter` centres it |
| `--column` | 40.75rem | The reading column, 652 px as Google's (`RESULTS.md`, R13) |
| `--side` | 22rem | The side column (panel) |
| `--home-column` | 38rem | The home's box, and **(proposed)** its shortcuts |
| `--brand-col` | 7.5rem | The header's mark column; the box, the tabs and the results start after it, at x 160 from 46rem |
| `--target` | 2.75rem (44 px) | Every touch target |
| `--field` | 3.25rem | The search field, the same box on results and on the home (R14) |
| `--icon`, `--mark-sm` | 1.25rem, 2rem | Control icons, the header mark |
| `--radius-xs` to `--radius-xl`, `--radius-pill` | 4, 8, 12, 16, 24 px, 999 px | Pill for the box and buttons, `sm` for pictures, `md` and `lg` for popups; nothing else is rounded because nothing else has a box |
| `--thumb` **(proposed)** | 4.5rem | A result's or story's picture (today a literal) |
| `--menu` **(proposed)** | 18rem | A popup's width (result options) |
| `--facts-label` **(proposed)** | 7.5rem | The panel's label column |

Breakpoints (media queries cannot read custom properties, so these are fixed values): below 46rem is a phone, from
46rem the tabs sit under the box beside the mark column, from 64rem the side column appears.

## Colour

Light is the default; dark follows the device unless Settings says otherwise (`data-theme`). Contrast is the WCAG 2.2
ratio, computed on 2026-12-11 (again after the gold was removed) from the token values with the relative luminance formula.

| Token | Light | on `--bg` | on `--surface` | on `--muted` | Dark | on `--bg` | on `--raised` | on `--muted` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `--text`, `--focus`, the current tab's rule | #111111 | 18.88 | 17.63 | 16.87 | #EDEDED | 15.17 | 13.59 | 12.26 |
| `--text-muted` | #575757 | 7.23 | 6.75 | 6.45 | #A9A9A9 | 7.55 | 6.77 | 6.11 |
| `--text-faint` | #5E5E5E | 6.48 | 6.05 | 5.79 | #A9A9A9 | 7.55 | 6.77 | 6.11 |
| `--link-blue` (a switch, off) | #1D4ED8 | 6.70 | 6.26 | 5.99 | #8AB4F8 | 8.43 | 7.55 | 6.81 |
| `--link-visited` | #575757 | 7.23 | 6.75 | 6.45 | #A9A9A9 | 7.55 | 6.77 | 6.11 |
| `--border` (hairlines, decorative) | #E5E5E5 | 1.26 | 1.18 | 1.13 | #2E2E2E | 1.31 | 1.17 | 1.06 |
| `--edge` | #8A8A8A | 3.45 | 3.22 | 3.08 | #747474 | 3.80 | 3.40 | 3.07 |

Surfaces: `--bg` #FFFFFF / #181818, `--surface` #F7F7F7 / #111111 (the footer), `--raised` #FFFFFF / #222222 (popups),
`--muted` #F2F2F2 / #2A2A2A (the results field), `--hover` 5% black / 6% white. `--on-ink` on `--ink` (the home's
Search button, Save): 18.88 light, 15.17 dark. Muted text on a hovered row: 6.45 light, 6.44 dark.

Rules:

- Text uses `--text`, `--text-muted` or `--text-faint` only; links use `--link`, which is `--text`.
- The current tab's 3 px rule is `--text`; `--focus` (the theme's ink) draws the 2 px ring, white on the home's
  picture and brand backgrounds.
- `--border` is decoration: a hairline between rows or around a popup. Anything a reader must find to use (a select,
  a checkbox, a field without a placeholder) gets `--edge` **(proposed)**, which clears 3:1.
- Findings: (Fixed 2026-12-11.) The gold tab rule was 2.17:1 on white; in ink it is 18.88:1. The results
  field's fill is 1.12:1 against the page; the field is still found by its icon, placeholder and place, as on Bing
  and Google, whose edges are similar.

## Icons

- Saqr Icons only, outline, `viewBox="0 0 24 24"`, stroke 1.75, square caps, miter joins (`SAQR_AGENT_INSTRUCTIONS.md`
  2.2), drawn once per page in the hidden sprite (`iconSprite`) and used with `<use href="#i-name">`. The results
  page's Settings gear is the exception: `/gear.svg` (written by `scripts/sync-icons.mjs`) as a CSS mask on
  `.gear`, so the page carries no sprite for one icon.
- 20 px (`--icon`) in controls, 16 px in rows and menus, 40 px only for the weather's main icon. Colour is the text's
  (`currentColor`), muted unless the control is active.
- An icon is used when it names the control faster than a word would (search, clear, settings, filter, the result
  options). Tabs, Customize, Ask Wasl, More results and every setting are words.
- A site's icon is the site's own, copied into Nour (`scripts/favicons.py`), 18 px in a 30 px round hairline frame
  with a white fill, so a dark icon reads on the dark page (the owner, 2026-12-11; `RESULTS.md`, R3); a site with
  none gets nothing.
- Proposed addition to the 29 icons in `scripts/sync-icons.mjs`: `ellipsis` (the result options button), which is in
  Saqr Icons at the pinned commit.
- Direction icons (`chevron-left`, `chevron-right`, `arrow-*` used for "next") flip in Arabic with `.icon-dir`; no
  other icon flips.

## Motion

- `--dur-state` 100 ms with `--ease-out`, on `background-color` and `color` (hover and press).
- `--dur-open` 200 ms with `--ease-out` and `--dur-close` 150 ms with `--ease-in`: a popup (Filter, Settings, the
  result options) opens from its trigger and closes faster. All three are 0 s with `prefers-reduced-motion: reduce`
  (docs/DESIGN.md, "Motion").
- Nothing moves by itself: no carousels, autoplay, counters, shimmer or pulsing. A loading line is words
  ("Wasl is reading 5 results").

## Density

- Results 24 px apart (`--space-6`), 4 px between a result's lines, two-line snippets on a wide screen and three on a
  phone, sitelinks only under an exact-title article.
- Measured on 2026-12-11 (titles fully on the first screen): English "climate change" 6 on a desktop and 4 on a phone,
  Arabic «الذكاء الاصطناعي» 5 and 3. First title at 167 px (English) and 171 px (Arabic) on a desktop, 223 and 227 px
  on a phone. Since `RESULTS.md` (22 px titles, 24 px apart), three results are above the fold at 1440 by 900 on most
  of its 35 states, two or three on a phone; the first title at 179 to 271 px, against Google's 636 or lower. Round 10 (24 px titles, body-size
  snippets, a one-line site head) keeps three above the fold on a wide screen, the first title at 183 px (median);
  on a phone the panel above the results put it at 603 to 787 px on the 13 states with a panel; round 11 moves the
  panel after the first result and the first title is back at 256 to 430 px, median 275 (`RESULTS.md`, R16).
- Top stories: three picture cards in a row, a row that scrolls on a phone (the owner, 2026-12-11; `RESULTS.md`, R7). Related searches: up to six links in two columns. The panel: four facts.
  Nothing on the page is a count of things Nour does not know.

## States

| State | What the reader sees | English | Arabic |
| --- | --- | --- | --- |
| No query | The home, never an empty results page | | |
| Loading | Server-drawn page, no spinner; suggestions appear when they arrive or not at all | | |
| No results | The query, what the index covers, two tips; never another engine's name | "No results for “X”" | لا توجد نتائج عن «X» |
| Cannot read the search | One sentence and the box (seen today for `type=images`) | "Nour could not read this search. Change it and search again." | «تعذّر على نور قراءة هذا البحث. غيّره وأعد المحاولة.» |
| Rate limited | One sentence, HTTP 429 | "Too many searches from this connection in a short time. Try again in a minute." | «عمليات بحث كثيرة من هذا الاتصال في وقت قصير. أعد المحاولة بعد دقيقة.» |
| Index unavailable | One sentence and Try again (the same address), HTTP 503 | "Nour could not reach its index." | «تعذّر على نور الوصول إلى فهرسه.» |
| A home module's source is down | The module is left out; in Customize "Not available right now" | | |
| Offline | Nour has no service worker, so the browser shows its own page; suggestions fail silently. **Proposed:** nothing more until there is an offline feature to offer | | |
| Ask Wasl failed | The results stay | "Wasl could not answer right now. The results are still here." | «تعذّر على وصل الإجابة الآن، والنتائج ما زالت هنا.» |

`[CONFIRM]` The no-results line still says the index "covers news from the Arab world"; under the international
defaults it should name what the index covers without a region once English news grows (the english-news task).

## Right to left

- `dir` and `lang` on `<html>` from the page language; every result, story and panel carries its own `lang` and
  `dir` (the page is English, an Arabic result is right to left, and the reverse).
- Logical properties only (`inline-start`, `block-end`); no `left` or `right` in any rule.
- Mirror the layout and direction icons. Never mirror digits, logos, the mark, code, maps, media controls or a
  left-to-right run (hosts are `<bdi dir="ltr">`; a sum is isolated so the bidirectional algorithm cannot reorder it).
- An empty search field takes the page's direction (`:placeholder-shown`); typed text sets its own (`dir="auto"`).
- Western digits on both pages by default; Arabic-Indic digits are a Regional switch, off.
- Arabic text: 17 px reading, 1.8 line height, 13 px smallest, never italics or letter spacing; Arabic punctuation
  («»، ؛ ؟) in Arabic strings.

## Phone (below 46rem)

- One column. The header is the mark and name, Settings, then the box on its own row; the tabs, Ask Wasl and Filter
  scroll on one line under it. The header scrolls away (sticky only from 46rem).
- Each result is a card: a hairline border, `--radius-lg`, 16 px inside, no fill or shadow, 12 px apart (R15).
- Snippets three lines, two section links at most, the instant answer at 26 px.
- The panel follows the first result, in the source as on the screen: its lead picture full width at 5:2, the name, what it is, the English name, a city's cards and the credit (R12, R16).
- Every target 44 px (`--target`), including the result options button (`@media (pointer: coarse)`).
- The home's hero shrinks its padding; shortcuts are **(proposed)** three to a row so six fit in two even rows.
- Popups (Filter, result options, Settings) span the screen's width less 16 px on each side.

## Focus and keyboard

- A 2 px ring in `--focus` (#111111 on light, #EDEDED on dark, white on the home's picture), 2 px outside the element, on every focusable
  thing; the search field shows it on the whole field.
- Order follows reading order: skip link, mark, box, Settings, tabs, Ask Wasl, Filter, results, related searches,
  More results, footer.
- Keys: `/` focuses the box; `j` and `k` move between results; arrows, Enter and Escape in suggestions (the ARIA
  combobox); Escape closes Filter, the result options and the Settings panel and returns focus to their button.
- A menu (result options) is `role="menu"` with `menuitem`s, opens on Enter or Space, moves with the arrows and closes
  on Escape or Tab.

## Components added by this round (all proposed)

| Component | Where | Rules |
| --- | --- | --- |
| Result options | A 24 px button with the `ellipsis` icon at the end of each result's site line; a menu of Show more from the site, Show less from the site, Block the site, and "Saved on this device. Change it in Settings." | Stored on the device in the settings cookie scheme, never on Nour; a blocked site's results are hidden with one line saying how many and how to undo it; the menu is a `--raised` popup with a hairline, no shadow |
| Exact words | A third group in Filter, "Words": "Similar words too" (default: Nour's folding and stemming) or "Exact words only" (verbatim) | A link per choice like Time and Results in; no script needed |
| Ask Wasl | The word at the end of the tabs row, before Filter | Never automatic; hidden entirely by Settings, Ask Wasl, "Hide Ask Wasl" |
| Images | A tab after News when a picture index exists; a grid of equal 4:3 tiles, at least 11rem wide, the title (one line) and the site under each | The credit line says where the pictures are kept; each picture links to its article; pictures from Nour's origin, `loading="lazy"`, fixed size |
| Settings rows | One Settings page in sections: Language and appearance, Results (safe search; the sites you raised, lowered or blocked), Ask Wasl, Regional | A row is the label and hint at the start and the control at the end; checkboxes, not toggle pills; one Save; works without script |
| Regional | The last section of Settings, seven switches, every one off | Hijri date, prayer times on the home, Arabic caption on the picture of the day, regional outlets in Rising in the news, regional shortcuts, Gulf currencies and the pound, Arabic-Indic digits; a search that asks (prayer times, the Hijri date) answers either way |

## Findings in today's stylesheets

1. (Fixed 2026-12-11.) `h3` and `dl` have no margin reset (`nour.css` resets `h1`, `h2`, `p`, `ol`, `ul` only), so
   each Top stories row gets the browser's 1em (16 px) margins above and below its title, so the rows stand apart from
   the results around them.
2. (Fixed 2026-12-11.) A story with no summary ends its line with a lone " · " after the time (`page.ts`, the news
   snippet).
3. The home's shortcuts start at the page's edge under a centred hero (`home.css`, `.shortcuts`).
4. (Fixed 2026-12-11.) The panel's facts are "Label: value" runs that wrap mid-row ("Citizenship:" alone on a line in
   `nour-panel-desktop.jpg`); a two-column list keeps each value beside its label.
5. (Fixed 2026-12-11.) Sizes that are literals instead of tokens: 72 px thumbnails, 96 px panel picture, 48 and 40 px
   home name, 26 px phone answer, 1.5 Arabic title line height.
6. The home's brand background is two radial gradients and the picture's scrim is a linear one; gradients are on
   `docs/DESIGN.md`'s "Not allowed" list. The scrim keeps light text readable on a photograph and can stay. The gold
   is gone (2026-12-11, no Saqr colours in a product): the background is now the mark's black with a faint white glow.
7. On the English page an Arabic article's panel is headed by its Arabic title, with the English title as a note; the
   mockup heads it in the page's language and names the source ("Arabic Wikipedia").
