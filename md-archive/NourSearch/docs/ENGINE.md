# Nour's search engine: architecture, inventions and build order

Status (2026-12-11): **a design, not a build.** Nothing in this document is implemented unless a line says "today"
and names the file. Written at the owner's request of 2026-12-11: engineer Nour's backend to the level of Google and
Bing, beat them where it can, and say plainly where it cannot. The design ignores hosting, servers and storage limits
(hardware is a later problem); the live deployment stays inside Cloudflare's free tiers until the owner says
otherwise, and the build order (section 9) says which stages run offline or in CI now and which wait for hardware.

How to read it:

- Sources are `[S<n>]`, listed with the date each was read in `docs/research/engine/SOURCES.md`. A claim with no
  source that could be checked is marked UNVERIFIED. Numbers of our own are "measured" (with the file that holds
  the run) or "estimate" (with the arithmetic).
- The ranking features are listed in full in `docs/research/engine/FEATURES.md`.
- **No claim that Nour beats any engine is made here, or anywhere, without a measured result graded by two judges.**
  Every comparison below with Google or Bing is one judge's grades on 90 queries, from a sandbox in a data centre
  (`eval/results/2026-12-11-world-notes.md` on PR #39, [S92]). Those numbers show where to work, not who is ahead.
- Open questions for the owner are `[CONFIRM]` and are collected in section 10.

Contents: 1. Where Nour stands. 2. The owner's research, checked. 3. The target architecture. 4. The twelve areas.
5. Click aggregation. 6. Inventions: design, measurement, rank. 7. Where Nour can beat Google first. 8. The honest
gaps against Google. 9. Build order. 10. `[CONFIRM]` items. 11. What could not be reached.

## 1. Where Nour stands (2026-12-11)

| What | Number | Source |
| --- | --- | --- |
| Arabic Wikipedia in static shards | 200,000 most-read articles; release `wiki-ar-20261206`; 18,449 of the 20,000 static files a Worker version allows (92%) | `docs/ARCHITECTURE.md` section 4; [S95] section 11 |
| News | 27 feeds (21 Arabic, 6 English) every 15 minutes, kept 30 days; PR #33 adds ten English outlets | `sources/feeds.json`, `ingest/` |
| Web pages | None. `web-ar` from Common Crawl is planned (v0.1.5) | `docs/ARCHITECTURE.md` section 13 |
| Ranking | BM25 over one weighted field per stem (title 4, English title 2, redirect 2, lead 1; k1 1.2, b 0.5), top 200 postings per stem; FTS5 BM25 for news; reciprocal-rank fusion (k = 60) inside bands of exactness; a title rerank of the best 30; the full-term rule; phrase proximity; two results a host; news recency; spelling (PR #34); English queries read in Arabic through language links (PR #30) | `builder/src/shards.ts`, `packages/wiki/src/search.ts`, `worker/src/search.ts` |
| Relevance, 40 queries, Nour's pages only judged | Arabic nDCG@10 0.772, MRR@10 0.887; English 0.707, 0.864 (one judge, 561 grades) | `eval/README.md` |
| Relevance, 90 queries, pooled with Google and Bing | Arabic: Nour 0.474 / 0.815, Google 0.539 / 0.739, Bing 0.407 / 0.490 (Bing answered 17 of 37). English: Nour 0.226 / 0.541, Google 0.529 / 0.876, Bing 0.671 / 0.783 (nDCG@10 / MRR@10, one judge, 2,673 grades) | [S92] |
| English results in English | 3% of Nour's English top 10; nDCG@10 counting only English results 0.001 (Google 0.526, Bing 0.651) | [S92] |
| Spelling | 101 cases: precision 100%, recall 99% after PR #34; its held-out cases were tuned on | [S94] |
| Cross-language (PR #30) | English nDCG@10 0.593 to 0.787, MRR@10 0.792 to 0.938 on 604 grades (one judge, 41 grades copied from the Arabic twin query) | [S93] |
| CPU per search | Node, first search on a new isolate, 40 queries: p50 3.47 ms, p95 6.31 ms, max 8.49 ms (later runs on a loaded machine: p95 7.19 to 8.54 ms) | `eval/results/2026-12-10-cluster-perf.md`; [S93], [S94] |
| Page weight | Heaviest results page with its stylesheets 44,966 bytes of a 50,000-byte budget | `AGENTS.md` section 7 |

What the 90-query comparison says, by segment (mean nDCG@10, pooled, one judge; computed from the per-query table of
[S92] on 2026-12-11):

| Segment | Queries | Nour | Google | Bing | Better of the two per query |
| --- | --- | --- | --- | --- | --- |
| Arabic, all | 37 | 0.475 | 0.539 | 0.406 (17 answered) | 0.638 |
| Arabic, reference (`need: wiki`) | 15 | 0.527 | 0.505 | 0.637 (6 answered) | 0.655 |
| Arabic, news | 7 | 0.369 | 0.536 | 0.515 (4 answered) | 0.639 |
| Arabic, how-to | 4 | 0.328 | 0.623 | 0.455 (2 answered) | 0.730 |
| Arabic, dialect | 1 (ar-037, Gulf) | 0.000 | 0.900 | 0.000 | 0.900 |
| English, news | 10 | 0.073 | 0.654 | 0.623 | 0.874 |
| English, Egyptian people and places | 6 | 0.403 | 0.392 | 0.825 | 0.825 |

The reference row is level within what one judge's grades can tell apart; it is not a result. The dialect row is
one query. The eval sets have no Franco-Arabic retrieval queries, no spam-prone segment and no cross-language
segment of their own. Section 3.11 adds them.

## 2. The owner's research, checked

Each item the owner listed on 2026-12-11, read again at its original source on 2026-12-11.

| Claim | Verdict | What the source says | Source |
| --- | --- | --- | --- |
| The 2024 Content Warehouse leak shows NavBoost re-ranking on clicks | Verified, from better sources than the link | The federal court's opinion: "Navboost is another signal that pairs queries and documents through memorizing user click data", trained on 18 months of data before 2017 and 13 months since, "equivalent to over 17 years of data on Bing". The leak (2,596 modules, 14,014 attributes) is authentic per a Google spokesperson on 2024-05-29, who warned it may be "out-of-context, outdated, or incomplete". The linked Search Engine Land article answered 403 and was not read | [S14], [S15], [S16] |
| The leak shows a `siteAuthority` score | Partly verified | The attribute exists in the leaked documentation. How it is computed or weighed is not in the documents (no code, no weights): UNVERIFIED | [S15] |
| SpamBrain targets spam however it was written | Verified | "Our spam-fighting efforts, including our SpamBrain system, will continue, however spam is produced"; "Using AI doesn't give content any special gains" | [S6] |
| CAMeL Tools has morphology databases for MSA, Egyptian and Gulf, dialect ID and NER | Partly verified | Code MIT. Data packages on 2026-12-11: MSA and Egyptian morphology databases and their disambiguators GPL v2; dialect ID model MIT (25 cities and MSA); NER and sentiment models under an "AraBERT" licence. **No Gulf morphology package is listed**: Gulf is UNVERIFIED as something we can install. Needs Python 3.11 to 3.14 and a Rust compiler; dialect ID does not run on Windows | [S73], [S74] |
| BGE-M3 gives dense, learned sparse and multi-vector output from one model, strong on Arabic | Verified | On MIRACL Arabic (nDCG@10): BM25 39.5, multilingual-e5-large 76.0, BGE-M3 dense 78.4, all three outputs 80.2. On MKQA, Arabic queries over English passages (Recall@100): BM25 18.9, mE5-large 68.7, BGE-M3 dense 71.1 | [S57] |
| The cloud.net.sa comparison of Arabic embedding models | Read; it is advice, not a measurement | A hosting vendor's blog post (2026-10-24) recommends bge-m3 or mE5-large and suggests Qwen3-Embedding with a GPU; its CPU speeds are "rough figures"; it publishes no benchmark run. Its "about 568M parameters" for bge-reranker-v2-m3 is UNVERIFIED | [S66] |
| ColBERT keeps tens of milliseconds even on CPU | Partly verified | The ColBERT paper reports two orders of magnitude faster and four orders fewer FLOPs than the BERT rerankers it compares with. The CPU figure comes from PLAID (ColBERTv2's engine): "tens or just few hundreds of milliseconds on a CPU" at 140 million passages | [S55], [S56] |
| SPLADE-X for cross-language sparse retrieval | Verified, with a limit | Tested on English queries over German, French, Italian and Spanish (CLEF), **not Arabic**. Alone it does not consistently beat the PSQ baseline; fused with it by RRF it does (German MAP 0.322 to 0.405) | [S64] |
| RAG over Arabic-English corpora shows a cross-lingual retrieval bias | Verified | With BGE-M3 on a legal benchmark, Hit@20 is 92% for an Arabic query and Arabic document but 56% for an English query and Arabic document; with mE5, 88% same-language against 46% cross-language. Retrieving the same number from each language, or searching with the query and its translation, closes much of the gap | [S65] |
| Open Egyptian Arabizi data with about 543k pairs (Franco2Arabi) | Not verified; do not use | The repository answered 404 on 2026-12-11. Two repositories from the same Cairo University course (Fall 2026) describe the course's `dataset.csv`: 542,947 rows, 3.25 GB, whole posts (lines align in 88% of rows), **no licence stated anywhere**, and the course forbids outside data. Its origin and rights are unknown | [S89], [S90], [S91] |
| Mojeek: own crawler, written from scratch | Verified | "New index starts being crawled and built from scratch" (2011); 9 billion pages (2025) | [S28] |
| Marginalia filters affiliate, tracking and heavy-JavaScript sites | Verified | Settings "Remove JS" and "Reduce Adtech"; operators `-special:scripts`, `-special:affiliate` (likely Amazon affiliate links), `-special:tracking` (analytics or tracking code); a 0 to 25 score of "javascript and modern features". AGPL-3.0 | [S29], [S30], [S31] |
| Exa: neural index of embeddings, neural PageRank | Verified | Documents become embeddings (4,096 dimensions, Matryoshka-cut to 256, binary-quantised) in an own vector database searching "billions of vectors in under 100ms". "Neural PageRank" is the founder's description of a link-prediction training objective, not a published algorithm | [S32], [S33], [S34] |
| Kagi: per-user raise, lower, pin and block; lenses | Verified | Block, lower, normal, higher, pin; lenses with up to 10 included and 10 excluded sites, 5 included and 5 excluded keywords, region, file type and dates; Kagi down-ranks pages "with a lot of ads and trackers" | [S25], [S26], [S27] |
| Arabic is about 0.6% of the crawled web | Verified | 0.6771% of HTML pages in Common Crawl's November 2026 crawl; 0.7% of websites whose content language W3Techs knows | [S36], [S37] |

One finding the owner did not list changes invention 1: Google's developer documentation (updated 2025-12-10) says
Google "may translate results" into Arabic and 20 other languages, title and snippet, while its help page lists six
languages, Arabic not among them [S7], [S8]. Translated results are therefore not new; whether Google shows them for
Arabic queries today is UNVERIFIED, and Nour must measure its own version rather than assume a gap.

## 3. The target architecture

The shape Google and Bing describe in their own documents (crawl, process, index, retrieve, rank in stages,
present; [S1], [S2], [S18]) and the shape the independent engines built (Mojeek's own crawler and index [S28],
Brave's 40-billion-page index [S22], Exa's embedding index [S32], OpenWebSearch.eu's OWLer and Open Web Index
[S35]). What Nour adds is in the Arabic analyser, the cross-language layer and the transparency of the ranking.

```mermaid
flowchart LR
  subgraph Acquire["1. Acquire"]
    CC[Common Crawl seeds and host graph] --> Frontier
    Sitemaps[Sitemaps, news sitemaps, feeds, WebSub, IndexNow] --> Frontier
    Frontier[Frontier: per-host queues, priorities, recrawl by change rate] --> Fetch[Polite fetcher: RFC 9309, crawl budget]
  end
  subgraph Process["2. Process, offline"]
    Fetch --> Extract[Boilerplate removal, schema.org]
    Extract --> Lang[Language and script ID]
    Lang --> Dedup[Near-duplicates: SimHash, MinHash, cross-language]
    Dedup --> Quality[Quality, spam, trackers, safe search]
    Quality --> Analyse[Arabic and English analysers: fold, clitics, root, dialect, Franco]
  end
  subgraph Store["3. Index"]
    Analyse --> Inv[(Positional inverted index, BM25F fields, quality tiers)]
    Analyse --> Dense[(Dense and learned-sparse vectors)]
    Analyse --> KG[(Entities and facts from Wikidata and Wikipedia)]
    Links[Link graph: PageRank, TrustRank, anchors] --> Inv
  end
  subgraph Serve["4. Serve"]
    Q[Query understanding: spelling, Franco, dialect, entities, intent, cross-language] --> L0[Candidates: sparse, dense, news, KG]
    Inv --> L0
    Dense --> L0
    KG --> L0
    L0 --> L1[Learning to rank, about 140 features]
    L1 --> L2[Cross-encoder on the top 20 to 30]
    L2 --> Page[Diversity, freshness, snippets, why this result]
  end
  Page --> Eval[Two-judge evaluation, regression gate, later interleaving]
  Eval -.-> L1
```

Two clocks run at once:

| | Target (this document) | Live (today and until the owner says otherwise) |
| --- | --- | --- |
| Machines | Whatever the design needs: crawl fleet, GPU for embedding and the cross-encoder, index servers | Cloudflare Workers Free: 10 ms CPU and 50 subrequests a request, 100,000 requests a day [S86]; static assets; D1; R2 |
| Index | Tens to hundreds of millions of pages in Arabic and English first, quality-tiered | 200,000 Wikipedia articles, about 30 feeds, then `web-ar` (500,000 pages) in R2 |
| What runs where | Every stage online | Offline and in CI: processing, analysers, training, evaluation; online: what fits 10 ms |

The build order (section 9) moves each stage from the left column to the right only when its numbers are measured.

What Nour takes from the independent engines the owner named, and what it leaves:

| Engine | What it does (source) | Nour takes | Nour leaves |
| --- | --- | --- | --- |
| Mojeek | Own crawler and index built from scratch since 2011, 9 billion pages in 2025 [S28] | An own index is possible for a small team when it grows one market at a time; a published bot page | Its scale target |
| Marginalia | Own crawler for the small web; settings "Remove JS" and "Reduce Adtech", operators for scripts, affiliate links and tracking; a JavaScript score [S29], [S30] | Page features measured at index time and offered as filters (invention 5) | Its AGPL code [S31]; the small-web-only focus |
| Exa | Documents as embeddings in its own vector database, Matryoshka and binary quantisation, a link-prediction objective it calls neural PageRank [S32] to [S34] | The storage path for dense retrieval at scale (stage 9); a link signal learned later | Embeddings alone: on MIRACL Arabic, BGE-M3's dense output (78.4 nDCG@10) gains when its sparse and multi-vector outputs are added (80.2) [S57], and names and numbers need exact matches, so Nour keeps both |
| Kagi | Own indexes (Teclis, TinyGem) mixed with others; per-user block, lower, raise, pin; lenses; ads and trackers down-ranked [S25] to [S27] | Lenses (invention 8); per-reader site controls (approved, [S95] section 9); a trackers signal (invention 5) | Paid accounts; results bought from other engines |
| Brave | An index of 40+ billion pages built from its users' anonymous contributions; Goggles and Rerank to raise or discard domains [S22], [S23] | User-written re-ranking as reader settings, stored on the device | Collecting browsing data to build the index |
| OpenWebSearch.eu | OWLer on StormCrawler, Resiliparse, an open index under a research licence [S35] | Open crawling and parsing components to compare with our own (stage 10) | Its index, until its licence allows commercial use (`docs/RESEARCH.md` section 1) |

## 4. The twelve areas

Each area: the target design (what Google, Bing and the literature do, with sources), what exists in Nour today
(files, functions, numbers), the gap, and the stage of section 9 that closes it.

### 4.1 Crawling

**Target.**

- **Seeds.** Common Crawl's newest crawl and its host-level web graph with harmonic centrality and PageRank ranks
  [S38]; Arabic is 0.6771% of its pages, about 14.9 million [S36]; the sitemaps of the hosts kept; the external links
  of Arabic and English Wikipedia's articles (references point at the sources editors chose).
- **Our own polite crawler.** robots.txt as RFC 9309 reads it (match the product token, cache up to 24 hours, parse
  at least 500 KiB, 4xx allowed, 5xx disallowed [S39]); a published `NourBot` page with a contact and the address
  ranges. Google sets each hostname's crawl budget from a capacity limit (how fast the host answers without strain)
  and crawl demand (popularity and staleness), and crawling is not indexing [S3]. Nour copies both terms.
- **Frontier.** One queue per host (politeness: one connection, a delay learned from response times and any
  `Crawl-delay`), and a priority per URL: host rank x page depth x expected change x demand. Expected change comes
  from the page's own history, estimated as a Poisson rate from "changed or not" at each visit, the standard
  estimator of Cho and Garcia-Molina [S69], and from `lastmod` in sitemaps [S40] once a host's `lastmod` has proved
  honest (it changed when the page did).
- **Canonical URLs.** Follow `rel=canonical` only when the target is on the same site and its content is a
  near-duplicate (4.2); otherwise keep both. Strip known tracking parameters. Google shows the original and supports
  canonical markup for content duplicated across places [S2].
- **News fast lane.** Feeds every few minutes for outlets that change often; Google news sitemaps (up to 1,000
  `news:news` entries a file [S12]); WebSub hubs where a feed names one (the W3C page was not readable from the
  sandbox [S41]); IndexNow pings received from sites [S21].

**Nour today.** `ingest/` fetches 27 feeds every 15 minutes, two per queue message; `ingest/src/robots.ts`
(`robotsAllows`, linear-time matching, RFC 9309), `ingest/src/run.ts` (conditional GET with `If-None-Match` and
`If-Modified-Since`, at most 512 KB, at most 5 redirects, a new host's robots.txt first); `fillImages` fetches a
story page's `og:image` for at most 4 stories a run. No page crawler, no frontier, no sitemaps, no canonical handling
beyond the feed item's canonical URL hash in `packages/news`.

**Gap.** Everything past feeds. **Closed by:** stage 5 (`web-ar` from Common Crawl, no crawler of our own), stage 10
(own crawler and frontier, hardware).

### 4.2 Document processing

**Target.**

- **Boilerplate removal.** Keep the main text, drop navigation, ads and footers. Candidates: trafilatura
  (Apache-2.0), Mozilla Readability (Apache-2.0), Boilerpipe (shallow text features, Kohlschütter et al. [S70];
  licence text not read, UNVERIFIED [S79]). Wasl already has `tools/url/readable.ts` in TypeScript. Choose by
  measuring on 200 Arabic and 200 English pages from the crawl: share of the true main text kept (token F1 against a
  hand-cut copy). Arabic news sites put related-story lists inside the article body, so the Arabic half decides.
- **Language and script.** Common Crawl gives CLD2's guess; check it with a second identifier on the kept text:
  CLD3 (Apache-2.0), fastText `lid.176` (176 languages, model CC BY-SA 3.0 [S80]) or GlotLID (Apache-2.0 plus
  notices, 2,102 labels in v3 [S72], [S81]). Avoid `facebook/fasttext-language-identification` (CC BY-NC 4.0 [S82]).
  Record script separately (Arabic letters, Latin letters, Arabizi digits) and, for Arabic, the dialect label from
  CAMeL's MIT dialect-ID model (offline only) [S74].
- **Near-duplicates.** SimHash with 64-bit fingerprints and a Hamming distance of 3 was reasonable for 8 billion
  pages [S43]; MinHash and locality-sensitive hashing estimate shingle resemblance [S44]. Both on the folded text, so
  the hamza and taa marbuta variants of one page match. Across languages, see invention 2 (section 6).
- **Quality and spam.** Google's scaled content abuse policy names "automated transformations like synonymizing,
  translating" [S5]; its position on AI text is that "however it is produced" spam is the target and AI gives "no
  special gains" [S6]. So Nour does not try to detect "AI-written"; it measures what can be measured: duplication
  across hosts, templates repeated across many pages of a host, text-to-markup ratio, ad and tracker scripts (Kagi
  down-ranks pages with many [S25]; Marginalia measures JavaScript and adtech [S29]), affiliate links, pages per day
  added by a host, and a host's share of pages that are near-duplicates of another host's. Each is a feature
  (FEATURES.md, family 5) whose weight learning to rank sets, never a hand-made verdict.
- **Safe search.** Host lists (UT1, already planned), a word list (today), and a classifier score per page.
- **schema.org.** `datePublished`, `dateModified`, `author`, `inLanguage`, `headline` from JSON-LD, used for dates
  (invention 7) and never trusted when they contradict the crawl date.

**Nour today.** Feeds are parsed by `ingest/src/rss.ts` and cut to a 300-character summary; Wikipedia leads by
`builder/src/cirrus.ts` (`cleanLead`); the language is the feed's declared `lang`; one story from several outlets is
merged at query time when title stems overlap by 0.6 or more (`SAME_STORY` in `worker/src/search.ts`); safe search is
`worker/src/safe.ts`, a word list.

**Gap.** No language check, no near-duplicate fingerprint, no quality signal, no schema.org. **Closed by:** stage 1
for the feeds and the builder; stage 5 for web pages.

### 4.3 Arabic text

**Target: an analyser that keeps precision first and adds recall in layers**, each layer a separate index field or
query expansion with its own, lower weight, never replacing the exact word:

| Layer | What it does | Choice and licence | Where it runs |
| --- | --- | --- | --- |
| Fold | NFKC, harakat and tatweel dropped, alef forms, ى, ة, Persian ی and ک, Arabic-Indic digits | Today's `packages/text` (Wasl's tables, parity test) | Builder and Worker |
| Clitics | Proclitics و ف ب ل ك ال س and their joins (وال، بال، فبال، لل); enclitics ه ها هم هما هن ك كم كن ي نا ني; a guard lexicon of real stems from Wikipedia titles and leads so a root letter is never cut | Own code; the parallel PR (`iiGreenFOXYT/arabic-morphology`, brief of 2026-12-11) builds it | Both |
| Root and pattern | Common patterns (فاعل، مفعول، تفعيل، استفعال، مفاعلة، افتعال، انفعال، فعيل، فعال) and broken plurals (أفعال، فعول، مفاعل) to a root or stem class, as a third field | Own pattern table. ISRI (root stemmer without a dictionary [S71], NLTK Apache-2.0 [S79]) is a reference to compare against, known to over-conflate for search (`docs/RESEARCH.md` section 3) | Both |
| Dialect | Egyptian, Gulf, Levantine, Maghrebi words to the MSA word a page uses and back (invention 3) | Own reviewed table; Wasl's `detectDialect` markers [S96] for the query's variety, so Wasl and Nour read a query the same way | Query side, and document side for dialect pages |
| Franco-Arabic | Latin letters and digits to Arabic candidates | PR #34's rules (`worker/src/spell.ts`), checked against the index's own words | Query side |
| Names | One entity, many Latin spellings (Mohamed, Muhammad, Mohammed) | Wikidata aliases (invention 12) | Both |
| Entities | Person, place, organisation | Wikidata labels as a gazetteer; CAMeLBERT NER (Apache-2.0 [S82]) offline to label pages | Builder |

**Licences decide what can ship** (checked 2026-12-11):

| Tool or data | Licence | For Nour |
| --- | --- | --- |
| CAMeL Tools code [S73] | MIT | Usable |
| CAMeL MSA and Egyptian morphology databases [S74] | GPL v2 | Offline evaluation only. Tables derived from them and served as static assets (which are public URLs) may count as distribution: `[CONFIRM]` with legal advice before any ships |
| CAMeL dialect ID model [S74] | MIT | Offline labelling of feeds and pages |
| Gulf morphology | No package listed [S74] | UNVERIFIED that it exists for download |
| Camel Morph [S75] | Repository MIT; its databases' licence not stated | UNVERIFIED |
| MADAR corpus and lexicon [S76] | "solely for your internal research and evaluation purposes" | **Not in any shipped table.** The morphology brief names MADAR as a source for the dialect table: `[CONFIRM]` |
| Farasa [S77] | Research only (2026-12-10); site unreachable 2026-12-11 | Not used |
| Qalsadi, Tashaphyne [S78] | GPL | Not used |
| MADAMIRA, Khoja's stemmer | Not checked this session | UNVERIFIED; not used until checked |
| Snowball stemmers [S79] | BSD-3-Clause | Usable (English Porter2, French, Spanish, German, Indonesian, Turkish) |
| Franco2Arabi data [S89] to [S91] | None stated, origin unknown | Not used |

**The invariant holds by construction.** Documents and queries are folded by the same code (`AGENTS.md` section 5).
CAMeL is Python and cannot run in the Worker, so it never folds anything Nour serves; it labels and evaluates
offline. Every layer that ships is a compact table plus TypeScript in `packages/text`, imported by the builder and
the Worker alike, with a parity test like today's.

**English and the next languages.** English moves from Harman's S-stemmer (plurals only) to Porter2 as a second stem
field, measured, because Porter2 conflates more (Krovetz's dictionary-based stemmer [S71] is the alternative if
precision falls). French, Spanish, German, Indonesian and Turkish follow `docs/research/LANGUAGES.md` (PR #31's plan)
with Snowball stemmers; Turkish needs its own lower-casing of dotted and dotless i.

**Nour today.** `packages/text`: `fold` (13 dropped marks, 6 Wasl folds, 22 extra pairs), `arabicStem` (Lucene's
light rules: 7 prefixes, 8 suffixes, at least 3 letters kept), `variants.ts` (`termForms`, `sameWord`: the article,
particles, ة, plural endings; never ي, يه, ها or the dual), `analyzeQuery` with a stop list that includes some
Egyptian words (عايز، دلوقتي، ازاي، فين). Franco-Arabic correction in PR #34 (16 of 17 cases). No clitic segmentation
beyond those prefixes, no root, no dialect mapping.

**Gap.** Clitics, roots, broken plurals, dialect mapping, names. **Closed by:** stage 2 (in progress in a parallel
PR), stage 6 for names and entities.

### 4.4 Index

**Target.**

- **Inverted index with positions and fields.** Postings carry positions so phrases and proximity are exact, not
  guessed from a 300-character snippet. Fields: title, English title, redirects and aliases, lead or summary, body
  passages, anchor text, URL words; each with its exact, stem and root forms. Scored by BM25F, which sums field
  frequencies with per-field weights and length normalisation before saturation [S45]. Impact-ordered postings (the
  best documents first per term), as today, so a query reads a prefix.
- **Dense and learned-sparse vectors.** BGE-M3 (MIT) gives dense, learned-sparse and multi-vector outputs from one
  model; on MIRACL Arabic its dense output scores 78.4 nDCG@10 against BM25's 39.5 and all three together 80.2
  [S57]. Comparisons to run on Nour's own judgments, after the public Arabic benchmarks MIRACL [S60], Mr. TyDi [S61] and ArabicMTEB [S63]: multilingual-e5-large (MIT) [S58], Qwen3-Embedding-0.6B (Apache-2.0)
  [S62], `embeddinggemma-2` and `bge-m3` on Workers AI (`docs/RESEARCH.md` section 3). Exa shows the storage path at
  web scale: Matryoshka-cut vectors and binary quantisation, billions of vectors under 100 ms [S33]; PLAID shows
  multi-vector search at tens to hundreds of milliseconds on CPU [S56].
- **Hybrid.** Reciprocal-rank fusion of the sparse and dense lists [S52], then learning to rank on top (4.7). The
  cross-language bias in [S65] means a mixed Arabic and English index must retrieve per language and fuse, not take
  one global top k.
- **Sharding and tiers.** Document-partitioned shards; a first tier of the best hosts and pages (by quality and
  link features) searched for every query, a second tier only when the first has too few full matches. Google's index
  is "well over 100,000,000 gigabytes" [S1]; tiering is how a small budget serves the queries that matter.

**Nour today.** `builder/src/shards.ts`: one weighted field per stem, top 200 documents per stem (`POSTINGS_PER_TERM`),
files of about 12 KB; no positions (phrases are checked in titles and snippets by `hasPhrase`); news in D1 FTS5 with
`bm25(docs_fts, 5.0, 1.0, 0.5)`; no vectors (Vectorize waits for v0.3, and its free tier holds about 19,500 vectors
of 256 dimensions, `docs/RESEARCH.md` section 4). Since 2026-12-13 the deploy packs the shards (format 2,
`packages/wiki/src/packed.ts`): binary postings and title keys, gap-coded ids, in 32 KB packs, 16,399 files to 4,825
and 12.46 to 5.57 bytes a posting, with rankings unchanged (`eval/results/2026-12-13-engine-after.md`).

**Gap.** Positions, fields, BM25F, vectors, tiers. **Closed by:** stage 5 (fields and positions in the `web-ar`
shards), stage 9 (dense and learned-sparse, hardware).

### 4.5 Link graph

**Target.**

- **PageRank** over pages and hosts (Brin and Page [S46]); Google still lists link analysis and PageRank among its
  "core ranking systems" [S2]. Start from Common Crawl's host graph, which already ships harmonic centrality and
  PageRank ranks [S38], then compute an Arabic subgraph (hosts with Arabic pages and the hosts that link to them),
  because a global rank buries Arabic hosts that are central in their own web.
- **TrustRank.** Propagate trust from a reviewed seed set (Gyöngyi et al. [S47]): ministries, universities, standards
  bodies, established outlets of each Arab country, Wikipedia's most cited Arabic sources. Pages far from every seed
  get no trust, which is the point against link farms.
- **Anchor text** as an index field (4.4): what other sites call a page is often the query people type. Common
  Crawl's WAT files carry each page's outgoing links with their text.
- **Site-level signals.** The leak names a `siteAuthority` attribute [S15]; how Google computes it is unknown. Nour's
  equivalent is explicit and documented: host centrality, TrustRank, the host's share of near-duplicate pages and its
  measured quality features, all as learning-to-rank features, all shown in "why this result" (invention 9).
- **Learned link signal.** Exa trains its embeddings partly by predicting which link follows a passage, which its
  founder calls "a neural PageRank" [S34]. A later option for stage 9, not a first step.

**Nour today.** The Wikipedia popularity prior (`popularityPrior` in `packages/wiki/src/format.ts`) from the dump's
page views; PR #37 reads lead links for related searches. No web graph.

**Gap.** All of it. **Closed by:** stage 5 (host ranks from Common Crawl's graph for the `web-ar` selection, then
features), stage 10 (own graph from own crawl).

### 4.6 Query understanding

**Target, in the order a query passes through:**

1. **Operators and verbatim** (approved by the owner on 2026-12-11, [S95] section 9): `"phrase"`, `-word`, `site:`,
   `-site:`, `OR`, `before:`, `after:`, `root:` (invention 4), and a verbatim switch, parsed in `packages/text` so
   Wasl's API reads them the same way.
2. **Script and language.** Arabic letters, Latin letters, or Franco-Arabic (digits inside words, `el`, digraphs);
   the reader's interface language kept apart from the query's language, as Google keeps `hl`, country and the
   query's own language apart ([S95] section 10).
3. **Spelling and transliteration.** PR #34's routes (Arabic slips by likelihood, Franco-Arabic readings, English
   edits) against the index's own vocabulary; Google's spell checker "uses the most common spelling"
   (`docs/RESEARCH.md` section 2, [2]), which needs query logs Nour will only have in aggregate (section 5).
4. **Segmentation.** Missing and extra spaces (PR #34 `fixSpaces`); Arabic clitics (4.3).
5. **Dialect.** Wasl's `detectDialect` markers name the variety [S96]; the dialect table adds MSA forms at a lower
   weight (invention 3).
6. **Intent classes.** Navigational (a site's name), entity (a person, place, work), news and fresh, how-to, price
   and rate, local and live (weather, scores, opening hours), calculation and unit (`worker/src/intent.ts` covers
   how-to, price, gold, units and news words today). An intent sets which collections are asked and which features
   weigh more; it never hides results.
7. **Entity linking.** Find the longest runs that are an entity's label or alias in Arabic or English (Wikidata,
   124,295,924 items on 2026-12-11 [S42]); PR #30 already does this for English titles through `k/` keys.
8. **Rewriting and expansion.** Each added form (stem, root, dialect, Franco reading, translation) is a separate
   clause with its own weight, so the exact query always outranks its expansions (Google describes RankBrain and
   neural matching for words "related to concepts" [S2]; Nour's version is explicit and listed).
9. **Cross-language.** An Arabic query is also searched in English and an English query in Arabic, by entity
   anchoring first (invention 10) and machine translation of the query second, each language retrieved separately
   and fused, which is the fix that worked in [S65]. The best page in the other language is shown with a translated
   title and snippet (invention 1).

**Nour today.** `analyzeQuery` (fold, tokens, stop words, at most 8 terms, stems, news intent, language by script);
`worker/src/intent.ts`; spelling in `worker/src/spell.ts` (PR #34); English queries read in Arabic through language
links (`worker/src/crossLang.ts`, PR #30). A typed operator has no effect today ([S95] section 9).

**Gap.** Operators, dialect, entity linking beyond titles, Arabic-to-English. **Closed by:** stage 2 (dialect,
clitics), stage 6 (entities, names, dates), stage 7 (Arabic to English and translated snippets). Operators are an
approved product PR outside this build order.

### 4.7 Ranking in stages

**What Google and Bing say they do.** Google lists more than a dozen named ranking systems, among them BERT,
deduplication, freshness, link analysis and PageRank, neural matching, original content, passage ranking, RankBrain,
reviews, site diversity and spam detection [S2]. The court record names NavBoost and Glue (memorised clicks) and the
"generalization" systems RankBrain, DeepRank, RankEmbed, RankBERT and MUM, which "rely less on user data" [S14].
Bing names relevance, quality and credibility, user engagement, freshness, location and language, and page load time
[S18]; its MEB model, trained on three years of searches with over 200 billion binary features and 135 billion
parameters, raised clickthrough on top results by almost 2% and runs on all Bing searches [S19]. Both are built on
user data Nour does not have. Nour's substitute is graded judgments and learning to rank now, aggregate clicks later
(section 5).

**Target, four layers:**

| Layer | Input | Model | Output | Latency target (hardware) |
| --- | --- | --- | --- | --- |
| L0 candidates | Query clauses | BM25F per language (impact-ordered), dense ANN per language, news, entity panel | About 1,000 candidates per query, deduplicated | 30 ms p95 |
| L1 learning to rank | About 140 features (FEATURES.md) per candidate | LambdaMART (Burges [S48]) in LightGBM's `lambdarank` objective (MIT [S79]); monotone constraints on features whose direction is known (exactness, BM25, trust) | Top 100 | 5 ms p95 |
| L2 re-ranker | Query and the top 20 to 30 titles plus passages | A multilingual cross-encoder: `bge-reranker-v2-m3` (Apache-2.0, multilingual [S82]) first, `mmarco-mMiniLMv2-L12-H384` (Apache-2.0) as the small one; Workers AI offers only `bge-reranker-base` ($0.00311 per million input tokens [S84]), which BAAI lists for "Chinese and English" [S83] | Top 20 reordered | 60 ms p95 on a GPU (estimate) |
| L3 page | Top 20 and the modules | Rules, written down: two results a host unless one site is "especially relevant" (Google's own rule [S2], `SITE_CAP` today), one story once, freshness for news intent ("query deserves freshness" [S2]), per-language quota from [S65] for mixed lists, a translated line for a page in the other language | Ten results and why each is there | 5 ms |

**Features**, 139 in 13 families (full list: `docs/research/engine/FEATURES.md`): lexical match per field and kind
(36), exactness and title fit (8), proximity and order (8), fusion inputs (8), document quality and popularity (14),
host and links (14), freshness and time (10), language and locale (8), entities (8), semantic similarity (7), query
features (12), snippet and presentation (6), aggregate behaviour (6, only once traffic exists).

**Why this result.** A tree ensemble's prediction splits exactly into per-feature contributions (LightGBM's
`pred_contrib`), so the top two or three contributions, mapped to plain words ("matches every word in the title",
"from a site many Arabic sites link to", "published 2 hours ago", "the English page, translated"), are the
explanation (invention 9). Google offers an "About this result" panel about the source, in some regions only [S9].

**Nour today.** One hand-tuned ranker: bands of exactness, RRF with k = 60 inside each, `titleFit` over 30
candidates, the full-term rule, `PROXIMITY_WEIGHT` 0.25, `SITE_CAP` 2 in `DIVERSE_DEPTH` 10, `SAME_STORY` 0.6, news
recency. Each constant was set by one experiment at a time on 40 queries (`eval/results/2026-12-10-*-notes.md`).

**Gap.** No learned ranking, no cross-encoder, no explanation. **Closed by:** stage 3 (learning to rank on our
judgments), stage 4 (re-ranker, offline), stage 8 (why this result), stage 12 (served at scale).

### 4.8 Knowledge graph

**Target.** Google's Knowledge Graph holds "over 500 billion facts about five billion entities" from hundreds of
sources [S10]; Nour's is built from Wikidata (CC0, 124 million items [S42]) and Wikipedia (CC BY-SA 4.0):

- **Entity store** (offline, monthly): for every item with an Arabic or English sitelink, its labels and aliases in
  both languages, sitelinks, instance-of types, and a short list of facts with their references and dates.
- **Uses:** entity linking in queries (4.6) and pages (4.2); the panel; instant answers that are facts (population,
  capital, birth date) with the fact's own reference; cross-language anchoring (invention 10); name variants
  (invention 12); a "sources disagree" note when Wikidata holds two values for one fact with different references
  (invention 6, the part kept).
- **Rule:** a fact shown carries its source, and a fact with no reference in Wikidata is shown as "Wikidata" only.

**Nour today.** The builder's `x/` extras for the 30,000 most-read articles: Wikidata item, description and up to six
facts (`builder/src/extras.ts`); the Wikipedia panel; instant answers computed in the Worker (`worker/src/instant.ts`,
PR #29).

**Gap.** Aliases, types, entity linking, facts with references. **Closed by:** stage 6.

### 4.9 Snippets

**Target.** Query-biased snippets: the passage of the page that best shows why it answers this query, which readers
judge better than a fixed summary (Tombros and Sanderson [S67]). Sentence-aware in both scripts: an Arabic sentence
ends at `.`, `؟`, `!` or a line break, not at `،` or `؛`; a snippet never cuts a word, a number from its unit, or a
name; query words and their matched forms (stem, root, dialect) are bold. Passages are scored by the same features as
documents (coverage, proximity, field) and the best one or two are shown, cut at a word to about 160 characters each.

**The constraint.** A query-biased snippet needs more of the page than Nour may keep: the invariant is "a headline, a
short summary, the link and the date; never a full article" (`AGENTS.md` section 5). Google stores whole pages.
Options, for the owner: keep up to three candidate passages of at most 300 characters each, chosen at index time as
the page's most informative sentences (still not a full article, still not query-biased in the full sense); or keep
nothing more and choose the best sentence of the stored summary. `[CONFIRM]` (section 10), with the lawyer's snippet
review already in `docs/ROADMAP.md`.

**Nour today.** The feed's summary or the Wikipedia lead, cut to 300 characters; query words in bold
(`worker/src/page.ts`); snippets clamped to two lines by CSS.

**Gap.** Passage choice, sentence boundaries. **Closed by:** stage 6 for the stored passages once the owner decides;
stage 5 chooses the passages at index time for web pages.

### 4.10 Autocomplete and related searches

**Target.** Google's predictions are "common and trending" queries, filtered by policies against sexual, hateful,
violent and dangerous predictions [S11]. Nour's: counts of folded queries per day, the query's text kept only once at
least 5 searches made it (the rule in the ready-answers work, branch `iiGreenFOXYT/ready-answers`), below that a keyed
hash and a count, pruned daily; a prediction shown only past a higher bar (suggested: 20 searches over 7 days), and
never one that names a person with a negative word (a short reviewed list in both languages). Merged with today's
Wikipedia titles, which need no logs. Related searches: the refinements that searches of the query led to (aggregate,
same threshold), entity neighbours from the knowledge graph, and today's lead links (PR #37).

**Nour today.** `GET /api/v1/suggest` from Wikipedia titles (`packages/wiki/src/suggest.ts`, 1,398 `s/` files);
related titles from the ranking; PR #37 builds related searches from lead links and the day's news. No query
counting is merged yet.

**Gap.** Aggregate counts. **Closed by:** stage 11, under section 5's privacy rules.

### 4.11 Evaluation and experimentation

**Target.** Google reports, for 2023 alone, 719,326 search quality tests with external raters, 124,942 side-by-side
experiments and 16,871 live traffic experiments [S4]; its raters' guidelines (dated December 10, 2026) grade Needs
Met on five levels and Page Quality separately [S13]. Nour cannot match the volume; it can match the method:

- **Graded judgments by two judges.** The 0 to 3 scale of `eval/README.md` maps to Needs Met: 3 Fully or Highly
  Meets, 2 Moderately, 1 Slightly, 0 Fails. Every page is graded by two people who see the query and the page, never
  the rank or the other grade. Agreement is reported as Cohen's weighted kappa with quadratic weights [S54] (today's
  `mergeJudgments` reports only exact agreement and pages two grades apart); the target before any public number is
  kappa 0.6 or more; pages two or more apart are graded again (`eval/README.md`).
- **Segments.** Every query carries tags: language, script (Arabic, Latin, Franco-Arabic), dialect (MSA, Egyptian,
  Gulf, Levantine, Maghrebi), intent (4.6), need (wiki, news, web, either), and the invention segments below. nDCG@10
  and MRR@10 per segment ([S53]), never only the average. New segments to write, 30 queries each unless noted: dialect (10
  Egyptian, 8 Gulf, 6 Levantine, 6 Maghrebi), Franco-Arabic retrieval (not spelling), cross-language (the best page
  is in the other language), spam-prone (health, money, recipes, reviews in Arabic), fresh (20, the day's events,
  graded the same day), morphology (from the parallel PR).
- **How many queries.** To detect a change of 0.03 nDCG@10 with 80% power at a 5% level, with a standard deviation of
  per-query differences near 0.15 (estimate, typical of the runs in `eval/results/`), a paired test needs about
  (2.8 x 0.15 / 0.03)^2 = 196 queries. This is why `docs/VISION.md` asks for 200 Arabic and 100 English, and why a
  30-query segment can only show changes of about 0.08 or more (estimate).
- **Held out.** 30% of every set is frozen as a test set the person tuning never looks at query by query; it is
  scored only when a stage is finished. Learning to rank uses 5-fold cross-validation grouped by query on the rest.
- **Interleaving** once traffic exists: Team-Draft interleaving (Radlinski et al. [S50]), validated at scale by
  Chapelle et al. [S49], compares two rankers on the same searches with far fewer queries than A/B tests of absolute
  metrics; A/B tests of page changes after that. Both read only the aggregate counts of section 5.

**The regression gate in CI.** No change to ranking, text or the index ships if it lowers the numbers:

| Part | Definition |
| --- | --- |
| Set | `eval/queries.json` (90 queries), `eval/variants.json` (24 spelling pairs), `eval/misspellings.json` (101 cases, PR #34), and each new segment as it lands; judgments frozen per gate version (`eval/judgments/*.jsonl` at a tagged commit) |
| Index | A pinned shard release (`wiki-ar-*`, about 71 MB packed) and a pinned news snapshot (a D1 export kept as a release asset), with the clock fixed (`now` set by the gate) so recency features do not drift: a run is deterministic |
| Run | In process, as `eval/src/perf.ts` already runs the Worker's `handle` over the shards and a D1 file; no network |
| Metric | nDCG@10 and MRR@10 per language and per segment with 10 or more queries; same top 3 for every variant pair; false corrections of correct queries |
| Fails when | A language's nDCG@10 falls by more than 0.010; a segment of 10 or more queries falls by more than 0.030; any variant pair loses its same top 3; any false correction appears; any guard below is crossed |
| Noise | The run itself has none (pinned index and clock). The remaining noise is judging: a page the change brings into a top 10 that no judge graded counts 0. When any query's top 10 is more than 20% ungraded, the gate says "judge first" and blocks until the pages are graded, rather than passing or failing on zeros |
| Claims | A stage claims an improvement only with a paired randomization test across queries at p < 0.05 and a bootstrap 95% interval that excludes 0, on the held-out queries, with two judges |
| Guards | CPU per search in Node: p95 no more than 0.5 ms above the same machine's run on the base branch, and under 10 ms at the maximum on the 90 queries; results page plus stylesheets under 50,000 bytes; static-asset files no more than today's 18,449 without a line in the PR saying why, and never past 19,000 (the builder's `MAX_WIKI_FILES`); reads per search (assets plus D1) under 44, so a search stays under 50 subrequests |
| When | On pull requests that touch `packages/text`, `packages/wiki`, `packages/news`, `worker/src/search.ts`, `worker/src/spell.ts`, `worker/src/crossLang.ts`, `builder/` or `eval/` |

**Nour today.** `eval/`: 90 queries (PR #39), 2,673 grades by one judge ([code]smith), `metrics.ts` (nDCG@10,
MRR@10, good in top 3, exact agreement, same top 3, p95, most from one site), `score.ts` comparing several runs,
`perf.ts`, `latency.ts`; no CI gate; no second judge; no kappa; no held-out set; one dialect query; no Franco-Arabic,
cross-language, spam-prone or fresh segment.

**Gap.** The second judge, kappa, segments, hold-out, the gate. **Closed by:** track E, which runs beside every stage
(section 9) and starts before stage 1.

### 4.12 Serving

**Target.**

- **Caching layers.** Results by (folded query, language, filters, index version) for minutes (news) to a day
  (reference); posting lists and document files in memory; snippets per (page, query key); translated titles and
  snippets per (page, target language), kept until the page changes; entity panels per item and index version.
- **Latency budget, target hardware, server time** (estimate; `docs/VISION.md` sets p95 under 300 ms):

| Stage | p95 |
| --- | --- |
| Parse, fold, analyse, spelling, entities | 5 ms |
| Cache lookup | 2 ms |
| L0 candidates, sparse and dense in parallel, per language | 30 ms |
| Features and L1 | 10 ms |
| L2 cross-encoder, top 20 | 60 ms |
| Snippets, panel, page | 15 ms |
| Total with margin for the tail | 150 ms; a request hedged to a second replica past its p95, as Dean and Barroso describe [S68] |

- **Graceful degradation**, in this order when a part is slow or down: skip L2 and show L1's order; skip dense and
  use sparse only; skip a failing collection and say so in the API (`covered`); cached results past their age with
  their date. Today's rule stays: when one index fails the other still answers; when both fail, `503
  index_unavailable`.
- **Observability without query logs.** Per-stage timings and counts (Server-Timing on the API, aggregates in
  Analytics Engine), free-limit use against 70% and 90% lines as Wasl's `opsWarnings` does, error names without the
  query. Never the query text outside section 5's aggregate rule.

**Nour today** (2026-12-13, `worker/src/pipeline.ts`): one Worker; shard packs cached per isolate; a result cache in
isolate memory (200 answers, fresh 60 s, stale up to 5 minutes with one refresh after the answer; a repeated query
answers in took_ms p50 0); `Server-Timing` per stage (cache, parse, retrieve, fuse, spell, enrich) with no query text;
a 1,000 ms deadline and a breaker per index, a partial answer naming the missing index in `missing` and on the page;
breaker states, cache counts and every source's age in `/api/v1/health`. CPU on a new isolate p95 5.13 ms of 10 ms on
the 90 queries in Node, with whole-pack reads (`eval/results/2026-12-13-engine-after.md`).

**Gap.** A results cache shared across isolates (the Cache API on a custom domain), aggregate timings in Analytics
Engine, scale. **Closed by:** stage 12 (hardware); the shared cache with the custom domain.

## 5. Click aggregation (the owner's design request)

Google's NavBoost memorises which documents users clicked for a query, over 13 months of data [S14]; Bing counts user
engagement [S18]. Nour has no clicks, and by its privacy rules never will per person. This is the design that keeps
it that way.

**What is counted.** For each search: impressions as (query key, result id, shown rank, page language, UTC day); for
each click on a result: the same tuple. Nothing else: no address, cookie, user agent, session, time finer than a day,
or the reader's other searches. The query key is the folded query's keyed hash (HMAC-SHA-256 with a secret rotated
yearly); its text is stored only once 5 or more searches made it on one day, the rule the ready-answers work already
uses. Result ids are Nour's own document ids, not URLs.

**How a click is reported.** Result links stay the target itself (approved 2026-12-11, [S95] section 9). The page
carries, per result, a signed token of (query key, result id, rank, day) that the Worker made, so a forged report
cannot invent pairs; `nour.js` sends it with `navigator.sendBeacon` on click. Without script, no click is counted.
The `<a ping>` attribute would work without script in some browsers; its support differs by browser (UNVERIFIED this
session), so it is not relied on.

**The threshold.** A (query, result) pair becomes a ranking feature only when 5 or more searches clicked it in a day
and the query itself passed the 5-search text rule. Counting without identifiers cannot tell five people from one
person searching five times. Two options:

| Option | How distinct searches are counted | Privacy cost | Recommendation |
| --- | --- | --- | --- |
| A | Raw counts; one address's repeats within 10 minutes counted once, in isolate memory only | None stored; one person can still reach 5 | Start here |
| B | A keyed hash of the address's /64 or IPv4, with a key that changes every UTC day, held in a Durable Object's storage until midnight and then deleted, so 5 means 5 addresses | An identifier for up to 24 hours | Only after the owner and a lawyer agree, stated in the privacy text `[CONFIRM]` |

**From counts to ranking.** Clicks are biased by position: a result at rank 1 is clicked more because it is at rank
1. The counts become features only after correction by inverse propensity weighting, with propensities estimated
from occasional swaps of adjacent results (Joachims et al. [S51]); and they enter learning to rank as a family capped
by a monotone constraint, so clicks can lift a page the judges also find relevant but cannot carry a page alone.
Interleaving (4.11) uses the same counts.

**Retention.** Daily counters are summed into weekly rows within 48 hours and the daily rows deleted; weekly rows
live 13 months, as long as Google's NavBoost window [S14], then go.

**Opt-out and consent.** A setting, "Count my clicks to improve results" / «احسب نقراتي لتحسين النتائج», on by default
as the owner asked (opt-out), off when the browser sends `Sec-GPC: 1` or `DNT: 1`, off in Sadim unless its user turns
it on, never for the API or Wasl's calls. The privacy text in both languages says what is counted, the threshold, the
retention and how to turn it off.

**Abuse.** Click spam is the obvious attack. Per-address rate limits (today's 60 searches a minute), a cap on the
clicks one pair can gain per day, the monotone cap in learning to rank, and an alert when a pair's clicks rise far
past its impressions' usual rate.

**What it cannot do soon.** At 3,000 searches a day (the planning figure in `docs/ARCHITECTURE.md` section 10), few
pairs reach 5 clicks a day outside the most common queries. Clicks are a long-term signal for the head of the
distribution, not a replacement for judgments.

## 6. Inventions: design, measurement, rank

Nine from the owner, three from this research (10 to 12). For each: the design, the data, how it is measured (which
judgments, which segment, which metric; two judges before any claim), the cost (offline, CI or hardware, and an
estimate in working days), the risks. **None has been measured yet.** The "expected effect" is an estimate from the
segment's size in the eval sets and today's gap there (section 1), not a result. The rank is expected effect on the
numbers per day of work. Five of them were built and measured on 2026-12-11; their numbers are in "Measured on
2026-12-11" after the ranked table, and they replace the estimates for those five.

### Invention 1. Arabic opens the whole web

- **Design.** Arabic is 0.68% of crawled pages and English 42.71% [S36]. When the best page for an Arabic query is
  English, show it among the Arabic results with a translated title and snippet, marked «مترجم آليًا» with the
  original one tap away; the reverse for English readers. Retrieval per language and fused (the fix of [S65]), then a
  per-language quota in L3: at most 3 of the top 10 in the other language unless the reader's language has fewer than
  5 full matches. Translations by a model (Workers AI `m2m100-1.2b` at $0.342 per million tokens in and out [S85], or
  better on hardware), computed only for results shown, cached per (page, language) until the page changes. Builds on
  PR #30, which reads English queries in Arabic through Wikipedia's language links and lifted English nDCG@10 from
  0.593 to 0.787 on one judge's 604 grades [S93].
- **Not new.** Google's developer documentation lists Arabic among the languages it may translate results into
  [S7] (its help page lists six other languages [S8]). Nour's version is measured, not assumed better.
- **Data.** An English index (stage 7: English Wikipedia, then English web); the translation model.
- **Measured by.** A cross-language segment (30 Arabic and 30 English queries whose best page, by the judges, is in
  the other language) and the whole set: nDCG@10 where a result in the other language counts only when it carries a
  translated title and snippet ("reader nDCG"); a second grade per translated snippet: faithful or not (two judges).
- **Cost.** 8 days once stage 7's English index exists; hardware not needed for cached top results.
- **Risks.** Wrong translations (shown, marked, original one tap away); Arabic readers flooded with English (the
  quota); Workers AI neurons (cache hit rate must stay above about 46% at 10,000 searches a day for R2 reads alone,
  [S95] section 11).

### Invention 2. Translated content-farm detection

- **Design.** Many Arabic pages are machine translations of English pages; Google's spam policy names automated
  translation used at scale [S5]. Detect a page whose sentences align, sentence by sentence, with an English page
  published earlier: LaBSE (Apache-2.0 [S59], [S82]) sentence embeddings, a page pair counted as a copy when more than
  60% of its sentences have an aligned partner above a similarity threshold set on 200 hand-checked pairs. Then rank
  the original: an Arabic original first; else the English source with a translated snippet (invention 1). A
  per-host share of such pages becomes a host feature. A "translationese" style classifier is left out: hard to
  validate, and Google's position is that how text was produced is not the test [S6].
- **Data.** `web-ar` and an English web sample covering the same topics; LaBSE on a GPU for millions of sentences.
- **Measured by.** The spam-prone segment (30 Arabic queries): the share of the top 10 that judges mark as a
  translated copy ("copies@10", two judges, a yes or no next to the 0 to 3 grade), and nDCG@10 on the same queries.
  Precision of the detector on 200 hand-checked pairs before it touches ranking.
- **Cost.** 15 days; hardware (embedding the English side); offline once embedded.
- **Risks.** Legitimate translations (news agencies, official bilingual sites) demoted: the original is promoted, the
  copy is only demoted when it adds nothing (no extra sentences beyond the aligned ones).

### Invention 3. Dialect-aware matching

- **Design.** Name the query's variety with Wasl's markers [S96] and add the MSA form of each dialect word at a lower
  weight (Egyptian فين to أين، عربية to سيارة، دلوقتي to الآن، ازاي to كيف; Gulf وايد to كثير، شلون to كيف، ابغى to
  أريد; Levantine شو to ماذا، هلق to الآن; Maghrebi واش to هل، بزاف to كثير), and the reverse for dialect pages (forum
  posts, social pages) when the query is MSA. A small reviewed table in `packages/text`, each entry with its source
  and a test; ambiguous words (عربية is also "Arabic") only with a context rule. The parallel PR builds the first
  version (`iiGreenFOXYT/arabic-morphology`).
- **Data.** The table; the dialect segment.
- **Measured by.** The dialect segment (30 queries: 10 Egyptian, 8 Gulf, 6 Levantine, 6 Maghrebi), nDCG@10 and MRR@10,
  two judges; and no change beyond 0.01 on MSA queries. Today the eval holds one dialect query (ar-037, Nour 0.00,
  Google 0.90), and that one fails for lack of weather pages, not dialect; `eval/web-queries.json` holds six more,
  ungraded.
- **Cost.** 5 days, offline and CI.
- **Risks.** A dialect word with an MSA meaning (عربية, بس) pulling in wrong pages: the lower weight and context rules;
  MADAR's licence bars shipping tables derived from it [S76].

### Invention 4. Root search

- **Design.** An operator `root:كتب` that matches every word the analyser gives that root (كتاب، مكتبة، كاتب،
  مكتوب), for students and researchers; results grouped by derived form. Possible only if stage 2 yields roots.
- **Measured by.** Not by nDCG on ordinary queries (the operator is opt-in). Precision of the root field on a 200-word
  list (the parallel PR's word list), and a small task set: 20 root queries, two judges, share of the top 10 that are
  words of that root.
- **Cost.** 2 days after stage 2.
- **Risks.** Over-conflation (ISRI's known weakness, `docs/RESEARCH.md` section 3): an operator, never default.

### Invention 5. A fewer-trackers signal shared with Sadim

- **Design.** Count third-party trackers and ad scripts per page with the same filter lists Sadim's protection uses:
  EasyList and EasyPrivacy (dual GPL v3 or CC BY-SA 3.0, attribution "The EasyList authors" [S87]); uBlock's lists
  are GPL-3.0 [S88]. Computed offline from the page's HTML in the crawl (no live fetch); a "Fewer trackers" filter
  (Marginalia offers "Reduce Adtech" [S29]) and a feature whose weight learning to rank sets (Kagi down-ranks pages
  with many ads and trackers and says this correlates with lower quality [S25]; Nour measures that for itself first).
- **Measured by.** First the correlation, before any ranking use: tracker count against the two judges' grades on
  the judged pages of the `web-ar` and English sets (Spearman, with its interval). If it is near zero, the feature
  stays a filter only. Then nDCG@10 on the whole set with and without the feature.
- **Cost.** 6 days, offline, after stage 5.
- **Risks.** Penalising news sites that need ads to exist: the weight is learned, not set, and the filter is the
  reader's choice.

### Invention 6. Sources agree or disagree

- **Design (kept part).** For a factual query answered by a Wikidata fact (a number, a date) where Wikidata holds two
  values with different references, a plain note «تختلف المصادر» / "Sources differ" citing both. No model.
- **Design (dropped part).** Comparing free-text claims across the top results needs claim extraction and
  entailment; a wrong "sources disagree" note does more harm than none, and Wasl's Check this answer already does
  claim checks on request.
- **Measured by.** Not nDCG. Precision of the note: of the notes shown on a 50-query fact set, the share two judges
  agree is a real disagreement between the cited sources.
- **Cost.** 4 days inside stage 6 for the kept part.
- **Risks.** Wikidata vandalism shown as a disagreement: only values with a reference, and only items above a sitelink
  count.

### Invention 7. Freshness truth

- **Design.** Every result line carries its date (publication, else last modified, else crawl month, each labelled);
  a page is marked "Newer coverage exists" / «توجد تغطية أحدث» when newer pages on the same event are in the index,
  found with today's same-story clustering (`SAME_STORY`, stem Jaccard 0.6) extended to web pages with SimHash. For a
  news-intent query, a stale page drops below fresh coverage of the same event (Google's "query deserves freshness"
  [S2]).
- **Measured by.** The news segments (17 queries today: Arabic 0.369, English 0.073) and the fresh segment (20
  queries graded the same day): nDCG@10, with stale pages graded 1 as the judges already do; and the share of top 10
  results older than 7 days for news-intent queries.
- **Cost.** 4 days, offline and in the Worker.
- **Risks.** A wrong date from a page's markup: schema.org dates are checked against the crawl date (4.2).

### Invention 8. Lenses

- **Design.** Forums and discussions, Academic, Official and government, News, Recipes and how-to: each a host list
  (reviewed, in `sources/lenses/`) plus page-type rules (schema.org `Recipe`, `HowTo`, `DiscussionForumPosting`,
  `ScholarlyArticle`; `.gov`, `.edu`, `.gov.eg`, `.edu.sa` and other country forms). Kagi's lenses are the model
  [S27]. Off by default; a tab or a `lens:` operator.
- **Measured by.** Per lens, 15 queries, two judges: nDCG@10 with the lens against without, on the queries the lens
  is for; no effect on the default page.
- **Cost.** 4 days after stage 5.
- **Risks.** Host lists that go stale: each entry dated and checked quarterly.

### Invention 9. Why this result

- **Design.** On request (a "Why this result" link, works without script), one line from the top two or three
  feature contributions of L1 (4.7) in plain words, in the reader's language. Shown for every result in the API as a
  list of codes.
- **Measured by.** Not nDCG. Fidelity: on 100 results, two judges check whether the line is true of the page and the
  query and whether it names the main reason (share true, share sufficient). Also a debugging tool for stage 3.
- **Cost.** 2 days after stage 3.
- **Risks.** An explanation that sounds right but reflects a feature's side effect: the fidelity check.

### Invention 10 (new). Entity-anchored cross-language retrieval

- **Design.** Before any machine translation, map the query's entities through Wikidata labels, aliases and
  sitelinks in both languages: "Naguib Mahfouz" is the item whose Arabic label is «نجيب محفوظ». PR #30 does this with
  Wikipedia titles; Wikidata adds aliases, entities without an Arabic article, and the Arabic-to-English direction.
  Deterministic, cheap, no model, and it sidesteps the cross-lingual ranking bias of [S65] for the entity part of a
  query.
- **Measured by.** The cross-language segment and the English entity queries (the six Egyptian people and places:
  Nour 0.403, Bing 0.825), nDCG@10 and reader nDCG, two judges.
- **Cost.** 4 days, offline (builder) and in the Worker (one more key read).
- **Risks.** Ambiguous labels: only items with a sitelink in the query's language, and the most-linked item first.

### Invention 11 (new). Calendar-aware dates

- **Design.** Read dates in queries and pages in both calendars and both scripts: «رمضان 1447», «أمس», "last week",
  Arabic month names in their Levantine and Egyptian forms (كانون الثاني and يناير), Hijri years; turn them into date
  ranges for freshness and the `before:` and `after:` operators. Computed with `Intl` (`islamic-umalqura`), as the home
  already does for Hijri dates.
- **Measured by.** A date segment (20 queries that name a date or a Hijri month), nDCG@10, two judges.
- **Cost.** 4 days, offline and Worker.
- **Risks.** Hijri calendars differ by country by a day: ranges, not single days.

### Invention 12 (new). Name variants across scripts

- **Design.** One person or place, many spellings: Mohamed, Muhammad, Mohammed; Abdel, Abd al-, Abdul; el-, al-;
  «عبد الرحمن» and «عبدالرحمن». Wikidata aliases in both languages plus a small set of rules for common Arabic name
  parts, as a query-side alias clause.
- **Measured by.** A names segment (20 person and place queries in several spellings), same top 3 across spellings
  (as `eval/variants.json` does for Arabic spellings), and nDCG@10.
- **Cost.** 3 days in stage 6.
- **Risks.** Two people with one transliterated name: the alias clause has a lower weight than the exact name.

### The ranked table

Expected effect is an estimate (section 6's opening); days are estimates of one engineer's work.

| Rank | Invention | Design in one line | Metric and segment | Cost | Expected effect (estimate) | Keep or drop |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 10 Entity-anchored cross-language | Wikidata labels and aliases map query entities between Arabic and English before any translation | nDCG@10 and reader nDCG, cross-language segment and English entity queries | 4 days, offline and Worker | +0.05 English nDCG@10 on entity queries | Keep |
| 2 | 3 Dialect-aware matching | Dialect words to MSA at a lower weight and back, the variety from Wasl's markers | nDCG@10, dialect segment (30); MSA unchanged | 5 days, CI | +0.10 on the dialect segment | Keep (in progress) |
| 3 | 1 Arabic opens the whole web | The best page in the other language, translated title and snippet, marked, cached, quota of 3 | Reader nDCG, cross-language segment; translation faithfulness | 8 days after stage 7's English index | Large on cross-language queries; most of the English gap (0.001 English-only today) is the index itself | Keep |
| 4 | 7 Freshness truth | Dates on every result; "Newer coverage exists"; stale pages below fresh ones for news intent | nDCG@10 on news and fresh segments; share older than 7 days | 4 days | +0.03 on news segments | Keep |
| 5 | 12 Name variants | Wikidata aliases and name-part rules as an alias clause | Same top 3 across spellings; nDCG@10, names segment | 3 days | +0.02 on names | Keep |
| 6 | 11 Calendar-aware dates | Hijri and Gregorian dates and Arabic month names in queries and pages | nDCG@10, date segment (20) | 4 days | Unknown: no date queries in the sets today | Keep, measure first |
| 7 | 8 Lenses | Host lists and page types: forums, academic, official, news, recipes | nDCG@10 per lens with and without | 4 days after stage 5 | None on the default page; gain inside each lens | Keep |
| 8 | 9 Why this result | Top feature contributions of L1 in plain words, on request | Fidelity: share true and sufficient (two judges) | 2 days after stage 3 | None on nDCG; needed to debug stage 3 | Keep |
| 9 | 5 Fewer trackers | EasyList and EasyPrivacy counts per page, a filter and a learned feature | Correlation with grades first; then nDCG@10 | 6 days after stage 5 | Unknown until the correlation is measured | Keep as a filter; the ranking weight only if the correlation holds |
| 10 | 2 Translated content farms | Sentence alignment across languages finds copies; the original ranks first | copies@10 and nDCG@10, spam-prone segment; detector precision | 15 days, hardware | Likely real on `web-ar`; unknown until measured | Keep the alignment detector; drop the "translationese" classifier |
| 11 | 4 Root search | `root:كتب` matches every word of a root | Precision of the root field; 20 root queries | 2 days after stage 2 | None on default numbers | Keep only if stage 2 yields roots cheaply; drop otherwise |
| 12 | 6 Sources agree or disagree | A note when Wikidata holds two referenced values for one fact | Note precision (two judges) | 4 days in stage 6 | None on nDCG | Keep the Wikidata part, deferred to stage 6; drop the free-text claim comparison (a wrong note costs trust; Wasl's Check this answer covers it on request) |

### Measured on 2026-12-11

The owner's rule: an invention ships when it improves the 90-query world set (PR #39) on nDCG@10 or good result in
the top 3, in Arabic or English, with no drop above 0.005 in the other language, inside the free limits. Each was
built alone on the current index (Arabic Wikipedia, about 30 feeds, 116 English stories) and scored against the same
base. One judge ([code]smith, who also wrote the code) graded every page, so every number here is a direction, not a
claim. World-set base: Arabic nDCG@10 0.474, MRR@10 0.815, good in top 3 86%; English 0.226, 0.541, 55%.

| Rank now | Invention | World set, Arabic (nDCG@10 · top 3) | World set, English (nDCG@10 · top 3) | Its own segment | Passes the rule | Where it is |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 10 Entity-anchored cross-language | 0.474 · 86% (no change) | 0.251 to 0.257 · 57% to 58% (on PR #30's base) | 3 English queries the names read differently: 0.415 to 0.520 | Yes, by one query ("wimbledon", 0.425 to 0.727) | PR #48, on PR #30 |
| 2 | 11 Calendar-aware dates | no top 10 changed | no top 10 changed | 34-query date set (`eval/dates/`): 0.858 to 0.983; the 27 queries spelling the month another way 0.830 to 0.982 | No on the world set (it holds no month names); yes on its own segment | PR #47 |
| 3 | 3 Dialect-aware matching (with stage 2 morphology) | 0.4745 to 0.4743 · 86% | no top 10 changed | 36-query morphology segment: 0.609 to 0.886; its 13 dialect queries 0.354 to 0.923 | No on the world set; ar-035 dropped 0.131, ar-037 (dialect) 0.000 to 0.032 | PR #46 |
| 4 | 12 Name variants | no top 10 changed | no top 10 changed | 48 name pairs, same top 3: 5 to 43 (12 written after the rules: 2 to 10) | No | Branch `iiGreenFOXYT/name-variants`, no PR |
| 5 | 7 Freshness truth | 0.474 (0.476 in a stronger form, from ar-020 alone) | no change | Arabic news 0.368 to 0.375 (stronger form) | No (under 0.005) | Not pushed |

PR #30 (cross-language, before entity anchors) itself lifts the world set's English from 0.226 to 0.251 and good in
the top 3 from 55% to 57%, which is why invention 10's base reads 0.251. The how-to fix in PR #44 is not an invention but passes the same rule: Arabic 0.474 to 0.479, English 0.226 to 0.230
and 55% to 57% good in top 3; the 40-query Arabic set 0.772 to 0.788.

What the numbers say:

- The world set cannot see most of these inventions: it has no month names, one dialect query and no name spelled
  two ways. Each needs its own segment in the CI gate (4.11), graded by a second judge, before a number is quoted.
- English results are limited by the index, not ranking: putting the reader's language first changed no top 10
  (PR #44's notes), and entity anchors moved one query. English Wikipedia (PR #21, stage 7) comes before more English
  ranking work.
- Not buildable on today's index, so not measured: 1 (needs the English index), 2, 5 and 8 (need the web index), 9
  (needs learning to rank), 4 (needs roots from stage 2; `rootOf` exists in PR #46 but nothing ranks by it), 6 (needs
  the Wikidata store of stage 6).
- Cost found while measuring: PR #48 ships 72,931 names as 925,390 B gzipped in the Worker (bundle 65.79 KiB to
  1,111.55 KiB gzipped, Free allows 3 MB, about 15 ms of compile once per isolate); some searches already make 49 to
  58 reads, above the 44 this plan sets for the gate.

## 7. Where Nour can beat Google first

Plainly: **Nour does not beat Google or Bing anywhere today, and will not say it does without a measured result
graded by two judges.** These are the places where the research suggests it can, how each is measured, today's
number if any, and the target. A target is what a stage aims for; reaching it is a claim only when the conditions in
the last column hold.

| Where | Why Nour has a chance | Segment and metric | Today | Target | A claim needs |
| --- | --- | --- | --- | --- | --- |
| Arabic morphology and dialects | Google's systems are general (BERT, neural matching [S2]); Nour's analyser is written for Arabic (4.3) and its index is mostly Arabic | Dialect segment (30) and morphology segment (30): nDCG@10, MRR@10 | One dialect query: Nour 0.00, Google 0.90 (the miss is a missing weather page, not dialect) | Nour's nDCG@10 at or above Google's on both segments | Two judges, kappa 0.6 or more, Google's results captured the same day for the same queries, paired test p < 0.05 on held-out queries |
| Franco-Arabic queries | PR #34 already reads Arabizi as Arabic from the index's own words; how Google treats Arabizi queries is not measured (UNVERIFIED) | Franco-Arabic retrieval segment (30 queries typed in Latin letters and digits): nDCG@10 in Arabic results | Spelling only: 16 of 17 Franco cases corrected (one judge, tuned) [S94]; retrieval not measured | Nour at or above Google | As above |
| Cross-language answers | PR #30 and inventions 1 and 10; Google translates results for some languages [S7], [S8], so this is a contest, not a gap | Cross-language segment: reader nDCG@10 | English-only nDCG@10 0.001 against Google's 0.526 on 53 English queries [S92]: far behind | Parity first, after stage 7 | As above, and translation faithfulness graded |
| Spam and AI-slop demotion | Nour can choose its index (host selection, trust, near-duplicate and translated-copy detection) and say why each page is there; users complain of AI-written and translated pages on top across engines ([S95] section 8, 12 items) | Spam-prone segment (30 Arabic queries): share of the top 10 judged spam, scaled or translated copy; nDCG@10 | Not measured; Nour has no web index, so it has no spam, which says nothing | Fewer judged spam pages in the top 10 than Google, with nDCG@10 not lower | As above, and the spam grade's own kappa |
| Transparency | "Why this result" for every result (invention 9), documented features, no personalisation, settings that stay set; Google's "About this result" describes the source, in some regions [S9] | Explanation fidelity (two judges); not an nDCG contest | Nothing built | 90% of explanations judged true, 75% judged sufficient | Fidelity graded by two judges on 100 results |
| Arabic reference topics | Arabic Wikipedia and Arabic news are most of Nour's index; on the 15 reference queries Nour is level with Google (0.527 against 0.505) and its first good result comes earlier on Arabic (MRR@10 0.815 against 0.739) [S92] | Arabic reference and Arabic all: nDCG@10, MRR@10 | One judge: level on nDCG@10; ahead on MRR@10 | Confirm or refute with two judges first | The same, and Bing answering the Arabic queries it left blank from the sandbox |

## 8. The honest gaps against Google

What Google has that Nour lacks, which ones Nour tries to close, and which it never tries to match.

| Gap | Google | Nour | Tries to close? |
| --- | --- | --- | --- |
| Index scale | "Hundreds of billions of webpages", "well over 100,000,000 gigabytes" [S1] | 200,000 articles, about 30 feeds, 500,000 web pages planned | Partly: Arabic and English quality tiers in the tens to hundreds of millions of pages (hardware), never the whole web |
| Clicks and user data | NavBoost on 13 months of click data, "equivalent to over 17 years of data on Bing" [S14] | None | Partly: aggregate, thresholded, opt-out counts (section 5); never per-person data |
| Experiment volume | 16,871 live experiments and 719,326 rater tests in 2023 [S4] | One judge, 90 queries | Partly: two judges, 300 queries, a CI gate; never at that volume |
| Rater programme | Written guidelines dated December 10, 2026 [S13], raters in many locales | The 0 to 3 scale of `eval/README.md` | Yes, in method: write Nour's guidelines mapped to Needs Met |
| Freshness | Crawls continuously; Google News sitemaps [S12] | Feeds every 15 minutes for 27 outlets; English news nDCG@10 0.073 against 0.654 [S92] | Yes: the news fast lane, more feeds (PR #33), own crawler (stage 10) |
| Local results, maps, opening hours | A places index and Maps; live and local queries: Google and Bing 0.874 against Nour 0.067 on 18 queries [S92] | No places data | **Never a places index or maps of its own**: the data costs and the licensing are beyond Nour's means; weather and other live answers from open sources (the home already reads MET Norway) are the reachable part |
| Knowledge graph | 500 billion facts about 5 billion entities [S10] | Wikidata extras for 30,000 articles | Partly: Wikidata entity store (stage 6), facts with references; never licensed sports, music or TV data |
| Spam fighting at scale | SpamBrain and a long list of policies [S5], [S6] | A word list for safe search | Yes, for the hosts Nour indexes (stages 1, 5, 8) |
| Language understanding models | BERT, RankBrain, neural matching, MUM, DeepRank, RankEmbed, RankBERT [S2], [S14] | Rules, constants, a light stemmer | Partly: open multilingual models (BGE-M3, a cross-encoder) offline then on hardware |
| Languages | Results translated into 21 languages per its developer page [S7] | Arabic and English; five more planned ([S95] section 11) | Yes, slowly, one language at a time with its own judgments |
| Shopping, flights, hotels, ads | Commercial verticals | None | **Never**: they need commercial data feeds and an ad business Nour's principles exclude |
| Video and images at scale | YouTube and Google Images | Wikimedia Commons (PR #35) | Only open-licence pictures; never a video index |
| Personalisation by history | Relevance "determined by hundreds of factors, which could include information such as the user's location, language, and device" [S97] | None, by design | **Never**: no accounts, no history (`docs/ARCHITECTURE.md` section 9) |
| AI answers by default | AI Overviews | Ask Wasl on request only (PR #28) | **Never by default**: the owner's rule, answers only when asked |
| Global serving | Data centres worldwide | One Worker on Cloudflare's network | Cloudflare's network is the reachable part |

## 9. Build order

One PR per stage, each with before and after numbers on the gate set (4.11) and its own segment. The first four
stages run offline or in CI and cost no hosting: (1) document processing, (2) Arabic morphology, (3) learning to rank
on our judgments, (4) the re-ranker. Stages 5 to 8 stay inside the free tiers or need only R2 and Workers AI within
their free allowances. Stages 9 to 12 wait for hardware or for traffic.

**Track E, evaluation, runs beside every stage and starts before stage 1:** a second judge for the 2,673 graded pages
and every new one, weighted kappa in `eval/src/metrics.ts`, segment tags on every query, the new segments of 4.11
(dialect, Franco-Arabic, cross-language, spam-prone, fresh, morphology, names, dates), the 30% hold-out, and the CI
gate. Without it, every stage below reports one judge's numbers and claims nothing.

Targets in "Must move" are aims set from the gaps in section 1 (estimates), not results. "Guards" must not be
crossed. CPU is Node on the same machine as the base run (`node eval/src/cli.ts perf`), an upper bound for workerd.

| # | Stage | Builds (inventions placed) | Runs | Must move (segment, metric, by how much) | Guards (must not lower or cross) | Limited by today |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Document processing | Language check on every story and lead (GlotLID or CLD3, offline); SimHash of folded title and summary across outlets beside today's stem Jaccard; boilerplate share of feed summaries; schema.org `datePublished` from story pages already fetched for pictures; safe-search score; the same code ready for `web-ar` | Ingest (inside each message's 10 ms) and builder (CI) | Duplicate stories in any top 10 of the 90 queries: to 0 (measure today's count first); Arabic news nDCG@10 (7 queries, 0.369): no drop, aim +0.02; stories whose detected language differs from the feed's: counted and fixed | Search CPU p95 within +0.3 ms (work moves to ingest); ingest message CPU under 10 ms (two slowest feeds 5.3 ms today); D1 rows written under 70% of 100,000 a day; page under 50,000 bytes (44,966) | Little text to process (feeds and Wikipedia leads); news segments of 7 and 10 queries; one judge |
| 2 | Arabic morphology | Clitic segmentation, root and pattern field, dialect table (invention 3), Franco and name rules into `packages/text`; `root:` exposed for invention 4 if roots come cheaply | Builder and Worker; tables built offline | Morphology segment (30+): nDCG@10 +0.05 (aim); dialect segment (30): +0.10 (aim); analyser recall 90% or more on 200 words, false clitic cuts 2% or fewer | Arabic nDCG@10 on the gate set not below 0.762 (0.772 less 0.01, the earlier 40 queries) and English unchanged; CPU p95 within +0.5 ms; static files +0 (18,449 of 20,000); no GPL or MADAR-derived table shipped | One judge; segments written by the analyser's author (bias: a second person writes half of each segment); the in-progress PR is the first version |
| 3 | Learning to rank on our judgments | LightGBM `lambdarank`, 20 features first (FEATURES.md, "The first 20"), at most 100 trees of depth 4, monotone constraints; the trees exported to JSON and scored in the Worker; invention 9's codes from the trees' contributions | Training offline or in CI; scoring in the Worker | Held-out nDCG@10 above the hand-tuned ranker by 0.02 or more in each language (Arabic 0.474, English 0.226 pooled today), as the mean of 5 folds grouped by query and on the frozen 30% | No segment of 10+ queries down more than 0.02; CPU p95 within +0.5 ms (about 12,000 node visits for 30 candidates, estimate); model under 50 KB | 90 queries and one judge's 2,673 grades, graded only to depth 10 while candidates go to 30 (grade Nour's ranks 11 to 30 first: about 1,800 grades); judgments pooled from Nour, Google and Bing only; overfitting (see notes) |
| 4 | Re-ranker, offline | Score Nour's top 30 per query with `bge-reranker-v2-m3`, `mmarco-mMiniLMv2-L12-H384` and Workers AI's `bge-reranker-base`; measure nDCG@10 after reordering the top 20 behind stage 3 | CI on CPU (a few thousand pairs); nothing served | Held-out nDCG@10 +0.03 in each language over stage 3 (aim), to justify the hardware of stage 12; per-pair CPU time recorded | Not served, so no live guard; for a later live use: 60 ms p95 for 20 pairs on the target hardware, or Workers AI under 70% of 10,000 neurons a day | Workers AI has only `bge-reranker-base`, listed for Chinese and English [S83]; Arabic quality unknown until measured; CPU in CI is slow but enough for 3,000 pairs |
| 5 | `web-ar` from Common Crawl | `docs/ARCHITECTURE.md` section 13, with stage 1's processing, host ranks from the web graph, positions and fields in the shards, TrustRank seeds; inventions 5 and 8 data collected | CI or a free Colab CPU runtime; R2 | `eval/web-queries.json` (40, graded by two): from today's near 0 to 0.40 nDCG@10 in Arabic (aim); Arabic how-to (4 queries, 0.328): 0.45 (aim) | CPU p95 under 6 ms with the second shard set (`docs/ARCHITECTURE.md` section 13); R2 Class B under 70%; reads per search under 44; no public listing before the legal review | Common Crawl's rate limits (blocked at 16 readers); legal advice on its terms `[CONFIRM]`; R2 payment method UNVERIFIED |
| 6 | Entities and knowledge | Wikidata entity store (labels, aliases, sitelinks, types, referenced facts); entity linking; inventions 10, 12, 11 and 6 (Wikidata part); stored passages for snippets if the owner allows (4.9) | Builder (offline); Worker reads | English entity queries (6, Nour 0.403): +0.10 (aim); names segment: same top 3 across spellings 90%; date segment measured | CPU within +0.5 ms; files or R2 reads within the guards | One judge until track E; Wikidata Query Service limits for the monthly build |
| 7 | English index and translated results | English Wikipedia 200,000 in R2 (PR #21, `docs/research/LANGUAGES.md`), then English web; invention 1 with cached translations | Builder (CI); R2; Workers AI for translations of shown results only | English, English-only nDCG@10 (53 queries, 0.001): 0.30 (aim); cross-language segment reader nDCG measured, aim parity with Google | Workers AI under 70% of its daily neurons; cache hit rate above 46% at 10,000 searches a day ([S95] section 11); English sample must not replace better Arabic answers (the eval-world sample fell to 0.025 when it did) | R2 upload limits and the 30-minute job (PR #21); translation quality for Arabic unmeasured |
| 8 | Ranking inventions on the web index | 8a lenses (invention 8) and why this result (invention 9) on the page; 8b freshness truth (invention 7); 8c fewer trackers (invention 5) and spam features; 8d translated content farms (invention 2), needs embeddings | 8a to 8c offline and Worker; 8d hardware for the embeddings | Per invention, its row in section 6; spam-prone segment: copies@10 and spam@10 down, nDCG@10 not lower | Gate set unchanged beyond tolerance; CPU within +0.5 ms each | 8d needs an English web sample and a GPU |
| 9 | Dense and learned-sparse retrieval | BGE-M3 dense and sparse over Wikipedia and web pages; per-language retrieval and fusion ([S65]); Qwen3 and mE5 compared | Hardware (embedding millions of pages; Vectorize Free holds about 19,500 vectors of 256 dimensions) | Long-query segment (3+ words, few shared words): recall@100 and nDCG@10 +0.05 (aim) | Latency inside the 30 ms candidate budget (4.12) | Hardware |
| 10 | Own crawler and frontier | 4.1 in full: NourBot, per-host queues, crawl budget, change-rate recrawl, sitemaps, news fast lane | Hardware | Coverage: share of the judged good pages (any engine's) that are in Nour's index; news lag: median minutes from publication to index | Politeness: zero robots.txt violations, per-host rate under each host's limit | Hardware; legal review of crawling and snippets |
| 11 | Clicks and interleaving | Section 5's counts; Team-Draft interleaving of each ranking change | Traffic | Interleaving wins for a change before it ships; click features in stage 3's model once pairs pass the threshold | The privacy rules of section 5; no per-person data | Traffic: at 3,000 searches a day few pairs pass 5 clicks |
| 12 | Serving at scale | L2 live, results and snippet caches, latency budget, degradation order, stage timings | Hardware | p95 server time under 150 ms (aim) with L2 on; the 300 ms of `docs/VISION.md` as the hard line | No query text in any log | Hardware |

**Notes on the first four stages.**

- **Stage 1** changes ranking little by itself; its value is that every later stage reads cleaner input. Its numbers
  are counts (duplicates, language mismatches) more than nDCG. The SimHash threshold (Hamming distance 3 at 64 bits
  was reasonable for 8 billion web pages [S43]) is chosen again on Nour's 616 local stories, as `SAME_STORY` was.
- **Stage 2** is limited by its segments: a 30-query segment can only show changes of about 0.08 (4.11). The
  parallel PR's segment is written by the same person who writes the analyser, so half of each segment should be
  written by someone else before the numbers are trusted. CAMeL Tools checks the analyser offline (its MIT dialect
  ID labels the dialect segment; its GPL databases may grade the analyser's output in a test that never ships).
- **Stage 3** is where overfitting is the danger. 90 queries is small for learning to rank. Defences, all required:
  20 features, not 139; shallow trees (depth 4), few of them (100), early stopping on the inner fold; monotone
  constraints where the direction is known; 5-fold cross-validation grouped by query (a query's pages never split
  across folds); the frozen 30% hold-out scored once at the end; and a paired randomization test against the
  hand-tuned ranker on the held-out queries. If the model does not beat the hand-tuned ranker on held-out queries,
  stage 3 ships the feature pipeline and the explanation codes, not the model. Grades are needed to depth 30, because
  the model reorders 30 candidates while only the top 10 are graded today.
- **Stage 4** measures headroom only. If the cross-encoder adds less than 0.03 on held-out queries, the hardware for
  it is not worth buying yet, and stage 12 drops L2 from its first version.

## 10. `[CONFIRM]` items for the owner

| # | Question | Recommendation |
| --- | --- | --- |
| 1 | Who is the second judge, and when does the two-judge round of the 2,673 pages start? | The owner and one paid bilingual judge (Arabic and English), 300 queries over two months; nothing published before kappa 0.6 |
| 2 | May tables derived from CAMeL's GPL v2 databases ship in Nour (static assets are public URLs)? | No, until a lawyer says yes; build own pattern tables, use CAMeL offline to label and test only |
| 3 | MADAR's licence allows internal research and evaluation only; the morphology brief names it as a source for the dialect table | Do not ship anything derived from MADAR; write the dialect table from reviewed examples with other sources, or ask CAMeL Lab for written permission |
| 4 | The Franco-Arabic data (542,947 rows) has no licence and an unknown origin | Do not train on it; keep PR #34's rule-based reading; ask the course staff who own it if a model is wanted later |
| 5 | Click counting: option A (no identifier) or B (a keyed address hash kept for at most a day), and on by default with opt-out as the owner asked? | Option A first; default on with opt-out only after the privacy text in both languages is published and reviewed; B only with a lawyer's yes |
| 6 | Query-biased snippets need more page text than "a short summary" (4.9) | Allow up to three stored passages of 300 characters each per page, chosen at index time, after the lawyer's snippet review in `docs/ROADMAP.md` |
| 7 | Machine-translated titles and snippets shown to readers (invention 1); the repository's rule against machine translation covers Nour's own interface strings | Allow, marked «مترجم آليًا» / "Machine translated", with the original one tap away; never for Nour's own words |
| 8 | Queries sent to Workers AI for translation and embedding (Cloudflare, Nour's own account) | Allow, as `docs/ARCHITECTURE.md` section 9 already plans for embeddings; say so in the privacy text |
| 9 | The CI gate downloads a 71 MB shard release on ranking pull requests | Allow, only on the paths in 4.11; it costs Blacksmith minutes, not hosting |
| 10 | Hardware for stages 9 to 12: when and how much | Decide after stage 4: buy the re-ranker's GPU only if stage 4 shows +0.03 on held-out queries |
| 11 | Google's two pages disagree on whether results are translated into Arabic [S7], [S8] | Capture Google's Arabic results for the cross-language segment when it is graded, and state what was seen |
| 12 | Using EasyList and EasyPrivacy rules to score pages | Use them under CC BY-SA 3.0 with the attribution on `/about`; leave uBlock's GPL-3.0 lists out unless Sadim already ships them |
| 13 | Who holds the 30% hold-out so the person tuning never sees it query by query | The second judge |
| 14 | Common Crawl's terms recommend legal advice before commercial use (already in `docs/ROADMAP.md`) | Unchanged: no public listing of `web-ar` before that review |

## 11. What could not be reached (2026-12-11)

- Search Engine Land's leak article (the owner's link): HTTP 403. Its claims were checked through the court opinion
  and the leak's Wikipedia article [S14], [S15].
- Bing's Webmaster Guidelines: drawn by script; Microsoft's support page was used [S18], [S20].
- The W3C WebSub page: HTTP 403 [S41]. Farasa's site: no answer [S77].
- `github.com/seifeldin1/Franco2Arabi`: HTTP 404 [S89].
- Licences not settled: Boilerpipe (no licence text read), MADAMIRA, Khoja's stemmer, Camel Morph's databases, the
  AraBERT models' terms, whether CAMeL offers a Gulf morphology package.
- Google's own page for "15% of searches are new" [S17]; Brave's Goggles paper (not opened) [S24].
- Browser support for `<a ping>` was not checked.
- No invention was measured: no new segment exists yet and there is still one judge. Every effect in section 6 is
  an estimate.
- DuckDuckGo, Brave Search and Kagi refused the sandbox in PR #39, so section 7 compares with Google (and Bing in
  part) only.
