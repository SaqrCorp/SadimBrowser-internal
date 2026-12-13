# The morphology stage on the 90-query world set, 2026-12-11

The morphology stage (`2026-12-11-morphology.md`: broken plurals and singulars, clitic cores the index confirms,
dialect words) was measured on the 40 queries and its own 36-query segment. This is the same stage on the 90-query
world set of the eval-world branch (`iiGreenFOXYT/eval-world`, `eval/queries.json`, 37 Arabic and 53 English, with
its pooled judgments). The owner's rule: an invention ships only if it improves the world set (nDCG@10 or a good
result in the top 3, Arabic or English) with no regression above 0.005 in the other language.

## Result

The stage does not pass the rule. Arabic nDCG@10 goes from 0.4745 to 0.4743 (minus 0.0002), MRR@10 and a good result
in the top 3 are unchanged, and no English result changed. Nothing improved, and nothing regressed by more than 0.005.

| Language | Queries | nDCG@10 before | nDCG@10 after | MRR@10 before | MRR@10 after | Good in top 3 before | after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ar | 37 (37 judged) | 0.474 | 0.474 | 0.815 | 0.815 | 86% | 86% |
| en | 53 (53 judged) | 0.226 | 0.226 | 0.541 | 0.541 | 55% | 55% |

To four places: Arabic nDCG@10 0.4745 and 0.4743, MRR@10 0.8153 and 0.8153, good in the top 3 32 of 37 both times;
English nDCG@10 0.2261 and 0.2261, MRR@10 0.5409 and 0.5409, 29 of 53 both times. The before run scores the
published world numbers exactly (Arabic 0.474 and 0.815, English 0.226 and 0.541, `2026-12-11-world.md`).

Spelling pairs (`eval/variants.json`): 12 of 12 with the same top 3, before and after. Server time (`took_ms`, every
search of the run, local `wrangler dev`): p50 8 ms and p95 13 ms before, 10 ms and 18 ms after. Top 10 in the query's
language, Arabic: 92% before, 95% after (ar-037 now returns Arabic pages where it returned none).

## The dialect and morphology queries of the world set

A query counts as a dialect query when it has a word of `DIALECT_WORDS`, and as a morphology query when
`alternates` reads one of its words another way (a plural, a singular or a clitic cut; a clitic cut still needs the
index to confirm it at search time). The other 24 Arabic queries and all 53 English ones are read as before and
returned the same top 10.

| Group | Queries | nDCG@10 before | after | MRR@10 before | after | Good in top 3 before | after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Dialect | 1 | 0.000 | 0.032 | 0.000 | 0.000 | 0% | 0% |
| Morphology | 12 | 0.510 | 0.506 | 0.875 | 0.875 | 92% | 92% |

Per query (nDCG@10 / reciprocal rank):

| Id | Query | What the stage reads | Before | After |
| --- | --- | --- | --- | --- |
| ar-037 | شلون الجو في الكويت اليوم | شلون (Gulf "how") a stop word; الجو also as أجواء | 0.000/0.00, no results | 0.032/0.00 |
| ar-001 | سعر الذهب اليوم | سعر also as أسعار | 0.542/1.00 | 0.571/1.00 |
| ar-006 | سعر الدولار في مصر | سعر also as أسعار | 0.416/1.00 | 0.420/1.00 |
| ar-013 | أسعار البنزين | أسعار also as سعر | 0.379/0.50 | 0.396/0.50 |
| ar-015 | البنك المركزي المصري | البنك also as بنوك | 0.481/1.00 | 0.504/1.00 |
| ar-025 | أسعار الذهب اليوم | أسعار also as سعر | 0.573/1.00 | 0.592/1.00 |
| ar-035 | الحرب الروسية الأوكرانية | الحرب also as حروب | 0.658/1.00 | 0.527/1.00 |
| ar-010 | كأس العالم 2026 | كأس also as كؤوس | 0.503/1.00 | same top 10 |
| ar-017 | أم كلثوم | a clitic cut of كلثوم, not confirmed | 0.673/1.00 | same top 10 |
| ar-018 | المتحف المصري الكبير | المتحف also as متاحف | 0.402/1.00 | same top 10 |
| ar-026 | 10 كيلومتر إلى ميل | a clitic cut of كيلومتر, not confirmed | 0.000/0.00 (unit card only) | same |
| ar-030 | الدوري السعودي للمحترفين | a clitic cut of للمحترفين | 0.837/1.00 | same top 10 |
| ar-031 | مرفأ بيروت | a clitic cut of بيروت, not confirmed | 0.650/1.00 | same top 10 |

What moved:

- **The five plural and singular queries** gained 0.004 to 0.029 each, by the same pages as on the 40 queries: a
  Vetogate story on gold prices for ar-001 (graded 2) and Wikipedia pages that hold the other form of the word.
