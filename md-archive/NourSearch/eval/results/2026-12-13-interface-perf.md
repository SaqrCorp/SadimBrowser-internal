# Performance budget

Measured 2026-12-13T00:26:22.471Z on http://127.0.0.1:8787 and in Node v24.22.1, with the shards in worker/public/wiki and the local D1 file; the queries of queries.json.

## Page weight

| Path | Status | Bytes | Gzip | Bytes with the stylesheet | Script tags |
| --- | --- | --- | --- | --- | --- |
| `/?hl=ar` | 200 | 16715 | 5474 | 55216 | 1 |
| `/?hl=en` | 200 | 15731 | 4996 | 54232 | 1 |
| `/search?q=%D8%B3%D8%B9%D8%B1%20%D8%A7%D9%84%D8%B0%D9%87%D8%A8%20%D8%A7%D9%84%D9%8A%D9%88%D9%85&hl=ar` | 200 | 23765 | 5837 | 62266 | 1 |
| `/search?q=%D8%A7%D9%84%D8%A3%D9%87%D8%B1%D8%A7%D9%85%D8%A7%D8%AA&hl=ar` | 200 | 23872 | 5492 | 62373 | 1 |
| `/search?q=pyramids+of+giza&hl=en` | 200 | 22174 | 5175 | 60675 | 1 |
| `/nour.css` | 200 | 38501 | 9834 | n/a | 0 |

## CPU time per search (ms, this machine)

| | p50 | p95 | Max |
| --- | --- | --- | --- |
| First request on a new isolate | 2.16 | 5.31 | 8.80 |
| Same request, files kept | 1.09 | 2.33 | 3.61 |

