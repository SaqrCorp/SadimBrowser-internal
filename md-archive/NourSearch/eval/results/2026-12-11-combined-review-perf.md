# Performance budget

Measured 2026-12-11T05:36:35.382Z on http://127.0.0.1:8812 and in Node v24.22.1, with the shards in worker/public/wiki and the local D1 file; the queries of queries.json.

## Page weight

| Path | Status | Bytes | Gzip | Bytes with the stylesheet | Script tags |
| --- | --- | --- | --- | --- | --- |
| `/?hl=ar` | 200 | 16961 | 5046 | 36846 | 1 |
| `/?hl=en` | 200 | 14242 | 4559 | 34127 | 1 |
| `/search?q=%D8%B3%D8%B9%D8%B1%20%D8%A7%D9%84%D8%B0%D9%87%D8%A8%20%D8%A7%D9%84%D9%8A%D9%88%D9%85&hl=ar` | 200 | 22703 | 5884 | 42588 | 1 |
| `/search?q=%D8%A7%D9%84%D8%A3%D9%87%D8%B1%D8%A7%D9%85%D8%A7%D8%AA&hl=ar` | 200 | 28056 | 6893 | 47941 | 1 |
| `/search?q=pyramids+of+giza&hl=en` | 200 | 24293 | 6309 | 44178 | 1 |
| `/nour.css` | 200 | 19885 | 4496 | n/a | 0 |

## CPU time per search (ms, this machine)

| | p50 | p95 | Max |
| --- | --- | --- | --- |
| First request on a new isolate | 2.66 | 6.34 | 8.49 |
| Same request, files kept | 1.16 | 2.07 | 3.19 |

