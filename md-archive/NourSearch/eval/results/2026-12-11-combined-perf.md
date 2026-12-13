# Performance budget

Measured 2026-12-11T04:40:45.729Z on http://127.0.0.1:8812 and in Node v24.22.1, with the shards in worker/public/wiki and the local D1 file; the queries of queries.json.

## Page weight

| Path | Status | Bytes | Gzip | Bytes with the stylesheet | Script tags |
| --- | --- | --- | --- | --- | --- |
| `/?hl=ar` | 200 | 19832 | 6030 | 39662 | 1 |
| `/?hl=en` | 200 | 16721 | 5474 | 36551 | 1 |
| `/search?q=%D8%B3%D8%B9%D8%B1%20%D8%A7%D9%84%D8%B0%D9%87%D8%A8%20%D8%A7%D9%84%D9%8A%D9%88%D9%85&hl=ar` | 200 | 21437 | 5736 | 41267 | 1 |
| `/search?q=%D8%A7%D9%84%D8%A3%D9%87%D8%B1%D8%A7%D9%85%D8%A7%D8%AA&hl=ar` | 200 | 24754 | 6352 | 44584 | 1 |
| `/search?q=pyramids+of+giza&hl=en` | 200 | 21064 | 5741 | 40894 | 1 |
| `/nour.css` | 200 | 19830 | 4483 | n/a | 0 |

## CPU time per search (ms, this machine)

| | p50 | p95 | Max |
| --- | --- | --- | --- |
| First request on a new isolate | 5.08 | 9.17 | 12.61 |
| Same request, files kept | 2.36 | 6.15 | 8.12 |

