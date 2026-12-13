# What a results page is made of (research of 2026-12-10, second round)

The owner rejected the first live site as "a regular list": generic icons for every site, settings crowding the
header, no pictures and research that was too thin to defend a single choice. This document starts again from
evidence: 153 live captures of real results pages for twelve kinds of query in Arabic and English, phone and
desktop, and about 55 primary pages from the engines' own documentation, read on 2026-12-10. Every design and ranking
choice in the pull requests after it cites a section here. It supersedes the layout parts of
[ENGINES.md](ENGINES.md) (sections 1, 7 and 9); that document's privacy, Arabic retrieval and accessibility findings
still stand.

**Method.** Each claim names its source: a capture in [captures/2026-12-10/](captures/2026-12-10/) or a page opened
on 2026-12-10 (URL given). **UNVERIFIED** marks what no opened source confirmed. Captures were made as an ordinary
visitor with Chromium at 1366 by 900 (desktop) and 390 by 844 (phone), the browser's locale `ar-EG` or `en-US` by the
query's language;
no challenge was solved and no block worked around. This is a research document and names other engines; the product
never does (`AGENTS.md`, section 5).

Contents: 1. What could be captured. 2. One result. 3. Modules by query. 4. The article panel. 5. Top stories and
pictures. 6. Tabs. 7. Where settings live. 8. Related searches. 9. Ranking, as the engines publish it. 10. Pictures:
where they come from and what it costs. 11. Decision map. 12. Owner decisions.

## 1. What could be captured

Twelve query kinds, each in Arabic and English: a place («أهرامات الجيزة», "pyramids of giza"), a person («نجيب
محفوظ», "naguib mahfouz"), news («التضخم في مصر», "egypt inflation"), how-to («طريقة تجديد جواز السفر المصري»), a
product, a definition ("photosynthesis"), a team («النادي الأهلي»), a recipe («كشري», "koshari recipe"), a unit ("100
km to miles"), something local ("pharmacy near me"), an ambiguous word («عين», "jaguar") and the weather («طقس
القاهرة»).

| Engine | Result | Why |
| --- | --- | --- |
| Google | Blocked | `/sorry/` "unusual traffic" page on the first query |
| Brave Search | Blocked | HTTP 429 |
| DuckDuckGo | Blocked | HTTP 418; the HTML version 403 |
| Kagi | Blocked | Turnstile challenge before any result |
| Yandex | Blocked | Captcha |
| Bing | Partly | HTTP 200, but "There are no results for pyramids of giza" for most queries from the sandbox (`bing-place-en-desktop.jpg`) |
| Startpage | **All 48** | Google's results, Startpage's own layout |
| Yahoo | **All 48** | Bing's results, Yahoo's own layout |

So the two working captures show **the two largest indexes' results in two different layouts**. Where the engines
that blocked us document their page, their own help pages are cited instead (sections 2 to 9).

## 2. One result

Every captured result, on both engines, in both languages and both widths, is made of the same five parts in the same
order (`startpage-person-ar-desktop.jpg`, `yahoo-news-ar-desktop.jpg`, `startpage-news-en-desktop.jpg`):

1. **The site's own icon** in a small circle, at the reading start.
2. **The site's name** on one line ("ويكيبيديا", "البنك المركزي المصري", "Trading Economics") and under it the
   **address as a breadcrumb** (`https://www.cbe.org.eg › ar › economic-research`), left to right even on an Arabic
   page.
3. **The title** as the link, the largest text of the block.
4. **The snippet**, with the query's words in bold, opened by the **date** when there is one ("20 hours ago ·",
   "Nov 9, 2026 ·", `yahoo-news-ar-desktop.jpg`).
