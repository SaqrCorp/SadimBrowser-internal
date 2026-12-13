# Performance budget

Measured 2026-12-11T12:58:58.981Z on http://127.0.0.1:8812 and in Node v24.22.1, with the shards in worker/public/wiki and the local D1 file; the queries of queries.json.

## Page weight

| Path | Status | Bytes | Gzip | Bytes with the stylesheet | Script tags |
| --- | --- | --- | --- | --- | --- |
| `/?hl=ar` | 200 | 9555 | 3428 | 31155 | 1 |
| `/?hl=en` | 200 | 8987 | 3155 | 30587 | 1 |
| `/search?q=%D8%B3%D8%B9%D8%B1%20%D8%A7%D9%84%D8%B0%D9%87%D8%A8%20%D8%A7%D9%84%D9%8A%D9%88%D9%85&hl=ar` | 200 | 20635 | 5160 | 42235 | 1 |
| `/search?q=%D8%A7%D9%84%D8%A3%D9%87%D8%B1%D8%A7%D9%85%D8%A7%D8%AA&hl=ar` | 200 | 23706 | 5713 | 45306 | 1 |
| `/search?q=pyramids+of+giza&hl=en` | 200 | 21867 | 5378 | 43467 | 1 |
| `/nour.css` | 200 | 21600 | 4910 | n/a | 0 |

## CPU time per search (ms, this machine)

| | p50 | p95 | Max |
| --- | --- | --- | --- |
| First request on a new isolate | 2.69 | 6.05 | 8.36 |
| Same request, files kept | 1.15 | 2.18 | 3.32 |

