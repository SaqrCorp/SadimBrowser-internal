# Widening Nour's data at $0: limits, sources, arithmetic

Research note, read and measured on 2026-12-12 (UTC). A research note, not a decision: nothing here is built, and
every row that changes the product needs the owner's yes. The owner's request (2026-12-12): "make it as
resource-efficient as possible so we can fit and squeeze in more data and crawl more info in a creative way, and
updates in a creative way; widen our data even more", at $0 and lawfully.

## Method

- Read first: `AGENTS.md` sections 1, 4, 5 and 7; `docs/ARCHITECTURE.md` sections 6 and 13; `docs/RESEARCH.md`
  ("Common Crawl", "Spike", section 4, section 11); `.agents/memory/common-crawl-index.md`; `sources/feeds.json`;
  `ingest/src/messages.ts`; `docs/ROADMAP.md` (v0.1.5, "English Wikipedia coverage");
  `packages/news/migrations/0001_news.sql`.
- Cloudflare pages were fetched as Markdown (`<page>/index.md` on developers.cloudflare.com, the same text as the HTML
  page); each page's `dateModified` is given where it helps. Other pages were fetched with curl as
  `NourBot/0.1 research (Saqr Tech; +mailto:saqrcorp@gmail.com)`, or with the webfetch tool. Discovery used a web
  search; a page seen only as a search result is marked so and is not relied on.
- Measured, not read: sizes of the Wikimedia projects (MediaWiki `meta=siteinfo`), one UTC day of Arabic and English
  Wikipedia changes (`list=recentchanges`, 2026-12-10), and the bytes a stored news row takes in Nour's own schema
  (section D). Each measurement says how it was made.
- Quotes are verbatim and under 25 words. A claim with no page that could be opened is marked UNVERIFIED with the
  reason.

## A. Cloudflare limits

### A1. Workers static assets: file size and files per version

| Limit | Free | Paid | Quote | Source |
| --- | --- | --- | --- | --- |
| Files per Worker version | 20,000 | 100,000 | "Number of Static Asset files per Worker version \| 20,000 \| 100,000" | https://developers.cloudflare.com/workers/platform/limits/ (dateModified 2026-11-25) |
| Size of one file | 25 MiB | 25 MiB | "Individual Static Asset file size \| 25 MiB \| 25 MiB" | same |
| Wrangler for the higher count | | 4.34.0 or later | "To use the increased file count limits in Wrangler, you must use version 4.34.0 or higher." | same, section "Static Assets" |
| Cost | free | free | "Requests to static assets are free and unlimited." | https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ |

The Static Assets overview page (https://developers.cloudflare.com/workers/static-assets/) does not repeat the numbers;
its limits link goes to the limits page above. The owner's brief puts the search Worker at about 16,400 shard files;
`AGENTS.md` section 7 records 18,984 asset files with `worker/public/names/` (94.9% of 20,000). Either way the cap,
not the bytes, is what binds: 25 MiB a file is about 700 times the largest shard file today (35.9 KB,
`docs/SPIKE_WIKI.md`).

### A2. Range requests on static assets and through `ASSETS`

**Documented, and the answer is no.** Since a docs change merged on 2026-11-03, the Billing and Limitations page says:

> "When a request for a static asset includes a `Range` header, Workers returns `200 OK` with the full file instead of
> `206 Partial Content`"

and gives the workaround: "fetch the file with `env.ASSETS.fetch()`, then return a `206 Partial Content` response that
contains the requested bytes" (https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/,
dateModified 2026-11-12).

Evidence behind it:

- The docs pull request: "Workers Static Assets ignores the Range header. A GET for a static asset with Range:
  bytes=0-1 returns 200 and the whole file" and "The asset-worker has no range handling."
  https://github.com/cloudflare/cloudflare-docs/pull/34856 (merged 2026-11-03).
- workers-sdk issue 8967, closed 2026-11-13 by the maintainers' account: "Workers static assets don't currently
  support byte-range requests, so a `Range` header is ignored and the whole file is returned with a `200`".
  https://github.com/cloudflare/workers-sdk/issues/8967 ; the feature request moved to
  https://github.com/cloudflare/workers-sdk/discussions/16894 (1 upvote on 2026-12-12).
