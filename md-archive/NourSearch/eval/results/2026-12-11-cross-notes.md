# Notes on cross-language results, 2026-12-11: Wikipedia's language links both ways

Method, numbers and limits for feature B2. Before: `2026-12-11-cross-before.md` (`runs/2026-12-11-cross-before.json`,
branch `iiGreenFOXYT/quiet-results` at 895e5be, unchanged code); after: `2026-12-11-cross-after.md`
(`runs/2026-12-11-cross-after.json`). Both runs used `wrangler dev` on port 8803 with the 200,000-article
`wiki-ar-20261206` shards and the news index of 2026-12-10T21:28:53Z, no ingest between the runs, and the same 40
queries.

## What changed

- **An English query read in Arabic** (`worker/src/crossLang.ts`, `crossQuery`): from the left, the longest run of
  the query's words (at most three, never starting or ending with a stop word) that is exactly the English title of
  an Arabic article stands for that article's Arabic title, its qualifier in brackets dropped. "ibn khaldun" is
  «ابن خلدون», "pyramids of giza" «هرم الجيزة» (هرم links to "Pyramid", «الجيزة (مصر)» to "Giza"), "gold price egypt"
  «ذهب سعر مصر». A run counts only when the `k/` key names an article whose own English title (qualifier dropped) has
  exactly these stems, so a Latin redirect («متر» for "Metro") or a disambiguation page is never a link. Every word a
  result must carry has to be covered, or the query is not read in Arabic at all. Queries of up to six words.
- **The reading is searched** (`lookUpCross` in `worker/src/search.ts`) beside the query, Wikipedia at `CROSS_DEPTH`
  (6) candidates and news, when the results' language allows Arabic. Its lists are fused with the query's as two more
  reciprocal-rank lists (`fuse`, option `cross`): an address found by both adds up both ranks; an Arabic result passes
  the full-term rule by the reading's words as an Arabic query would; an Arabic title that names every reading word
  takes the title band; the reading never marks a result exact. A query read in Arabic skips the spelling tries.
- **The page** (`worker/src/page.ts`): "In English: Giza pyramid complex" under an Arabic article's title on the
  English page; for an Arabic query, "Also in English Wikipedia: Naguib Mahfouz" under the article it names, a plain
  link to en.wikipedia.org (above the list when that article is not on the page). The language line above the list
  stays once per page.

What existed already and is unchanged: the builder keys each English title in `k/` and indexes it in `t/` at weight 2
(`builder/src/shards.ts`), so an English query that is exactly an article's English title already named it exactly
(the panel, band 0), and an English title with every query word already ranked in the title band (`band`). The data
needs no rebuild.

## English titles in the current shards

Counted over `wiki-ar-20261206`'s 200,000 `d/` rows: 158,957 articles (79.5%) carry an English title; 932 of the 1,000
most read, 8,638 of the 10,000 most read. Of the 158,957, 158,193 (99.5%) are reachable through their own key; 763 are
claimed first by an Arabic title or redirect with the same stems (Light, Piano, Art, Miami) and one has no key. The
English titles are in the `d/` rows (`WikiDocRow`), not the `x/` extras; extras carry Wikidata's English description
for 28,700 articles.

## Judgments

The after run put 43 pages that no judge had graded for their query into English top tens (3.1 a query). 41 of them
were already graded by the same judge for the Arabic query that asks the same thing (en-003 "naguib mahfouz" and
ar-005 «نجيب محفوظ», en-012 "gold price today" and ar-001/ar-025, and so on); those grades were copied to the English
query, the higher of two when two Arabic queries match. Two pages had no twin grade and were graded by [code]smith,
who also wrote this change: for en-010 "egyptian pound exchange rate", youm7's gold price story 0 and its euro against
the pound story 2. `judgments/codesmith.jsonl` has 604 pages. Two people still have to grade them.

Adding pages raises a query's ideal, so the before run scores lower against the new judgments than against the old.
Both comparisons:

| Judgments | Run | ar nDCG@10 | ar MRR@10 | en nDCG@10 | en MRR@10 | en good in top 3 | en unjudged in top 10 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Before this change (561 pages) | before | 0.772 | 0.887 | 0.707 | 0.864 | 77% | 0.0 |
| Before this change (561 pages) | after | 0.772 | 0.887 | 0.688 | 0.841 | 69% | 3.1 |
| With the 43 new pages (604) | before | 0.772 | 0.887 | 0.593 | 0.792 | 77% | 0.0 |
| With the 43 new pages (604) | after | 0.772 | 0.887 | 0.787 | 0.938 | 85% | 0.0 |

Arabic is unchanged: no Arabic query is read in another language, and every Arabic query's top ten is the same.

