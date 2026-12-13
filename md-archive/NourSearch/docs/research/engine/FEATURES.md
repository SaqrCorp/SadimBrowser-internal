# Ranking features for learning to rank

The feature list behind `docs/ENGINE.md`, section 3.7. A feature is one number per (query, document) pair, computed
the same way at training time (offline, from a run's candidates) and at serving time (in the search Worker or its
successor). "Today" names the code that already computes the signal, so stage 3 starts from it; "Stage" is the build
stage in `docs/ENGINE.md`, section 9, that adds a feature that does not exist yet.

Rules for every feature:

- Computed from the query, the document's stored fields and index statistics only; never from a judgment, a judge's
  note or the eval's `need` label (that would leak the answer into training).
- Missing is a value of its own (LightGBM handles it), never 0 standing for "unknown".
- Each new family is added in its own experiment, measured on held-out folds (section 3.11), and kept only when it
  moves nDCG@10 on held-out queries. Stage 3 starts with at most 20 features, because 130 queries with one judge's
  2,673 grades cannot support more without overfitting.

Counts: 139 features in 13 families. The first 20 for stage 3 are marked **S3**.

## 1. Lexical match per field (36)

BM25F (`docs/ENGINE.md` [S45]) splits the score per field and per match kind, so the model learns the weights the
builder fixes by hand today (`builder/src/shards.ts` `WEIGHT`: title 4, English title 2, redirect 2, lead 1).

| Feature | Fields | Kinds | Today |
| --- | --- | --- | --- |
| BM25 contribution | title, English title, redirects, lead or summary, anchor text, body passage | exact word, light stem, root (stage 2) | Stem BM25 summed in one weighted field (`shards.ts`), FTS5 `bm25(docs_fts, 5.0, 1.0, 0.5)` for news. **S3**: the summed wiki score and the news BM25, as two features |
| Query words covered | same six fields | exact, stem | `termFit` in `worker/src/search.ts` (whole words or known forms). **S3**: the share covered in title and in snippet |

6 fields x 3 kinds x 2 measures = 36.

## 2. Exactness and title fit (8)

| Feature | Today |
| --- | --- |
| Exact title, redirect or English title (`exactTitle`) | `EXACT_TITLE_BOOST` in `packages/wiki/src/search.ts`. **S3** |
| Band (0 exact, 1 title names every word, 2 rest, 3 partial news) | `band` in `worker/src/search.ts`. **S3** |
| `titleFit` factor | `packages/wiki/src/search.ts`. **S3** |
| Extra title words not in the query | `EXTRA_WORD_COST` inside `titleFit`. **S3** |
| Disambiguation page | `DISAMBIGUATION`. **S3** |
| Qualifier in brackets matches a query word | New, stage 3 |
| Query is a prefix of the title | New, stage 3 |
| Title length in words | New, stage 3 |

## 3. Proximity and order (8)

| Feature | Today |
| --- | --- |
| Phrase in title or English title (`hasPhrase`) | `PROXIMITY_WEIGHT` 0.25 lift. **S3** |
| Phrase in snippet | Same, half lift. **S3** |
| Smallest window holding every query word (title, snippet, passage) | New, stage 5 (needs positions) |
| Query words in order in that window | New, stage 5 |
| Distance of the first query word from the start of the passage | New, stage 5 |
| Pairs of adjacent query words found adjacent | New, stage 5 |

## 4. Fusion inputs (8)

| Feature | Today |
| --- | --- |
| Rank in the Wikipedia list, the news list, the cross-language reading's lists | `fuse` with `RRF_K` 60. **S3**: the rank in each list (missing when absent) |
| Reciprocal-rank-fusion score | `fuse`. **S3** |
| Found by more than one list | New, stage 3 |
| Rank in the dense list, the learned-sparse list | New, stage 9 |

## 5. Document quality and popularity (14)

| Feature | Today |
| --- | --- |
| Wikipedia popularity prior | `popularityPrior` in `packages/wiki/src/format.ts`. **S3** |
| Has an English counterpart (notability) | `NOTABLE_LIFT` 1.1. **S3** |
| Lead or summary length; share of the summary that is boilerplate ("Read more", outlet name) | New, stage 1 |
| Has a picture; has Wikidata facts; number of sections | `x/` extras; stage 3 |
| Readability-style text-to-markup ratio, number of links per 100 words | New, stage 5 (web pages) |
| Spam and scaled-content score | New, stage 8 (invention 2, section 6) |
| Safe-search class | `worker/src/safe.ts` (a filter today); stage 1 makes it a score |
| Machine-translated copy of another page (cross-language near-duplicate) | New, stage 8 |

## 6. Host and links (14)

