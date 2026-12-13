# Calendar-aware dates (invention 11 of `docs/ENGINE.md`, rank 6), 2026-12-11

One month, many names: the Gregorian months have an Egyptian and Gulf name (يناير), a Levantine and Iraqi one (كانون
الثاني), an Algerian and Tunisian one (جانفي) and Moroccan ones (يوليوز, غشت, شتنبر, نونبر, دجنبر); the Hijri months
have spelling variants (ربيع الثاني and ربيع الآخر, جمادى الثانية and جمادى الآخرة). `packages/text/src/dates.ts`
writes a month name in a date one way for documents and queries alike (`docs/ARCHITECTURE.md`, section 2, step 4a).
One judge ([code]smith), local index (`wiki-ar-20261206`, news of 2026-12-10), same machine before and after.

## Measured first: how many queries and documents name a date

| Where | Texts | Egyptian or Gulf month | Levantine month | Maghrebi month | Hijri month | Hijri year (هـ) | Arabic-Indic digits | A year |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| World set queries (`eval/queries.json` on PR #39) | 90 | 0 | 0 | 0 | 0 | 0 | 0 | 1 (ar-010, «كأس العالم 2026») |
| News stories, title and summary | 640 | 35 | 16 | 0 | 8 | 0 | 0 | 98 |
| Wikipedia articles, title and lead | 200,000 | 59,533 | 3,969 | 955 | 4,050 | 4,460 | 271 | 107,435 |
| Wikipedia titles | 200,000 | 791 | 86 | 128 | 619 | 152 | 0 | 6,212 |

Counted by name with no date context, so the month columns are upper bounds (مارس, ماي, صفر, رجب and رمضان are
also other words or names). The world set has no query that names a month, fewer than the 5 the brief asks for, so a
date set was written and graded: `eval/dates/queries.json`, 34 Arabic queries. 27 name an event or a day in another
region's month name or spelling than the article's title («ثورة 25 كانون الثاني» for «ثورة 25 يناير», «انقلاب 14
يوليو 1958» for «انقلاب 14 تموز 1958», «ملعب 5 يوليو 1962» for «ملعب 5 جويلية 1962», «5 ربيع الثاني» for «5 ربيع
الآخر»); 7 are controls written as the article writes them, with Arabic-Indic digits or a Hijri year («ثورة 25
يناير», «١٥ شعبان», «رمضان 1447», «حرب أكتوبر 1973»). The judge wrote the queries knowing the articles exist, and
also wrote the code: a second person should write half of a new date set before any claim.

## Relevance

Grades: `eval/dates/judgments/codesmith.jsonl`, 269 pages, every page in either run's top 10 (the 0 to 3 scale of
`eval/README.md`). «رمضان 1447» has no page graded above 0 (no article is about that month), so 33 queries are judged.

| Set | Queries judged | nDCG@10 before | after | MRR@10 before | after | Good in top 3 before | after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Date set, all | 33 | 0.858 | 0.983 | 0.909 | 1.000 | 93.9% | 100% |
| Date set, another name or spelling | 27 | 0.830 | 0.982 | 0.889 | 1.000 | 92.6% | 100% |
| Date set, controls | 6 | 0.987 | 0.987 | 1.000 | 1.000 | 100% | 100% |
| World set, Arabic (PR #39's grades) | 37 | 0.474 | 0.474 | 0.815 | 0.815 | 86.5% | 86.5% |
| World set, English | 53 | 0.226 | 0.226 | 0.541 | 0.541 | 54.7% | 54.7% |
| 40 queries, Arabic | 26 | 0.772 | 0.772 | 0.887 | 0.887 | 92% | 92% |
| 40 queries, English | 13 | 0.707 | 0.707 | 0.864 | 0.864 | 77% | 77% |

No query of the world set or of the 40 changed its top 10, and the 12 spelling pairs keep their top 3.

What moved on the date set: «ثورة 17 أكتوبر» finds «ثورة 17 تشرين الأول» first (it was not in the top 10);
«مظاهرات تشرين الأول 1988» finds «مظاهرات أكتوبر 1988» (it had no results); «أحداث 7 مايو» and «انقلاب مارس 1949»
put the event above the day page or a person; queries that already found their article through a Wikipedia redirect
now also list the articles that write the month the other way (the timelines of «ثورة 25 يناير», «نهاية الملكية
العراقية», «مقتلة العلويين في سوريا 2025»).

Tried and dropped: writing ذي الحجة as ذو الحجة. ذي is ذو in another grammatical case, ذو is a common word, and the
day pages of the Gregorian calendar carry the Hijri dates in a calendar table in their leads, so «9 ذي الحجة» filled
with June day pages and lost «يوم عرفة» (date set nDCG@10 0.980 with it, 0.985 without, before the last two grades
were added). It is left as typed.

## Cost

| | Before | After |
| --- | --- | --- |
| CPU per search, 40 queries, first on a new isolate, p50 / p95 (two runs each, Node) | 3.73 / 7.94, 3.83 / 6.90 ms | 3.77 / 6.85, 3.71 / 6.51 ms |
| CPU per search, 90 world queries, first on a new isolate, p50 / p95 | 3.67 / 6.67, 3.76 / 6.78 ms | 3.83 / 6.23, 3.91 / 6.38 ms |
| CPU per search, 34 date queries, first on a new isolate, p50 / p95 | 4.25 to 4.59 / 7.28 to 8.81 ms | 4.93 to 5.15 / 11.15 to 11.37 ms |
| CPU per search, 34 date queries, files kept, p50 / p95 | 1.96 to 2.07 / 2.90 to 3.31 ms | 2.54 to 2.56 / 3.91 to 4.58 ms |
| Reads per search on a new isolate (asset files and D1 statements), date set, max / mean | 49 / 42.0 | 47 / 42.8 |
| Reads per search, world set, max / mean | 49 / 35.8 | 49 / 35.8 |
| Results page bytes | 40,327 / 44,123 / 40,087 B (the three pages `perf` weighs, with the stylesheet) | the same but 1 B on the first: the gold answer's "read at" time (9:48 against 10:31) |
| Static asset files | 18,449 | unchanged |

Node's CPU includes `node:sqlite` (D1 on Cloudflare is not the Worker's CPU) and the machine ran other work, so a
five-run median moves by a millisecond or more between runs; the date queries' p95 is the second highest of 34. A
query that names no month pays nothing but one regular expression test on the query. A query that names one reads up
to two other spellings' title-key and postings files (one when it names a title exactly) and asks the month's other
names in its one D1 statement.

## How to run it

`eval/dates/` has no tools of its own: copy `eval/src` and `eval/package.json` next to it, then
`node eval/dates/src/cli.ts run --base http://127.0.0.1:<port> --out <run.json>` and `node eval/dates/src/cli.ts score
<run.json>` (the CLI reads the set beside its own `src/`; do not commit the copy).
