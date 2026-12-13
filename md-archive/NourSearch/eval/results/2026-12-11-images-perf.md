# Performance budget: the Images tab and the strip on All (2026-12-11)

Measured 2026-12-11T01:17:20.461Z on http://127.0.0.1:8801 and in Node v24.22.1, with the shards in worker/public/wiki and the local D1 file.

## Page weight

| Path | Status | Bytes | Gzip | Bytes with the stylesheet | Script tags |
| --- | --- | --- | --- | --- | --- |
| `/?hl=ar` | 200 | 19220 | 5843 | 42605 | 1 |
| `/?hl=en` | 200 | 17214 | 5445 | 40599 | 1 |
| `/search?q=%D8%B3%D8%B9%D8%B1%20%D8%A7%D9%84%D8%B0%D9%87%D8%A8%20%D8%A7%D9%84%D9%8A%D9%88%D9%85&hl=ar` | 200 | 17042 | 5096 | 40427 | 1 |
| `/search?q=%D8%A7%D9%84%D8%A3%D9%87%D8%B1%D8%A7%D9%85%D8%A7%D8%AA&hl=ar` | 200 | 22186 | 6260 | 45571 | 1 |
| `/search?q=pyramids+of+giza&hl=en` | 200 | 18262 | 5713 | 41647 | 1 |
| `/nour.css` | 200 | 23385 | 5552 | n/a | 0 |

## CPU time per search (ms, this machine)

| | p50 | p95 | Max |
| --- | --- | --- | --- |
| First request on a new isolate | 4.86 | 7.78 | 10.98 |
| Same request, files kept | 2.12 | 4.63 | 6.14 |

| Query | Cold | Warm | Warm wall time |
| --- | --- | --- | --- |
| سعر الذهب اليوم | 9.65 | 5.66 | 8.74 |
| الأهرامات | 7.14 | 2.45 | 5.57 |
| اهرامات الجيزه | 10.98 | 6.14 | 10.86 |
| مترو القاهرة | 5.90 | 3.08 | 3.50 |
| نجيب محفوظ | 7.78 | 3.38 | 7.51 |
| سعر الدولار في مصر | 5.01 | 3.26 | 7.37 |
| طقس القاهرة غدا | 7.30 | 3.55 | 6.82 |
| الدوري المصري | 5.35 | 3.04 | 8.01 |
| قناة السويس | 4.83 | 2.06 | 4.55 |
| كأس العالم 2026 | 6.27 | 2.84 | 8.68 |
| ابن خلدون | 5.82 | 2.82 | 6.10 |
| الذكاء الاصطناعي | 7.33 | 2.73 | 2.69 |
| أسعار البنزين | 4.44 | 1.92 | 3.08 |
| نهر النيل | 5.49 | 2.15 | 2.23 |
| البنك المركزي المصري | 4.71 | 1.63 | 1.66 |
| جامعة القاهرة | 4.08 | 1.87 | 2.65 |
| أم كلثوم | 7.01 | 4.63 | 8.99 |
| المتحف المصري الكبير | 6.10 | 2.91 | 3.99 |
| الخوارزمي | 3.51 | 1.29 | 1.39 |
| غزة | 4.94 | 2.65 | 5.36 |
| طريقة عمل الكشري | 2.73 | 1.08 | 1.13 |
| طريقة عمل الملوخية | 2.15 | 1.23 | 2.09 |
| طريقة تحضير الفلافل | 2.10 | 1.07 | 3.10 |
| طريقة عمل البسبوسة | 2.52 | 1.22 | 2.20 |
| أسعار الذهب اليوم | 4.78 | 2.54 | 5.16 |
| 10 كيلومتر إلى ميل | 0.42 | 0.25 | 1.04 |
| 1 أوقية كم جرام | 0.26 | 0.36 | 2.59 |
| pyramids of giza | 4.89 | 2.12 | 4.72 |
| suez canal | 4.04 | 1.69 | 3.15 |
| naguib mahfouz | 4.24 | 2.05 | 5.97 |
| cairo metro | 5.25 | 2.55 | 8.31 |
| gold price egypt | 6.90 | 2.61 | 7.46 |
| nile | 3.98 | 1.31 | 2.60 |
| umm kulthum | 4.86 | 2.54 | 5.39 |
| grand egyptian museum | 4.96 | 2.57 | 3.05 |
| ibn khaldun | 4.39 | 1.67 | 2.98 |
| egyptian pound exchange rate | 4.35 | 2.05 | 3.91 |
| how to make koshari | 3.65 | 1.00 | 1.42 |
| gold price today | 5.17 | 2.10 | 4.03 |
| 10 km to miles | 0.20 | 0.19 | 1.13 |

