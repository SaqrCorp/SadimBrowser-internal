# How search engines are built, look and behave (research of 2026-12-10)

The owner asked for this before any more building: how the large and the small engines work underneath, what their
pages look like, how they behave, and what Nour should take from each. Every later pull request (security, backend,
interface, documentation) cites a row of the decision map at the end.

**Method.** Every claim cites a page opened on 2026-12-10. **UNVERIFIED** marks what no opened source confirmed.
Pages were captured from the sandbox as an ordinary visitor with Chromium (1280 by 800 desktop, 390 by 844 phone); no
challenge was solved, no block worked around, and no path a robots.txt disallows was fetched by script. Captures are in
`docs/research/2026-12-10/`. This is a research document: it names other engines. The public site and the product
never do (`AGENTS.md`, section 5).

**Superseded in part (second round, same day):** [RESULTS_PAGES.md](RESULTS_PAGES.md) replaces this document's
layout findings and decisions (sections 1, 7 and 9, and the favicon item in section 10) with 153 captures and the
engines' own documentation; the privacy, Arabic retrieval and accessibility findings here still stand.

Contents: 1. What we could see live. 2. The large engines. 3. The independent engines. 4. Open-source engines and
Arabic retrieval. 5. Apple's philosophy, accessibility and Arabic type. 6. What each does well. 7. What Nour takes.
8. What Nour leaves out. 9. Decision map. 10. Owner decisions.

## 1. What we could see live

| Engine | Results page | Home or other page |
| --- | --- | --- |
| Google | Blocked: "unusual traffic" check, English and Arabic (`google-en.jpg`) | Home loads in both; Arabic suggestions load (`google-suggest-ar.jpg`) |
| Bing | Loads in English and Arabic (`bing-en.jpg`, `bing-ar-masr.jpg`, `bing-ar-phone.jpg`) | Suggestions did not open (`aria-expanded="false"`) |
| DuckDuckGo | "Unexpected error" | Home loads in Arabic |
| Brave Search | HTTP 429 | Home loads, dark (`brave-home.jpg`) |
| Mojeek | Captcha | Home loads (`mojeek-home.jpg`) |
| Marginalia | "Wait a moment" bot notice with a syntax help panel (`marginalia.jpg`) | |
| Ecosia, Qwant | HTTP 403; "Access is temporarily restricted" | |
| Kagi | Needs an account | Home, English only, even with `Accept-Language: ar` |
| Arabic Wikipedia | Loads (`wiki-ar-search.jpg`) | Suggestions load (`wiki-suggest-ar.jpg`) |

What the captures show:

- **Bing in Arabic works for «مصر» and fails for «الأهرامات».** With `cc=EG` the second query answered «لا توجد
  نتائج لـ الأهرامات» (no results; `bing-ar.jpg`). The same failure came back to a separate curl in the research for
  section 2, which also saw ten centimetre-to-feet converters for the same query. An automated client may get altered
  results (UNVERIFIED), so this is a sign, not a measurement; it is still the class of failure Nour's eval exists to
  catch.
- **Bing's Arabic count reads «2’300’000 النتائج»:** Western digits grouped by a typographic apostrophe inside an
  Arabic page, and the plural noun where Arabic counts take «نتيجة». Dates on the same page were Hijri («4 ربيع الأول
  1448 بعد الهجرة»). One digit system per page, chosen on purpose, is the lesson.
- **Bing's result block** (`bing-en.jpg`, `bing-ar-masr.jpg`): a single column of about 650 px; a site row (a 32 px
  favicon in a circle, the site name, a breadcrumb `https://… › wiki › …`), the title as an underlined link in
  purple-blue, a two-line snippet with a date first. In Arabic the breadcrumb stays left to right inside a right to
  left row, and an English Wikipedia result sits among Arabic ones with its own direction.
- **Suggestions, two ways.** Google's Arabic list (`google-suggest-ar.jpg`): a combobox with
  `aria-autocomplete="both"` and `aria-activedescendant`, ten rows, a search glyph per row, one entity row with a
  picture and a line, and a "report inappropriate predictions" link (`الإبلاغ عن عبارات بحث مقترحة غير ملائمة`).
  Arabic Wikipedia's list (`wiki-suggest-ar.jpg`): `aria-autocomplete="list"`, a thumbnail and a description per
  article, the redirect that matched in brackets («تمت إعادة التوجيه من الاهرامات») and a last row "search pages that
  contain …". Typing «الاهرا» without the hamza found «الأهرام»: the fold is the feature.
