# Performance budget

Measured 2026-12-11T12:29:25.065Z on http://127.0.0.1:8812 and in Node v24.22.1, with the shards in worker/public/wiki and the local D1 file; the queries of queries.json.

## Page weight

| Path | Status | Bytes | Gzip | Bytes with the stylesheet | Script tags |
| --- | --- | --- | --- | --- | --- |
| `/?hl=ar` | 200 | 11307 | 4169 | 33196 | 1 |
| `/?hl=en` | 200 | 10739 | 3896 | 32628 | 1 |
| `/search?q=%D8%B3%D8%B9%D8%B1%20%D8%A7%D9%84%D8%B0%D9%87%D8%A8%20%D8%A7%D9%84%D9%8A%D9%88%D9%85&hl=ar` | 200 | 22417 | 5922 | 44306 | 1 |
| `/search?q=%D8%A7%D9%84%D8%A3%D9%87%D8%B1%D8%A7%D9%85%D8%A7%D8%AA&hl=ar` | 200 | 26961 | 6701 | 48850 | 1 |
| `/search?q=pyramids+of+giza&hl=en` | 200 | 23649 | 6155 | 45538 | 1 |
| `/nour.css` | 200 | 21889 | 4911 | n/a | 0 |

## CPU time per search (ms, this machine)

| | p50 | p95 | Max |
| --- | --- | --- | --- |
| First request on a new isolate | 2.67 | 6.50 | 8.77 |
| Same request, files kept | 1.14 | 2.73 | 5.97 |

