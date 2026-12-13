# Arabic morphology beyond the light stemmer, 2026-12-11

The second stage of the engine plan: broken plurals, clitics, dialect words and roots (docs/ARCHITECTURE.md,
section 2, steps 5b and 7). Measured before and after on the same machine, the same shards (`wiki-ar-20261206`, 200,000
articles) and the same local D1 copy of the news (616 stories of 2026-12-10), with `wrangler dev` on port 8836 (the
brief named 8816, which another task's Wasl mock was using). One judge, [code]smith, graded every page; no number here
has a second judge yet.

## What changed

- A query word also carries its other forms (`packages/text/src/morph.ts` `alternates`): the singular of a broken
  plural and the plurals of a singular (674 pairs in `plurals.ts`, derived from Camel Morph MSA v1.0, CC BY 4.0), the
  MSA word of a dialect word (`dialect.ts`), and the core under clitics the light stemmer leaves, confirmed by the
  index. Each is searched as its light stem, a key the builder already writes, at 0.7 (0.8 for a clitic cut), and a
  result that passes the full-term rule only through one keeps 0.8 of its score for each word it needed one for.
- Question words, demonstratives and the like of Egyptian, Gulf, Levantine and Maghrebi are stop words; Gulf
  «شلون اسوي» and Maghrebi «كيفاش نطيب» are how-to queries.
- The fold drops the Quranic annotation marks (`EXTRA_DROP`), which split a word before.
- Roots by pattern (`rootOf`) are exposed for a later `root:` operator and rank nothing.
- No document field, no shard file, no D1 change.

## The 40 queries (`eval/queries.json`)

The before run was scored again with the judgments added for the pages the after run brought in (five pages, four
graded 0 or 1), so both columns read the same 566 grades; the before numbers of the brief (ar 0.772 / 0.887) were
scored with 561.

| Language | Queries | nDCG@10 before | nDCG@10 after | MRR@10 before | MRR@10 after | Good in top 3 before | after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| ar | 27 (26 judged) | 0.770 | 0.775 | 0.887 | 0.887 | 92% | 92% |
| en | 13 | 0.707 | 0.707 | 0.864 | 0.864 | 77% | 77% |

Spelling pairs (`eval/variants.json`): 12 of 12 with the same top 3, before and after. Server time (`took_ms`, every
search of the run): p50 9 ms and p95 14 ms before, 7 ms and 11 ms after (the local server; not the measure of the
budget).

Five Arabic queries changed, all through a broken plural (سعر and أسعار) or a plural of بنك:

| Query | | nDCG@10 before | after | RR before | after |
| --- | --- | --- | --- | --- | --- |
| ar-001 | سعر الذهب اليوم | 0.612 | 0.644 | 1.00 | 1.00 |
| ar-006 | سعر الدولار في مصر | 0.480 | 0.485 | 1.00 | 1.00 |
| ar-013 | أسعار البنزين | 0.402 | 0.420 | 0.50 | 0.50 |
| ar-015 | البنك المركزي المصري | 0.851 | 0.891 | 1.00 | 1.00 |
| ar-025 | أسعار الذهب اليوم | 0.777 | 0.801 | 1.00 | 1.00 |

No English query changed: alternates are Arabic only.

## The morphology segment (`eval/morphology.json`, new)

36 Arabic queries where morphology matters, each with its `kind` and a note on why: 11 broken plurals, 3 singulars
whose pages also use the plural, 6 clitic forms, 13 dialect queries (question words and content words of the four
dialects; two Egyptian controls the old stop words already handled), 3 derived forms (sound plurals, a nisba, an
abstract noun). Every page in the top 10 of the before or the after run was graded (385 pages, `judgments/codesmith.jsonl`,
ids `am-`). `node eval/src/cli.ts run --set morphology` and `score --set morphology` reproduce it.

| | Queries | nDCG@10 before | nDCG@10 after | MRR@10 before | MRR@10 after | Good in top 3 before | after | No results before | after |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| All | 36 (35 judged) | 0.609 | 0.886 | 0.659 | 0.919 | 69% | 91% | 6 | 0 |

| Kind | Queries | nDCG@10 before | after | MRR@10 before | after |
| --- | --- | --- | --- | --- | --- |
| Broken plural | 11 | 0.817 | 0.878 | 0.879 | 0.924 |
| Singular | 3 | 0.915 | 0.932 | 1.000 | 1.000 |
| Clitic | 6 | 0.599 | 0.861 | 0.667 | 0.806 |
| Dialect | 13 | 0.354 | 0.923 | 0.365 | 0.942 |
| Derived | 3 | 0.693 | 0.693 | 1.000 | 1.000 |

Per query (nDCG@10 / reciprocal rank; NaN where no page was graded above 0, or 2 or more for the rank):

| Id | Query | Kind | Before | After |
| --- | --- | --- | --- | --- |
| am-001 | جوائز نوبل | plural | 0.883/1.00 | 0.850/1.00 |
| am-002 | علوم الحاسوب | plural | 0.863/1.00 | 0.969/1.00 |
| am-003 | ألعاب الفيديو | plural | 0.923/1.00 | 0.923/1.00 |
| am-004 | أمراض القلب | plural | 0.753/1.00 | 0.918/1.00 |
| am-005 | مساجد القاهرة | plural | 0.830/1.00 | 0.854/1.00 |
| am-006 | مدارس القاهرة | plural | 0.704/1.00 | 0.933/1.00 |
| am-007 | متاحف القاهرة | plural | 0.506/0.50 | 0.726/1.00 |
| am-008 | أنواع القهوة | plural | 0.908/1.00 | 0.878/1.00 |
| am-009 | شعراء العصر العباسي | plural | 0.653/0.17 | 0.653/0.17 |
| am-010 | ملوك مصر القديمة | plural | 0.981/1.00 | 0.981/1.00 |
| am-011 | أسعار النفط | plural | 0.982/1.00 | 0.980/1.00 |
| am-012 | طفل | singular | 0.851/1.00 | 0.901/1.00 |
| am-013 | صاروخ باليستي | singular | 0.918/1.00 | 0.918/1.00 |
| am-014 | عاصمة مصر | singular | 0.977/1.00 | 0.977/1.00 |
| am-015 | وبالإسكندرية | clitic | 0.000/0.00 | 0.981/1.00 |
| am-016 | بمكتبة الإسكندرية | clitic | 0.618/1.00 | 1.000/1.00 |
| am-017 | سيارتي الكهربائية | clitic | 0.676/1.00 | 1.000/1.00 |
| am-018 | لمدينة دبي | clitic | 0.875/1.00 | 0.875/1.00 |
| am-019 | عاصمتها الرياض | clitic | 0.627/0.50 | 0.514/0.33 |
| am-020 | سيكون الطقس | clitic | 0.797/0.50 | 0.797/0.50 |
| am-021 | وين تقع دبي | dialect | 0.745/1.00 | 0.940/1.00 |
| am-022 | شو هي عاصمة لبنان | dialect | 0.000/0.00 | 0.979/1.00 |
| am-023 | شلون اسوي قهوة عربية | dialect | 0.000/0.00 | 0.982/1.00 |
| am-024 | كيفاش نطيب الكسكس | dialect | 0.000/0.00 | 0.996/1.00 |
| am-025 | علاش سميت الدار البيضاء | dialect | 0.000/0.00 | 0.955/1.00 |
| am-026 | ليش البحر الميت مالح | dialect | 0.000/0.00 | 0.974/1.00 |
| am-027 | فين الأهرامات | dialect | 0.572/0.25 | 0.572/0.25 |
| am-028 | ازاي اعمل محشي | dialect | 0.974/1.00 | 0.974/1.00 |
| am-029 | عربيات كهربائية | dialect | 0.579/1.00 | 0.858/1.00 |
| am-030 | طوموبيل كهربائية | dialect | 0.420/0.33 | 0.980/1.00 |
| am-031 | بندورة | dialect | 0.940/1.00 | 0.972/1.00 |
| am-032 | أوضة نوم | dialect | 0.327/0.17 | 0.974/1.00 |
| am-033 | أخبار لبنان هلق | dialect | 0.042/0.00 | 0.844/1.00 |
| am-034 | المعلمين في مصر | derived | NaN | NaN |
| am-035 | الفلاحين المصريين | derived | 0.387/NaN | 0.387/NaN |
| am-036 | الاشتراكية العربية | derived | 1.000/1.00 | 1.000/1.00 |

Read with care:

- Most of the gain is the dialect question words: six queries returned nothing before because a word such as شو,
  شلون, علاش or ليش had to be on the page. Stop words fix that, not morphology proper; the plural and clitic rows are
  the morphology.
- Three queries are worse. am-019 «عاصمتها الرياض»: the restored «عاصمة» lifts pages that mention a capital
  (نادي الرياض) beside the city's article, which falls from 2 to 3. am-001 and am-008 lose a little to lists the
  singular brings up. None is below 0.5.
- The segment was written by the same judge who built the analyser, after reading the code; queries chosen to
  exercise a feature flatter it. The derived row shows what the light stemmer already did and what this stage does
  not do (no root search: «المعلمين في مصر» finds TV series named المعلم before and after).
- One rule changed after the first after run: the full-term penalty first applied to every result that carried a
  required word only through an alternate, which pushed «الرياض» to 9th for am-019 below pages without the word at
  all. It now applies only when the alternate was needed to pass (`ALTERNATE_FIT` in worker/src/search.ts). The
  weights (0.7, 0.8, 0.8) were set before measuring and not tuned.

## The analyser on word lists (`packages/text/test/morph-words.json`)

Made from Camel Morph MSA v1.0 (the expected root or singular is the database's) and the titles and leads of
`wiki-ar-20261206`, read by hand; how each list was made is in the file's `about`. `test/morph.test.ts` holds the
floors below.

| List | Size | Measure | Result |
| --- | --- | --- | --- |
| Roots | 237 words | `rootOf` gives Camel Morph's root (top reading) | 195, 82.3% |
| Broken plurals | 150, where the usual reading is a plural | the searched table (`singularOf`) gives the singular | 86, 57.3% |
| | | the patterns alone (`patternSingulars`, measured only) | 77, 51.3% |
| | | either | 116, 77.3% |
| Clitic forms | 263 attested forms of 47 nouns and 10 verbs | the right core is among the candidates (`cliticCores`) | 206, 78.3% |
| | | the index confirms it (`acceptsClitic`) | 137, 52.1% |
| | | confirmed cuts that are wrong | 1 of 177 (بيتهم read as ب and يتهم); 39 more keep part of a clitic (لكتاب from وللكتاب), keys of the same noun |
| Look-alikes | 130 words whose first or last letters look like clitics (بلد, سيارة, فهم, ملك, عثماني, بيروت) | words cut | 0 of 130 (36 would be cut without the index's check) |
| Own ت | 7 pronouns on a word whose ت is its own (بيته, وقتها) | a ta marbuta given back | 0 of 7 |

Where it misses: weak, hollow and doubled roots (قائم read as قام, not قوم; مهام as مهم); four-letter roots; plurals the
table leaves out on purpose because the fold makes them ambiguous (كتب is also "wrote", مدن also "civil") or the
singular's spelling has another usual sense (طقس, مدرسة); and clitic forms common enough that the shards' cap of 200
postings per stem hides that they are rarer than their core (بكتاب, لمدينة).

## CPU per search (`node eval/src/cli.ts perf`, Node 24, this machine)

The same machine, the same files; each row is one run of the 40 queries (five cold and five warm repeats each, the
median kept). Node's count includes the garbage collector, an upper bound on Cloudflare's.

| 40 queries | Cold p50 | Cold p95 | Cold max | Warm p50 | Warm p95 |
| --- | --- | --- | --- | --- | --- |
| Before, run 1 | 3.95 | 7.02 | 9.83 | 1.58 | 3.21 |
| Before, run 2 | 3.85 | 7.99 | 9.71 | 1.57 | 2.99 |
| After, run 1 | 3.98 | 11.65 | 20.39 | 1.70 | 4.56 |
| After, run 2 | 4.04 | 7.63 | 17.78 | 1.66 | 4.48 |
| After, run 3 | 3.82 | 7.59 | 13.33 | 1.61 | 3.23 |
| After, run 4 | 4.05 | 8.23 | 14.72 | 1.66 | 3.20 |
| After, run 5 (final code) | 4.03 | 8.54 | 11.63 | 1.61 | 4.07 |
| After, run 6 (final code) | 4.00 | 8.47 | 14.37 | 1.72 | 3.68 |

| Segment (36 queries) | Cold p50 | Cold p95 | Cold max | Warm p50 | Warm p95 |
| --- | --- | --- | --- | --- | --- |
| Before, run 1 | 4.39 | 7.65 | 8.36 | 1.85 | 3.03 |
| Before, run 2 | 4.31 | 8.27 | 8.63 | 1.96 | 3.29 |
| After, run 1 (final code) | 4.75 | 8.54 | 12.53 | 2.17 | 3.77 |
| After, run 2 (final code) | 4.64 | 9.46 | 10.25 | 2.03 | 3.69 |

- p50 is unchanged within noise (3.9 to 4.0 ms cold); p95 rises by about 0.5 to 1 ms cold and warm: each alternate is
  one more `t/` file to parse (about 1.8 ms cold for «سعر الذهب اليوم», measured alone: 6.9 ms against 5.1 ms).
- One run of six had a cold p95 of 11.65 ms, over the 10 ms budget; the maxima of 13 to 20 ms are «الذكاء الاصطناعي»
  and «أم كلثوم», which have no alternates: timed alone, nine cold runs each, «الذكاء الاصطناعي» is 5.5 ms after and
  5.1 ms before, with garbage-collection outliers of 15 to 22 ms in both. Measure on Cloudflare before calling it
  inside the budget with margin.
- The plural table is read once per isolate on the first Arabic query: 1.2 ms. `analyzeQuery` costs 0.007 ms a query.

## Files and bytes

- Static asset files: 18,449 before and after (18,399 shard files, 50 others). No file added.
- Shard bytes and build time: unchanged; the builder writes nothing new.
- Worker source: +38.4 KB (`plurals.ts` 13.8 KB, `morph.ts` 18.1 KB, `dialect.ts` 6.5 KB, comments included).
- Results page HTML plus `nour.css`: the heaviest of the three pages `perf` weighs is 44,123 bytes («الأهرامات»,
  unchanged); «سعر الذهب اليوم» went from 40,326 to 42,421 bytes because its results changed. Under 50,000.
- Subrequests: none added; the extra `t/` files are static assets read through the `ASSETS` binding, at most three
  more per query word.

## Limits

- One judge, the analyser's author, for all 385 new grades and the word lists. Two judges are needed before any claim.
- The segment has 36 queries, 13 of them dialect; a few queries move a kind's average a lot.
- Local only: `wrangler dev` and Node, not Cloudflare.
- The dialect table is 29 rows written by hand; `[CONFIRM]` a native speaker of each dialect.
