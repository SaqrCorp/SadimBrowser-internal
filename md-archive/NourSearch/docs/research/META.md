# How search engines describe their own pages, and what Nour's head says (research of 2026-12-10)

The owner asked for "proper smart meta codes". This document records what Google, Bing, DuckDuckGo and Brave Search put
in the `<head>` of their home and results pages, what the publishers' own documentation says about each tag, and the
decision for Nour. `worker/src/head.ts`, `worker/src/crawl.ts` and `scripts/og-images.mjs` cite it.

**Method.** Pages were fetched on 2026-12-10 with curl (a desktop Chrome user agent, `Accept-Language: en-US`) and
rendered in Chromium (Playwright 1.61.1); the documentation pages were fetched the same day, and each quote below is
from the fetched copy, with the page's own "last updated" date where it shows one. **UNVERIFIED** marks what no opened
source confirmed. This is a research document and names other engines; Nour's pages never do (`AGENTS.md`, section 5).

Contents: 1. What each engine's pages carry. 2. What the documentation says. 3. Link preview pictures. 4. Decisions
for Nour. 5. Validation. 6. Open questions.

## 1. What each engine's pages carry

### Home pages

| | Google (`/?hl=en`, `/?hl=ar`) | Bing (`/`) | DuckDuckGo (`/`) | Brave Search (`/`) |
| --- | --- | --- | --- | --- |
| Fetched with | Chromium | curl | curl | Chromium (curl was answered 429) |
| `<title>` | "Google" | "Search - Microsoft Bing" | "DuckDuckGo - Protection. Privacy. Peace of mind." | "Private Search Engine - Brave Search" |
| Meta description | none | yes | yes | yes |
| Robots meta | none | none | none | none |
| Canonical | `/?hl=en` and `/?hl=ar`, relative, the language kept | `https://www.bing.com/` | `https://duckduckgo.com/` | `https://search.brave.com/?lang=en-us` |
| `hreflang` | none | none | 37 alternates by `?kad=`, and `x-default` to `/` | about 50 alternates by `?lang=` (Arabic is `?lang=ar`), and `x-default` to `/` |
| Open Graph | none | type, title and description of the day's picture, its image (1366 by 768), url, site_name, `fb:app_id` | url, type, site_name, title, description, image (527 by 275 PNG) | site_name, type, url, title, description, locale, image 1200 by 630 with width and height |
| Twitter card | none | none | `summary_large_image`, `twitter:site`, title, description, image | `summary_large_image`, title, description, image |
| JSON-LD | none; `<html itemscope itemtype="http://schema.org/WebPage">` and an `itemprop="image"` | none | none | none |
| OpenSearch link | none in the markup | none | none on this page (the HTML version links `opensearch_lite_v2.xml`) | two: `/opensearch.xml` and `/opensearch.ask.xml` |
| theme-color | none | `#4F4F4F` | none (`color-scheme: light dark`) | `#ffffff` for `(prefers-color-scheme: light)`, `#242731` for dark |
| Manifest | none | none | none | yes, on its CDN |

### Results pages

| | Google | Bing | DuckDuckGo | Brave Search |
| --- | --- | --- | --- | --- |
| Fetched | not capturable: curl got a page that asks for JavaScript, Chromium a `/sorry/` check | curl and Chromium | curl (Chromium got its 418 page) | Chromium |
| `<title>` | "Google Search" on the script-check page | "pyramids of giza - Search" | "pyramids of giza at DuckDuckGo" | "pyramids of giza - Brave Search" |
| Robots meta | | none | `noindex,nofollow` | `noindex,nofollow` |
| Canonical, `hreflang` | | none | none | none |
| Open Graph | | og:title "pyramids of giza - Bing", og:url the results address, a generic description, one static image for every query (declared 600 by 315; the file served is a 988 by 525 JPEG) | none | og:title the query, og:url the results address, og:locale, and an image drawn for the query on its CDN (1200 by 630 PNG) |
| Twitter card | | none | none | `summary_large_image`, title the query, the same image |
| JSON-LD | | none | none | one block, an ad's data (`"@type":"Product"` with `SearchResultAd`), not a description of the page |
| theme-color, manifest, OpenSearch | | none | none | as on its home |

