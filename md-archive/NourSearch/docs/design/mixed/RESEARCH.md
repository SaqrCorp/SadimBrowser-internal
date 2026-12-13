# Other-language results on a search results page: Google, Bing, Brave, DuckDuckGo, Kagi

Research for Nour's results page (complaint: on the English page an Arabic result flips its whole block to
right-to-left, and the column zig-zags; the same for English results on the Arabic page). Read and captured on
2026-12-11. Screenshots are in
`docs/design/mixed/research/` (named below); the raw PNGs, the per-capture JSON measurements and the scripts were
kept out of the repository.

**Short answer.** Every engine that could be observed keeps the result block in the interface's direction (the site
row is never mirrored per result) and aligns a foreign title and snippet to the interface's start edge, not to the
text's own start. None groups or labels results by language; results are interleaved by rank. Google alone marks the
foreign text up consistently (an inline `<span dir="rtl|ltr">` inside the title and snippet, `lang` on the result)
and adds a "Translate this page" link on desktop. Bing wraps only English snippets on its Arabic phone page; its
titles, its desktop pages and Brave and Kagi leave foreign text unmarked, so punctuation at its ends can land on the
wrong side.

## 1. Method

- **Browser.** Playwright 1.61.1, Chromium 149.0.7827.55 (headless, `--disable-blink-features=AutomationControlled`).
  Desktop: 1440x900, device scale 1, UA `Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like
  Gecko) Chrome/143.0.0.0 Safari/537.36`. Phone: 390x844, device scale 2, touch, UA `Mozilla/5.0 (Linux; Android 14;
  Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36` (a desktop UA makes Google
  serve its desktop page on a phone viewport). `Accept-Language: en-US,en;q=0.9` with locale en-US for the English
  interface; `ar-EG,ar;q=0.9,en;q=0.5` with locale ar-EG for the Arabic one. A clean context per page, no cookies.
- **Addresses.** Google `https://www.google.com/search?q=…&hl=en&gl=us&pws=0` and `&hl=ar&gl=eg&pws=0`; Bing
  `https://www.bing.com/search?q=…&setlang=en&cc=us` and `setlang=ar&cc=eg`; Brave
  `https://search.brave.com/search?q=…&source=web`; DuckDuckGo `https://duckduckgo.com/?q=…&kl=us-en|xa-ar`,
  `https://html.duckduckgo.com/html/?q=…`, `https://lite.duckduckgo.com/lite/?q=…`; Kagi `https://kagi.com/search?q=steve+jobs`
  (the only query it answers without an account).
- **Queries.** English interface: «القاهرة», «cairo news», «مباراة Real Madrid», «latest news». Arabic interface:
  «Netflix», «iPhone 17», «مباراة Real Madrid». Each on desktop and phone.
- **Rate.** Google and Bing were loaded alternately with an 8 s pause after each page, so each engine got a new page
  at most every ~16 s; the Google phone re-run used 15 s gaps. Totals: Google 24 loads, Bing 15, Brave 2, DuckDuckGo 5,
  Kagi 3. No engine got more than 4 loads in a minute.
- **What was measured (in the page, `page.evaluate`).** For every organic result: the title and snippet elements'
  `getAttribute('dir')`, `getAttribute('lang')`, `closest('[dir]')`, `closest('[lang]')`, any descendant with `dir` or
  `lang`, `getComputedStyle` `text-align`, `direction`, `unicode-bidi`, the element box, and the box of every line of
  its text (client rects of the text nodes, grouped by line). A line is "flush left" when its text starts at the
  element's left edge and stops short of the right edge, and the reverse for "flush right". The site row was read
  from the boxes of the favicon and the result's menu button. A result counts as "other-language" when its title has
  more letters of the other script (Arabic letters on the English page, Latin letters on the Arabic page).
- **Screens.** Each JPEG is one viewport (the "first screen" of that position), cropped to the results column. When
  the first other-language result was below the fold, the page was scrolled so that result sits near the top before
  the screenshot (Google «القاهرة» desktop at scrollY 1279, phone 3038; Google «iPhone 17» Arabic desktop 2408; Google
  «مباراة Real Madrid» Arabic desktop 2033, phone 1032). JPEG quality 70, phone screens scaled to 75 %, all under 100 KB
  except the bidi test (162 KB).