- The changelog (https://developers.cloudflare.com/changelog/) has no entry adding range support to static assets;
  the nearest, "Range requests respect client Accept-Encoding" (2026-11-24), is about the CDN cache, not assets (seen
  as a search result: https://developers.cloudflare.com/changelog/post/2026-11-24-range-requests-content-encoding/).

What `env.ASSETS.fetch()` itself does with a `Range` header is not written anywhere; the workaround above implies it
returns the whole file, and the pull request says the asset-worker "has no range handling". Treat it as: **every
`ASSETS` read returns the whole file** (UNVERIFIED by a Nour measurement; one `curl -H 'Range: bytes=0-1'` against
the deployed Worker settles it).

Consequence for "squeezing" files: packing several shards into one asset file does not let a search read one part of
it. Merging k files into one multiplies the bytes read and parsed per lookup by about k (section F, F3).

R2 is different: "`R2GetOptions` accepts a `range` parameter", "R2 supports a single byte range"
(https://developers.cloudflare.com/r2/api/workers/workers-api-reference/, dateModified 2026-12-08). One packed R2
object can serve many shards, at one Class B operation per ranged read.

### A3. Do `ASSETS` reads count among the 50 subrequests?

**UNVERIFIED.** The limits page defines a subrequest as "any request a Worker makes using the Fetch API or to
Cloudflare services like R2, KV, or D1" and lists "Subrequests to internal services \| 1,000" on Free
(https://developers.cloudflare.com/workers/platform/limits/). The changelog of 2026-02-11 says: "Workers on the free
plan remain limited to 50 external subrequests and 1000 subrequests to Cloudflare services per invocation."
(https://developers.cloudflare.com/changelog/post/2026-02-11-subrequests-limit/). Neither names the assets binding.
The binding page describes `env.ASSETS.fetch()` as working "similarly to how you might with a make a `fetch()` call
with a Service binding" (https://developers.cloudflare.com/workers/static-assets/binding/), which suggests the internal
count (1,000) rather than the external one (50), but does not say it. No workers-sdk issue was found for "ASSETS
binding subrequest", "assets subrequest limit" or "env.ASSETS.fetch subrequest" (GitHub issue search, 2026-12-12). The
community forum answered 403 to the sandbox. This stays open item S-10 of `docs/AUDIT-2026-12.md`; it is measured on
the deployed Worker by reading more than 50 asset files in one request.

### A4. Free-plan numbers

| Product | Free limit | Quote | Source (dateModified) |
| --- | --- | --- | --- |
| Workers requests | 100,000 a day, reset 00:00 UTC | "daily request limit of 100,000 requests, resetting at midnight UTC" | https://developers.cloudflare.com/workers/platform/limits/ (2026-11-25) |
| Workers CPU | 10 ms per request and per Cron run | "CPU time per Cron Trigger \| 10 ms" | same |
| Workers memory | 128 MB per isolate | "Memory per isolate \| 128 MB" | same |
| Subrequests | 50 external, 1,000 to Cloudflare services | "Subrequests per invocation \| 50"; "Subrequests to internal services \| 1,000" | same |
| Connections waiting for headers | 6 | "up to six connections simultaneously waiting for response headers" | same |
| Cache API calls | 50 a request, shared with subrequests | "This shares the same quota as subrequests (`fetch()`)." | same |
| Wall time, Cron and queue consumer | 15 minutes | "Scheduled Workers have a maximum wall time of 15 minutes per invocation." | same (the brief's "30 s" is `waitUntil()` after a response) |
| D1 rows read, written | 5 million and 100,000 a day | "Rows read \| 5 million / day"; "Rows written \| 100,000 / day" | https://developers.cloudflare.com/d1/platform/pricing/ (2026-10-30) |
| D1 storage | 500 MB a database, 5 GB an account, 10 databases | "Maximum database size \| 10 GB (Workers Paid) / 500 MB (Free)"; "5 GB (Free)" | https://developers.cloudflare.com/d1/platform/limits/ (2026-11-30) |
| D1 queries | 50 per invocation | "1000 (Workers Paid) / 50 (Free)" | same |
| D1 storage counted | tables and indexes | "Tables and indexes both count towards storage consumed." | https://developers.cloudflare.com/d1/platform/pricing/ |
| D1 when full | no writes | "you will need to delete unused databases or clean up stale data before you can insert new data" | same |
| Queues | 10,000 operations a day, 24 h retention | "10,000 operations/day included"; "24 hours (non-configurable)" | https://developers.cloudflare.com/queues/platform/pricing/ (2026-10-30) |
| Queue operation size | one per 64 KB | "An operation is counted for each 64 KB of data that is written, read, or deleted." | same |
| KV | 100,000 reads, 1,000 writes, 1,000 deletes, 1,000 lists a day; 1 GB | "Keys written \| 1,000 / day"; "Stored data \| 1 GB" | https://developers.cloudflare.com/kv/platform/pricing/ (2026-11-24) |
| R2 | 10 GB-month, 1M Class A, 10M Class B a month; Standard only | "Class B Operations \| 10 million requests / month"; "The free tier only applies to Standard storage" | https://developers.cloudflare.com/r2/pricing/ (2026-12-08) |
| Cron Triggers | 5 per account (1,000 Paid) | "Number of Cron Triggers per account" row: "5" (Free), "1,000" (Paid) | https://developers.cloudflare.com/workers/platform/limits/ ; the Cron page links there: https://developers.cloudflare.com/workers/configuration/cron-triggers/ |

Nour's Cron schedules on 2026-12-12: `*/15 * * * *` in `ingest/wrangler.toml` and `*/2 0-3 * * *` in
`worker/wrangler.toml`, so 2 of 5. Whether each schedule string or each Worker counts as one trigger is not spelled
out on the limits page (UNVERIFIED); either way 3 remain.

**R2 without a payment method.** The docs do not say "card" in words, but they require a subscription bought through
a checkout: "You need a Cloudflare account with an R2 subscription." and "Complete the checkout flow to add an R2
subscription to your account." (https://developers.cloudflare.com/r2/get-started/, dateModified 2026-11-12). Without
it the API answers error 10042: "Account not entitled to this feature." with the fix "Ensure your account has an R2
subscription." (https://developers.cloudflare.com/r2/api/error-codes/, dateModified 2026-11-30). This matches what
Nour saw on 2026-12-10 (error 10042 until R2 was enabled with a card, `docs/RESEARCH.md` section 4). Users report the
same in threads titled "Why using R2 free tier involves giving card info?" and "If I want to use Cloudflare R2, I have
to link a payment method" (community.cloudflare.com, seen only as search results; the forum answered 403). Finding: on
the Free plan, R2 needs the checkout, which in practice means a payment method; Nour has one since 2026-12-10, so
Nour's rule stays "never past the free tier" (`AGENTS.md` section 5).

**Cache API on workers.dev.** The page now says "Workers deployed to custom domains have access to functional `cache`
operations" and that the cache does "not replicate outside of the originating data center"
(https://developers.cloudflare.com/workers/runtime-apis/cache/, dateModified 2026-12-04). It no longer says in words
what happens on workers.dev; a note on redirects mentions "`.workers.dev` domains, which include the query string in
the cache key by default", which suggests some caching there. `docs/RESEARCH.md` section 4 (read 2026-12-10) concluded
"The Cache API stores nothing on workers.dev". Status: UNVERIFIED either way on 2026-12-12; one `cache.put` then
`cache.match` on `search.nourengine.workers.dev` settles it. Until then plan as if only isolate memory caches R2 reads.

## B. Common Crawl for an Arabic web index at $0

Most of this is already recorded and measured in `docs/RESEARCH.md` ("Common Crawl", "Spike", 2026-12-10) and
`docs/ARCHITECTURE.md` section 13; this section re-reads the parts the widening depends on.

| Item | Finding (2026-12-12) | Quote | Source |
| --- | --- | --- | --- |
| Latest crawl | CC-MAIN-2026-47, "November 2026 Index", 2026-11-06T12:17:38 to 2026-11-19T07:53:09 | `"id": "CC-MAIN-2026-47"` | https://index.commoncrawl.org/collinfo.json |
| Terms date | last updated 2024-03-07 | "LAST UPDATED: March 7, 2024" | https://commoncrawl.org/terms-of-use |
| Licence | limited, non-exclusive | "a limited, non-assignable, non-transferable, non-sublicensable, non-exclusive, limited license to access and use the Service" | same |
| Personal data | not to be harvested apart from the content | "collecting or harvesting any personally identifiable information or personal information for use separately from the Crawled Content" (prohibited) | same |
| Commercial use | legal advice recommended | "CC strongly recommends that you obtain the advice of legal counsel before making any use, including commercial use" | same |
| Third-party rights | the pages stay their owners' | "YOU AGREE TO RESPECT THE COPYRIGHTS AND OTHER APPLICABLE RIGHTS OF THIRD PARTIES" | same |
| Columnar index path | Parquet under the S3 prefix; HTTPS outside AWS | "You'll find all files for the Columnar Index at s3://commoncrawl/cc-index/table/cc-main/warc/ ." | https://commoncrawl.org/url-index |
| HTTPS | the outside-AWS prefix | "via HTTP(S), the new URL prefix https://data.commoncrawl.org/ [...] must be used." | https://commoncrawl.org/get-started |
| Fields for Arabic | `content_languages`, `url_host_registered_domain`, `url_host_name`, `fetch_status`, `content_mime_detected`, `content_digest`, `warc_filename`, `warc_record_offset`, `warc_record_length`, partitioned by `crawl` and `subset` | schema lists "content_languages STRING", "warc_record_offset INT" | https://commoncrawl.org/url-index |
| Rate | shared capacity; 4xx are rate rules | "We can handle a few thousand requests per second, not millions." "4xx errors are mostly Greg's explicit rate limit rules." | https://status.commoncrawl.org/ |
| Retries for ranges | do not help | "This retry technique does not work well enough for partial file downloads, such as index lookups" | same |
| Web graph | host and domain graphs over Sep, Oct, Nov 2026 with ranks | "harmonic centrality and pagerank" | https://data.commoncrawl.org/projects/hyperlinkgraph/cc-main-2026-sep-oct-nov/index.html |
| Rank file sizes | host ranks 4.6 GiB, domain ranks 2.5 GiB; host graph 250.6 million nodes, domain graph 145.6 million | "The host-level graph consists of 250.6 million nodes and 2.2 billion edges." | same |

Nour's own rule stays: at most four requests at a time, stop on the first 4xx or 5xx and resume later
(`.agents/memory/common-crawl-index.md`); 16 parallel readers were blocked within a minute on 2026-12-10.

**Quality prior at low cost.** The domain ranks file (2.5 GiB) is smaller than the host one (4.6 GiB). A job that
streams it once a quarter, keeps only the registered domains that have Arabic pages in the URL Index, and writes a
small `domain → rank` table gives the host prior of section 13 without keeping the graph. Which of the two files the
build reads is spike 2's choice; the bytes are the page's.

**What a record lets Nour store.** The terms grant access to Common Crawl's service, not rights in the pages ("respect
the copyrights ... of third parties"). Nour stores what a search result needs and no more: the title, a summary of at
most 300 characters, the link, the language and the crawl date, never the page body (`AGENTS.md` section 5; memory
file). Whether a 300-character summary is within what Egyptian and MENA law allow for a search engine is the open
legal review (`[CONFIRM]`, `docs/ROADMAP.md`); nothing here replaces it.

## C. Free licensed sources

Sizes are `articles` from each wiki's `action=query&meta=siteinfo&siprop=statistics` and licences from
`siprop=rightsinfo`, read 2026-12-12. "Search use" means showing a title, a short excerpt and a link on a results
page.

### C1. Wikimedia projects

| Source | Licence (siteinfo) | Size | Search use | Dump | Verdict |
| --- | --- | --- | --- | --- | --- |
| Wikidata | CC0 for structured data | 124,386,042 items | Yes; no attribution needed for CC0 data, Nour credits it anyway | `latest-all.json.gz` 157.7 GB (2026-12-08), lexemes 675.6 MB | Extend (already used) |
| Arabic Wiktionary | CC BY-SA 4.0 (and GFDL) | 460,796 | Yes, with attribution and licence link | CirrusSearch `arwiktionary_content` | Add |
| English Wiktionary | CC BY-SA 4.0 (and GFDL) | 10,517,581 (all languages) | Yes | CirrusSearch `enwiktionary_content` | Plan (Arabic entries only) |
| Arabic Wikisource | CC BY-SA 4.0 | 94,968 | Yes | `arwikisource_content-20261206-00000.json.bz2`, 513 MB | Add |
| Egyptian Arabic Wikipedia (arz) | CC BY-SA 4.0 | 1,634,365 | Yes | CirrusSearch `arzwiki_content`, 2 files of about 670 MB | Plan |
| Moroccan Arabic Wikipedia (ary) | CC BY-SA 4.0 | 21,277 | Yes | CirrusSearch `arywiki_content` | Plan |
| Arabic Wikiquote | CC BY-SA 4.0 | 3,401 | Yes | CirrusSearch `arwikiquote_content` | Plan (small) |
| English Wikiquote | CC BY-SA 4.0 | 74,116 | Yes | `enwikiquote_content` | Plan |
| English Wikivoyage | CC BY-SA 4.0 | 35,052 | Yes | `enwikivoyage_content` | Plan |
| Arabic Wikivoyage | none: `ar.wikivoyage.org` redirects to the Incubator | | | | Not available |
| Wikinews | closed; en CC BY 4.0 from 2024-12-16, CC BY 2.5 before; ar CC BY-SA 4.0 | en 22,237, ar 3,392 | Yes, as an archive | `enwikinews_content`, `arwikinews_content` | Reject for news; archive only if cheap |

Quotes and sources:

- Wikidata: "All structured data from the main, Property, Lexeme, and EntitySchema namespaces is available under the
  Creative Commons CC0 License" (https://www.wikidata.org/wiki/Wikidata:Copyright). JSON dumps: "The dumps are being
  created on a weekly basis." (https://www.wikidata.org/wiki/Wikidata:Database_download); sizes from the listing
  https://dumps.wikimedia.org/wikidatawiki/entities/ .
- Query Service: "One client (user agent + IP) is allowed 60 seconds of processing time each 60 seconds", "access to
  the service is limited to 5 parallel queries per IP", over-limit clients get HTTP 429
  (https://www.mediawiki.org/wiki/Wikidata_Query_Service/User_Manual).
- Wiktionary: "dual-licensed to the public under both the Creative Commons Attribution-ShareAlike 4.0 International
  License (CC-BY-SA) and the GNU Free Documentation License" (https://en.wiktionary.org/wiki/Wiktionary:Copyrights).
- Attribution in a reuse, from the Terms of Use: "Through hyperlink (where possible) or URL to the page or pages that
  you are reusing" (https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use). A result linking to its page, with
  the licence named in the footer as Nour does for Wikipedia (`CC_BY_SA` in `worker/src/page.ts`), meets it.
- Wikinews: "The Board of Trustees made their final decision to close Wikinews" (dated March 30, 2026) and "All Wikinews
  language editions will be read-only from May 4, 2026." Licence lines: "All text created after December 16, 2024 is available
  under the terms of the Creative Commons Attribution 4.0 License" (https://en.wikinews.org/wiki/Wikinews:Closure_of_Wikinews).
  Measured: `list=recentchanges` on en and ar Wikinews returned no edit or new page in its 30-day window
  (2026-12-12), which fits read-only; `siteinfo` still reports `readonly: false`, so the lock does not show in that flag.
- CirrusSearch dumps for each project: https://dumps.wikimedia.org/other/cirrus_search_index/20261206/ (the newest of
  2026-12-06, the format the builder already reads). arzwiki's share of bot-made stubs is UNVERIFIED; the builder's
  `popularity_score` cut would decide what is kept.

Wikimedia rules for any live request (all read 2026-12-12):

- User-Agent: "Scripts should use an informative User-Agent string with contact information, or they may be blocked
  without notice." (https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy). NourBot's
  `AGENT` already carries a contact.
- Robot policy: Action API "If unauthenticated, keep the concurrency of your requests to 1 at a time, and below 5
  requests per second overall."; REST API "keep the concurrency of your requests to 3 at a time"; on 429 "respect the
  delay specified by the Retry-After header" (https://wikitech.wikimedia.org/wiki/Robot_policy).
- Etiquette: "Make your requests in series rather than in parallel" (https://www.mediawiki.org/wiki/API:Etiquette).

### C2. Incremental updates from Wikimedia

| Way | What it gives | Rules | Fit for a Worker on Free |
| --- | --- | --- | --- |
| EventStreams `https://stream.wikimedia.org/v2/stream/recentchange` | every edit on every wiki as SSE | "WMF's HTTP connection termination layer enforces a connection timeout of 15 minutes."; history "between 7 and 31 days" via `since` | No. The stream carries all wikis; the docs' examples filter on the client (`.filter`, `wiki: "enwiki"`), so a Worker would parse every wiki's events inside 10 ms of CPU. A server-side wiki filter is not documented (UNVERIFIED) |
| Action API `list=recentchanges` | one wiki's changes, 500 a request unauthenticated (5,000 with `apihighlimits`), up to 30 days back | "may not be more than $wgRCMaxAge into the past, which on Wikimedia wikis is 30 days" | Yes: one request a Cron run |
| Adds/changes dumps `https://dumps.wikimedia.org/other/incr/arwiki/` | one folder a day: `pages-meta-hist-incr.xml.bz2` (25.7 MB on 2026-12-11), stubs (1.2 MB), `maxrevid.txt` | "This service is experimental."; revisions "created up to 12 hours ago"; "Information about moves and deletes are not included." | For a CI job, not a Worker: 25.7 MB of bzip2 XML |

EventStreams source: https://wikitech.wikimedia.org/wiki/Event_Platform/EventStreams_HTTP_Service . RecentChanges:
https://www.mediawiki.org/wiki/API:RecentChanges ; the limit (500, `highmax` 5,000) read from
`action=paraminfo&modules=query+recentchanges` on ar.wikipedia.org. Adds/changes: https://dumps.wikimedia.org/other/incr/ .

Measured for 2026-12-10 (UTC day), main namespace, `rctype=edit|new`:

| Wiki | Non-bot changes | Titles | All changes | Titles | New articles (no redirects) | Requests at 500 |
| --- | --- | --- | --- | --- | --- | --- |
| ar.wikipedia.org | 2,588 | 1,070 | 7,715 | 3,870 | 292 | 6 (non-bot), 16 (all), 1 (new) |
| en.wikipedia.org | not measured | | | | 469 | 1 (new) |

So one request every 15 minutes covers Arabic Wikipedia's new articles (292 a day is about 3 a run) and its non-bot
edits (about 27 changes, 11 titles a run). The REST summary of one article (`/api/rest_v1/page/summary/مصر`) was
3,788 bytes.

### C3. OpenStreetMap

- Licence: "OpenStreetMap is open data, licensed under the Open Data Commons Open Database License (ODbL)"; "If you
  alter or build upon our data, you may distribute the result only under the same license."; attribution and a link
  saying the data is under ODbL (https://www.openstreetmap.org/copyright). The credit text is "© OpenStreetMap
  contributors" per the brief; the page read says "credit OpenStreetMap and its contributors" and points to the
  attribution guidelines (the exact string not re-read, UNVERIFIED).
- Nominatim: "No heavy uses (an absolute maximum of 1 request per second)."; "periodic requests from apps are
  considered bulk geocoding and as such are strongly discouraged." (https://operations.osmfoundation.org/policies/nominatim/).
- Search use: place names on a results page are allowed with the credit; a place-name index built from OSM is a
  derived database Nour would have to offer under ODbL. Verdict: plan, after the owner accepts share-alike for that
  index; never Nominatim for bulk.

### C4. UN, humanitarian and government data

| Source | What was read | Verdict |
| --- | --- | --- |
| UN News Arabic and English | robots.txt for `User-agent: *` has "Disallow: */news/", which matches `/feed/subscribe/ar/news/all/rss.xml`; only `Feedfetcher-Google` gets "Allow: /feed/subscribe/" (https://news.un.org/robots.txt). The RSS page https://news.un.org/ar/rss-feeds answered 403 ("الوصول مرفوض"). UN terms: "for the User's personal, non-commercial use, without any right to resell or redistribute them" (https://www.un.org/en/about-us/terms-of-use) | Reject: robots.txt and the terms. `un-news-ar` in `sources/feeds.json` already fails on robots.txt (`AGENTS.md` section 7); drop it from the list |
| ReliefWeb API | "Both paths require an approved appname on every request"; "Use of the API is governed by the ReliefWeb Terms & Conditions, including their limits on reusing content."; "Materials may be owned by their original sources" (https://apidoc.reliefweb.int/). The Terms page (https://reliefweb.int/terms-conditions) answered 202 with no text: UNVERIFIED | Plan only after the terms are read; rights sit with each report's source |
| WHO | "all publications published by WHO CC BY-NC-SA 3.0 IGO" (https://www.who.int/about/policies/publishing/copyright) | Reject for a commercial product: non-commercial |
| World Bank datasets | "licenses datasets under the Creative Commons Attribution 4.0 International license (CC-BY 4.0)" (https://datacatalog.worldbank.org/public-licenses). Other site materials: "you may make non-commercial uses thereof" (https://www.worldbank.org/ext/en/legal/terms-conditions) | Plan: indicator values as facts with credit; not the site's articles |
| data.europa.eu | "the reuse of the editorial content on this website owned by the EU is authorized under the Creative Commons Attribution 4.0"; datasets carry their own licence (https://data.europa.eu/en/copyright-notice) | Plan; the Commission's press corner is already a feed (`ec-presscorner`) |
| data.gov | "In most cases, U.S. Federal data available through Data.gov is offered free and without restriction."; non-federal data "may have different licensing" (https://data.gov/privacy-policy/) | Low value for Arabic; plan only for English dataset titles |

### C5. Pushed URLs: IndexNow, sitemaps, RSS

- IndexNow for site owners: "You can submit up to 10,000 URLs per post"; ownership is proved by a key file at the
  site's root (https://www.indexnow.org/documentation).
- For engines: "To participate, a search engine MUST have a noticeable presence in at least one market"; "Search
  Engines MUST also agree to share URLs received by its /indexnow endpoint with other search engines participating"
  (https://www.indexnow.org/searchengines). Participants also host `meta.json`, poll `searchengines.json` every 24
  hours, notify every other participant "within 10 second after the verification" and keep logs "for at least one
  week" (same page). Participants on 2026-12-12: bing, yandex, seznam, naver, yep, internetarchive, amazonbot
  (https://www.indexnow.org/searchengines.json).
- A small engine accepting pushes at its own endpoint, outside the network, is not covered by these pages: the rules
  bind participants; nothing read forbids or describes a private endpoint (UNVERIFIED). Nour does not meet
  "noticeable presence" today. Verdict: reject joining; plan a private "tell Nour about a page" endpoint later for
  curated sites, with the same key-file proof, after the curated-site crawler exists (v0.4).
- Sitemaps and RSS stay the way to discover pages of sites that allow NourBot; the rule in `sources/feeds.json`
  ("Add a feed only after ... its terms allow a headline, a summary and a link") applies to every new feed.

### C6. Other Arabic sources

| Source | Finding | Verdict |
| --- | --- | --- |
| Hindawi Foundation books (hindawi.org) | The site answered 403 to curl and to webfetch, so its own terms are UNVERIFIED. Språkbanken publishes "The Arabic E-Book Corpus", "a freely available collection of 1,745 books (81.5 million words) published in by the Hindawi foundation", licence listed as "CC-BY-4.0" (https://spraakbanken.gu.se/en/resources/arabic-ebooks) | Plan: a book catalogue (title, a short excerpt, a link to the book's Hindawi page) after Hindawi's own terms are read |
| Shamela (shamela.ws) | "These terms do not grant rights to reuse content beyond permission from the rights holder or applicable law." (https://shamela.ws/page/terms) | Reject |
| Common Crawl CC-NEWS | Daily WARC files (`docs/RESEARCH.md`); same terms as section B; Arabic share not measured | Plan as a spike only; the publishers' terms still apply page by page |

## D. Arithmetic

### D1. News rows in D1

**Bytes per row, measured locally (an estimate for D1).** On 2026-12-12 ten feeds of `sources/feeds.json` (six
Arabic, four English) were fetched once each as NourBot, parsed by `ingest/src/rss.ts` `parseFeed` and stored by
`@nour/news` `storeItems` into the real migrations over `node:sqlite` (`packages/news/test/fakeD1.ts`); the database
was written with `VACUUM INTO` before and after. Script: `/tmp/codesmith/measure/rowsize.ts` (not committed).

| | Value |
| --- | --- |
| Stories stored | 288 (186 Arabic, 102 English) |
| Database growth | 1,142,784 - 90,112 = 1,052,672 bytes |
| Bytes per story, all tables and indexes | 3,655 |
| Of which raw text fields (title, summary, the three folded fields, url) | Arabic 1,685, English 943 on average |
| Same rows without the FTS5 table | 2,418 |
| FTS5 without `prefix = '2 3'` | 3,015 (the prefix indexes are about 640 bytes a row, 18%) |
| FTS5 with `detail = 'none'`, no prefix | 2,745 |

What D1 itself reports for the same rows is UNVERIFIED (SQLite pages of 4,096 bytes; a small sample overstates the
FTS5 overhead a little). Read the deployed database's size in the dashboard to replace this number.

**Formula:** rows that fit = floor(limit bytes x share / bytes per row), with the Free database cap of 500 MB taken as
500,000,000 bytes (whether D1 means MB or MiB is UNVERIFIED; MiB would add 4.9%).

| Case | Rows at 100% | Rows at the 70% line |
| --- | --- | --- |
| Today's schema, 3,655 B | 136,798 | 95,759 |
| No prefix indexes, 3,015 B | 165,837 | 116,086 |

**Against today's volume.** `docs/ARCHITECTURE.md` section 6 estimates about 3,450 new stories a day over 37 feeds,
kept 30 days: 103,500 rows x 3,655 B = 378.3 MB, **75.7% of the 500 MB database, past the 70% line**. No more rows fit
at today's schema and retention. Options, each from the numbers above:

| Change | Rows held | Size | Share of 500 MB | Room for more stories a day at 70% |
| --- | --- | --- | --- | --- |
| None | 103,500 | 378.3 MB | 75.7% | none (over by 7,741 rows) |
| Retention 21 days | 72,450 | 264.8 MB | 53.0% | 95,759 / 21 = 4,559 a day, 1,109 more |
| No prefix indexes (measure query cost first) | 103,500 | 312.1 MB | 62.4% | 116,086 / 30 = 3,869 a day, 419 more |
| Both | 72,450 | 218.4 MB | 43.7% | 116,086 / 21 = 5,527 a day, 2,077 more |
| A second database for a new kind of data (D1 allows 10, 5 GB in all) | | | | its own 500 MB |

Writes are not what binds: at about 10 rows written a story plus 96 state rows a feed a day, the 70% line of 100,000
rows written allows (70,000 - 96 x 37) / 10 = 6,644 stories a day for 37 feeds. Rows written are counted per
account, so a second database shares them.

### D2. Queue operations for N feeds

From `ingest/src/messages.ts`: `FEEDS_PER_MESSAGE = 2`, `RUNS_PER_DAY = 96`,
`queueOpsPerDay(N) = 96 x ceil(N / 2) x 3 + 3`. Free: 10,000 a day ("10,000 operations/day included"); the 70% line
is 7,000.

| Feeds N | Messages a run | Operations a day | Share |
| --- | --- | --- | --- |
| 37 (today) | 19 | 5,475 | 54.8% |
| 48 | 24 | 6,915 | 69.2% |
| 50 | 25 | 7,203 | 72.0% |

So N is at most 48 at two feeds a message every 15 minutes. Two ways to carry more feeds inside the same 7,000:

- **Poll by how often a feed changes.** One Cron (still `*/15`) sends a tier only on its minutes. Operations a day
  = 3 x sum over tiers of (runs a day x ceil(feeds in tier / 2)) + 3. Example: 16 feeds every 15 minutes (8 messages x
  96), 32 every 30 minutes (16 x 48), 64 every hour (32 x 24): 3 x (768 + 768 + 768) + 3 = 6,915, 69.2%, for 112 feeds.
  Worker requests: 96 + 2,304 = 2,400 a day, 2.4% of 100,000. Each feed's tier comes from its measured new stories a
  day (`feeds.last_new`, `day_new`).
- **Three feeds a message** if the CPU measurement allows it (the slowest feed took 2.65 ms in Node on 2026-12-10,
  so three of the slowest are about 8 ms of 10; not safe without measuring): 96 x 24 x 3 + 3 = 6,915 at N = 72.

A Wikipedia changes message every run (section F, F1) adds 96 x 3 = 288 a day: 5,475 + 288 = 5,763, 57.6%.

## E. Later, needs money

| Item | Price | What it lifts for Nour | Price page, read 2026-12-12 |
| --- | --- | --- | --- |
| Workers Paid | "a minimum charge of $5 USD per month for an account"; 10M requests a month then $0.30 a million; 30M CPU-ms then $0.02 a million | 100,000 static asset files a version (5 times today's cap), 10,000 subrequests, up to 5 minutes CPU (Cron of an hour or more: 15), D1 10 GB a database and 25 billion rows read a month, Queues 1M operations a month then $0.40 a million, 1,000 Cron Triggers | https://developers.cloudflare.com/workers/platform/pricing/ (2026-12-08); limits: https://developers.cloudflare.com/workers/platform/limits/ |
| D1 past free (Paid only) | "First 5 GB included + $0.75 / GB-mo"; rows written $1.00 a million past 50M a month | the news window and new kinds of rows | https://developers.cloudflare.com/d1/platform/pricing/ |
| R2 past free | Standard $0.0185 a GB-month for subscriptions from 2027-01-01; "If your subscription started before January 1, 2027, you keep the $0.015 / GB-month rate until March 15, 2027"; Class A $4.50, Class B $0.36 a million; egress free | more shard reads and versions | https://developers.cloudflare.com/r2/pricing/ (2026-12-08) |
| A custom domain (for the Cache API, section A4) | Cloudflare Registrar sells "at cost, without markup fees"; the price of a given TLD was not read (UNVERIFIED) | a functional Cache API, so cached R2 reads stop costing Class B | https://developers.cloudflare.com/registrar/ |
| Brave Search API (fallback web results, v0.6) | "$5 per 1,000 requests"; "Includes $5 in free credits every month"; 50 queries a second | results where Nour has none | https://brave.com/search/api/ (`docs/BUSINESS.md` records that the credit needs a card) |

## F. Recommendations, by value per effort

Add now (licence allows title, excerpt and link with attribution; fits the free limits above):

1. **F1. Fresh Wikipedia between monthly builds.** One `list=recentchanges` request per ingest Cron run for
   ar.wikipedia.org (`rcnamespace=0`, `rctype=new` first, then `edit|new` with `rcshow=!bot`), carried as one extra
   queue message; the consumer fetches the REST summary of at most 10 titles a run (Action API: 1 at a time; REST: 3 at
   a time, both under 5 a second) and stores title, a 300-character lead, link and date in a **second D1 database**
   (`nour-wiki-fresh`), dropped at the next shard release. Arithmetic: 292 new articles a day, 1,070 non-bot edited
   titles; at most 32,100 rows in 30 days, about 117 MB at 3,655 B (23% of its own 500 MB); about 10,700 rows written
   a day; 288 queue operations a day; at most 11 subrequests and 3 D1 queries a message. Not EventStreams (C2). CC BY-SA
   4.0 as today's Wikipedia results.
2. **F2. Arabic Wiktionary and Arabic Wikisource in R2.** Same CirrusSearch dump format the builder reads
   (`arwiktionary_content`, `arwikisource_content`, 513 MB compressed), same shard format, R2 under the existing guards
   (`R2_GUARD`), never static assets (the 20,000 cap). 460,796 and 94,968 pages; the builder's top-k cut decides how
   many. Results credited "Wiktionary" or "Wikisource" with CC BY-SA 4.0, like Wikipedia.
3. **F3. Free static asset files without packing.** Range reads do not exist on assets (A2), so merging files costs
   whole-file reads. Moving the 10,000 `d/` document files (96.7 MB, `docs/SPIKE_WIKI.md`) to R2 frees half of the cap
   and costs one Class B read per document fetched: at 3,000 searches a day and 10 documents each about 900,000 Class B
   a month, 9% of 10M, before any cache. Measure reads per search first; with R2's ranged reads the documents can sit
   in a few packed objects (one Class A each on upload).
4. **F4. Keep D1 under 70%.** Retention 21 days, or the prefix indexes dropped after measuring their query cost
   (D1 table above). Today's estimate is 75.7%.
5. **F5. Tiered feed polling** (D2), then new feeds only through the existing rule in `sources/feeds.json`. Drop
   `un-news-ar` (C4).

Plan (worth it, needs a decision, a review or a spike):

6. Egyptian and Moroccan Arabic Wikipedia (`arzwiki` 1,634,365, `arywiki` 21,277; CC BY-SA 4.0) as dialect coverage,
   after a sample shows how many arz articles are bot stubs.
7. `web-ar` from Common Crawl as planned (v0.1.5), with the domain ranks file as the prior; legal review first.
8. English Wiktionary (Arabic entries), English Wikiquote, English Wikivoyage; World Bank indicators (CC BY 4.0) as
   facts; OpenStreetMap names (ODbL share-alike on the derived index); Hindawi's catalogue once its terms are read;
   ReliefWeb once its terms are read; a private push endpoint for curated sites.
9. Wikidata labels and descriptions in Arabic for subjects with no Arabic article (CC0), from the weekly dump in CI,
   never from the Query Service in bulk (60 seconds of processing a minute, 5 parallel queries).

Reject (and why):

- UN News feeds: robots.txt disallows NourBot on the feed path; terms are personal and non-commercial.
- WHO publications: CC BY-NC-SA 3.0 IGO, non-commercial. World Bank site articles: non-commercial.
- Shamela: its terms grant no reuse.
- Wikinews for news: closed and read-only since 2026-05-04.
- Joining IndexNow: requires a "noticeable presence" and sharing every received URL with the other engines.
- EventStreams in a Worker: one stream for all wikis, filtered by the client, 15-minute connections.
- Nominatim for bulk: "an absolute maximum of 1 request per second".
- KV for shards: 1,000 writes a day on Free, so a 19,000-file release would take 19 days to upload.

## Sources

| URL | Title | Read |
| --- | --- | --- |
| https://developers.cloudflare.com/workers/platform/limits/ | Limits, Cloudflare Workers docs | 2026-12-12 |
| https://developers.cloudflare.com/workers/static-assets/ | Static Assets | 2026-12-12 |
| https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ | Billing and Limitations | 2026-12-12 |
| https://developers.cloudflare.com/workers/static-assets/binding/ | Configuration and Bindings (assets) | 2026-12-12 |
| https://developers.cloudflare.com/workers/platform/pricing/ | Pricing, Workers | 2026-12-12 |
| https://developers.cloudflare.com/changelog/post/2026-02-11-subrequests-limit/ | Workers are no longer limited to 1000 subrequests | 2026-12-12 |
| https://developers.cloudflare.com/changelog/post/2026-11-24-range-requests-content-encoding/ | Range requests respect client Accept-Encoding | seen only as a search result |
| https://github.com/cloudflare/cloudflare-docs/pull/34856 | Document that static assets return 200 for range requests | 2026-12-12 |
| https://github.com/cloudflare/workers-sdk/issues/8967 | Wrangler assets doesn't support HTTP 1.1 byte serving | 2026-12-12 |
| https://github.com/cloudflare/workers-sdk/discussions/16894 | the same, as a discussion | 2026-12-12 |
| https://developers.cloudflare.com/workers/runtime-apis/cache/ | Cache | 2026-12-12 |
| https://developers.cloudflare.com/workers/reference/how-the-cache-works/ | How the cache works | 2026-12-12 (no workers.dev statement) |
| https://developers.cloudflare.com/workers/configuration/cron-triggers/ | Cron Triggers | 2026-12-12 |
| https://developers.cloudflare.com/d1/platform/limits/ | Limits, D1 | 2026-12-12 |
| https://developers.cloudflare.com/d1/platform/pricing/ | Pricing, D1 | 2026-12-12 |
| https://developers.cloudflare.com/queues/platform/limits/ | Limits, Queues | 2026-12-12 |
| https://developers.cloudflare.com/queues/platform/pricing/ | Pricing, Queues | 2026-12-12 |
| https://developers.cloudflare.com/kv/platform/limits/ | Limits, KV | 2026-12-12 |
| https://developers.cloudflare.com/kv/platform/pricing/ | Pricing, KV | 2026-12-12 |
| https://developers.cloudflare.com/r2/pricing/ | Pricing, R2 | 2026-12-12 |
| https://developers.cloudflare.com/r2/get-started/ | Get started, R2 | 2026-12-12 |
| https://developers.cloudflare.com/r2/api/error-codes/ | Error codes, R2 | 2026-12-12 |
| https://developers.cloudflare.com/r2/api/workers/workers-api-reference/ | Workers API reference, R2 | 2026-12-12 |
| https://developers.cloudflare.com/registrar/ | Cloudflare Registrar | 2026-12-12 (no TLD price read) |
| https://community.cloudflare.com/t/why-using-r2-free-tier-involves-giving-card-info/945179 | Why using R2 free tier involves giving card info? | UNVERIFIED: 403; seen only as a search result |
| https://community.cloudflare.com/t/if-i-want-to-use-cloudflare-r2-i-have-to-link-a-payment-method-i-suggest-not-doin/887578 | R2 payment method feedback | UNVERIFIED: not opened; seen only as a search result |
| https://index.commoncrawl.org/collinfo.json | Common Crawl index list | 2026-12-12 |
| https://commoncrawl.org/terms-of-use | Terms of Use | 2026-12-12 |
| https://commoncrawl.org/url-index | URL Index | 2026-12-12 |
| https://commoncrawl.org/get-started | Get Started | 2026-12-12 |
| https://status.commoncrawl.org/ | Infrastructure Status | 2026-12-12 |
| https://commoncrawl.org/web-graphs | Web Graphs | 2026-12-12 |
| https://data.commoncrawl.org/projects/hyperlinkgraph/cc-main-2026-sep-oct-nov/index.html | Web Graph Release cc-main-2026-sep-oct-nov | 2026-12-12 |
| https://www.wikidata.org/wiki/Wikidata:Copyright | Wikidata:Copyright | 2026-12-12 |
| https://www.wikidata.org/wiki/Wikidata:Database_download | Wikidata:Database download | 2026-12-12 |
| https://dumps.wikimedia.org/wikidatawiki/entities/ | Wikidata entity dumps listing | 2026-12-12 |
| https://www.mediawiki.org/wiki/Wikidata_Query_Service/User_Manual | WDQS User Manual | 2026-12-12 |
| https://en.wiktionary.org/wiki/Wiktionary:Copyrights | Wiktionary:Copyrights | 2026-12-12 |
| https://en.wikinews.org/wiki/Wikinews:Closure_of_Wikinews | Wikinews:Closure of Wikinews | 2026-12-12 |
| https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use | Wikimedia Terms of Use | 2026-12-12 |
| https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy | User-Agent Policy | 2026-12-12 |
| https://www.mediawiki.org/wiki/API:Etiquette | API:Etiquette | 2026-12-12 |
| https://wikitech.wikimedia.org/wiki/Robot_policy | Robot policy | 2026-12-12 |
| https://wikitech.wikimedia.org/wiki/Event_Platform/EventStreams_HTTP_Service | EventStreams HTTP Service | 2026-12-12 |
| https://www.mediawiki.org/wiki/API:RecentChanges | API:RecentChanges | 2026-12-12 |
| https://dumps.wikimedia.org/other/incr/ and https://dumps.wikimedia.org/other/incr/arwiki/20261211/ | Adds/changes dumps | 2026-12-12 |
| https://dumps.wikimedia.org/other/cirrus_search_index/20261206/ | CirrusSearch dumps of 2026-12-06 | 2026-12-12 |
| `https://<wiki>/w/api.php?action=query&meta=siteinfo&siprop=statistics\|rightsinfo` for ar, arz, ary Wikipedia; ar and en Wiktionary, Wikinews, Wikiquote, Wikisource; en Wikivoyage; ar Wikibooks, Wikiversity; Wikidata | siteinfo (sizes, licences) | 2026-12-12 |
| https://www.openstreetmap.org/copyright | Copyright and License | 2026-12-12 |
| https://operations.osmfoundation.org/policies/nominatim/ | Nominatim Usage Policy | 2026-12-12 |
| https://news.un.org/robots.txt | UN News robots.txt | 2026-12-12 |
| https://news.un.org/ar/rss-feeds | UN News RSS page | UNVERIFIED: 403 |
| https://www.un.org/en/about-us/terms-of-use | UN Terms of Use | 2026-12-12 |
| https://apidoc.reliefweb.int/ | ReliefWeb API Documentation | 2026-12-12 |
| https://reliefweb.int/terms-conditions | ReliefWeb Terms & Conditions | UNVERIFIED: 202 with an empty body |
| https://www.who.int/about/policies/publishing/copyright | WHO copyright | 2026-12-12 |
| https://datacatalog.worldbank.org/public-licenses | World Bank data licences | 2026-12-12 |
| https://www.worldbank.org/ext/en/legal/terms-conditions | World Bank Terms and Conditions (where terms-of-use-for-datasets redirects) | 2026-12-12 |
| https://data.europa.eu/en/copyright-notice | data.europa.eu copyright notice | 2026-12-12 |
| https://data.gov/privacy-policy/ | Data.gov policies (licensing section) | 2026-12-12 |
| https://www.indexnow.org/documentation | IndexNow documentation | 2026-12-12 |
| https://www.indexnow.org/searchengines | IndexNow for search engines | 2026-12-12 |
| https://www.indexnow.org/searchengines.json | IndexNow participants | 2026-12-12 |
| https://www.hindawi.org/ and https://www.hindawi.org/terms/ | Hindawi Foundation | UNVERIFIED: 403 to curl and webfetch |
| https://spraakbanken.gu.se/en/resources/arabic-ebooks | The Arabic E-Book Corpus | 2026-12-12 |
| https://shamela.ws/page/terms | Shamela terms of use | 2026-12-12 |
| https://brave.com/search/api/ | Brave Search API | 2026-12-12 |