| Query | Cold | Warm | Warm wall time |
| --- | --- | --- | --- |
| سعر الذهب اليوم | 6.05 | 2.66 | 2.66 |
| الأهرامات | 4.12 | 1.49 | 1.65 |
| اهرامات الجيزه | 4.98 | 1.77 | 1.54 |
| مترو القاهرة | 3.83 | 1.97 | 1.53 |
| نجيب محفوظ | 3.67 | 1.71 | 1.63 |
| سعر الدولار في مصر | 3.91 | 2.34 | 2.11 |
| طقس القاهرة غدا | 3.03 | 1.48 | 1.60 |
| الدوري المصري | 2.74 | 1.50 | 1.54 |
| قناة السويس | 3.52 | 0.96 | 1.12 |
| كأس العالم 2026 | 2.73 | 1.40 | 1.60 |
| ابن خلدون | 2.77 | 1.19 | 1.40 |
| الذكاء الاصطناعي | 8.36 | 1.83 | 2.01 |
| أسعار البنزين | 3.32 | 1.30 | 1.51 |
| نهر النيل | 2.20 | 1.19 | 1.41 |
| البنك المركزي المصري | 3.07 | 1.18 | 1.42 |
| جامعة القاهرة | 2.39 | 0.99 | 1.23 |
| أم كلثوم | 7.09 | 1.77 | 2.27 |
| المتحف المصري الكبير | 3.51 | 1.66 | 2.14 |
| الخوارزمي | 1.84 | 0.75 | 0.82 |
| غزة | 2.55 | 1.52 | 1.58 |
| طريقة عمل الكشري | 1.37 | 0.57 | 0.71 |
| طريقة عمل الملوخية | 1.45 | 0.59 | 0.68 |
| طريقة تحضير الفلافل | 1.06 | 0.52 | 0.61 |
| طريقة عمل البسبوسة | 1.36 | 0.64 | 0.80 |
| أسعار الذهب اليوم | 3.47 | 2.18 | 3.44 |
| 10 كيلومتر إلى ميل | 0.54 | 0.41 | 0.44 |
| 1 أوقية كم جرام | 0.45 | 0.40 | 0.44 |
| طقس دبي | 2.92 | 1.44 | 1.70 |
| موسم الرياض | 3.31 | 1.80 | 3.16 |
| الدوري السعودي للمحترفين | 3.24 | 1.85 | 1.76 |
| مرفأ بيروت | 2.12 | 1.15 | 2.22 |
| البتراء | 2.03 | 0.96 | 1.06 |
| الدار البيضاء | 2.51 | 1.24 | 1.40 |
| المنتخب المغربي | 2.36 | 0.94 | 1.67 |
| الحرب الروسية الأوكرانية | 2.53 | 1.46 | 1.90 |
| تغير المناخ | 2.69 | 1.18 | 1.37 |
| شلون الجو في الكويت اليوم | 3.19 | 1.50 | 1.85 |
| pyramids of giza | 2.95 | 1.22 | 1.55 |
| suez canal | 2.36 | 1.04 | 1.25 |
| naguib mahfouz | 2.37 | 1.09 | 1.30 |
| cairo metro | 3.10 | 1.61 | 2.71 |
| gold price egypt | 3.44 | 2.03 | 2.33 |
| nile | 2.42 | 1.08 | 1.25 |
| umm kulthum | 3.16 | 1.47 | 2.08 |
| grand egyptian museum | 3.78 | 1.80 | 2.25 |
| ibn khaldun | 3.00 | 1.81 | 2.18 |
| egyptian pound exchange rate | 8.19 | 3.32 | 2.70 |
| how to make koshari | 1.51 | 0.69 | 0.78 |
| gold price today | 5.14 | 1.32 | 1.59 |
| 10 km to miles | 0.25 | 0.19 | 0.22 |
| ukraine war news | 3.66 | 1.18 | 1.58 |
| us election results | 2.64 | 1.03 | 1.58 |
| european union news | 3.17 | 1.33 | 1.68 |
| china economy | 2.68 | 1.27 | 1.64 |
| india news today | 6.00 | 0.84 | 1.05 |
| amazon rainforest deforestation | 2.43 | 1.00 | 1.59 |
| united nations general assembly | 4.58 | 1.49 | 2.23 |
| earthquake today | 1.90 | 0.80 | 1.64 |
| james webb space telescope | 2.77 | 1.25 | 1.86 |
| black hole | 2.40 | 0.99 | 1.31 |
| crispr gene editing | 2.16 | 0.92 | 1.20 |
| photosynthesis | 2.46 | 0.80 | 0.86 |
| theory of relativity | 2.64 | 1.07 | 1.33 |
| climate change | 3.31 | 1.15 | 2.55 |
| python programming | 1.98 | 0.69 | 0.87 |
| what is machine learning | 2.37 | 0.91 | 1.15 |
| linux | 2.37 | 0.73 | 0.88 |
| quantum computing | 2.59 | 1.02 | 1.19 |
| electric cars | 3.29 | 1.04 | 1.29 |
| chatgpt | 1.75 | 0.79 | 1.40 |
| premier league table | 2.74 | 0.94 | 2.10 |
| champions league results | 2.67 | 1.49 | 2.25 |
| nba scores | 2.48 | 1.25 | 2.64 |
| wimbledon | 2.34 | 0.70 | 0.99 |
| formula 1 standings | 3.63 | 1.48 | 2.07 |
| cricket world cup | 3.45 | 1.31 | 1.90 |
| how to tie a tie | 1.62 | 0.76 | 0.89 |
| how to boil an egg | 2.64 | 0.98 | 1.08 |
| how to change a tire | 1.89 | 1.02 | 1.29 |
| how to write a cover letter | 2.95 | 3.00 | 2.41 |
| how to reset an iphone | 2.22 | 0.77 | 0.94 |
| how to make pancakes | 1.26 | 0.59 | 0.80 |
| how to do cpr | 2.09 | 0.85 | 1.23 |
| dentist near me | 2.89 | 0.99 | 1.33 |
| london weather | 2.82 | 1.23 | 1.50 |
| pharmacy open now | 2.54 | 0.89 | 1.09 |
| pizza delivery near me | 2.89 | 0.87 | 1.46 |
| new york subway map | 3.25 | 1.15 | 1.76 |
| post office opening hours | 6.41 | 0.94 | 1.76 |
| weather tomorrow | 1.89 | 0.75 | 0.94 |