## 2. Per-engine tables

Notation: "flush left/right" = every line starts at that edge (short last line ragged on the other side). `ub` =
computed `unicode-bidi`. `isolate` on `h2`, `h3`, `div` and `p` is Chromium's UA default for block elements, not an
engine choice.

### Google (live captures)

| Interface | Query | View | Other-language results | Block structure | Title | Snippet | dir / lang / computed | Grouping, labels | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| English (`<html lang="en">`, no `dir`) | القاهرة | 1440 | 7 of 10 measured results Arabic, interleaved with English ones | Kept LTR: favicon at x 163 to 191 (left), site name and URL after it, "About this result" ⋮ to their right (x 355 to 561 by result) | Left (the `h3` shrink-wraps its text and starts at the column's left edge x 163) | Flush left; each line reads right to left inside | `h3` no `dir`/`lang`; text wrapped in `<span dir="rtl">`; snippet also wrapped in `<span dir="rtl">`; `lang="ar"` on an ancestor `div` for 4 of 7 (the other 3 inherit `lang="en"` from `<html>`); title and snippet `text-align: start`, `direction: ltr`, `ub: isolate` | "Translate this page" link in the site row of 3 Arabic results; no heading, no per-result language label | `google-en-cairo-desktop.jpg`; markup: `<h3 class="LC20lb MBeuO DKV0Md"><span dir="rtl">حديث القاهرة مع كريمة عوض\| …</span></h3>` |
| English | القاهرة | 390 | 5 Arabic (web results and video titles) | Kept LTR: favicon x 16 to 44 left, ⋮ x 341 to 389 right | Left (ink 16 to 305 in box 16 to 374) | Flush left | Same as desktop: inner `<span dir="rtl">`, `lang="ar"` on an ancestor, `text-align: start`, `direction: ltr` | No "Translate this page" text found on the page (it may sit inside the ⋮ menu; not opened) | `google-en-cairo-phone.jpg` |
| English | cairo news, مباراة Real Madrid, latest news | 1440 and 390 | None on the first page (all English, including for «مباراة Real Madrid») | none | none | none | none | none | `google-en-realmadrid-desktop.jpg` |
| Arabic (`<html lang="ar" dir="rtl">`) | Netflix | 1440 | 10 of 10 not Arabic: English, plus Hebrew, Portuguese, Turkish, Vietnamese | Mirrored with the interface, the same as Arabic results: favicon at x 1240 to 1258 (right), ⋮ left of the URL (x 873 to 969 by result) | Right (the `h3` hugs the right edge x 1263) | Flush right, ragged left; trailing "..." stays at the right end ("Visit the Help Center ...") | `h3` no `dir`; inner `<span dir="ltr">`; snippet inner `<span dir="ltr">`; ancestor `div` `lang="en"` (or `pt`, `tr`, `vi`, `iw`); `text-align: start`, `direction: rtl`, `ub: isolate` | «ترجم هذه الصفحة» (Translate this page) on 9 results; no heading or language label | `google-ar-netflix-desktop.jpg`; markup: `<h3 …><span dir="ltr">https://www.netflix.com/search?q=max</span></h3>` |
| Arabic | Netflix | 390 | 7 English | Mirrored with the interface: favicon x 351 to 369 right, ⋮ x 1 to 49 left | Right (ink 313 to 374) | Flush right, punctuation correct ("and more." ends at the right) | Inner `<span dir="ltr">`, ancestor `lang="en"`, `direction: rtl`, `text-align: start` | No translate link found on the page | `google-ar-netflix-phone.jpg` |
| Arabic | iPhone 17 | 1440 | 1 English ("Used iPhone 17 price in Egypt") among Arabic results | Mirrored with the interface (favicon x 1235 to 1263 right, ⋮ x 893 to 927 left) | Right | Flush right | Inner `<span dir="ltr">`, ancestor `lang="en"`, `direction: rtl` | «ترجم هذه الصفحة» on it | `google-ar-iphone17-desktop.jpg` |
| Arabic | iPhone 17 | 390 | 3 Latin-script titles ("iPhone 17" on apple.com, whose snippet is Arabic) | Mirrored with the interface | Right | Flush right | Title inner `<span dir="ltr">`; ancestor `lang="ar"` (the page is Arabic, only the title is Latin) | None | `google-ar-iphone17-phone.jpg` |
| Arabic | مباراة Real Madrid | 1440 / 390 | 1 English web result ("FC Barcelona vs Real Madrid") / 4 English video titles | Mirrored with the interface | Right | Flush right | Inner `<span dir="ltr">`, `direction: rtl`; `lang="en"` on the web result | «ترجم هذه الصفحة» on desktop only | `google-ar-realmadrid-desktop.jpg`, `google-ar-realmadrid-phone.jpg` |

Google adds the inner `span dir` only to text whose direction differs from the page: no native English title on the
English page and no native Arabic title on the Arabic page had one (checked on every measured title, e.g.
`google-ar-iphone17-desktop`, `google-en-latestnews-desktop`). Published: Google may also machine-translate the title
and snippet of results "that aren't in the language of the search query", Arabic and English included
(https://developers.google.com/search/docs/appearance/translated-results, read 2026-12-11). No translated result
appeared in these captures.

### Bing (live captures)

| Interface | Query | View | Other-language results | Block structure | Title | Snippet | dir / lang / computed | Grouping, labels | Source |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| English (`<html lang="en" dir="ltr">`) | القاهرة | 1440 | 7 of 10 Arabic, interleaved | Kept LTR: favicon x 161 to 187 left, site name and URL after it | Left (ink 160 to 306 in an `h2` box 160 to 808) | Flush left | No `dir` or `lang` on the result, title or snippet; `closest('[dir]')` = `<html dir="ltr">`; `lang` = `en` from `<html>`; `text-align: start`, `direction: ltr`, `ub: isolate` | None; no translate link on the page | `bing-en-cairo-desktop.jpg` |
| English | القاهرة | 390 | 3 of 5 Arabic | Kept LTR: favicon x 23 to 37 left | Left (ink 16 to 164 in box 16 to 374) | Flush left | Same, no markup on title or snippet | None | `bing-en-cairo-phone.jpg` |
| English | cairo news, مباراة Real Madrid, latest news | 1440 and 390 | None (all English) | none | none | none | none | none | `bing-en-realmadrid-desktop.jpg` |
| Arabic (`<html lang="ar" dir="rtl">`) | Netflix | 1440 | 9 of 9 English | Served a plainer layout to this address (no favicons, green URL under the title); everything right-aligned with the interface | Right (ink right edge 1420 = box right) | Flush right; trailing punctuation moves to the left end: ".mobile, tablet and more", "...the", "...better" | No `dir`/`lang`; `text-align: start`, `direction: rtl`, `ub: isolate` | None | `bing-ar-netflix-desktop.jpg` |
| Arabic | Netflix | 390 | 7 English | Mirrored with the interface: favicon and site name right (x 347 to 373); the URL line is `direction: ltr` and sits at the left edge (x 16 to 151) | Right | Flush right. Snippets of 6 of the 7 English results are wrapped in `<span dir="ltr">`, so their end punctuation is right ("…and more." ends at the right); the first result (with sitelinks) is not, and shows "... mobile, tablet and more. Start your free" with the closing ellipsis at the left | Titles: no `dir`/`lang`; snippets: inner `<span class="" dir="ltr">` as above; no `lang`; `direction: rtl`, `text-align: start` | None | `bing-ar-netflix-phone.jpg` |
| Arabic | iPhone 17 | 390 | 4 English ("iPhone 17 - Apple", "Apple iPhone 17 (256 GB) - …") | Same as Netflix phone | Right | Flush right | Titles unmarked; all 4 snippets wrapped in `<span dir="ltr">`; no `lang` | None | `bing-ar-iphone17-phone.jpg` |
| Arabic | iPhone 17, مباراة Real Madrid | 1440 | Bing served a no-results page («لا توجد نتائج لـ iPhone 17», «لا توجد نتائج لـ مباراة Real Madrid») with half-loaded styles, for both queries | none | none | none | none | none | `bing-ar-iphone17-desktop-noresults.jpg` (kept as served; matches the earlier note in `docs/design/RESULTS.md` that Bing blanks some Arabic desktop pages to this address) |
| Arabic | مباراة Real Madrid | 390 | None (all Arabic-majority titles) | none | none | none | none | none | JSON only |

Bing's settings offer a results-language preference ("Search results languages: … I prefer results in English",
https://www.bing.com/account?setmkt=de-ch&setlang=en-us, search-result text read 2026-12-11; page not opened), which is
a filter, not a label on the page.

### Brave (blocked; published material)

| Interface | Query | View | Observation | Source |
| --- | --- | --- | --- | --- |
| English | القاهرة | 1440 | Live: HTTP 429, "Verifying you're not a bot. Quick check before you continue searching." | `brave-en-cairo-desktop-blocked.jpg` |
| Arabic | Netflix | 1440 | Live: the same 429 page | raw only (`brave-ar-netflix-desktop-top.png`) |
| English (Brave's interface) | كم عدد المسلمين في العالم؟ | desktop, dark | Published screenshot posted 2023-11-21: Arabic results in an LTR column, favicon left, Arabic titles and snippets left-aligned, mixed punctuation visibly out of place (e.g. «%73.»); no language heading or label | Linked, not copied: https://global.discourse-cdn.com/brave/original/3X/2/b/2bcbd5e8db77d9b96f60d6a5984b186d831b7f2d.png in https://community.brave.app/t/brave-search-arabic/517160 (read 2026-12-11) |
| Arabic interface | none | none | Does not exist: "Brave search user interface is not translated in Arabic" (same thread, 2023-11-22); a feature request of 2026-11-10 still asks for "Arabic UI Support" and "RTL & Text Layout Fixes: Resolving the text alignment issue (Right-to-Left / RTL)" | https://community.brave.app/t/subject-feature-request-support-for-arabic-language-in-brave-search-ui/660945 (read 2026-12-11) |
| English | Arabic query | none | A user: "the results are showing in the left side of the screen … the results of arabic research must be from right to left side just the research in arabic language … the results in english are good" (2025-03-08, closed without a reply) | https://community.brave.app/t/my-problem-with-the-result-with-brave-search-in-arabic-which-is-the-results-are-showing-up-in-the-left-side-and-it-must-be-in-the-right-side/603367 (read 2026-12-11) |

No `dir`, `lang` or computed styles could be measured for Brave.

### DuckDuckGo (blocked; little published material)

| Interface | Query | View | Observation | Source |
| --- | --- | --- | --- | --- |
| English | القاهرة | 1440 | `duckduckgo.com`: HTTP 200 but the page shows "Unexpected error. Please try again. If error persists, please email us." and no results | `ddg-en-cairo-desktop-blocked.jpg` |
| English | القاهرة | 1440 | `html.duckduckgo.com`: HTTP 403, "If this persists, please email us…" | `ddghtml-en-cairo-desktop-blocked.jpg` |
| English | القاهرة | 1440 | `lite.duckduckgo.com`: HTTP 403, same text | `ddglite-en-cairo-desktop-blocked.jpg` |
| Arabic | Netflix | 1440 | Same error page and 403 | raw only |
| Arabic interface | none | none | Exists: DuckDuckGo ships Arabic translation files (`ar_EG`, `ar_SA`, `ar_DZ`) | https://github.com/duckduckgo/duckduckgo-locales (read 2026-12-11) |
| Any | none | none | UNVERIFIED: a search-result snippet lists a Greasy Fork user script "DuckDuckGo RTL Enhancer JS: Automatically applies RTL direction to DuckDuckGo results with Persian or Arabic text", which suggests results get no per-result direction; the page itself answered 403 and was not read | https://greasyfork.org/en/scripts/by-site/duckduckgo.com (search snippet, 2026-12-11) |

No reusable published screenshot of DuckDuckGo with Arabic results was found (Wikimedia Commons' DuckDuckGo
category holds English and Spanish ones only: https://commons.wikimedia.org/wiki/Category:Screenshots_of_DuckDuckGo).
DuckDuckGo's behaviour is unknown.

### Kagi (demo page measured; help pages and feedback)

| Interface | Query | View | Observation | Source |
| --- | --- | --- | --- | --- |
| English | steve jobs (demo; no other query without an account) | 1440 | No result in another language. The markup has no `dir` attribute anywhere, no `<bdi>`, no `lang` below `<html lang="en">`; titles `h3 > a`, snippets `div.__sri-desc`, computed `text-align: start`, `direction: ltr`. None of the page's readable stylesheets has a rule with `[dir`, `:dir(`, `direction:`, `unicode-bidi`, `match-parent`, `plaintext` or `rtl`. So an Arabic result would get browser defaults: an LTR block, left-aligned, no isolation (inferred from the markup, not observed) | `kagi-en-demo-desktop.jpg` |
| Any | none | none | "Interface Language: Set the language for your interface. Interface language does not affect search results." | https://help.kagi.com/kagi/settings/general.html (read 2026-12-11) |
| English | Arabic results | none | Feedback "RTL Languages" (2025-04-18, tagged "Under Review"): "Can you please add the option to display Arabic-language content/search results in a Right-to-Left view? Reading Arabic text in a Left-to-Right view is very uncomfortable and difficult." (2025-06-03) | https://kagifeedback.org/d/6894-rtl-languages via https://kagifeedback.org/api/discussions/6894 (read 2026-12-11) |
| English | Kagi News, not Search | none | "RTL content is displayed in the wrong direction when the interface language is LTR" (2026-04-07), marked Done 2026-11-07: "This should be fixed now." | https://kagifeedback.org/d/10298 (API read 2026-12-11) |
| Arabic interface | none | none | Kagi's localisation project lists Arabic (`ar`, `ar_EG`); whether Arabic is offered in Settings was not checked | https://localazy.com/p/kagi-search (read 2026-12-11) |
| Any | none | none | Per-result translation: a post says "You can now use the tracking-free Kagi Translate to translate search results directly from the results page"; Kagi's docs (repository `kagisearch/kagi-docs`, grepped 2026-12-11) describe only a Translate widget and `!ktr` bang. UNVERIFIED for search results | https://www.reddit.com/r/SearchKagi/comments/1hxqtyv/latest_feature_announcements_from_kagi/ (search snippet), https://help.kagi.com/kagi/features/widgets.html |

## 3. Our own bidi test (Chromium 149, not an engine)

`bidi-test-chromium-desktop.jpg` renders one result five ways on an English page (Arabic title ending in
"(CBS News)", Arabic snippet ending "(CBS News)...") and on an Arabic page (English title "Netflix (Egypt) - Watch TV
Shows Online...", snippet ending "free trial..."). Measured line positions (gap to left edge, gap to right edge):

| Case | English page: Arabic title / snippet | Arabic page: English title / snippet | Order of brackets and "..." |
| --- | --- | --- | --- |
| a. No markup (Bing titles and desktop snippets, Kagi, Brave) | Flush left / flush left | Flush right / flush right | Wrong: on the English page "(CBS News)" lands on the right of the Arabic title (where an Arabic reader starts); on the Arabic page "..." moves to the left of "Netflix" |
| b. Inner `<span dir>` + `lang` (Google) | Flush left / flush left | Flush right / flush right | Right |
| c. `dir="auto"` on the title and snippet blocks | Flush right / flush right (zig-zag) | Flush left / flush left (zig-zag) | Right |
| d. `dir="auto"` + `text-align: -webkit-match-parent; text-align: match-parent` | Flush left / flush left (computed `text-align: left`, `direction: rtl`) | Flush right / flush right (computed `right`, `ltr`) | Right |
| e. `unicode-bidi: plaintext`, `text-align: start` | Flush right (zig-zag) | Flush left (zig-zag) | Right |

Cases b and d look the same; d needs no knowledge of the text's direction on the server, b does. `CSS.supports` in
this Chromium: `text-align: match-parent` false, `text-align: -webkit-match-parent` true,
`unicode-bidi: plaintext` true.

## 4. W3C guidance (quoted)

From "Structural markup and right-to-left text in HTML", https://www.w3.org/International/questions/qa-html-dir
(read 2026-12-11):

- Block elements vs the page: "Below the `html` tag, only use the `dir` attribute on structural elements on the rare
  occasions when the base direction needs to change in order for the text to display correctly."
- "Use the dir attribute on a block element only when you need to *change* the base direction of content in that
  block."
- "Correctly setting the base direction also sets the default paragraph alignment of the text."
- "Never use CSS to apply the base direction. But do use logical ('end' and 'start') on properties or values related
  to margins, padding, alignment, etc. to make it easy to manage direction changes during localisation."
- "only use `text-align` where you really need to override the alignment produced by setting the base direction with
  `dir`."
- `dir="auto"`: "Set the `dir` attribute to `auto` on forms and inserted text in order to automatically detect the
  direction of content supplied at run-time." "If the value of the dir attribute is set to auto, the browser will look
  at the first strongly typed character in the element and work out from that what the base direction of the element
  should be." "Applied to block elements, the `auto` value comes in handy when you don't know in advance the direction
  of the text inserted into a page."
- Its limit: "Note, also, how this approach is not foolproof: the final paragraph in this example is misinterpreted
  as being right-to-left text, since it begins with an Arabic character. This causes the line to be right-aligned and
  the text "right?" to be to the left of the Arabic text, with the question mark at the far left."
- The search case itself: "An online book store that carries books in many languages needs to work with the original
  book titles regardless of the language of the user interface. Thus, a Hebrew or Arabic book title may appear in an
  English interface, and vice-versa (this problem is actually much more widespread in RTL pages)."
- Language is not direction: "do not make the mistake of assuming that language declarations indicate
  directionality, or vice versa! … You must always declare the directionality using the dir attribute."

From "Inline markup and bidirectional text in HTML", https://www.w3.org/International/articles/inline-bidi-markup/
(read 2026-12-11):

- "If you know the direction of all the text involved, tightly wrap every opposite-direction phrase in markup, and use
  the `dir` attribute on that markup."
- "If you don't know the direction of text that will be inserted at run time, add `dir=auto` to any markup that
  tightly wraps the location. If there is no markup, wrap the location with a `bdi` element."
- On alignment of a block (the key line for this redesign): "If the text to be marked up is tightly wrapped by a
  *non-inline* element you would usually add the `dir` attribute to that element. In some cases this can lead to the
  block of text being aligned on the page in a way that is not desirable. To avoid this, you can add an inline
  element immediately inside the tags of the existing markup, and follow the rules below for marking up that inline
  element."
- Isolation: "when browsers encounter the `dir` attribute on an element they (directionally) **isolate** the text
  inside the element from the text surrounding it." "Without a `dir` attribute, the `bdi` element behaves as if
  `dir="auto"` had been applied."
- Punctuation and numbers: "something will go wrong if the text includes, without any special wrapping, an inline
  opposite-direction phrase that: begins or ends with neutral characters, begins with a number, is followed by a
  number, is followed by another, but logically separate, opposite-direction phrase, contains one or more nested
  phrases whose base direction is opposite to that of the phrase."
- `lang`: "much of the time you will want to wrap these phrases in markup anyway so that you can apply the `lang`
  attribute (which applies relevant fonts and other typographic behaviours, affects reading by voice browsers, spell
  checking, etc.)."
- Brackets: "up-to-date implementations of the bidi algorithm go further, and attempt to balance parentheses." (The
  article's example shows Firefox and Edge passing and Chrome and Safari failing at the time it was written.)

From the companion "Inline bidi markup examples", https://www.w3.org/International/articles/inline-bidi-markup/bidi_examples
(read 2026-12-11), the "Arabic sentence ending in (CBS News)" case:

- "It is a very common situation for punctuation or some other neutral character to appear at the end of an opposite
  direction phrase and belong with that phrase." "Because the exclamation mark is seen as LTR it joins the directional
  run that includes the text 'in Arabic'." Fix: "just put the opposite-direction phrase in an element with a `dir`
  attribute", or for injected text "Use `bdi` if there isn't already a surrounding element, otherwise put a
  `dir="auto"` on the surrounding element."
- "Like any other use of the `dir` attribute in HTML, `dir="auto"` also directionally isolates its content from its
  surroundings."
- First-strong guessing fails when the text starts with the other script: "It is possible that the search string in
  this example begins with a strong left-to-right character … In that case, there is not much we can do by default in
  the markup. To cover this case you would have to use scripting to detect the direction of the string as a whole and
  apply that to the markup." (Relevant to snippets such as "Dec 5, 2018 · تتمتع القاهرة…" or "Netflix هي خدمة…".)

Neither W3C article covers `unicode-bidi: isolate | plaintext` or `text-align: match-parent`; they advise markup over
CSS. The specs:

- CSS Writing Modes 4, https://www.w3.org/TR/css-writing-modes-4/ (read 2026-12-11): "plaintext: This value behaves as
  isolate except that for the purposes of the Unicode bidirectional algorithm, the base directionality of each of the
  box’s bidi paragraphs (if a block container) or isolated sequences (if an inline) is determined by following the
  heuristic in rules P2 and P3 of the Unicode bidirectional algorithm (rather than by using the direction property of
  the box)." "Note that unicode-bidi does not affect the direction property even in the case of plaintext, and thus
  does not affect direction-dependent layout calculations." "Because HTML UAs can turn off CSS styling, we recommend
  HTML authors to use the HTML dir attribute, <bdo> element, and appropriate distinction of text-level vs.
  grouping-level HTML elements".
- CSS Text 3, https://www.w3.org/TR/css-text-3/ (read 2026-12-11): "match-parent: This value behaves the same as
  inherit (computes to its parent’s computed value) except that an inherited value of start or end is interpreted
  against the parent’s direction value and results in a computed value of either left or right." And for plaintext:
  "if its containing block has unicode-bidi: plaintext … If the bidi paragraph to which the line box belongs … has
  strong directionality, the line box’s inline base direction is that direction" (so `start` alignment follows each
  paragraph's own direction: the zig-zag of case e).

## 5. MDN and browser support

- `unicode-bidi`, https://developer.mozilla.org/en-US/docs/Web/CSS/unicode-bidi (read 2026-12-11): "isolate: This
  keyword indicates that the element's container directionality should be calculated without considering the content
  of this element." "plaintext: This keyword makes the elements directionality calculated without considering its
  parent bidirectional state or the value of the direction property." Warning on the page: "This property is intended
  for Document Type Definition (DTD) designers. Web designers and similar authors should not override it." Baseline
  "Widely available … since July 2015".
- `text-align`, https://developer.mozilla.org/en-US/docs/Web/CSS/text-align (read 2026-12-11): "match-parent: Similar
  to `inherit`, but the values `start` and `end` are calculated according to the parent's direction and are replaced
  by the appropriate `left` or `right` value." Baseline "Widely available" with "Some parts of this feature may have
  varying levels of support."
- Support data from MDN's browser-compat-data (`css/properties/text-align.json`, `unicode-bidi.json` on `main`, latest
  commit 2026-12-11T11:04:34Z, https://github.com/mdn/browser-compat-data):
  - `text-align: match-parent`: Chrome (and Edge, Opera, Chrome Android, Samsung Internet by mirror) only as
    `-webkit-match-parent` since 16; Firefox 40; Safari 15.4 (iOS by mirror). Confirmed in Chromium 149:
    `CSS.supports('text-align','match-parent')` is false, `-webkit-match-parent` true. Write both declarations.
  - `unicode-bidi: plaintext`: Chrome 48, Firefox 50 (`-moz-` 10 to 54), Safari 11 (`-webkit-` from 6).
  - `unicode-bidi: isolate`: Chrome 48 (`-webkit-` 16), Edge 79, Firefox 50, Safari 11.

## 6. What was blocked and how

| Engine | What it showed | Fallback used |
| --- | --- | --- |
| Brave | HTTP 429, "Verifying you're not a bot. Quick check before you continue searching." (both interfaces) | Community threads and a community screenshot (linked) |
| DuckDuckGo | `duckduckgo.com` 200 with "Unexpected error. Please try again."; `html.` and `lite.` 403 "If this persists, please email us…" | Locale repository; no screenshot found; behaviour left unknown |
| Kagi | Answers only «steve jobs» without an account | Its markup and CSS on that page, help pages, feedback threads |
| Bing | Arabic desktop «iPhone 17» and «مباراة Real Madrid»: a no-results page with half-loaded styles; Arabic desktop «Netflix» came in a plainer layout (no favicons) | Kept as served; phone captures used for the same queries |
| Google | Nothing blocked in this round (web results only; no other tab requested). The "Translate this page" link was not found on phone pages; the ⋮ menu was not opened | none |
| Greasy Fork, kagifeedback.org HTML | 403 / JavaScript-only | Search snippet (marked unverified); Flarum API for Kagi |

## 7. Conclusion

(a) **Block structure.** The majority keeps the result block in the interface's direction. Google and Bing (live) and
Brave (published screenshot) never mirror a single result: on the English page an Arabic result keeps the favicon
left and the menu right; on the Arabic page an English result has the favicon right and the menu left, like every
Arabic result. Kagi's markup and CSS would do the same (inferred). DuckDuckGo: unknown.

(b) **Alignment of a foreign title and snippet.** All observed engines align them to the interface's start edge
(left on the English page, right on the Arabic page); none aligns to the text's own start, so the column never
zig-zags. They differ in the text's inner order: Google wraps the foreign title and snippet in an inline
`<span dir="rtl|ltr">` and puts `lang` on the result, which keeps brackets, ellipses and full stops on the correct
side (the W3C "inline element immediately inside" pattern). Bing does the same only for English snippets on its
Arabic phone page; elsewhere Bing, and Brave and Kagi, add nothing, and Bing's captures show the end punctuation on the
wrong side where it is unmarked (".mobile, tablet and more", "...the", "...better" on the Arabic desktop page; "...
mobile, tablet and more. Start your free" on the phone's first result). For text whose direction is not known on the server, `dir="auto"` plus `text-align: -webkit-match-parent;
text-align: match-parent` gives the same picture as Google's (our test, case d); `dir="auto"` alone or
`unicode-bidi: plaintext` reproduces the zig-zag.

(c) **Grouping or labels.** None. No engine groups other-language results, adds a "Results in English" heading or a
per-result language label; results are interleaved by rank. The only per-result addition is Google's "Translate this
page" / «ترجم هذه الصفحة» link in the site row, seen on desktop only (3 of 7 Arabic results on the English page; 9 of 10
on the Arabic «Netflix» page), and Google's documented option to show machine-translated titles and snippets.

## 8. Not verified

- DuckDuckGo's rendering of other-language results (all three front ends blocked; no published picture found).
- Brave's markup and computed styles; Brave has no Arabic interface, so case 2 does not exist there.
- Kagi with a real Arabic result (inferred from its demo page's markup and CSS) and whether Kagi offers an Arabic
  interface or a per-result translate action in Search.
- Whether Google's phone page offers "Translate this page" inside the ⋮ menu; whether Bing offers it in its result
  menu (not opened).
- The Greasy Fork DuckDuckGo RTL user script (search snippet only).

## 9. Files

Captured (all 2026-12-11, cropped JPEG): `google-en-cairo-desktop.jpg`, `google-en-cairo-phone.jpg`,
`google-en-realmadrid-desktop.jpg`, `google-ar-netflix-desktop.jpg`, `google-ar-netflix-phone.jpg`,
`google-ar-iphone17-desktop.jpg`, `google-ar-iphone17-phone.jpg`, `google-ar-realmadrid-desktop.jpg`,
`google-ar-realmadrid-phone.jpg`, `bing-en-cairo-desktop.jpg`, `bing-en-cairo-phone.jpg`,
`bing-en-realmadrid-desktop.jpg`, `bing-ar-netflix-desktop.jpg`, `bing-ar-netflix-phone.jpg`,
`bing-ar-iphone17-phone.jpg`, `bing-ar-iphone17-desktop-noresults.jpg`, `brave-en-cairo-desktop-blocked.jpg`,
`ddg-en-cairo-desktop-blocked.jpg`, `ddghtml-en-cairo-desktop-blocked.jpg`, `ddglite-en-cairo-desktop-blocked.jpg`,
`kagi-en-demo-desktop.jpg`, and our own `bidi-test-chromium-desktop.jpg`. Published pictures are linked only.