Brave's per-query image (`cdn.search.brave.com/serp/og/0e4d760ca0da6e11414df5.png`, fetched) is the query as a
heading over its AI summary; the copy fetched showed the summary's raw `<entity>` markup in the picture.

### robots.txt (fetched 2026-12-10)

- **Google:** `Disallow: /search` (with `Allow: /search/about` and `/search/howsearchworks`), `Disallow: /?` with
  `Allow: /?hl=` (the home in a language may be crawled, with other parameters not), and a separate group
  `User-agent: facebookexternalhit` / `User-agent: Twitterbot` with `Allow: /search`, so link previews can read a
  results page. `Sitemap: https://www.google.com/sitemap.xml`.
- **Bing:** `Disallow: /search`; a group `User-agent: Twitterbot` with an empty `Disallow:` (everything allowed);
  `Sitemap: https://www.bing.com/sitemap.xml`.
- **DuckDuckGo:** `Disallow: /*?` then `Allow: /?*`: query strings at the root, its results, stay crawlable so the
  `noindex` is seen (its file says the same for `search.html`); `/html` and `/lite` disallowed.
- **Brave Search:** `Disallow: /search` (shared AI conversations allowed), `/images`, `/news`, `/videos`, `/api`.

### OpenSearch descriptions and Brave's manifest

- Brave `/opensearch.xml`: one 96 by 96 PNG `Image`, `InputEncoding` UTF-8, HTML and suggestions templates.
- DuckDuckGo `/opensearch.xml`: a 16 by 16 `Image` as a data URL, `LongName`, suggestions at `/ac/`.
- Brave's manifest: empty `name` and `short_name`, icons 192 and 512, `theme_color` and `background_color` `#ffffff`,
  `display: standalone`.

**Reading.** The home is the page an engine wants indexed and previewed; a results page is kept out of indexes
(robots.txt, and `noindex` at DuckDuckGo and Brave) but still gives a preview that names the query (Bing, Brave). Only
the two that publish many languages (DuckDuckGo, Brave) mark them with `hreflang` and an `x-default`.

## 2. What the documentation says

### Google Search Central

- **Search results pages.** Spam policies (https://developers.google.com/search/docs/essentials/spam-policies, last
  updated 2026-11-23) list among doorway abuse "Creating substantially similar pages that are closer to search results
  than a clearly defined, browseable hierarchy", and among scaled content abuse "Scraping feeds, search results, or
  other content to generate many pages". The older sentence telling sites to block their internal search results was
  dropped from the guidelines (reported by ppc.land and Search Engine Roundtable; UNVERIFIED, ppc.land answered 403 and
  the sentence is not in the current pages).
- **noindex.** "For the noindex rule to be effective, the page or resource must not be blocked by a robots.txt file,
  and it has to be otherwise accessible to the crawler. If the page is blocked by a robots.txt file or the crawler
  can't access the page, the crawler will never see the noindex rule, and the page can still appear in search results"
  (https://developers.google.com/search/docs/crawling-indexing/block-indexing, last updated 2025-12-10).
  The robots meta tag reference: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag.
- **Crawl budget.** "Block crawling of URLs using robots.txt. Some pages might be important to users, but you don't
  necessarily want them to appear on Google surfaces" (https://developers.google.com/crawling/docs/crawl-budget, last
  updated 2026-07-22).
- **Canonical.** "Do include a rel="canonical" link on the canonical page itself (also known as a self-referential
  canonical). We don't recommend using noindex to prevent selection of a canonical page within a single site"
  (https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls, last updated 2026-07-10).
- **hreflang and x-default.** "Consider adding a fallback page for unmatched languages, especially on language/country
  selectors or auto-redirecting home pages. Use the x-default value"; `url_of_page` is "the fully-qualified URL"; in a
  sitemap, each `<loc>` gets "child `<xhtml:link>` entries listing every language/locale variant of the page including
  itself" (https://developers.google.com/search/docs/specialty/international/localized-versions).
