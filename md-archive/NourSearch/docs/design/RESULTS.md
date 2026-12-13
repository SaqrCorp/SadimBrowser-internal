# The results page against Google, Bing, Kagi, Brave and DuckDuckGo

Captured and measured on 2026-12-11, after the owner's note that the results page "looks like an outdated search
engine". Each row below names a problem, what the other engines do, what changed and the boards that show it. Code
comments point here by row (`R1` to `R10` from round 9, `R11` to `R15` from round 10). Nothing here adds a pill, badge, gradient, link colour or Saqr colour:
Nour stays black and white with ink links (`.agents/memory/product-colours.md`).

## Method

- **States.** 35, in `states.mjs` of the capture kit (listed under "Boards"): navigational, place, person,
  organisation, news, how-to and question queries in English and Arabic; a misspelling, Franco-Arabic, Egyptian
  dialect, mixed scripts, no results, a partial match, a malformed query, the News and Images tabs, page 2, Filter
  open, a long Arabic query, each language's results on the other's page, and Nour's own 503 page.
- **Views.** Four per state: 1440x900 and 390x844 (Chromium, device scale 2 on the phone), light and dark, the first
  screen of each page. Every capture writes a JSON beside it with the first result's measured boxes and computed
  styles (title, snippet, site, address, icon), the count of results above the fold, gaps and pitch.
- **Engines.** Google and Bing from a clean browser with no account. Kagi answers only its demo query («steve jobs»)
  without an account, so it is measured on that page alone. Brave answered 429 and DuckDuckGo 418 or 403 to both
  sandboxes; they are taken from their own published pictures instead (below). Round 9 (rows R1 to R10) compared the head of
  PR #49 at `4fe204d` with `3da733a`. Round 10 (rows R11 to R15) compares `3da733a` ("Nour r9" on the boards) with
  this change ("Nour r10"), both on the same local data.

### What could not be captured

- **Google** answered with its unusual-traffic check for: the News tab («egypt», «مصر»), the Images tab, page 2,
  Filter, the long Arabic query and both cross-language states, in the desktop views and the light phone view. Each
  of those has its dark phone view, except the Arabic News and Images tabs, which have none.
- **Bing** served a blank page or "no results" to our address for three Arabic desktop pages even after two retries:
  `howto-ar` (dark), `org-ar` (light) and `question-ar` (light). They are kept as served. `malformed-en` («%») on the
  desktop is Bing's real empty page.
- **No engine** shows its outage on demand, so the 503 board is Nour against itself.

### Published pictures used where an engine blocked us

| Engine | Picture | Source | Licence |
| --- | --- | --- | --- |
| Kagi | Help screenshots of results, quick actions, lenses and appearance | help.kagi.com: `/kagi/getting-started/`, `/kagi/features/website-info-personalized-results.html`, `/kagi/features/lenses.html`, `/kagi/settings/appearance.html` | Kagi's own help pages, quoted for comparison |
| Brave | Help pictures of results, snippets, discussions, Goggles, light and dark | https://search.brave.com/help/index | Brave's own help pages, quoted for comparison |
| DuckDuckGo | A results page, dark, Spanish interface (2026-10-09) | https://commons.wikimedia.org/wiki/File:Screenshot_of_DuckDuckGo_with_a_representative_image.jpg | CC0 |

## Measurements

The first result on a wide screen, light scheme (person queries; Kagi's demo page; Kagi's snippet measured on its
snippet element).

