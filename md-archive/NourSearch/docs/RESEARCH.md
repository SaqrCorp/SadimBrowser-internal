# Nour: research

The facts behind `docs/ARCHITECTURE.md`. Every claim cites the page it was read from; sources were checked on
2026-12-08, 2026-12-09, 2026-12-10 and 2026-12-11. **UNVERIFIED** marks anything not confirmed on an official page.
Prices are as shown on the vendor's page on that date.

Contents: 1. How small engines get an index. 2. Search APIs. 3. Arabic text and ranking. 4. Cloudflare free limits.
5. Models behind answers. 6. What Wasl does today. 7. The home's sources. 8. Checked services and users: Wasl's
API (8.1), what people like and hate in search (8.2), pictures from Wikimedia Commons (8.3). 9. Search features users
love and hate. 10. How Google handles languages and regions. 11. More Wikipedia languages. 12. AI answers in
search (2026-12-13).

How the large, independent and open-source engines are built, how their pages look and behave, Apple's design
philosophy and the accessibility rules a page is checked against, with live captures of 2026-12-10 and a map from each
finding to the change it backs: `docs/research/ENGINES.md`.

Checked 2026-12-12: what readers praise and complain about in Google, Bing, DuckDuckGo, Brave Search, Kagi,
Startpage and Perplexity, turned into rules E1 to E30 with what Nour does today for each (91 sources, quotes checked
against the saved pages): `docs/research/ENGINE_FEEDBACK.md`. Every Cloudflare Free limit that bounds the index again,
the sources Nour could add at no cost with their licences and verdicts, and the arithmetic of each against D1, the
queue and static assets: `docs/research/DATA_WIDENING.md`.

## 1. How small engines get an index

### Common Crawl

Checked 2026-12-10 unless a bullet says otherwise. The measurements are ours, from the spike in the next subsection.

- **The November 2026 crawl, CC-MAIN-2026-47** (crawled November 6 to 19): 2.20 billion pages, 382.14 TiB
  uncompressed, 41.2 million hosts, 34.2 million registered domains, 767.9 million URLs not seen before. 100,000 WARC
  files of 87.78 TiB compressed (WAT 14.26 TiB, WET 6.03 TiB); the URL Index is 900 files of 0.21 TiB. Records are cut
  at 5 MiB since CC-MAIN-2025-13. https://commoncrawl.org/blog/november-2026-crawl-archive-now-available
- **Free access** over S3 (`s3://commoncrawl/`, AWS Open Data) and HTTPS (`https://data.commoncrawl.org/`).
  https://commoncrawl.org/get-started
- **Arabic share:** CLD2 names Arabic the primary language of 0.6771% of the HTML pages in CC-MAIN-2026-47 (0.6679%
  in 2026-39, 0.6675% in 2026-43), about 14.9 million pages. English is 42.71%.
  https://commoncrawl.github.io/cc-crawl-statistics/plots/languages
- **The URL Index** (Parquet, formerly the "Columnar Index") at `s3://commoncrawl/cc-index/table/cc-main/warc/`,
  partitioned by `crawl` and `subset` (`warc`, `robotstxt`, `crawldiagnostics`), about 300 GB per monthly crawl. The
  columns Nour reads: `url`, `url_host_name`, `url_host_tld`, `url_host_registered_domain`, `fetch_status`,
  `content_mime_detected`, `content_languages` (up to three CLD2 codes, the primary first), `content_digest`,
  `warc_filename`, `warc_record_offset`, `warc_record_length`. Common Crawl's own team downloads the Parquet files and
  queries them with DuckDB. https://commoncrawl.org/url-index , https://status.commoncrawl.org/ ,
  https://commoncrawl.org/blog/index-to-warc-files-and-urls-in-columnar-format