- **ar-035 lost 0.131**, the largest change in either direction: «الغزو الروسي لأوكرانيا» (graded 3, fourth before)
  left the top 10 and «الحرب الروسية الشركسية» (graded 0) came in. With `limit=20` the after server ranks the same
  article fifth, so it is dropped before the final reorder, not by it: the plural «حروب» brings «الحروب الروسية
  العثمانية» and «الحروب الروسية الفارسية» into the Wikipedia candidates (15th and 16th on the page at `limit=20`), and at
  `limit=10` they push the article out of the candidates that reach the page. Not traced line by line; the cut at
  `limit` in `searchWiki` before the bands reorder is the likely place.
- **ar-037**, the world set's one dialect query, went from no results to ten, because شلون is now a stop word, but
  none answers it: «الكويت» (graded 1) and nine pages on الجو as air (سلاح الجو and its films and air forces, a
  Kuwait Airways hijacking), all graded 0. The weather pages that answer it are in the judgments from Google and Bing;
  Nour has none in its index, as for «طقس القاهرة غدا» and «طقس دبي», which the stage does not touch.

The dialect gains of the segment (dialect nDCG@10 0.354 to 0.923 there) do not show here because the world set has
one dialect query, and its answer is a weather page Nour does not index.

## Method

- **Before:** `iiGreenFOXYT/quiet-results` at 97b7d5a (the pull request's base), `wrangler dev` on 127.0.0.1:8792.
- **After:** this branch at 006a190, `wrangler dev --port 8851` with its own `node_modules` (`@nour/text` resolves to
  this worktree's `packages/text`), its D1 state a copy of the before server's.
- Both read the same index: `wiki=wiki-ar-20261206` (200,000 articles) and the same local D1 news
  (`news=2026-12-10T21:28:53.668Z`, the `x-nour-index` header of both runs).
- The world set's files came from `origin/iiGreenFOXYT/eval-world` (`git show`), and so did the runner and scorer
  (`eval/src/run.ts` `runSet` and `cli.ts score`), because this branch's `readQueries` rejects the world set's file
  (its `need` has no `web`). Each request carried its own `cf-connecting-ip` (`10.91.x.y`) so the per-address limit of 60 a
  minute never answered 429. One request at a time: 90 queries and 24 spellings per run.
- **Judgments:** the world set's `eval/judgments/codesmith.jsonl` (2,673 pages, one judge) plus the 16 pages the
  after run brought into a top 10 that had no grade, graded once on the README's 0 to 3 rubric and used for both runs
  (the before run's top 10s were all graded already). Five of the 16 were graded for the same query id and words in
  this branch's judgments of the 40 queries and keep those grades. They are not added to `eval/judgments/` here,
  because the world set's file lives on the eval-world branch; they are listed below.
- nDCG@10, MRR@10 and a good result in the top 3 as defined in `eval/README.md`; unjudged pages in the top 10: 0.0
  in both runs.

| Query | Page | Grade | Note |
| --- | --- | --- | --- |
| ar-001 | https://www.vetogate.com/5788690 («أسعار الذهب في عمان اليوم الخميس 10-12-2026») | 2 | as graded for ar-001 on this branch |
| ar-001 | https://ar.wikipedia.org/wiki/قاعدة_الذهب | 0 | as graded for ar-001 on this branch |
| ar-013 | https://ar.wikipedia.org/wiki/الاحتجاجات_الإيرانية_2019-2020 | 1 | as graded for ar-013 on this branch |
| ar-015 | https://ar.wikipedia.org/wiki/قائمة_بنوك_مصر | 1 | as graded for ar-015 on this branch |
| ar-025 | https://ar.wikipedia.org/wiki/احتياطي_الذهب | 0 | as graded for ar-025 on this branch |
| ar-035 | https://ar.wikipedia.org/wiki/الحرب_الروسية_الشركسية | 0 | another war |
| ar-037 | https://ar.wikipedia.org/wiki/الكويت | 1 | the country, not today's weather |
| ar-037 | https://ar.wikipedia.org/wiki/رحلة_الخطوط_الجوية_الكويتية_رقم_422 | 0 | |
| ar-037 | https://ar.wikipedia.org/wiki/سلاح_الجو | 0 | |
| ar-037 | https://ar.wikipedia.org/wiki/سلاح_الجو_(ألمانيا_النازية) | 0 | |
| ar-037 | https://ar.wikipedia.org/wiki/أسياد_الجو | 0 | |
| ar-037 | https://ar.wikipedia.org/wiki/رامز_واكل_الجو | 0 | |
| ar-037 | https://ar.wikipedia.org/wiki/سلاح_الجو_الألماني | 0 | |
| ar-037 | https://ar.wikipedia.org/wiki/سلاح_الجو_الملكي | 0 | |
| ar-037 | https://ar.wikipedia.org/wiki/شياطين_الجو_(فلم) | 0 | |
| ar-037 | https://ar.wikipedia.org/wiki/سلاح_الجو_التشيلي | 0 | |

## Limits

- One judge ([code]smith) for every grade, as in the rest of the world set; no number here has a second judge.
- The world set has one dialect query and twelve morphology queries, so it says little about the stage either way;
  the 36-query segment is the measure of what the stage is for. By the owner's rule the world set decides.
- Local `wrangler dev`, not the deployed Worker; the server times are not the budget's measure.