| | Google | Bing | Kagi | Nour `4fe204d` | Nour r9 | Nour r10 |
| --- | --- | --- | --- | --- | --- | --- |
| Title | 22 px / 28, regular, `#1A0DAB` (12.43:1) | 20 px / 26, regular | 18.7 px / 27, regular, ink | 20 px / 30, regular, ink | 22 px / 33, regular, ink | 24 px / 36, regular, ink (18.9:1) |
| Snippet | 14 px / 22, `#16171A` (17.92:1) | 14 px / 22 | 14 px / 20.3, `#5A5A60` (about 6.9:1) | 14 px English, Arabic 16 px / 27.2 | 14 px English, Arabic 15 px / 25.5, `#575757` (7.23:1) | 16 px / 25.6 English, Arabic 17 px / 28.9, ink (18.9:1; about 15:1 dark) |
| Title over snippet | 1.57 | 1.43 | 1.34 | 1.43 (English), 1.25 (Arabic) | 1.57, 1.47 | 1.5, 1.41 |
| Site name | 14 px, ink | 14 px, muted | (no name; the address) 16 px | 12 to 13 px muted, one line with the host | 14 px ink, over the host | 14 px ink, the host after it on one line |
| Address | 12 px, `#4D5156`, under the name | 14 px, under the name | 16 px, ink | 12 to 13 px muted, after " · " | 12 px muted, under the name | 12 px muted, after the name |
| Site icon | 18 px in a 28 px round frame | 14 to 16 px in a 26 to 28 px frame | 14 px, bare | 16 px, bare | 18 px in a 30 px round hairline frame | unchanged |
| Result menu | ⋮ right after the address | none on the line | not measured | "…" at the row's far end | "…" right after the address | unchanged |
| Gap between results | 30 px | 4 px (dividers inside) | 32 px | 20 px | 24 px | 24 px; 12 px between cards on a phone |
| Pitch (median) | 148 px | 144 px | 168 px | 143 to 163 px | 157 to 178 px | 156 to 179 px |
| Column | x 163, 652 wide | x 160, 648 wide | x 160, 680 wide | x 232, 648 wide | x 232, 648 wide | x 160, 652 wide, at any width from 46rem |
| Search box, x | 163 | 160 | not measured | 232, 48 px high, a pill on the muted surface | unchanged | 160, 52 px high, the home's box: hairline border on the raised surface, ink Search button |
| Header on scroll | not measured | not measured | not measured | scrolls away | scrolls away | sticks from 46rem, a hairline under it |

Over the 29 captured states with results, light scheme (`nour-r9`, `nour-r10` in the capture kit):

| | r9 desktop | r10 desktop | r11 desktop | r9 phone | r10 phone | r11 phone |
| --- | --- | --- | --- | --- | --- | --- |
| First title, y (min, median, max) | 187, 188, 505 | 183, 183, 500 | 183, 183, 500 | 244, 262, 604 | 256, 567, 787 | 256, 275, 616 |
| Results above the fold (median) | 3 | 3 | 3 | 3 | 1 | 1 |

Round 11 (R16) on the 13 states with a panel, light scheme (`nour-r10`, `nour-r11`; the tablet is 768 by 1024):

| | r10 phone | r11 phone | r10 tablet | r11 tablet |
| --- | --- | --- | --- | --- |
| First title, y (min, median, max) | 603, 675, 787 | 256, 275, 430 | 323, 609, 783 | 183, 183, 357 |
| Results above the fold (median, sum) | 1, 13 | 1, 13 | 2, 28 | 2, 27 |

The first result is back where it was before round 10. The count above the fold does not rise on a phone: the panel
now fills the rest of the first screen. On the tablet «جامعة القاهرة» in Arabic shows two results above the fold
instead of three, because the panel now sits between the first and the second. The wide screen is unchanged to the
pixel (the panel at x 860, y 149).

