# Nour: interface principles

Nour follows Wasl's interface rules and writing voice: `docs/UI_PRINCIPLES.md` (twelve checkable rules: targets,
type, Arabic reading, line length, direction, motion, one primary action, streaming, contrast, rails, errors,
reflow) and `docs/VOICE.md` (answer first, plain words, the error pattern, the English and Arabic word list) in
`SaqrCorp/Wasl`. Sadim's `docs/DESIGN.md` (`SaqrCorp/SadimBrowser`) shares the same base. This page adds only what a
results page needs; where it disagrees with Wasl's two documents, they win and this page is corrected. Palette and
contrast: `SAQR_AGENT_INSTRUCTIONS.md` section 2.

This page holds the rules of each screen. What every screen is built from (type scale, spacing, colour tokens with
their measured contrast, icons, motion, density, states, right to left, phone, focus and keyboard) is
[`docs/design/SYSTEM.md`](design/SYSTEM.md), with the board of real products it was drawn from in `docs/design/board/`
and before and after mockups in `docs/design/mockups/`. The two are kept in step: a change to one is checked against
the other in the same commit.

## The feeling

A quiet page of results you can read in one pass. The query, ten results, and the way to the next step. Nothing that
competes with the results for attention.

## Not allowed ("AI slop")

As in Wasl (`.agents/memory/calm-chat-ui.md`, `no-glow-dots.md` there):

- Coloured side stripes on results, answers or notices.
- Pastel tinted boxes as decoration; the answer panel is a plain surface one step from the page.
- An icon on every line, or a generic icon standing in for a site. A result's mark is the site's own icon, copied once
  into Nour's assets (`scripts/favicons.py`), 18 px in a 30 px round hairline frame (the owner, 2026-12-11, in place of
  his earlier 16 px and bare; `docs/design/RESULTS.md`, R3); a site with none gets nothing, not a letter tile (the
  owner, 2026-12-11).
- Any Saqr Tech colour: gold `#DAA842` and its golds, Saqr ink `#14171D`, slate `#535B68` (the owner, 2026-12-11; Nour
  follows its black and white mark, `.agents/memory/product-colours.md`). Filled cards, rounded boxes and
  drop shadows around results, answers, panels or home modules; a popup is set apart by a hairline. Two cards are
  allowed by name, kept by the owner on 2026-12-11 (`docs/design/RESULTS.md`, R12, R15 and "The owner's decisions";
  `.agents/memory/results-panel-and-cards.md`): a result on a phone is a rounded card with a hairline and no fill or
  shadow, and a city's time and weather cards in the panel are the home's filled cards. A third was added on the
  owner's ask of 2026-12-12 for a livelier results page (`docs/research/INTERFACE.md`, I17): from 64rem the
  Wikipedia panel in the side column is one card with a hairline and `--radius-xl`, no fill or shadow ("The article
  panel" below). Ask Wasl's answer was a fourth on 2026-12-13 and is no longer one since its redesign the same day: a
  hairline under it ends it ("Ask Wasl" below). Nothing else on the results page is a card.
- Gradients, gradient text, glows, sparkles, pulsing dots, glass (a backdrop blur or a see-through card); the hero's
  scrim is one flat shade and its cards are solid (the owner's production bar, 2026-12-11; "Production bar" below).
- Pill-shaped buttons: a text button is a rounded rectangle (`--radius-sm`); only the search field and round icon
  buttons are fully round.
- Status-pill clutter: no "AI", "New", "Trending" or "Verified" badges.
- Uppercase eyebrows, emoji, dashed borders.

## Home

Decided 2026-12-10 on the owner's ask for a home that is "smart, dynamic and customizable"; the research, with 44
captures of other homes, is `docs/research/HOME_PAGES.md`. The box comes first and stays the largest thing on the
screen; everything else is the reader's day, and every part of it can be moved or hidden.

- **International by default** (the owner, 2026-12-11; `.agents/memory/international-defaults.md`): the same home for
  every reader, MENA readers included. The page's language follows the browser or the query; that is localisation.
  Each regional feature is a switch under Settings, "Regional" («إقليمي»), off until the reader turns it on, except the
  Hijri date, on by default since 2026-12-11 (round 3): prayer times, the Arabic caption on the picture of the day, regional outlets in Rising in the news, regional
  shortcuts, Gulf currencies and the Egyptian pound in exchange rates, and Arabic-Indic digits.
- **The banner (2026-12-13, the owner: "bring back the picture of the day as a rounded banner behind the Nour logo
  and the search bar"):** the Wikimedia Commons picture of the day fills a rounded block (`--radius-xl`, `--radius-lg`
  on a phone) set in from the page's edges, served from Nour (`/img/p/...`, 960 px by default, 500 and 1280 in its
  `srcset`, `sizes` 60vw on a phone and 100vw above). On it, centred, only the Nour mark and wordmark and the field
  ("The field" below); the picture's Info control sits in the banner's corner. Under the banner, on the page in the
  theme's own colours, the shortcut tiles, then the day: the time (am or pm), the Gregorian date, the Hijri date while
  its switch is on, and the weather of the reader's place with Change, side by side in one hairline section. Settings
  still offers plain or the mark's flat black. The full-bleed stage of 2026-12-12 (picture behind the whole first
  screen, a plate behind each group of words) is gone.
- **One shade over the picture:** `--plate`, `rgb(0 0 0 / 0.6)`, flat over the whole banner picture, no blur and no
  gradient. Its alpha is fixed because the picture changes daily and is not measured: `worker/test/home.test.ts`
  checks the white name and muted white at 4.5:1 or more, and the white focus ring at 3:1, over a pure white pixel
  under it. The field keeps its theme's colours; its focus ring is white on the banner.
- **No message, no cards (2026-12-13):** the home no longer says what Nour searches and keeps, and the Ask Wasl and
  Your sites cards are gone. About Nour says what Nour reads and keeps (`#reads`, privacy), the field's switch offers
  Ask Wasl, and Settings links Your sites. No greeting and no claim without a shipped artifact.
- **Shortcut tiles under the hero, then nothing else by default** (the owner's ask of 2026-12-11; "Shortcuts" below):
  the tiles are shown by default, and News («الأخبار») is a plain word with a chevron, no border, fill or pill, that
  toggles its module (`/home/save?act=show|hide&m=news`, a form, so it works without script); the chevron turns and
  `aria-expanded` is true while it is shown. News has no toggle while fewer than two stories are in, and Customize
  says so on Top stories. Every other module is hidden by default and Customize or Settings shows it.
- **Modules, in this order by default:** shortcuts (23 curated sites, 8 at most, each with its own icon served from
  Nour, centred under the box and no wider than it; by default Wikipedia, OpenStreetMap, Wiktionary, UN News, BBC and the Internet Archive in the page's
  language: well known, and run by non-profits or a public broadcaster), top stories (seven, the page's language,
  pictures first, one per outlet and one per event; every card the same shape, a story without a picture keeping
  the picture's place with its outlet's icon in it), rising in the news (words more international outlets put in
  today's headlines than in the two days before, never what people search for), weather (now, high and low, wind,
  four later hours; MET Norway credited; "Choose a city to see its weather" until one is chosen), exchange rates
  (the city's currency, the US dollar until a city or a currency is chosen, against four others: US dollar, euro,
  pound sterling, yen, yuan and Swiss franc by default, "for reference only", the source and date), On this day
  (four events, each a search on Nour) and the picture of the day. Since round 3 every module is hidden by default
(above); this is the order they take once shown. Prayer times (worked out on the
  Worker by the city's authority, the next one named and marked, the method named and "your mosque may differ by a
  few minutes") are a module only with their regional switch on. Wide modules take a
  row; the small ones share rows and fill them. No module has a box: a small muted heading and its content on the
  page. The shortcuts are tiles (below), and their heading is kept for screen readers only outside Customize.
- **A module whose source is down is left out**, never shown as an error. In Customize it shows "Not available right
  now" so it can still be moved or hidden.
- **Customize (`/?edit=1`, the word Customize at the top, not a pencil):** a dashed bar with More settings, Back to
  the default and Done; each module gets Move up, Move down and Hide (or Show) as plain links. With script they change
  the page in place and say so in a live region; without it each is a page load. Hidden modules stay in place, struck
  through, so they can be shown again.
- **Settings (`/home/settings`):** the same choices as one form with no script: sections (shown, and Up and Down
  buttons), background, city ("Where you are: the city your connection is in" by default, or any listed city), currency, shortcuts
  (`#shortcuts`: Most visited, My shortcuts or Hidden, then the curated sites that fill Most visited), and
  Regional (`#regional`): seven checkboxes, one a line, all off by default, and a line saying a search for the Hijri
  date answers it either way. The search Settings page (`/settings`) links to it.
- **Saved in one cookie** (`nour_home`) on the device, nothing for the defaults; no account. The hidden list is
  written whenever it differs from the default (`h:` with nothing after it means every module shown); `r:` lists the
  regional switches turned on, only when there is one; `t:y` means My shortcuts (Most visited, the default, writes
  nothing). A cookie saved before 2026-12-11 that lists `sh` among the hidden modules keeps the tiles hidden, as its
  reader chose then; Settings shows them again.
- **The field** is the results page's (below, "The field"); on the home it sits on the banner under the name and takes
  focus on load.
- **No** autoplay, carousels that move by themselves, counters, "breaking" banners, popularity of searches, or
  ads in the hero.

### Shortcuts

Decided 2026-12-11 on the owner's ask for shortcut tiles on the home, as a browser's new tab has them. This reverses
round 3's "nothing below the hero by default" for the tiles alone. Research: `docs/design/shortcuts/RESEARCH.md`, with
captures in `docs/design/shortcuts/research/`.

| | Chrome's new tab | Edge's new tab | Brave's new tab | DuckDuckGo's browser | Nour |
| --- | --- | --- | --- | --- | --- |
| Tile | 112 px wide, 48 px circle, 24 px icon, 13 px name on one line | 50 px rounded square, 24 px icon | 56 px rounded square | 64 px icon | 112 px wide, 48 px circle, 20 px icon, one-line name |
| Lists | My shortcuts (10) or Most visited (8), or hidden | Quick links: off, 1 row or 2 rows | Favorites or Frequently Visited | Favorites only | My shortcuts (10) or Most visited (8), or hidden |
| Editing | Name and URL dialog, Cancel and Done; Remove with Undo for 10 s; drag | Menu on hover | Undo for 4 s | Edited as bookmarks; hover scales to 1.08x | Name and URL dialog, Cancel and Done; Remove with Undo for 10 s or Ctrl+Z; Delete; drag with a mouse or pen; Shift with an arrow |

None of the four search engines' own home pages shows tiles (Google, Bing, Brave Search, DuckDuckGo: captured in the
research folder); browsers draw them on the new tab. Nour is a home people open, so it takes the new tab's pattern.

- **Where:** since 2026-12-13 on the page right under the banner, in one centred row as wide as its tiles (from
  2026-12-12 to 2026-12-13 on the stage, on a shade); a row wider than the window (on a phone, after about three and
  a half tiles) scrolls sideways,
  the next tile showing at the edge, and the page itself never scrolls sideways (390 px measured in both languages).
  Add is hidden at ten, as Google hides it. In Customize they stay in the module list with Move and Hide like any
  module. Before, they were five to a row (four on a phone) in two rows under the hero.
- **Most visited** (the default): the sites the reader opens from Nour (a result, a story, the panel or a tile),
  counted in this browser only (`localStorage` `nour.visits`, a score that halves each week without a visit, 60 sites
  at most), filled with the curated defaults while there are fewer than eight. Nour's own pages are never counted, nor
  a name reserved for examples or tests (`example.com`, `.test`, `.invalid`, `localhost`: RFC 2606 and RFC 6761),
  and one already counted is not shown; `worker/test/home.test.ts` holds the curated list to the same rule.
- **My shortcuts:** the reader's own list, up to ten, in `localStorage` `nour.tiles`; without script, the curated
  sites chosen in Settings. The first change to a tile in Most visited makes the shown tiles the reader's own and
  says so ("Your shortcuts are now My shortcuts, so this change stays"), as Chrome does.
- **Editing:** each tile has an ellipsis button that fades in on hover or focus (on a touch screen a long press opens
  Edit). Add shortcut is the last tile; without script it opens Settings at `#shortcuts`. Remove shows a toast with
  Undo for 10 seconds, as Chrome's. Every change is announced in a live region.
- **Letter tiles:** a site Nour holds no icon for shows its first letter in ink on the same neutral circle, never a
  per-site colour. `[CONFIRM]` This is the one place Nour draws a lettermark: the owner ruled them out for results
  (2026-12-11, "Not allowed" above), and a tile without anything in its circle reads as broken. Recommended: keep the
  letter on tiles only.
- **Icons:** every curated site has its own icon from `scripts/favicons.py`. BBC's icons up to 57 px (and bbc.com's
  at every size) are three empty boxes, which read as "..." beside a name, so both BBC sites are drawn from
  bbc.co.uk's largest touch icon, cut to the mark, and show the letters.
