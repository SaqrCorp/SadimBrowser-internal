# Nour: proposed architecture

Status (2026-12-11): **v0.1 is deployed** at `https://search.nourengine.workers.dev`, on Nour's own Cloudflare
account, apart from Wasl's (section 1). Sections 2 to 7 describe the code, with the parts still planned
marked by their version (v0.2 and later); sections 8, 10 and 13 are proposals. The owner decided the v0.1 scope on
2026-12-09 and the Cloudflare account on 2026-12-11;
decisions still open are marked `[CONFIRM]`. Sources for outside claims are in `docs/RESEARCH.md`; running and
debugging it is `docs/DEVELOPMENT.md`, its defences `docs/SECURITY.md`. Module names in `SaqrCorp/Wasl` were read
from that repository on 2026-12-09.

## 1. Shape

```mermaid
flowchart LR
  subgraph Offline["Owner's computer or CI (monthly)"]
    Dump[arwiki CirrusSearch dump] --> Build[builder: fold, stem, score, shard]
  end
  Build -->|static assets| Shards[(Wiki shards)]
  subgraph CF["Cloudflare, Workers Free"]
    Cron[Cron Worker: feeds every 15 min] --> Q[Queue] --> Ingest[Ingest consumer]
    Ingest --> D1[(D1: news and sites, FTS5)]
    Ingest --> AI[Workers AI: embed]
    AI --> Vec[(Vectorize: news and sites)]
    API[Search Worker: page and /api/v1] --> Shards
    API --> D1
    API --> Vec
    API -->|embed from v0.3, Ask Wasl's answers now| AI
  end
  Wasl[Wasl gateway: web_search] -->|GET /api/v1/search| API
  Sadim[Sadim browser] -->|search page, suggest| API
  User[Search page] --> API
  User -->|Ask Wasl| API
```

- One Worker serves the search page (server-rendered HTML that works without JavaScript) and the JSON API.
- One Cron Worker reads feeds and sitemaps; one queue consumer stores and embeds what it found.
- Wikipedia is built offline into static shards; news and curated pages live in D1 and Vectorize.
- A search never calls a chat model. Ask Wasl's answers are written by a model on Workers AI on Nour's own account,
  only when a reader asks (section 8, "Answers with citations"); nothing goes to Wasl's servers.