Nour still shows more results on a wide screen's first screen than Google on every captured state (Google's first
organic result is at y 636 to 1,836 behind answers and panels). The larger type costs nothing there: the one-line
site line gives back what the title and snippet take. **The cost of round 10 is on phones.** The panel now comes
first (R12), so on the 13 of 29 states with a panel (navigational, person, place, organisation, how-to in Arabic, the
misspelling, Filter and the English page with Arabic results) the first result moves from y 244 to 418 to y 603 to
787, and one result is above the fold instead of two or three. The other 16 states move 12 px. Users complain of
exactly this on Google (below, "Research"), so the phone's panel is kept to the picture at 5:2, the name, what it is
and a city's cards; a 2:1 picture put the first result 36 px lower again. Round 11 moves the panel after the first
result (R16), which gives most of this back. Round 9's cost on
news queries stands: the first ordinary result on «سعر الدولار اليوم» is at y 505 on a wide screen (Google's at y 864).

## Changes

| Row | Problem | What the engines do | Change | Boards |
| --- | --- | --- | --- | --- |
| R1 | The current tab's focus ring was a tall box around the word and its 3 px underline, touching the row | A focus ring hugs the control's words | A 2 px ink ring with small rounded corners around the word alone, clear of the underline (`.tab:focus-visible::before`) | `tab-focus.jpg` |
| R2 | Site options' "…" sat at the far end of the row, up to 600 px from the site it acts on (at the left edge in Arabic) | Google puts ⋮ right after the address; DuckDuckGo at the far end | The "…" follows the address, its 44 px target kept off the line | `first-result-*.jpg`, `site-options.jpg` |
| R3 | The 16 px bare icon read as a speck, weaker than any engine's | Google 18 px in a round frame, Bing 14 to 16 px in a 26 to 28 px frame, DuckDuckGo a round frame; Kagi alone bare at 14 px | 18 px in a 30 px round hairline frame with a white fill, so dark icons stay legible in the dark scheme (Google backs them in white too). Still nothing for a site without an icon | `first-result-*.jpg` |
| R4 | Name and host on one small muted line: the site did not read as a source | Google and Bing: the name in ink over the address | The site's name at 14 px in ink over its host at 12 px, muted; a site with no other name shows the host alone | `first-result-*.jpg` |
| R5 | The title at 20 px did not lead the result: the hierarchy was flat | Google 22 px, Bing 20 px, both clearly the largest thing | Titles at 22 px (`--text-title` 1.375rem), regular weight, ink | every state board |
| R6 | Arabic snippets at 16 px sat level with the title's weight; results 20 px apart ran together | 14 px snippets, 30 px gaps on Google | Arabic snippets 15 px at 1.7; results 24 px apart; the page carries 220 characters of a snippet, about what two lines show (the stylesheet still clamps) | every state board |
| R7 | Top stories were three plain rows, read as more results | Google and Bing: picture cards in a row; on a phone a row that scrolls | Three cards in a row: a 16:9 picture (or the outlet's icon in its place), the outlet, the headline in three lines at most, the time; one link per card, no box, border, shadow or button; on a phone a row that snaps, with the next card showing | `top-stories.jpg`, `states/news-*.jpg` |
| R8 | "Showing results in Arabic" stood alone as a line above the list; then (2026-12-12) it crowded the tabs row, between the tabs and the chips | Engines keep the tabs row for tabs and tools, aligned to the results | Revised 2026-12-13: the line is first in the results column, above the Ask Wasl card and the first result, in the column's width and direction; the tabs row holds only the tabs and the tools. (2026-12-11 to 12: in the tabs row before Filter; on a phone its own line under the tabs) | `results-language.jpg`, `states/aronen-en.jpg`, `states/enonar-ar.jpg`; PR #61's header boards |
| R21 | The results page's field held Nour's mark, the input, Clear, a Search or Ask Wasl switch and the button, and a row of four chips ran under the tabs: the bar read as two search boxes and a toolbar (the owner, 2026-12-13) | Google, Brave and Kagi: one field (input, clear, search), then a row of tabs with the tools at its end, the row as wide as the results (`docs/DESIGN.md`, "Header") | The field keeps the input, Clear and Search; the mark stays beside it in the header and the switch on the home. The tabs row is as wide as the results column (`"brand search . tools" / ". tabs . ."`), Time, Results in and Verbatim at its end as quiet words; Safe search left for Settings. On a phone the tabs are one line and the tools wrap under them | PR #61's `bar-*` boards |
| R22 | On the English page, "weather" drew the Arabic article «طقس» in the panel, its Arabic lead and links on an English page (seen from Sadim, 2026-12-13) | The panel is in the interface's language | For a query not in Arabic, an Arabic article on the English page is drawn in English: its English title linked to English Wikipedia, Wikidata's English description and facts, "In Arabic: طقس", no Arabic lead or "See also"; none without an English title. On the Arabic page an English article gives way to its Arabic twin when the search found it | PR #61's `weather-*` boards |
| R9 | Site options opened invisible: the panel kept `opacity: 0` because no rule turned it on (found while capturing) | | `.so[open]` sets the custom properties the shared panel rule reads | `site-options.jpg` |
| R10 | The 503 and 500 pages told the reader to try again with no way to do it | | A Try again link to the same address (GET) or the search page; the sentence keeps only what happened | `index-unavailable.jpg`, `states/down-*.jpg` |
| R11 | Round 9's before and after boards looked nearly the same: the title led only a little, and a 14 px grey snippet under a two-line site head read as small print | Google: a 22 px title over a 14 px snippet in near ink (17.92:1); Kagi: 18.7 px over 14 px at about 6.9:1; both a one-line site head | Titles 24 px (`--text-title` 1.5rem); snippets at body size, 16 px English and 17 px Arabic (`.result:lang(ar)`), in ink, 18.9:1 on white and about 15:1 on the dark page (Google's choice; no new token); the site's icon, name and host on one line above the title, "…" after them; a visited title and a visited story turn grey (`--link-visited`, 7.23:1) | `first-result-*.jpg`, `phone-results.jpg`, every state board |
| R12 | The panel was a 96 px picture and text; on a phone it was a short block after the third result, easy to miss | Google and Bing: a row of pictures over the panel; for a city, its time and weather; on a phone the panel's picture first, full width | A picture grid: the lead at 500 px from Commons (`/img/w/<id>/500`, else the stored 330 px thumbnail) beside two more Commons pictures of the subject when Commons has them; for a city named by the query, the home's time card and, with `INSTANT_WEATHER` on, its weather card, dark (`#111111`, white text) and stacked; on a phone the panel comes first: the lead alone, full width at 5:2, the name, what it is, the English name, a city's cards and the credit. Every picture is lazy except the lead | `panel.jpg`, `states/place-*.jpg`, `states/person-*.jpg` |
| R13 | The column started at x 232 at 1440, 70 px right of every engine, and the box at a different x from the results | Google x 163, 652 wide; Bing x 160, 648; Kagi x 160, 680 | `--column` 40.75rem (652 px), `--brand-col` 7.5rem: the box, the tabs and the results all start at x 160 at any width from 46rem (x 1280 from the right in Arabic) | `column.jpg`, every desktop state |
| R14 | The header scrolled away and its box was a 48 px pill unlike the home's | Not measured on the engines; Nour's own home has a 52 px box with a hairline | The header sticks from 46rem (`position: sticky`, no script) with a hairline under it, and a 9rem scroll margin (R17) so a jump to an anchor clears it (the header is 133 px); the box is the home's, 52 px. On a phone the header scrolls away: at about 150 px it would take a fifth of an 844 px screen | `header-scrolled.jpg` |
| R15 | On a phone, results ran together with nothing between them | Google and Bing, in the phone captures: each result set apart in its own block | Below 46rem each result is a card: 16 px inside, a hairline border, `--radius-lg`, no fill or shadow, 12 px apart. The owner kept them on 2026-12-11 ("The owner's decisions") | `phone-results.jpg`, every phone view |
| R16 | Round 10 put the panel above the results on a phone: the first result fell from y 244 to 418 to y 603 to 787 | Google on a phone: the panel's picture and name first; complaints say the first result is pushed off the screen (below, "Research") | Below 64rem the panel follows the first result. The page's source is in the order seen: the first result (`.flow-top`), the panel (`aside.side`), the rest (`.flow-rest`, a list that starts at 2), all inside `main.with-panel`. From 64rem one grid places the panel in a second column across two rows (`grid-template-rows: auto 1fr`), so the wide page is unchanged and no `order` is used. A query with one result has nothing after the panel | `round11/panel-390.jpg`, `round11/panel-768.jpg` |
| R17 | With the sticky header (R14), Escape from Settings scrolled the page up about 480 px (y 1,013 to 533) and focusing the box jumped to the top, because `scroll-padding-block-start` on `html` applies to every scroll into view, focus included | | `html`'s scroll padding becomes `.page * { scroll-margin-block-start: 9rem }` from 46rem: a jump to an anchor or `#results` still clears the header (11 px to spare), and focus no longer scrolls. Filter and Settings checked with real clicks at 1440 and 768, English and Arabic, light and dark: in view, on top of the page (`elementFromPoint`), closed by Escape, and still on top after a wheel scroll | `round11/popups-1440.jpg`, `round11/popups-768.jpg` |
| R18 | A result in the other language flipped its whole block: on the English page an Arabic result's icon, name and Site options moved to the right and its text to the right edge, so the column zig-zagged | Google and Bing keep the row in the interface's direction and start foreign text at the interface's start edge; Google isolates the text inline with `dir` and `lang` (`docs/design/mixed/RESEARCH.md`) | The row follows the page; the title and snippet are isolated runs with `lang` and `dir` (`textRun`), aligned to the page's start edge. The page's language comes first, the other after one muted line, "Results in Arabic" (DESIGN.md, "Results in the other language") | `docs/design/mixed/*.jpg` |
| R19 | At 320 px a long site name pushed a result 66 to 77 px past the screen, and Site options opened off the screen (x -96 or 436) | | A result is one `minmax(0, 1fr)` column, so the name ends in an ellipsis; the menu hangs from the site row's start. Checked by opening every menu at 320 px in both languages | `docs/design/polish/*-320*.jpg` |
| R20 | axe's `label-content-name-mismatch` on the header's mark: shown "Nour Search", named "Nour's home" | WCAG 2.5.3, Label in Name | Named "Nour Search, home" («نور بحث، الصفحة الرئيسية»), with a space between the two words so the shown text reads as two | axe run in DESIGN.md, "Production bar" |

## Research and what users complain about

Checked on 2026-12-11 before round 10 was finished. Each line is a complaint or a finding, then what Nour does.

- **Panels push results off a phone's first screen.** On Hacker News, a defender of Google's own boxes conceded "that
  is a fair criticism for mobile where the sidebar collapses to the top"
  (https://news.ycombinator.com/item?id=23975001); Search Engine Watch showed the Knowledge Graph pushing organic
  results off the first screen (https://www.searchenginewatch.com/2016/10/25/is-google-killing-mobile-organic-search/);
  a 2026 count found no website before scrolling on 40.2% of Google's phone searches
  (https://www.suffdigital.com/resources/data-studies/first-organic-result-below-fold-mobile). Nour: the phone's
  panel is cut to what names the subject (R12) and follows the first result (R16), so a website is always the first
  thing on the screen; its cost is measured above, and every line added to it must be weighed against that number.
- **Sticky headers take a phone's screen.** NN/g: a persistent header is useful when it is "unobtrusive,
  high-contrast, minimally animated" and small (https://www.nngroup.com/articles/sticky-headers/); Baymard puts a
  sticky banner at 15 to 20% of a phone's screen (https://baymard.com/blog/banner-ui). Nour: sticky only from 46rem,
  no animation, a hairline for contrast; a phone's header scrolls away (R14). Bing tested the same sticky bar
  (https://www.seroundtable.com/bing-sticky-search-header-40105.html).
- **Icons on every result made ads look like results.** Google's 2020 desktop favicons were rolled back after users
  found ads and results "look more similar than ever before"
  (https://www.theverge.com/2020/1/24/21080424/google-search-result-ads-desktop-favicon-redesign-backtrack-controversial-experiment,
  https://techcrunch.com/2020/01/23/squint-and-youll-click-it/). Nour has no paid results (`SPONSORS` is off); if it
  ever has, a paid result must not share an ordinary result's icon head (AGENTS.md section 7).
- **Spaced-out results show fewer at a time.** DuckDuckGo users objected to a redesign that spread results out with
  too much white space and no way to turn it off (https://www.reddit.com/r/duckduckgo/comments/1id2mi1/new_update_spaced_out_results/)
  and to a header that left fewer results on screen (https://news.ycombinator.com/item?id=7700694). Nour: larger type
  with the same pitch on a wide screen (156 to 179 px) and three results above the fold, measured above.
- **Results that jump when a box loads.** "Many times I've mis-clicked because of the page flow change"
  (https://news.ycombinator.com/item?id=7772525). Nour: the panel, its pictures and a city's cards are drawn by the
  Worker with fixed sizes; Lighthouse's layout shift is 0.013 at most.
- **Visited links.** Users notice at once when the visited colour breaks (Google's "perpetually purple" links of 2025:
  https://www.androidpolice.com/google-search-links-are-perpetually-purple-for-some-users/). Nour keeps a grey visited
  state for titles and stories. Chrome 136 keys `:visited` by link, top-level site and frame origin
  (https://developer.chrome.com/blog/visited-links), so a result is grey only when it was followed from Nour.
- **Cards on a phone** are the platform's habit: Google's phone results have been rounded cards since 2017
  (https://www.androidpolice.com/2017/11/03/googles-rounded-mobile-search-redesign-now-rolling-everyone/). R15
  follows it with a hairline only.

## The owner's decisions

Settled by the owner on 2026-12-11 (`.agents/memory/story-cards-and-site-icons.md`,
`.agents/memory/results-panel-and-cards.md`); they replace his earlier choices of three plain story rows and 16 px
bare icons, and the rules round 10 had broken:

- **Top stories (R7)** stay picture cards in a row: no carousel controls, buttons, boxes or borders, and nothing moves
  by itself.
- **Site icons (R3)** stay 18 px in a 30 px round hairline frame. A site with no icon still gets nothing, never a
  letter or a globe.
- **Results on a phone (R15)** stay cards: a hairline, `--radius-lg`, no fill or shadow. `docs/DESIGN.md` now allows
  them by name.
- **A city's time and weather cards (R12)** stay in the panel, the home's filled cards. `docs/DESIGN.md` allows them
  in the panel only.
- **The panel on a phone (R16)** comes after the first result, not above the results and not after all of them. The
  order on screen and in the source is the same, so a screen reader and the keyboard meet the panel where it is seen.

## Budget

Every results page with its stylesheets stays under 50,000 bytes as served (HTML plus the minified CSS it links):

| Page | `4fe204d` | r9 | r10 | r11 | `511d8ea` | r12 |
| --- | --- | --- | --- | --- | --- | --- |
| «جامعة القاهرة» | 48,447 | 47,787 | 45,026 | 45,218 | 44,097 | 45,332 |
| «غزة» | 49,863 | 49,982 | 46,845 | 47,039 | 47,523 | 48,764 |
| «الأهرامات» | 50,510 | 49,764 | 45,320 | 45,512 | 45,514 | 46,749 |
| «القاهرة» | 49,046 | 49,035 | 45,628 | 45,820 | 47,129 | 48,364 |
| «سعر الذهب اليوم» | 46,339 | 46,378 | 44,321 | 44,397 | 44,941 | 46,196 |
| «سعر الدولار اليوم» | 42,956 | 43,366 | 41,309 | 41,385 | 42,626 | 43,881 |
| cairo | 46,824 | 47,273 | 44,052 | 44,244 | 45,048 | 46,159 |
| pyramids of giza | | 46,460 | 44,403 | 44,479 | 44,481 | 45,605 |
| «الأهرامات», Images | | 42,392 | 40,335 | 40,402 | 40,404 | 41,802 |

The new styles cost about 1.9 KB of `nour.css`. They are paid for by: the minifier also dropping the space after a
colon and around `>` (about 800 bytes of `nour.css`, no rule changed), snippets carried to 220 characters instead of
300, Site options named by their `title` alone (no second hidden copy of the words per result), and a time or "More
from" line naming its language only when it differs from its result's. «غزة» is 18 bytes under the line.

Round 9's CPU per search: p95 6.50 ms on a new isolate, 2.73 ms warm
(`eval/results/2026-12-11-results-pass-perf.md`). Lighthouse 13.8 on «pyramids of giza», «غزة» and «الأهرامات», phone
and desktop: performance 96 to 100, accessibility 97 to 100, best practices 100.

Round 10 is about 2 KB to 4.5 KB lighter on every page. The Settings gear is drawn from `/gear.svg` as a mask
(`.gear`) instead of a 1.7 KB inline sprite on every page; the panel's picture rows replace the strip on a page with a
panel, so `pictures.css` is not linked there; the home's card rules moved to `cards.css` (1,070 bytes), linked by
the results page only when a city's cards are shown, and by the home before `home.css`. The heaviest page is «غزة»
at 46,845, 3,155 bytes under the line.

Pictures are counted apart, as the page never waits for one. The lead is now 500 px wide: «القاهرة»'s is 60,842
bytes against 29,756 at 330 px, «نجيب محفوظ»'s 95,388 against 41,741. The two Commons pictures beside it are lazy and
330 px (19,737 and 25,511 bytes for «القاهرة») and are not fetched on a phone, which hides them. A page with a panel
no longer draws the pictures strip, so pictures on the first screen fall overall: «cairo» from 284,096 to 163,866
bytes on a wide screen and from 200,393 to 118,618 on a phone; a page without a panel is unchanged.

CPU per search: p95 6.05 ms on a new isolate, 2.18 ms warm (`eval/results/2026-12-11-results-round10-perf.md`).
Lighthouse 13.8, phone and desktop, on «pyramids of giza», «غزة», «الأهرامات» and «cairo»: performance 99 to 100,
accessibility 97 to 100, best practices 100, layout shift 0.013 at most. `label-content-name-mismatch` is gone with
the gear's sprite; `target-size` on the pictures strip's link remains on «pyramids of giza», desktop, as before.

Round 11 adds 192 bytes to a page with a panel (the two flow wrappers and the grid) and 76 to the others (the scroll
margin). The heaviest page is still «غزة», at 47,039, 2,961 bytes under the line. Lighthouse 13.8 on «cairo» and
«الأهرامات», phone and desktop: performance 99 to 100, accessibility and best practices 100, layout shift 0.009 at
most.

Round 12 (mixed languages, motion and the production bar, 2026-12-11) adds about 1.2 KB to every page, nearly all
of it `nour.css` (the other-language alignment, the group line, the 320 px fixes and four transitions); `511d8ea` is
`main` before it, measured the same day with the same index. The heaviest page is «غزة», at 48,764, 1,236 bytes under
the line. `nour.js` (deferred, not counted) grows from 22,693 to about 41,400 bytes as written (6,966 to about 12,000
compressed) with the home's shortcut tiles; on other pages their code returns at once.

Round 13 (the field, chips, breadcrumbs and the panel card, 2026-12-12; `docs/DESIGN.md`, "The field", "Chips"),
measured on 2026-12-13 against `main` at `4738b10`, both Workers local with the same D1 and shards:

| Page | `4738b10` | r13 |
| --- | --- | --- |
| «جامعة القاهرة» | 47,379 | 48,033 |
| «غزة» | 48,946 | 49,451 |
| «الأهرامات» | 47,141 | 47,753 |
| «القاهرة» | 48,080 | 48,525 |
| «سعر الذهب اليوم» | 49,133 | 49,717 |
| «سعر الدولار اليوم» | 45,723 | 46,173 |
| cairo | 46,431 | 46,800 |
| pyramids of giza | 45,611 | 46,063 |
| «الأهرامات», Images | 44,270 | 44,071 |

The HTML grows 1,633 to 1,918 bytes a results page (1,065 on Images) (the field's switch and Clear button, the chips' four lists, a breadcrumb on each
result). It is paid for by moving rules a results page does not need when it loads out of `nour.css` (25,145
to 23,881 bytes minified): the settings menu into `menu.css` (linked by `/settings` and by `nour.js` on the first
open), the suggestion list into `suggest.css` (linked by `nour.js` when it starts) and About Nour's rules into
`landing.css`. The mark in the field is drawn by the stylesheet, not an element. The heaviest page is «سعر الذهب
اليوم», at 49,717, 283 bytes under the line; the next change to the results page needs room made first. `nour.js`
(deferred, not counted) grows from 41,707 to 50,714 bytes minified with the field's keys and the menu.

CPU per search (`eval/results/2026-12-13-interface-perf.md`; three runs of each on this machine): warm p50 1.07 to
1.09 ms against 0.99 to 1.01 on `main`; warm p95 1.70 to 2.33 ms against 1.64 to 2.97, and p95 on a new isolate
5.31 to 5.86 ms against 4.70 to 5.84, within the runs' spread.

Round 14 (the header, Ask Wasl's card, the panel's language and safe suggestions, 2026-12-13; R8, R21, R22;
`docs/DESIGN.md`, "Header", "Tools", "Ask Wasl"), measured against PR #61's head before it (`4f5f81e`), both
Workers local with the same D1 and shards, HTML plus the minified CSS each page links:

| Page | `4f5f81e` | r14, Ask Wasl connected | r14, link mode |
| --- | --- | --- | --- |
| «جامعة القاهرة» | 48,032 | 45,765 | 45,765 |
| «غزة» | 49,528 | 47,330 | 47,330 |
| «الأهرامات» | 47,863 | 45,631 | 45,631 |
| «القاهرة» | 49,195 | 46,959 | 46,959 |
| «سعر الذهب اليوم» | 50,442 | 46,831 | 46,831 |
| «سعر الدولار اليوم» | 47,031 | 44,751 | 44,751 |
| cairo | 47,032 | 44,358 | 44,358 |
| pyramids of giza | 46,155 | 43,990 | 43,990 |
| «الأهرامات», Images | 44,181 | 42,591 | 42,591 |
| «كيف بنيت الأهرامات» (the card) | 50,877 | 46,650 | 46,306 |
| how were the pyramids built (the card) | 49,109 | 44,942 | 44,609 |

Two pages were over the line at `4f5f81e` («سعر الذهب اليوم» 50,442 and «كيف بنيت الأهرامات» 50,877); none is now.
The HTML loses about 1,200 to 1,500 bytes a page (no switch, no Safe search list, no mark in the field) and
`nour.css` goes from 23,881 to 22,877 bytes minified: the field's switch and mark rules moved to `home.css`, the
segmented control's to `menu.css`. The closed card's rules are in `nour.css`; the answered card's are `ask.css` (3,165
bytes minified), linked by `nour.js` with the first answer, so no page pays for it before Wasl answers. `answers.css`
falls from 2,071 to 741 bytes. The heaviest page is «غزة», at 47,330, 2,670 bytes under the line. CPU per search:
`eval/results/2026-12-13-ask-card-perf.md`.

## Boards

All in `docs/design/results/`. A state board has Google, Bing, Nour r9 and Nour r10 in rows and the four views
in columns; a missing view says why.

- Elements: `first-result-desktop.jpg`, `first-result-phone.jpg`, `tab-focus.jpg`, `site-options.jpg`,
  `top-stories.jpg`, `results-language.jpg`, `index-unavailable.jpg`; from round 10, `panel.jpg`,
  `header-scrolled.jpg`, `phone-results.jpg` and `column.jpg` (Google, Bing and Nour against lines at x 160 and
  x 812); from round 11, `round11/panel-390.jpg` and `round11/panel-768.jpg` (r10 against r11 on the panel's states,
  English and Arabic, light and dark) and `round11/popups-1440.jpg` and `round11/popups-768.jpg` (Filter and Settings
  open, in both languages and schemes).
- The boards show Nour r9 and Nour r10. The panel's weather card is not on them: `INSTANT_WEATHER` is "off" in
  `wrangler.toml`, so the captures show the time card alone.
- States (`states/`): `nav-en`, `nav-ar`, `place-en`, `place-ar`, `person-en`, `person-ar`, `org-en`, `org-ar`,
  `news-en`, `news-ar`, `howto-en`, `howto-ar`, `question-en`, `question-ar`, `spell-en`, `franco-ar`, `dialect-ar`,
  `mixed-ar`, `none-en`, `none-ar`, `partial-en`, `malformed-en`, `newstab-en`, `newstab-ar`, `images-en`,
  `images-ar`, `page2-en`, `page2-ar`, `filters-en`, `filters-ar`, `long-ar`, `aronen-en`, `enonar-ar`, `down-en`,
  `down-ar`.
