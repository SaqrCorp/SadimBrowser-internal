# Performance budget

Measured 2026-12-13T01:29:19.822Z on http://127.0.0.1:8787 and in Node v24.22.1, with the shards in worker/public/wiki and the local D1 file; the queries of queries.json.

## Page weight

| Path | Status | Bytes | Gzip | Bytes with the stylesheet | Script tags |
| --- | --- | --- | --- | --- | --- |
| `/?hl=ar` | 200 | 16958 | 5577 | 53915 | 1 |
| `/?hl=en` | 200 | 15967 | 5102 | 52924 | 1 |
| `/search?q=%D8%B3%D8%B9%D8%B1%20%D8%A7%D9%84%D8%B0%D9%87%D8%A8%20%D8%A7%D9%84%D9%8A%D9%88%D9%85&hl=ar` | 200 | 23221 | 5373 | 60178 | 1 |
| `/search?q=%D8%A7%D9%84%D8%A3%D9%87%D8%B1%D8%A7%D9%85%D8%A7%D8%AA&hl=ar` | 200 | 22754 | 5279 | 59711 | 1 |
| `/search?q=pyramids+of+giza&hl=en` | 200 | 21113 | 4979 | 58070 | 1 |
| `/nour.css` | 200 | 36957 | 9560 | n/a | 0 |

## CPU time per search (ms, this machine)

| | p50 | p95 | Max |
| --- | --- | --- | --- |
| First request on a new isolate | 2.33 | 6.16 | 9.31 |
| Same request, files kept | 1.08 | 2.23 | 2.56 |