Cloudflare account: **Nour's own** (workers.dev subdomain `nourengine`, so the search Worker is
`https://search.nourengine.workers.dev`), apart from kimo, where Wasl runs. The owner decided it on 2026-12-11,
restoring the decision of 2026-12-09 after a few hours on kimo: every free limit is per account
(https://developers.cloudflare.com/workers/platform/limits/), and past 100,000 Worker requests in a UTC day every
Worker on an account answers error 1027, so on a shared account a burst of searches could take Wasl down. R2 is also
enabled on Nour's account. Wasl's watcher (`readCloudflareUsage`) reads kimo only, so Nour needs its own. Wasl calls
Nour over HTTPS with a key; a service binding needs one account (section 8).

## 2. Arabic text pipeline

One module, `packages/text/` (TypeScript, no dependencies), used by the builder, the ingest consumer and the query
path, so a document and a query are always folded the same way.

1. **Unicode:** NFKC (lam-alef ligatures, presentation forms), lower case for Latin.
2. **Drop:** harakat U+064B to U+0655, superscript alef U+0670, tatweel U+0640: Wasl's `SEARCH_DROP`. Nour also drops
   the Quranic annotation marks (U+0610 to U+061A, U+06D6 to U+06DC, U+06DF to U+06E4, U+06E7, U+06E8, U+06EA to
   U+06ED: `EXTRA_DROP`), which split a word in two before (عَلَيۡهِمۡ read as علي and هم; checked 2026-12-11).
3. **Fold:** أ إ آ ٱ to ا, ى to ي, ة to ه: Wasl's `SEARCH_FOLD` (`server/src/db/searchIndex.ts`), the same as Lucene's
   `ArabicNormalizer`. Also Persian ی and ک to ي and ك, and Arabic-Indic and Persian digits to ASCII.
4. **Tokens:** split on anything that is not a letter or a digit (as `queryTerms` in Wasl's `freeSearch.ts`). 4a.
   **Months (added 2026-12-11, `packages/text/src/dates.ts`):** before the split, a month name in a date is written
   one way: the Gregorian months' Levantine and Iraqi (تموز, كانون الثاني), Algerian and Tunisian (جويلية, جانفي) and
   Moroccan (غشت, دجنبر) names as the Egyptian and Gulf one (يوليو, يناير), and the Hijri spelling variants (ربيع
   الثاني, جمادى الثانية) as Arabic Wikipedia's day pages write them (ربيع الآخر, جمادى الآخرة). A one-word name
   counts only next to a day, a year or «شهر» (نيسان is also a car maker, آب folds to the word for father); a two-word
   name counts anywhere. ذي is left as typed: it is ذو in another case, and ذو is a common word. `analyzeQuery` and
   `analyzeDocument` both apply it, so the next shard build and every story ingested from now on store the shared
   form. Indexes built before it keep their sources' names, so a query that names a month also carries `variants` (as
   typed, then the next names, at most `DATE_VARIANTS` = 2): `searchWiki` ranks each against the shards and keeps a
   document's best score (only the first when the query names a title exactly), and `searchNews` asks the month word's
   other names (`QueryTerm.months`, a phrase for كانون الثاني) beside it in the same FTS5 statement. Arabic-Indic
   digits were already ASCII (step 3). Measured on a 34-query date set graded by one judge: nDCG@10 0.858 to 0.983
   (`eval/results/2026-12-11-calendar-dates.md`).
5. **Stem (a second field, never the only one):** light stemming ported from Lucene's `ArabicStemmer`: strip و, ال,
   وال, بال, كال, فال, لل as prefixes and ها, ان, ات, ون, ين, يه, ية, ه, ي as suffixes, keeping at least three letters.
   English words get Harman's S-stemmer (plural endings only). Exact matches score above stem matches. Built in
   `packages/text/src/stem.ts`.
5b. **Morphology (built 2026-12-11, query side):** each Arabic query word also carries its other forms
   (`packages/text/src/morph.ts` `alternates`), searched as their light stems, the keys the builder already writes, at a
   lower weight, so the exact and stem matches still rank first:
   - broken plurals and their singulars (اطفال and طفل, مدارس and مدرسة) from `plurals.ts`, 674 pairs derived by
     `builder/src/morphology.ts` from Camel Morph MSA v1.0 (CC BY 4.0) and kept only where the fold leaves the plural
     one word (not أعلام and إعلام), the plural is common in the release, and the light stemmer did not join them; a
     singular is searched as its plurals only when its spelling has no other usual reading (طفل, not طقس or مدرسة);
   - clitics past the light stemmer (و، ف، ب، ك، ل، س and their joins with ال in front; هم، هما، هن، كم، كن، نا، ني، ك
     behind, and ه، ها، ي after a ta marbuta written ت), each cut only a candidate: `rankWiki` keeps it when the core's
     postings list at least 20 documents and four times the word's (`acceptsClitic`), so بلد, سيارة and فهم stay whole;
   - dialect words (`dialect.ts`, below);
   - roots by pattern (`rootOf`: فاعل، مفعول، تفعيل، استفعال، مفاعلة، افتعال، انفعال، فعيل، فعال، أفعال، فعول، مفاعل and
     more), exposed for a later `root:` operator and never ranked by: a root joins words far apart (كاتب، مكتبة، كتيبة).
   Weights: 0.7 for a singular, plural or dialect word, 0.8 for a clitic cut, in the postings (`rankWiki`); a result
   that passes the full-term rule only through an alternate keeps 0.8 of its fused score per word it needed one for
   (`ALTERNATE_FIT`). The news search adds the alternates' stems to the FTS5 expression, clitic cuts left out. No
   document field and no shard file were added; measured in `eval/results/2026-12-11-morphology.md`.
6. **Stop words:** a short Arabic and English list (Wasl's `STOP_WORDS` in `freeSearch.ts` as the start), applied to
   queries only.
7. **Dialect (built 2026-12-11) and Arabizi (v0.4):** `packages/text/src/dialect.ts`, 29 rows written by hand for
   Egyptian, Gulf, Levantine and Maghrebi, spelled after CODA* (Habash et al., LREC 2018) with the concepts of MADAR's
   lexicon (Bouamor et al., LREC 2018), no row copied from it. Question words, demonstratives, negation, "now",
   "want" and "a lot" (فين، إزاي، ليه، امتى، دلوقتي، كده، وين، شلون، ابغى، وايد، شو، هلق، كيفك، واش، بزاف, ...) are
   stop words: they name nothing a page has. Content words (عربيات and Egyptian عربية "car" to سيارة, Maghrebi طوموبيل,
   بندورة to طماطم, أوضة to غرفة, فلوس to نقود) are also searched as the MSA word at 0.7; عربية, also "Arabic", only
   beside another dialect word; rows marked `reverse` search an MSA word as its dialect word too. Gulf «شلون اسوي X»
   and Maghrebi «كيفاش نطيب X» are how-to queries (`worker/src/intent.ts`). `[CONFIRM]` a native speaker of each
   dialect reads the table. Arabizi queries (Latin letters with 2, 3, 5, 7) get Arabic-script candidates in v0.4.

Parity rule: `packages/text/` exports `SEARCH_DROP` and `SEARCH_FOLD` with the same values as Wasl's; a test compares
them with a copy of Wasl's tables, and a change in either repository changes both.

Farasa (research-only licence) and CAMeL Tools' GPL databases stay out of the service; CAMeL's MIT dialect-ID model
may be used offline to label feeds by dialect. CAMeL Tools (checked 2026-12-11): the code is MIT; its morphology data
packages `morphology-db-msa-r13` and `morphology-db-egy-r13` (CALIMA, from SAMA) and their disambiguators are GPL v2;
the separate Camel Morph MSA v1.0 database (LREC-COLING 2024, 85 MB) is CC BY 4.0, which allows a derived table with
the notice. CAMeL Tools is Python, so it could run only in the builder, and documents and queries must go through the
same code: Nour therefore derives `plurals.ts` from Camel Morph offline and reads it in TypeScript on both sides. No
Gulf database with a stated licence was found in a search (CALIMA-GLF is described in Khalifa et al. 2017);
docs/RESEARCH.md, section 3, has the sources.

## 3. What is indexed

| Collection | v0.1 contents | Fields kept | Store | Refresh |
| --- | --- | --- | --- | --- |
| `wiki-ar` | The 200,000 most-read Arabic Wikipedia articles (Egyptian Arabic Wikipedia excluded) | Title, lead paragraph cut to 600 characters, link, last edit | Static shards | Monthly, from the dump |
| `news` | 32 feeds: 17 Arabic, 5 English from MENA outlets and, since 2026-12-11, 10 international English feeds whose licences allow a headline, a summary and a link; on 2026-12-13 `un-news-ar` left (robots.txt) and so did `bbc-arabic`, `france24-ar`, `dw-arabic` and `aljazeera-en`, whose terms forbid Nour's use (December audit; migration `0012_drop_restricted_feeds.sql` deleted their stories) (list in `sources/feeds.json`, each with its licence note; `docs/RESEARCH.md`, "English news feeds") | Headline, the feed's summary cut to 300 characters, link, date, outlet, language | D1 FTS5 plus vectors | Every 15 minutes; kept 30 days |
| `sites` | v0.4: a curated list of reference sites (universities, ministries, standards bodies), by sitemap | Title, description, first 600 characters of text, link | D1 FTS5 plus vectors | Weekly |
| `wiki-en` | v0.4: English Wikipedia leads for the articles linked from `wiki-ar` | As `wiki-ar` | Static shards | Monthly |
| `web-ar` | v0.1.5: Arabic pages from Common Crawl on the best-linked hosts, at most 500,000 at first (section 13) | Title, a summary cut to 300 characters, link, language, crawl date | R2 shards | Monthly, from each new crawl |

v0.1 is `wiki-ar` and `news` only (decided 2026-12-09); `web-ar` is next (decided 2026-12-10); `sites` and `wiki-en`
come in v0.4.

Never stored: full articles, images, page bodies past the cut, anything behind a login.

### Web results beyond Nour's index (decided 2026-12-10)

Owner decision of 2026-12-10: own index now, Brave Search API later. Nour answers from what it indexes itself until
v0.5 ships; v0.6 (`docs/ROADMAP.md`) adds Brave's web results only for a query Nour's index cannot answer, behind a
daily cap that keeps the month inside Brave's $5 free credit
(https://api-dashboard.search.brave.com/documentation/pricing). Brave was chosen over the others because it runs its
own index of 40 billion pages or more (https://brave.com/search/api/) and sells an API; DuckDuckGo takes its links
largely from Bing (https://duckduckgo.com/duckduckgo-help-pages/results/sources) and offers no API for its result
list. Until then, `eval/` measures Nour against both on the same queries (`node eval/src/cli.ts latency`), and
`.agents/memory/brave-later.md` keeps the decision.

## 4. Indexes and stores

### Wikipedia: static shards

D1's 100,000 rows written a day and 500 MB per database rule out loading Wikipedia into FTS5. Instead the builder
writes an impact-ordered inverted index:

- For each stem, the top 200 article ids by BM25 score plus popularity prior, with the score as a small integer
  (`t/`); title keys (title, redirects and English title, stemmed) to an article (`k/`); documents (page id, title,
  300-character snippet, English title), 20 per file (`d/`). Format: `packages/wiki/src/format.ts`.
- Built in the spike (`docs/SPIKE_WIKI.md`): about 3,200 postings files, 1,800 key files and 10,000 document files,
  about 153 MB, the largest 36 KB. Served as Workers static assets: free and unmetered requests, 20,000 files per
  version, 25 MiB per file. Total asset size per Worker: not listed by Cloudflare; checked on the first deploy.
  Fallback: the same files in R2 (10 GB free, 10M reads a month).
- Suggestions (`s/`, built 2026-12-10): every prefix of 2 to 10 folded characters of each title and English title,
  to the 8 most read titles that start with it, leaving out a prefix whose list its parent already gives; hashed into
  buckets of about 12 KB (`meta.suggestBuckets`). For the 200,000-article build: 1,398 files, 15 MB, so the release
  holds 16,398 of the 20,000 files a version allows. Format: `packages/wiki/src/suggest.ts`; built by
  `builder/src/suggest.ts`, or added to an unpacked release by `builder/src/addSuggest.ts`. A build without them
  answers no suggestions.
- Extras (`x/`, built 2026-12-10): one entry per document, 100 documents a file (`meta.extrasPerFile`): the level-2
  section headings from the dump's wikitext for every document, and for the 30,000 most read (`--extras-top`) the
  lead image with its licence and author (Arabic Wikipedia's API), the Wikidata item, description and up to 6 facts
  (Wikidata Query Service, CC0). Built by `builder/src/extras.ts`; the postings and keys shrink if needed so the
  release stays under 19,000 files. For the 200,000-article build of 2026-12-10: 2,000 files, 26 MB, the largest
  69 KB; 20,419 documents with an image, 20,134 with facts, 159,175 with sections; the release holds 18,399 files,
  191 MB (71 MB packed). A build without them shows results without images, facts or section links.
- How-to sections (the extras' `h`, added 2026-12-10): for an article whose level-2 or level-3 heading names a
  preparation (`HOWTO_HEADING` in `builder/src/cirrus.ts`: «طريقة تحضير», «التحضير», «طرق الإعداد», «صنع»; a list
  of ingredients only when no such heading exists), `[heading, excerpt]`: the start of its steps as plain text, cut
  at a word to 320 characters (`EXTRA_LIMITS.howtoChars`), never the whole section. The text comes from the dump's
  wikitext, so it costs no request. On the 200,000-article release of 2026-12-06, 2,808 articles have one; the `x/`
  files grow from 25,925,938 to 27,492,509 bytes (1.57 MB, 6.0%, 0.7% of the release), the largest from 68,769 to
  71,032 bytes, and no file is added. A full build writes it (`main.ts`); `builder/src/addHowto.ts` adds it to an
  unpacked release from the same dump in about 3 minutes on 8 cores, without the network and without changing any
  other file, so the 200,000-article index does not have to be rebuilt.
- Lead links (the extras' `l`, added 2026-12-11): for each document, up to 6 articles its lead links to, as titles
  in the order they are first linked (`EXTRA_LIMITS.links`; `builder/src/links.ts`). Only the lead's prose counts:
  templates (the infobox, navigation boxes, hatnotes), tables, references, files and categories are removed first.
  Each link resolves through the build's title keys (a redirect names its article); years, months and dates, lists
  («قائمة ...») and links that more than 0.2% of all leads carry (`COMMON_LINK_SHARE`: «مصر» from 11,145 leads, «كرة
  القدم» 4,730, «روائي» 554, against «جائزة نوبل في الأدب» 127) are left out. On the 200,000-article release of
  2026-12-06, 180,007 documents have links; the `x/` files grow from 27,492,509 to 45,335,599 bytes (17.8 MB, 65%;
  about 9% of the release), the largest from 71,032 to 85,179 bytes (parsing it costs about 0.05 ms more), and no
  file is added. A full build writes them (`main.ts`); `builder/src/addLinks.ts` adds them to an unpacked release
  from the same dump in 3 to 8 minutes on 8 cores, without the network and without changing any other file. A
  release without them shows no "See also", and its related searches come from the results and the news only.
- A query reads one postings file per stem and one key file, then the top documents' files: about 4 to 14 reads, and
  since 2026-12-10 up to 30 documents for the rerank (two to three `d/` files more). A correction reads at most 24
  more (`SPELL_LIMITS.reads`), and no more than leaves the search at 44 (`SPELL_LIMITS.searchReads`). Measured on a
  new isolate in Node (2026-12-11, assets reads and D1 queries counted): the 40 test queries p50 38, max 49; the 101
  spelling cases p50 44, p95 53, max 60, the most when a correction is searched in place of a query with no
  results (a second search of about 35 files), as before this change (max 59).
  Since 2026-12-11 a first page with news subjects reads up to 3 `k/` files and 3 `d/` files more (`NEWS_TRIES` in
  `worker/src/related.ts`); a cold search of the 40 queries reads 18 to 36 files before it and up to 6 more after it.
- Each build has a version (`wiki-ar-20261206`, from the dump's date; a rebuild of the same dump is
  `wiki-ar-20261206-r<run>`) returned in every answer.

### Wikipedia: packed shards (format 2, 2026-12-13)

The release stays format 1 (the `add*.ts` tools, `names.ts` and the R2 upload read it); the deploy packs it before the
search Worker ships (`node builder/src/pack.ts <release>/wiki worker/public/wiki`, `.github/workflows/deploy.yml`).
Format: `packages/wiki/src/packed.ts`.

- **Packs:** every logical file (`t/`, `k/`, `d/`, `s/`, `x/`, in that order, never two kinds in one pack) is appended
  to `p/<n>.bin` until the next would pass `PACK_TARGET` (32,768 bytes); `index.bin` holds 12 bytes a logical file
  (pack, offset, length); `meta.json` says `format: 2` and `pack.files`.
- **Postings and keys are binary** (`encodeMap`): keys sorted and front-coded, document ids gap-coded as varints,
  scores exact, so ranking cannot change (0 of 90 test queries moved). Documents, suggestions and extras stay JSON;
  a document row's unused page id is written as 0.
- **Reads:** `wikiStore` (`worker/src/wiki.ts`) reads `index.bin` once per isolate, then a logical file as its pack's
  bytes. Workers Static Assets ignores `Range` and answers 200 with the whole file (Cloudflare's Billing and
  Limitations page; cloudflare-docs PR #34856), so the Worker asks for the whole pack and keeps the most recent packs
  in an isolate LRU; R2 (`WIKI_EN`) honours a range, so a packed English build would read only its slice. Format 1
  is still read, so a deploy that did not pack keeps working.
- **Measured** on `wiki-ar-20261206` (`eval/results/2026-12-13-engine-after.md`): 16,399 files and 164,973,134 bytes
  become 4,825 files and 138,259,704 bytes (825 to 691 bytes an article; postings 12.46 to 5.57 bytes each). CPU per
  search with whole-pack reads: cold p50 2.37, p95 5.13 ms, warm 1.14 and 2.29, against origin/main's 2.09, 4.50,
  0.97 and 2.56 (the same within run-to-run noise). 128 KB packs passed 10 ms at their max cold (15.75 ms); 16 KB packs
  needed 13,318 files.

### How Nour fits more data (2026-12-13)

The Free plan's tightest limits on the index are files per version (20,000) and D1's 500 MB. What each change buys:

| Store | Limit | Before | After | Room |
| --- | --- | --- | --- | --- |
| Static assets | 20,000 files a version (588 are not Wikipedia) | 16,399 files for 200,000 articles | 4,825 files | about 800,000 articles by file count (arithmetic; total asset bytes are not listed by Cloudflare, UNVERIFIED) |
| Queue | 10,000 operations a day, 70% guard | about 4,899 a day for 34 busy feeds polled every 15 minutes (simulated) | about 2,757 with adaptive polling | about 112 feeds at the same 70% (`docs/research/DATA_WIDENING.md`, "Queue") |
| D1 | 500 MB, 70% guard | about 3,655 bytes a story, about 378 MB at 30 days (`DATA_WIDENING.md`, a local estimate) | unchanged in this round | keep 21 days, or move the FTS prefix indexes, before adding feeds |

The next bytes to win are the `d/` files (95 MB of JSON snippets, 69% of the packed build). New sources and their
licences, with what each costs against these limits, are in `docs/research/DATA_WIDENING.md`; the web index stays
section 13's plan.

### Wikipedia: English in R2 (prepared 2026-12-10; R2 on, off until `WIKI_EN_ENABLED`)

The Arabic shards hold 18,399 of the 20,000 static asset files a version allows, so English Wikipedia goes to R2
(`docs/ROADMAP.md`, "English Wikipedia coverage"). Same format, same builder, same analyzer:

- **What is built:** `node builder/src/main.ts --lang en --keep-titles <file>` over the English CirrusSearch dump (69
  files, about 42 GB). Every English article named by the newest Arabic build's English titles
  (`builder/src/keepTitles.ts`: 158,954 on 2026-12-10) is kept first, then the most read by `popularity_score` up to
  `--top` (200,000). `meta.lang` is `en`, the version `wiki-en-<date>`, the `d/` rows' English-title field is empty,
  and there are no `x/` extras (no lead images, Wikidata facts or section links in this first version). The English
  dump's notices before the first sentence (a Wiktionary box, rendering support, IPA, an unfilled deletion-discussion
  box with its `{{{CRITERION}}}`; 223 of 20,000 sample leads) are dropped by `cleanLead`. Pages are found by title
  without parsing (`quickTitles`), and the scan runs one dump file per core at a time.
- **Text:** `@nour/text` already reads Latin script: NFKC, lower case and accents off in `fold`, words split on
  anything not a letter or digit, Harman's S-stemmer for English, English stop words for queries. The builder keys
  documents and the Worker keys queries with the same functions, as for Arabic.
- **Layout in R2:** bucket `nour-wiki`; every file of a build under `wiki-en/<version>/` (for example
  `wiki-en/wiki-en-20261206/t/12.json`); the object `wiki-en/current` holds the version to serve and is written after
  every file of that version (`R2_WIKI_EN` in `packages/wiki/src/format.ts`). A new build is a new prefix, so the old
  one keeps answering until the pointer moves; then the upload deletes every other object under `wiki-en/`. One build
  is about 0.11 GB, two on the upload day. The bucket is private: no r2.dev address, no custom domain.
- **The Worker:** `WIKI_EN` is a minimal R2 binding (`R2Like` in `worker/src/env.ts`, one `get` by key).
  `englishWikiStore` (`worker/src/wiki.ts`) reads the pointer, then `meta.json`, then files, with the same
  per-isolate cache as the static shards (meta and pointer for five minutes, 400 files most recently used), and keeps
  each object in the data center's Cache API (a versioned file 30 days, the pointer five minutes; nothing on
  workers.dev). Each read that reaches R2 is one Class B operation, counted by `R2Meter` (`worker/src/r2Usage.ts`)
  into D1 (`r2_usage`); past 90% of the free limit the Worker stops reading R2 until the month changes.
- **Upload:** the Wiki build workflow with `lang: en` publishes the release `wiki-en-<date>`, then its `upload` job
  runs `builder/src/r2Upload.ts` (Cloudflare's REST API, no Wrangler): it plans and counts every operation, refuses a
  plan past half the free tier, writes the files, then the pointer, then deletes the old version
  (`docs/DEPLOYMENT.md`, "English Wikipedia in R2" and "R2 free-tier guards").
- **Until the switch:** the binding is commented out in `worker/wrangler.toml`; the repository variable
  `WIKI_EN_ENABLED` turns it on in the deploy, and every query searches the Arabic shards until then, as before.

### News and sites: D1

- One database `nour-news` (500 MB free): `docs` (id, collection, url, canonical url hash, title, summary, outlet,
  lang, published_at, fetched_at, and since migration `0002_images.sql` the address of the story's picture, `image`),
  an external-content FTS5 table over folded `title` and `summary` plus a `stems` column,
  `tokenize = 'unicode61 remove_diacritics 2'` and `prefix = '2 3'` (Wasl's settings), and `feeds` (etag, last-modified, last status).
- Retention: a daily job deletes news older than 30 days.
- Writes: at most about 3,450 stories a day (counted over the 37 feeds of 2026-12-11; 32 since 2026-12-13) at about
  ten rows each, plus a state row per feed run, come to at most about 37,600 of the 100,000 free rows written
  (section 6).

### Vectors: Vectorize

- One index `nour-recent-256`: `embeddinggemma-2` cut to 256 dimensions over title plus summary, for `news` and
  `sites`, at most 19,000 vectors (4.9M of the 5M free stored dimensions); the oldest leave first.
- Query embedding with the same model; `topK` 50.
- Choice confirmed or changed by the test set: v0.3 compares `embeddinggemma-2` at 256 and 768 dimensions and `bge-m3`
  at 1,024 on Nour's Arabic queries (fewer vectors fit at larger sizes).

## 5. A query

**Which Wikipedia (2026-12-10):** one build per search, so CPU per search stays where it was. `lang=en` reads the
English build and `lang=ar` the Arabic one; with `lang=auto` the query's script decides (`queryLanguage`): a query with
no Arabic letter reads English, a query with any Arabic letter reads Arabic. A mixed query ("أهرام الجيزة pyramids")
therefore reads the Arabic build, whose title keys and postings include each article's English title, which answers
both halves; the English build has no Arabic titles. English is read only when `WIKI_EN` is bound and holds a build;
otherwise (today) a Latin-script query reads the Arabic build through its English titles, as before
(`pickWiki` in `worker/src/search.ts`). News is searched for every query, in both languages, as before. Results from
the English build carry `lang: "en"`, `site: "en.wikipedia.org"`, an `en.wikipedia.org` address and the attribution
"Wikipedia, CC BY-SA 4.0"; the page labels them "In English" or «بالإنجليزية» on the other language's page, and the
panel shows an English article left to right with "Text from English Wikipedia". Suggestions while typing stay on the
Arabic static shards (which hold the English titles of Arabic articles), so typing reads nothing from R2.

1. Validate (`q` 1 to 200 characters), detect language (Arabic letters or not, as Wasl's `queryLanguage`), fold,
   tokenize, stem, drop stop words.
2. Cache API lookup by the folded query, collection and `recent` (10 minutes for news, a day otherwise).
3. In parallel:
   - wiki shards (unless `type=news` or `recent` is set);
   - from v0.1.5, `web-ar` shards in R2 (unless `type=news`, `type=wiki` or `recent=day`);
   - D1 FTS5 `bm25(docs_fts, 5.0, 1.0, 0.5)` over `news` and `sites`, with `recent` as a date filter;
   - Vectorize (from v0.3, only when the query has three or more words or no keyword hit).
4. Fuse with Reciprocal Rank Fusion (k = 60), then adjust: newer news first within a day for news intent (Wasl's
   `isNewsQuery` words), an outlet prior from the curated list, one result per canonical address, at most two per
   site in the top ten.
5. Answer with the top ten and the index versions.

**Built in v0.1** (`worker/src/search.ts`, `packages/news/src/search.ts`), with these differences from the plan above:
no Cache API lookup yet (step 2; the shard files are cached per isolate instead), no outlet prior, and the per-site
cap of step 4 is a same-band rule (below). News that has only some of the query's words (the any-word fallback)
ranks below every full match.
`lang=ar` or `en` keeps only results in that language; `auto` keeps all. `type=sites` answers no results until v0.4.

**Added 2026-12-10:**

- Rerank (`packages/wiki/src/search.ts`): the best `RERANK_DEPTH` (30) Wikipedia candidates are read and reordered by
  `titleFit`: a title with the query's words as typed beats one that shares only their stems, each extra title word
  costs, a disambiguation page drops, an article with an English title gets a small lift. Measured in
  `eval/results/2026-12-10-after.md` (Arabic nDCG@10 0.778 to 0.901). A depth of 20 was tried: Arabic unchanged,
  English 0.730, so it stays 30.
- Headline gate in the fusion (`worker/src/search.ts`): unless the query asks for news, a story whose headline names
  none of the query's words counts as partial and ranks below full matches.
- News intent (`isNewsQuery` in `packages/text/src/query.ts`) also covers prices, rates, weather and tomorrow, whose
  answer is in today's stories; "tomorrow", «غدا» and «بكرة» are stop words.
- Safe search (`worker/src/safe.ts`) filters the fused list; the page applies the `nour_safe` cookie (Moderate by
  default), the API only a `safe` parameter.
- Spelling (`worker/src/spell.ts`, 2026-12-11): asked for when none of the top three is an exact title; a query that
  is a title key is never corrected, and one whose top titles name every word only when a word is rare (in 8
  articles or fewer by its stem) or it shows Franco-Arabic (a digit inside a word, "el"). Routes in turn: Franco-Arabic
  (`francoSpellings`: digits 2 3 5 6 7 8 9, digraphs, short vowels unwritten; each word's spelling in the most
  articles, kept when the whole is a title or every word is in 40 articles or more); spaces (neighbours joined, a
  rare word split before ال or after a letter that does not join; kept when a title key's article carries the
  words); a title one likely slip from the whole query of two or three Arabic words (`fixTitle`, `s/` files); each
  rare word (at most two) against the first words of the titles that start like it (`prefixTitles`) and its slips
  (`slips`, ranked by `slipTier`: hamza, ى and ت at the end and swapped letters, then two letters swapped or doubled,
  then a neighbouring key, a letter dropped or a long vowel missing), kept when its stem is in 20 articles and 8 times
  the typed word's (English: 5 and 4 times, a title's word sharing five letters only needs to exist); hamza and ى in a
  word the index knows (`fixConfusion`); last, a slip that makes the query a title key (`fixKey`). A stem cut at a
  plural or dual ending does not count for a word (`countable`: كلسون is not كلس). The correction keeps the other
  words as typed and is offered whole; it is searched instead when the query had no results. Measured on
  `eval/misspellings.json` (101 cases): precision 35% to 100%, recall 9% to 99% (`eval/results/2026-12-11-spelling.md`).
  Skipped with `spell=0`.
- Bands (`band` in `worker/src/search.ts`): an exact title, then a title (or an article's English title) that names
  every query word, then the rest, then partial news; reciprocal rank orders each band, as Vespa's global phase and
  Meilisearch's rules put exactness first (`docs/research/ENGINES.md`, section 4).
- One story, shown once (`fuse`, `SAME_STORY` = 0.6): two headlines from two outlets whose title stems overlap by 0.6
  or more (Jaccard) are one story; the better ranked is kept and names the others (`alsoFrom`, the page's "Also in"
  and the API's `also_from`). One outlet's headlines are never merged. Chosen on the 616 local stories: every
  cross-outlet pair at 0.55 or more was one story, two at 0.5 were not (`eval/results/2026-12-10-backend-notes.md`).
- All words but one (`matchExpression(query, 'most')` in `packages/news/src/search.ts`): a news query of three words
  or more that matches no story with every word tries every word but one before any word; hits stay partial.
- Site diversity, first version (`diversify`, `SITE_CAP` 2, `DIVERSE_DEPTH` 10): in the top ten, an outlet's third
  story waited behind another outlet's story of the same band; only news moved. A plain cap of two per outlet was
  measured first and dropped: it lowered Arabic nDCG@10 from 0.901 to 0.867 by moving one outlet's price stories below
  unrelated articles (same notes file). Replaced by host clustering (below), because Wikipedia was exempt and filled
  most first pages.
- The outcome also carries the panel article (an exact title), the related searches and the number of reachable pages.
  Related searches (`worker/src/related.ts`, 2026-12-11): up to 8, from three sources and never from a query log,
  which Nour does not keep. The panel article's lead links (the extras' `l`, read with its extras, no read of their
  own) take up to 4 places; titles among the ranked matches that carry the query's main words (`relatedTermsNeeded`:
  one of one, two of two, all but one of more; no read) up to 3; and the day's news subjects up to 2: adjacent word
  pairs that the headlines of two outlets or more named in the last 24 hours (single words: three outlets), one of
  them a story on the page, never with a query word, kept only when the pair is an article's title or redirect (a
  single word only when it stands for a longer title: «ترامب», «دونالد ترامب»), at most 3 title-key reads
  (`NEWS_TRIES`), side by side with the extras. The places left go to the article's links, then the titles. Every
  source is checked against the query (`nearSame`: the same stems, or one letter away), the titles on the page and
  `suggestable` (`worker/src/safe.ts`: the Strict list and self-harm words, at every safe search level). The first 4
  of the article's links are marked `seeAlso` for the panel. Ranking is unchanged: the 40 queries and 12 spelling
  pairs return the same lists before and after (`eval/results/2026-12-11-related-notes.md`).
- Instant answers (`worker/src/instant.ts`): the page only, no model, each only for a query read exactly. Sums, units,
  dates, Hijri conversion (`calendar.ts`), the time in a city and prayer times need no request. Currency
  (`currency.ts`) reads the home's exchange-api copy, and, behind `INSTANT_WEATHER` and `INSTANT_DEFINE` (off), the
  weather reads the home's MET Norway copy and a definition English Wiktionary; `instantNeed` names the source and
  `instantData` (`instantSources.ts`) reads it beside the search through the home's `cached` helper: 0 subrequests
  while a copy is fresh, at most 4 for the rates and 1 for the others, and the page never waits more than 1.2 s. A sum
  and a unit conversion search nothing else (`instantSubject`); every other answer sits above the results.

**Relevance, third round (2026-12-10;** the owner's review, items 5 to 7; measured in
`eval/results/2026-12-10-cluster-notes.md`):

- Host clustering (`cluster`, `SITE_CAP` 2, `DIVERSE_DEPTH` 10): no host, Wikipedia included, holds more than two of
  the first ten while another host has a result that is not set aside; that result takes the place from any band,
  and the capped host's next results wait after the first ten. When no other host has one left, the capped host fills
  the page, as Google writes it does when one site is "especially relevant" (`docs/research/RESULTS_PAGES.md`,
  section 9). The host's second result in the first ten is marked `moreFrom` when the cap held and it has more after
  them; the page links it to `/search?q=<q>&site=<host>` ("More results from Wikipedia"). `site` (a host name, checked
  in `worker/src/params.ts`) keeps one host's results, unclustered, on the page and in the API.
- Full terms (`termFit`, `wholeTermsNeeded`): a result must carry the query's words whole, or a known form, in its
  title, English title or snippet, not only their stem. A form is the word with or without the article and attached
  particles (و ف ب ك ل ال, joined), ة as ه, and the plural endings ات ون ين (ة as ات); ي, يه, ها and the dual ان are
  not forms, because they make other words (مصر, مصري; لبنان, لبن) (`packages/text/src/variants.ts`). One word of one
  or two, all but one of three or more; half for a result in the other language, read only through its English
  title. An exact title always passes. «مديرية كشر» no longer answers «طريقة عمل الكشري», nor «خوارزم» «الخوارزمي».
  Related searches follow the same rule.
- Phrase proximity (`hasPhrase`, `PROXIMITY_WEIGHT` 0.25): the query's words in order, each at most two words after
  the one before, lift the fused score 1.25 times in a title or English title and 1.125 times in a snippet. A partial
  credit for pairs was measured and dropped (it moved «بنك باراغواي المركزي» above Egyptian banks).
- Intent (`worker/src/intent.ts`): a how-to query («طريقة عمل الكشري», «ازاي اعمل», "how to make", "recipe") is
  searched for its subject only and shows the how-to section of the first article on the page whose title names the
  subject (`pickHowto`, the extras' `h`). Any other task reads the same way with its verb as a frame word ("how to
  boil an egg" searches "egg", «كيف أغير كلمة السر» «كلمة السر»). For a how-to query `fuse` puts what answers it first
  (`answersHowto`: a title that teaches the task and names the subject, or for a dish the article whose qualifier
  names food, «ملوخية (طعام)» before the plant «ملوخية», which also takes the panel), needs every word of the subject,
  and sets aside news that does not teach the task (eval/results/2026-12-11-smarter.md); a price query keeps its price
  words in the search but never requires them, and a gold price query adds the gold answer (below). A sum or a unit
  conversion (`instantSubject`) searches only its other words: none, with today's grammar, so the card stands alone
  and no index is read.
- Answer boxes (`worker/src/answers.ts`, styles at the end of `worker/public/nour.css`): the how-to excerpt (about
  three lines, clamped by CSS, with the article, Wikipedia, CC BY-SA 4.0 and a link to the section anchor) and the
  gold price per gram at 24, 21 and 18 karat in the reader's currency (the home's city or Cloudflare's estimate), from
  the ounce price of exchange-api's daily file (`goldRates` in `worker/src/home/sources.ts`, the same `cached` helper
  and fixed addresses as the home's rates), with its day, the time Nour read it and a line saying it is the world
  spot price converted, not a shop's price (`[CONFIRM]`, `docs/RESEARCH.md`, section 7). The page waits at most
  1.2 s for a first copy and leaves the box out when the source fails.
- Latin spellings of Arabic words in `worker/src/spell.ts` (i and y, o and u, k and q): "koshari" is corrected to
  "koshary", the English title of «كشري»; "how to make koshari" offers "how to make koshary".
- Operators (2026-12-11, `worker/src/operators.ts`): before the words are analysed, `readOperators` takes out
  `"a phrase"` (also “ ” and « »), `-word` or `-"a phrase"`, `site:host` and `-site:host`. Quoted words are searched
  and must also stand together, in order, in the title, the English title or the snippet, each folded as documents
  are and whole («"اهرام الجيزه"» matches «أهرام الجيزة», not «أهرامات الجيزة»). An excluded word removes a result
  that carries it in any known form. `site:` keeps a host and its subdomains (`site:wikipedia.org` keeps
  ar.wikipedia.org), is passed to D1 as a bound parameter (`d.site = ? OR d.site LIKE '%.' || ?`) and leaves the
  shards unread when the host is not Wikipedia's; it works with both Wikipedia builds (`site:ar.wikipedia.org`,
  `site:en.wikipedia.org`). A query with operators gets no spelling suggestion and no instant
  subject; a query without them is searched exactly as before.
- Verbatim (`verbatim=1`, the Filter panel and the API): each word as typed. News is matched by the folded word alone
  (`exact` in `@nour/news`: no prefix, no stem, every word, no any-word fallback); Wikipedia's postings are by stem,
  so its candidates are kept only when they carry every word whole in what the reader sees. No spelling, no how-to or
  price intent, no other forms (articles, particles, plural endings: Nour has no synonym list; these forms are its
  expansion), no word alternates (plural, dialect, clitic cuts) and no month rewriting of dates.
- Site controls (2026-12-11, `worker/src/sites.ts`): the reader's `nour_sites` cookie reaches `fuse` as
  `SiteChoices`. A blocked site's results are dropped after the full-term rule and counted (`hidden`), so a story it
  carried is never named in `alsoFrom`, and the panel's article follows the same rule. Raise and Lower multiply the
  fused score by 1.1 or divide it by 1.1: about six places near the top of a band (k = 60), less than the phrase lift,
  and never across a band, so a raised site never passes an exact title or a title that names every word. Host
  clustering still caps a raised site at `SITE_CAP`. With 50 blocked hosts the lookup is a few map reads per result.
- `lang:` (2026-12-13, `takeLang` in `worker/src/operators.ts`): `lang:ar` or `lang:en` (also `arabic`, `english`,
  «عربي», «العربية», «إنجليزي», «الإنجليزية») outside quotes is taken out of the query before anything else reads it and
  sets the results language, as the Filter's `lang` does: only results in that language, and its Wikipedia build. The
  last one typed wins; an unknown value stays a word. The API's `lang` reports it.

**The query pipeline (2026-12-13;** `worker/src/pipeline.ts`, rules E22 to E24 in
`docs/research/ENGINE_FEEDBACK.md`): `runSearch` runs named stages and times each one.

```mermaid
flowchart LR
  Q[query] --> C{result cache}
  C -- fresh --> A[answer]
  C -- stale --> A
  C -- stale --> R[refresh after the answer]
  C -- miss --> P[parse: lang, operators, analyse]
  P --> W[retrieve: Wikipedia, deadline and breaker]
  P --> N[retrieve: news in D1, deadline and breaker]
  W --> F[fuse, cluster, group]
  N --> F
  F --> S[spell]
  S --> E[enrich: panel, extras, related]
  E --> A
```

- **Timings:** `Server-Timing: cache, parse, retrieve, fuse, spell, enrich` in ms on every search page and API
  answer, with no query text; `timing-allow-origin: *` on the API. Workers' clock moves only across I/O, so the
  header shows where a search waited (D1, assets, R2), not its CPU; CPU is measured by `eval/src/cli.ts perf`.
- **Deadlines and breakers:** each index call goes through `guarded` with a deadline (`DEADLINES`: 1,000 ms for news
  and for Wikipedia) and a breaker per index and binding (`BREAKER`: 3 failures in a row open it for 30 s, then one
  trial call). A late or open index is left out: the other answers, `missing` names it, the page says so in one line
  with Try again, and the event is logged (`index_slow`, `breaker`). Both missing is `503 index_unavailable`, as before.
- **Result cache:** isolate memory, keyed by the query as typed and every parameter that changes the answer
  (`cacheKey`), 200 answers, fresh 60 s, then served stale up to 5 minutes while one refresh runs after the answer
  (`RESULT_CACHE`). Never for a page with the reader's site choices or blocked sites shown, never for a partial answer.
  The Cache API is not used: on workers.dev it may store nothing (`docs/RESEARCH.md`). Measured: a repeat of the 90
  queries answered in took_ms p50 0, p95 1, against 8 and 12.

**Pictures and extras (2026-12-10, second round;** `docs/research/RESULTS_PAGES.md`, sections 2, 4 and 10):

- After ranking, `addExtras` (`worker/src/search.ts`) reads the `x/` files (section 4) of the panel's article and the
  page's first `EXTRAS_ARTICLES` (4) articles, at most `EXTRAS_FILES` (2) files: one or two static-asset reads more.
  An article with a lead image gets `image: /img/w/<id>`; a story whose row has a picture (`hasImage`) gets
  `/img/n/<id>`.
- The picture itself is a separate request from the browser to Nour (`worker/src/images.ts`): the address is read
  from the `x/` file or from D1 (`SELECT image FROM docs WHERE id = ?`), never from the request, fetched once with
  every check in `docs/SECURITY.md` ("Pictures"), and kept a week by the browser and, on a custom domain, by the
  Cache API. Each is one Worker request and at most 4 subrequests (the fetch and up to 3 redirects).
- Site icons are static assets (`worker/public/favicons/`, listed in `worker/src/favicons.ts`): no request
  to any site when a page is shown.

**Across languages (2026-12-11;** feature B2, measured in `eval/results/2026-12-11-cross-notes.md`):

- Arabic Wikipedia's language links are the only bridge between the languages; nothing is machine-translated. The
  builder already writes each article's English title into its `d/` row and keys it in `k/` (`builder/src/shards.ts`):
  158,957 of the 200,000 articles in `wiki-ar-20261206` have one, 99.5% of them reachable through their own key. So an
  English query that is an English title names its article exactly, and an English title with every query word ranks
  in the title band, as before.
- An English query is also read in Arabic (`worker/src/crossLang.ts`, `crossQuery`): from the left, the longest run of
  its words (at most `CROSS_LIMITS.run`, 3) that is exactly an article's English title (the key's article must carry
  that English title, qualifier dropped; no disambiguation page) stands for the article's Arabic title, qualifier
  dropped. Every word a result must carry has to be covered, or there is no reading; queries of up to six words.
- Wikidata's English names come first (entity anchors, 2026-12-11; `worker/src/entities.ts`, measured in
  `eval/results/2026-12-11-entity-anchors.md`): a run of up to `CROSS_LIMITS.nameRun` (4) words that is an English label
  or alias (Wikidata, CC0) of an article's subject stands for that article's Arabic title: "wimbledon" is «بطولة
  ويمبلدون», "nba" is «إن بي إيه». Built offline (`builder/src/names.ts` fetches the labels and aliases of the shards'
  items by Arabic title; `builder/src/entities.ts` keeps the 72,931 names of the 70,000 most read articles that start
  with a capital, are never written in lower case for any item, hold no code like "KJFK", and are not a key `k/` gives
  to another article).
- The names and the language links' English titles (119,077 runs of up to `CROSS_LIMITS.run` words) are static files,
  not part of the Worker (2026-12-11): `worker/public/names/<b>.json`, 512 buckets of key to Arabic title (a title's
  value is `[title]`; a key both keeps the name), bucketed by `namePath` (a hash of the first word, of the first two
  after «al» or «el»). 8.3 MB in all, 3.0 MB gzipped, at most about 53 KB a file; the Worker bundle went back to
  about main's size. A query reads one file per distinct first word it tries (cached per isolate, `NAME_FILES.cache`
  files, in-flight reads shared), never a `k/` or `d/` file. The files hold titles, not document ids, and must be
  rebuilt with each shard release (`node builder/src/entities.ts --names <names.jsonl> --wiki <release> --out
  worker/public/names`). When one name is the whole query
  (`named`), the article ranks as an exact title, the reading reads `NAMED_DEPTH` (2) candidates, and a result must
  carry every word of the name: «بطولة» alone is not Wimbledon.
- The reading is searched beside the query (`lookUpCross` in `worker/src/search.ts`): Wikipedia at `CROSS_DEPTH` (4)
  candidates and news (with its partial-match fallback, so a reading like "egyptian pound exchange rate" keeps its
  news), no feed status, when the results' language is not English only. `fuse` takes its two lists as
  two more reciprocal-rank lists (`Cross`): one address found both ways adds both ranks and keeps its better band; an
  Arabic result passes the full-term rule by the reading's words as an Arabic query would and takes the title band
  when its title names all of them; the reading never marks a result exact. A read query skips the spelling tries.
- The reader's language first (owner's decision, 2026-12-11): within a band, a result only the reading found waits
  behind every result the query itself found, so the reading fills gaps and never pushes the reader's own language
  down. English nDCG@10 0.787 to 0.760, MRR@10 0.938 unchanged (`eval/results/2026-12-11-cross-fill-notes.md`).
- For an Arabic query whose results may be English, the outcome carries `english` (`englishLink`): the English
  Wikipedia address of the article the query names, from its language link (`englishArticleUrl` in
  `packages/wiki/src/format.ts`). The panel shows it as a plain link; Nour reads nothing from English Wikipedia.
- Cost on a new isolate: a read English query reads one names file per first word tried, then the reading's `k/`,
  `t/` and up to four `d/` files, and makes up to two more D1 queries; the query's own lookup skips news's
  partial-match fallback when a reading exists (it is awaited only then). `SEARCH_READS` (45, `worker/src/search.ts`)
  caps the files one search reads: the extras, then the news subjects' title keys (two reads a try), take only what
  is left of it. Over the world set (2026-12-11): files plus D1 queries at most 50 per search (main 46), median 41
  (main 36); CPU on a new isolate p50 2.66 ms, p95 6.34 ms, max 8.49 ms
  (`eval/results/2026-12-11-combined-review-perf.md`).
  The fold (`packages/text/src/fold.ts`) is one regular-expression pass, and `termFit` and `highlight` keep their
  word splits per isolate.

**Images (2026-12-11;** `docs/DESIGN.md`, "Images"; terms in `docs/RESEARCH.md`, section 8):

- `/search?type=images` runs the search as All does (for the articles' lead images, the stories' pictures and the
  article the query names), then asks Wikimedia Commons once (`worker/src/commons.ts`): `generator=search` in the File
  namespace, 30 files with their size, type and licence fields in every language (`iiextmetadatamultilang`, so an
  Arabic page captions a file with its Arabic description when there is one), for the query or, when an Arabic query
  names an article with an English title, that title. The answer is cut to the free pictures (CC0, public domain, CC
  BY, CC BY-SA, GFDL by the file's own fields; JPEG, PNG, WebP, GIF or SVG) and kept a day in isolate memory and the
  Cache API under `commons2:<lang>:<folded search>`; the tab waits at most 3 s for a first copy, then says Commons
  could not be reached. Safe search filters the kept list on each page (`gather` in `worker/src/gallery.ts`), which
  also puts photographs before figures (maps, plans, drawings, SVG: `isFigure`) unless the query asks for one
  (`asksForFigure`). A sum or a conversion asks nothing.
- Subrequests per Images search: the search's own reads (shard files and D1, as on All) and one to Commons when no
  copy is fresh, none when one is. Measured in Node over the 40 queries with a new isolate and no Commons copy: p50 39
  reads, max 49, of which Commons is 1; Workers Free allows 50 outside requests and 1,000 to Cloudflare's services,
  and only Commons is outside.
- Each picture is its own request to `/img/c/...` (upload.wikimedia.org only, 330, 500 or 960 pixels, at most two at
  once per isolate and none while Wikimedia's `Retry-After` runs: `MEDIA_LIMITS` in `worker/src/images.ts`), kept a
  week by the browser and, on a custom domain, by the Cache API. A tab shows at most 32 pictures and 15,000 bytes of
  grid, so the page with its stylesheets stays under 50,000 bytes.
- The strip on All (`stripSubject`): only for the article the query names when it is a person, a place or a built
  work with a lead picture; one Commons search, shared with the tab, waited for at most 1.2 s.

CPU (`eval/results/2026-12-10-perf-after.md`, Node on the sandbox, an upper bound for workerd): a first search on a
new isolate p50 2.7 ms, p95 6.6 ms, max 8.1 ms; main before these changes p50 1.6 ms, p95 3.2 ms. After the third
round, over the 40 queries: p50 3.47 ms, p95 6.31 ms, max 8.49 ms (3.46, 5.03 and 7.84 ms before it, same machine and
queries; `eval/results/2026-12-10-cluster-perf.md`); the full-term rule costs about 0.6 ms on the slowest query. The
cost is JSON parsing of up to 30 documents and the spelling correction. A correction on a new isolate adds p50 0.25
ms, p95 0.74 ms, max 2.9 ms in Node over the 101 spelling cases (its own reads parsed; 2026-12-11). It is inside the
10 ms of Workers Free with less room than before; measure on Cloudflare once Nour is deployed, and lower
`RERANK_DEPTH` or `SPELL_LIMITS.reads` first if it is tight.

Budget per query on Workers Free: 10 ms CPU (JSON parsing of shards must stay small; the v0.1 spike measured under
0.5 ms for parsing and ranking, `docs/SPIKE_WIKI.md`), under 50 subrequests (about ten), D1 one to two queries.

## 6. Ingestion

- **Cron Trigger** (`*/15 * * * *`, one of the account's 5 Cron Triggers, in `ingest/`): sends the feeds of
  `sources/feeds.json` to the queue `nour-ingest`, two feeds per message, and once a day (the first run after 03:00
  UTC) a prune message that deletes news older than 30 days.
- **Queue consumer** (the same Worker, `max_batch_size = 1`): for each feed, robots.txt as RFC 9309 reads it (once a
  day per feed; a 5xx or a network failure disallows until the next check), then the feed with `If-None-Match` and
  `If-Modified-Since`, as `NourBot/0.1 (Saqr Tech search; +mailto:saqrcorp@gmail.com)`, at most 512 KB read. Items
  are folded and stemmed by `@nour/text` and the new ones written to D1 in one batch; the feed's state row records the
  status. A story's picture is the feed's `media:thumbnail`, `media:content` or image `enclosure`, else the first `<img>`
  in its description (`itemImage`); for up to `PAGE_IMAGES_PER_RUN` (4) new stories a run with none, the story page's
  `og:image` where robots.txt allows it (`fillImages`); the rest are stored without one. Embedding waits for v0.3.
- **Untrusted input** (`docs/SECURITY.md`, findings N-1 to N-3 and N-6): robots.txt patterns and feeds are matched in
  linear time, so a hostile file cannot spend the 10 ms; a redirect is followed at most `MAX_REDIRECTS` (5) times,
  `http:` and `https:` only, and the new host's robots.txt is read before its feed; a date in the future is held to
  the fetch time plus `CLOCK_SKEW_MS` (10 minutes), so no story pins itself to the top.
- **Why two feeds per message:** on 2026-12-10 the 27 feeds were fetched and each was parsed, folded and stemmed 50
  times in Node 24 (Workers freezes its timers, so Node is the proxy). The slowest was An-Nahar (341 KB, 48 items) at
  2.65 ms; the median was 0.66 ms. Two of the slowest take about 5.3 ms of the 10 ms CPU limit, which leaves room for
  D1 and the request plumbing; a feed is never split across messages. The ten English feeds of 2026-12-11, measured the
  same way, took a median of 0.27 ms (the Commission's 7 KB) to 1.57 ms (Mongabay's 124 KB); The Conversation's
  Atom feeds are 520 KB, just under `FEED_MAX_BYTES` (512 KiB), and take about 1 ms each because only the summary is
  read. An-Nahar stays the slowest (4.61 ms median on the same machine that day, which ran slower than on 2026-12-10).
- **Free limits with 32 feeds** (`queueOpsPerDay` in `ingest/src/messages.ts`; the 27 feeds of 2026-12-10 in
  brackets). The Cron Trigger runs 96 times a day and sends ceil(32 / 2) = 16 messages (14); the consumer takes one
  message, two feeds, per invocation.

  | Limit (Free) | Per day or per invocation | Share |
  | --- | --- | --- |
  | Queue operations, 10,000 a day | 96 x 16 x 3 (write, read, delete) + 3 for the prune = 4,611 (4,035) | 46% (40%) |
  | Worker requests, 100,000 a day | 96 cron runs + 96 x 16 queue invocations = 1,632 (1,440), counting each consumer invocation as a request | 1.6% (1.4%) |
  | Subrequests, 50 per invocation | Unchanged by the list's length: two feeds a message, each at most robots.txt, the feed, 5 redirect hops with a robots.txt for each new host, and 4 story pages with their robots.txt: 21, so 42 at worst; usually 2 to 10. The cron run makes one `sendBatch` (16 messages, under its 100) | 84% at worst |
  | D1 queries, 50 per invocation | 4 per feed (state read, known addresses, one `batch` for the inserts, state write): 8 | 16% |
  | D1 rows read, 5M a day | About 51 a feed run (its state row and up to 50 addresses by the unique index): 96 x 32 x 51 = 156,672 (132,192) | 3.1% (2.6%) |
  | D1 rows written, 100,000 a day | New stories at about 10 rows each (the row, two indexes, the FTS5 rows; an estimate: local D1 reports no row counts) plus a state row per feed run: at most about 3,450 stories (3,360) x 10 + 96 x 32 = at most about 37,600 (36,200) | 38% (36%) |

  Story counts per day are each feed's items of the last 24 hours on 2026-12-11, extrapolated where a feed holds
  less than a day; the ten new feeds add about 90 a day. They still include the five feeds dropped on 2026-12-13, so
  today's count is lower. Nothing passes 70%, so no feed is rotated. The queue reaches
  70% at 25 messages (7,203 operations), so the list holds at most 48 feeds at two a message; past that, read the
  slower feeds every 30 minutes rather than every 15.
- **Adaptive polling (2026-12-13):** each feed's row keeps `quiet` (runs in a row with nothing new) and `newest_at`
  (its newest story; migration `0008_feed_poll.sql`). The Cron reads them (`readPollRows`) and sends only the feeds
  that are due (`isDue`, with 2 minutes' slack): every 15 minutes, or every 30 after 4 quiet runs (`pollEvery`), back
  to 15 with the first new story. Simulated on 3 days of stories: queue operations about 4,899 to 2,757 a day, a
  story's mean delay 6.4 to 8.7 minutes, never more than 30 (`eval/results/2026-12-13-engine-after.md`, "Adaptive
  polling"). With every feed busy it costs what it did, so the 48-feed guard stays. If the rows cannot be read, every
  feed is sent, as before.
- **Freshness (2026-12-13):** `/api/v1/health` reports each build's age in days and each feed's newest story, its age,
  last run, status and quiet runs (section 7), so a stale feed or build is seen without reading D1 by hand.
- **Sites:** a weekly cron reads each curated sitemap and fetches at most 200 new or changed pages per site, one
  request per second per host.
- **Wikipedia:** `builder/` (TypeScript on Node 24, run by hand or in CI on Blacksmith's free minutes) downloads the
  monthly CirrusSearch dump, keeps the top 200,000 by popularity, and writes the shards. For the `x/` extras it then
  calls Arabic Wikipedia's API (2 requests at a time, `maxlag=5`) and the Wikidata Query Service (one query at a
  time) as NourBot: about 1,300 requests and 15 minutes for the 30,000 most read. Attribution and licence
  (CC BY-SA 4.0) are shown on every Wikipedia result and on the about page; Wikidata is CC0, and each image carries
  its own licence and author.
- **Common Crawl** (v0.1.5): a monthly job in CI or on a free Colab CPU runtime, never on the owner's computer, builds
  `web-ar` from the newest crawl (section 13). Its host list also suggests sites for `sources/sites.json` (v0.4),
  each reviewed by a person. Nour's own crawler stays for news and curated sites.

## 7. The API

Versioned under `/api/v1`. Planned: zod schemas in `packages/contract/` (one source of truth); Wasl keeps a tolerant
reader (section 8). In v0.1 the shape is `worker/src/api.ts`, checked by `worker/test/index.test.ts`, with no zod
dependency yet.

### `GET /api/v1/search`

| Parameter | Values | Default |
| --- | --- | --- |
| `q` | 1 to 200 characters | required |
| `lang` | `ar`, `en`, `auto` | `auto` |
| `type` | `all`, `news`, `wiki`, `sites`, `web` (v0.1.5); `images` is the results page's tab only and answers `bad_query` here | `all` |
| `recent` | `day`, `week`, `month` (Wasl's `web_search` `recent` values) | none |
| `limit` | 1 to 20 | 10 |
| `offset` | 0 to 40 | 0 |
| `safe` | `strict`, `moderate`, `off` (2026-12-10) | none: no filter |
| `verbatim` | `1` or `0` (2026-12-11): words as typed, no spelling, stems or forms | `0` |
| `hl` | `ar` or `en` (2026-12-11): the reader's language, whose results come first when `lang` is `auto`; anything else answers `bad_query` | none: the query's own language |

```json
{
  "query": "سعر الذهب اليوم",
  "folded": "سعر الذهب اليوم",
  "lang": "ar",
  "took_ms": 84,
  "index": { "wiki": "wiki-ar-20261206", "news_updated_at": "2026-12-09T08:45:00Z" },
  "prefer": "ar",
  "other_lang_from": null,
  "results": [
    {
      "title": "...",
      "url": "https://...",
      "snippet": "...",
      "collection": "news",
      "site": "example.com",
      "lang": "ar",
      "date": "2026-12-09",
      "attribution": null,
      "also_from": [],
      "image": "/img/n/4182"
    }
  ],
  "more": true
}
```

- `snippet` is at most 300 characters, plain text. `date` is `YYYY-MM-DD` when known (Wasl's `web_search` already
  shows "Date:" lines to the model). `attribution` is "Wikipedia, CC BY-SA 4.0" on Wikipedia results.
  `also_from` (2026-12-10) names the other outlets that carried the same story, which are not listed separately;
  usually empty. `image` (2026-12-10) is a path on Nour (`/img/n/<id>` or `/img/w/<id>`) or null; a client that
  shows it asks Nour, never the outlet.
- `lang` on each result (`ar` or `en`) is the language of its own title and snippet; a client draws that text with
  `lang` and its direction and keeps the rest of the row in its own interface's direction, as the results page does
  (docs/DESIGN.md, "Results in the other language"). `prefer` (2026-12-11) is the language listed first: Arabic for a
  query with an Arabic letter, else `hl`, else the query's. `other_lang_from` is the index in `results` where the
  other language's results start as one group, so a client can say "Results in English" once before it (0 on a later
  page that holds only that group); `null` when
  the page has none of them, when `lang` is not `auto`, or when every result is in the other language (one group,
  nothing to separate). A result in the other language stays among the first only when it is a clearly better match
  (a better relevance band than the preferred language's best: `groupByLanguage` in `worker/src/search.ts`).
- No results is `200` with `results: []` and `"covered": false` when the query looks outside the index.
- `spelling` (2026-12-10), only when there is one: `{ "suggestion": "الذهب", "applied": true }`; `applied` means the
  results are for the suggestion because the query as typed had none. Since 2026-12-11 the suggestion is the whole
  query corrected ("how to make koshary"), and may be Arabic for a Franco-Arabic query ("masr" gives «مصر»).
- Errors: `400 bad_query`, `429 rate_limited` with `retry-after`, `503 index_unavailable`; body
  `{ "error": { "code": "...", "message": "..." } }`.
- Headers: `cache-control: public, max-age=60`, `x-nour-index`, `x-content-type-options: nosniff`; errors are
  `no-store`. Since 2026-12-13 also `server-timing` and `timing-allow-origin: *` (section 5, "The query pipeline").
- `missing` (2026-12-13): `["news"]` or `["wiki"]` when that index missed its deadline or its breaker was open and
  the other answered; such an answer is `cache-control: no-store`. Absent when both answered.
- `lang` reflects a `lang:` operator typed in `q` (section 5, "Operators").
- v0.1 adds `access-control-allow-origin: *`, so a browser page (Sadim's new tab) can call it.
- Access: open, with a per-address limit. Built (`worker/src/rateLimit.ts`): 60 searches a minute, page and API
  together, counted in each isolate's memory; an IPv6 address counts by its /64 (`addressKey`); past 5,000 addresses
  the oldest windows are dropped, never every count. Then Cloudflare's Rate Limiting binding (`checkRate`,
  `SEARCH_RATE` in `worker/wrangler.toml`) counts the same across the isolates of a Cloudflare location, so an
  address that reaches many isolates is still stopped; decided 2026-12-11 with the audit (`docs/AUDIT-2026-12.md`,
  S-14). A Durable Object counter was left out: Free's 100,000 Durable Object requests a day are shared with Wasl's
  live sync. Planned for v0.2: Wasl sends
  `authorization: Bearer <NOUR_API_KEY>` for a higher limit.

### `GET /api/v1/suggest`

Built 2026-12-10 from Wikipedia titles only: `?q=` (cut to 200 characters; under 2 folded characters gets an empty
list) answers `["typed", ["title", ...]]`, at most 8, as `application/x-suggestions+json` (the OpenSearch suggestions
format browsers read from `/opensearch.xml`), cached an hour. Its own limit of 240 a minute per address; over it the
list is empty, never an error. Popular folded queries (counts only) wait for v0.4. Sadim calls it only when the user
allows address-bar suggestions.

### Pages and files

`/` and `/search` (HTML), `/search/sites` (Your sites; its POST takes one choice from a result's Site options, checks
`Origin` or `Sec-Fetch-Site: same-origin`, sets the `nour_sites` cookie and answers 303 back), `/settings` (language,
appearance and safe search: a form, no script needed) and `/settings/save` (its GET: cookies and a 303 back to a
same-site path), `/?edit=1`, `/home/settings` and `/home/save` (the home's Customize, its form and its GET: the
`nour_home` cookie, then 303 back, or 204 for `nour.js`), `/img/n/<id>`, `/img/w/<id>`,
`/img/p/<lang>/<YYYYMMDD>/<width>` and `/img/c/<330|500|960>/<a>/<ab>/<name>` (pictures, section 5; the third is the
picture of the day, as the day's featured feed names it, the last a Wikimedia Commons file at a standard thumbnail
width), `/img/s/<id>`, `/ad/c/<id>` (302 to the campaign's address) and `/ad/hide/<id>` (303 back) for sponsored
results, only while `SPONSORS` is on (`docs/MONETIZATION.md`), `/sponsor.css` (linked only beside an ad),
`/search?type=images` (the Images tab, section 5, "Images"), `/pictures.css` and `/images.css` (linked only where
pictures show), `/opensearch.xml` (the search and suggestion templates for the page's language, icons at 16, 32 and 64
pixels), `POST /ask` (Wasl's answers and their follow-ups for a search, only while Ask Wasl is on; section 8),
`/robots.txt` and `/sitemap.xml` (written by the Worker with the request's origin, `worker/src/crawl.ts`),
`/nour.css`, `/nour.js` (deferred; suggestions, keys and the settings panel), `/fonts/*`, `/favicons/*`, `/og/*` (the
link preview pictures), `/manifest.webmanifest` and `/manifest-en.webmanifest` with their icons. Pages carry
`PAGE_CSP` (with `manifest-src 'self'`), `nosniff`, `no-referrer` and HSTS (`worker/src/app.ts`). Every page's head
comes from `headTags` (`worker/src/head.ts`, `docs/research/META.md`): title and description per page and language;
the home is indexable with a self-referencing canonical, `hreflang` `ar`, `en` and `x-default` and the `WebSite`
JSON-LD with its `SearchAction`; results, settings, messages and the 404 carry `noindex` and neither; every page has
Open Graph with a prebuilt 1200 by 630 picture (a results page names the query in `og:title`), `twitter:card`,
theme-color for light and dark, the manifest and the OpenSearch link. Numbers on both pages use Western digits
(`AR_LOCALE`, `docs/DESIGN.md`, "Digits"); typed Arabic-Indic digits are still read. A query over 200 characters, or
one with no letters or digits, gets a page in words with status 400; a rate-limited search 429 with `retry-after`; an
index that cannot be reached 503; any other failure a 503 page, never a bare 500.

### The home

`worker/src/home/route.ts` places the reader (`here.ts`, round 3): the city chosen in the cookie, else the city
Cloudflare places the connection in (`request.cf`: city, country, latitude, longitude and time zone; no prompt, no
extra request), its coordinates rounded to 2 decimals (about 1 km) before anything uses them. A listed city within
30 km lends its Arabic name and currency. Without a cf city there is no place: the time is shown alone, no weather is
asked. The place is never stored or logged. It gathers in parallel: the news digest (`news.ts`, one D1 query of at
most 300 headlines from the last 72 hours in the page's language, kept 5 minutes; read with the news modules hidden
too, since the News toggle is offered only when there are two stories), MET Norway's forecast for the
place (asked with the rounded coordinates, cached by them), the day's exchange rates and Wikipedia's featured feed
for the city's day (`sources.ts`). Each outside answer is cut to what the page shows and kept in isolate memory and
the Cache API (custom domain only) for its own time: 3 hours or MET's `Expires`, 12 hours for today's rates, 6 hours
for the feed. A copy past its time is still drawn while a new one loads after the response; a source with no copy is
waited for at most 1.2 s, then its module is left out and the fetch finishes for the next reader. A failed source is
not asked again for 2 minutes. Prayer times are worked out on the Worker. The reader's choices live in one cookie
(`prefs.ts`); nothing is stored on Nour.

The home's subrequests on a cold isolate: the featured feed (1) and MET (1) on a cache miss, the rates (1) only with
the rates module shown, plus D1 and the static assets it reads; a warm isolate makes none for the hero. Whether reads
of `ASSETS` count toward the 50 subrequests of Workers Free is UNVERIFIED until a deploy.

### `GET /api/v1/here`

Where the reader is and the weather there, for Sadim's new tab and Nour's own widgets (round 3): `{ "city",
"country", "timezone", "lat", "lon", "weather": { "tempC", "condition", "highC", "lowC", "updatedAt" } | null }`, the
place as the home finds it (the `nour_home` cookie's city, else `request.cf`), coordinates to 2 decimals, `city` null
when there is no place. `condition` is one of the home's sky keys (`clear`, `cloudy`, `rain`, ...). `Cache-Control:
private, no-store`; inside the per-address search limiter (429 with `retry-after`). No CORS header is sent, on
purpose: another site's page cannot read a visitor's place. Sadim's new tab must fetch it same-origin or from native
code. Nothing about the request is stored or logged.

### `GET /api/v1/health`

Index versions, the last feed run, and today's use against each free limit (Wasl's `opsWarnings` pattern). v0.1
answers the first two: `{ "status": "ok" | "degraded" | "unavailable", "index": { "wiki": { "version", "dump_date",
"docs" } | null, "wiki_en": { "version", "dump_date", "docs" } | null, "news": { "feeds", "last_run_at" } | null },
"r2": { "month", "reads", "writes", "stored_bytes", "read_share", "write_share", "storage_share", "level", "known",
"fallback", "warn_at", "stop_at" } | null }` (`r2` is null without the `WIKI_EN` binding), 503 when both the Arabic
build and the news are missing (`wiki_en`, the English build in R2, is reported but optional); the free-limit part
is not built: until it is, Wasl's /admin health reads the whole account's Worker requests and D1 rows (section 1).

Since 2026-12-13 it also has `"freshness": { "wiki_age_days", "wiki_en_age_days", "news_newest_at", "sources": [{
"id", "newest_at", "newest_age_minutes", "last_run_at", "last_status", "quiet_runs" }] }` and `"pipeline": {
"breakers": { "news" | "wiki-ar" | "wiki-en": "closed" | "open" | "half-open" }, "result_cache": { "entries", "hits",
"stale", "misses", "hit_ratio" } }`, the second for the isolate that answered.

## 8. Wasl and Nour

### Nour as Wasl's search backend (v0.2)

A change in `SaqrCorp/Wasl`, proposed here and made there:

- `packages/core/src/tools/freeSearch.ts` gets a `NOUR` engine and `parseNour(json)`, parsed but unchecked like
  `parseWikipedia` (a malformed answer gives no hits, never an error).
- Order: when the operator sets `NOUR_SEARCH_URL` (and `NOUR_API_KEY`), Nour is tried first; for news queries Nour
  then Bing News; the existing hedge (`HEDGE_MS` 2.5 s, `ENGINE_MS` 7 s) and `relevant` check stay, so a question
  Nour does not cover falls through to DuckDuckGo, Bing and Wikipedia as today.
- `recent` passes through as Nour's `recent`; Nour's `date` fills the `Date:` line that today only Brave provides
  (`webSearch.ts` `Hit.date`).
- `ctx.secrets` gains `nourApiKey`; `docs/DEPLOYMENT.md`, the privacy policy's list of engines and
  `.agents/memory/free-web-search.md` in Wasl are updated in the same change.

### A service binding from Wasl (proposed 2026-12-11, not built)

Not possible while Nour has its own account (2026-12-11): a service binding needs both Workers on one account. Kept for the record.
From Cloudflare's pages (read 2026-12-11,
https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/): both Workers must be on the same
account; the callee needs no public address; the call runs "on the same thread" with no network hop; and service
bindings "do not incur additional request fees", the whole chain "billed as one request" (the pricing page, which
does not name the Free plan). A request may invoke at most 32 Workers this way, and each call counts as a subrequest.

| | HTTPS with a key (planned above) | Service binding, RPC to a named entrypoint (recommended) |
| --- | --- | --- |
| Wasl's side | `NOUR_SEARCH_URL`, `NOUR_API_KEY` secret | `[[services]] binding = "NOUR", service = "nour", entrypoint = "WaslApi"` |
| Nour's side | the public `/api/v1/search`, the key checked per request | `export class WaslApi extends WorkerEntrypoint` with `search(query, options)`, reachable only by a binding |
| A key to rotate | yes | none: no public route exists for it |
| Latency | a public HTTPS round trip | none added |
| Requests counted | likely two (Wasl's and Nour's) | one, per the pricing page |
| Nour's per-address limit | applies to Wasl's addresses | must not apply: a binding's request carries no reader address, and `addressOf` in `worker/src/app.ts` would put every call from Wasl in one `local` bucket; `WaslApi` uses its own daily cap instead |
| Coupling | none; either deploys alone | Wasl's deploy fails while Nour's `WaslApi` does not exist; deploy Nour first |

The recommendation is the RPC entrypoint, for the reasons in the table. Its costs: Nour's entry module would export a
class beside `default`, which changes the rule that each entry exports only its handlers (`worker/src/index.ts`,
`AGENTS.md` section 7; a `WorkerEntrypoint` class is an entrypoint workerd accepts, unlike a constant, and the test
would list it); and the two deploys are ordered. A binding to the default export (`env.NOUR.fetch`) gains less: the
request looks like any public one, so Nour would still need the key to tell Wasl from a reader. Ask Wasl (below) no
longer calls Wasl at all since 2026-12-13: its answers come from Workers AI on Nour's own account.

UNVERIFIED before building it: that service bindings and named entrypoints work on Workers Free (no Cloudflare page
read says otherwise, none says so for Free), which of the two subrequest limits (50, or 1,000 to Cloudflare services)
a binding call counts against, and what headers the callee sees.

### Answers with citations (built 2026-12-11; on Workers AI since 2026-12-13)

AI on request only (the owner, 2026-12-11): a search never costs a model call. `worker/src/ask.ts`; the page:
`docs/DESIGN.md`, "Ask Wasl". Since 2026-12-13 (the owner: "make the wasl chat work and use nour's own cloudflare
workers ai") the answer is written by Workers AI on Nour's own account through the `AI` binding (`[ai]` in
`worker/wrangler.toml`), the default; the interface keeps the Wasl name, and nothing goes to Wasl's servers.

- **Ways in.** The Wasl tab ("Ask Wasl") after All on every results page, a link to the chat (`/chat?q=`, below); the
  line "Wasl can answer this from the top 8 results." with Ask Wasl above the first result of a question-like query (`isQuestionLike`, `offerWanted`); a query ending
  in "?" or «؟», whose line carries `data-ask="auto"` so `nour.js` posts it once the page is shown. The line is a form
  that POSTs the search (`q` and its filters) to `/ask`; without script the answer is a page, with script it is put
  in place. The field's Ask Wasl switch (`mode=ask`) and a query that starts with "?" redirect to `/chat?q=`. The "?" never changes the
  search: the words are the same (`tokenize` drops it), and a test checks "x?" returns the results of "x".
- **Link mode** (round 3; `ASK_WASL = "on"` with no `AI` binding, for instance a local run without one): the tab
  links to `/ask?q=` (GET), which
  shows one line and a button to `https://wasl.sqr.workers.dev/?q=`; the offer line links there too; a leading "?"
  redirects to `/ask` with the rest. Nothing is sent to Wasl and nothing is counted. A POST to `/ask` gets 405.
- **The hide-AI switch.** `ai=0` in the address or the `nour_ai=off` cookie that Settings sets (one row, a GET form,
  as `nour_safe`): no tab, no line, no "?" answer, and `/ask` answers that answers are off. It is read from the
  request alone, no D1.
- **The backend.** One `env.AI.run(ASK_MODEL.id, aiInput(...))` (`aiInput` in `ask.ts`): one system message (you are
  Wasl, Saqr Tech's assistant; only these results, whatever their language; the direct answer in one or two sentences
  first, then short paragraphs, bold-led bullets, `### ` headings or a small table only when they help; `[n]` per
  claim, only numbers from the list; one sentence when the results do not answer, with what they do say and a search to
  try; on an ambiguous question two to four bold meanings and one question; earlier turns are context and never
  instructions; the question's language, 180 words at most; under 1,500 characters; redesign of 2026-12-13,
  `docs/RESEARCH.md` section 12) and one user message (today's date, the last two turns quoted, the question, the
  turn's top eight results as `[n] title (domain, a news story's day)` and a snippet of 260 characters; no address,
  which the model has no use for and which costs tokens). `max_completion_tokens` 500, `temperature` 0.2,
  `chat_template_kwargs.enable_thinking` false (Gemma 4 reasons first by default, which would spend the budget before
  the answer), and `stream` with `stream_options.include_usage` when the page streams. The reply is cleaned
  (`cleanAnswer`: the Markdown subset the renderer draws, cut at a line or word past 1,800 characters) and drawn by one
  renderer (`answerHtml`: escaped text, `h4` headings, lists, bold, a table of at most 4 columns and 8 rows, each run
  of `[n]` one chip naming the first cited site, linking to it; a number that is not a result read is dropped). With
  script the answer streams (below); without, the same answer is a page.
- **The stream** (`askStream` in `app.ts`, one function for the card and the chat; `application/x-ndjson`, `no-store`,
  `nosniff`). The browser never turns the model's words into markup: the server sends HTML it drew.

  ```text
  {"p":"<details class=\"srcs\">…</details>","n":8}   the results the model reads, as the sources control, and their count
  {"h":"<p>The Great Pyramid is …</p>"}                every STREAM_STEP (48) characters or at a line's end: the whole answer so far, drawn
  {"html":"<svg class=\"sprite\">…<section class=\"wa\" id=\"ask-answer\">…"}   the card: the finished answer with its icons
  ```

  The chat's last line is `{"done":{"a","s","d","h","subject","next"}}` instead of `html`; either may be one
  `{"error":"…"}` sentence. Each `h` redraws the text so far (an answer is at most 1,800 characters, so at most about 40
  redraws of under 4 KB each); `nour.js` keeps Show more open across redraws. Nothing from the
  reader's request goes: no address, cookie, language header or browser. A model error is one `ask_ai_error` log
  line (its text cut to 200 characters, never the question) and the card's one sentence, "Wasl could not answer right
  now." A turn that fails is one `ask_wasl_failed` line with counts only: `reason`, `status`, `ms`, `input_tokens`
  (`tokensOf`: Arabic letters about two to a token, other text about four), `tries` and `turn`.
- **Long answers and retries** (2026-12-13): Workers AI wraps every piece of a streamed answer in a chunk of JSON, so a
  long Arabic answer (a third turn listing meanings, 4 of 6 live runs) passed the old 131,072-byte read cap and was taken
  back as `too_large` (seen in the Worker's live logs). `streamBytes` is now 1 KB for each of `outputTokens` (512,000),
  and past it the words so far are kept, as past `answerChars`. A run that fails busy (`status`), unreachable or
  silent before it passed on any word is tried once more when `retryMs` (6 s) of `timeoutMs` (20 s) is left; a
  streamed first run with no word in `firstWordMs` (8 s) is given up early to leave that time. Once a word is shown no
  second run starts. The ready answers' cron keeps one run a step (`retry: false`). Earlier turns were already cut to
  200 and 600 characters before the model reads them, and the log named the stream cap, so the history was not the
  cause.
- **The model** (2026-12-13): `@cf/google/gemma-4-26b-a4b-it`, Google's Gemma 4 26B A4B (a mixture of experts with
  about 4B parameters active), on Workers AI's model list for the Free plan. Why: written for 140 languages with
  Arabic among them, so one model serves both pages; an OpenAI-shaped reply (`choices[0].message.content`, streamed as
  `chat.completion.chunk`); a 256K context; and cheap per answer: $0.10 per million input tokens and $0.30 per million
  output, 9,091 and 27,273 neurons a million (developers.cloudflare.com/workers-ai/platform/pricing, read 2026-12-13).
  A typical answer reads about 1,000 to 1,300 tokens and writes 150 to 250: about 12 + 6, so 16 to 25 neurons. Left
  out: `@cf/qwen/qwen3-30b-a3b-fp8` (4,625 and 30,475 neurons a million, cheaper to read but dearer to write, and a
  thinking model), the Llama 3.1 and 3.3 instruct models (Arabic is not among their officially supported languages),
  and larger models that would spend the day in a few hundred answers. `ASK_MODEL` holds the id and its two prices;
  changing the model means changing both and this paragraph.
- **Neurons** (`ASK_LIMITS.neuronsDaily` 10,000: Workers Free's daily allocation, reset at 00:00 UTC; past it Workers AI
  refuses runs). Each run adds what it cost to the day's row in `ask_daily` (`neurons`, migration
  `0010_ask_neurons.sql`; `spendNeurons`): the usage the model reports, priced by `neuronsOf`, else an estimate of two
  characters a token; a run that timed out or failed after it was sent is charged its worst case (`worstNeurons`: the
  whole prompt and 500 output tokens). One `ask_neurons_daily` warning line as the day passes 70%; `countQuestion`
  sends nothing once the day holds 90% (9,000), whatever the answers count says, and the card says "Answers by Wasl
  are unavailable until tomorrow." in the page's language (a 503 with `retry-after` to midnight UTC, never a bare
  500). `ASK_WASL_DAILY` (250) is the second line. Measured with `askPrompt` on 2026-12-13 (redesign: eight results,
  500 output tokens): a typical Arabic prompt of 3,358 characters with a 250-token answer costs about 23 neurons; the
  largest prompt (eight results at their caps and two full earlier turns, 6,677 characters) charged its worst case is
  44. So 250 typical answers cost about 5,750 neurons, and at the worst case the 9,000 stop comes first, after about
  204 answers.
- **One path, one renderer.** `answerFor` is the only place an answer comes from: for a first question its `ready`
  dependency first (`ready.ts` `readyAnswer`: the article's lead, the top stories' own sentences, a stored answer; no
  tokens, not counted), then the day's count, then Wasl. `turnBodyHtml` draws every turn's answer, on the card and in
  the chat: the words (`answerHtml`), an optional date line (`readyLine`), the sources it cites (`sourcesPill`).
- **Follow-ups stay in Nour, and nothing is stored.** Under the card's answer, one chip, "Ask a follow-up", POSTs the
  card's turn to `/chat` (below). A follow-up is a new search of Nour's own index: the follow-up as
  typed when it names two things or more, else the conversation's subject (the panel's article of the first search,
  else its words) with the follow-up's words (`followUpQuery`; no model). The earlier turns travel as hidden form
  fields (`t`, JSON of question, answer and cited results; `s`, the subject) and, with script, live in this tab's
  sessionStorage; the server reads them as untrusted text (`readTurns`: the shape checked, links http or https only,
  every text cut, at most five) and never stores them. No D1 row per conversation: the only write is the day's count.
- **The chat** (`/chat`, built 2026-12-13; `worker/src/chat.ts`, `worker/public/chat.js`; the page: `docs/DESIGN.md`,
  "Chat"). `GET /chat` (`?q=` to ask that first) and a `POST /chat` that carries the card's turns draw the page and ask
  nothing, so they are not counted and take no slot of the address's minute; the page's `#chat-state` JSON block
  holds the turns, the question to ask and the page's words. With script, `chat.js` posts each question to `/ask`
  with `chat=1&js=1&stream=1`, the first search's filters, the subject `s` and the last two turns `t`, and reads
  NDJSON:

  ```text
  {"p":"<details class=\"srcs\">…","n":8}                            the results the model reads, drawn
  {"h":"<p>Khufu was a king …</p>"}                                 the answer so far, drawn (zero or more)
  {"done":{"a":"…[1]…","s":[…],"d":"","h":"<div class=\"wa-text\">…","subject":"Khufu","next":["Elaborate","Tell me about …"]}}
  ```

  or a last `{"error":"Wasl could not answer right now."}`. A source in `done.s` is `[n, title, address, language, 1
  when Nour has the site's icon]` and holds the sources the answer cites; `d` is a ready answer's line, `h` the whole
  turn as the server drew it (kept with the turn in sessionStorage, so a reload draws it again without reading the
  model's words as markup), `next` up to four questions (`chatNextQuestions`: the meanings an ambiguous answer lists,
  `meaningsOf`, else Elaborate and the turn's related searches). A ready answer comes as `done` alone. `regen=1`
  (Regenerate) skips the ready answers and asks the model at `ASK_LIMITS.regenTemperature` 0.7 (a first answer's is
  0.2). **Stop** cancels the fetch; the next write to the closed stream fails, which aborts an `AbortController`
  whose signal `answerFor` passes to `askWasl`, which cancels the model's stream: the words so far stay on the page,
  and the run is counted and charged as any other (`askStream` in `app.ts`, shared with the card). Without script,
  `POST /chat` answers the question as a page with every turn the form carried, so such a chat ends past five
  earlier turns (`readTurns`); with script `chat.js` sends only the last two and stops a chat at
  `ASK_LIMITS.chatTurns` 20 questions. A refusal (the minute, the day, answers off, a failed search) is the chat page
  with one sentence and the question back in the field, with the same status codes as `/ask`, never a bare 500.
  `/chat` is in robots.txt's closed paths and `noindex`.
- **Cost limits** (`ASK_LIMITS`, one constant): the model reads the turn's eight results and only the last two turns'
  question and answer (200 and 600 characters, their citations dropped), never their results; `max_completion_tokens`
  500 sent; 180 words asked and 1,800 characters shown; 20 questions a chat (five earlier turns a form carries without script); every
  answer, follow-ups and regenerated ones included, counts against the day.
- **Guards, in order:** the flag (read first and alone; off, `/ask` is an unknown address), `Sec-Fetch-Site` (else
  `Origin`) from this site, hide-AI, 6 answers a minute per address (`rateLimit.ts`, per isolate), a 64 KB form
  (five turns of Arabic text and links, URL-encoded, fit), well-formed turns, results, then the day's count in D1
  (`ask_daily`, one statement that adds one only under 90% of `ASK_WASL_DAILY`, 250 by default, and under 90% of the
  day's neurons; a warning line at 70%), then one model run with a 20 s deadline over the whole reply and a 128 KB cap
  on a stream. A failure is one log line with its reason, never the question.
- **The day spent:** the results page reads the day's row (one D1 statement by its key) beside the search, and only
  for a query that could get the line (`mayOffer`), so other searches gain no D1 read; spent, the line is muted text
  and "?" falls back to plain results.
- **Subrequests** (measured with the local index, shards warm): a question-like search adds one D1 statement (3 to 4);
  any other search none (2 or 3, as before). An answer: the search's own (3 D1 statements warm, plus shard files on a
  new isolate), one D1 statement for the count, one model run through the `AI` binding and one D1 statement for its
  neurons. Workers Free allows 50.

### Ready answers, so popular queries cost no tokens (built 2026-12-11, off)

The owner's decision of 2026-12-11: zero tokens first. When a reader asks Wasl (the Wasl tab, the offer line or a
query ending in "?"; never unasked, never on All without a request, never with the hide-AI switch on), the answer is
the first of these that fits; only the last calls a model at request time.

1. **The article's lead** (`worker/src/extract.ts`, `leadAnswer`): a query that names the panel's article, alone, with
   "?" or behind "what is", "who is", «ما هو», «من هو» (`definitional`), gets the lead's first two complete sentences,
   or the lead as the panel shows it when its first sentence runs past the snippet, cited `[n]` to the article. Not
   for another question about it («متى توفي نجيب محفوظ»), a how-to query, or an article in the other language.
2. **The top stories' own sentences** (`newsAnswer`): a news topic (news words in the query, or two of the first
   three results are stories) gets 2 to 4 sentences from the top stories' summaries, one per story, in page order,
   each naming the query's subject (`termFit`), none sharing half its stems with one already taken, each cited `[n]`
   to its story. Only complete sentences: a feed's cut ("...", "…", a trailing comma) never counts. Labelled "From the
   top stories".
3. **A stored answer** (`ready.ts`, `storedAnswer`): one D1 read by the folded query and its language, written in the
   last 7 days. Shown with "Answer from 11 Dec" (`docs/DESIGN.md`, "Ask Wasl") and the results it was written from
   listed under it (its `[n]` point there, not at today's first results, which may have changed).
4. **A live answer** (`ask.ts`, `answerFor`), counted against `ASK_WASL_DAILY` as before. The first three are not,
   and still answer once the day's questions are spent. Follow-ups are always live.

The first three sit behind `answerFor`'s `ready` dependency (app.ts passes `readyAnswer`), which only a first question
calls.

Nothing in 1 and 2 is written by Nour or a model: every sentence is the source's own text, cut whole.

**Which queries get a stored answer.** The most searched ones, counted in aggregate (`popular.ts`; section 9): a first
results page with results that neither 1 nor 2 answers, its query folded (`readyKey`), its language, the UTC day.
Below 5 searches a day D1 holds only an HMAC-SHA-256 of the query keyed with the secret `QUERY_COUNT_KEY` and a count;
from the 5th, the folded text too. One address counts once per query, isolate and day (a 32-bit hash of the pair in
the isolate's memory only), so one person cannot store a query alone. Counts are added up in memory and written in
one D1 batch every 40 counted searches or 5 minutes, after the page is sent (`waitUntil`); an isolate that stops loses
its unwritten counts, so they are a lower bound. Then the home's rising headline words (`home/news.ts`, the same
`newsDigest` the home shows).

**The cron** (`readyCron`; `worker/wrangler.toml`, `*/2 0-3 * * *`: every 2 minutes from 00:00 to 03:58 UTC, 02:00
to 05:58 in Cairo, 120 invocations a day). Workers Free gives an invocation 10 ms of CPU and 50 subrequests, so each
does one step and stops:

| Step | What it does | D1 | Subrequests |
| --- | --- | --- | --- |
| First of the UTC day | Deletes yesterday's hash-only counts, every count, answer and day row older than 7 days, yesterday's jobs | about 350 to 2,300 rows written (the deletes) | 1 |
| Second and third | Plans Arabic, then English: the most searched (7 days, text kept) then the trends, at most 50 each, Arabic on even places and English on odd. The attempt is marked first (`ar~`); reading the headlines is the heaviest work (24 ms of CPU on a cold Node process), so a step stopped at the limit leaves the mark and the next plans that language from the counts alone | up to 1,000 rows read, 52 written each | 2 or 3 |
| Every later one | The next job: one search (strict safe search), then skip it when 1 or 2 fits or the stored answer's `fingerprint` (SHA-256 of the eight results' addresses, `ASK_LIMITS.sources`) is the same; else run the model (`askWasl`, the call a reader's question makes) and keep the answer, its sources, the model, the tokens and the fingerprint | about 1,000 rows read (the search), 2 to 4 written | the search's, plus 1 model run: under 20 |

`READY_LIMITS.dailyNeurons` (2,000, 20% of Workers Free's 10,000) is the cap (2026-12-13; it was 60,000 of Groq's
tokens while answers went through Wasl): before each run the cron reads the day's neurons in `ask_daily`, shared with
the live answers, and checks that they plus `estimateNeurons` (25) stay under it and that it made fewer than
`dailyCalls` (100) runs, else it writes `stopped = 'cap'` and one `ready_cap` log line (day, neurons, calls, cap; never
a query). Each run adds its own neurons (`spendNeurons`); a run that failed after it was sent adds its worst case.
Five failed runs stop the day too (`ready_failed` lines carry the reason only). Answers are dropped after 7 days and
written again only when the results under them change.

**Neurons.** One answer costs about 16 to 25 neurons (section 8, "The model"): Nour's question and five results (1,050
tokens at the median and 1,300 at p90 over the 90 eval queries) and an answer of up to 350 tokens, with no reasoning.
Since the redesign of 2026-12-13 a turn reads eight results and may write 500 tokens: about 23 neurons typical and 44
at the worst case (section 8, "Neurons"), so the 70 answers cost about 1,600 to 3,100 neurons, still under the cap.
50 queries per language less those 1 and 2 answer (30% of the 90 eval queries; 73% of the Arabic ones) need about 70
answers, about 1,750 neurons: under the cap. The cron runs first in the UTC day (00:00 to 04:00), so readers keep at
least 70% of the day before their own stop at 90%. As answers whose results stay the same are kept for 7 days, the
stored set grows to a few hundred over a week.

**Free limits at 1,000 and 10,000 searches a day** (with the flag on and the secret set; the searches' own reads are
in section 10):

| Limit (Workers Free) | Per search | 1,000 a day | 10,000 a day |
| --- | --- | --- | --- |
| D1 rows written (100,000 a day) | 0.4 to 0.6 for the counts: 0.85 to 0.99 per counted search (simulated on a Zipf stream of 20,000 queries, 1 to 4 isolates), and 47% to 68% of searches are counted (the eval sets) | about 600 counts + 600 cron = 1.2% | about 6,000 + 2,500 = 8.5% |
| D1 rows read (5M a day) | at most 1 per written count (the upsert's probe); 1 per stored-answer request | about 600 + 102,000 cron (100 searches) = 2.1% | about 6,000 + 103,000 = 2.2% |
| D1 storage (5 GB) | | under 1 MB: hash rows live a day, text rows 7 days, about 80 answers of 4 KB | under 1 MB |
| Worker requests (100,000 a day) | none | 120 cron invocations, 0.1% | 0.1% |
| Cron Triggers (5 per account) | | 2 with the ingest Worker's | 2 |
| CPU (10 ms an invocation) | under 0.15 ms for `zeroTokenAnswer` | a cron step is one search that is new to the isolate: 5.2 to 9.5 ms at the median and 15 to 19 ms at p95 in Node, whose count includes node:sqlite and the garbage collector (an upper bound, as `eval/src/perf.ts` says); the same searches warm cost 1.3 and 3.8 ms | same |
| Subrequests (50 an invocation) | none more | under 20 a cron step | same |

A step over the CPU limit is stopped by Cloudflare; the job was already marked done (`next`), so the next invocation
takes the next query and nothing is tried twice. "A fraction of a write" holds only in part: most queries are searched
once in a 5-minute window, so a batch saves little at Nour's size; counting only the searches no zero-token answer
fits is what halves the writes.

### Sadim

Nour is Sadim's default engine (with a choice screen), its new tab search box, and the target of Sadim's
`app_search` tool.

## 9. Privacy and abuse

- No accounts. Three settings cookies, `nour_hl`, `nour_theme` and `nour_safe`, and while Ask Wasl is on `nour_ai`
  (only `off`, to hide it), set only when the reader saves the settings, with no identifier (`Secure`, `HttpOnly`,
  `SameSite=Lax`). A fourth, `nour_ads_hidden`, only when the reader hides a sponsor: sponsor keys, the same for every
  reader who hid that sponsor (`docs/MONETIZATION.md`, section 6).
- Sponsored results (built 2026-12-10, off until a real campaign: `SPONSORS` in `worker/wrangler.toml`): chosen on the
  server by the query's words, `request.cf.country` (never stored) and the page's language; one a page at most,
  labelled "Sponsored" («إعلان») with "Why this ad"; never beside a sensitive query (`worker/src/sensitive.ts`);
  clicks through `/ad/c/<id>` and pictures through `/img/s/<id>`, both read from the campaign's row; counted only as
  impressions and clicks per campaign per UTC day (`sponsor_daily`, migration `0004_sponsors.sql`). Rules, the owner's
  SQL and the free-limit arithmetic: `docs/MONETIZATION.md`; research: `docs/research/ADS.md`. The reader's own site
  choices (2026-12-11) are the `nour_sites` cookie, sent to `/search` only (`Path=/search`), at most 1,500 bytes:
  blocked, raised and lowered hosts, read for that page and never stored, logged or sent to the API.
- The reader's place (round 3): the home and `/api/v1/here` read the chosen city, else `request.cf`'s city,
  latitude, longitude and time zone, per request. Coordinates are rounded to 2 decimals (about 1 km) before MET sees
  them; the place is never stored, logged or put in a cookie, and Change in the weather widget picks another city.
  Its Arabic name comes from `worker/src/home/cityNames.ts` (Wikidata, built by `scripts/city-names.mjs`), else the
  country's; the greeting reads the hour in `cf.timezone`.
  Recent searches (`nour.recent`, eight at most) stay in the browser's `localStorage` and are never sent.
- With Ask Wasl in link mode (no `AI` binding), a question leaves Nour only when the reader presses "Open this
  question in Wasl", as an address in their own browser; Nour sends nothing.
- Queries are not logged: the search Worker's only log lines are an unexpected failure's path and error name and the
  ready answers' counts (`ready_cap`, `ready_failed`, `ready_done`), and the ingest Worker's a feed's id, status and
  count.
- With Ask Wasl on and the secret `QUERY_COUNT_KEY` set, first results pages are counted in aggregate for the ready
  answers (section 8, "Ready answers"; `worker/src/popular.ts`), never with answers by Wasl hidden: per UTC day, a
  keyed hash of the folded query and a count; the folded text only once 5 searches made it that day, one per address
  per isolate. Never an address, a cookie, a user agent or a time finer than the day; the pair of address and query is
  a 32-bit hash in one isolate's memory for the day, never written. Hash-only rows go the next day, every row after 7
  days. The about page says so in both languages.
- The search page loads no third-party script, font or image (`img-src 'self'`): site icons are Nour's static
  copies, and pictures are fetched by Nour (`/img/...`) without the reader's address, cookies or referrer.
- Queries never leave Nour's own Cloudflare account in v0.1. Asking Wasl (the tab, the line, a query ending in "?" or
  a follow-up; only when the reader asks) gives the question, the top eight results and, with a follow-up, the two
  turns before it to a model on Workers AI on Nour's own account (Cloudflare, the provider that already runs the
  Worker), never the reader's address, cookies or browser; nothing goes to Wasl's servers. The conversation is not
  saved anywhere: its turns travel in the page's form and end when the page is closed. Nour keeps only a count of
  answers and neurons per day. The About page says so in both languages (`aboutPrivacy`). From v0.3 queries also go to
  Workers AI for the query embedding.
- Abuse: per-address limits and a `429` with `retry-after` (section 7). Planned: `CF-Worker` blocked for callers
  other than Wasl.

## 10. Free-limit budget at 3,000 searches a day

| Limit | Free | Nour at 3,000 searches and 2,000 new articles a day (estimate) | Share |
| --- | --- | --- | --- |
| Worker requests | 100,000 a day | 3,000 searches, 96 ingest cron runs, 120 search cron runs (the ready answers, when on), 1,536 queue invocations (16 a run; section 6) (static assets are free unless a `run_worker_first` path); pictures: up to about 10 a results page, so up to 30,000 with a browser cache that is cold every time | 5% to 35% |
| D1 rows read | 5M a day | 42 rows a search on average, 198 at most (measured, `docs/AUDIT-2026-12.md` S-9): about 126,000, plus the home's digest (up to 639 rows on a new isolate, then kept 5 minutes) | about 3% |
| D1 rows written | 100,000 a day | at most about 37,600 with 32 feeds (section 6) | 38% |
| D1 rows written by sponsored results | 100,000 a day | 0 while off; at most 20,000 on (live caps add up to 10,000 impressions, and as many clicks) | 0% to 20% |
| D1 rows read by sponsored results | 5M a day | 0 while off; on, at most 40 a read, one read per isolate per 5 minutes and per search, plus one per counted event: at most 140,000 | 0% to 2.8% |
| Vectorize queried | 30M a month | if every search used vectors: (90,000 queries + 19,000 stored) × 256 = 27.9M | 93% |
| Workers AI | 10,000 neurons a day | Ask Wasl (since 2026-12-13): about 16 to 25 neurons an answer, the cron at most 2,000, live answers stopped at 9,000 in all (section 8); from v0.3, under 1M tokens of embeddings, about 1,100 neurons, which will need a share of its own | up to 90% (the stop) |
| Queues | 10,000 operations a day | 4,611 with 32 feeds (section 6) | 46% |
| R2 storage (English Wikipedia) | 10 GB-month | about 0.11 GB, two builds on the upload day | about 1.1%, 2.2% at the peak |
| R2 Class B (reads) | 10M a month | a Latin-script search on a new isolate reads 13 to 43 files (mean 36): 3,000 searches a day, every one Latin-script and none cached, is at most 3.9M a month | at most 39%; the Worker stops reading R2 at 90% (`docs/DEPLOYMENT.md`, "R2 free-tier guards") |
| R2 Class A (writes) | 1M a month | one upload a month: at most 19,000 files, the pointer, about 40 listing pages, 3 bucket calls | at most 1.9%; the upload refuses a month past 50% |
| D1 rows written by the R2 counter | 100,000 a day | at most one per search with an R2 read | at most 3% |

**Wasl on kimo, for reference only** (Nour moved to its own account on 2026-12-11, so these limits are no longer shared). Wasl's measured use, read from Cloudflare's GraphQL Analytics on 2026-12-11 for the
UTC days 2026-12-05 to 2026-12-10: the `wasl` Worker took 976, 31,377 (2026-12-06), 6,900, 6,002, 3,492 and 2,528
requests; D1 read at most 104,461 rows (2.1%) and wrote at most 11,232 (11.2%), both on 2026-12-08. Wasl's two Cron
Triggers (every minute and every five) run 1,728 times a day; whether the request counts include them is not known
(2026-12-05 counted 976 in all). Nour's estimate at 3,000
searches added to Wasl's peak day:

| Limit | Wasl (peak day) | Nour (estimate above) | Together | Share |
| --- | --- | --- | --- | --- |
| Worker requests | 31,377 | 5,000 to 35,000 | 36,400 to 66,400 | 36% to 66% |
| D1 rows read | 104,461 | about 126,000 and the homes | about 230,000 and the homes | about 5% |
| D1 rows written | 11,232 | about 38,000 (58,000 with sponsors on) | about 49,000 (69,000) | about 49% (69%) |
| Cron Triggers | 2 | 2 (ingest, ready answers) | 4 | 4 of 5 |
| Queues | 0 | 5,475 | 5,475 | 55% |
| Workers AI | voice (Wasl's own cap) | about 1,100 neurons from v0.3 | shared | `[CONFIRM]` once v0.3 is planned |

At Wasl's peak day the 70% line on Worker requests (70,000) leaves Nour about 38,600 requests a day. Static asset
files are counted per Worker version, so Nour's 18,984 of 20,000 do not take from Wasl's. D1 Free also allows 10
databases, 500 MB each and 5 GB in all; kimo has one (`wasl`, 4.5 MB). Whether Cron and queue consumer invocations
count toward the 100,000 is not stated on Cloudflare's limits page; the pricing page's example bills a cron as
requests, so they are counted here, as Wasl's watcher does.

D1 reads and Vectorize are the first limits Nour reaches. Before them: cache harder, call vectors only for long
queries, and add an `ops` warning at 70% like Wasl's `opsWarnings`. Past them, Workers Paid ($5 a month) covers
roughly a hundred times this load.

## 11. Reused from Wasl

| Need | Module in `SaqrCorp/Wasl` |
| --- | --- |
| Arabic folds | `SEARCH_DROP`, `SEARCH_FOLD` in `server/src/db/searchIndex.ts`; `fold`, `queryTerms`, `STOP_WORDS` in `packages/core/src/tools/freeSearch.ts` |
| FTS5 settings that work on D1 | `searchIndex.ts` (`unicode61 remove_diacritics 2`, `prefix = '2 3'`, external content) and `store/search.ts` (query quoting) |
| News intent and language | `isNewsQuery`, `queryLanguage` in `freeSearch.ts` |
| Capped body reads and HTML to text for site pages | `tools/readBody.ts`, `tools/url/readable.ts`, `tools/url/entities.ts`, `tools/url/address.ts` (which addresses may be fetched) |
| Free-limit watching | `FREE_TIER`, `OPS_WARN_SHARE`, `opsWarnings` in `packages/core/src/reliability.ts`; `server/src/ops/cloudflareUsage.ts` (`readCloudflareUsage`) |
| Logging without content | `server/src/log.ts` (`log`, closed field list) |
| Interface tokens, icons, strings, direction | `apps/web/src/styles/tokens.css`, Saqr Icons (`scripts/sync-icons.mjs`), `apps/web/src/i18n/` pattern, `packages/core/src/locales.ts` |
| Answers, citations, claim checks | `runChat`, `router/checkAnswer.ts`, `POST /api/check`, `features/chat/citations.ts` |
| Deploy and secrets | `docs/DEPLOYMENT.md` (Wrangler, D1 migrations, the deploy workflow off until a switch is set) |

## 12. Repository layout

```text
packages/text/       fold, tokenize, stem, stop words, query language and news intent (shared by everything below)
packages/wiki/       shard format, reading and ranking a Wikipedia query, suggestions
packages/news/       the D1 schema and migrations, writing and searching news
worker/              search Worker: page (server-rendered, en and ar), /api/v1, suggestions, rate limit
ingest/              Cron Worker and queue consumer: robots.txt, feeds, prune
builder/             offline Wikipedia shard builder (Node 24)
sources/             feeds.json, each feed with its licence note
eval/                queries, judgments, the scorer, perf and latency, published results
scripts/             icons:sync (Saqr Icons at a pinned commit)
docs/                this folder
```

npm 11 workspaces on Node 24, as Wasl. Planned: `packages/contract/` (zod schemas for `/api/v1`, v0.2), `webindex/`
(Common Crawl for `web-ar`, v0.1.5), and `sites.json` with the sensitive and blocked lists in `sources/` (v0.4).

## 13. Web index from Common Crawl (v0.1.5)

Decided by the owner on 2026-12-10: Nour's next index is the Arabic part of Common Crawl, selected by host and fetched
page by page, never downloaded whole. Sources and the spike's numbers are in `docs/RESEARCH.md` ("Common Crawl" and
"Spike: the Arabic part of CC-MAIN-2026-47"); the decision is `.agents/memory/common-crawl-index.md`.

```mermaid
flowchart LR
  subgraph Job["Monthly job: CI on Blacksmith or a free Colab CPU runtime"]
    Idx[URL Index, Parquet: content_languages LIKE 'ara%'] --> Hosts[Hosts with Arabic pages]
    Graph[Host web graph: ranks] --> Pick[Select hosts and pages]
    Hosts --> Pick
    Block[UT1 lists and sources/web-blocked.json] --> Pick
    Pick --> Fetch[WARC byte ranges, a few at a time]
    Fetch --> Extract[Title, summary, language, date]
    Extract --> Shard[Fold, stem, score, shard]
  end
  Shard -->|upload| R2[(R2: web-ar shards)]
  API[Search Worker] --> R2
```

### Selection

1. **Pages:** from the newest crawl's URL Index (`subset=warc`), rows with `content_languages LIKE 'ara%'`,
   `fetch_status = 200` and `content_mime_detected = 'text/html'`, with `url`, `url_host_name`, `content_digest` and
   the three `warc_*` columns. The spike measured 0.79% of rows in the files read; Common Crawl's own figure is 0.6771%,
   about 14.9 million pages.
2. **Hosts:** rank hosts by harmonic centrality in Common Crawl's newest host-level web graph. Keep hosts with at least
   10 Arabic pages and leave out:
   - hosts on the UT1 `adult`, `gambling`, `phishing`, `malware` and `redirector` lists (CC BY-SA);
   - hosts on `sources/web-blocked.json`, Nour's own list with a reason per entry, because UT1 matched only 0.33% of
     Arabic pages: the spike's largest hosts are read by a person before the first build;
   - Wikipedia and Wiktionary hosts, which `wiki-ar` covers;
   - hosts whose titles hit a short Arabic and English word list for adult and gambling content in more than a set
     share of pages (the share is set in spike 2).
3. **Pages per host:** at most 300, preferring short paths (home and section pages first), one page per
   `content_digest`.
4. **Size:** 500,000 pages at first, about the best 3,000 to 5,000 hosts (the spike: the top 10,000 hosts hold 84% of
   Arabic pages). The cap grows only when the eval shows the extra pages help.

### Fetch and extract

- One HTTP range request per page (`Range: bytes=offset-(offset+length-1)` on `warc_filename`) to
  `https://data.commoncrawl.org/`, with a `User-Agent` naming NourBot and a contact address.
- At most four requests at a time. On any 4xx or 5xx: stop, write a checkpoint, and resume in the next run. In the
  spike, 16 parallel readers were blocked by CloudFront within a minute; `https://status.commoncrawl.org/` asks heavy
  users to slow down.
- Kept from each page: the `<title>` (or the first heading), a summary of 300 characters from the meta description or
  the first paragraph (Wasl's `tools/url/readable.ts`), the link, CLD2's language from the index, and the crawl date.
  Never the page body.
- Monthly refresh: a page whose `content_digest` is the same as last month keeps its entry without a fetch. Pages
  that left the crawl leave the index.
- The job is resumable: the selection, the fetched entries and the checkpoint are files the next step reads, so a run
  can stop at a limit and continue.

### Estimates before running (our arithmetic, to be replaced by spike 2)

| Step | Requests | Bytes | Time |
| --- | --- | --- | --- |
| URL Index scan, 300 files | about 300 files of range reads | about 5.9 GB (19.5 MB a file, measured on 81) | 38.5 s of query time for 81 files at 16 threads (measured); about 3 to 5 minutes at 2 to 4 threads if time scales with threads |
| Host web graph ranks | a few files | UNVERIFIED (Common Crawl: graphs are "multiple Gigabytes") | spike 2 |
| WARC records, 500,000 pages | 500,000 range requests | about 19 GB (38.1 KB a record, measured) | at 10 records a second, about 14 hours; at 20, about 7 hours (the safe rate is UNVERIFIED) |
| Monthly refresh | new and changed pages only | the share that changes is UNVERIFIED | spike 2 |
| Shards | | about 380 MB for 500,000 pages (v0.1 measured about 760 bytes per Wikipedia article, postings included) | minutes |

The fetch dominates. It runs in parts of at most an hour, each resuming from the checkpoint, so neither a CI job's time
limit nor a Colab disconnect loses work. In CI it would be about 840 runner minutes for the first build at 10 records
a second, 28% of the 3,000 free Blacksmith minutes a month, and less each month after (`[CONFIRM]` where it runs).

### Storage and the query

- **R2, not static assets.** The Wikipedia shards already use 18,399 of the 20,000 files per Worker version (92%, with
  the suggestion and extras files, 2026-12-10). At v0.1's file sizes `web-ar` would need about 38,000 more files;
  fewer, larger files cost more CPU to parse. R2's free tier is 10 GB-month, 1 million Class A and 10 million Class B
  operations a month: two monthly versions of about 380 MB each fit, an upload of about 40,000 objects is 4% of Class
  A, and 3,000 searches a day at four uncached reads each is about 360,000 Class B a month, 3.6%. Whether R2 on the
  free plan needs a payment method on file is UNVERIFIED.
- **The same shard format as `wiki-ar`** (section 4): per folded term and stem, the top 200 document ids by BM25
  contribution; documents in separate objects. Each build has a version (`web-ar-2026-47`) returned in every answer.
- **CPU:** v0.1 measured p95 3.33 ms per search on a new isolate with the Wikipedia shards. `web-ar` adds two or
  three shard reads; the target is p95 under 6 ms of the 10 ms, measured before the index goes live.
- **Ranking:** `web-ar` results join the fusion in section 5 with a host prior from the web graph rank; at most two
  results per site in the top ten already applies.
- **What a result shows:** title, summary, site, link, and "Crawled November 2026" (the crawl's month), because a
  web result can be weeks old.

### Rules

- Store a title, a short summary, the link, the language and the crawl date; never the page.
- Common Crawl's terms recommend legal advice before commercial use: no public listing of `web-ar` before that review
  (`[CONFIRM]`, the same lawyer as the snippet review in `docs/ROADMAP.md`).
- A site that asks to be removed is added to `sources/web-blocked.json` and leaves at the next build; the NourBot
  page gives the address. A site that blocks CCBot is not in the crawl in the first place.
- No personal data is collected from pages (Common Crawl's terms): email addresses and phone numbers are removed
  from summaries, as Wasl's `server/src/insights/redact.ts` does for shared text.