| Feature | Today |
| --- | --- |
| Host harmonic centrality and PageRank rank in Common Crawl's host graph [S38] | New, stage 5 |
| Arabic-subgraph PageRank; TrustRank from a reviewed seed set [S47] | New, stage 5 |
| In-links and distinct linking hosts; anchor-text BM25 (also in family 1) | New, stage 5 |
| Outlet on the curated feed list; outlet's share of stories that are partial matches | `sources/feeds.json`; stage 3 for the first |
| Pages of this host in the top 10 already (diversity context) | `cluster`, `SITE_CAP` 2. **S3** as "this result's place among its host's results" |
| Third-party trackers and ad scripts per page (invention 5) | New, stage 8 |
| Host on a block list; host age in the crawl | `sources/web-blocked.json` (planned); stage 5 |

## 7. Freshness and time (10)

| Feature | Today |
| --- | --- |
| Age of the story in hours | `recencyBonus` in `packages/news/src/search.ts`. **S3** |
| Query has news intent (`isNewsQuery`) | `packages/text/src/query.ts`. **S3** |
| Age x news intent (interaction) | `NEWS_INTENT_WEIGHT` 2 today |
| Newer stories on the same event exist (invention 7) | `SAME_STORY` clustering exists; stage 8 |
| Last edit of the Wikipedia article | Builder keeps it; stage 3 |
| Crawl month of a web page; `datePublished` from schema.org | New, stages 1 and 5 |
| Query names a date, a year, a Hijri month (invention 11) | New, stage 6 |
| Burst: stories on the topic in the last 24 hours against the 48 before | `risingTerms` in `worker/src/home/news.ts`; stage 3 |

## 8. Language and locale (8)

| Feature | Today |
| --- | --- |
| Document language equals the query's language | `lang` on every result. **S3** |
| Document language equals the page (interface) language | New, stage 3 |
| Reached only through the cross-language reading (PR #30) | `crossLang.ts`. **S3** |
| Translated title and snippet shown (invention 1) | New, stage 7 |
| Query script (Arabic, Latin, Franco-Arabic), query dialect (stage 2) | `queryLanguage`; dialect new |
| Outlet's country matches the reader's country (`request.cf`, never stored) | New, stage 3; off by default under the owner's international rule |

## 9. Entities (8)

| Feature | Today |
| --- | --- |
| Query is an entity's label or alias; the document is that entity's article | `k/` keys and the panel |
| The document mentions the query entity's Wikidata item (linked) | New, stage 6 |
| Entity type (person, place, organisation, work, event) of query and document | New, stage 6 |
| Wikidata sitelink count of the entity (a notability proxy) | New, stage 6 |

## 10. Semantic similarity (7)

| Feature | Today |
| --- | --- |
| Dense cosine (BGE-M3 dense) between query and title plus lead | New, stage 9; measured offline in stage 4 |
| Learned-sparse score (BGE-M3 sparse) | New, stage 9 |
| Multi-vector (ColBERT-style) score | New, stage 9 |
| Cross-encoder score (stage 4; used as a feature or as the last stage) | New, stage 4 |
| Cross-lingual sentence similarity to the top English result (LaBSE) | New, stage 8 |

## 11. Query features (12)

Constant within a query, so they only matter through interactions with document features: number of words, stop-word
share, has a digit, how-to intent (`howtoSubject`), price intent, unit or sum (`instantSubject`), a spelling
correction was applied, Franco-Arabic reading applied, dialect detected, operators present, query frequency bucket
(stage 11, aggregate only), entity query.

## 12. Snippet and presentation (6)

Snippet shows every query word; snippet is query-biased or the stored lead (stage 6); title truncated; result has a
date; result has a picture; result is an answer box's source.

## 13. Aggregate behaviour (stage 11, only once traffic exists) (0 now, 6 later)

Counted only past the threshold in `docs/ENGINE.md`, section 4: position-debiased click-through rate for the
(query, page) pair; the same for the (query, host) pair; share of searches reformulated after this result was the last
clicked; share of searches where this result was skipped above a clicked one; interleaving credit; "hide this site"
count from the reader's own setting (aggregate only, never per person).

## The first 20 (stage 3)

Summed wiki score, news BM25, title share covered, snippet share covered, exact title, band, `titleFit`, extra title
words, disambiguation, phrase in title, phrase in snippet, rank in each list (Wikipedia, news, cross-language: three),
RRF score, popularity prior, has English counterpart, place among host's results, story age, news intent, same
language as the query, reached only through cross-language. That is 22 named; the two rank features of the
cross-language lists are merged into one ("best rank in a cross-language list"), and story age and news intent enter
together as one interaction, so the model starts with 20 inputs.