- **Boards:** taken from a clean profile (a fresh browser context, nothing seeded), with every change made through
  the page (`docs/design/shortcuts/tiles.jpg`).
- **Privacy:** neither list leaves the browser; the server learns only the mode (`t:y` in `nour_home`). A private
  window forgets both lists when it closes. Icons come from Nour (`/favicons/`), so a site learns nothing until it is
  opened.

## Results page

Rebuilt on 2026-12-10 (second round) from `docs/research/RESULTS_PAGES.md`, whose section names `worker/src/page.ts`
cites. First designed the same day after the owner's concept (`docs/design/results-en.svg`, see "Concepts") in Wasl's visual
language: tonal surfaces and no dividing lines, black and white the only colours, as Nour's mark (gold removed 2026-12-11), ink
primary buttons, 44 px targets, logical properties only. Calmed the same night after the owner's review against
real engines (2026-12-10): no pills or badges anywhere on the page, a title in link colour as the strongest element,
two-line snippets, tabs as underlined words, plain links for sections and related searches, "More results" at the end.

- **Header.** The mark and name, the search box (the home's box since round 10: 52 px, rounded, a hairline border on
  the raised surface, an ink Search button, ink ring on focus, Clear) and one Settings control (a gear drawn from
  `/gear.svg` as a mask, named for screen readers) on one row; the tabs and the tools on a second row under
  the box, where the results start (`RESULTS_PAGES.md`, "Where settings live"). From 46rem that row is exactly as
  wide as the results column under it (the grid `"brand search . tools" / ". tabs . ."`), the tabs at its start and
  the tools at its end, as engines line their tools up with the results (Google pads its row "so that search results
  line up with the placement of text in the search bar", 9to5google, 2022-04-19, read 2026-12-13). On a phone the
  tabs are one line and the tools wrap onto the next. Tabs are words only in every width,
  as every captured engine's are ("Tabs"), the current one in weight over a 3 px ink underline, never a filled pill.
  The tools replace the row of chips of 2026-12-12 ("Tools" below; the owner, 2026-12-13: the bar was confusing).
  From 46rem the header sticks to the top
  while the page scrolls (`position: sticky`, no script, no animation), with a hairline under it, and every element
  on the page keeps a 9rem scroll margin, so a jump to an anchor clears the header while focus, Escape from a popup
  and typing in the box never scroll the page (`RESULTS.md`, R17; a scroll padding on `html` did); on a phone it scrolls
  away, as a 150 px header would take a fifth of the
  screen (`RESULTS.md`, R14).
- **The field** (2026-12-12; `docs/research/INTERFACE.md`, I6 to I13; the results page's simplified 2026-12-13). One
  surface (`.search-shell`), 52 px (`--field`), `--radius-xl`, a 3:1 edge (`--edge`) that turns ink on hover and takes
  the focus ring while anything in it has focus. On the results page it holds three things only: the input ("Search
  Nour", «ابحث في نور»), a Clear button (shown by `nour.js` only while there is text; 44 px target) and the ink Search
  button. The mark is already beside it in the header and Ask Wasl is a tab and a card, so the field carries no mark
  and no mode switch there (the owner, 2026-12-13: one clear field). The home keeps the mode switch before the Search
  button, and no mark inside the field either: the logo sits right above it (the owner, 2026-12-13).
  An empty field takes the page's direction (an empty `dir="auto"` field is left to right in browsers); typed text
  sets its own.
  - **Search or Ask Wasl (I7), on the home:** a `<fieldset>` of two radios drawn as a segmented control, "Search" and "Ask Wasl"
    («ابحث»، «اسأل وصل»), Search in words only and Ask Wasl with its icon (one magnifier on the field: the submit
    button's, the owner, 2026-12-13); Search is chosen on every load, and the switch only chooses what Enter
    does, it never sends by itself. Ask Wasl turns the placeholder to "Ask Wasl a question" («اطرح سؤالك على وصل»).
    Sent with Ask Wasl chosen, `/search?mode=ask` redirects to `/ask` (`worker/src/app.ts`), so it works without
    script; with script the Search radio is disabled on submit, so a plain search's address carries no `mode`. It is
    drawn while Wasl is on or in link mode (`askable` in `worker/src/page.ts`), and never once the reader hides Wasl
    (`ai=0` or `nour_ai=off`). On a phone Ask Wasl's word is hidden and its icon stays, named; Search keeps its word.
  - **Keys (I8, I13):** Alt+Enter (Option+Enter on a Mac) sends the text to Ask Wasl from the field or any
    suggestion. Tested in Chromium only; `[CONFIRM]` that Firefox and Safari leave the key to the page. Escape closes
    the list, a second Escape clears the field.
- **Suggestions (I9 to I13)** hang inside the field's surface under a hairline, so the list and the field are one
  shape, never a floating card. Recent searches first (a clock, and a cross named "Remove from recent searches"; also
  Shift+Delete), then Nour's suggestions with the typed part plain and the completion bold, matched on folded text
  (never a title with an adult or self-harm term, at any safe search level: `worker/src/adultTerms.ts` and `suggestable`
  in `safe.ts`, 2026-12-13; Saqr Tech's own names first when typed whole, "Sadim" and «سديم» with «متصفح سديم»,
  `worker/src/ownNames.ts`);
  while Wasl can be asked, an Ask Wasl row last ("Ask Wasl: <text>" with an "Alt+Enter" hint). A muted foot says what
  Shift+Delete does. The list keeps the APG combobox (`aria-activedescendant`, Down Arrow in, nothing chosen until
  the reader moves). Its rules are `suggest.css`, linked by `nour.js` when it starts, since only the script draws it;
  the list waits for the file, so it never shows unstyled.
- **Tools** (2026-12-13, in place of the chips of I14 and I15): at the end of the tabs' row, Time (`recent`), Results
  in (`lang`: any, Arabic, English; there is no country, as Nour has no country index) and Verbatim (`verbatim=1`), each
  a parameter Nour reads. They are as quiet as the tabs: muted words with a chevron, no edge or fill, a value off its
  default in ink and weight (`data-on`), named for screen readers as "Time: Past week". Time and Results in open a
  `<details>` list of words, the current one in weight with an ink rule at its start, so they work without script;
  `nour.js` closes the others and closes on Escape or a click elsewhere. Verbatim is a link that turns it on or off,
  with a check icon while on. Targets are 44 px. Safe search left the row: it is a setting, in Settings behind the
  gear one control away, as engines keep it. Not on Images.
- **Two columns from 64rem:** results (`--column`, 40.75rem, 652 px: 50 to 75 characters a line) and a side
  column with the Wikipedia panel. From 46rem the box, the tabs and the results start at x 160 (`--brand-col`
  7.5rem plus the gutters), as Google (x 163, 652 wide), Bing (x 160, 648) and Kagi (x 160, 680) do at 1440
  (`RESULTS.md`, R13). Below 64rem the panel follows the first result (the owner, 2026-12-11; `RESULTS.md`, R16): its
  picture alone, full width and low (5:2), the name, what it is, the English name, a city's cards and the credit. The
  lead, "More about", the facts and "See also" are left to the first result, which is often the same article. The
  page's source has the same order as the screen (the first result, the panel, the rest), so a screen reader and the
  keyboard meet the panel where it is seen; from 64rem one grid puts it in the side column, with no `order`. Never
  above the results: on the 13 captured states with a panel the first result is at y 256 to 430 of 844 on a phone (it
  was 603 to 787 with the panel first).
- **A result** ("One result"; compared with Google, Bing, Kagi, Brave and DuckDuckGo in `docs/design/RESULTS.md`): a
  one-line head of the site's icon in its round frame (none when it has none), the site's name at 14 px in ink, its
  address at 12 px, muted, as a breadcrumb (2026-12-12, I16: the host, then up to two path segments after " › ",
  unescaped, a segment equal to the title left out and a long one cut at a word; left to right and isolated, an
  Arabic segment in its own `<bdi>`), and Site options' "…" right after them; then the title, then the date, " · "
  and the snippet, then one muted line for the other outlets. The title is the
  strongest thing in a result, as on every engine: 24 px (`--text-title` 1.5rem; R11), regular weight, in link
  colour, with a visited colour. On a phone each result is a card: 16 px inside, a hairline border, `--radius-lg`, no
  fill or shadow, 12 px apart (R15). A story or an article with a picture shows a 72 px square
  thumbnail at the reading end; the article in the panel shows its picture there only. Under the first result, only
  when it is the Wikipedia article whose title is the query, up to four of its sections as small muted links in a row
  (two on a phone, one line). Matched words in bold weight in the snippet, never colour or italics; a title is one
  colour.
- **Link colour.** Ink, `--link: var(--text)`, set once in `:root` (the owner, 2026-12-11: no Saqr colours in Nour). One one-line switch, kept in step in both themes: `var(--link-blue)`
  (`#1D4ED8` on white, 6.70:1; `#8AB4F8` on the dark page). `[CONFIRM]` Blue is off-brand under
  SAQR_AGENT_INSTRUCTIONS.md §2.1; ink is the default until the owner chooses. Visited `--link-visited`, grey
  `#575757` (7.23:1) and `#A9A9A9` on dark (7.55:1), reads as "seen" without a second hue.
- **Snippets** are clamped to two lines on a wide screen and three on a phone, at body size and in ink (R11): 16 px
  at 1.6 in English, Arabic 17 px at 1.7 (Wasl's `docs/UI_PRINCIPLES.md` rule 3 size, a little tighter than its
  1.8, since a snippet is two lines read at a glance); 18.9:1 on white and about 15:1 on the dark page, as Google
  sets its snippets in near ink. The 24 px title stays 1.5 times the English snippet and 1.41 times the Arabic. The
  page carries 220 characters of one, cut at a word (`SNIPPET_SHOWN`). Results are 24 px apart; at 1440 by 900,
  three results fit above the fold.
  Addresses in links and breadcrumbs are unescaped (`readable` in `worker/src/page.ts`), so Arabic paths read as
  Arabic.
- **Meta line, plain text only** (the owner, 2026-12-10: "make them normal plain text greyed out or remove them"):
  the time opens a news snippet ("3 hours ago", «قبل 3 ساعات», the date after a day), and "Also in" with the other
  outlets when one story from several was collapsed into this one (`alsoFrom`), so no outlet is hidden without its
  name. No shape, background or border.
- **The results' language** is said once, first in the results column above everything else (2026-12-13; it was in
  the tabs' row; `RESULTS.md`, R8), when any result is not in the page's language: "Showing
  results in Arabic" when all are, "Some results are in Arabic" otherwise («النتائج بالإنجليزية», «بعض النتائج
  بالإنجليزية»); never a label on each result (the owner, 2026-12-11).
- **Across languages** (2026-12-11, `inEnglish` and `panelEnglish` in `worker/src/page.ts`), from Arabic
  Wikipedia's language links only, never a translation: on the English page an Arabic article with an English
  counterpart carries one small muted line under its title, "In English: Giza pyramid complex", the label in the
  page's direction and the title isolated in its own, so neither reorders the other inside the Arabic result; not on
  the Arabic page, not for a title already in Latin letters, and not on the panel's article. The panel names its
  article's English title once («بالإنجليزية: Great Pyramid of Giza»); for an Arabic query whose results may be in
  English (results language Any or English), that title is a plain ink link to en.wikipedia.org. The page names an
  English title in one place only: no second line under the first result. The language line above the list stays
  once per page. No badge, flag or icon for either. The panel follows the page's language (2026-12-13, from Sadim's
  side: "weather" on the English page drew the Arabic article «طقس»): for a query not in Arabic on the English page,
  an Arabic article is drawn in English (`panelInEnglish` in `worker/src/page.ts`): its English title linked to English
  Wikipedia, Wikidata's English description and facts, "In Arabic: طقس" on one labelled line, "More about Weather",
  and no Arabic lead or "See also"; with no English title there is no panel. On the Arabic page an English article
  from R2 gives way to the Arabic article whose English title it is, when the search found it (`panelInPageLang` in
  `worker/src/search.ts`). An Arabic query keeps its Arabic article on either page.
- **Attribution.** Wikipedia's licence is no longer a label on every result. CC BY-SA 4.0 §3(a)(1) asks for the
  authors, a licence notice and a link to the licence, and §3(a)(2) lets them be given "in any reasonable manner
  based on the medium", including "by providing a URI or hyperlink to a resource that includes the required
  information" (https://creativecommons.org/licenses/by-sa/4.0/legalcode.en). Wikipedia's own guidance names a link
  to the article as enough for the authors (https://en.wikipedia.org/wiki/Wikipedia:Reusing_Wikipedia_content,
  "Attribution"). So each result links to its article, the panel keeps its full credit line, and a page that shows
  Wikipedia text ends with one muted footer line: "Wikipedia's text is shared under CC BY-SA 4.0", linked.
- **Instant answers** are plain on the page, no box or icon: the question in small muted text ("120 × 3.5 =", with
  its note after " · "), then the answer large. An answer with more under it adds, still without a box: items on one
  line (the day's five prayer times, the next one in bold; the weather's next hours), a word's senses as a numbered
  list, and one muted source line with its links (the rates' date and "for reference only", the prayer method and
  "your mosque may differ by a few minutes", MET Norway or Wiktionary with its licence). Their styles are in
  `answers.css`, linked only on such a page. Both keep the line in the page's direction and isolate the expression
  (`<bdi>`, left to right when it has no Arabic letters), so a sum is never reordered by the bidirectional algorithm.
- **Top stories.** On the first page of All, when two or more news items are on it, up to three leave the list for
  a row of picture cards under a "Top stories" heading (`RESULTS.md`, R7): a 16:9 picture, or the outlet's icon in
  its place, then the outlet with its icon, the headline at 16 px in three lines at most, and the time; one link per
  card and no box, border, shadow or button. On a phone the row scrolls and snaps, the next card showing. Nothing
  moves by itself and there are no buttons. The owner kept the cards on 2026-12-11, in place of his earlier three
  plain rows. A followed story's headline turns grey, as a result's title does. A query that asks for news (`newsIntent`: news words, prices, rates,
  weather, tomorrow) opens with them; any other shows the first two results first. One news item stays in the list.
- **Pictures** come from Nour's own origin (`/img/...`), never from the outlet in the reader's browser; a picture that
  fails is hidden by its empty `alt`, and the page never waits for one (`loading="lazy"`, a fixed size); the panel's
  lead alone is not lazy, as it is the first screen's largest picture.
- **The article panel** (Wikipedia). From 64rem it is one card (2026-12-12, I17: a hairline, `--radius-xl`, no fill
  or shadow), its parts divided by hairlines: the pictures edge to edge at the top, the name with Wikidata's
  description and the English name, About (the lead, "More about X"), Details (the facts), See also, and the credit.
  Each part's heading is small and muted. Below 64rem it keeps R16's short form after the first result, with no card,
  About and Details left to the first result. Before 2026-12-12 it had no box (round 10, `RESULTS.md`, R12). In order:
  its pictures first, the lead at 500 px from Commons (`/img/w/<id>/500`, else the
  stored 330 px thumbnail) beside two more Commons pictures of the subject, lazy and cropped to their cells, when
  Commons has two (the strip of pictures is then left out of the page); the title (`--text-panel`, 1.75rem),
  Wikidata's one-line description in the page's language and the English title; for a city the query names
  (`cityTitled`: its own Arabic or English name, never a country for its capital) the home's time card and, with
  `INSTANT_WEATHER` on and MET answering, its weather card, dark and stacked (`cards.css`); the lead clamped to three
  lines; "More about X" to the article; up to four facts as small
  plain rows, "Label: value" (born and died each joined to their place); then one small credit line: "Wikipedia,
  CC BY-SA 4.0 · Wikidata (CC0) · Image: author, licence", the image linking to its file page and "Public domain" in
  the page's language («ملكية عامة»). The picture's credit moves to a line of its own as one unit rather than break
  between its parts; it is never cut, since that would drop attribution. Wasl's answers stay
  behind "Ask Wasl" (below), off until the owner sets its key.
- **Related searches** ("Related searches", «عمليات بحث ذات صلة»; decided 2026-12-11): up to eight plain links in
  two columns after the last result and before More results, in the titles' own direction. Nour keeps no query log,
  so the label never says what people search for ("People also search for" would be a claim with nothing behind
  it); each link comes from the page or the index (`worker/src/related.ts`): the articles the panel's article links
  to in its lead (up to four first), titles among the matches that carry the query's main words (up to three), and
  subjects that several outlets' headlines named in the last day, when they name an article (up to two). Never the
  query again or a spelling one letter away, never a title already on the page, never a title with an explicit or
  self-harm word, whatever the safe search setting.
- **See also** («انظر أيضًا»): on a wide screen, the panel shows the first four of its article's lead links under the
  facts, in the facts' small type; the list after the results then hides those four, so each shows once (and hides
  itself when it has no other). On a narrow screen the panel is not shown and the list keeps all of them.
- **Tabs** are kinds of result, as engines' are, not sources: All, Wasl, News and Images («الكل»، «وصل»،
  «الأخبار»، «الصور»), in that order. Wasl is there only while Ask Wasl is on and not hidden (below). Wikipedia is
  part of All (decided 2026-12-10 after the owner's review); `type=wiki` still answers old links and the API, and
  shows its tab only while it is the current one. Images (`type=images`, 2026-12-11) was left out while the
  shards' lead pictures were its only source; it shows free files from Wikimedia Commons first, searched live and kept
  a day, then those lead pictures and the stories' (see "Images"). The owner chose to ship it this way, after All and
  News, without waiting for a Commons picture index (decided 2026-12-11). It has no tools: Commons has no dates and its
  pictures no language. The API does not offer it.
- **Images** (`worker/src/gallery.ts`, styles in `pictures.css` and `images.css`, linked only where pictures show, so
  every other page keeps its byte budget). Sources in order: free files from Wikimedia Commons (one search a day per
  query and page language; for an Arabic query that names a Wikipedia article, the article's English title, since
  Commons describes most files in English and «الأهرامات» alone finds a football club's kits), then the lead pictures
  of the query's articles, then its stories' pictures, each shown once. Photographs come before figures (SVG, and
  files whose name or category says map, plan, diagram, drawing, chart, render, geometry or art, and no camera
  category does not say it is a photograph: `isFigure`) unless the query asks for one ("giza map", «خريطة الأهرامات»):
  «الأهرامات» showed the Giza site plans before its photographs (owner's review, 2026-12-11). Only free files: a
  Commons file is kept when its own licence fields name CC0, public domain, CC BY, CC BY-SA or GFDL, and only JPEG,
  PNG, WebP, GIF or SVG drawn as PNG. Every picture comes from Nour's origin (`/img/c/...` on upload.wikimedia.org
  only), so the reader's browser never asks Wikimedia.
  - **Justified rows without script:** each picture carries its aspect ratio as a class (`g5` to `g30`, worked out on
    the server); a row's pictures share one height and fill the width at any screen size (9 to 10 rem tall, 6.5 on a
    phone). A picture alone on its row grows at most to 1.6 times its width. Under each, one small muted line: the
    caption shortened, and for a story's picture only, its site (left out when the picture is narrow); a Commons or
    Wikipedia picture shows no host, since the viewer credits its author and licence. On an Arabic page the caption
    is the file's Arabic description from Commons when it has one (`ImageDescription` in Arabic, read with
    `iiextmetadatamultilang`), else its English title. Pictures have a 4 px radius and nothing
    else: no box, shadow or card.
  - **The viewer:** with script, a picture opens a panel beside the grid (after the picture's row on a phone) with the
    larger picture, its title, author and licence (linked to its text) and "Open the file page" («افتح صفحة الملف»); a
    story's picture says "Rights held by the outlet" («الحقوق محفوظة للموقع») and opens the story. Escape or Close
    shuts it (Close is the search field's clear button: the plain `x` icon, no ring or border) and returns focus to
    the picture. Without script each picture is a link to its file page, which carries the same credit; a line under
    the grid says so and links the credits on About.
  - **The strip on All:** one row of photographs (six at most, three on a phone) after the third result, with
    "More images" («مزيد من الصور») to the tab, only when the first result is the Wikipedia article the query names,
    with a lead picture, and its Wikidata facts make it a person (born, died), a place (located in, capital,
    population) or a built work (architect), and not an organisation (headquarters, founder, league, ground, coach).
    Never on a news query, a how-to, gold, a sum, a corrected spelling, a filtered or later page. On the 40 test
    queries it shows on 14 (the pyramids, Naguib Mahfouz, Umm Kulthum, Ibn Khaldun, the Grand Egyptian Museum, Gaza,
    the Cairo metro), and not on the Egyptian league, the central bank or Cairo University.
    Its pictures' aspect ratios add up to at most six, so the row stays about 110 px tall; each links to its file
    page with author and licence as its tooltip. The page waits for Commons at most 1.2 s, then goes without it.
- **Filters** are the tools ("Tools" above, 2026-12-13; chips on 2026-12-12, a single Filter disclosure before): time
  (Any time, Past day, Past week, Past month), results language (Any language, Arabic, English), and Verbatim («حرفيًا»,
  `verbatim=1`), which searches the words as typed, with no spelling correction, stems or other word forms; pressed
  again it turns off. Quotes, `-word` and `site:` work with or without Verbatim (`worker/src/operators.ts`).
- **Site controls** (2026-12-11, `worker/src/sites.ts`). Each result's head ends in one quiet Saqr Icons ellipsis,
  right after the host (`RESULTS.md`, R2), a `<details>` named "Site options" («خيارات الموقع») by its title, which
  screen readers read and which shows as its tooltip: its 44 px square target
  is kept off the line's height by a negative margin, and its panel holds three buttons, Block, Raise and Lower («حظر»، «تقديم»، «تأخير»), the current one in
  weight with a rule at its start (`aria-pressed`); pressing it again takes the choice back. The buttons belong to one
  form per page that posts to `/search/sites` and comes back to the same search, so it works without script. The
  choice is the site's registrable host (`www.youm7.com` is `youm7.com`). Blocked results leave the page, and one
  muted line above the list says so: "1 result from a site you blocked is hidden · Show" («أُخفيت نتيجة واحدة من موقع
  حظرته · اعرضها»), Show keeping them for this search only. Raise and Lower move a result a few places inside its
  band, never above a better band. Your sites (`/search/sites`, linked from Settings) lists each choice with Remove.
  Top stories carry no Site options, to keep the page under its byte budget; a blocked outlet's stories still leave
  them. No icon, pill or badge marks a raised or lowered site.
- **Settings** (`/settings`; redrawn 2026-12-12 as a menu, I19): grouped rows, each with a Saqr icon and a label,
  hairlines between the groups: Nour's language (Arabic or English), Appearance (device, light, dark), Safe search
  (strict, moderate, off, with one line on what each hides), Answers by Wasl («إجابات وصل»: Show or Hide) while Wasl
  can be asked, then two rows that lead on, Your sites (the `nour_sites` cookie is sent to `/search` only, so the list
  lives at `/search/sites`) and Home and regional features (`/home/settings`). Each choice is a segmented control of
  radios. Without script it is a page with Save, a GET to `/settings/save`, which sets the cookies and goes back. With
  script the gear opens the same form as a rounded menu anchored to the gear and kept inside the window (`--pop-top`,
  `--pop-end`, right to left aware): a choice applies at once and focus stays in the menu, Tab stays inside, and
  Escape, the close button or a click outside closes it and returns focus to the gear. Its rules are `menu.css`,
  linked by the page itself and by `nour.js` on the first open (waited for, so the menu never shows unstyled), so a
  results page does not carry them.
- **Safe search:** Strict, Moderate (default), Off, kept in the `nour_safe` cookie by the settings. A word list over
  titles (Moderate) or titles and snippets (Strict) in `worker/src/safe.ts` (`[CONFIRM]` the list). Pictures have no
  classifier: at Moderate and Strict a Commons file whose title or categories name nudity is left out, and a picture's
  title and description go through the same lists, with no exception for a query that asks; Off shows every free
  picture.
- **Spelling.** When no top result is the query's own title, the query is corrected one slip at a time
  (`worker/src/spell.ts`): Arabic hamza seats, ى typed ا, the letters Arabic writers swap, neighbouring keys on the
  Arabic keyboard, two letters swapped, a letter doubled, dropped or missing, a space dropped or added; English one
  edit away against the English titles the shards carry; Franco-Arabic («masr», «el ahly», «3arabi») read as Arabic
  only when that names an article or common words. In a query of several words one word is corrected and the others
  stay as typed. With no results, the page searches the correction and says "Showing results for X. Search instead for
  Y"; with weak results, "Did you mean X?". A query that is a title, a redirect or an English title is never
  corrected. The correction is the whole query, as written in the article's title where it has one («اهرامات الجيزة»,
  "how to make koshary"). `spell=0` keeps the query as typed.
- **Instant answers** above the results, only when the whole query is read exactly; any other query gets none. With no
  request: a sum (percentages, powers, brackets, «زائد», «ناقص», «في», «على», «أس», either digit system), a unit
  conversion, today's date in the reader's city (the Hijri date beside it when the query names it, such as «التاريخ
  الهجري» or "hijri date", or the reader turned it on), a date turned between Hijri and Gregorian (Umm al-Qura), the
  time in a city or country, the day's prayer times in a city or the reader's. From the home's exchange-api copy:
  currency ("100 usd to egp", «١٠٠ دولار بالجنيه»). Built and off until the owner accepts the terms (`[CONFIRM]`): the
  weather («طقس القاهرة», MET Norway) and a word's definitions ("define X", «معنى كلمة X», English Wiktionary).
- **Suggestions while typing** from Wikipedia titles (`/api/v1/suggest`), as an ARIA combobox and listbox: arrows,
  Enter, Escape. Keys: `/` focuses the box, `j` and `k` move between results.
- **More results** («نتائج أخرى») ends the list, as engines end theirs, with Previous page after the first page; no
  numbered pages, which promised a count Nour does not know.
- **Not covered:** "No results for X", what Nour covers, tips (check the spelling, try any language or News). Never an
  empty page, never another engine's name.
- **Without script** everything works but suggestions, keys and the picture viewer: the page has one deferred
  script, `nour.js` (41 KB as written, 12 KB compressed, with the home's shortcut tiles), and no blocking one.

### Results in the other language

Decided 2026-12-11 on the owner's complaint that an Arabic result on the English page (and an English one on the
Arabic page) flipped its whole block, so the column zig-zagged. Research: `docs/design/mixed/RESEARCH.md`, captures
in `docs/design/mixed/research/`.

- **What engines do:** Google and Bing keep every result in the interface's layout, with a foreign title and snippet
  at the interface's start edge. Google wraps the foreign text in an inline element with `dir` and `lang`; Bing marks
  little up, and its punctuation lands on the wrong side. No engine groups or labels results by language; Google adds
  "Translate this page" only.
- **What the W3C says:** set direction on the inline run, not on a block that should keep the page's alignment
  ("Inline markup and bidirectional text in HTML", https://www.w3.org/International/articles/inline-bidi-markup/), and
  keep `dir` on structure for structure ("Structural markup and right-to-left text in HTML",
  https://www.w3.org/International/questions/qa-html-dir). `dir="auto"` guesses from the first strong letter, so it
  misreads a snippet that starts "Dec 5 ·" before Arabic words; Nour knows each result's language on the server and
  writes it.
- **Structure follows the page:** the site row (icon, name, host, Site options), the title's edge, the thumbnail and
  the column keep the page's direction. Only the title and snippet text carry `lang` and `dir` (`textRun` in
  `worker/src/page.ts`), each an isolated run, so brackets, numbers and dates inside it are not reordered by the page
  around it. The same holds for top stories, the panel, related searches, suggestions and the Wasl tab's sources.
- **The page's edge:** a run in the other language starts at the page's start edge (`text-align: left`, and `right`
  under `:root[dir="rtl"]`). CSS's `text-align: match-parent` would say this in one line, but Chromium 149 supports
  only `-webkit-match-parent`.
- **Order:** results in the page's language first; the other language follows as one group after one quiet line,
  "Results in Arabic" («نتائج بالإنجليزية»). A result in the other language keeps its place only when it is clearly the
  better match (a better relevance band, `groupByLanguage` in `worker/src/search.ts`), and an Arabic query prefers
  Arabic on either page. With a results language chosen in its chip there is nothing to group. The API gives the same
  (`hl`, `prefer`, `other_lang_from`; `docs/ARCHITECTURE.md` section 7).
- **The Wasl tab:** each source link carries its own `lang` and `dir`; the answer keeps the answer's language and
  direction, since it is one text written in one language.

### Search tips, Copy link and a new tab

Added 2026-12-13 from readers' complaints about other engines (`docs/research/ENGINE_FEEDBACK.md`, rules E6 to E8,
E15 and E16).

- **Search tips:** one closed disclosure under the pager, "Search tips" («نصائح للبحث»), plain muted words with no box.
  It opens without script (`<details>`) to a list of the operators with what each does: quotes, `-word`, `site:`,
  `-site:` and `lang:`. Each example is an isolated run in the direction it is typed in the box (`-site:bbc.com` left to
  right, «-كلمة» right to left with its minus on the right), Latin examples in monospace, Arabic ones in the page's
  face, since a monospace fallback spaces Arabic letters apart. Each language writes its own example (the Arabic list says `lang:en`, the English one
  `lang:ar`). Under the results rather than beside the box, so the header and the first screen do not change.
- **Copy link:** with script and a clipboard, each result's Site options gains a "Copy link" («نسخ الرابط») button after
  Block, Raise and Lower. It copies the result's own address, the one its title links to (Nour adds no redirect), says
  "Link copied" in the button for two seconds and once to a screen reader through a status line. Without script or a
  clipboard there is no button, rather than one that does nothing.
- **Open results in a new tab:** a Settings row, "Open results" («فتح النتائج»): In this tab (the default) or In a new
  tab, kept in the `nour_newtab` cookie. With it on, result titles, top stories and the panel's title carry
  `target="_blank" rel="noopener"`; nothing else changes. Off by default, never forced.
- **An index that did not answer:** when news or Wikipedia failed, missed its deadline or sits behind an open breaker
  while the other answered (`docs/ARCHITECTURE.md`, section 5, "The query pipeline"), one muted line above the results says which, and that the results are from the other only, with
  Try again to the same address. It is a status line (`role="status"`), not an error page.

## Header, theme and icons

- The language is the `hl` parameter, else the `nour_hl` cookie the settings set, else the browser's; the home names
  the other language at the top, beside Customize and Settings. The theme is a cookie the settings set;
  without one the page follows the system. Neither needs script.
- Interface icons are Saqr Icons only (`docs/ICON-LICENSES.md`, 39 in `scripts/sync-icons.mjs`); a site's icon beside
  a result is the site's own. Each page draws an icon's
  paths once, in a hidden sprite (`iconSprite` in `worker/src/html.ts`), and uses it with `<use href="#i-name">`,
  which keeps a results page under its weight budget.
- Type: IBM Plex Sans Arabic and Sora (Wasl's), served by Nour, `font-display: swap`. Arabic reading text 17 px at
  line height 1.8.
- The footer says how fresh the index is, links About («عن نور», `/about`: what Nour searches and every credit,
  fonts, icons and sources with their licences) and, when the page shows Wikipedia text, its licence.

## Link previews, the browser and installing

From `docs/research/META.md`, section 4.

- **Preview pictures** (`worker/public/og/`, made by `scripts/og-images.mjs`): 1200 by 630, the mark's black `#000000`,
  the white mark and the name, one white element (a rule under the name on the home card, the search box's ring on
  the results card), the line «ابحث في ويكيبيديا والأخبار» / "Search Wikipedia and the news" (`tagline`), and «من صقر تك» / "By Saqr Tech". The
  Arabic card runs right to left in IBM Plex Sans Arabic, the English one left to right in Sora. The results card shows
  «نتائج البحث» / "Search results" over the search box; the query is in the preview's title ("Results for X | Nour"),
  so one picture serves every query. No gradient, glow or badge.
- **Browser colour:** theme-color is the page background, white in light and `#181818` in dark.
- **Installed app:** the manifest in the page's language, the dark tile as its icon (the same as
  `apple-touch-icon.png`) and the mark inside the maskable safe zone, black `#000000` as theme and background.

## Sponsored results

Built and off until a real campaign (`docs/MONETIZATION.md`; research: `docs/research/ADS.md`).

- At most one a page, on the first page of All only. It looks like a result (one small muted line, the title as the
  link, one line of text, an optional square picture at the reading end) so it does not shout, and it is marked so it
  cannot pass for one: its first line reads "Sponsored · name · address" («إعلان · الاسم · العنوان»), the word first
  in weight 600, plain muted text with no box or badge (the owner, 2026-12-11), never colour alone. The sponsor's
  name stays so the reader knows who pays for it.
- Above the first result only when it matches the query as well as that result does; an exact title always stays
  first. Otherwise right after the first result.
- "Why this ad" («لماذا هذا الإعلان؟») is a `<details>` under the text: the words that matched, the language and
  country it is shown in, what Nour keeps; then "Hide ads from this sponsor" («أخفِ إعلانات هذا المعلن»).
- No motion, pop-up, interstitial, autoplay, tinted box or side stripe; no ad beside a sensitive query.
- Its few rules are `worker/public/sponsor.css`, linked only on a page with an ad, so a page without one keeps its
  weight. The home page may place one card from `homeSponsorCard` under the box, never above it.

## Motion

Decided 2026-12-11 on the owner's words: "grounded animations, not over-animated, no slop". The default is no
animation; when in doubt, cut it. For motion this section is stricter than Wasl's `docs/UI_PRINCIPLES.md` rule 6
(which allows shimmers, skeletons and loops) and wins over it for Nour, and over any other line on this page that
says otherwise (Ask Wasl's "shimmer line", checklist item 5, the Apple table's "focus and hover fades").

### The rules (the owner, 2026-12-11)

- **No animation by default.** An element moves only when the motion shows where something came from or went (a
  panel opening from its button, a menu dropping from its trigger, a tab closing). If it cannot be described that way,
  it does not move.
- **Banned:** entrance animations on page load, staggered lists, fades on content the user is reading, shimmer and
  skeleton sweeps (a static placeholder is fine), glows, pulses, bounces, springs that overshoot, parallax, gradient
  motion, animated icons, hover lifts or shadows, scale on hover, number count-ups, typing effects, confetti,
  decorative loops, attention-seeking motion. Results appear at once, never one by one; text the user is reading and
  results once shown never move.
- **Allowed:** short opacity and position changes for opening and closing (150 to 250 ms; ease-out entering, ease-in
  leaving), colour changes on hover, focus and press (100 ms or instant), a determinate progress bar where there is
  real progress.
- **The reference:** if Chrome, Safari or macOS do not do it for that element, Nour does not either, unless the
  reason is named here.
- **Every animation** is interruptible, uses transform and opacity only (colour for state changes), holds 60 fps on a
  low-end laptop, mirrors in right to left, and with `prefers-reduced-motion: reduce` becomes an instant change (or a
  fade under 100 ms where an instant change would lose the reader; none needs one today).
- **One table** lists every animation in the product (below). A change that adds a row adds its reason and reference.
- **The owner reviews the recordings** before anything ships.

### Every animation in Nour

Tokens in `worker/public/nour.css`: `--dur-state` 100 ms, `--dur-open` 200 ms, `--dur-close` 150 ms, `--ease-out`
`cubic-bezier(0, 0, 0, 1)` and `--ease-in` `cubic-bezier(0.3, 0, 1, 1)` (Material 3's standard decelerate and
accelerate), `--open-from` `translateY(-0.25rem)` and `--press` (ink at 10% on light, white at 12% on dark). Under
`prefers-reduced-motion: reduce` the three durations are 0 s, so every row is an instant change.

| Element | Trigger | Property | Duration | Easing | Why | Reference |
| --- | --- | --- | --- | --- | --- | --- |
| Settings gear, Clear, Search (`.tool`, `.search-clear`, `.search-go`); the home's Customize link (`.top-link`) and shortcut tiles (`.tile-link`) | Hover, press | `background-color`, `color` | 100 ms | `--ease-out` | A state, not a movement: the control will act; press is one step darker (`--press`) | Chrome fades a button's hover highlight in and out over 250 ms and changes it at once on focus (`ui/views/animation/ink_drop_impl.cc`); Nour is shorter |
| Tabs and the tools (`.tab`, `.chip`) | Hover | `color` | 100 ms | `--ease-out` | A state | As above |
| A tool's list (`.filter-group` in `<details class="chip">`) | Opens: a click, Enter or Space on the chip | `opacity` 0 to 1, `transform` from 4 px above to its place | 200 ms | `--ease-out` | It drops from its chip, the control it belongs to | macOS popovers animate when they show and close (AppKit, `NSPopover.animates`: "A popover may be animated when it shows, closes...") |
| A tool's list | Closes: the chip again, Escape, a click elsewhere | `opacity` 1 to 0, back up 4 px; `::details-content` keeps it drawn meanwhile (`content-visibility`, `allow-discrete`) | 150 ms | `--ease-in` | It goes back into Filter | Chrome's menus on a Mac fade out over 200 ms when they close (`ui/views/controls/menu/menu_closure_animation_mac.mm`) |
| Settings menu (`.settings-pop`, added by `nour.js`, rules in `menu.css`) | Opens: the gear, with script | `opacity`, `transform` as a chip's list, from `@starting-style` | 200 ms | `--ease-out` | It drops from the gear | `NSPopover`, as above |
| Settings menu | Closes: Escape, the close button, a click elsewhere | `opacity`, back up 4 px; `nour.js` makes it `inert` at once and removes it when the transition ends | 150 ms | `--ease-in` | It goes back into the gear | Chrome's Mac menus, as above (added 2026-12-11; it closed at once before) |
| Suggestions (`.suggest`, rules in `suggest.css`) | Opens: typing or focus on the empty field | `opacity`, 4 px drop, from `@starting-style`; it closes at once | 150 ms | `--ease-out` | It drops from the box. Shorter than a panel, since it opens while typing; never per item | Chrome's omnibox popup opens without animation; Nour adds the shortest drop the rules allow (added 2026-12-11) |
| A result's title link | Hover, keyboard focus | the underline's colour, from transparent (`text-decoration-color`) | 100 ms | `--ease-out` | A state: the link will act. The text never moves | Chrome changes a link's underline at once; 100 ms is the rules' state change |
| Shortcut tiles' Edit button (`.tile-edit`) | Hover or focus on a tile | `opacity` | 100 ms | `--ease-out` | It belongs to the tile under the pointer | Chrome's shortcut tiles show their More button on hover |
| Shortcut dialog (`.tile-dialog`) and its backdrop | Opens: Add shortcut, Edit; closes: Cancel, Done, Escape | `opacity`, 4 px drop; backdrop colour; `@starting-style`, `overlay` and `display` with `allow-discrete` | 200 ms open, 150 ms close | `--ease-out`, `--ease-in` | It opens over the tile it edits and goes back | `NSPopover` and Chrome's Mac menus, as above |
| Undo toast (`.tile-toast`) | A shortcut removed | `opacity`, 4 px rise, from `@starting-style`; leaves at once | 200 ms | `--ease-out` | It arrives where the reader is looking, under the tiles | Chrome's new tab shows its "Shortcut removed" toast with Undo |
| Picture viewer (`.viewer`, Images) | Opens: a picture | `opacity`, 4 px drop, from `@starting-style` | 200 ms | `--ease-out` | It opens beside the picture it shows | `NSPopover`, as above |
| Theme (Settings, Appearance) | The theme changed in the Settings panel, with script | the whole page cross-fades (`document.startViewTransition` with the type `theme`; `::view-transition-old(root)` and `-new(root)` fade) | 200 ms | `--ease-out` | Every colour changes at once otherwise, a flash on a large surface | macOS cross-fades when the appearance changes |

Browsers without `@starting-style` (Chrome 117, Safari 17.5, Firefox 129) or `::details-content` (Chrome 131, Safari
18.4) open or close the panel at once; nothing else changes. Each is a CSS transition, so a second click halfway
reverses it from where it is. Only the block axis moves, so nothing needs mirroring in Arabic.

### What does not move, on purpose

- **Results, top stories, the panel, instant answers, related searches, the empty state:** drawn with the page, at
  once. Nour renders on the server, so there is no loading state and no placeholder to animate.
- **Between pages** (home to results, All to News, More results): none. Browsers paint a new page at once, and a
  cross-document View Transition (`@view-transition { navigation: auto; }`) cross-fades the whole page by default,
  results and the text being read included; limiting it to the header would fade chrome that is not the same element
  on the home and the results page. Left out.
- **Tabs** (All, News, Images, Wasl): no sliding underline. A change of tab is a new page, so the underline could only
  slide with a cross-document View Transition. One was built and removed on 2026-12-11: in Playwright 1.61's Chromium
  (headless, new headless and headed) even a two-page test with nothing but `@view-transition { navigation: auto; }`
  stopped painting after a click (no `requestAnimationFrame`, screenshots hung), which would break Proof, Lighthouse
  and the boards. The underline moves at once, as Chrome's own tab strip does.
- **Focus:** the ring and the search field's focus are drawn at once (the field's 150 ms `box-shadow` and background
  fade were removed), as Chrome changes a focus highlight at once.
