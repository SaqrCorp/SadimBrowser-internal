# Notes on the fourth ranking change, 2026-12-10: host clustering, full terms, intent

Method, numbers and limits for the owner's review items 5 to 7. Before: `2026-12-10-cluster-before.md`
(`runs/2026-12-10-cluster-before.json`, branch `iiGreenFOXYT/relevance` at bcbc914, unchanged code); after:
`2026-12-10-cluster-after.md` (`runs/2026-12-10-cluster-after.json`). Both runs used the same local server setup
(`wrangler dev` on port 8792, the 200,000-article `wiki-ar-20261206` shards and the news index of
2026-12-10T21:28:53Z copied into `/tmp/codesmith/relevance-state`, no ingest between the runs) and the same 40
queries. The after run reads the same shards with the how-to sections added to `x/` (`builder/src/addHowto.ts`),
which changes no posting, key or document file.

## What changed

- **Host clustering** (`cluster` in `worker/src/search.ts`): at most two results from one host in the first ten,
  Wikipedia included, while another host has a result that is not set aside; that result takes the place from any
  band. When no other host is left, the capped host fills the page. The host's second result gets a "More results
  from <site>" link to `/search?q=<q>&site=<host>` when the cap held and more of it follows. `site` is a new search
  parameter (page and API).
- **Full terms** (`termFit`, `packages/text/src/variants.ts`): a result must carry the query's words whole or in a
  known form (article, attached particles, ة, plural endings) in its title, English title or snippet: one word of
  one or two, all but one of three or more, half for a result in the other language. Related searches follow it.
- **Phrase proximity** (`hasPhrase`, weight 0.25): the query's words in order and close together lift a result.
- **Intent** (`worker/src/intent.ts`): a how-to query is searched for its subject and shows the article's how-to
  section; a price query never requires its price words; a sum or unit conversion shows its card and no results.
- **Spelling**: Latin swaps (i/y, o/u, k/q), so "koshari" reaches «كشري» through "Koshary".

## Queries added

Ten: seven Arabic (ar-021 to ar-027: four how-to and food, «طريقة عمل
الكشري», «طريقة عمل الملوخية», «طريقة تحضير الفلافل», «طريقة عمل البسبوسة»; a price query, «أسعار الذهب اليوم»; two
unit queries, «10 كيلومتر إلى ميل» and «1 أوقية كم جرام») and three English (en-011 "how to make koshari", en-012
"gold price today", en-013 "10 km to miles").

## Judgments added

131 pages, one judge ([code]smith), in `judgments/codesmith.jsonl` (430 to 561 lines): every page in the before or
after top ten of the ten new queries (115), and the 16 pages new in the after top tens of earlier queries (ar-001,
ar-008, ar-012, ar-018, ar-020, en-005). 27 of them got a grade above 0. Grades follow `eval/README.md`; for how-to queries
the article about the dish is 3 ("the article it names"), an article with the full recipe of a variant is 2
(«بسبوسة بالقشطة»), the plant or a related dish 1, a person or place that shares the word 0. Grades of a page seen
for an earlier query were copied (the youm7 gold stories of ar-001 for ar-025). No page in either run's top ten is
unjudged.

## Numbers

| Queries | Language | Run | nDCG@10 | MRR@10 | Good in top 3 | Most from one site, Wikipedia included |
| --- | --- | --- | --- | --- | --- | --- |
| All 40 | ar (26 judged) | Before | 0.797 | 0.870 | 88% | 8.59 |
| All 40 | ar (26 judged) | After | 0.772 | 0.887 | 92% | 7.20 |
| All 40 | en (13) | Before | 0.618 | 0.773 | 69% | 9.92 |
| All 40 | en (13) | After | 0.707 | 0.864 | 77% | 7.50 |
| The 30 earlier | ar (20) | Before | 0.792 | 0.887 | 90% | 8.35 |
| The 30 earlier | ar (20) | After | 0.785 | 0.892 | 95% | 7.60 |
| The 30 earlier | en (10) | Before | 0.743 | 0.850 | 90% | 9.90 |
| The 30 earlier | en (10) | After | 0.735 | 0.850 | 90% | 8.20 |
| All but the 3 unit queries | ar (25) | Before | 0.803 | 0.870 | 92% | 8.48 |
| All but the 3 unit queries | ar (25) | After | 0.803 | 0.887 | 96% | 7.20 |
| All but the 3 unit queries | en (12) | Before | 0.641 | 0.773 | 75% | 9.92 |
| All but the 3 unit queries | en (12) | After | 0.766 | 0.864 | 83% | 7.50 |

ar-026 has no page graded above 0 in either run, so nDCG leaves it out (26 judged of 27).

## Per query, where it moved

- **Koshari (ar-021, en-011).** Before: «كشري» first, then «فاطمة كشري» (an actress named Koshari), «مديرية كشر» (a
  district of Yemen), «بمبة كشر» twice, Sufi orders and roads (from «طريقة»). After: «كشري», «فاطمة كشري», a
  footballer known as Koshari and «مجدرة»; nDCG 1.000 both, because only «كشري» is graded above 0. The how-to box
  shows «طريقة تحضير الكشري المصري» with three lines of its steps. English went from 0.000 (Make America Great
  Again, How to Make Love...) to 1.000: "koshari" is spelled "Koshary" on English Wikipedia and is found by the new
  Latin swap. The actress still shows: she carries the word whole, and nothing better is indexed.
- **Molokhia (ar-022)** fell from 0.710 to 0.590: searched for its subject, the plant genus («ملوخية (جنس)») ranks
  above the dish («ملوخية (طعام)»), which «طريقة عمل» had lifted before. The how-to box shows the dish's section, so
  the answer is still first on the page.