- **Arabic Wikipedia's results** (`wiki-ar-search.jpg`): right to left, a thumbnail, the title, a snippet, the size
  and date of the article, a line saying whether the page exists, and a box for sister projects.

![Bing, English results](2026-12-10/bing-en.jpg)
![Bing, Arabic results for «مصر»](2026-12-10/bing-ar-masr.jpg)
![Bing, no results for «الأهرامات»](2026-12-10/bing-ar.jpg)
![Google's Arabic suggestions](2026-12-10/google-suggest-ar.jpg)
![Arabic Wikipedia's suggestions](2026-12-10/wiki-suggest-ar.jpg)

## 2. The large engines

### Google

- **Architecture.** "Google Search works in three stages" (crawling, indexing, serving); duplicates are clustered
  and "the one that's most representative of the group" is shown
  (https://developers.google.com/search/docs/fundamentals/how-search-works). The 1998 paper keeps "two sets of
  inverted barrels", a small one of title and anchor hits checked first, and sets the PageRank damping "d to 0.85"
  (https://www.cs.cmu.edu/~christos/courses/826-resources/PAPERS+BOOK/google-anatomy.pdf). Bigtable keys rows by
  reversed URL, so a domain's pages sit together (https://research.google.com/archive/bigtable-osdi06.pdf). Caffeine
  (2010) moved from rebuilds "every couple of weeks" to continuous updates
  (https://developers.google.com/search/blog/2010/06/our-new-search-index-caffeine).
- **Ranking systems** (https://developers.google.com/search/docs/appearance/ranking-systems-guide): freshness ("query
  deserves freshness"), deduplication, original reporting "ahead of those who merely cite it", passage ranking, link
  analysis, site diversity ("generally won't show more than two web page listings from the same site in our top
  results"), spam detection. Spelling: "one out of 10 search queries is misspelled"
  (https://blog.google/products-and-platforms/products/search/abcs-spelling-google-search/).
- **Security and privacy.** SafeSearch Filter, Blur, Off; Filter by default for users who may be under 18
  (https://support.google.com/websearch/answer/510). A malware warning "beneath the site URL"
  (https://support.google.com/websearch/answer/45449). Queries are logged with IP and a cookie ID
  (https://policies.google.com/privacy). One anonymous request got `AEC` and `NID` cookies.
- **Design.** A text result is attribution (favicon, site name, domain and breadcrumb), title link, snippet and a
  byline date (https://developers.google.com/search/docs/appearance/visual-elements-gallery). Since January 2025 a
  phone shows the domain only (https://developers.google.com/search/blog/2025/01/simplifying-breadcrumbs). Theme:
  device default, dark or light (https://support.google.com/websearch/answer/10633314). Fonts, column width and link
  colours on results: UNVERIFIED (the results page was blocked).
- **Behaviour.** Autocomplete leaves out violent, sexually explicit, hateful or dangerous predictions and rumours after
  a news event, and "doesn't prevent anyone from completely typing out a search query"
  (https://support.google.com/websearch/answer/7368877). "/" returns to the box. When very confident the spelling is
  corrected "but we'll always let you know and provide a way to get back to your original spelling".
- **Arabic.** "almost all our Arabic queries ... are completely undiacritized"
  (https://research.google.com/pubs/archive/38079.pdf). The Arabic results page answered a script-free client with a
  JavaScript notice in `<html dir="rtl" lang="ar-US">`, so its Arabic layout is UNVERIFIED.

### Bing

- **Ranking**, "in general order of importance": relevance, quality and credibility, user engagement, freshness,
  location and language, page load time (https://support.microsoft.com/en-us/bing/how-bing-delivers-search-results).
  Learned ranking from RankNet (2005) to LambdaMART
  (https://www.microsoft.com/en-us/research/publication/from-ranknet-to-lambdarank-to-lambdamart-an-overview/).
  BitFunnel replaced an inverted index with bit-sliced signatures for "operational cost savings"
  (https://www.microsoft.com/en-us/research/publication/bitfunnel-revisiting-signatures-search/). IndexNow lets sites
  push changed addresses (https://www.indexnow.org/documentation).
- **Security and privacy.** SafeSearch Strict, Moderate (default), Off
  (https://support.microsoft.com/en-us/bing/blocking-explicit-content-with-safesearch). Result links go through a
  click redirect (`/ck/a?...`) and the page sets `origin-when-cross-origin`, so clicks are logged. The 2010 promise to
  delete IPs at six months is not repeated in today's statement (UNVERIFIED that it still holds).
- **Design and behaviour.** Landmarks, a skip link and a light, dark or system choice
  (https://support.microsoft.com/en-us/bing/accessibility-in-bing). Pagination is a `<nav>` with "Page 2" and "Next
  page"; the empty state echoes the query and says to check the spelling. Arabic gets `dir="rtl" lang="ar"`, a
  separate right to left stylesheet and Arabic labels throughout.

### DuckDuckGo

- **Architecture.** Its own crawler, with "traditional links ... which we largely source from Bing"
  (https://duckduckgo.com/duckduckgo-help-pages/results/sources); two script-free versions of results
  (https://duckduckgo.com/duckduckgo-help-pages/features/non-javascript); no result counts, because "we cannot easily
  determine the number of results ... ahead of time"
  (https://duckduckgo.com/duckduckgo-help-pages/results/number-of-results).
- **Privacy.** "We don't save your IP address alongside your searches" (https://duckduckgo.com/privacy); a referrer
  meta tag keeps the query from the site clicked, with a redirect only as a fallback
  (https://duckduckgo.com/duckduckgo-help-pages/results/rduckduckgocom); favicons are fetched by its servers, not the
  reader's browser (https://duckduckgo.com/duckduckgo-help-pages/privacy/favicons); settings can live in the address
  instead of cookies (https://duckduckgo.com/duckduckgo-help-pages/privacy/no-tracking).
- **Behaviour.** "↓ or j goes to the next search result", "/ or h goes to the search box"
  (https://duckduckgo.com/duckduckgo-help-pages/features/keyboard-shortcuts). Its Arabic page is `lang="ar-JO"` with
  no `dir` in the served HTML; direction comes later from script (UNVERIFIED).

## 3. The independent engines

- **Brave Search.** Its own index since 2023: "We've removed all search API calls to Bing"
  (https://brave.com/blog/search-independence/). Cookies hold settings only, with "the same cookie names and set of
  cookie values" for everyone (https://search.brave.com/help/anonymous-cookies). Queries are "not grouped based on the
  user, device or IP address" (https://search.brave.com/help/privacy-policy). Goggles re-rank with rules where
  "discard > boost > downrank" (https://github.com/brave/goggles-quickstart/blob/main/getting-started.md).
- **Kagi.** Its own Teclis and TinyGem indexes plus a dozen paid sources a query
  (https://help.kagi.com/kagi/search-details/search-sources.html); block, lower, raise or pin a domain
  (https://help.kagi.com/kagi/features/website-info-personalized-results.html); a 0.24 MB results page with an LCP of
  0.5 s (https://help.kagi.com/kagi/search-details/search-speed.html); keys `/`, `j`, `k`, Enter, Escape, `?`
  (https://help.kagi.com/kagi/features/search-operators.html).
- **Mojeek.** Its own crawler, past 9 billion pages (https://www.mojeek.com/about/). The IP "is replaced with a
  two-letter code showing your country", logs go after 90 days, a term enters statistics only after 20 searches
  (https://www.mojeek.com/about/privacy/). A 6.6 KB home page set in Arial with green accents.
- **Marginalia.** One machine; a small "priority index" of title and high TF-IDF terms read before the full one; BM25
  with bonuses (https://github.com/MarginaliaSearch/MarginaliaSearch/blob/master/code/index/readme.md); a query budget
  of "100-250ms" (https://www.marginalia.nu/log/a_123_index_io/); one keyword map per language, because a mixed one
  mixes homographs; Arabic is not among its languages (https://www.marginalia.nu/log/a_126_multilingual/).
- **EUSP (Qwant and Ecosia).** A shared European index sold as an API at "under 300 ms at the median"
  (https://staan.ai/); how it is built is not published (UNVERIFIED).
- **Arabic.** None of the independent home pages sets `dir` or offers Arabic to an Arabic `Accept-Language`. That is
  the gap Nour is for.

## 4. Open-source engines and Arabic retrieval

- **Lucene and Elasticsearch.** BM25 with k1 1.2 and b 0.75 (`BM25Similarity.java`); SQLite FTS5, which D1 runs, has
  them "hard-coded at 1.2 and 0.75" (https://www.sqlite.org/fts5.html). The Arabic analyzer normalises alef forms, ى to
  ي, ة to ه, removes tatweel and harakat, and its stemmer lets an article leave 2 letters and و leave 3
  (`ArabicStemmer.java`). Reciprocal rank fusion defaults to k 60, with per-list weights since 9.2
  (https://www.elastic.co/docs/reference/elasticsearch/rest-apis/retrievers/rrf-retriever).
- **Tantivy.** Postings in blocks of 128, delta coded; "fast fields" are columns for random access
  (https://raw.githubusercontent.com/quickwit-oss/tantivy/main/ARCHITECTURE.md).
- **Vespa.** Three ranking phases: a cheap first phase, a second on the best hits, a global phase across merged hits
  (https://docs.vespa.ai/en/ranking/phased-ranking.html). Nour has the same three: `rankWiki`, the title rerank in
  `searchWiki`, and `fuse`.
- **Meilisearch and Typesense.** Exactness is a ranking rule; one typo from 5 letters, a typo on the first letter
  counts as two (https://www.meilisearch.com/docs/learn/relevancy/typo_tolerance_settings); prefix search on the last
  word only (https://www.meilisearch.com/docs/learn/engine/prefix); when too few documents have every word, Typesense
  drops the rarest word first (https://typesense.org/docs/30.0/api/search.html).
- **Near-duplicates.** 64-bit SimHash with k 3 for web pages (https://research.google.com/pubs/archive/33026.pdf);
  shingle resemblance (Broder 1997). At Nour's size, comparing the stem sets of 50 headlines costs microseconds.
- **Arabic light stemming.** Larkey, Ballesteros and Connell remove articles "if this leaves 2 or more" letters
  (https://ciir.cs.umass.edu/pubfiles/ir-249.pdf). Nour keeps 3 after any prefix, so a search for دم misses الدم.

What this means for Nour's code, read at `882d296`: the Wikipedia and news lists never share an address, so RRF
never adds two votes for one result; it interleaves the lists by rank and weight. Two outlets carrying one wire story
are two results, because only the address is compared (`canonicalUrl`). `searchNews` falls from "every word" straight
to "any word".

## 5. Apple's philosophy, accessibility and Arabic type

- **Principles.** The old triad "clarity, deference, depth" ("Deference ... help people understand and interact with
  content while never competing with it") is from Apple's iOS 7 to iOS 15 guidance (archived:
  https://web.archive.org/web/20211231121402/https://developer.apple.com/design/human-interface-guidelines/ios/overview/themes/).
  The current page, reintroduced on 2026-06-08, names Purpose, Agency, Responsibility, Familiarity, Flexibility,
  Simplicity, Craft and Delight: "Stay out of the way"; "Only collect what your product needs to function"; "Don't
  mistake delight for decoration" (https://developer.apple.com/design/human-interface-guidelines/design-principles).
- **Search fields.** "Use placeholder text to help people know what they can search for"; "Provide the most relevant
  search results first"; "Clearly display the current scope of a search"
  (https://developer.apple.com/design/human-interface-guidelines/search-fields,
  https://developer.apple.com/design/human-interface-guidelines/searching).
- **Colour, motion, type.** Contrast "no lower than 4.5:1 ... strive for a contrast ratio of 7:1, especially in small
  text" (https://developer.apple.com/design/human-interface-guidelines/color); "Don't add motion for the sake of
  adding motion" and, under Reduce Motion, fades instead of movement
  (https://developer.apple.com/design/human-interface-guidelines/motion); "avoid light font weights"
  (https://developer.apple.com/design/human-interface-guidelines/typography).
- **Right to left.** Mirror navigation and controls that show progress or direction; never flip the digits of a
  number, logos, or real objects such as clocks
  (https://developer.apple.com/design/human-interface-guidelines/right-to-left).
- **The suggestion list.** The WAI-ARIA combobox: focus stays in the box, `aria-activedescendant` names the option,
  Escape closes, the list is outside the tab order (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/). A page with
  more than one search landmark labels each (https://www.w3.org/WAI/ARIA/apg/patterns/landmarks/examples/search.html).
- **WCAG 2.2** (https://www.w3.org/TR/WCAG22/): focus visible and not obscured (2.4.7, 2.4.11), targets 24 by 24 px
  (2.5.8), text 4.5:1 and components 3:1 (1.4.3, 1.4.11), no sideways scrolling at 320 px (1.4.10), consistent
  navigation (3.2.3). A result count on a freshly loaded page is not a status message
  (https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html).
- **Arabic type.** "Cursive scripts do not admit gaps between their letters for either justification or
  letter-spacing" (https://www.w3.org/TR/css-text-3/); Arabic-Indic digits in Egypt, Saudi Arabia and Iraq, European
  digits in Algeria and Morocco (https://www.w3.org/TR/alreq/, 6.1.2); isolate injected text with `<bdi>` or
  `dir="auto"` (https://www.w3.org/International/articles/inline-bidi-markup/).
- **Contrast of Saqr Tech's palette**, by the WCAG formula: gold `#DAA842` is 2.17:1 on white (never text on light)
  and 8.26:1 on ink; gold text `#8A6420` is 5.35:1 on white; slate `#535B68` is 6.85:1 on white and 2.62:1 on ink
  (light only).
- **Lighthouse.** Performance weighs TBT 30%, LCP 25%, CLS 25%, FCP and Speed Index 10% each
  (https://developer.chrome.com/docs/lighthouse/performance/performance-scoring). With one deferred script, the risks
  are the font and the server's time to the first result, and layout shift.

## 6. What each does well

| Engine | What it does well |
| --- | --- |
| Google | Clusters duplicates and shows one; at most two results per site at the top; a spelling fix always offers the way back |
| Bing | A clean, dense result block; a real right to left stylesheet and Arabic labels; landmarks and a skip link |
| DuckDuckGo | No IP with queries; referrer meta instead of click redirects; settings without an ID |
| Brave Search | Its own index; settings-only cookies, the same for everyone; rules that re-rank in a fixed order |
| Kagi | A light page (0.24 MB) and a full keyboard |
| Mojeek | Country instead of IP; logs deleted after 90 days |
| Marginalia | A small priority index read first; one index per language |
| Open source | BM25 defaults, exactness as a rule, fallback that drops one word, light Arabic stemming |
| Arabic Wikipedia | Says which redirect matched; folds the hamza when suggesting |

## 7. What Nour takes, in Saqr Tech's own look

1. **One quiet result block**, from Google's gallery and Bing's markup: source row (letter tile, name, breadcrumb
   isolated left to right), title, snippet, honest labels. Nour already has it; the interface pass checks every state
   against it, in both directions.
2. **Duplicates collapsed** (Google's clustering): a wire story carried by several outlets shows once, best ranked
   first, the others named on it.
3. **Exactness first, then fusion** (Vespa's global phase, Meilisearch's exactness rule): bands of exact title, every
   query word in the title, the rest; reciprocal rank inside each band.
4. **Drop one word before any word** (Typesense) in the news fallback.
5. **At most two results per site on a page's top** (Google's site diversity), so one outlet cannot fill page one.
6. **Privacy as DuckDuckGo, Brave and Mojeek practise it, and stricter**: no query log, no IP with a query, cookies
   for settings only, no click redirect, `Referrer-Policy: no-referrer` (already set), no third-party request from the
   reader's browser.
7. **A spelling fix that always shows the way back** (Google), already built; keep it.
8. **Suggestions as the WAI-ARIA combobox with `aria-autocomplete="list"`** (Wikipedia's choice, not Google's
   `both`): an inline tail inside a right to left field is hard to read.
9. **Apple's principles as rules a screen can be checked against**: content first and nothing competing with it; one
   accent; contrast 4.5:1 at least and 7:1 for small text where the palette allows; motion only when it explains, zero
   under reduced motion; no light weights; mirror direction, never digits, logos or the clock.
10. **One digit system per page**, from the page's language (Arabic-Indic in Arabic, as `ar-EG` gives), never Bing's
    mixed count.
11. **Budgets that block a release**, as Kagi publishes its own: HTML plus CSS under 50 KB, server p95 under 50 ms,
    Lighthouse 95+ in both languages (`eval/README.md`).

## 8. What Nour leaves out, and why

- **Click logging and engagement ranking** (Bing): needs a log of who clicked what; Nour keeps none.
- **Learned ranking** (RankBrain, BERT, LambdaMART): needs judged data and inference Nour does not have on Workers
  Free; a judged Arabic set comes first (`eval/`).
- **Personalised suggestions**: need a history per person.
- **A summary on every query**: Wasl answers when asked ("Ask Wasl"), not on every search.
- **Scraping any engine's results**, or working around a block: none was done here, and none will be.
- **Favicons fetched by the reader's browser**: a request to every site on the page. Letter tiles stay; a proxy in
  the Worker is an owner decision (section 10).
- **Apple's materials, San Francisco and system blue**: Saqr Tech's palette and type, IBM Plex Sans Arabic and Sora.
- **Inline completion and Tab to accept**: Tab leaves the field, as the APG says.
- **An onion service, a separate lite page, dozens of style settings**: the page already works without script.

## 9. Decision map

Each later pull request cites these rows.

| PR | Change | Research behind it |
| --- | --- | --- |
| Security | Robots patterns matched in linear time; today a 5-star rule against a 200-character path takes 11.3 s in Node (measured 2026-12-10) | RFC 9309 section 2.2.3 (`*` and `$`) and section 3 ("treat the content of a robots.txt file as untrusted"); OWASP's ReDoS page (https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS) |
| Security | Feed items and tags found by scanning, not by lazy patterns; today 180 KB of unclosed `<item` takes 621 ms | RFC 9309 section 2.5 (a parsing limit protects the system); Workers Free has 10 ms of CPU (https://developers.cloudflare.com/workers/platform/limits/) |
| Security | A feed that redirects to another host obeys that host's robots.txt | RFC 9309 section 2.3.1.2 (robots redirects stay with the first authority, so a feed on a new host needs that host's rules); DuckDuckBot and NourBot both promise to respect robots.txt |
| Security | Rate limit per IPv6 /64 and no reset of every count when the table fills | Brave keeps IPs for bot checks only and they "are deleted within seconds" (https://search.brave.com/help/privacy-policy): Nour's limiter keeps an address in memory for its one-minute window only; one IPv6 subscriber gets a /64, as Wasl's `ipBucket` assumes |
| Security | `nosniff` on every response, HSTS on pages, suggestions never cached when limited | HSTS "informs browsers that the host should only be accessed using HTTPS" (https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Strict-Transport-Security); `nosniff`: "the MIME types advertised in the Content-Type headers should be respected" (https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Content-Type-Options) |
| Backend | Collapse near-duplicate news | Google's deduplication; Broder; Manku |
| Backend | Bands of exactness, then RRF inside them | Vespa global phase; Meilisearch exactness; Typesense buckets |
| Backend | Drop one word before any word in news | Typesense `drop_tokens_threshold` |
| Backend | At most two results per site in the top ten | Google's site diversity |
| Backend | Article stripping to 2 letters | Lucene `ArabicStemmer`; Larkey 2002 (needs a shard rebuild: an owner decision) |
| Interface | Checkable principles in `docs/DESIGN.md`, every departure from the owner's concept explained | Apple's principles and HIG pages; WCAG 2.2; alreq |
| Interface | The suggestion list as the APG combobox, a polite count, Escape twice clears | APG combobox; Wikipedia's capture |
| Interface | Focus rings in gold text on light and gold on dark; 44 px targets on touch | WCAG 2.4.7, 2.4.11, 2.5.8; the palette's contrast above |
| Interface | Lighthouse 95+ in both languages, measured | Lighthouse scoring |
| Docs | Architecture as the code is; how to run, test, deploy and debug | Every row above, and the measurements in `eval/results/` |

## 10. Owner decisions

- `[CONFIRM]` **Favicons.** Letter tiles today. Recommended: keep them in v0.1; a proxy through the Worker (as
  DuckDuckGo does) costs a request per new site and a cache, so it waits for a custom domain and the Cache API.
- `[CONFIRM]` **A published privacy line.** Recommended: "Nour keeps no log of searches and no address with a
  query; cookies hold your settings only", in both languages on the home's footer, once the owner agrees it is true of
  the deploy (Cloudflare's own request logs are outside Nour's code).
- `[CONFIRM]` **Hijri dates as an option.** Recommended: not now; the instant answer already gives today's date in
  both calendars.
- `[CONFIRM]` **Domain rules (raise, lower, block)** like Kagi and Brave. Recommended: after v0.1, kept in a cookie,
  at most 25 domains.