- **Menu items and suggestions** (a chip's choices, each suggestion): highlighted at once, as menu items are on
  macOS and in Chrome; the list drops in 150 ms (above) and closes at once.
- **Shortcut tiles:** no scale, lift or shadow on hover (DuckDuckGo scales its icons to 1.08x; Nour does not), and a
  tile moved by drag or Shift with an arrow takes its new place at once.
- **Links:** underline on hover, visited colour, at once. `j` and `k` scroll at once (`scrollIntoView` with no smooth
  scrolling). The skip link appears at once on focus. Customize's Move and Hide change the page at once and say so in
  the live region. Pictures appear when they load, with no fade.

Removed on 2026-12-11: the search field's `box-shadow` and background fade on focus (150 ms), the Filter choices'
background fade (150 ms), every other 150 ms `ease` (now 100 ms `--ease-out`), and `home.css`'s own reduced-motion
block (the tokens cover it). The quiet design had no keyframes, loops or entrance animations to remove.

### What the guidance says (read 2026-12-11)

| Source | Purpose | Durations and easing | Reduced motion | Where Nour is stricter |
| --- | --- | --- | --- | --- |
| Apple HIG, Motion (https://developer.apple.com/design/human-interface-guidelines/motion) and Accessibility (https://developer.apple.com/design/human-interface-guidelines/accessibility) | "Add motion purposefully... Don't add motion for the sake of adding motion"; "generally avoid adding motion to UI interactions that occur frequently"; "Let people cancel motion" | No numbers; "brevity and precision" | Reduce Motion: reduce "automatic and repetitive animations, including zooming, scaling, and peripheral motion", replace x, y and z transitions with fades | With reduced motion Nour drops the fade too |
| Material 3, Easing and duration (https://m3.material.io/styles/motion/easing-and-duration/applying-easing-and-duration; tokens from `@material/web` 2.4.1, `_md-sys-motion.scss`) | Easing and duration "create responsive and expressive motion"; small areas short, exits shorter than entries | Short 50 to 200 ms, medium 250 to 400 ms; standard decelerate `cubic-bezier(0, 0, 0, 1)` 250 ms to enter, standard accelerate `cubic-bezier(0.3, 0, 1, 1)` 200 ms to exit. M3 Expressive moves to springs, whose expressive scheme "overshoots the final values to add bounce" | Not covered on the pages read | Nour takes the standard pair at 200 and 150 ms and no springs |
| Fluent 2, Motion (https://fluent2.microsoft.design/motion; tokens in `microsoft/fluentui`, `packages/tokens/src/global/durations.ts` and `curves.ts`) | "Functional", but also "Appealing: Delightful animation draws people in"; "For most scenarios, a staggered animation is preferred"; between pages "a quick fade transition" | 50 to 500 ms tokens; decelerate `cubic-bezier(0, 0, 0, 1)` among them | "Design for and include a 'no motion' setting" | No delight, no stagger, no fade between pages |

### What other engines do (recorded 2026-12-11)

Recordings at 1280 by 900 and 390 by 844 in `docs/design/motion/2026-12-11/` (animated WebP, 10 seconds or so each),
with every CSS transition, CSS animation and `Element.animate` call logged during the same run. One page load at a
time, at most four per engine, no retries.

| Engine | Results arriving | Menus, tabs | Hover, press, focus | Elsewhere |
| --- | --- | --- | --- | --- |
| Google | At once; a 400 ms fade on two small blocks and a 750 ms highlight animation on a phrase of the AI overview | The Tools row appears at once | Nothing logged on the titles; an "About this result" button fades and slides in over 200 to 350 ms as focus reaches it | Home: the AI Mode button's 1 s gradient loop. Phone: stopped at the "unusual traffic" page |
| Bing | At once, nothing logged | More menu at once | Nothing logged | Home: the page dims over 200 ms when the box takes focus; News opened in a new tab, its category bar fades in over 250 ms (phone) |
| DuckDuckGo | Not recorded: the results page answered "Unexpected error" | | Box: `box-shadow` over 100 ms | Home: a three-dot loading loop, a promotion that slides in over 500 ms and a spinning ring |
| Brave Search | The list at once; image tiles fade in over 500 ms; the AI answer fades in phrase by phrase (700 ms each) under a 10 s gradient loader | News: follow-up chips fade in over 250 ms | Box and suggestions: colour over 120 ms | Home: the Ask button's 2.4 s border loop |
| Kagi | Not recorded: the search answered with a "Verify you are human" check, left alone | | | Home: a 10 s bouncing chevron |
| Startpage | Not recorded: the script did not find its search field | | | Home: the whole page fades in over 300 ms on load |
| Chrome | Its new tab page cannot be opened in Playwright's Chromium (`chrome://new-tab-page` is refused), so its own surfaces are cited from Chromium's source instead | | | |

What they share with Nour's rules: the organic results arrive at once on every engine that let the sandbox in, and
menus and tabs mostly change at once. What they add and Nour leaves out: loops on the home, a dimmed page, fades on
generated text, page-load fades.

### Measured

Before (the quiet design) and after, English and Arabic, on Chromium at 390 by 844 with the CPU slowed six times
(`Emulation.setCPUThrottlingRate`), three runs, one `requestAnimationFrame` loop per page: every interaction holds
16.7 ms frames at p50 and p95 in both; the only frames over 17 ms are a page's first second after a navigation (33 to
50 ms, before and after alike) and one 33 ms frame as the settings form is fetched and inserted. `nour.css` grows
from 23,385 to 24,814 bytes; the heaviest results page with its stylesheets is 46,592 bytes, under 50,000. No script
was added.

`[CONFIRM]` The 4 px drop and 200 ms fade on Filter and Settings (recommended: keep; the alternative is opening at
once, as Chrome's own menus do). `[CONFIRM]` Ask Wasl's "shimmer line" (above) is banned by these rules
(recommended: the words alone, with a count when there is real progress).

## Ask Wasl

Built 2026-12-11 (`worker/src/ask.ts`), redesigned on 2026-12-13 on the owner's ask ("Wasl chat looks horrible look
at brave's and make our own style please and make it actually more useful see users feedbacks and research the web").
The research is `docs/RESEARCH.md`, section 12, "AI answers in search": six products (B, L, P, K, G, C and D rows),
29 user complaints and praises (U1 to U29) and 18 design rules; each choice below names its rule. Styles in
`worker/public/ask.css`, linked by `nour.js` with the first answer, by the answer's own page and by the chat. Off
behind `ASK_WASL`. AI answers come only when the reader asks (the owner, 2026-12-11; rule 3). Nothing in it moves, its
chevrons included (section "Motion").

- **The Wasl tab** ("Ask Wasl", «اسأل وصل», named as an action since 2026-12-13) comes right after All on every
  results page: a link to the chat, `/chat?q=&hl=` (section "Chat"), drawn as the other tabs are.
- **The offer, closed** (`.ask-offer`, in `nour.css`, so a page that only offers it links no other stylesheet): one
  quiet line above the first result of a question-like query, after a spelling line and before an instant answer: the
  `message-circle` icon, "Wasl can answer this from the top 8 results." («يمكن أن يجيب وصل عن هذا من أول 8 نتائج.»,
  with its own forms for one and two) and "Ask Wasl" as an underlined text button (`.ask-go`). No box, no fill: the
  first result stays in the first screen of a 390 px phone (rule 2). It is a form that posts the search to `/ask`, so
  it works without script. Question-like is the owner's rule (`isQuestionLike`, unchanged); no line on a name, a site,
  news, a sum, a unit, a date or an answer box (`offerWanted`).
- **Link mode** (`ASK_WASL = "on"` with no `AI` binding): the same line, "Wasl can answer this question in its app.",
  its button a link to `/ask?q=`, which offers "Open this question in Wasl". Nour sends nothing to Wasl.
- **"?" first** goes to the chat with the rest; **"?" at the end** asks at once, after the results are drawn
  (`data-ask="auto"`; Kagi's "?" is praised for it, U9). The mark never changes the search.
- **While it works** (rule 8, rule 18): the line is replaced at once by the card's head and "Searching Nour…"; the
  first stream line is the results Wasl will read, drawn as the sources control with their icons and "Wasl is reading
  8 results…" (announced), before any word. Then the words grow in steps the server draws (section "How an answer
  reads"), never a cursor, a per-letter reveal or a shimmer. The search never waits for it; a failure puts the line
  back with one sentence ("Wasl could not answer right now.").
- **The card, answered** (`<section class="wa">`): no box (rule 16): a hairline under it ends it. Its head is the icon
  and "Wasl's answer" («إجابة وصل») in small muted type. Then the answer (section "How an answer reads"): its lead,
  and "Show more" («اعرض المزيد») for the rest, which turns into "Show less" («اعرض أقل»); a `<details>`, so it works
  without script, and the first result is not pushed off a phone's first screen by a long answer (rules 1 and 2). Then
  the sources control (section "Sources"). Then "Ask a follow-up" («اسأل سؤالًا آخر») as one rounded chip with the
  `corner-down-right` icon, a form that posts the card's turn to `/chat` (rule 13: no field, no Send, no second
  link). Last, one muted line (rule 16): "Written by Wasl from Nour's results. It can be wrong." («كتبها وصل من نتائج
  نور، وقد تخطئ.») and "Turn off answers" («أوقف الإجابات»), a link to `/settings/save?ai=off` that comes back to the
  same search (rule 4). Focus moves to the answer, which draws no ring (it is not a control).
- **Answers that were ready** (`worker/src/ready.ts`): drawn by the same renderer, with one muted line under the text
  that says where it came from (`.ask-date`): "From the Wikipedia article" («من مقالة ويكيبيديا»), "From the top
  stories" («من أبرز الأخبار») or "Answer from 11 Dec" («إجابة من 11 ديسمبر»); a live answer has none. Quoted answers
  say nothing Wasl wrote, so the note is shown only when Wasl wrote one of the page's answers.
- **The day spent:** the line says "Answers by Wasl are unavailable until tomorrow." with no button, and "?" falls
  back to plain results.
- **Hidden** (`ai=0`, "Turn off answers", or Settings, Answers by Wasl: the `nour_ai` cookie): no tab, no line, no "?"
  answer; `/ask` and `/chat` say answers are off (rule 4).

## How an answer reads

One renderer draws every answer, on the card, in the chat and while it streams: `answerHtml` over the text
`cleanAnswer` keeps (`worker/src/ask.ts`). The server draws it; `nour.js` and `chat.js` only put the server's HTML in
place, so the model's words are never read as markup in the browser.

- **The prompt** asks for the direct answer in one or two sentences, then detail only when it helps (rule 1, D2, U14,
  U15): short paragraphs, a list whose items start with a bold phrase, a `### ` heading for each part of a longer
  answer, or a small table to compare things; a citation after each claim; one sentence when the results do not
  answer, with what they do say and a search to try (rule 10, U21); on an ambiguous question, two to four meanings as
  bold bullets and one question asking which (rule 9, U20, U29); at most 180 words (`ASK_LIMITS.answerWords`), in the
  question's language. Today's date and each news result's day are in the prompt, so "latest" and "this year" are read
  against them.
- **What it keeps** (`cleanAnswer`): headings (any `#` level, drawn as one small heading, `h4`, with twice a block's
  space above it so it opens a part, after a list too), `- ` and `1. ` lists
  (`*`, `+` and `•` become `- `), `**bold**`, and a pipe table of at most 4 columns and 8 rows (`TABLE`, in a box that
  scrolls sideways). It drops links (their words stay), code, other emphasis and HTML, which is escaped; it cuts the
  answer at a line or a word past 1,800 characters. It runs in linear time over any reply (a test feeds it 60,000
  brackets).
- **The lead:** on the card the first block shows and the rest is behind Show more; in the chat the whole answer
  shows. Show more reveals the same answer rather than asking for a new one (DuckDuckGo's More regenerates, D2): one
  answer, one cost.
- **Citations as site chips** (rule 5, rule 6, P1, G4, U8, U17): each run of citations after a claim, `[1][3]` or
  `[1, 3]`, becomes one chip after the claim: the first cited site's icon (when Nour has it, `scripts/favicons.py`; no
  lettermark) and its short name (`siteLabel`: the label before the public suffix, `bbc` for `www.bbc.co.uk`,
  `wikipedia` for `ar.wikipedia.org`), "+1" for each other source, linking to that result's page; every cited title
  and host in its tooltip. A number that is not one of the results Wasl read is dropped (U6, U7); the model never
  writes a link. A chip is a quiet hairline pill in muted ink, `--hover` on hover.
- **Elaborate:** the chat's first next question («وضّح أكثر») searches the conversation's subject again and asks for
  more (`ELABORATE` in `shaping`, so `followUpQuery` keeps the subject).

## Sources

What Wasl read, in one control under the answer (rule 5: beside the answer, never behind a menu; C2, U7): a rounded
pill (`<details class="srcs">`) with up to four site icons overlapping and "8 sources" («8 مصادر», with Arabic's own
forms for one, two and eleven up), a chevron; open, a list of each result's title on one line and its host, each a
link. While Wasl reads it lists every result sent to the model (rule 8); once the answer is done it lists only the
ones the answer cites, and none when it cites none (the results did not hold the answer). A stored answer lists the
results it was written from, since they may no longer be today's first results.

## Chat

Built 2026-12-13 (`worker/src/chat.ts`, `worker/public/chat.js`, `worker/public/chat.css`), redesigned the same day
(see "Ask Wasl"). A whole conversation with Wasl on its own page, `/chat`. Brave's Ask mode was the reference the
owner named (B2, B3; `docs/design/chat/2026-12-13/`); Nour keeps its own look: black and white, hairlines, no fills
but the reader's bubble.

- **The bar** (`header.cbar`, sticky): on a phone the chats' button (`panel-left`) first, then Nour's mark, "Wasl",
  and at the end Results (a text button with `search`, back to the first search; not drawn for a new chat), Copy chat
  (`copy`; shown by `chat.js` once there is a turn), New chat (`square-pen`) and Settings. No search field and no tabs:
  the chat is one task.
- **This tab's chats** (`nav.chat-side`): from 64rem a column at the start edge with "New chat" and "This tab's chats",
  each chat by its first question, the open one on the muted shade; on a phone the same list opens over the page from
  the bar's first button and closes with Escape or a choice.
- **A turn** (`li.ct`): the question in a bubble on the muted shade at the end edge (`.ct-q`); the answer under it
  with no bubble (`.ct-a`, drawn by `turnBodyHtml`: the words, the ready line, the sources control). Under the last
  answer, quiet icon buttons (rule 14, rule 15): Copy (the answer, then its sources as `[n] title: address` lines; U27),
  Regenerate (`refresh-cw`, last answer only; a warmer temperature, never a ready answer), Good answer and Bad answer
  (`thumbs-up`, `thumbs-down`, `aria-pressed`; kept with the turn in this tab only, and the status says "Noted in this
  tab only. Nothing is sent.": Nour has no account or log to send them to).
- **Ask next** («اسأل أيضًا», rule 13): rounded chips under the last answer, at most four: the meanings when the answer
  lists them and asks which (`meaningsOf`, rule 9: the choices the closing sentence names, «الملك خوفو أم …», else
  the items outside any heading that carry the subject asked about; never the parts of one answer such as "Dynasty",
  «آثار أخرى» or a bold label ending in a colon), none when the answer asks which but names no choice, else
  Elaborate first, then "Tell me about X" from the turn's
  related searches (`related.ts`, never a query log), never the subject or the question. Each is a button of the
  composer's form, so it works without script.
- **As it is written:** the turn shows "Searching Nour…", then the sources control and "Wasl is reading 8 results…",
  then the words in the server's steps. Stop (a filled `square`, in Send's place) ends the request; what was drawn
  stays with "Stopped." under it, and it is counted (the model ran).
- **The composer** (`.chat-dock`, sticky at the foot, on the page's colour): a field that grows to 12rem, "Ask a
  question" or "Ask a follow-up"; Enter sends, Shift+Enter starts a line; the microphone (`mic`, "Ask by voice") only
  where the browser has speech input (the Web Speech API; the browser's own speech service hears it, never Nour),
  `aria-pressed` while it listens; Send, a round ink button. Under it one muted line: "Written by Wasl from Nour's
  results. It can be wrong. This chat stays in this tab. Nour does not save it." and "Turn off answers".
- **A new chat** shows the `message-circle` icon and "Ask a question. Wasl searches Nour, answers from the results and
  names the site behind each claim." over the composer.
- **Kept in this tab only:** sessionStorage (`nour.chats`, the last 20 chats), each turn with the server's HTML; the
  address's hash names the open chat, so Back and reload keep it (rule 17, U15). Each question sends the server only
  the last two turns.
- **Limits:** 20 questions a chat (`ASK_LIMITS.chatTurns`), then "This chat has 20 questions. Start a new chat to ask
  more." Every question counts against the day and the address's minute; a refusal is one sentence, and the question
  goes back in the field.
- **Without script:** the page is drawn on the server with every turn the form carried, one note, and the composer
  posts the turns with the next question; a form carries at most five turns (`readTurns`). A new chat's form carries
  nothing but its field, so the typed question is the one asked.
- **Right to left and dark:** the bubble, chips and drawer follow the page's direction; directional icons are
  mirrored (`.icon-dir`); every title and question is an isolated run in its own direction. Dark uses the same tokens
  as the results page.

## Digits

One digit system on a page: Western digits (0 to 9) in both languages, set by `AR_LOCALE` (`ar-EG-u-nu-latn`) in
`worker/src/strings.ts`. Nour's own numbers (times, dates, page numbers, instant answers) follow the text it shows,
which it does not rewrite (the home writes its own numbers in Arabic-Indic digits when the reader turns that regional
switch on, footer included, still one system for Nour's own numbers on the page): of 2,400 Arabic Wikipedia strings in
40 shard files, 5,482 digits are Western and 4 are Arabic-Indic; of 497 Arabic stories in the local index, 194 have
Western digits and 2 (one outlet) Arabic-Indic (counted 2026-12-10). Until then the Arabic page wrote «قبل ٢١ ساعة»
beside snippets with "120 مليون", two systems in one view. This departs from `docs/research/ENGINES.md` section 7,
item 10 (Arabic-Indic, as alreq describes for Egypt): rewriting the digits of quoted headlines and articles would
change other people's text. Typed Arabic-Indic and Persian digits are still read (`fold`, `instant.ts`). `[CONFIRM]`
Western digits on the Arabic page; recommended: yes, while the sources use them.

## Apple's principles, as checks

From `docs/research/ENGINES.md` section 5; Apple's look (materials, San Francisco, system blue) is not taken.

| Principle | Check on a Nour screen |
| --- | --- |
| Deference: content first, never competing with it | Black and white only, as the mark; no colour on result text; labels only when true; no motion but focus and hover fades |
| Clarity | Body text 4.5:1 at least, small text toward 7:1 where the palette allows; no light weights; one digit system |
| Familiarity and consistency | The same header, tabs and tools on every results state; Escape closes, Escape again clears |
| Simplicity: "Stay out of the way" | One primary action per screen (Search); no prompts, banners or feed on the home |
| Responsibility: "Only collect what your product needs" | No query log, cookies for settings only, no third-party request from the page |
| Right to left | Mirror layout and direction icons; never digits, logos or the clock; isolate every left-to-right run |
| Accessibility | 44 px targets on touch, 24 px with a pointer, a 2 px focus ring (`#111111` on light, `#EDEDED` on dark, 3:1 or more on every surface), the APG combobox for suggestions |

## Errors

From Wasl's `docs/VOICE.md`: what happened, what to do, the action.

| Situation | English | Arabic |
| --- | --- | --- |
| Too many searches | "Too many searches from this connection in a short time. Try again in a minute." | «عمليات بحث كثيرة من هذا الاتصال في وقت قصير. أعد المحاولة بعد دقيقة.» |
| Index unavailable | "Nour could not reach its index." and a Try again link to the same address | «تعذّر على نور الوصول إلى فهرسه.» and «أعد المحاولة» |
| Our failure (500) | "Something went wrong on our side." and a Try again link | «حدث خطأ من جهتنا.» and «أعد المحاولة» |
| Ask Wasl failed | "Wasl could not answer right now. The results are still here." | «تعذّر على وصل الإجابة الآن، والنتائج ما زالت هنا.» |
| Ask Wasl too often | "You asked Wasl several times in a short time. Try again in a minute." | «طلبت من وصل إجابات كثيرة في وقت قصير. أعد المحاولة بعد دقيقة.» |
| Ask Wasl's day used up | "Wasl has answered all the questions it can take from Nour today. Try again tomorrow." | «أجاب وصل اليوم عن كل ما يتّسع له من أسئلة نور. أعد المحاولة غدًا.» |

## Words

| Concept | English | Arabic | Avoid |
| --- | --- | --- | --- |
| Search (button) | Search | ابحث | بحث (on a button) |
| Results | results | النتائج | |
| News | News | الأخبار | |
| Source, site | site | الموقع | المصدر (for a site) |
| Ask Wasl | Ask Wasl | اسأل وصل | AI answer, إجابة الذكاء الاصطناعي |
| Wasl's answer (the card's head) | Wasl's answer | إجابة وصل | AI overview, AI summary, ملخص الذكاء الاصطناعي |
| The line under an answer | Written by Wasl from Nour's results. It can be wrong. | كتبها وصل من نتائج نور، وقد تخطئ. | "may contain mistakes" with no name, a disclaimer icon |
| Turning answers off | Turn off answers | أوقف الإجابات | Disable AI, تعطيل الذكاء الاصطناعي |
| The rest of a longer answer | Show more, Show less | اعرض المزيد، اعرض أقل | Expand, Read more, Collapse |
| The tab and the button that ask | Ask Wasl | اسأل وصل | AI, Chat, Assistant as a tab name |
| Asking for more on the same subject | Elaborate | وضّح أكثر | Tell me more, Go deeper |
| The tools | Time, Results in, Verbatim | الوقت، لغة النتائج، حرفيًا | Filters (for the row), Tools as a word on the page |
| Nour, Wasl, Sadim | Nour, Wasl, Sadim | نور، وصل، سديم | Latin names inside Arabic text |

## Concepts

`docs/design/results-en.svg` is the owner's concept drawing of a results page (2026-12-10), drawn inside Sadim. It is a
design concept, not a specification: its text, pictures and products are placeholders. Nour is its own product, with
its own page and API; Sadim is one client of it. The answer panel in the drawing is Wasl's, with its sources, and an
Arabic concept is still to be drawn.

How the 2026-12-10 redesign maps the concept, and why it differs:

| Concept | Nour | Why |
| --- | --- | --- |
| Tabs All, Images, Videos, News | All, Wasl (while Ask Wasl is on), News, Images | Images from Wikimedia Commons (2026-12-11); Nour has no videos, and a tab that is always empty is a false promise; Wikipedia is part of All |
| Filter chips | Tools at the end of the tabs' row since 2026-12-13 (time, results language, Verbatim; chips on 2026-12-12), each a `<details>` or a link | Works without script; each maps to a real parameter, no country list; safe search is a setting |
| "Top Results" row | Top stories: news from page 1, as snapping cards | Two or more real stories; nothing invented to fill a row |
| AI summary with sources | The Wikipedia article as a panel, and Ask Wasl's card on a question | An answer only when the reader presses Ask Wasl or ends with "?", numbered sources, follow-ups in the card, a hide control and a setting (off until the owner sets the key) |
| Related list | Related searches after the results, "See also" under the panel's facts | Titles from the index, the article's links and the day's headlines, not a query log Nour does not keep |
| Badges ("Verified", "Trending") | Time and language as plain muted text | Only what is true of the result, never a badge |
| Favicons | Letter tiles | A favicon is a request to each site (`[CONFIRM]`) |
| Tabs inline in the header | Tabs on a second row under the box | No room for a box of useful width at 1440 px |

The mark next to "Nour Search Engine" in that drawing is not Nour's logo; Nour's logo is the one below.

## Logo

Nour's logo is the black and white "N" mark in row 3 of the owner's board `docs/design/Branding.svg` (copied from
SaqrCorp/SadimBrowser, commit 831fa51, on 2026-12-10). Row 1 of the board is Sadim's mark and row 2, the gradient one,
is Zaki's; neither is used in Nour.

- Files: `brand/nour/` holds the mark black and white on transparent and the board's two tiles, with the board's
  paths unchanged. `worker/public/favicon.svg` is the mark alone, black in a light colour scheme and white in a dark
  one; `favicon-32.png` and `apple-touch-icon.png` are the dark tile, because a PNG cannot follow the scheme and the
  dark tile reads on light and dark tab strips.
- On a page the mark is `worker/public/mark.svg` (a copy of the black mark) used as a CSS mask over the text colour:
  one cached file instead of its paths in every page.
- On a page the mark is black on light surfaces and white on dark ones (never a white mark on a light background,
  SAQR_AGENT_INSTRUCTIONS.md section 2.1). It is a mark, not text: the same in the English and Arabic pages, beside
  the name written in the page's language (Nour, نور).
- Checked on 2026-12-10 at 16, 24, 32, 48, 64 and 180 px in light and dark; at 16 px the small face inside the N is
  a dot, and the shape still reads.

## Production bar

Set 2026-12-11 on the owner's ask for "company production level" polish, checked against two engines people use
every day (Google and Bing, captured the same day at 1440 by 900 and 390 by 844, light and dark; the boards are in
`docs/design/polish/`).

**The spec.**

- **No glass, gradients or glow.** The hero's time and weather cards are solid (`--hw-tint`, `rgb(20 20 20)`) with a
  thin light border, never a backdrop blur; the picture's scrim is one flat shade (`rgb(0 0 0 / 0.6)`); the brand
  background is the mark's flat black. `worker/test/home.test.ts` fails on any `backdrop-filter` or gradient in
  `home.css`.
- **Shapes.** A text button is a rounded rectangle (`--radius-sm`): Settings' buttons, the shortcut dialog's, the
  skip link, the home's Customize link. Only the search field and round icon buttons are fully round.
- **The grid.** One measured column for every page, not a 12-column grid: the results column is 40.75rem (652 px),
  inside the 648 to 672 px the references use, with the header's brand column before it and the panel after it from
  64rem. About, Settings, the 404 and error pages use the same column, so every page's text starts at the same x.
- **Type against the references.** Titles 24 px at weight 400 (references 20 to 22 px) and snippets 16 px at 1.6
  (references 14 px at about 1.5): larger on purpose for Arabic, whose letters read smaller at the same size (Wasl's
  `docs/UI_PRINCIPLES.md` rule 3). The source line sits above the title, as both references place it. Dark surfaces
  are `#181818` (references rgb 24 to 34).
- **Every state at 320 px:** nothing runs past the screen. A result is one column no wider than the list
  (`grid-template-columns: minmax(0, 1fr)`), so a long site name ends in an ellipsis; Site options open under the site
  row from its start, inside the column, in both directions.
- **Names match what is shown:** the header's small mark is named "Nour Search, home" («نور بحث، الصفحة الرئيسية»),
  starting with the words it shows (WCAG 2.5.3).
- **Copy:** plain, every claim true in the code. About now says recent searches and shortcuts stay in the browser.

**Self-review, 2026-12-11** (the after build, served locally):

| Check | How | Result |
| --- | --- | --- |
| Accessibility | axe-core on 11 pages (home, results in four mixes, Settings, home settings, About, 404), English and Arabic, at 320, 390 and 1440 px, light and dark | No violations (before: `label-content-name-mismatch` on the header's mark on every page) |
| Overflow | `scrollWidth` against the viewport on the same 66 views, and every Site options menu opened at 320 px | None (before: up to 77 px on «Netflix» in Arabic and "latest news" at 320 px) |
| Lighthouse 13.8, phone | Home (Arabic), «cairo», «Netflix» in Arabic | Performance, accessibility and best practices 100; SEO 100 on the home (search pages are `noindex` on purpose) |
| Lighthouse 13.8, desktop | Home, «cairo», About | Performance, accessibility and best practices 100 |
| Budget | HTML and minified CSS of the ten budget pages | Heaviest «غزة», 48,764 bytes, under 50,000 (`docs/design/RESULTS.md`, "Budget") |
| Motion | An 18 second recording (attached to the pull request; frames in `docs/design/motion/2026-12-11/nour-after-sheet.jpg`) and reduced motion | Every row of the Motion table; all instant with reduced motion |

## Checklist for a screen

1. Both languages, light and dark, at 320 px and 1366 px, with and without JavaScript.
2. Targets at least 24 px (44 px on touch), a visible 2 px focus ring, results reachable in order by keyboard.
3. Text contrast 4.5:1, control edges 3:1; state never by colour alone.
4. Arabic: right to left throughout, imperative buttons, Arabic punctuation, 17 px reading text at 1.8 line height,
   13 px smallest step.
5. Motion only as the Motion section's table lists it, zero with reduced motion.
6. Nothing from the "Not allowed" list.
7. Every value is a token from `docs/design/SYSTEM.md`; a new colour or size is added there first, with its contrast.