- **Site names.** "To indicate your site name preference, add WebSite structured data to your home page. Our site name
  system will also consider content in og:site_name, `<title>`, heading elements"
  (https://developers.google.com/search/docs/appearance/site-names).
- **Sitelinks search box.** "Farewell, Sitelinks Search Box" (2024-10-21): "we'll be removing this visual element
  starting on November 21, 2024 ... While you can remove sitelinks search box structured data from your site, there's
  no need to do so. Unsupported structured data like this won't cause issues in Search ... site names also uses a
  variation of WebSite structured data, which continues to be supported"
  (https://developers.google.com/search/blog/2024/10/sitelinks-search-box). `SearchAction` remains a schema.org type
  (https://schema.org/SearchAction).

### Open Graph and the previewers

- **Open Graph** (https://ogp.me/): "The four required properties for every page are: og:title, og:type, og:image,
  og:url"; `og:url` is "the canonical URL of your object"; `og:locale` is `language_TERRITORY`.
- **Meta (Facebook) sharing** (https://developers.facebook.com/docs/sharing/webmasters/): `og:url` is "the canonical
  URL ... undecorated, without session variables"; `og:type` defaults to `website`; `og:locale` defaults to `en_US`
  with `og:locale:alternate` for translations; `og:image:type` is "One of image/jpeg, image/gif or image/png";
  `og:image:width` and `og:image:height` "ensure that the image loads properly the first time it's shared".
- **Meta's crawler** (https://developers.facebook.com/documentation/sharing/webmasters/web-crawlers): FacebookExternalHit
  crawls what was shared, is steered by robots.txt, and "might bypass robots.txt when performing security or integrity
  checks".
- **WhatsApp** (https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews): the head
  "must appear within the first 300KB of the HTML"; og:title, og:description and og:url "must be inside the `<head>`
  tag"; the image "should be under 600KB", at least 300 px wide, at most 4:1. Its own example names an SVG image;
  whether WhatsApp draws one is UNVERIFIED, and Meta's sharing page above lists only JPEG, GIF and PNG.
- **X cards.** The developer.x.com card pages (markup, troubleshooting) now redirect to docs.x.com, which answers 404
  for them (checked 2026-12-10). That the card processor "first checks for the Twitter-specific property, and if not
  present, falls back to the supported Open Graph property", and that Twitterbot reads robots.txt, come from the search
  index's copy of those pages and from X's community forum: UNVERIFIED against a live X page. google.com's and
  bing.com's robots.txt giving Twitterbot its own group agree with it.
- **Telegram** publishes no preview documentation that could be found: UNVERIFIED (third-party guides say JPEG or PNG
  up to 5 MB).

### Browsers

- theme-color takes a `media` attribute with a media query list
  (https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/theme-color); the first matching
  element wins.
- The manifest is fetched under the page's `manifest-src`, falling back to `default-src`
  (https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/manifest-src): with
  Nour's `default-src 'none'` a manifest link alone would be blocked.
- Maskable icons: "The important parts of your icon ... must be within a circular area in the center of the icon with a
  radius equal to 40% of the icon width" (https://web.dev/articles/maskable-icon).
- OpenSearch (https://developer.mozilla.org/en-US/docs/Web/XML/Guides/OpenSearch): `ShortName` 16 characters or
  fewer, `Description` 1024 or fewer; "When possible, include a 16×16 image ... and a 64×64 image".

### Cloudflare

"Requests to static assets are free and unlimited. Requests to the Worker script ... are billed according to Workers
pricing" (https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/). Workers Free: 10 ms of CPU
a request (https://developers.cloudflare.com/workers/platform/limits/, last updated 2026-11-25).

## 3. Link preview pictures

A preview needs a PNG or JPEG (section 2: Meta lists no SVG). Three ways to name the query in one were weighed:

| Way | Cost on Workers Free | Arabic | Decision |
| --- | --- | --- | --- |
| A picture per query, drawn in the Worker (satori for layout, resvg-wasm for pixels, as Brave's card suggests) | Measured 2026-12-10 in Node 24 on this machine (AMD EPYC): resvg-wasm 2.6.2 alone, rasterising the results card with no text at all, took **13.9 ms of CPU at p50** (min 10.1, max 54.1, 30 runs), past the 10 ms limit before satori's layout or a single glyph; resvg-wasm is 2.5 MB unpacked, satori 27 MB | Needs a shaper for joined letters and right to left; satori's Arabic is UNVERIFIED | No |
| A small PNG compositor with a prebuilt glyph atlas | Cheap per pixel, but an atlas of shaped Arabic needs every letter's four forms, lam-alef ligatures and the bidirectional algorithm in the Worker, and mixed Arabic and Latin queries | Hard to get right; a wrong join is worse than none | No |
| **One picture per kind and language, made ahead of time, with the query in `og:title`** | None: static assets are free and unlimited, and the Worker writes only text | Drawn by Chromium with the page's own fonts | **Yes** |

Every previewer prints `og:title` beside or under the picture (WhatsApp, Telegram, X as an overlay), so "Results for
الأهرامات | Nour" names the query where people read it. A third party is never called: Brave's way puts its pictures on
its own CDN, and Nour has neither a CDN of its own beyond Workers nor budget for one.

## 4. Decisions for Nour

| # | Decision | Why (section) |
| --- | --- | --- |
| M1 | One helper, `headTags` in `worker/src/head.ts`, writes every page's head from a `PageMeta` (title, description, path, indexable, preview kind, optional title for the preview and JSON-LD). A new page, such as `/home/settings` on another branch, passes its own. | One place to get right |
| M2 | Indexable: the home (and any later static page). Not indexable, with `noindex`: results, settings, every message page (bad or long query, rate limit, index down, failure) and the 404 | 1 (DuckDuckGo, Brave); 2 (spam policies) |
| M3 | robots.txt keeps `Disallow: /search`, `/api/`, `/settings`, `/img/` and adds `/home/` (dynamic settings from the other branch). The `noindex` stays too, for crawlers that ignore robots.txt and for previewers allowed in; Google notes a disallowed page's `noindex` is never seen, which is accepted: crawling `/search` would spend Workers Free's 100,000 requests a day on pages that must not be indexed | 1 (Google, Bing, Brave); 2 (noindex, crawl budget) |
| M4 | A robots.txt group for `Twitterbot` and `facebookexternalhit` without `Disallow: /search`, so a shared results link gets its card. Both fetch one address when a person shares it. `/og/` is open to everyone | 1 (Google's and Bing's robots.txt); 2 (Meta's crawler) |
| M5 | Indexable pages: a self-referencing canonical, absolute from the request's origin; `hreflang` `ar` (`/?hl=ar`), `en` (`/?hl=en`) and `x-default` (`/`, which follows the cookie and the browser). `/` is its own canonical, not folded into `/?hl=ar`, since it is the x-default; parameters other than `hl` never reach a canonical. Pages with `noindex` carry neither, as no engine's results page does | 1 (Google keeps `hl` in its canonical; DuckDuckGo and Brave's `x-default`); 2 (canonical, hreflang) |
| M6 | `/sitemap.xml` lists the three home addresses, each with all three alternates as `xhtml:link`; robots.txt names it. Both are written by the Worker, since a static file cannot know the origin before the custom domain is chosen | 2 (hreflang in sitemaps) |
| M7 | Titles: home "Nour \| News from the Arab world and Arabic Wikipedia" («نور \| أخبار العالم العربي وويكيبيديا العربية»); results "query \| Nour", as engines title them; settings "Settings \| Nour"; 404 "Page not found \| Nour". Descriptions per page in both languages (`worker/src/strings.ts`) | 1 |
| M8 | Open Graph on every page: type, site_name, title (results: "Results for query \| Nour"), description, url (absolute, percent-encoded, the page's own parameters and `hl` only), image with width, height and alt; locale and its alternate on indexable pages only (a results page is in one language, which `<html lang>` says, and the 45 bytes count against the budget). `twitter:card` `summary_large_image` and nothing else of X's, since its card falls back to Open Graph | 1 (Brave); 2 (OGP, Meta, X UNVERIFIED) |
| M9 | Preview pictures: `og/home-{ar,en}.png` and `og/results-{ar,en}.png`, 1200 by 630, black ground, the white mark, one white rule or the white-ringed search box (gold removed 2026-12-11), made by `scripts/og-images.mjs` in Chromium from `brand/nour/`, the page's fonts and its strings, and committed. 22 to 42 KB each | 3 |
| M10 | JSON-LD on the home only: `WebSite` (name, alternateName in the other language, description, `inLanguage` ar and en, a `SearchAction` to `/search?q={search_term_string}`) and its publisher `Organization` Saqr Tech (صقر تك) by name only, since saqrcorp.github.io answered 404 on 2026-12-10. The block is written with `<` escaped | 2 (site names, sitelinks search box) |
| M11 | theme-color: dark `#18191c` under `(prefers-color-scheme: dark)`, then `#ffffff` with no media (the first match wins; 39 bytes fewer than two media queries); one value when the theme cookie fixes it. These are the pages' own backgrounds (`--bg`); gold stays an accent | 1 (Brave); 2 (MDN) |
| M12 | Two static manifests, `/manifest.webmanifest` (Arabic, `dir: rtl`) and `/manifest-en.webmanifest`, the same `id` `/` so they are one app, `start_url` `/?hl=ar` or `/?hl=en`, `display: standalone`, theme and background black `#000000` (Saqr ink until 2026-12-11), icons 192 and 512 (the board's dark tile, as `apple-touch-icon.png`) and a 512 maskable icon with the mark inside the 40% circle. Static, so a browser's fetch of it is free; `manifest-src 'self'` is the only change to `PAGE_CSP` | 2 (MDN, web.dev, Cloudflare) |
| M13 | OpenSearch: images at 16, 32 and 64 pixels (`favicon-16.png`, `favicon-32.png`, `favicon-64.png`), a `rel="self"` URL, the suggestions URL and `moz:SearchForm` as before; `<link rel="search">` on every page through `headTags` | 1 (Brave); 2 (MDN) |
| M14 | Bytes: the head adds about 1 KB to a results page; to stay under the 50 KB budget, the icon sprite drops the five stroke attributes it repeated on every symbol (about 100 bytes an icon a page) and the stylesheet's `.icon` rule sets them once, inherited through `<use>` | `AGENTS.md`, section 5 |

Left out: `twitter:site` (Nour has no X account, `[CONFIRM]`), `fb:app_id`, `apple-mobile-web-app-*` (the manifest
covers it), `keywords` (no engine above reads it), per-query pictures (section 3).

## 5. Validation (2026-12-10)

- **validator.schema.org**, code pasted with Playwright (it cannot reach a local server; the host replaced by
  `search.nourengine.workers.dev`): the home in Arabic and English each gave one `WebSite` with its `SearchAction` and
  `Organization`, **0 errors, 0 warnings**.
- **Google's Rich Results Test**, code input: blocked from the sandbox ("Something went wrong. Log in and try again").
  Not run; worth one run by hand after the first deploy, by URL.
- **Chromium**: both manifests parsed with no errors (`Page.getAppManifest`), and no console error or CSP report on the
  home or results pages in either language.
- Link previews were drawn as mock cards (WhatsApp, Telegram and X style) from each page's own tags.

## 6. Open questions

- `[CONFIRM]` The production origin: every canonical, `hreflang`, Open Graph address and the sitemap use the request's
  origin, so they follow `search.nourengine.workers.dev` (Nour's own account, 2026-12-11; `nour.sqr.workers.dev`
  on kimo is a 301 to it) and a custom domain the day it is routed. If both answer,
  the workers.dev host should redirect to the custom domain, or Google sees two sites.
- `[CONFIRM]` Saqr Tech's address and logo for the `Organization`.
- `[CONFIRM]` An X account for `twitter:site`.