| Query | Cold | Warm | Warm wall time |
| --- | --- | --- | --- |
| سعر الذهب اليوم | 5.61 | 3.61 | 2.28 |
| الأهرامات | 3.41 | 1.20 | 1.07 |
| اهرامات الجيزه | 4.86 | 2.33 | 1.62 |
| مترو القاهرة | 3.86 | 1.30 | 1.37 |
| نجيب محفوظ | 1.92 | 1.30 | 1.41 |
| سعر الدولار في مصر | 2.72 | 1.39 | 1.76 |
| طقس القاهرة غدا | 2.07 | 1.64 | 1.34 |
| الدوري المصري | 1.65 | 1.09 | 1.16 |
| قناة السويس | 2.04 | 0.92 | 1.16 |
| كأس العالم 2026 | 2.18 | 1.30 | 1.77 |
| ابن خلدون | 1.70 | 0.84 | 1.07 |
| الذكاء الاصطناعي | 6.42 | 2.76 | 2.23 |
| أسعار البنزين | 3.37 | 1.91 | 1.87 |
| نهر النيل | 2.20 | 1.10 | 1.27 |
| البنك المركزي المصري | 2.03 | 1.16 | 1.58 |
| جامعة القاهرة | 2.10 | 1.12 | 1.31 |
| أم كلثوم | 5.31 | 2.07 | 1.86 |
| المتحف المصري الكبير | 2.47 | 1.47 | 2.54 |
| الخوارزمي | 1.42 | 0.74 | 0.84 |
| غزة | 2.23 | 1.56 | 1.46 |
| طريقة عمل الكشري | 1.02 | 0.51 | 0.63 |
| طريقة عمل الملوخية | 0.93 | 0.52 | 0.62 |
| طريقة تحضير الفلافل | 0.77 | 0.49 | 0.59 |
| طريقة عمل البسبوسة | 1.00 | 0.60 | 0.70 |
| أسعار الذهب اليوم | 2.96 | 1.45 | 1.70 |
| 10 كيلومتر إلى ميل | 0.34 | 0.30 | 0.29 |
| 1 أوقية كم جرام | 0.30 | 0.28 | 0.74 |
| طقس دبي | 2.05 | 1.20 | 1.25 |
| موسم الرياض | 2.30 | 1.23 | 1.55 |
| الدوري السعودي للمحترفين | 1.96 | 1.15 | 1.38 |
| مرفأ بيروت | 1.89 | 1.03 | 1.30 |
| البتراء | 1.51 | 0.69 | 0.81 |
| الدار البيضاء | 1.76 | 0.92 | 1.09 |
| المنتخب المغربي | 1.69 | 0.89 | 1.07 |
| الحرب الروسية الأوكرانية | 2.57 | 1.39 | 1.40 |
| تغير المناخ | 1.69 | 0.92 | 1.09 |
| شلون الجو في الكويت اليوم | 3.30 | 1.58 | 1.94 |
| pyramids of giza | 2.43 | 1.11 | 1.43 |
| suez canal | 2.05 | 1.04 | 1.32 |
| naguib mahfouz | 1.85 | 0.91 | 1.19 |
| cairo metro | 6.65 | 1.20 | 1.52 |
| gold price egypt | 2.87 | 1.48 | 1.80 |
| nile | 1.84 | 0.83 | 1.08 |
| umm kulthum | 2.28 | 1.26 | 1.70 |
| grand egyptian museum | 2.54 | 1.41 | 2.06 |
| ibn khaldun | 2.16 | 2.28 | 1.91 |
| egyptian pound exchange rate | 2.88 | 1.45 | 2.13 |
| how to make koshari | 1.99 | 0.57 | 1.31 |
| gold price today | 2.73 | 1.31 | 1.62 |
| 10 km to miles | 0.21 | 0.18 | 0.18 |
| ukraine war news | 2.50 | 2.72 | 2.43 |
| us election results | 2.63 | 3.33 | 1.64 |
| european union news | 2.42 | 1.22 | 2.16 |
| china economy | 2.32 | 1.20 | 1.59 |
| india news today | 1.95 | 0.87 | 1.80 |
| amazon rainforest deforestation | 2.16 | 1.03 | 1.54 |
| united nations general assembly | 8.80 | 1.36 | 2.03 |
| earthquake today | 1.79 | 1.51 | 1.11 |
| james webb space telescope | 2.45 | 1.19 | 1.71 |
| black hole | 2.13 | 1.13 | 1.46 |
| crispr gene editing | 2.19 | 0.93 | 1.25 |
| photosynthesis | 1.04 | 0.56 | 0.77 |
| theory of relativity | 1.96 | 0.94 | 1.24 |
| climate change | 4.92 | 0.95 | 1.26 |
| python programming | 1.56 | 0.70 | 0.87 |
| what is machine learning | 2.11 | 1.04 | 1.77 |
| linux | 1.56 | 0.68 | 0.83 |
| quantum computing | 2.04 | 0.93 | 1.23 |
| electric cars | 2.33 | 1.12 | 1.46 |
| chatgpt | 1.39 | 0.83 | 1.51 |
| premier league table | 2.09 | 0.94 | 1.32 |
| champions league results | 2.43 | 1.18 | 1.78 |
| nba scores | 2.44 | 0.97 | 1.35 |
| wimbledon | 1.10 | 0.60 | 0.88 |
| formula 1 standings | 2.68 | 1.10 | 2.52 |
| cricket world cup | 2.34 | 1.23 | 1.71 |
| how to tie a tie | 1.52 | 0.61 | 1.36 |
| how to boil an egg | 3.97 | 0.79 | 0.98 |
| how to change a tire | 1.52 | 1.12 | 1.25 |
| how to write a cover letter | 2.33 | 1.08 | 1.41 |
| how to reset an iphone | 1.68 | 0.72 | 0.89 |
| how to make pancakes | 1.00 | 0.55 | 0.76 |
| how to do cpr | 1.22 | 0.88 | 1.91 |
| dentist near me | 2.18 | 1.07 | 1.27 |
| london weather | 2.18 | 1.12 | 1.42 |
| pharmacy open now | 2.35 | 0.85 | 1.10 |
| pizza delivery near me | 2.66 | 0.82 | 1.35 |
| new york subway map | 2.56 | 1.17 | 1.68 |
| post office opening hours | 2.34 | 0.98 | 1.67 |
| weather tomorrow | 1.50 | 0.76 | 1.02 |