5. Sometimes: a picture at the reading end (Yahoo's recipe and news results, `yahoo-recipe-en-phone.jpg`), section
   links under an official site (`yahoo-team-ar-phone.jpg`, «النادي · عضوية النادي · فروع وخدمات النادي»), or rich
   attributes such as a rating.

Google documents the same anatomy: every result carries "the name of the site, favicon, and URL to the web page"; a
text result has "attribution, a title link, a snippet", a byline date ("the date that Google estimates the web page
was updated or published") and may show "the page's most relevant image" and sitelinks
(https://developers.google.com/search/docs/appearance/visual-elements-gallery). The favicon is read from the site's
`<link rel="icon">` and must be square, "at least 8x8px", larger than 48 by 48 recommended
(https://developers.google.com/search/docs/appearance/favicon-in-search). DuckDuckGo serves favicons "from our servers
rather than from websites directly" (https://duckduckgo.com/duckduckgo-help-pages/privacy/favicons). Brave's API gives
each result `meta_url.favicon`, `age` and `thumbnail` (https://api-dashboard.search.brave.com/api-reference/web/search/get).

**What this rules out:** the first round's tinted letter tiles for every site, the date as a separate line, and an
icon in front of the title. **What Nour does:** each site's real icon, copied once into Nour's own assets (section
10); the site name over the breadcrumb; the title; the date then " · " then the snippet; a square picture at the
reading end when the story or article has one; section links under the first result when it is a Wikipedia article.
A lettermark remains only for a site with no usable icon.

## 3. Modules by query

What appeared above, among and beside the ten results, by query kind (desktop unless noted). "Panel" is the box about
one thing, beside the results on desktop and above them on a phone.

| Query kind | Startpage (Google's results) | Yahoo (Bing's results) | Nour |
| --- | --- | --- | --- |
| Place | Results only in the Arabic capture; the panel appears for people and things (`startpage-person-ar-desktop.jpg`) | Wikipedia sections as cards, an images row, related searches (`yahoo-place-ar-desktop.jpg`) | Panel with lead image, Wikidata description and facts; section links under the article |
| Person | Panel with a portrait and dates «كاتب مصري» and the two years | Panel: three pictures, Born and Died tiles, overview, relationships, "Quick facts" (`yahoo-person-en-desktop.jpg`) | Panel; facts in one list, born and died each joined with its place |
| News | Dated results only; filter row "All regions, Safe Search, Any time" (`startpage-news-en-desktop.jpg`) | Dated results, "People also ask", related searches in the right column (`yahoo-news-en-desktop.jpg`) | Top stories with pictures first, then dated results |
| Definition | Panel: name, one-line description, picture, Wikipedia text | Dictionary box, then results; panel with picture (`yahoo-definition-en-desktop.jpg`) | Panel when Wikipedia has the article |
| Unit | Converter with unit menus above the results | Converter box above everything (`yahoo-unit-en-desktop.jpg`) | Instant answer (built) |
| Ambiguous | Results mixing senses (the animal on Wikipedia, the brand's site); a panel for the brand with a large photo | Sitelinks under the brand's site, a panel for the brand, a map, related searches (`yahoo-ambiguous-en-desktop.jpg`) | Exact title in the panel, other senses in related searches |
| Team | Results only in the Arabic capture (official site, social accounts, Wikipedia) | Standings table, news cards with thumbnails, players, sitelinks (`yahoo-team-ar-phone.jpg`) | Panel, top stories; no live tables (Nour has no sports feed) |
| Recipe | Not compared | Recipe cards with pictures, ratings and calories; related searches at the end (`yahoo-recipe-en-phone.jpg`) | Results with pictures where the page gives one |
| Weather, local | Not compared | Forecast links, a map with listings | Out of scope for v0.1: no weather source, no location |

The rule both pages follow, and Google states for top stories, is that a module appears "when we detect a search query
is news-oriented", chosen automatically (https://support.google.com/news/publisher-center/answer/9607026): **modules
follow the query; none is fixed**. Nour's page already chooses an instant answer by the query; this round adds the
panel's picture and facts, pictures in top stories, and section links, each only when there is something to show.

## 4. The article panel

What the panels show, in order (`startpage-person-ar-desktop.jpg`, `yahoo-person-en-desktop.jpg`,
`startpage-person-en-phone.jpg`):

- the **picture** first or beside the name, cropped to a wide frame;
- the **name** and a **one-line description** («كاتب مصري», "Egyptian writer", "Former British car company");
- the **lead text** of Wikipedia, cut, with "Wikipedia" as the source link;
- **facts** as label and value pairs ("Born Dec 11, 1911", "Founded 1934", "Cause of death");
- on a phone, the panel comes **before** the results (`startpage-person-en-phone.jpg`).

Google: panels are generated for entities from "various sources across the web"
(https://support.google.com/knowledgepanel/answer/9163198). Kagi's most common widget is a "Wikipedia summary and
infobox" (https://help.kagi.com/kagi/features/widgets.html).

**Where Nour's data comes from.** Arabic Wikipedia's infoboxes are often filled from Wikidata at render time, so the
dump's wikitext has few facts (checked on the 2026-12-06 CirrusSearch dump: most person infoboxes have no birth date
in their parameters). The builder therefore reads, for the 30,000 most read articles, the lead image from the
PageImages API with `pilicense=free` ("the single most appropriate thumbnail", free licences only:
https://www.mediawiki.org/wiki/Extension:PageImages), its licence and author from `imageinfo`, and the description and
up to six facts from Wikidata (CC0). Sections are the article's level-2 headings from the dump. All of it is static
`x/` files beside the shards: no API call at search time.

**Credits.** The text keeps "CC BY-SA 4.0" with its link. Facts say "Facts from Wikidata (CC0)". The picture names its
author and licence and links to the file's description page, which carries the full attribution; CC BY 4.0 §3(a)(2)
allows attribution "by providing a URI or hyperlink to a resource that includes the required information"
(https://creativecommons.org/licenses/by/4.0/legalcode.en). Whether CC BY-SA 4.0 has the same clause is UNVERIFIED (not
opened); it is an owner item in section 12. Commons asks reusers to credit the author, not the uploader
(https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia).

## 5. Top stories and pictures

Yahoo's team page shows news as a row of cards, each a wide picture over the outlet and the headline, with the time
(`yahoo-team-ar-phone.jpg`: «جريدة الدستور · 11hrs ago»). Google's top stories are "automatically selected" for
news-oriented queries, with a link to the News tab
(https://support.google.com/news/publisher-center/answer/9607026). Google prefers article images in 16x9, 4x3 or 1x1 of
at least 50K pixels (https://developers.google.com/search/docs/appearance/structured-data/article) and advises against
logos and extreme ratios (https://developers.google.com/search/docs/appearance/google-images).

**Where a story's picture comes from.** Of Nour's 30 feeds, 23 attach one to each item (`media:thumbnail`,
`media:content`, an image `enclosure` or an `<img>` in the description), checked live on 2026-12-10; seven do not
(Al-Masry Al-Youm, Masrawy, DW Arabic, Euronews Arabic, Al Jazeera Arabic and English, Anadolu Arabic). For those, the
ingest reads the story page's `og:image`, the property Open Graph requires ("The first tag … is given preference",
https://ogp.me/), at most four pages a feed run, only where robots.txt allows NourBot.

**Cards with pictures, results with thumbnails.** Nour's top stories become cards with a 16 by 9 picture over the
outlet's icon, name, headline and time. A result with a picture shows it square at the reading end, 7 rem on desktop
and 5.5 rem on a phone, as Yahoo's recipe results do.

## 6. Tabs

Both pages' tabs are words only: "All · Images · Videos · News · Shopping · Maps" on Startpage, "All · Images · Videos
· News · Local" on Yahoo, the current one marked by a line or a pill (`startpage-news-en-desktop.jpg`,
`yahoo-news-ar-desktop.jpg`). Filters (region, safe search, time) sit in a row or a menu beside them, not in the header.

**What Nour does:** "الكل · الأخبار · ويكيبيديا", words only; Filter beside them holds the time and the results'
language. Safe search leaves Filter for the settings (section 7): it is a standing preference, not a per-query filter.

## 7. Where settings live

- **Startpage** and **Yahoo**: a single menu icon at the header's end opens settings (`startpage-news-en-desktop.jpg`,
  `yahoo-news-en-desktop.jpg`); the header otherwise holds the logo, the box and sign-in.
- **Google**: "Search settings" is its own page with a Save button, covering SafeSearch, language, "Where results
  open" and more (https://support.google.com/websearch/answer/2539428); the theme is under Settings, "See all
  settings", Appearance: Device default, Dark or Light. SafeSearch has three settings, Filter, Blur and Off
  (https://support.google.com/websearch/answer/510).
- **Bing**: SafeSearch is changed from the menu, Settings, then Save
  (https://support.microsoft.com/en-us/bing/turn-bing-safesearch-on-or-off).
- **DuckDuckGo**: a settings page saved in "non-personal browser cookies" or in the address
  (https://duckduckgo.com/duckduckgo-help-pages/settings/params).
- **Kagi**: a settings page, interface language kept apart from the results' region
  (https://help.kagi.com/kagi/settings/general.html).

**What Nour does:** the header holds the mark, the box and one Settings control (a gear with its name for screen
readers). It links to `/settings`, a form with language, appearance (device, light, dark) and safe search (strict,
moderate, off) and a Save button, kept in cookies; it works without script. With script, the same form opens in a
panel under the header and the page stays. The home keeps one line under the examples naming the other language
("Nour in: English"), the place Google puts its language links on its home page.

## 8. Related searches

Where the captures put them:

- Yahoo, desktop: in the right column when there is no panel (`yahoo-news-en-desktop.jpg`), else under it
  (`yahoo-ambiguous-en-desktop.jpg`); the words added to the query are bold.
- Yahoo, phone: after the last result, before the pages (`yahoo-recipe-en-phone.jpg`).
- Startpage: after the panel (`startpage-person-en-phone.jpg`).

All three are lists of short queries, each a link with a search glyph. **What Nour does:** they close the main column,
after the results and before the page numbers, as chips that wrap; on a phone they are then always below what was
asked for, never between the box and the first result.

## 9. Ranking, as the engines publish it

What the engines say they rank by (no engine publishes weights):

- **Google**, How Search Works: meaning, relevance, quality, usability, context; "For current news topics, content
  freshness plays a bigger role than dictionary definitions"
  (https://www.google.com/search/howsearchworks/how-search-works/ranking-results/).
- **Google's ranking systems guide** (https://developers.google.com/search/docs/appearance/ranking-systems-guide):
  deduplication ("only the most relevant"), **site diversity** ("generally won't show more than two web page listings
  from the same site" in the top results), **freshness** ("query deserves freshness"), original content ahead of
  those that "merely cite it", passage ranking, link analysis. The helpful content system is listed as retired into
  core ranking.
- **Bing**, in "general order of importance": relevance, quality and credibility, user engagement, freshness
  ("Generally, Bing prefers fresh content"), location and language, page load time
  (https://support.microsoft.com/en-us/bing/how-bing-delivers-search-results).
- **DuckDuckGo** demotes a news site only when at least three independent organisations rate its journalism extremely
  low, and never removes it (https://duckduckgo.com/duckduckgo-help-pages/results/news-rankings).

What Nour can apply with what it has (no click log, no link graph, about 30 feeds and one Wikipedia):

1. **Freshness by intent**: already a bonus for news queries; strengthened when the query asks for news.
2. **Site diversity**: at most two results from one site in the first ten, the rest moved down, never dropped.
3. **Original over copies**: already, the same story from several outlets shows once with the others named.
4. **Popularity as the link prior**: Wikipedia page views, already the document id.

Each is measured on Nour's judged set (`eval/`) with nDCG@10 and the share of queries with a good result in the top
three, before and after, in the ranking pull request.

## 10. Pictures: where they come from and what it costs

Engines copy rather than hotlink: Google shows "a thumbnail image generated at crawl time"
(https://developers.google.com/search/docs/appearance/google-images), DuckDuckGo proxies favicons and partner
requests, Brave sends thumbnails "through the Brave Search image proxy" to stop sources "tracking end users"
(https://api-dashboard.search.brave.com/documentation/services/image-search). A reader's browser that loaded pictures
from thirty outlets and Wikimedia would tell each of them who searched what, and Nour's CSP (`img-src 'self'`) forbids
it.

- **Favicons** are copied once, by a script, into the Worker's static assets (`/favicons/<site>.png`, 32 by 32): free
  and unlimited ("Requests to static assets are free and unlimited",
  https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/).
- **Story pictures and lead images** go through a Worker route, `/img/n/<id>` and `/img/w/<id>`, that reads the
  address from D1 or the `x/` files (never from the request), fetches it without cookies or referrer, checks the
  first bytes are a picture and sends it with a week of browser cache.
- **Cost.** Each picture is a Worker request: up to about ten per results page, against 100,000 requests a day on
  Workers Free (https://developers.cloudflare.com/workers/platform/limits/). The browser cache serves repeats. The
  Cache API does nothing on `*.workers.dev` ("any `*.workers.dev` deployments will have no impact",
  https://developers.cloudflare.com/r2/examples/cache-api/), so a shared cache needs the custom domain; owner item in
  section 12.

## 11. Decision map

| Change | Pull request | Research behind it |
| --- | --- | --- |
| Real favicons, copied once into static assets; a lettermark only where a site has none | Real content | Section 2; Google favicon page; DuckDuckGo favicons page |
| Result: icon and site name over the breadcrumb, title, date then snippet, picture at the reading end | Real content | Section 2; both engines' captures; Google's visual elements gallery |
| Section links under the first result when it is a Wikipedia article | Real content | Section 2; `yahoo-team-ar-phone.jpg`, `yahoo-ambiguous-en-desktop.jpg`; Google sitelinks page |
| Panel: lead image, Wikidata description, text, facts, credits; first on a phone | Real content | Section 4; both engines' panels; PageImages; CC BY 4.0 §3(a)(2) |
| Top stories as picture cards; pictures from the feed, else `og:image` | Real content | Section 5; Google top stories; Open Graph |
| Pictures from Nour's own origin, never the reader's browser to the outlet | Real content | Section 10; Google, DuckDuckGo, Brave |
| Tabs as words; Filter holds time and language only | Real content | Section 6 |
| One Settings control in the header; a settings page and a panel | Real content | Section 7; Google, Bing, DuckDuckGo, Kagi |
| "Nour in: English" on the home | Real content | Section 7 |
| Related searches as chips closing the main column | Real content | Section 8 |
| At most two per site in the top ten while another outlet has a story of the same band, measured; freshness left as it is until the index holds weeks of stories (`eval/results/2026-12-10-v2-notes.md`) | Ranking | Section 9; Google's guide; Bing's parameters |

## 12. Owner decisions

- `[CONFIRM]` **Attribution of a CC BY-SA picture by a link** to its description page, with the author and licence
  named. Recommended: yes; CC BY 4.0 allows it in §3(a)(2), and the BY-SA text is the same on this point by its
  structure (UNVERIFIED: not opened).
- `[CONFIRM]` **The image route's requests** count against Workers Free's 100,000 a day. Recommended: ship it; at the
  launch target of 1,000 searches a day it is under 10,000 requests, and pictures can be switched off by removing the
  route.
- `[CONFIRM]` **A custom domain** before launch, so the Cache API keeps pictures at the edge. Recommended: yes.
- `[CONFIRM]` **Refreshing favicons** when an outlet changes its icon. Recommended: run `scripts/favicons.py` each
  quarter, or when the feed list changes.