## Before: quiet-results on the same machine, D1 and shards

`node eval/src/cli.ts perf --base http://127.0.0.1:8792` run from a checkout of `iiGreenFOXYT/quiet-results` (97b7d5a)
a minute before the run above. The sandbox's CPU numbers move by a millisecond or two between runs.

| | p50 | p95 | Max |
| --- | --- | --- | --- |
| First request on a new isolate | 4.65 | 8.60 | 10.13 |
| Same request, files kept | 1.95 | 3.37 | 5.64 |

## Stylesheets and the pages that link them

`nour.css` 23,385 bytes on every page, `pictures.css` 1,677 with the strip or the Images tab, `images.css` 2,609 on the
Images tab only.

| Page | HTML | Stylesheets | Total |
| --- | --- | --- | --- |
| All, «الأهرامات» (with the strip) | 22,186 | nour, pictures | 47,248 |
| All, «غزة» (with the strip; the heaviest of the 40 queries) | 22,674 | nour, pictures | 47,736 |
| All, «الذكاء الاصطناعي» (no strip) | 21,882 | nour | 45,267 |
| Images, «الأهرامات» (hl=ar) | 17,504 | nour, pictures, images | 45,175 |
| Images, "pyramids" (hl=en) | 18,370 | nour, pictures, images | 46,041 |
| Images, «سعر الذهب اليوم» (the heaviest of the 40 queries) | 20,882 | nour, pictures, images | 48,553 |

The Images grid stops at 32 pictures or 15,000 bytes (`GALLERY_LIMITS`), whichever comes first, so a page of long
Commons file names stays under the budget.

## The Images tab: CPU and subrequests

A scratch harness in Node (the same `handle`, shards read from disk once, the local D1 file), each of the 40 queries
with `&type=images`, five runs on a new isolate and five on a warm one, the median of each. Commons' answers were
fetched once from Wikimedia and replayed from disk, so no time is spent waiting on the network.

| Case | p50 | p95 | Max |
| --- | --- | --- | --- |
| New isolate, no Commons copy (the day's first reader: Commons is fetched, parsed and filtered) | 4.87 | 9.69 | 10.20 |
| New isolate, Commons copy in memory or the Cache API | 4.05 | 6.54 | 8.16 |
| Warm isolate | 1.54 | 2.57 | 3.77 |

Parsing and filtering one Commons answer (median 83 KB) costs 0.10 ms for `JSON.parse` and 0.36 ms for `readCommons`
on a warm isolate (37 answers). The slowest new-isolate searches are the first of a run and «اهرامات الجيزه», which is
10.13 ms on quiet-results too.

Subrequests per Images search on a new isolate with no Commons copy: p50 39, max 49, of which one leaves Cloudflare
(Commons' API); the rest are shard reads through the `ASSETS` binding and D1 queries, as on All. With a fresh copy, none
leaves Cloudflare. Each picture is then its own request to `/img/c/...`, which makes one fetch to upload.wikimedia.org
(and up to three redirects), two at most at once per isolate.

## Relevance

`node eval/src/cli.ts run` and `score` against this branch: Arabic nDCG@10 0.772, MRR@10 0.887; English nDCG@10 0.707,
MRR@10 0.864, the same as quiet-results. The API's ranking is unchanged; `type=images` answers `bad_query` there.