- **Falafel (ar-023)** rose from 0.710 to 1.000 and **basbousa (ar-024)** from 0.985 to 1.000: coffee machines,
  roads and Egyptian TV series that shared «تحضير», «طريقة» or «عمل» are gone.
- **Gold (ar-001, ar-025)** fell from 0.655 to 0.612 and 0.828 to 0.777, the cost of the cap: youm7's third to fifth
  price stories (graded 3) now wait behind «استثمار الذهب» and «قاعدة الذهب», then come back because no other outlet
  has a story. The pages that named no «ذهب» («سعر», «سعر الفائدة», «سعر الصرف», «تحديد الأسعار») are gone. The
  gold box above the results gives the price per gram.
- **English gold (en-012)** rose from 0.264 to 0.850: the "Price" surnames are gone.
- **«الذكاء الاصطناعي» (ar-012)** fell from 0.904 to 0.813 and **«غزة» (ar-020)** from 0.540 to 0.505: Wikipedia's
  articles graded 2 and 3 («ذكاء اصطناعي توليدي», «قطاع غزة») move past the tenth place behind stories graded 1 and
  2. This is what host clustering is meant to do, and it costs nDCG on this one-judge set.
- **«الخوارزمي» (ar-019)** MRR 0.25 to 0.33: «خوارزم» (the region) is gone; «خوارزمية» (algorithm) stays first,
  because ة is a known form of the word (the owner's list). nDCG 0.630 to 0.598.
- **pyramids of giza (en-001)** 0.629 to 0.541: proximity lifts «الهرم الأكبر» ("Great Pyramid of Giza", graded 2)
  above «مجمع أهرامات الجيزة» ("Giza pyramid complex", graded 3), whose English title has the words in the other
  order. Without proximity this query was unchanged; with it, ar-013 (+0.027) and ar-003 and ar-014 rose and ar-004
  fell by 0.009.
- **Units (ar-026, ar-027, en-013)**: the card answers and no result is shown, as the owner asked. ar-027 (0.631) and
  en-013 (0.333) fall to 0, because the unit's own article («أوقية», «ميل (وحدة)», graded 1) is no longer listed.
  Leaving them out, Arabic nDCG is 0.803 before and after and English 0.641 to 0.766.

## Proximity, measured three ways (Arabic and English nDCG@10 on the 30 earlier queries)

| Setting | Changed queries |
| --- | --- |
| None (weight 0) | baseline |
| Pairs of words, partial credit | ar-015 -0.035, en-001 -0.088, ar-004 -0.009, ar-003 +0.004, ar-006 +0.005, ar-013 +0.027, ar-014 +0.002 |
| The whole phrase only (kept) | en-001 -0.088, ar-004 -0.009, ar-003 +0.004, ar-013 +0.027, ar-014 +0.002 |

## Host clustering: what the measure says

The most results from one site in a top ten, Wikipedia counted, fell from 8.59 to 7.20 (Arabic) and 9.92 to 7.50
(English). It stays high because Wikipedia fills the page whenever the news index has nothing else for the query
(«نجيب محفوظ» has one story that names him): only 2 of the 37 after top tens with results have at most two results
from every host (0 of 40 before). Every other host's first two results that are not set aside come before Wikipedia's third, and the same cap applies
to every outlet (youm7 holds two places, not five, before Wikipedia's articles on «أسعار الذهب اليوم»). More hosts
(the web index of v0.1.5) are what will make the cap hold on every page.

## Speed and size

Measured with `node eval/src/cli.ts perf` on the same machine for both, with the 40 queries and the local D1 file;
the before run on an unchanged checkout of bcbc914 (port 8793): `2026-12-10-cluster-perf-before.md` and
`2026-12-10-cluster-perf.md`.

| | Before | After |
| --- | --- | --- |
| First search on a new isolate, CPU p50 / p95 / max (ms) | 3.46 / 5.03 / 7.84 | 3.47 / 6.31 / 8.49 |
| Same search, files kept, p50 / p95 / max (ms) | 1.27 / 2.82 / 5.44 | 1.41 / 2.39 / 4.03 |
| `nour.css` (bytes) | 25,735 | 26,199 |
| Largest results page of `BUDGET_PATHS` with the stylesheet («الأهرامات») | 48,877 | 49,341 |
| Largest results page of the 40 queries with the stylesheet | 50,067 (ar-018) | 50,291 (ar-016) |

After merging the calmer results page (#25), with the box and site filter styles in `answers.css` (linked only when a box
shows) and the home's large mark in `home.css`: `nour.css` is 27,446 bytes, `answers.css` 539, and the largest of the 40
queries plus the how-to and gold pages is 49,928 bytes («جامعة القاهرة», 50,260 on #25 alone).

Every search stays inside Workers Free's 10 ms in Node, with less room on the slowest query. The tool takes the median
of five runs, which is noisy: one earlier run of the same code gave «الذكاء الاصطناعي» 10.10 ms. Measured 25 times
on a new isolate each, its median is 5.38 ms before and 6.03 ms after, and «سعر الذهب اليوم» 4.69 and 5.25 ms: the
change costs about 0.6 ms (folding the snippets for the full-term rule). The budget paths stay under 50,000 bytes; across the 40
queries the largest page was over before this change too, and the 464 bytes of answer-box styles add to it. Minifying
the stylesheet is the pending `[CONFIRM]` of the interface pull request; stripping comments and spaces takes
`nour.css` from 26,199 to about 20,364 bytes.

## Limits

One judge, 40 queries, one feed run. The judge also wrote the change: the new pages were graded from the before and
after lists side by side, after the earlier queries' numbers on the old judgments had been looked at to choose the
proximity setting. Two people still have to grade them (`eval/README.md`). The gold box and the how-to box are not in
the API, so the measure does not see them; the unit queries score 0 by design.