| Query | Cold | Warm | Warm wall time |
| --- | --- | --- | --- |
| سعر الذهب اليوم | 6.29 | 2.67 | 2.35 |
| الأهرامات | 3.60 | 1.37 | 1.45 |
| اهرامات الجيزه | 6.55 | 1.73 | 1.52 |
| مترو القاهرة | 4.13 | 1.32 | 1.55 |
| نجيب محفوظ | 3.57 | 1.76 | 1.69 |
| سعر الدولار في مصر | 3.99 | 2.16 | 2.12 |
| طقس القاهرة غدا | 2.89 | 1.55 | 1.87 |
| الدوري المصري | 2.68 | 2.37 | 1.95 |
| قناة السويس | 2.32 | 1.00 | 1.16 |
| كأس العالم 2026 | 2.59 | 1.36 | 1.57 |
| ابن خلدون | 2.76 | 1.21 | 1.44 |
| الذكاء الاصطناعي | 8.49 | 1.89 | 2.10 |
| أسعار البنزين | 3.37 | 1.16 | 1.39 |
| نهر النيل | 2.23 | 1.20 | 1.43 |
| البنك المركزي المصري | 3.07 | 1.21 | 1.43 |
| جامعة القاهرة | 2.23 | 1.01 | 1.20 |
| أم كلثوم | 5.50 | 2.07 | 2.38 |
| المتحف المصري الكبير | 3.03 | 1.64 | 2.16 |
| الخوارزمي | 1.66 | 0.74 | 0.83 |
| غزة | 2.55 | 1.52 | 2.19 |
| طريقة عمل الكشري | 1.22 | 0.57 | 0.68 |
| طريقة عمل الملوخية | 1.19 | 0.56 | 0.67 |
| طريقة تحضير الفلافل | 1.00 | 0.53 | 0.63 |
| طريقة عمل البسبوسة | 1.39 | 0.65 | 0.76 |
| أسعار الذهب اليوم | 2.84 | 1.49 | 1.71 |
| 10 كيلومتر إلى ميل | 0.40 | 0.29 | 0.32 |
| 1 أوقية كم جرام | 0.32 | 0.29 | 0.31 |
| طقس دبي | 2.75 | 1.04 | 1.28 |
| موسم الرياض | 2.55 | 1.25 | 1.57 |
| الدوري السعودي للمحترفين | 2.40 | 1.28 | 1.50 |
| مرفأ بيروت | 2.26 | 1.14 | 1.42 |
| البتراء | 1.94 | 0.95 | 1.02 |
| الدار البيضاء | 2.71 | 1.22 | 1.40 |
| المنتخب المغربي | 2.66 | 1.03 | 1.69 |
| الحرب الروسية الأوكرانية | 2.74 | 1.52 | 1.97 |
| تغير المناخ | 2.29 | 1.16 | 1.36 |
| شلون الجو في الكويت اليوم | 4.36 | 2.04 | 2.31 |
| pyramids of giza | 3.45 | 1.55 | 1.90 |
| suez canal | 3.43 | 1.45 | 1.59 |
| naguib mahfouz | 2.87 | 1.18 | 1.41 |
| cairo metro | 3.22 | 1.64 | 2.75 |
| gold price egypt | 3.25 | 1.62 | 1.92 |
| nile | 2.66 | 1.26 | 1.30 |
| umm kulthum | 3.47 | 1.62 | 2.22 |
| grand egyptian museum | 3.94 | 1.94 | 2.36 |
| ibn khaldun | 3.22 | 1.59 | 2.32 |
| egyptian pound exchange rate | 7.23 | 3.19 | 2.84 |
| how to make koshari | 1.63 | 0.63 | 0.76 |
| gold price today | 5.78 | 1.39 | 1.78 |
| 10 km to miles | 0.24 | 0.19 | 0.21 |
| ukraine war news | 3.12 | 1.12 | 1.41 |
| us election results | 2.68 | 1.04 | 1.63 |
| european union news | 3.07 | 1.28 | 1.61 |
| china economy | 2.78 | 1.30 | 2.55 |
| india news today | 2.05 | 0.84 | 1.16 |
| amazon rainforest deforestation | 2.43 | 1.12 | 1.66 |
| united nations general assembly | 6.47 | 1.54 | 2.27 |
| earthquake today | 2.10 | 0.81 | 0.97 |
| james webb space telescope | 2.89 | 1.25 | 1.87 |
| black hole | 2.56 | 1.11 | 1.39 |
| crispr gene editing | 2.24 | 0.99 | 1.28 |
| photosynthesis | 5.53 | 0.65 | 0.85 |
| theory of relativity | 2.52 | 1.03 | 1.43 |
| climate change | 3.11 | 1.54 | 1.86 |
| python programming | 2.14 | 0.73 | 0.89 |
| what is machine learning | 2.33 | 0.89 | 2.03 |
| linux | 1.90 | 0.72 | 0.85 |
| quantum computing | 2.58 | 0.98 | 1.23 |
| electric cars | 2.74 | 1.10 | 1.48 |
| chatgpt | 1.79 | 0.78 | 1.42 |
| premier league table | 4.99 | 0.89 | 1.29 |
| champions league results | 2.61 | 1.26 | 2.00 |
| nba scores | 2.66 | 0.98 | 1.36 |
| wimbledon | 1.38 | 0.65 | 0.96 |
| formula 1 standings | 3.69 | 1.43 | 3.32 |
| cricket world cup | 3.56 | 1.39 | 1.98 |
| how to tie a tie | 1.70 | 0.60 | 0.74 |
| how to boil an egg | 2.20 | 0.86 | 0.98 |
| how to change a tire | 1.51 | 0.72 | 0.94 |
| how to write a cover letter | 2.69 | 1.24 | 1.60 |
| how to reset an iphone | 2.05 | 0.78 | 0.94 |
| how to make pancakes | 1.14 | 0.59 | 0.78 |
| how to do cpr | 1.87 | 0.80 | 1.18 |
| dentist near me | 2.49 | 0.99 | 1.30 |
| london weather | 2.87 | 1.48 | 1.50 |
| pharmacy open now | 2.08 | 0.80 | 1.00 |
| pizza delivery near me | 2.48 | 0.90 | 1.44 |
| new york subway map | 3.03 | 1.12 | 1.68 |
| post office opening hours | 6.34 | 1.48 | 2.84 |
| weather tomorrow | 1.84 | 0.78 | 0.97 |