- **Fetching one page:** `warc_filename`, `warc_record_offset` and `warc_record_length` locate one capture inside a
  WARC file, fetched with one HTTP range request; the status page names this use ("downloading individual webpage
  captures from within a WARC file"). That the bytes are a gzip member that decompresses alone is UNVERIFIED here and
  is the first check of spike 2. https://commoncrawl.org/url-index , https://status.commoncrawl.org/
- **Rate limits:** "We can handle a few thousand requests per second, not millions", shared by everyone; CloudFront
  answers 4xx to clients that do not slow down and S3 answers 503 under load. Retrying once a second works for whole
  files and "does not work well enough for partial file downloads, such as index lookups and downloading individual
  webpage captures". The official `cc-downloader` (Cargo) is for whole files. https://status.commoncrawl.org/
- **Web graphs:** host and domain graphs over three crawls, the newest `cc-main-2026-sep-oct-nov`, with harmonic
  centrality and PageRank ranks computed with the WebGraph framework; host names in reverse notation; graphs are
  "multiple Gigabytes". https://commoncrawl.org/web-graphs , https://github.com/commoncrawl/cc-webgraph
- **CCBot and robots.txt:** user agent `CCBot/2.0 (https://commoncrawl.org/faq/)`; a site opts out with
  `User-agent: CCBot` and `Disallow: /`; the crawler runs from published IP ranges with reverse DNS
  (https://index.commoncrawl.org/ccbot.json) and keeps an opt-out ledger. A page in the crawl was allowed to CCBot on
  the day it was fetched; it says nothing about NourBot. https://commoncrawl.org/ccbot
- **Terms of use** (updated 2024-03-07): a limited, non-exclusive licence; crawled content may be subject to its
  owners' terms and users must respect copyright; no collecting personal information apart from the crawled
  content; an indemnity; California law; Common Crawl "strongly recommends that you obtain the advice of legal
  counsel before making any use, including commercial use". https://commoncrawl.org/terms-of-use
- A 2026-07-03 post describes improving the crawl from 30,000 donated Arabic seed domains. https://commoncrawl.org/blog
- CC-NEWS: daily WARC files since 2016; 2025 totals 5,988 files, 5.842 TiB compressed.
  https://data.commoncrawl.org/crawl-data/CC-NEWS/index.html (checked 2026-12-09)
- **UT1 blacklists** (Université Toulouse Capitole, mirrored daily on GitHub, CC BY-SA): domain lists by category,
  among them `adult` (4.6 million entries), `gambling`, `phishing`, `malware`, `redirector`.
  https://github.com/olbat/ut1-blacklists
- **For Nour:** the whole crawl is far past $0, but the Arabic part is small enough to select from: the web index
  milestone (`docs/ROADMAP.md`, v0.1.5; `docs/ARCHITECTURE.md` section 13).

### Spike: the Arabic part of CC-MAIN-2026-47 (measured 2026-12-10)

Method: DuckDB 2.0.1 with `httpfs` read the `subset=warc` Parquet files over `https://data.commoncrawl.org/`, only the
columns named above. A page counts as Arabic when `content_languages LIKE 'ara%'` (Arabic first); "any" is
`LIKE '%ara%'`. Run from a [code]smith sandbox, 16 DuckDB threads. The files are sorted by SURT key, so each holds a
range of hosts and the Arabic share swings from file to file.

| | Measured |
| --- | --- |
| Files read in full | 81 of 300 (`part-00000` to `part-00080`): 599,962,944 rows, 27% of the crawl; 7 more files spread across the range checked by a first sample |
| Arabic first | 4,736,742 pages, 0.79% (0.77% over all 88 files; Common Crawl's own figure is 0.6771%) |
| Arabic anywhere | 6,350,217 pages, 1.06% |
| Arabic share per file | lowest 0.006%, median 0.42%, highest 7.09% |
| Arabic WARC bytes | 182.3 GB of 26.42 TB, 0.69%; 38.5 KB per compressed record on average |
| Hosts with Arabic-first pages | 75,988 |
| Concentration | the top 1,000 hosts hold 39% of the Arabic pages, the top 10,000 hold 84%; 8,060 hosts with 100 or more pages hold 81%; 844 with 1,000 or more hold 36% |
| Top-level domains (pages) | `com` 2.49M, `sa` 498k, `ma` 280k, `net` 224k, `org` 180k, `eg` 116k, `news` 109k, `tn` 87k, `dz` 82k |
| Largest hosts | `ar.timesofisrael.com` 31,095, `ar.wikipedia.org` 21,409, `ar.mehrnews.com` 17,550, `ar.wordpress.org` 15,906, `arz.wikipedia.org` 14,475, `www.emaratalyoum.com` 14,392, `www.okaz.com.sa` 14,238 |
| On UT1 lists | `adult` 218 hosts (15,502 pages, 0.33% of Arabic pages), `gambling` 19, `phishing` 28, `malware` 28 |
| Cost of the index scan | 38.5 s of query time and about 19.5 MB downloaded per file (1.58 GB for the run) |
| Rate limit | after file 80, every request answered CloudFront `403` ("Request blocked"), still blocked three minutes after the last request; the run stopped there |

What it means (our arithmetic):

- **The whole Arabic part:** about 14.9 million pages and, at 38.1 KB a record, about 570 GB of WARC records, 0.65% of
  the crawl. Reading all of it is a byte-range request per page: 14.9 million requests a month.
- **The index scan is cheap:** at 19.5 MB a file, the 300 files are about 5.9 GB. It must run with a few threads and
  stop on the first 4xx or 5xx: 16 threads were blocked within a minute.
- **Hosts are concentrated:** most Arabic pages sit on a few thousand hosts, so ranking hosts first and capping pages
  per host keeps the fetch small.
- **UT1 is not enough for Arabic adult sites:** it matched 0.33% of Arabic pages, so Nour adds its own reviewed list
  and a word check on titles before any host is kept.
- **Duplicates of what Nour already has:** `ar.wikipedia.org`, `arz.wikipedia.org` and `ar.wiktionary.org` are among
  the largest hosts; Wikipedia hosts are left out of the web index because `wiki-ar` covers them.

### Running a crawler politely

- RFC 9309 (Robots Exclusion Protocol, Standards Track, 2022-09): match rules by the crawler's product token, cache
  robots.txt up to 24 hours, parse at least 500 KiB, treat 4xx as allowed and 5xx as disallowed.
  https://datatracker.ietf.org/doc/html/rfc9309
- Sitemaps protocol: https://www.sitemaps.org/protocol.html . RSS 2.0: https://www.rssboard.org/rss-specification
  (not re-read this session).
- MojeekBot and CCBot publish crawler pages; Nour should publish one for `NourBot`.
  https://www.mojeek.com/services/search/web-search-api/ , https://commoncrawl.org/blog
- Every `fetch()` from a Worker carries `CF-Worker: <zone>` and sites can block it.
  https://developers.cloudflare.com/fundamentals/reference/http-headers/ . Wasl measured this: from a Worker,
  DuckDuckGo lite often returns an empty page and Mojeek answers 403 (`.agents/memory/free-web-search.md` in Wasl).
- Cloudflare Browser Run (formerly Browser Rendering) has a `/crawl` endpoint that respects robots.txt and
  `crawl-delay` and accepts `crawlPurposes: ["search"]`; free plan 5 crawl jobs a day, 100 pages each, 10
  browser-minutes a day. https://developers.cloudflare.com/browser-run/quick-actions/crawl-endpoint/ ,
  https://developers.cloudflare.com/browser-run/limits/

### Independent indexes and open lists

| Source | What it is | Terms | Use for Nour | Source |
| --- | --- | --- | --- | --- |
| Mojeek | Own crawler and index ("billions of fresh webpages"; size UNVERIFIED) | API £2 per 1,000 (Startup, results cached 1 hour only) or £3 per 1,000 (Business, storage rights); a free credit on sign-up, card required | Fallback API later, if ever; answers 403 to Workers | https://www.mojeek.com/services/search/web-search-api/ |
| Marginalia Search | Own crawler for text-heavy small sites; AGPL | Shared `public` key often rate-limited; free non-commercial key by email, results CC BY-NC-SA 4.0; metered commercial key | Not for a commercial product without the paid key | https://about.marginalia-search.com/article/api/ |
| Kagi Small Web | MIT list of personal blog feeds | English only | A model for Nour's curated feed list, no Arabic feeds | https://github.com/kagisearch/smallweb |
| Stract | Open-source engine on Tantivy, AGPL-3.0 | Archived 2026-04-02 | Reading only | https://github.com/StractOrg/stract |
| OpenWebSearch.eu (Open Web Index) | Pilot, about 1 PB of open web data | Research licence (OWIL v1.0); commercial licence "further down the road"; Arabic coverage UNVERIFIED | Watch | https://openwebsearch.eu/open-webindex/ , https://openwebsearch.eu/owil-current/ |
| SearXNG | Metasearch over up to 261 services, AGPL-3.0; JSON only when enabled; upstream engines block servers (its docs have a CAPTCHA page) | AGPL | Not a source of an index; same weakness as Wasl's scrapers | https://docs.searxng.org/ , https://docs.searxng.org/dev/search_api.html |

### How other engines built their index (checked 2026-12-10)

| Engine | How it gets results | What Nour takes from it | Source |
| --- | --- | --- | --- |
| Ecosia and Qwant (European Search Perspective, EUSP) | A joint venture building a European index called Staan; in a post dated 07/08/2025, French users get part of their results from it, aiming at 30% of French queries by the end of that year; the index is offered to other companies | Start with one language and one market, serve a share of queries from the own index and the rest from elsewhere, and grow the share as quality is measured | https://blog.ecosia.org/launching-our-european-search-index/ |
| Kagi | Its own web index Teclis and news index TinyGem, plus anonymized API calls to the major result providers and to Marginalia, Wolfram Alpha, Wikipedia and others, "a dozen or so different sources" per query; pages heavy with ads and trackers are ranked down | An own index does not have to answer everything: Nour mixes its web index with `wiki-ar`, news and, later, a paid fallback (Brave, planned for v0.6 in PR #7); a quality signal per site | https://help.kagi.com/kagi/search-details/search-sources.html |
| DuckDuckGo | Its own crawler (DuckDuckBot) and indexes for some features; traditional links and images "largely source from Bing"; Instant Answers from specialized sources | Even a large engine buys its main links; Nour's own index is the Arabic part where the bought results are weakest | https://duckduckgo.com/duckduckgo-help-pages/results/sources |

None of the three says how it seeds its crawl; none names Common Crawl as a source (UNVERIFIED either way).

### Wikipedia

- Dumps are produced once a month as of 2026; legacy content dumps are to be replaced by "MediaWiki Content File
  Exports" by January 2027, so download paths change. https://meta.wikimedia.org/wiki/Data_dumps
- CirrusSearch index dumps (search-ready JSON per article, weekly folders in 2026):
  https://dumps.wikimedia.org/other/cirrus_search_index/ . The fields Nour needs (text, popularity, incoming links)
  are to be confirmed on the Arabic dump in v0.1: UNVERIFIED.
- Arabic Wikipedia: 1,341,870 articles (December 2026). https://en.wikipedia.org/wiki/Arabic_Wikipedia . Dump size:
  UNVERIFIED.
- Egyptian Arabic Wikipedia: 1,634,341 articles, a large share generated from templates with little prose.
  https://en.wikipedia.org/wiki/Egyptian_Arabic_Wikipedia , https://aclanthology.org/2024.osact-1.4.pdf . Nour leaves
  it out of v0.1.
- Wikimedia Enterprise free account: 30 snapshots and 1,500 chunks a month, 50,000 on-demand requests a month, no
  realtime stream. https://enterprise.wikimedia.com/pricing/
- Licence: CC BY-SA 4.0; reuse needs attribution and share-alike for changes.
  https://en.wikipedia.org/wiki/Wikipedia:Reusing_Wikipedia_content
- Wikidata labels and aliases (read 2026-12-11 for the entity anchors, `builder/src/names.ts`): the Wikibase API's
  `wbgetentities` by Arabic Wikipedia title, 50 titles a request, two in flight, NourBot's User-Agent; 199,799 of the
  200,000 articles of `wiki-ar-20261206` have an item, 178,106 with English names. Structured data in Wikidata's main
  namespace is CC0 (public domain), so the names need no attribution. https://www.wikidata.org/wiki/Wikidata:Licensing ,
  https://www.wikidata.org/w/api.php?action=help&modules=wbgetentities , https://www.mediawiki.org/wiki/API:Etiquette .
  `maxlag` is left off: on Wikidata it includes the query service's lag, which was minutes that day and which reads
  do not add to.

### Arabic news feeds

| Outlet | Feed | Source |
| --- | --- | --- |
| BBC Arabic | In BBC's World Service feed list | https://github.com/bbc/world-service-rss |
| France 24 Arabic | Official RSS page | https://www.france24.com/ar/%D8%AE%D8%AF%D9%85%D8%A9-RSS |
| Al Jazeera Arabic | One feed of the 25 newest stories at `aljazeera.net/rss` | Third party only (UNVERIFIED): https://feeder.co/knowledge-base/rss-content/al-jazeera-rss-feeds/ |
| Sky News Arabia | `skynewsarabia.com/rss.xml` | Directory listing only (UNVERIFIED): https://rss.feedspot.com/arabic_news_rss_feeds/ |
| DW Arabic, Ahram Online | No Arabic feed found | UNVERIFIED |

Copyright: indexes grant no rights to linked content (Mojeek's and Common Crawl's terms above). Nour stores a
headline, the feed's own summary cut short, the link and the date, never the article. Rules in Egypt and other MENA
countries on snippets: UNVERIFIED, to check with a lawyer before a public launch.

### English news feeds (checked 2026-12-11)

The owner's decision of 2026-12-11: an English reader anywhere gets a full news part, so English is first-class, not
a fallback. Before this, the six English feeds were all MENA outlets. Each candidate below was fetched as NourBot
(`USER_AGENT` in `ingest/src/run.ts`) on 2026-12-11, its robots.txt read with `robotsAllows` for the token `nourbot`,
and its terms or licence read on the outlet's own page the same day. The rule for the list: a feed goes into
`sources/feeds.json` only when it answers 200 with items, robots.txt allows NourBot on the feed path, and the terms
allow what Nour keeps and shows: the headline, the feed's summary cut to 300 characters, the link and the date. A feed
whose terms are unclear is `[CONFIRM]` here and stays out of the list.

**Added (10 feeds, 297 stories on the first run):**

| Outlet | Feed | `lang` | Listed at | Terms | What they say | robots.txt | First run |
| --- | --- | --- | --- | --- | --- | --- | --- |
| The Conversation (6 editions: `global`, `uk`, `us`, `africa`, `au`, `ca`) | `https://theconversation.com/<edition>/articles.atom` | en | https://theconversation.com/global/feeds | https://theconversation.com/global/republishing-guidelines | Articles under CC BY-ND 4.0; "Extracts: you can run the first few lines or paragraphs of the article" with a link to it; no systematic republishing of whole articles (Nour keeps none) | Allows | 200; 39, 42, 29, 41, 40 and 40 stored |
| Global Voices | `https://globalvoices.org/feed/` | en | https://globalvoices.org/feeds/ | https://globalvoices.org/about/global-voices-attribution-policy/ | CC BY 3.0 unless stated: share and adapt "for any purpose, even commercially" with credit and a link | Allows | 200; 15 stored |
| Mongabay | `https://news.mongabay.com/feed/` | en | Linked from https://news.mongabay.com/ | https://news.mongabay.com/copyright/creative-commons/ | CC BY-ND 4.0; republishing encouraged with credit to the author and Mongabay and a link to the article | Allows | 200; 32 stored |
| NASA (news releases) | `https://www.nasa.gov/news-release/feed/` | en | https://www.nasa.gov/rss-feeds/ | https://www.nasa.gov/nasa-brand-center/images-and-media/ | NASA content is generally not under copyright in the United States; news outlets may use it without permission, credited, in a factual way that implies no endorsement | Allows | 200; 9 stored |
| European Commission (Press corner) | `https://ec.europa.eu/commission/presscorner/api/rss?language=en` | en | The address itself (it answered RSS) | https://commission.europa.eu/legal-notice_en | EU-owned content under CC BY 4.0 unless stated: reuse allowed with credit, changes indicated | Allows | 200; 10 stored |

How Nour meets the conditions: each result shows the outlet's name and links to the article, which names its author
and licence (CC 4.0 allows attribution through a link to a page that carries it); a summary that Nour cuts ends with an
ellipsis, which marks the change CC BY asks to be indicated; CC BY-ND allows sharing "in whole or in part", and a cut
is not an adaptation. The About page credits all five with their licences.

**`[CONFIRM]`: terms unclear or asking for an agreement (not in the list):**

| Outlet | Feed tried | Terms | What they say | robots.txt | Recommendation |
| --- | --- | --- | --- | --- | --- |
| BBC News (world, technology, science) | `https://feeds.bbci.co.uk/news/{world,technology,science_and_environment}/rss.xml`: 200, 21 to 42 items | https://www.bbc.co.uk/usingthebbc/terms-of-use/ (section 15), https://www.bbc.com/pages/terms-of-use (section 12) | A person may add the BBC News feed to a site with credit; "For business use of our RSS feeds you'll need to get our permission, and there may be a fee to pay"; metadata needs a licence | Allows | Apply for the BBC's metadata licence before launch. The same terms cover `bbc-arabic`, which was in the list until the December audit found its terms forbid Nour's use; dropped 2026-12-13 |
| Deutsche Welle (English) | `https://rss.dw.com/xml/rss-en-all`: 200, 50 items | https://corporate.dw.com/en/dw-world-content-for-your-website/a-669303 | A free service: a site asks online.sales@dw-world.de for a headline or "teaser" feed; content unchanged, credited to DW with a link; the partner terms forbid shortening it | Allows | Ask DW for the teaser model, which is what Nour shows; it would cover `dw-arabic` too, dropped 2026-12-13 after the December audit |
| Al Jazeera English (in the list from 2026-12-10 to 2026-12-13) | `https://www.aljazeera.com/xml/rss/all.xml` | https://www.aljazeera.com/terms-and-conditions | Personal, non-commercial use; storing or distributing content, text and data mining and scraping need written permission | Allows | `aljazeera-en` dropped 2026-12-13 after the December audit; ask Al Jazeera before adding it back (and check `aljazeera-net`'s terms) |
| France 24 (Arabic in the list until 2026-12-13; English left out) | `https://www.france24.com/en/rss`: 200, 24 items | https://www.francemm.com/legal-notice | Personal and private use only; collecting or storing content without authorisation is forbidden; text and data mining reserved (`tdmrep.json`) | Allows | `france24-ar` dropped 2026-12-13 after the December audit; ask France Médias Monde before adding either |
| KFF Health News | `https://kffhealthnews.org/feed/`: 200 | https://kffhealthnews.org/syndication/ | CC BY-NC-ND 4.0, which the FAQ says lets any news outlet, for-profit included, republish; its RSS "can be ingested to your website" | Allows | Ask whether a search engine counts; likely yes |
| ProPublica, The New Humanitarian | 200 each | https://www.propublica.org/steal-our-stories, https://www.thenewhumanitarian.org/republish | CC BY-NC-ND | Allows | NonCommercial: ask before adding |
| Knowable Magazine | `https://knowablemagazine.org/rss`: 200 | Its pages answered 403 to the sandbox; search results quote "published under a Creative Commons license (CC BY-ND)" | UNVERIFIED on its own page | Allows | Read the page from another network, then add |
| Undark | `https://undark.org/feed/`: 200 (newest item 2026-11-27) | https://undark.org/republishing-guidelines/ | Only stories marked "Republish", within 90 days; "Substantial edits, including cuts or additions, are not permitted" | Allows | Leave out unless Undark agrees to excerpts |
| European Parliament (press releases) | `https://www.europarl.europa.eu/rss/doc/press-releases/en.xml`: 200 | https://www.europarl.europa.eu/legal-notice/en/ | Reuse authorised, commercial included, "provided that the entire item is reproduced" | Allows | Leave out, or ask whether a headline and a cut summary count |
| Meduza (English) | `https://meduza.io/rss/en/all`: 200 | https://meduza.io/en/feature/2022/03/08/meduza-is-granting-open-access-to-all-content-about-the-war-in-ukraine-under-a-creative-commons-license | CC BY 4.0 for some content only (the war in Ukraine, Ivan Golunov's work) | Allows | Leave out |

**Not added: the terms do not allow it, or there is no feed:**

| Outlet | What happened |
| --- | --- |
| The Guardian | Feeds answer 200 (world, science, technology), but https://www.theguardian.com/help/terms-of-service (section 3) allows personal, non-commercial use only, no crawler and no database of its content; the Open Licence Terms (https://www.theguardian.com/info/2022/nov/01/open-licence-terms) cover quotations of up to 100 words and non-commercial sites. A licence would come from licensing@theguardian.com |
| NPR | Feeds answer 200; https://www.npr.org/about-npr/179876898/terms-of-use allows its Content Feeds on a personal site or a 501(c)(3) nonprofit that is not a news organisation, for non-commercial use only |
| CBC | Its feeds timed out to NourBot (10 s); https://cbc.radio-canada.ca/en/vision/governance/terms-of-use-digital-services: "Any use other than for private purposes must be subject to an agreement" |
| ABC News (Australia) | The Just In feed answered 200, but ABC's RSS pages say the feeds are "available for personal, non-commercial use only", and its help centre says they are no longer updated (read through search results; the help page answered 403) |
| NHK World | No English news feed at the addresses tried (`/nhkworld/en/news/rss/` 404); the feeds found stopped in August 2026 |
| Nature | `https://www.nature.com/nature.rss` has no summaries, and https://www.nature.com/info/terms-and-conditions forbids storing feeds "to make or populate a database" |
| Ars Technica | Feed 200; Condé Nast's footer: "may not be reproduced, distributed, transmitted, cached or otherwise used, except with the prior written permission of Condé Nast" |
| AP | No public feed: `apnews.com/index.rss` and the hub feed answered 403 and its robots.txt disallows them; `feeds.apnews.com` does not resolve |
| Reuters | No public feed: `feeds.reuters.com` does not resolve, `reuters.com/arc/outboundfeeds/rss/` answered 404 and robots.txt disallows it, `reutersagency.com/feed/` answered 404 |
| Euronews and Africanews, RNZ, Radio Free Asia, IPS | Their terms allow personal or non-commercial use only, or forbid reproduction (https://www.euronews.com/terms-and-conditions, https://www.rnz.co.nz/about/legal, https://www.rfa.org/english/about/terms-of-use/, https://www.ipsnews.net/copyright/) |
| UN News (English), RFE/RL, New Scientist | robots.txt disallows NourBot on the feed path (`un-news-ar` was refused by robots.txt too and was dropped on 2026-12-13) |
| GroundUp | CC BY-ND, but its feed answered 403 to NourBot |
| Sky News, The Independent, CNA, The Hindu, SCMP, The Japan Times, The Sydney Morning Herald, The Straits Times, CBS News, NBC News, ABC News (US), PBS NewsHour, Wired, The Verge, Science, phys.org, ScienceDaily | Their feeds answered 200 with items, but their terms were not read in this round (UNVERIFIED); PBS NewsHour's feed carries AP stories |

What the list gives an English reader: about 90 new stories a day from the ten feeds (each feed's items of the last
24 hours on 2026-12-11), beside about 630 from the six MENA English feeds. World breaking news from a large
broadcaster waits for one of the `[CONFIRM]` agreements above; DW's is free and the quickest.

## 2. Search APIs (for comparison and fallback)

| API | Free? | Free limits | Paid | Source |
| --- | --- | --- | --- | --- |
| Brave Search API | No free plan | $5 credit a month (about 1,000 searches), card required | $5 per 1,000 requests, 50 req/s | https://api-dashboard.search.brave.com/documentation/pricing |
| Bing Search APIs | Retired 2025-08-11 | n/a | Replacement "Grounding with Bing" $14 per 1,000, only inside Azure AI Foundry or Azure AI Search, outputs not usable in other apps | https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement , https://www.microsoft.com/en-us/bing/apis/grounding-pricing |
| Google Custom Search JSON API | Closed to new customers | Existing customers until 2027-01-01 | n/a | https://developers.google.com/custom-search/v1/overview |
| Tavily | Yes | 1,000 credits a month, no card | Paid plans | https://docs.tavily.com/documentation/api-credits |
| Exa | Yes | $10 credit a month plus $10 bonus, no card | From $4 per 1,000 searches | https://exa.ai/pricing |
| SerpApi | Yes | 250 searches a month, 50 an hour (scrapes Google) | Paid plans | https://serpapi.com/pricing |
| Jina Reader and Search | Yes | 10M tokens per new key; free-key rate limit UNVERIFIED | Paid tokens | https://jina.ai/reader/ |
| DuckDuckGo | No full-results API (Instant Answer only) | UNVERIFIED from DuckDuckGo directly | n/a | |

None of these is a base for Nour: each is metered, small, or scraped. Nour builds its own index and keeps these out
of v0.x.

### What a results page has (checked 2026-12-10)

What Google, Bing, Brave Search and DuckDuckGo show on a results page, each cell from a page opened on 2026-12-10.
"have": a source confirms it; "partial": only part is confirmed or it is limited (the note says which); "missing":
checked and not found (not proof of absence); "unknown": no official source found, which is not "missing". 49 of 76
cells have a source. Some Bing cells and the OpenSearch cells come from the engine's own HTML fetched with curl, not a
help page. Brave's results pages answered 429 and DuckDuckGo's 202 with a bot check, so their cells rest on help
pages; Brave's 429 page carries interface strings ("Did you mean:", "Related queries", "Top stories", "Past week")
that suggest more than is counted here. Re-check Bing's two old posts ([21] 2012, [35] 2023) before relying on them.
The public site and the interface never name these engines (`AGENTS.md`, section 5).

| # | Feature | Google | Bing | Brave | DuckDuckGo | Nour (this branch) |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Suggestions while typing | have [1] | have [20] | have [37] | have [45] | have: Wikipedia titles, `/api/v1/suggest` |
| 2 | Spelling correction | have [2] | have [21] | unknown | unknown | have: one step away, Arabic titles only |
| 3 | Tabs by kind | have [3] | have [22] | have [38] | partial [46] | have: All, News, Wikipedia |
| 4 | Panel about the entity | have [4] | have [23] | unknown | have [47] | have: the Wikipedia article |
| 5 | Site icon per result | have [5] | have [24] | unknown | have [48] | missing: a letter tile (`[CONFIRM]`) |
| 6 | Readable address or breadcrumb | have [6] | have [25] | partial [39] | have [49] | have: host › path, unescaped |
| 7 | Dates on results | have [7] | unknown | unknown | unknown | have: news, relative under a day |
| 8 | Query words in bold | unknown | have [26] | unknown | unknown | have |
| 9 | Related searches | have [8] | have [27] | unknown | unknown | partial: other article titles with a query word, not other people's searches |
| 10 | Pages or continuous scroll | have [9] | have [28] | unknown | have [50] | have: pages |
| 11 | Time filter | have [10] | have [29] | unknown | have [51] | have: day, week, month; no custom range |
| 12 | Instant answers | have [11] | partial [30] | unknown | partial [52] | have: sums and percentages, units, the date and Hijri conversion, time in a city, prayer times, currency; weather and definitions built behind flags (off); no football |
| 13 | Safe search levels | have [12] | have [31] | have [40] | have [53] | have: Strict, Moderate, Off (a word list) |
| 14 | Keyboard shortcuts | partial [13] | unknown | unknown | have [54] | have: `/`, `j`, `k` |
| 15 | OpenSearch description | partial [14] | missing [32] | have [41] | have [55] | have, with suggestions |
| 16 | Top stories on All | partial [15] | have [33] | unknown | unknown | have: two or more stories on page 1 |
| 17 | Region or language | have [16] | have [34] | have [42] | have [56] | have: interface and results language |
| 18 | Empty results page | unknown | unknown | unknown | unknown | have: what Nour covers, tips, links to the tabs |
| 19 | Light and dark theme | have [17] | have [35] | partial [43] | have [57] | have: system, or chosen with no script |

Safe search levels: Google Filter, Blur (default), Off [12]; Bing Strict, Moderate (default in most countries), Off
[31]; Brave Off, Moderate (default), Strict [40]; DuckDuckGo strict, moderate, off, default not stated [53]. Nour:
Strict, Moderate (default), Off.

Sources:

1. https://support.google.com/websearch/answer/106230 ("This is called autocomplete")
2. https://support.google.com/websearch/answer/134479 ("Google's spell checker uses the most common spelling")
3. https://support.google.com/websearch/answer/142143 ("like All, Images, or News"), https://support.google.com/websearch/answer/2466433
4. https://support.google.com/knowledgepanel/answer/9163198
5. https://developers.google.com/search/docs/appearance/favicon-in-search
6. https://developers.google.com/search/docs/appearance/visual-elements-gallery ("domain and breadcrumb")
7. As [6] ("Byline date")
8. As [6] ("A related searches group")
9. https://support.google.com/websearch/answer/181196 ("Continuous scrolling")
10. As [3] ("within the last 24 hours", "Publish date")
11. https://support.google.com/websearch/answer/3284611 (math and conversions; no source found for the time in a city)
12. https://support.google.com/websearch/answer/510 ("Select Filter, Blur, or Off")
13. As [9] (Tab through links only; no shortcuts between results found)
14. www.google.com has no `rel="search"` link and `/opensearch.xml` is 404; https://www.google.com/searchdomaincheck?format=opensearch returns a valid OpenSearch file
15. https://developers.google.com/search/docs/appearance/structured-data/article (Top stories exists; not said to be on All)
16. https://support.google.com/websearch/answer/10633314
17. As [16] ("Device default, Dark theme, or Light theme")
20. https://support.microsoft.com/en-us/bing/turn-search-suggestions-off-or-on
21. https://blogs.bing.com/search/June-2012/Search-Quality-Insights-To-Err-is-Human ("Including results for")
22. https://support.microsoft.com/en-us/bing/how-bing-delivers-search-results; tab labels from https://www.bing.com/search?q=eifel+tower&setlang=en&cc=US
23. As [22] ("a sidebar pane with more information")
24. Results HTML of [22]: a 32 by 32 site icon beside each result's site
25. Results HTML of [22]: "wikipedia.org https://en.wikipedia.org › wiki › Eiffel_Tower"
26. Results HTML of [22]: `<strong>` around the query's words in snippets
27. As [22] ("Related suggestions")
28. Results HTML of [22]: "Page 3" and "Next"
29. Results HTML of [22]: "Past 24 hours Past week Past month Past year", custom range
30. As [22] (a fact answer; sums, units and time fetched with curl showed only links)
31. https://support.microsoft.com/en-us/bing/turn-bing-safesearch-on-or-off ("Strict, Moderate, or Off")
32. www.bing.com `/osd.xml`, `/opensearch.xml` and `/sa/osd/bing.xml` are 404 and its pages carry no OpenSearch link
33. As [22] ("a news-focused answer box on the main search results page")
34. As [22] ("location, language, and other settings")
35. https://blogs.bing.com/search/july-2023/Bing-Preview-Release-Notes-Dark-Mode
37. https://search.brave.com/opensearch.xml (an `application/x-suggestions+json` template)
38. https://search.brave.com/help/safesearch ("All" and "Images" tabs), https://brave.com/search/ ("the Goggles tab")
39. https://search.brave.com/help/featured-snippets ("webpage address, page title, and page description")
40. As [38] ("Off, Moderate (the default), and Strict")
41. The search.brave.com home page links `/opensearch.xml`, which returns 200
42. https://search.brave.com/help/anonymous-cookies ("country"), https://brave.com/search/ ("change the default language")
43. As [42] ("theme: ... If not set the system preference is used"; dark not named)
45. https://duckduckgo.com/duckduckgo-help-pages/privacy-pro/turn-off-autocomplete
46. https://duckduckgo.com/duckduckgo-help-pages/results/what-search-features-does-duckduckgo-search-have (kinds of results, not named as tabs)
47. https://duckduckgo.com/duckduckgo-help-pages/results/sources ("crowd-sourced sites like Wikipedia")
48. https://duckduckgo.com/duckduckgo-help-pages/privacy/favicons
49. https://duckduckgo.com/duckduckgo-help-pages/settings/params ("Full URLs")
50. As [49] ("Auto-load Results", "Page #s")
51. https://duckduckgo.com/duckduckgo-help-pages/features/dates ("past day, week, month, or year")
52. https://duckduckgo.com/duckduckgo-help-pages/features/instant-answers-and-other-features ("calculations and factual information")
53. https://duckduckgo.com/duckduckgo-help-pages/features/safe-search ("strict", "moderate", "off")
54. https://duckduckgo.com/duckduckgo-help-pages/features/keyboard-shortcuts/ ("↓ or j goes to the next search result")
55. https://duckduckgo.com/opensearch.xml; https://html.duckduckgo.com/html/ links `opensearch_html_v2.xml`
56. As [49] ("xa-ar for Arabia")
57. As [49] ("d for Dark")

The shared minimum, read from the table: suggestions, tabs, a readable address, pages, a time filter, safe search
levels, language settings and a theme are confirmed for three or four engines. Nour has all of them. It lacks site
icons (a `[CONFIRM]`: fetching them is a request per site), related searches from other people's queries (it has no
query log, by design), a custom date range and a currency answer (no free rate source picked yet).

## 3. Arabic text and ranking

### Normalization

- Lucene's `ArabicNormalizer`: أ إ آ to ا, ة to ه, ى to ي, harakat and tatweel removed.
  https://lucene.apache.org/core/9_12_0/analysis/common/org/apache/lucene/analysis/ar/ArabicNormalizer.html
- Wasl already does the same folds for its chat search (`SEARCH_FOLD`, `SEARCH_DROP` in
  `server/src/db/searchIndex.ts`: ٱ also to ا) and for web results (`fold`, `queryTerms` in
  `packages/core/src/tools/freeSearch.ts`). Nour reuses those tables exactly.
- SQLite FTS5 `unicode61`'s `remove_diacritics` removes Latin diacritics only; its default token characters are
  categories `L* N* Co`, so Arabic harakat (category Mn) split words unless removed first. https://www.sqlite.org/fts5.html .
  Wasl's `searchIndex.ts` header records the same finding. D1 supports FTS5; custom tokenizers in D1: UNVERIFIED,
  probably not. https://developers.cloudflare.com/d1/sql-api/sql-statements/

- Arabic names of the Gregorian months by region (Iraq and the Levant; Egypt, Sudan and the Gulf; Algeria and
  Tunisia; Morocco), read 2026-12-11 for `packages/text/src/dates.ts`:
  https://en.wikipedia.org/wiki/Arabic_names_of_Gregorian_months (text CC BY-SA 4.0; Nour copies no text, only the
  month names, which are common words). The Hijri months are written as Arabic Wikipedia's day pages title them
  («5 ربيع الآخر», «10 جمادى الآخرة», «9 ذو الحجة»), read from the shards of `wiki-ar-20261206`.

### Stemming

| Tool | What | Licence | For Nour | Source |
| --- | --- | --- | --- | --- |
| Lucene `ArabicStemmer` | Light stemming: article, conjunction and prefixed prepositions, common suffixes | Apache-2.0 (Lucene) | Port the rules to TypeScript | https://lucene.apache.org/core/9_12_0/analysis/common/org/apache/lucene/analysis/ar/ArabicStemmer.html |
| Elasticsearch Arabic analyzer | `lowercase, decimal_digit, arabic_stop, arabic_normalization, keyword_marker, stemmer(arabic)` | | The chain to copy | https://www.elastic.co/guide/en/elasticsearch/reference/current/analysis-lang-analyzer.html |
| Snowball Arabic | Stemmer by Assem Chelli, since Snowball 2.0.0 (2019) | Snowball's BSD licence: UNVERIFIED this session | Alternative to compare | https://raw.githubusercontent.com/snowballstem/snowball/master/NEWS |
| NLTK ISRI | Root stemmer without a root dictionary | NLTK licence UNVERIFIED | Too aggressive for search | https://www.nltk.org/api/nltk.stem.isri.html |
| Farasa (QCRI) | Segmentation, lemmas, POS, diacritization | "research purpose only"; other use by contact | Evaluation only, not in the service | https://farasa.qcri.org/ |
| CAMeL Tools (NYU Abu Dhabi) | Morphology, disambiguation, dialect ID (25 cities plus MSA), NER | Code MIT (LICENSE, "Copyright 2018-2026 New York University Abu Dhabi"); data packages: `morphology-db-msa-r13` and `morphology-db-egy-r13` GPL v2, `disambig-mle-calima-*-r13` GPL v2, `dialectid-default` MIT, `ner-arabert` and `sentiment-analysis-arabert` under AraBERT's terms (checked 2026-12-11) | Python, so offline only; the GPL data stays out of the service; the dialect-ID model may label feeds offline | https://github.com/CAMeL-Lab/camel_tools/blob/master/LICENSE , https://camel-tools.readthedocs.io/en/latest/reference/packages.html |
| Camel Morph MSA v1.0 (NYU Abu Dhabi) | ALMOR-style morphological database for MSA (over 100,000 lemmas), read by CAMeL Tools: per stem its lemma, root, pattern, number and gloss | Code MIT; data CC BY 4.0 ("Camel Morph MSA v1.0 © 2024 by New York University Abu Dhabi is licensed under CC BY 4.0", the notice the README asks for) (checked 2026-12-11) | Used offline: `builder/src/morphology.ts` derives `packages/text/src/plurals.ts` (674 broken plurals and singulars, 13.8 KB); credited on the About page and in `docs/DEPENDENCIES.md`. The Egyptian verbs database of the SIGMORPHON 2022 release is in the same repository; not used | https://github.com/CAMeL-Lab/camel_morph , https://github.com/CAMeL-Lab/camel_morph/tree/main/official_releases/lrec-coling2024_release , https://aclanthology.org/2024.lrec-main.240/ |
| CALIMA-GLF (NYU Abu Dhabi) | Gulf Arabic verb analyser, 2,600 verbal lemmas | No public release with a stated licence found in a search on 2026-12-11 (UNVERIFIED: not asked) | Not used; `[CONFIRM]` ask the CAMeL Lab if Gulf coverage is needed | https://aclanthology.org/W17-1305/ |
| Tashaphyne, Qalsadi | Light stemmer, morphology | GPL | Not used | https://pypi.org/project/Tashaphyne/ |

### Dialects and Arabizi

- MADAR: 25 city dialects, parallel corpus and a 1,045-concept lexicon. https://aclanthology.org/L18-1535.pdf . Its
  data is shared on request; Nour's table (`packages/text/src/dialect.ts`, 29 rows) is written by hand on its concepts
  and copies none of its rows.
- CODA*: one conventional orthography for 28 city dialects (Habash, Eryani, Khalifa, Rambow et al., LREC 2018).
  https://aclanthology.org/L18-1574/ . The dialect table's spellings follow it, with the variants people type.
- NADI 2024: country-level dialect ID, dialectness, dialect to MSA translation. https://arxiv.org/abs/2407.04910
- Arabizi to Arabic script by transliteration mining plus a language model. https://arxiv.org/abs/1306.6755

### Embeddings

| Model | Dimensions | Licence | Where | Source |
| --- | --- | --- | --- | --- |
| `@cf/google/embeddinggemma-2` | 768, cut to 512, 256 or 128 | | Workers AI, 154 neurons per million tokens | https://developers.cloudflare.com/workers-ai/models/embeddinggemma-2/ |
| `@cf/baai/bge-m3` | 1,024 | MIT | Workers AI, 1,075 neurons per million tokens | https://developers.cloudflare.com/workers-ai/models/bge-m3/ , https://huggingface.co/BAAI/bge-m3 |
| `@cf/qwen/qwen3-embedding-0.6b` | 32 to 1,024 | Apache-2.0 | Workers AI, 1,075 neurons per million tokens | https://developers.cloudflare.com/workers-ai/models/qwen3-embedding-0.6b/ |
| multilingual-e5-large | 1,024 | MIT | Not on Workers AI | https://huggingface.co/intfloat/multilingual-e5-large |
| GATE-AraBert-v1 | 768 | Apache-2.0 | Not on Workers AI | https://huggingface.co/Omartificial-Intelligence-Space/GATE-AraBert-v1 |
| `@cf/baai/bge-reranker-base` (reranker) | n/a | | Workers AI, 283 neurons per million tokens; Arabic quality UNVERIFIED | https://developers.cloudflare.com/workers-ai/models/bge-reranker-base/ |

- `@cf/google/embeddinggemma-300m` is deprecated as of 2026-11-20 (its model page).
- None of the Workers AI model cards read names Arabic specifically. Arabic retrieval quality must be measured on
  Nour's own test set. ArabicMTEB (Swan paper) has 94 datasets including dialects; Swan-Large beats mE5-large on most
  Arabic tasks. https://arxiv.org/abs/2411.01192

### Ranking

- BM25 through FTS5's `bm25()` with column weights (https://www.sqlite.org/fts5.html).
- Reciprocal Rank Fusion: score = Σ 1/(k + rank), k = 60. Cormack, Clarke and Büttcher, SIGIR 2009.
  https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf

## 4. Cloudflare free limits

All from developers.cloudflare.com, checked 2026-12-08 and 2026-12-09. Limits are per account.

| Product | Free plan | Paid (Workers Paid, $5/month minimum) | Source |
| --- | --- | --- | --- |
| Workers | 100,000 requests a day (reset 00:00 UTC, then error 1027); 10 ms CPU per request and per Cron run; 128 MB memory; 50 subrequests per invocation (1,000 to Cloudflare services); 5 Cron Triggers per account; 100 Workers | 10M requests a month then $0.30 per million; 30M CPU-ms then $0.02 per million; up to 5 min CPU | https://developers.cloudflare.com/workers/platform/limits/ , https://developers.cloudflare.com/workers/platform/pricing/ |
| Static assets | Requests and storage free; 20,000 files per Worker version, 25 MiB per file | Same | https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ |
| D1 | 5M rows read and 100,000 rows written a day; 5 GB total; 10 databases of at most 500 MB; 50 queries per invocation | 25B rows read and 50M written a month included; storage $0.75/GB-month; 10 GB per database | https://developers.cloudflare.com/d1/platform/pricing/ , https://developers.cloudflare.com/d1/platform/limits/ |
| R2 | 10 GB-month; 1M Class A and 10M Class B operations a month; free egress; Standard storage only (re-read 2026-12-10) | $0.0185/GB-month for new subscriptions from 2027-01-01 (existing ones keep $0.015 until 2027-03-15); Class A $4.50, Class B $0.36 per million | https://developers.cloudflare.com/r2/pricing/ |
| Vectorize | 30M queried and 5M stored vector dimensions a month; 100 indexes; queried = (queries + stored vectors) × dimensions | 50M queried then $0.01 per million; 10M stored then $0.05 per 100M | https://developers.cloudflare.com/vectorize/platform/pricing/ (the Workers pricing page says Vectorize is Paid-only; the Vectorize page lists Free allowances and says the free tier stays: conflict noted) |
| Workers AI | 10,000 neurons a day | $0.011 per 1,000 neurons, Paid only | https://developers.cloudflare.com/workers-ai/platform/pricing/ |
| Queues | 10,000 operations a day, 24-hour retention | 1M operations a month then $0.40 per million | https://developers.cloudflare.com/workers/platform/pricing/ |
| KV | 100,000 reads and 1,000 writes a day, 1 GB | | same |
| Durable Objects (SQLite) | 100,000 requests a day, 5 GB | | same |
| AI Search | Billed from 2026-12-01; included each month: 5M ingestion tokens, 10 GB-month, 1,000 semantic and 1,000 full-text queries | $0.75 per 1,000 semantic queries, $0.10 per 1,000 full-text | https://developers.cloudflare.com/ai-search/platform/limits-pricing/ |

What the numbers allow (our arithmetic):

- **Vectors are the tightest store.** 5M stored dimensions hold about 19,500 vectors at 256 dimensions, 6,500 at 768,
  or 4,880 at 1,024. With 19,000 vectors at 256 dimensions, the 30M queried dimensions allow about 98,000 vector
  queries a month (about 3,200 a day). Vectors cover the news window and curated pages only, never Wikipedia.
- **D1 writes cap ingestion.** 100,000 rows written a day, and every FTS5 insert writes more than one row; a news
  index of a few thousand articles a day fits, bulk-loading 200,000 Wikipedia articles does not. Wikipedia goes into
  prebuilt static shards instead (`docs/ARCHITECTURE.md` section 4).
- **Embedding is cheap.** 10,000 neurons a day buys about 65M tokens a day with `embeddinggemma-2` (154 neurons per
  million), or about 9.3M with `bge-m3`.
- **English Wikipedia fits in R2, not in static assets.** About 200,000 English articles are at most 19,000 files and
  about 0.11 GB: about 1.1% of R2's storage (2.2% on an upload day), at most 1.9% of Class A for a monthly upload, and
  at most 39% of Class B at 3,000 Latin-script searches a day with no cache hit (`docs/ARCHITECTURE.md`, section 10).
  The R2 free tier as read on 2026-12-10 (https://developers.cloudflare.com/r2/pricing/, dated 2026-12-08): "Storage
  10 GB-month / month", "Class A Operations 1 million requests / month", "Class B Operations 10 million requests /
  month"; storage is the average of each day's peak, usage is rounded up, Standard storage only, deletes free. R2 was
  enabled on the account first set up for Nour on 2026-12-10 with a card on file (before that, error 10042); Nour
  deploys on that account (`docs/DEPLOYMENT.md`, "English Wikipedia in R2"), so the guards in
  `docs/DEPLOYMENT.md`, "R2 free-tier guards", keep Nour inside it. `wrangler deploy` (4.172.1, read in its source)
  looks up every bound R2 bucket before uploading and creates a missing one.
- **The Cache API stores nothing on workers.dev.** "Workers deployed to custom domains have access to functional
  `cache` operations" (https://developers.cloudflare.com/workers/runtime-apis/cache/, read 2026-12-10); the cache is
  per data center. Until Nour has a custom domain, only isolate memory saves R2 reads. Re-read 2026-12-12 for
  `docs/research/DATA_WIDENING.md`: the page no longer says so, UNVERIFIED either way until one `cache.put` and
  `cache.match` run on the live Worker. The result cache (`worker/src/pipeline.ts`) keeps to isolate memory.
- **Static assets ignore `Range`** (read 2026-12-12): a request with a `Range` header gets `200` with the whole file,
  not `206` (https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/; cloudflare-docs PR
  #34856, https://github.com/cloudflare/cloudflare-docs/pull/34856, merged 2026-11-03). Packed shards are therefore
  read a whole pack at a time, which is why packs are 32 KB (`eval/results/2026-12-13-engine-after.md`).
- **Requests would be shared with Wasl** on one account: Wasl's `FREE_TIER` in `packages/core/src/reliability.ts`
  counts the same 100,000 requests and the same D1 rows. Nour deploys on its own account (the owner, 2026-12-11), so
  they are not shared (`docs/ARCHITECTURE.md` section 1).

## 5. Models behind answers

Nour does not call a chat model itself. Answers come from Wasl, whose free sources today are:

| Source | Free limits | Later cost | Source |
| --- | --- | --- | --- |
| Groq free plan | Organization-wide; `openai/gpt-oss-120b`, `openai/gpt-oss-20b`, `qwen/qwen3.8-27b`: 30 RPM, 1,000 requests a day, 8,000 tokens a minute, 200,000 tokens a day | Developer plan; per-token prices in Wasl's `docs/BUSINESS_PLAN.md` (not re-checked here) | https://console.groq.com/docs/rate-limits |
| Workers AI | 10,000 neurons a day per account: Nour's own, for its embeddings from v0.3 (Wasl's voice uses kimo's) | $0.011 per 1,000 neurons | above |
| Kaggle and Colab notebooks (Wasl's beta stream) | Kaggle's terms allow only "internal, personal, non-commercial use"; Colab's FAQ disallows web services (Wasl `docs/BUSINESS_PLAN.md`, risks) | n/a | https://www.kaggle.com/terms , https://research.google.com/colaboratory/faq.html |

Notebooks are therefore not used to build Nour's public index either. Index building runs on the owner's computer or
CI.

| CI | Free limits | Later cost | Source |
| --- | --- | --- | --- |
| Blacksmith runners | 3,000 minutes a month | Ubuntu x64 $0.004/min | https://www.blacksmith.sh/pricing |

## 6. What Wasl does today

- `web_search` (`packages/core/src/tools/webSearch.ts`): Brave first when `BRAVE_API_KEY` is set, else
  `freeSearch`.
- `freeSearch` (`packages/core/src/tools/freeSearch.ts`): DuckDuckGo lite, then Bing's results page, then
  Wikipedia's search API, hedged (7 s per engine, the next starts after 2.5 s), Bing News RSS first for news queries;
  results must mention a query word (`relevant`). Every engine but Wikipedia is an HTML page read with patterns, so a
  markup change empties it.
- Results reach the model as `[n] title, url, date, snippet` and the answer cites `[n]`; sources are stored with the
  step (`Source` in `contracts.ts`).
- Check this answer (`router/checkAnswer.ts`, `POST /api/check`) searches each claim; it improves with a better
  engine.

## 7. The home's sources (checked 2026-12-10)

The full study, with captures of other homes and each source's answers, is `docs/research/HOME_PAGES.md`. What the
code relies on:

| Source | What Nour reads | Terms that bind the code | Source of the terms |
| --- | --- | --- | --- |
| MET Norway Locationforecast 2.0 (`api.met.no/weatherapi/locationforecast/2.0/compact`) | 36 hours of temperature, wind and the next hour's symbol for a listed city | NLOD 2.0 and CC BY 4.0: credit "Data from MET Norway" with a link; a User-Agent that names the app and a contact; under 20 requests a second; ask a place again only after the `Expires` sent; coordinates to at most 4 decimals; Yr's name and artwork are not to be used. The terms say a person accepts them: `[CONFIRM]` | https://api.met.no/doc/TermsOfService , https://api.met.no/doc/License |
| exchange-api (`@fawazahmed0/currency-api`) | One day's rates against the US dollar, seven currencies kept | CC0. jsDelivr's `@latest` can lag by up to 12 hours, so Nour asks for the dated file, then `<date>.currency-api.pages.dev`; on 2026-12-10 both answered 200 for `2026-12-10` and 404 for `2026-12-11`. Shown "for reference only" with its date | https://github.com/fawazahmed0/exchange-api |
| Wikipedia's featured feed (`<lang>.wikipedia.org/api/rest_v1/feed/featured/Y/M/D`) | The picture of the day (file, size, caption, author, licence, Commons page) and On this day (Arabic 4 events, English 21 on 2026-12-10) | Wikimedia REST: a User-Agent with a contact, at most 200 requests a minute. Text CC BY-SA 4.0. The picture keeps its own licence and author, shown with it; the picture of 2026-12-10 was CC BY-SA 4.0 and its author's page asks to be contacted before commercial use: `[CONFIRM]`. Commons gives no Arabic caption for most pictures, so the English one is shown, marked `lang="en"`. One Arabic event carried leaked template styles and is left out | https://www.mediawiki.org/wiki/API:Etiquette , https://api.wikimedia.org/wiki/Feed_API |
| Prayer times | Worked out on the Worker (`worker/src/home/prayer.ts`), no source called | For 2026-12-10 within a minute of aladhan.com for Cairo (Egyptian authority), Riyadh (Umm al-Qura) and London (MWL) | https://aladhan.com/prayer-times-api |
| The reader's city | `request.cf` country and coordinates, an estimate from the address | Used only to pick one of about 50 listed cities; never stored or sent. The reader can choose the city | https://developers.cloudflare.com/workers/runtime-apis/request/#incomingrequestcfproperties |

### Instant answers (checked 2026-12-11)

The search page's instant answers (`worker/src/instant.ts`) and the source each needs. Every outside read goes through
the home's `cached` and `getJson` (`worker/src/home/sources.ts`: NourBot's User-Agent with a contact, no cookie, no
redirect followed, a 6 s timeout, a byte cap, isolate memory then the Cache API, at most 1.2 s of waiting for a first
copy, then the page goes on without the answer).

| Answer | Source | Licence and terms that bind the code | Requests per search | Source of the terms |
| --- | --- | --- | --- | --- |
| Sums, units, today's date, the time in a city | None: Intl and the city tables in `worker/src/home/cities.ts` | n/a | 0 | n/a |
| Hijri and Gregorian conversion | None: Intl's `islamic-umalqura` calendar (ICU's Umm al-Qura table, 1300 to 1600 AH), as the home's date. A date outside it gets no answer, never the arithmetic calendar. The answer says a month that starts with the sighting of the moon may differ by a day | n/a | 0 | https://tc39.es/ecma402/#sec-intl.datetimeformat |
| Prayer times | None: `worker/src/home/prayer.ts` with the method the home names for the city, and the home's line that a mosque may differ by a few minutes | See "Prayer times" above | 0 | https://aladhan.com/prayer-times-api |
| Currency conversion | exchange-api's daily file, the home's copy (`rates`, one key a day for every currency in `RATE_CODES`) | CC0, as above. Shown with the file's date, "for reference only" and the source linked. Words that name several currencies alone ("pound", «ريال», «دينار», «درهم», «ليرة») are not read | 0 while the day's copy is fresh, else up to 4 (two days, two mirrors) | https://github.com/fawazahmed0/exchange-api |
| Weather (`INSTANT_WEATHER`, off) | MET Norway Locationforecast 2.0, the home's copy (`weather`) for one listed city | As the home's row above: NLOD 2.0 and CC BY 4.0, credit "Data from MET Norway" with a link (on the answer), a User-Agent with a contact, `Expires` respected, coordinates to 4 decimals. The terms say a person accepts them: off until the owner does, `[CONFIRM]` | 0 or 1 | https://api.met.no/doc/TermsOfService , https://api.met.no/doc/License |
| Definitions (`INSTANT_DEFINE`, off) | English Wiktionary's REST definition endpoint, `en.wiktionary.org/api/rest_v1/page/definition/<word>`, kept a day | Text under CC BY-SA 4.0 (the footer of en.wiktionary.org on 2026-12-11; the API's own description still says CC BY-SA 3.0 and GFDL). The REST API asks for a User-Agent with a contact and at most 200 requests a second, and its use agrees to Wikimedia's Terms of Use. The endpoint is marked stable and "only English Wiktionary is supported": ar.wiktionary.org answered `501`, and Arabic Wiktionary's unvocalized pages are mostly disambiguation, so an Arabic word («معنى كلمة مدرسة») is shown with English Wiktionary's English definitions, the answer saying so. Credit on the answer: "From Wiktionary", the entry linked, CC BY-SA 4.0 linked. Off until the owner decides, `[CONFIRM]` | 0 or 1 | https://en.wiktionary.org/api/rest_v1/ , https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use , https://creativecommons.org/licenses/by-sa/4.0/ |
| Football results | Not built | No free source covers the football Nour's readers ask about on terms that allow it. OpenLigaDB: ODbL 1.0, commercial use allowed with "Daten von OpenLigaDB" credit, but German competitions only and its API terms say it is meant for hobby and specialist apps, one call a minute per league during matches (fetched 2026-12-11). football-data.org: a key per application, its free tier is 12 European and world competitions, no Egyptian, Saudi, CAF or AFC football, and its terms are silent on commercial use. API-Football: a key, the free plan cannot read the current season, and its terms page refuses scripted reads (Wasl's `docs/SERVING_TERMS.md`, 2026-12-09). TheSportsDB: its free key is for testing, production keys are paid | n/a | https://www.openligadb.de/lizenz , https://www.openligadb.de/nutzungsbedingungen , https://www.football-data.org/coverage , https://www.thesportsdb.com/free_sports_api |

### Gold prices on the results page (checked 2026-12-10) `[CONFIRM]`

The owner asked for a live answer to «أسعار الذهب اليوم» only if a free source with terms that allow it exists.
Checked on 2026-12-10:

- **The source carries gold.** exchange-api's daily file against the US dollar has `xau` (ounces of gold for one
  dollar): `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2026-12-10/v1/currencies/usd.min.json` gave
  `"xau": 0.0002642944`, an ounce at 3,783.66 dollars, with `xag` and `xpt` beside it; the README lists "200+
  Currencies, Including Common Cryptocurrencies & Metals". It is published once a day, so the answer is a daily
  reference price, not a live quote.
- **The terms.** The repository and its data are CC0-1.0 (https://github.com/fawazahmed0/exchange-api, LICENSE). CC0
  covers gold as it covers currencies: no condition applies to showing it. UNVERIFIED: the project does not say where
  its rates come from, so the terms of its upstream sources are unknown; the home's rates module has the same gap.
- **The Worker may fetch it.** Both hosts are public (`global_fetch_strictly_public` allows them), they are fixed
  addresses with no part from the request, and the read goes through the home's `cached` helper and `getJson`
  (`worker/src/home/sources.ts`: no cookie, no redirect followed, 256 KB cap, 6 s timeout, isolate memory then the
  Cache API, at most 1.2 s of waiting for a first copy). The file is the one the home reads for rates, under its own
  key (`gold:<day>`), so a search costs no request while the copy is fresh (12 hours).
- **What the page says.** Gold per gram at 24, 21 and 18 karat in the reader's currency (the home's choice or the
  placed city's), worked out from the ounce price (31.1035 g; k karat is k/24 of 24 karat), the ounce in dollars, the
  file's day, the time Nour read it, and "World spot price of <day>, converted to <currency>. Not a shop's price:
  shops add a making charge and their margin." On 2026-12-10 the box gave 6,598 Egyptian pounds a gram of 24 karat
  against 6,868 in that day's youm7 story of shop prices.

Decision: shown, `[CONFIRM]` with the owner. Recommendation: keep it with the line it carries; if the upstream
sources must be known before launch, ask the project or remove the box (one call in `worker/src/app.ts`).


## 8. Wasl's API, what people say about search, and Wikimedia Commons (checked 2026-12-11)

Three checks of 2026-12-11, each in its own part: the service Ask Wasl calls (8.1), what users of other engines say
(8.2) and the rules for pictures from Wikimedia Commons (8.3).

### 8.1 Wasl's API for Ask Wasl `[CONFIRM]`

Ask Wasl (`worker/src/ask.ts`) calls Wasl, Saqr Tech's own assistant, not an outside model. Read in `SaqrCorp/Wasl`
at commit 47ce6ee7 on 2026-12-11:

| What | Wasl says | Where |
| --- | --- | --- |
| The API | `POST /api/v1/chat/completions`, OpenAI's shape, a `wasl_` key as `Authorization: Bearer`; `model` is `auto` or a listed model; `stream` optional; system and developer messages become the answer's instructions (first 1,500 characters) | `server/src/routes/openai.ts`, `packages/core/src/billing.ts` (`CompletionRequestSchema`, `API_KEY_PREFIX`) |
| What an API answer can use | The model alone: web search, page reads, the code sandbox, live data and memory are off, so the results must be in the message | `server/src/routes/openai.ts` header; terms, "The Wasl API" |
| Stateless (read again 2026-12-11 for follow-ups) | `toChatRequest` sets `webSearch: false`; the run gets `webSearch: false` and no `pages`, `sandbox`, `live`, memory or planner, so no tool reaches the network and `fetch_url` is not offered even when the message holds links (`preflight.ts`: `fetchUrl: Boolean(deps.pages)`); no chat is created; what is kept is the key's request count per day (`api_usage`) and the tokens and cost (`model_costs`, `provider_usage`), no text | `server/src/routes/openai.ts` (`toChatRequest`, the `runGuarded` call), `server/src/runDeps.ts` (`hostRunDeps`, `guardDeps`), `packages/core/src/router/preflight.ts` |
| Conversation and output cap | User and assistant messages become the conversation (the last must be the user's); `max_tokens` is not in `CompletionRequestSchema`, so it is dropped: an answer's length is the model's and the prompt's. Nour sends one user message with the last two turns quoted and cuts what it shows | `packages/core/src/billing.ts` (`CompletionRequestSchema`), `server/src/routes/openai.ts` header |
| Who gets keys | The Enterprise plan (10,000 API requests a day by default) or an owner's account | `packages/core/src/billing.ts` (`PLAN_DEFAULTS`), `server/src/routes/apiKeys.ts` (`apiAllowance`) |
| Limits | 120 requests a minute per key (`API_KEY_LIMIT`), the plan's requests a UTC day, the plan's 30-day cost ceiling; past them 429 with `Retry-After` | `server/src/auth/rateLimit.ts`, `server/src/routes/openai.ts` |
| Terms | Drafts pending legal review (updated 2026-12-09): "Do not put a key in an app or web page that other people can read"; "Do not sell access to Wasl through a key"; answers come "from the model alone" | `apps/web/src/features/legal/content/terms.en.md`, `acceptable-use.en.md` |

Nour keeps the key as a Worker secret, never in a page, and sells nothing; but every reader's question is answered
through one key, which Wasl's terms written for a business's own software do not plainly cover. `[CONFIRM]` with the
owner: Nour's use of one key for its readers, which account holds it, and whether Ask Wasl's answers count against
that account's plan. Recommended: an owner's account with a key named for Nour, `ASK_WASL_DAILY` at 200 (well under
the 10,000 a day and Groq's 1,000 a day per model that Wasl's free models share, section 5), and a line in Wasl's
terms naming Saqr Tech's own products before it is turned on.

#### The model behind the ready answers (checked 2026-12-11)

The ready answers' cron (`worker/src/ready.ts`) makes the same call, so its cap is set against the model that answers
it. Read in `SaqrCorp/Wasl` at commit 47ce6ee7 and on Groq's site on 2026-12-11:

| What | Says | Where |
| --- | --- | --- |
| Auto in production | GPT-OSS 120B on Groq (`backup-gpt-oss-120b`, made Auto by the override), GPT-OSS 20B on Groq as the small model; Qwen3.8 27B, Gemini, OpenRouter and Workers AI as backups | Wasl's `docs/DEPLOYMENT.md`, "Groq first, the notebooks as backups"; `server/wasl.config.example.json` |
| Its free limits | `openai/gpt-oss-120b`: 30 requests and 8,000 tokens a minute, 1,000 requests and 200,000 tokens a day, per organisation; cached tokens do not count | https://console.groq.com/docs/rate-limits (Free plan table) |
| Wasl's own holds | A backup stops at 97% of its day; one account keeps to a quarter of a backup's day (`accounts.limits.backupShare` 0.25) | Wasl's `server/src/runDeps.ts` (`fallbackAccess`), `packages/core/src/limits.ts` |
| What a call costs | About 3,500 input tokens of Wasl's own prompt for a question answered at once | Wasl's `docs/HARNESS.md`, "Measured again (2026-12-09)" |

`READY_LIMITS.dailyTokens` is 60,000, 30% of the model's day. `[CONFIRM]` whether Wasl counts Nour's key against
`backupShare`: if it does, Nour's Wasl account has 50,000 tokens a day of that model for the cron and live questions
together, and the cron's cap should drop to 40,000 (20%) or Nour's Wasl account be exempted in Wasl.

### 8.2 What people like and hate in search

What users of other engines praise and complain about, so Nour does not repeat their mistakes. Read on 2026-12-11
from Reddit, Hacker News, Microsoft Q&A, community.brave.com and kagifeedback.org; 2025 and 2026 first, older items
marked. The full notes, about 200 quotes with communities, dates, scores and links, and the method:
`docs/research/feedback/engines-a.md` (Google, Bing, Yandex, Perplexity, Startpage, Ecosia) and `engines-b.md`
(DuckDuckGo, Brave Search, Kagi, and non-English and Arabic search).

**How it was read.** Reddit answered 403 to the sandbox (www.reddit.com and old.reddit.com, 2026-12-11), so Reddit
threads were read through the Arctic Shift archive (`arctic-shift.photon-reddit.com`), which mirrors them; its keyword
search timed out ("Timeout. Maybe slow down a bit") for the large and non-English subreddits (r/egypt, r/saudiarabia,
r/arabs, r/de, r/france, r/Turkey, r/degoogle), so those threads were found with web search and read by id. Google's
community threads are drawn by script and could not be read. Every request said who it was
(`NourSearchResearch/0.1`); no block was worked around. Counts are items collected, not how common a problem is, and
complaints are easier to find than quiet satisfaction. Users were from the US, Europe, Latin America, Asia, Oceania,
Russia and the Arab world; most do not say where they are.

#### Per engine

| Engine | Praised for | Complained about | Links |
| --- | --- | --- | --- |
| Google | Depth of results; local results and Maps, which even paying Kagi users go back to | Ads and scam ads above results ("You don't get the actual results at all above the fold anymore"); AI-written pages in the top five; AI Overviews wrong (event times, sports scores) and no off switch (455 points); quotes and operators ignored; "reddit" added to every query; auto-translated Reddit and Wikipedia pages in French, Portuguese, German and Norwegian results | [scam ad, 6,876 pts](https://www.reddit.com/r/assholedesign/comments/1ni2sxi/) · [no off switch](https://www.reddit.com/r/google/comments/1kwyjfg/) · [quotes ignored](https://www.reddit.com/r/mildlyinfuriating/comments/1ry2gtk/) · [English ignored, 82 pts](https://news.ycombinator.com/item?id=46413348) · [auto-translated, 155 pts](https://www.reddit.com/r/france/comments/1o4kqul/_/nj2ygnk/) |
| Bing | Fewer ads on top; Copilot close to the results below it | Interface and results switching to Arabic, German, Chinese or Japanese against the user's settings (five Microsoft Q&A threads, Singapore, Germany); MSN feed and Edge pop-ups; Rewards chores; falls for SEO pages | [turned Arabic](https://learn.microsoft.com/en-us/answers/questions/5615795/why-all-of-a-sudden-my-bing-turns-into-arabic-i-wa) · [Chinese results in Singapore](https://learn.microsoft.com/en-us/answers/questions/5650197/how-to-fix-microsoft-bing-giving-me-chinese-articl) · [Edge pushes Bing](https://www.reddit.com/r/browsers/comments/1p0ztx4/) |
| DuckDuckGo | Region toggle; AI optional (`noai.duckduckgo.com`) | Weak local and non-English results (Malaysia, Norway, Australia, France, Brazil); region setting ignored; AI-written blogs on top; Search Assist wrong "more than one time in five" | [Norway](https://www.reddit.com/r/duckduckgo/comments/1vr3z18/) · [local fails](https://news.ycombinator.com/item?id=47187422) · [AI wrong](https://news.ycombinator.com/item?id=44731050) |
| Brave Search | Own index; "10 blue links and no forced AI"; forum threads | Ukrainian queries answered with Russian sites; Portugal given Brazil; whole page switching to German; thin index in minority languages; AI snippet shown with AI off; captchas "every search"; excluding a site needs Goggles and a GitHub account; Arabic results laid out left to right and no Arabic interface | [Ukrainian to Russian](https://community.brave.app/t/657800) · [Arabic left to right](https://community.brave.app/t/603367) · [AI with AI off](https://community.brave.app/t/636434) |
| Kagi | Blocking and ranking domains ("I never get any Pinterest links"); lenses; no ads; stays out of the way; good in Japanese, Spanish and Persian | $10 a month too much, wants regional pricing or a $3 search-only plan; American sources for local queries; weak in German and French; no right-to-left view; Persian answered in Arabic; payments to Yandex; privacy on trust | [block domains](https://news.ycombinator.com/item?id=42946167) · [price](https://news.ycombinator.com/item?id=43045222) · [no RTL](https://kagifeedback.org/d/6894) · [American sources, 38 pts](https://www.reddit.com/r/SearchKagi/comments/1ue8n08/) |
| Startpage | Google's results without tracking; news from the outlet itself | Bot checks of 20 to 60 s and lockouts of 10-year users (2026); "15 ads on top"; ads that look like results; operators trigger a block | [30 s a search](https://www.reddit.com/r/StartpageSearch/comments/1wz7798/) · [ads look like links](https://www.reddit.com/r/browsers/comments/1r94uyr/_/o6a11hp/) · [operators blocked](https://www.reddit.com/r/StartpageSearch/comments/1ybupq9/) |
| Ecosia | Few ads; no AI by default; open about its money | AI-written sites; quotes and `site:` treated as suspicious; "Search without AI" turning itself back on; AI summary in the wrong language; data shared with Google | [AI off unticks itself](https://www.reddit.com/r/Ecosia/comments/1x64bzr/) · [operators flagged](https://www.reddit.com/r/Ecosia/comments/1y1z1ri/) · [AI slop sites, 86 pts](https://www.reddit.com/r/Ecosia/comments/1xhph2b/) |
| Perplexity | Inline citations; speed to an answer | Cited pages that do not say the claim, links that do not exist; plans cut without notice; answers taking minutes | [number not on the page](https://www.reddit.com/r/perplexity_ai/comments/1j2fw6t/) · [URLs that do not exist](https://news.ycombinator.com/item?id=45670903) · [limits cut, 198 pts](https://www.reddit.com/r/perplexity_ai/comments/1qzunq8/) |
| Yandex | Image search; results some find more relevant | Russian pages and Russian results for English users; politics and missing borders; captcha waits; image search worse since 2024 | [Russian pages](https://www.reddit.com/r/degoogle/comments/1jhhz51/) · [borders](https://news.ycombinator.com/item?id=42923327) · [dark patterns](https://www.reddit.com/r/AskARussian/comments/1l2tfyw/_/mvwhna8/) |

#### Arabic and other languages

- **Right to left is still missing in small engines.** Brave Search lays Arabic results out left to right and has no
  Arabic interface ([2025](https://community.brave.app/t/603367), [2026](https://community.brave.app/t/660945));
  Kagi has no right-to-left view or search box ([9 votes](https://kagifeedback.org/d/6894)) and once answered a
  Persian query in Arabic ([2025](https://kagifeedback.org/d/8029)).
- **The wrong language wins over the user's setting**, in every region: 16 items in part B and 8 in part A, from
  Norway, Portugal, Ukraine, Switzerland, Germany, France, Canada, Japan, Singapore and a Portuguese-speaking country.
  The address or a guessed language overrides what the user chose.
- **Machine-translated pages rank high** (auto-translated Reddit, Wikipedia translated from English): French, German,
  Portuguese and Norwegian users, 7 items; an Arabic thread says the same of Arabic Wikipedia (2020, older).
- **Few good Arabic sources** ([r/arabs, 223 points, 2020, older](https://www.reddit.com/r/arabs/comments/h7ihiv/)),
  and Google answering the same question differently in English and Arabic
  ([2024, older](https://www.reddit.com/r/google/comments/1g7m307/)).
- **Not found:** a 2025 or 2026 user complaint about Arabic spelling variants (hamza, ta marbuta, alef) or about
  Franco-Arabic queries. The Arabic subreddits were the ones the archive could not search, so this is a gap in the
  reading, not evidence the problem is absent.

#### Recurring complaints, all engines

| # | Complaint | Items | Engines |
| --- | --- | --- | --- |
| 1 | Results or answers in the wrong language or country, against the user's setting | 24 | Bing, Google, DuckDuckGo, Brave, Kagi, Yandex, Ecosia |
| 2 | Results that miss what was asked; people add "reddit" or switch engine | 17 | all |
| 3 | Weak local results, worst outside the US and in non-English countries | 10 | DuckDuckGo, Brave, Kagi, Google Maps |
| 4 | Ads that crowd out results or look like them, scam ads | 9 | Google, Startpage, Ecosia |
| 5 | SEO, AI-written and machine-translated pages on top | 12 | Google, Bing, DuckDuckGo, Kagi, Brave, Ecosia |
| 6 | AI answers wrong, citing pages that do not say it | 10 | Perplexity, Google, DuckDuckGo, Bing |
| 7 | AI forced on, or back on after being turned off | 5 | Google, Ecosia, Brave, DuckDuckGo |
| 8 | Quotes and operators ignored, or treated as a bot | 5 | Google, Startpage, Ecosia |
| 9 | Captchas, bot checks and slow pages for real people | 8 | Startpage, Brave, Yandex, Perplexity |
| 10 | Pushy design: feeds, pop-ups, rewards, tricks to stay the default | 5 | Bing, Yandex |
| 11 | Price, plans cut, paying for what they do not use | 7 | Kagi, Perplexity |
| 12 | Trust: who gets the money and the history, political bias | 9 | Kagi, Yandex, Ecosia, Perplexity |

What users praise again and again: plain results above the fold, few ads clearly labelled, blocking and ranking
domains themselves, settings that stay set, AI that is optional, citations a reader can check, and good local
results.

#### Mistakes Nour will not make

Each line is a rule, the complaint it answers (number from the table above) and where the rule lives.

| Rule | Answers | Where it lives |
| --- | --- | --- |
| At most one ad on a page, labelled «إعلان» / "Ad" in words, never above the first organic result, never styled as a result's title link, and only from a checked campaign | 4 | `docs/DESIGN.md` "Results page", PR #24 (off until a real campaign) |
| AI answers only when the reader asks (Ask Wasl), always with the results they read listed and linked, and a line that Wasl wrote it and can be wrong; a setting removes even the button | 6, 7 | `docs/DESIGN.md` "Ask Wasl", PR #28; the hide switch is approved and comes after the design PRs |
| A setting once set stays set: stored on the device (cookie), never overridden by the address or a guess, and shown on the page so the reader sees why | 1, 7 | `worker/src/home/prefs.ts` pattern; Regional settings PR |
| Results in the reader's language first; the page language follows the browser or the query; another language only when it has the better answer, and the line says so | 1 | AGENTS.md section 5; the cross-language PR |
| International by default; regional features (Hijri dates, prayer times, Arabic-Indic digits, regional trending) off until the reader turns them on, and a query that asks for one still gets it | 1, 10 | `.agents/memory/` (owner's decision of 2026-12-11), Regional settings PR |
| Quotes and operators are honoured, and a verbatim switch turns off folding and stemming; an operator never triggers a block | 8 | approved, after the design PRs |
| The reader can block a site and raise or lower one, without an account, stored on the device | 2, 5 | approved, after the design PRs |
| Pages that are machine translations of another language's page are not ranked above the original (Reddit's `?tl=` addresses folded to the original) | 5 | to do: ingest and ranking |
| No infinite scroll: numbered pages, so a result has a place and the page ends | 2 | `docs/DESIGN.md` "Results page" |
| No captcha for searching; abuse is held by a per-address rate limit that a person does not reach (60 a minute) | 9 | `worker/src/app.ts` |
| No feeds, pop-ups, streaks, rewards or prompts to make Nour the default | 10 | `docs/DESIGN.md` "Not allowed" |
| No account needed, no search history kept, nothing about the reader sent to Wasl | 12 | AGENTS.md section 5, PR #28 |
| Right to left done properly: Arabic results, search box, panel and answers right to left, each result in its own language's direction | Arabic items | PR #27 |
| Free, so no plan to cut; if a paid plan ever comes, nothing free is taken away without notice | 11 | `[CONFIRM]` with the owner |

### 8.3 Pictures from Wikimedia Commons

The Images tab and the strip on All (`worker/src/commons.ts`, `gallery.ts`, `images.ts`; `docs/DESIGN.md`,
"Images"). Each page below was read on 2026-12-11; the date in brackets is the page's own last edit.

| Source | What binds the code | How the code follows it | Page |
| --- | --- | --- | --- |
| Action API etiquette (edited 2026-05-13) | A descriptive User-Agent with contact details ("or you may be IP-blocked without notice"); requests in series, not in parallel; a generator instead of a request per result; gzip; cache what can be cached | NourBot's `AGENT` with an email; one `generator=search` request per query and page language with `prop=imageinfo`, so a page is one request; kept a day in isolate memory and the Cache API; the search is never repeated while a copy is fresh, and a failure is not retried for 2 minutes | https://www.mediawiki.org/wiki/API:Etiquette |
| User-Agent policy (edited 2026-03-27) | `<client>/<version> (<contact>)`, include "bot", never a browser's agent; requests without a descriptive one may fail with 403 | `NourBot/0.1 (Saqr Tech search; +mailto:saqrcorp@gmail.com)` on the API and on every picture fetch | https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_User-Agent_Policy |
| API usage guidelines (version 1.0, 2024-08-26) | Follow the User-Agent policy and any throttling; follow the content licences when republishing cached data; no concurrent connections that degrade service, no high rates, no spreading requests over several agents | One agent; the licence and author shown with every picture; the media gate below | https://foundation.wikimedia.org/wiki/Policy:Wikimedia_Foundation_API_Usage_Guidelines |
| API rate limits (new in 2026, "subject to experimentation and change") | Unauthenticated bot requests with a compliant User-Agent: 200 a minute; respect `Retry-After` on a 429; at most 3 concurrent requests | At 3,000 searches a day with a cache hit rate of zero, about 2 Commons searches a minute on average; the Images tab and the strip share one cached answer | https://www.mediawiki.org/wiki/Wikimedia_APIs/Rate_limits |
| Robot policy (wikitech) | Action API unauthenticated: concurrency 1, under 5 requests a second. Media (upload.wikimedia.org): at most 2 at once, 25 Mbps, only originals or standard thumbnail sizes, thumbnails preferred | Thumbnails only, at 330, 500 and 960 pixels; at most 2 picture fetches at once per isolate, none while a 429's `Retry-After` runs (`MEDIA_LIMITS` in `images.ts`) | https://wikitech.wikimedia.org/wiki/Robot_policy |
| Common thumbnail sizes | Standard widths 20, 40, 60, 120, 250, 330, 500, 960, 1280, 1920, 3840; a direct request at another width is rejected | Measured: 320 px answered 400, 330 px 200; a width over the original's is served (a 350 px file at 500 px answered 200) | https://www.mediawiki.org/wiki/Common_thumbnail_sizes |
| Reusing content outside Wikimedia (Commons) | Each file has its own licence and requirements: credit the creator, name and link the licence; the Foundation gives no warranty on licensing data; other restrictions (personality rights, trademarks) may apply | Only files whose own fields name CC0, public domain, CC BY, CC BY-SA or GFDL; author and licence in the viewer, the licence linked to its text, and each picture linked to its file page (CC BY 4.0 and BY-SA 4.0 §3(a)(2) allow the credit by a link to a page that carries it) | https://commons.wikimedia.org/wiki/Commons:Reusing_content_outside_Wikimedia |

What was measured on 2026-12-11 from the sandbox:

- **The search.** `generator=search&gsrnamespace=6&gsrlimit=30` with `prop=imageinfo`,
  `iiprop=url|size|mime|extmetadata`, `iiurlwidth=330` and `iiextmetadatafilter` answered 62 to 80 KB in 0.5 to
  3.0 s. Thumbnail addresses in the answer now point at `thumb.wikimedia.org` with tracking parameters; Nour builds the
  address on `upload.wikimedia.org` from the file's own path instead, which serves the same thumbnail.
- **Arabic queries.** «الأهرامات» found football kits, line-ups and club logos (Pyramids FC and others) for 15 of the
  first 16 files, the other a sunset at the pyramids; "Giza pyramid complex", the English title of the Arabic article
  the query names, found pictures, maps and panoramas of the pyramids for 29 of 30 (the other a video). So Commons is
  searched for that English title when an Arabic query names an article that has one (`commonsQuery`).
- **Licences.** Every file of the 30 for "pyramids" and of the 30 for «نجيب محفوظ» named a free licence (one of the
  latter, a WAV recording, is left out by type). "Giza pyramid complex" had one file under "Attribution", which the
  rule leaves out, as it leaves out a non-commercial or no-derivatives licence.
- **Concurrency.** 30 thumbnails asked for at once (as a browser loading a grid would make the Worker do) got 13
  answers and 17 `429` with `retry-after: 11`. With two at a time per isolate, 27 of 31 loaded on a cold cache and 4
  waited out a 429 (the page drops a picture that fails). Workers cannot share a queue between requests (workerd
  cancels a promise one request resolves for another), so each request waits for a free slot on its own timer.
  Cloudflare may run several isolates, so the limit holds per isolate only: `[CONFIRM]` below.

`[CONFIRM]` Serving Commons pictures at scale. The robot policy's media limit (2 at once) is global to an operator,
and Nour's isolates cannot coordinate; a busy day would exceed it from several isolates at once. Recommended: before
launch, write to bot-traffic@wikimedia.org with Nour's User-Agent and expected volume (the policy names this address
for operators unsure how to get the access they need), and keep the custom domain so the Cache API serves repeat
pictures without asking Wikimedia; Wikimedia Enterprise is the paid route if the volume calls for it.

`[CONFIRM]` Story pictures on the Images tab. A story's picture is the outlet's, shown on All as a 72 px thumbnail
beside its headline; on the tab it is drawn larger, credited to the outlet with "Rights held by the outlet" and linked
to the story. The outlets' reuse terms are not reviewed (`sources/feeds.json`, `licenceNote`). Recommended: keep them
while the tab links each to its story, and review the terms with the outlets' before launch; removing them is one
loop in `gather`.

## 9. Search features users love and hate (checked 2026-12-11)

Which features users praise and which they hate, across Google, Bing, DuckDuckGo, Brave Search, Kagi, Startpage,
Ecosia and Perplexity: 273 quotes from 2025 and 2026 (182 from Hacker News, 75 from Reddit through the archive, 13 from
kagifeedback.org, 3 from the Brave community), each checked against the fetched text. Full notes, per feature, with
links: `docs/research/feedback/features.md`. Most of the evidence is in English and two thirds is from Hacker News;
no Arabic thread on these features was found. Ranked by items, then distinct threads, then the threads' points.

| # | Loved | Items | Hated | Items |
| --- | --- | --- | --- | --- |
| 1 | AI only on request, or an off switch | 14 | AI answers forced, wrong, or impossible to turn off | 22 |
| 2 | Blocking a site for good | 12 | Quotes and operators ignored, loose results instead of "no results" | 20 |
| 3 | Bangs (`!w`) and shortcuts | 10 | Language and region guessed from the address, not the user's setting | 13 |
| 4 | Lenses and scoped searches | 8 | Ads above or disguised as results | 12 |
| 5 | Raising, lowering and pinning sites | 8 | SEO and AI-written pages | 9 |
| 6 | Privacy, no account | 6 | Limits on blocking (DuckDuckGo 5 sites, Brave 240, no whole-TLD block in Kagi) | 8 |
| 7 | Instant answers (calculator, weather, dictionary) | 5 | Image search full of Pinterest and AI images | 7 |
| 8 | Forum results | 5 | Machine-translated results | 7 |
| 9 | Quotes and operators that work | 4 | Safe search that leaks or cannot be locked | 5 |
| 10 | Verbatim mode | 4 | "People also ask" | 5 |

Links that carry the point: "Sometimes "there is nothing that matches" is the truth"
([r/google, 122 points](https://www.reddit.com/r/google/comments/1u5h231/)); an AI-free DuckDuckGo entry point
([HN, 1,075 points](https://news.ycombinator.com/item?id=48296649)); Kagi's answer only on "?"
([HN](https://news.ycombinator.com/item?id=42653087)); DuckDuckGo's five-site block cap
([r/duckduckgo](https://www.reddit.com/r/duckduckgo/comments/1wmdwcf/)); "Don't guess my language"
([HN, 670 points](https://news.ycombinator.com/item?id=44028153)); schools told they lose Google if they block its AI
([r/duckduckgo, 242 points](https://www.reddit.com/r/duckduckgo/comments/1xn5goq/)). How the engines do it:
[Kagi personalised results](https://help.kagi.com/kagi/features/website-info-personalized-results.html),
[Kagi verbatim](https://help.kagi.com/kagi/features/verbatim.html),
[DuckDuckGo blocking sites](https://duckduckgo.com/duckduckgo-help-pages/results/how-to-block-sites-from-appearing-in-search-results),
[Brave Rerank](https://brave.com/blog/search-rerank/).

**Nour does hated item 2 today.** `analyzeQuery` (`packages/text/src/query.ts`) splits on anything that is not a
letter or digit, so `"`, `-` and `:` vanish; it drops stop words, keeps 8 words and matches stems. A typed operator
has no effect.

**Approved by the owner on 2026-12-11, one PR each, after the Images, Smarter results and design PRs:**

| Feature | Design (full version in `features.md`, "Proposals for Nour") | Cost |
| --- | --- | --- |
| Hide, raise and lower a site, no account | Cookie `nour_sites` on `Path=/search`, about 200 to 300 hosts under 3,500 bytes; a whole suffix such as `.ru` allowed; a "Site options" `<details>` under each result works without script; "2 results from sites you hid. Show them"; a text-area page to paste or copy the lists; set only from Nour's own pages | Under 0.1 ms a search; fewer results shown rather than more read |
| Quotes and operators always honoured, and a verbatim switch | `"phrase"`, `-word`, `site:`, `-site:`, `OR`, `before:`, `after:` parsed in `packages/text` (so Wasl's API reads them the same); verbatim keeps stop words, requires every word, matches as typed, offers spelling as a link only; the Arabic fold stays on; "No results with “…”" instead of loosening | Phrases and dates in D1; a scan of about 30 parsed candidates for shards, under 1 ms |
| Hide AI answers entirely | A setting that removes the Ask Wasl button everywhere, plus `ai=0` kept in Nour's links so a search-engine address stays AI-free when cookies are cleared; no model ever writes a snippet | None |

Cheap and wanted, proposed next: a saved results language that beats the address; machine-translated copies (e.g.
Reddit's `?tl=`) dropped at index time; numbered pages ("Results 11 to 20"); `year` and `before:` and `after:` date
filters; result links always the target itself; `safe.` and `school.` host names that a network can lock. Keep
instant answers computed, never generated; do not add "People also ask".

## 10. How Google handles languages and regions (captured 2026-12-11)

58 result pages (40 desktop, 12 phone, 6 full), 5 Tools menus, 5 home pages and 6 settings pages of google.com with
`hl` and `gl` set to en-US, ar-EG, en-EG, ar-SA and fr-FR and `pws=0`, not signed in, from a data centre that Google
placed in Colorado. No consent page or captcha appeared. The captures, the per-capture notes and a table of every
behaviour by setting: `docs/design/compare/google-i18n/` (README and `notes.json`). The settings pickers did not
open for the script, so their lists of choices were not captured.

What Google does:

- **Three inputs, kept apart.** The interface language (`hl`) sets the words, the direction, the person panel and the
  digits; the country and location set the news edition and local answers; the query's own language sets ordinary
  results ("any language" by default, Tools offers the page language).
- **No Hijri date by default**, even with `gl=SA`: "today's date" is Gregorian; Hijri is a suggested chip or a related
  search.
- **Prayer times only when asked** and only when Google knows the place, naming the calculation method with a Change
  link.
- **Mixed digits on Arabic pages:** Arabic-Indic in relative times and the date box, Western in the facts table,
  page numbers and AI Overviews.
- **An unknown place falls back to the capital or asks for a city.** No ads appeared on any of the 52 result pages.

Mapping to Nour (full table with reasons in the README):

| Google | Nour | Setting |
| --- | --- | --- |
| Page language from `hl`, then the browser | Do differently: a browser that names neither Arabic nor English gets English; on a first visit the query's script decides | Settings, Language (`nour_hl`) |
| News in the reader's language and country; ordinary results follow the query, any language | Copy | Results filter `lang` |
| A quiet note when results are in another language | Copy as one line | New |
| Unknown place: capital, or ask | Copy for a known country; no city when the country is unknown (not Cairo) | Home settings, City |
| Mixed digit systems | Do differently: one system a page, Western by default | Regional, Arabic-Indic digits |
| Today's date Gregorian, Hijri as a link | Copy; the date in the reader's city | Regional, Hijri dates; the link is new |
| Prayer times only when asked | Do differently: home module off by default, answer whenever the query asks | Regional, Prayer times; answer in PR #29 |
| Weather units by country | Do differently: °F in the US, °C elsewhere, with a choice | New: Units |
| AI Overviews on simple questions | Do differently: only when asked, cited, and a switch hides it | Ask Wasl (PR #28), the approved switch |
| Trending searches and home shortcuts | Do differently: no search log; international sets by default; since round 3 (2026-12-11) both hidden by default, shortcuts one press away | Regional (PR #32), PR #49 |
| Separate language and region pages | Do differently: one Settings page with a Regional section | Settings |
| "Translate this page", country doodles, map pack for "near me" | Skip (third-party translator; no places index) | None |

## 11. More Wikipedia languages: sizes and free limits (checked 2026-12-11)

The owner asked for a plan with free-tier costs for French, Spanish, German, Turkish and Indonesian, not a build. The
arithmetic and sources: `docs/research/LANGUAGES.md` and `docs/research/languages-calc.py`. Nothing was built.

| Language | Articles | Measured or projected bytes | Fits the free limits |
| --- | --- | --- | --- |
| English | 7,276,042 | 2.7 to 4.2 GB in R2 for all of it | At 200,000 articles yes; whole: 44% to 60% of a month's R2 writes, and the upload day passes the 50% guard |
| German, French, Spanish | 3,171,150 · 2,793,667 · 2,155,444 | projected from 583 to 955 B an article | At 200,000 each yes |
| Indonesian, Turkish | 807,328 · 713,131 | under 7% of every R2 limit each | Whole, once the builder makes builds over 19,000 files; Turkish needs its own lower-casing |
| All six whole | | | No: 106% to 141% of R2 writes |

Order: English 200,000 (PR #21), then French, then Spanish and German at 200,000 each; grow only after reads per
search and the cache hit rate are measured on the deployed Worker. What binds is reads, not storage: 43 R2 reads a
search with no cache is 129% of the free reads at 10,000 searches a day, so a cache hit rate of 46% or more is needed
to stay under 70%. Paying would cost about $1 a month at 10,000 searches a day and about $26 to $55 at 100,000. Check
first: PR #21's upload (Cloudflare allows 1,200 R2 REST requests per five minutes; a 200,000 build needs 64 minutes
and the job times out at 30), the 50 subrequests a search, and the Arabic Worker's static assets, already 18,449 of
20,000 files (92.2%, past the 90% stop line).

## 12. AI answers in search (checked 2026-12-13)

How six products show AI answers and chat, what users say about them, and the rules Nour's Ask Wasl and chat were
redesigned by (the owner, 2026-12-13: "Wasl chat looks horrible look at brave's and make our own style please and
make it actually more useful see users feedbacks and research the web"). The design: `docs/DESIGN.md`, "Ask Wasl",
"How an answer reads", "Sources" and "Chat".

**How sources were read.** "Opened" means the page was loaded and the quoted text read on it. "Search result only"
means only a search engine's snippet was seen. Every Reddit page answered 403, so each Reddit item is search result
only and has no date. Brave's help center (support.brave.app) also answered 403. Perplexity's help center was read
with a fetch tool. App Store reviews were read through Apple's public customer-reviews feed for each app. No live
product page was opened and no screenshot taken for this section (search.brave.com answered 429 and Kagi asks to
sign in), so how answers look comes from vendor documents and announcement posts, the owner's attachments and the
captures already in `docs/design/chat/2026-12-13/`. IDs (B1, U3) let the rules point back to the findings.

### 12.1 Products

**Brave Search: AI Answers, Ask Brave, Leo**

- **B1.** AI Answers gives "a concise summary answer along with references to sources to back up the key claims". Ask
  Brave gives "longer, more detailed answers", follow-ups in chat, and a Deep Research mode "for cases where
  thoroughness is more important than latency". https://search.brave.com/help/ai (opened)
- **B2.** The summaries "appear at the top of the search results page whenever a question-like query is detected", or
  from the AI icon beside the magnifying glass; under the summary a chat bar opens chat mode, and each follow-up shows
  its sources. 2024-11-21. https://brave.com/blog/brave-search-chat-mode/ (opened)
- **B3.** Ask Brave launched 2025-09-29: end the query with "??", press Ask in the field, or open the Ask tab. It "will
  determine which level of resolution best suits your needs"; Deep Research shows "Transparent research steps"; chats
  expire after 24 hours of inactivity. Brave says AI "can also be wasteful and distracting". https://brave.com/blog/ask-brave/ (opened)
- **B4.** "All AI features in Brave Search are optional and can be turned off via the settings menu"
  (https://brave.com/blog/ask-brave/, opened); the switch is "Answer with AI" in search.brave.com/settings
  (https://community.brave.app/t/how-to-remove-ai-in-brave-search/651991, opened). One reviewer says the setting is a
  single cookie and that AI answers appeared on 62% of their searches
  (https://www.patharoundtheworld.com/brave-search-review/, search result only).
- **L1.** Leo is the browser's assistant, from the address bar, the toolbar or the sidebar: "Always double-check Leo's
  responses (for example, try the same query on Brave Search)". https://brave.com/leo/ (opened)
- **L2.** Leo can use Brave Search results; answers that use them link to Brave Search, with a later release to link
  "to the sources used to inform the answer" (desktop 1.67). https://brave.com/blog/leo-real-time-results/ (opened, no
  date on the page). Disabling Leo: https://support.brave.app/hc/en-us/articles/27331617852045-How-do-I-disable-Brave-Leo
  (search result only).

**Perplexity**

- **P1.** "Each answer includes numbered citations linking to the original sources"; follow-ups keep earlier context.
  https://www.perplexity.ai/help-center/en/articles/10352895-how-does-perplexity-work (opened)
- **P2.** Pro Search "can break the question into several searches and read the results"; Deep Research "performs
  dozens of searches... reads hundreds of sources", 2 to 4 minutes.
  https://www.perplexity.ai/help-center/en/articles/10352903-what-is-pro-search (opened)
- **P3.** Some citations carry a Government, Academic or Trusted label; a source shows a one-sentence description and
  "Rate this source"; no label "is not a negative judgment".
  https://www.perplexity.ai/help-center/en/articles/20260806-understanding-source-labels (opened)
- **P4.** The API cookbook suggests "a live citation counter as text streams in, then render[ing] the full reference
  list once the stream completes". https://docs.perplexity.ai/docs/cookbook/articles/streaming-citations/README (search
  result only). A "Steps" view listing searches and sources read:
  https://tcsedsystem.libguides.com/ai_tools_for_lit_discovery/perplexity (search result only).

**Kagi Quick Answer and Assistant**

- **K1.** Quick Answer "produces a summary of the results across the pages returned and provides references to the
  pages that are used", "below the search bar"; a query ending in "?" starts it, as does "q"; Auto Quick Answer can be
  turned off. https://help.kagi.com/kagi/ai/quick-answer.html (opened)
- **K2.** Changelog: "If you want to hide the Quick Answer results, just click the Quick Answer button again and get all
  the space back on the page"; fixed bugs include "Blocked domains are used as sources in Quick Answer" and "Quick Answer
  still there after disabling 'AI' features". https://kagi.com/changelog (opened; entries undated)
- **K3.** The Assistant: choose the model, web access on or off under the prompt, Lenses; threads deleted after 24
  hours of inactivity by default. https://help.kagi.com/kagi/ai/assistant.html (opened)
- **K4.** AI is "opt-in and on-demand", search works without it, and a tool "should be able to indicate when it has low
  confidence in its answers". https://help.kagi.com/kagi/why-kagi/ai-philosophy.html (opened)

**Google AI Overviews and AI Mode**

- **G1.** "AI Overviews are a core Google Search feature... Features cannot be turned off"; only the Web filter avoids
  them; "AI Overviews can and will make mistakes". https://support.google.com/websearch/answer/14901683?hl=en (opened)
- **G2.** On mobile, "Show more" opens a longer view with an "Ask anything" bar that continues in AI Mode. Same page.
- **G3.** AI Mode "divides your question into subtopics and searches for each one simultaneously", "will provide a set
  of web links if there's not high enough confidence", has thumbs up and down and a side panel of past threads.
  https://support.google.com/websearch/answer/16011537?hl=en (opened)
- **G4.** 2026-10-15: "show inline links higher up in responses more frequently", a test of official websites at the
  top "with context about why each link is useful".
  https://blog.google/products-and-platforms/products/search/updates-ai-mode-overviews-explore-web/ (opened)
- **G5.** 2024-05-30: errors from "misinterpreting queries", data voids and "sarcastic or troll-y content from
  discussion forums". https://blog.google/products-and-platforms/products/search/ai-overviews-update-may-2024/ (opened).
  Arabic since May 2025:
  https://blog.google/intl/en-mena/product-updates/explore-get-answers/bringing-ai-overviews-to-mena-and-in-arabic-globally/ (opened)

**ChatGPT search**

- **C1.** ChatGPT decides when to search, or the reader picks Web search; citations sit in the answer and preview on
  hover. https://help.openai.com/en/articles/9237897-chatgpt-search (opened)
- **C2.** The full list of sources is behind "•••" ("View sources") or a Sources button; at launch, "the Sources button
  below the response to open a sidebar". Same page, and https://openai.com/index/introducing-chatgpt-search/ (opened)
- **C3.** "Search results and citations can be incomplete, outdated, or incorrect. Open a cited source to check that it
  supports the answer." Same help page (opened)

**DuckDuckGo Search Assist and Duck.ai**

- **D1.** Responses "always link directly to one or two sources"; "More" expands; follow-ups go to Duck.ai; frequency
  is often, sometimes (default), on-demand or never.
  https://duckduckgo.com/duckduckgo-help-pages/results/ai-assisted-answers (opened)
- **D2.** Weinberg, 2025-07-31: the first summary is "usually two brief sentences" because "less text means less
  surface area to make things up"; "More" is a new generation; a weak answer goes "in the middle, on the bottom, or
  not at all"; thumbs are "visible by default"; the Assist button can "collapse an answer that is showing to zero
  vertical space". https://gabrielweinberg.com/p/9-ways-duckduckgo-differs-from-google-ai-overviews (opened)
- **D3.** 2025-09-15: shown on top for "about a fifth of queries"; the short answer is not streamed ("We wait until it's
  done. We run some safety checks on it even"); More is streamed; about 10% click More.
  https://insideduckduckgo.substack.com/p/duck-tales-why-duckduckgo-added-the (opened)
- **D4.** Opting out: Never for Search Assist and Duck.ai off
  (https://duckduckgo.com/duckduckgo-help-pages/ai-features/opting-out-of-ai, opened); noai.duckduckgo.com turns all
  AI off (https://duckduckgo.com/duckduckgo-help-pages/ai-features/about-noaiduckduckgocom, opened).

### 12.2 What users say

| ID | Product | What they say | Source |
| --- | --- | --- | --- |
| U1 | Perplexity | "used a pro search and 0/6 citations were correct... a lot of the content was just hallucinated." | https://www.reddit.com/r/perplexity_ai/comments/1fyhctp/citations_are_wrong/ (search result only) |
| U2 | Perplexity | "the statement and the number in the answer does not exist on the page." | https://www.reddit.com/r/perplexity_ai/comments/1j2fw6t/ (search result only) |
| U3 | Perplexity | it "cites this source although the information is actually retrieved by its own memory" | https://www.reddit.com/r/perplexity_ai/comments/1chmjne/incorrect_citations/ (search result only) |
| U4 | Google, Kagi | "Google's AI Overview misrepresents its own citations... I'd follow the citation and it would say the opposite of the summary." 2025-12-08 | https://news.ycombinator.com/item?id=46194358 (opened) |
| U5 | Google | an AI Overview showed "damaging accusations allegedly taken from a Yelp review. My Yelp business page shows zero reviews." 2026-12-11, 1 star | https://apps.apple.com/us/app/google/id284815942?see-all=reviews (opened via the review feed) |
| U6 | Kagi | "mismatch between the document number and the source number"; "The answer mentions 'Document 5' with only 3 sources cited." 2024-03 | https://kagifeedback.org/d/3549-kagi-quick-answer-mismatch-between-document-number-and-source-number (opened) |
| U7 | Kagi | inline citations "without having a References section". 2024-09-20 | https://kagifeedback.org/d/4883-quick-answer-does-not-always-link-sources (opened) |
| U8 | Kagi | "The summaries are good, and the citations are amazing. I (nearly) always click through to the cited sites to decide how much I trust them." 2024-02-16 | https://news.ycombinator.com/item?id=39397965 (opened) |
| U9 | Kagi | on the "?" trigger: "This is the type of attention to detail that makes me a happy user." 2024-02-16 | https://news.ycombinator.com/item?id=39397468 (opened) |
| U10 | Google | "it wouldn't be so bad if it wasnt forced but the fact I can't turn it off" (565 votes) | https://www.reddit.com/r/google/comments/1kwyjfg/ (search result only) |
| U11 | Google | "Me: Ok, please turn off AI Overviews... Google: Sorry, can't do that." 2024-05-17 | https://news.ycombinator.com/item?id=40388435 (opened) |
| U12 | Brave | "Those settings are immediately put back after one single search." 2026-04-21 | https://community.brave.app/t/how-to-remove-ai-in-brave-search/651991 (opened) |
| U13 | Brave | "No way to turn off ai do better". 2026-12-10, 1 star | https://apps.apple.com/us/app/brave-browser-search-engine/id1052879175?see-all=reviews (opened via the review feed) |
| U14 | Brave | "the stupid AI regurgitating lots of text and info"; "it just kept repeating itself and not giving me the answer I was directly asking for" | https://www.reddit.com/r/brave_browser/comments/191896s/ (search result only) |
| U15 | Google AI Mode | NN/g, 2025-10-17: "thorough but overly long responses", "5 paragraphs long with very little formatting"; follow-up suggestions praised; Back lost a whole conversation | https://www.nngroup.com/articles/google-ai-mode/ (opened) |
| U16 | DuckDuckGo | "I like the Search Assist, it's short and quite accurate, don't take much space." | https://www.reddit.com/r/browsers/comments/1r865h8/ (search result only) |
| U17 | Brave | "the Brave AI summary cites its sources well so you can check for yourself" | https://www.reddit.com/r/degoogle/comments/1p6cyv2/ (search result only) |
| U18 | Perplexity | suggested follow-ups: "It takes up the half of the screen. There should be an option to disable it."; "the first answer usually is enough for most of my queries" | https://www.reddit.com/r/perplexity_ai/comments/1lwi67b/ and /1i9drta/ (search result only) |
| U19 | Perplexity | clarifying questions: "hit or miss.. no rhyme or reason to them" | https://www.reddit.com/r/perplexity_ai/comments/1clf3bw/ (search result only) |
| U20 | DuckDuckGo | on an ambiguous query: "a wrong AI generated answer and a bunch of 'similar' questions that actually are about different things" | https://www.reddit.com/r/duckduckgo/comments/1jyjbte/ (search result only) |
| U21 | Eight AI search tools | Tow Center, 2025-03-06: wrong on "more than 60 percent of queries", "rarely using qualifying phrases", "fabricated links"; premium tiers "more confidently incorrect" | https://www.cjr.org/tow_center/we-compared-eight-ai-search-engines-theyre-all-bad-at-citing-news.php (opened) |
| U22 | Google | Pew, 2025-07-22: a result clicked in 8% of visits with an AI summary against 15% without; a link inside the summary in 1% | https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/ (opened) |
| U23 | Arabic | WIRED Middle East, 2026-02-12: answers about the Arab world "confident, polished, and completely wrong"; "The cost of being slightly wrong in Arabic is often higher than in English" | https://www.wired.me/story/ai-can-speak-arabic-it-still-doesnt-understand-it (opened) |
| U24 | Arabic | The National, 2026-05-01: asked for a dialect, models "often reverted to Modern Standard Arabic" or mixed dialects | https://www.thenationalnews.com/news/uae/2026/05/01/i-said-camel-not-ostrich-why-ai-makes-such-a-meal-of-arabic-words/ (opened) |
| U25 | Arabic | HackerNoon, 2026-10-22: on Lebanon, Arabic answers cited Lebanese sources 56.7% of the time, English answers 31.6% | https://hackernoon.com/your-language-changes-who-ai-search-cites (opened) |
| U26 | Brave | the same question right on a laptop and wrong on a phone (2024-06-28); Leo would not give sources (2025-06-09) | https://community.brave.app/t/seriously-wrong-information-by-brave-ai/555680 and /624545 (opened) |
| U27 | Perplexity | copied answers keep "in-text citations/reference numbers", footnotes "as numbers without links" | https://www.reddit.com/r/perplexity_ai/comments/1dtn3fh/ and /11jb52l/ (search result only) |
| U28 | ChatGPT | "searching the web" and "it takes forever to respond", even when no search was needed | https://www.reddit.com/r/ChatGPT/comments/1lg36sd/ (search result only) |
| U29 | Google | confident meanings for made-up idioms ("You can't lick a badger twice"), April 2025 | https://www.wired.com/story/google-ai-overviews-meaning/ and https://arstechnica.com/ai/2025/04/google-searchs-made-up-ai-explanations-for-sayings-no-one-ever-said-explained/ (search result only) |

### 12.3 Rules, and what Nour does for each

| # | Rule | From | Nour, 2026-12-13 |
| --- | --- | --- | --- |
| 1 | Lead with the direct answer in one or two sentences, More for the rest | D2, D3, U14, U15, U16 | Done: the prompt asks for it; the card shows the first block and Show more. Show more reveals the same answer rather than asking for a new one: one answer, one cost |
| 2 | Keep the first result in a phone's first screen; one press to collapse | D2, K2, U10, U22 | Done in part: the offer is one quiet line and the answer a lead; there is no collapse button, Turn off answers is one press |
| 3 | Show it only when asked: question-like, "?", the tab | B2, B3, K1, D2, D3, U9 | Done before this round (`isQuestionLike`, `offerWanted`) |
| 4 | One setting turns AI off everywhere and stays off, by cookie and by address | G1, B4, D1, D4, K2, U10 to U13 | Done before this round: `nour_ai` and `ai=0`; off means no tab, no line, no "?" answer |
| 5 | Cite each claim inline with the site visible, sources beside the answer, never behind a menu | P1, G4, C2, D2, U8, U17 | Done: a chip after each claim with the site's icon and short name; the sources control right under the answer |
| 6 | Never cite a page that was not sent; drop unknown numbers; never print a model's link | U6, U7, U21, C3 | Done: `cited` links only numbers of results read; `cleanAnswer` drops links |
| 7 | Check that a cited sentence's words appear in that result | U1 to U5 | Not done: no check of a claim against its snippet yet |
| 8 | Show the sources it reads before the words; do not stream the short answer | B3, P4, D3, U28 | Done in part: the sources come first; the answer is streamed in steps the server draws, not held back until checked |
| 9 | On an ambiguous query, list the meanings and ask which | G3, U20, U29, G5 | Done: the prompt asks for it; the chat's next questions become the meanings (`meaningsOf`) |
| 10 | Say plainly when the results do not answer; hedge on one source | U21, K4, U23, U29 | Done in the prompt; an answer that cites nothing shows no sources |
| 11 | Apply blocked sites, safe search and filters to what Wasl reads | K2 | Done in part: Wasl reads the same search with the reader's filters and safe search; blocked sites are not applied, as the `nour_sites` cookie reaches `/search` only |
| 12 | The query's language; MSA unless the reader writes dialect; mark the other language | U23, U24, U25 | Done in part: the question's language; each source's title keeps its own `lang` |
| 13 | At most three short follow-ups as one line; never to sell | U15, U18, U19 | Done in part: the card has one "Ask a follow-up" chip; the chat shows up to four chips (Elaborate and three related) |
| 14 | Thumbs up and down, visible, no account | D2, P3, G3 | Done in the chat, kept in the tab only: Nour has no account or log to send them to |
| 15 | Copy gives clean text with the sources as a list; Share re-runs the question | U27, K2, B1 | Copy done (answer, then `[n] title: address` lines; Copy chat for all); Share not done |
| 16 | One short label line, no paragraph of disclaimers | G1, L1, C3 | Done: "Written by Wasl from Nour's results. It can be wrong." |
| 17 | Back and reload keep the chat; the same question the same day gives the same answer | U15, U26 | Done in part: the tab's sessionStorage and the address's hash keep the chat; ready answers repeat, live ones may differ |
| 18 | A time budget: never a spinner in place of results | U28, D3, K4 | Done: results never wait; a 20 s deadline; a failure puts the line back |

**Not verified:** Perplexity's current Steps view and its inline chips (third-party descriptions only), the exact steps
to disable Leo (Brave's help center answered 403), and every Reddit quote beyond its search snippet.