| Query | Cold | Warm | Warm wall time |
| --- | --- | --- | --- |
| سعر الذهب اليوم | 9.18 | 4.64 | 3.25 |
| الأهرامات | 7.33 | 2.74 | 2.37 |
| اهرامات الجيزه | 10.34 | 2.94 | 2.60 |
| مترو القاهرة | 6.14 | 3.73 | 3.26 |
| نجيب محفوظ | 5.29 | 2.51 | 2.49 |
| سعر الدولار في مصر | 6.12 | 2.60 | 2.19 |
| طقس القاهرة غدا | 5.14 | 2.39 | 2.82 |
| الدوري المصري | 4.92 | 2.58 | 2.58 |
| قناة السويس | 5.04 | 1.75 | 1.70 |
| كأس العالم 2026 | 5.30 | 2.58 | 2.53 |
| ابن خلدون | 5.87 | 4.54 | 2.09 |
| الذكاء الاصطناعي | 10.68 | 2.85 | 3.08 |
| أسعار البنزين | 4.52 | 1.95 | 1.88 |
| نهر النيل | 4.51 | 1.77 | 1.78 |
| البنك المركزي المصري | 4.30 | 1.95 | 1.97 |
| جامعة القاهرة | 4.28 | 1.81 | 1.80 |
| أم كلثوم | 12.61 | 3.87 | 3.47 |
| المتحف المصري الكبير | 7.60 | 4.28 | 3.62 |
| الخوارزمي | 3.27 | 1.52 | 1.33 |
| غزة | 5.08 | 2.36 | 2.37 |
| طريقة عمل الكشري | 2.25 | 1.04 | 0.98 |
| طريقة عمل الملوخية | 2.22 | 1.05 | 1.06 |
| طريقة تحضير الفلافل | 1.90 | 0.94 | 0.96 |
| طريقة عمل البسبوسة | 2.38 | 1.30 | 1.24 |
| أسعار الذهب اليوم | 4.59 | 2.46 | 3.18 |
| 10 كيلومتر إلى ميل | 0.49 | 0.33 | 0.33 |
| 1 أوقية كم جرام | 0.38 | 0.31 | 0.32 |
| طقس دبي | 4.97 | 2.61 | 2.07 |
| موسم الرياض | 6.66 | 3.84 | 3.45 |
| الدوري السعودي للمحترفين | 5.44 | 3.40 | 3.78 |
| مرفأ بيروت | 7.15 | 3.68 | 3.71 |
| البتراء | 4.96 | 1.39 | 1.30 |
| الدار البيضاء | 5.12 | 1.69 | 1.73 |
| المنتخب المغربي | 6.78 | 2.15 | 2.16 |
| الحرب الروسية الأوكرانية | 6.00 | 3.21 | 2.75 |
| تغير المناخ | 4.24 | 2.16 | 2.55 |
| شلون الجو في الكويت اليوم | 6.53 | 2.98 | 2.85 |
| pyramids of giza | 5.56 | 2.84 | 2.77 |
| suez canal | 5.25 | 2.03 | 2.05 |
| naguib mahfouz | 5.09 | 6.15 | 2.73 |
| cairo metro | 5.88 | 2.80 | 2.78 |
| gold price egypt | 6.44 | 3.58 | 3.00 |
| nile | 4.71 | 2.01 | 1.99 |
| umm kulthum | 6.18 | 3.44 | 3.66 |
| grand egyptian museum | 6.29 | 4.10 | 4.26 |
| ibn khaldun | 4.93 | 2.33 | 2.33 |
| egyptian pound exchange rate | 8.11 | 8.12 | 4.33 |
| how to make koshari | 6.34 | 1.18 | 0.84 |
| gold price today | 5.55 | 2.67 | 2.65 |
| 10 km to miles | 0.28 | 0.22 | 0.24 |
| ukraine war news | 5.41 | 2.60 | 2.61 |
| us election results | 5.88 | 2.90 | 2.91 |
| european union news | 5.14 | 2.60 | 2.60 |
| china economy | 5.76 | 6.94 | 3.55 |
| india news today | 7.61 | 1.65 | 1.66 |
| amazon rainforest deforestation | 5.39 | 2.61 | 2.60 |
| united nations general assembly | 6.33 | 3.60 | 3.59 |
| earthquake today | 4.06 | 7.89 | 2.88 |
| james webb space telescope | 5.92 | 2.97 | 3.00 |
| black hole | 4.57 | 2.22 | 2.06 |
| crispr gene editing | 4.99 | 3.11 | 3.26 |
| photosynthesis | 2.95 | 1.35 | 1.31 |
| theory of relativity | 5.03 | 2.22 | 2.27 |
| climate change | 5.07 | 2.63 | 3.08 |
| python programming | 3.81 | 1.42 | 1.42 |
| what is machine learning | 4.57 | 2.17 | 2.36 |
| linux | 3.78 | 1.42 | 1.41 |
| quantum computing | 4.80 | 1.89 | 1.90 |
| electric cars | 5.09 | 3.12 | 3.07 |
| chatgpt | 3.60 | 1.92 | 1.95 |
| premier league table | 4.61 | 1.71 | 2.19 |
| champions league results | 6.17 | 3.52 | 3.49 |
| nba scores | 4.79 | 1.69 | 1.94 |
| wimbledon | 2.35 | 1.48 | 1.43 |
| formula 1 standings | 9.17 | 2.21 | 2.61 |
| cricket world cup | 5.95 | 3.11 | 2.99 |
| how to tie a tie | 2.77 | 0.88 | 0.87 |
| how to boil an egg | 5.96 | 1.65 | 1.69 |
| how to change a tire | 2.90 | 1.58 | 1.70 |
| how to write a cover letter | 5.62 | 2.65 | 2.56 |
| how to reset an iphone | 4.45 | 1.50 | 1.52 |
| how to make pancakes | 2.60 | 1.24 | 1.26 |
| how to do cpr | 2.55 | 1.68 | 1.40 |
| dentist near me | 4.21 | 2.77 | 2.71 |
| london weather | 5.89 | 2.51 | 2.48 |
| pharmacy open now | 4.01 | 1.59 | 1.57 |
| pizza delivery near me | 4.00 | 1.40 | 1.83 |
| new york subway map | 6.10 | 6.76 | 2.79 |
| post office opening hours | 4.42 | 2.07 | 2.42 |
| weather tomorrow | 3.64 | 1.70 | 1.71 |