| Query | Cold | Warm | Warm wall time |
| --- | --- | --- | --- |
| سعر الذهب اليوم | 5.12 | 2.46 | 2.40 |
| الأهرامات | 2.94 | 1.34 | 1.26 |
| اهرامات الجيزه | 6.39 | 1.39 | 1.69 |
| مترو القاهرة | 2.96 | 1.88 | 1.68 |
| نجيب محفوظ | 3.89 | 1.58 | 1.27 |
| سعر الدولار في مصر | 4.25 | 1.68 | 1.77 |
| طقس القاهرة غدا | 2.42 | 1.20 | 1.27 |
| الدوري المصري | 1.80 | 1.37 | 1.49 |
| قناة السويس | 1.95 | 1.31 | 1.34 |
| كأس العالم 2026 | 2.23 | 1.23 | 1.55 |
| ابن خلدون | 1.68 | 0.85 | 1.15 |
| الذكاء الاصطناعي | 9.31 | 2.23 | 2.30 |
| أسعار البنزين | 4.94 | 2.53 | 2.19 |
| نهر النيل | 1.86 | 0.94 | 1.14 |
| البنك المركزي المصري | 2.60 | 1.33 | 2.21 |
| جامعة القاهرة | 2.04 | 1.30 | 1.37 |
| أم كلثوم | 6.98 | 1.81 | 2.67 |
| المتحف المصري الكبير | 2.60 | 1.51 | 2.24 |
| الخوارزمي | 1.50 | 0.99 | 1.31 |
| غزة | 2.65 | 1.59 | 1.64 |
| طريقة عمل الكشري | 0.99 | 0.57 | 0.64 |
| طريقة عمل الملوخية | 0.89 | 0.54 | 0.65 |
| طريقة تحضير الفلافل | 0.87 | 0.53 | 0.64 |
| طريقة عمل البسبوسة | 1.15 | 0.61 | 0.74 |
| أسعار الذهب اليوم | 2.57 | 1.66 | 1.91 |
| 10 كيلومتر إلى ميل | 0.40 | 0.29 | 0.30 |
| 1 أوقية كم جرام | 0.30 | 0.26 | 0.27 |
| طقس دبي | 2.25 | 1.29 | 1.46 |
| موسم الرياض | 2.43 | 1.35 | 1.76 |
| الدوري السعودي للمحترفين | 2.33 | 2.56 | 2.16 |
| مرفأ بيروت | 1.97 | 1.07 | 1.40 |
| البتراء | 1.49 | 0.68 | 0.79 |
| الدار البيضاء | 2.16 | 0.98 | 1.21 |
| المنتخب المغربي | 1.80 | 0.92 | 1.13 |
| الحرب الروسية الأوكرانية | 2.89 | 1.35 | 1.59 |
| تغير المناخ | 5.85 | 0.96 | 1.19 |
| شلون الجو في الكويت اليوم | 3.15 | 1.69 | 2.17 |
| pyramids of giza | 2.60 | 1.10 | 1.51 |
| suez canal | 2.26 | 1.24 | 1.53 |
| naguib mahfouz | 2.13 | 0.92 | 1.28 |
| cairo metro | 2.66 | 1.41 | 2.45 |
| gold price egypt | 3.17 | 1.59 | 2.00 |
| nile | 2.17 | 1.13 | 1.16 |
| umm kulthum | 2.55 | 1.22 | 1.84 |
| grand egyptian museum | 2.85 | 1.57 | 2.31 |
| ibn khaldun | 2.28 | 1.01 | 1.36 |
| egyptian pound exchange rate | 7.26 | 1.90 | 2.85 |
| how to make koshari | 1.44 | 0.56 | 0.73 |
| gold price today | 3.55 | 1.42 | 1.79 |
| 10 km to miles | 0.23 | 0.18 | 0.18 |
| ukraine war news | 2.70 | 1.60 | 2.83 |
| us election results | 2.82 | 1.08 | 1.85 |
| european union news | 2.53 | 1.20 | 1.63 |
| china economy | 2.70 | 1.20 | 1.70 |
| india news today | 2.02 | 0.88 | 1.18 |
| amazon rainforest deforestation | 2.39 | 1.00 | 1.71 |
| united nations general assembly | 2.79 | 1.42 | 2.69 |
| earthquake today | 1.77 | 0.90 | 1.19 |
| james webb space telescope | 2.48 | 1.27 | 2.52 |
| black hole | 2.19 | 0.95 | 1.33 |
| crispr gene editing | 2.09 | 1.08 | 1.73 |
| photosynthesis | 1.18 | 0.53 | 0.82 |
| theory of relativity | 2.13 | 1.02 | 1.42 |
| climate change | 2.40 | 1.00 | 1.34 |
| python programming | 1.63 | 0.68 | 0.89 |
| what is machine learning | 1.99 | 0.87 | 1.20 |
| linux | 1.74 | 0.71 | 0.90 |
| quantum computing | 2.18 | 0.96 | 1.33 |
| electric cars | 2.51 | 1.17 | 1.59 |
| chatgpt | 1.48 | 0.82 | 1.67 |
| premier league table | 2.06 | 0.93 | 1.43 |
| champions league results | 2.59 | 1.18 | 1.98 |
| nba scores | 2.72 | 1.12 | 1.51 |
| wimbledon | 1.19 | 0.63 | 1.04 |
| formula 1 standings | 2.90 | 1.25 | 1.92 |
| cricket world cup | 2.73 | 2.13 | 1.97 |
| how to tie a tie | 1.93 | 0.62 | 0.80 |
| how to boil an egg | 2.15 | 0.80 | 1.03 |
| how to change a tire | 1.54 | 0.94 | 1.33 |
| how to write a cover letter | 2.33 | 2.56 | 2.18 |
| how to reset an iphone | 1.80 | 0.73 | 0.91 |
| how to make pancakes | 1.14 | 0.57 | 0.84 |
| how to do cpr | 1.39 | 0.65 | 1.21 |
| dentist near me | 3.67 | 1.01 | 1.39 |
| london weather | 2.52 | 1.23 | 1.66 |
| pharmacy open now | 2.59 | 0.91 | 1.23 |
| pizza delivery near me | 6.16 | 0.87 | 1.61 |
| new york subway map | 2.79 | 1.26 | 1.91 |
| post office opening hours | 2.77 | 1.00 | 1.90 |
| weather tomorrow | 2.03 | 0.88 | 1.20 |