## Per English query (604 judgments, nDCG@10 / reciprocal rank)

| Query | Before | After | Why |
| --- | --- | --- | --- |
| en-001 pyramids of giza | 0.531 / 1.00 | 0.665 / 1.00 | «أهرام الجيزة» (grade 3) enters at 6 through «هرم الجيزة»; it was not in the top ten. Its English title is "Giza Necropolis", so no language link can put it first: «أهرام» is a broken plural the stemmer does not join to «هرم» |
| en-002 suez canal | 0.926 / 1.00 | 0.892 / 1.00 | A story whose headline names «معرض قناة السويس» (an exhibition, grade 0) takes a capped place at 3; the Arabic query ar-009 shows it too |
| en-003 naguib mahfouz | 0.698 / 1.00 | 0.913 / 1.00 | His works' list and the Trilogy (grade 2) |
| en-004 cairo metro | 0.862 / 1.00 | 0.989 / 1.00 | «مترو القاهرة» read whole: stations, tram, monorail |
| en-005 gold price egypt | 0.025 / 0.00 | 0.593 / 1.00 | Arabic gold price stories (grade 3) through «ذهب سعر مصر» |
| en-006 nile | 0.774 / 1.00 | 0.929 / 1.00 | Articles that name «نهر النيل» replace Nile lechwe and Nile tilapia |
| en-007 umm kulthum | 0.855 / 1.00 | 0.926 / 1.00 | Her works' list |
| en-009 ibn khaldun | 0.681 / 1.00 | 0.964 / 1.00 | «مقدمة ابن خلدون» and «تاريخ ابن خلدون» (grade 2) replace other «ابن» articles |
| en-010 egyptian pound exchange rate | 0.303 / 0.50 | 0.503 / 0.25 | The day's dollar and euro rate stories (grade 3) come in; «جنيه مصري» (grade 3) moves from 2 to 4 behind two exchange-rate articles the reading also finds, so the first good result is lower |
| en-012 gold price today | 0.069 / 0.00 | 0.864 / 1.00 | Arabic gold price stories |
| en-008, en-011, en-013 | unchanged | | en-013 is a unit card by design |

The share of English queries' top ten written in English falls from 6% to 2%: Arabic stories now fill places that two
English stories held (en-005, en-012). English stays second-class until English Wikipedia is indexed (PR #21, not in
this stack).

## Cost

CPU, Node on the sandbox, three interleaved runs of `node eval/src/cli.ts perf` against the base (port 8792, same
shards and D1 file) and this branch, the median of each query over the runs (load average 26 on 8 cores during the
runs, so every number is high; `2026-12-11-cross-perf-before.md` and `2026-12-11-cross-perf.md` are one run each):

| | Before p50 | Before p95 | Before max | After p50 | After p95 | After max |
| --- | --- | --- | --- | --- | --- | --- |
| First search on a new isolate, all 40 | 4.95 | 7.29 | 11.47 | 5.81 | 8.54 | 11.39 |
| English queries | 4.84 | 6.47 | 6.47 | 6.57 | 8.54 | 8.54 |
| Arabic queries | 5.44 | 10.32 | 11.47 | 5.36 | 9.89 | 11.39 |
| Same search, files kept, English | 1.96 | 8.17 | 8.17 | 3.49 | 9.38 | 9.38 |

The cost is parsing: a read English query parses about ten more files (one `k/` and one `d/` per run, the reading's
`k/` and `t/` files, up to six `d/` files). In one process, interleaved, `runSearch` alone took 1.5 to 3.5 ms more
for the read English queries. The Arabic maximum (11.47 before, 11.39 after) is the loaded machine: the same code ran
it. Knobs, cheapest first: `CROSS_DEPTH` (6; 10 measured the same nDCG), `CROSS_LIMITS.run` (3) and `.words` (6).

Reads per search on a new isolate (static-asset reads plus D1 queries), counted in Node over the 40 queries: at most
48 before (`gold price egypt`, 45 + 3) and 56 after (`egyptian pound exchange rate`, 50 + 6); Arabic queries
unchanged. Cloudflare counts D1 among "subrequests to internal services" (1,000 on Workers Free, 50 for others:
https://developers.cloudflare.com/workers/platform/limits/, 2026-12-11); whether the assets binding is counted there
too is not written (UNVERIFIED). A warm isolate reads far fewer: parsed files are kept.

Page weight: `nour.css` 23,385 to 23,734 bytes. The heaviest results page with its stylesheets, over the 40 queries
on both pages: 45,163 to 45,731 bytes («الذكاء الاصطناعي», Arabic page: its named article's English link); the
heaviest English page 44,561 to 45,440 («جامعة القاهرة»: an "In English" line under each article).