| Query | Cold | Warm | Warm wall time |
| --- | --- | --- | --- |
| سعر الذهب اليوم | 6.50 | 2.73 | 2.36 |
| الأهرامات | 4.75 | 1.62 | 1.63 |
| اهرامات الجيزه | 8.77 | 2.04 | 1.71 |
| مترو القاهرة | 3.41 | 1.93 | 2.01 |
| نجيب محفوظ | 3.19 | 1.68 | 1.67 |
| سعر الدولار في مصر | 4.01 | 2.03 | 2.20 |
| طقس القاهرة غدا | 3.43 | 1.55 | 1.99 |
| الدوري المصري | 2.71 | 2.63 | 2.25 |
| قناة السويس | 2.31 | 1.02 | 1.23 |
| كأس العالم 2026 | 3.45 | 1.60 | 2.32 |
| ابن خلدون | 2.47 | 1.45 | 1.62 |
| الذكاء الاصطناعي | 7.46 | 2.01 | 2.58 |
| أسعار البنزين | 2.56 | 1.13 | 1.33 |
| نهر النيل | 2.38 | 0.95 | 1.21 |
| البنك المركزي المصري | 2.61 | 1.19 | 1.41 |
| جامعة القاهرة | 2.21 | 0.99 | 1.17 |
| أم كلثوم | 7.82 | 1.73 | 2.20 |
| المتحف المصري الكبير | 3.55 | 1.89 | 2.79 |
| الخوارزمي | 1.81 | 0.73 | 0.84 |
| غزة | 3.30 | 1.50 | 1.58 |
| طريقة عمل الكشري | 1.60 | 0.58 | 0.70 |
| طريقة عمل الملوخية | 1.17 | 0.57 | 0.67 |
| طريقة تحضير الفلافل | 1.19 | 0.54 | 0.64 |
| طريقة عمل البسبوسة | 1.34 | 0.63 | 0.73 |
| أسعار الذهب اليوم | 2.96 | 1.46 | 1.75 |
| 10 كيلومتر إلى ميل | 0.42 | 0.32 | 0.34 |
| 1 أوقية كم جرام | 0.33 | 0.29 | 0.32 |
| طقس دبي | 2.77 | 1.08 | 1.29 |
| موسم الرياض | 2.65 | 1.28 | 1.58 |
| الدوري السعودي للمحترفين | 2.33 | 1.28 | 1.52 |
| مرفأ بيروت | 2.39 | 1.15 | 1.45 |
| البتراء | 2.16 | 0.93 | 1.02 |
| الدار البيضاء | 4.36 | 3.06 | 2.15 |
| المنتخب المغربي | 2.22 | 0.93 | 1.10 |
| الحرب الروسية الأوكرانية | 2.57 | 5.97 | 4.03 |
| تغير المناخ | 2.52 | 1.08 | 1.36 |
| شلون الجو في الكويت اليوم | 3.19 | 1.78 | 2.60 |
| pyramids of giza | 2.91 | 1.40 | 1.57 |
| suez canal | 3.25 | 1.58 | 2.24 |
| naguib mahfouz | 4.41 | 1.14 | 1.39 |
| cairo metro | 3.83 | 1.45 | 1.96 |
| gold price egypt | 3.18 | 1.57 | 1.91 |
| nile | 2.46 | 1.52 | 1.79 |
| umm kulthum | 3.40 | 1.68 | 2.38 |
| grand egyptian museum | 3.40 | 1.67 | 2.25 |
| ibn khaldun | 2.77 | 1.40 | 1.51 |
| egyptian pound exchange rate | 3.65 | 1.94 | 3.22 |
| how to make koshari | 1.54 | 0.66 | 0.77 |
| gold price today | 6.44 | 1.37 | 1.61 |
| 10 km to miles | 0.26 | 0.22 | 0.95 |
| ukraine war news | 3.14 | 1.16 | 1.47 |
| us election results | 2.81 | 1.11 | 2.52 |
| european union news | 2.94 | 1.28 | 1.57 |
| china economy | 3.39 | 1.45 | 1.76 |
| india news today | 6.21 | 0.85 | 1.07 |
| amazon rainforest deforestation | 3.02 | 1.14 | 1.65 |
| united nations general assembly | 4.77 | 1.80 | 3.22 |
| earthquake today | 2.18 | 0.79 | 0.95 |
| james webb space telescope | 3.12 | 3.44 | 3.35 |
| black hole | 2.42 | 1.02 | 1.32 |
| crispr gene editing | 2.82 | 0.96 | 1.27 |
| photosynthesis | 1.96 | 0.63 | 0.83 |
| theory of relativity | 2.64 | 1.06 | 1.35 |
| climate change | 2.80 | 1.25 | 1.61 |
| python programming | 2.35 | 0.78 | 0.98 |
| what is machine learning | 2.71 | 1.01 | 2.12 |
| linux | 2.28 | 0.75 | 0.92 |
| quantum computing | 2.67 | 0.90 | 1.13 |
| electric cars | 2.45 | 1.02 | 1.26 |
| chatgpt | 1.60 | 0.76 | 1.38 |
| premier league table | 2.95 | 0.87 | 1.24 |
| champions league results | 2.67 | 1.23 | 2.70 |
| nba scores | 2.22 | 0.93 | 1.75 |
| wimbledon | 1.27 | 0.65 | 0.93 |
| formula 1 standings | 3.83 | 1.17 | 2.50 |
| cricket world cup | 2.86 | 1.96 | 1.84 |
| how to tie a tie | 1.75 | 0.59 | 0.71 |
| how to boil an egg | 1.93 | 0.84 | 0.99 |
| how to change a tire | 1.49 | 0.72 | 0.94 |
| how to write a cover letter | 2.91 | 1.19 | 1.52 |
| how to reset an iphone | 2.00 | 0.80 | 1.02 |
| how to make pancakes | 1.12 | 0.71 | 1.59 |
| how to do cpr | 1.49 | 0.71 | 1.08 |
| dentist near me | 2.26 | 0.93 | 1.30 |
| london weather | 2.86 | 1.08 | 1.38 |
| pharmacy open now | 2.22 | 0.79 | 1.00 |
| pizza delivery near me | 2.67 | 0.80 | 1.85 |
| new york subway map | 3.53 | 3.76 | 2.54 |
| post office opening hours | 7.07 | 2.09 | 5.14 |
| weather tomorrow | 2.60 | 1.03 | 1.24 |
