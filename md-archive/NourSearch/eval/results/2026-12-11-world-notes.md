# Nour against other engines on a world query set, 2026-12-11: method, numbers, gaps and limits

Read with `2026-12-11-world.md` (the report `node eval/src/cli.ts score` writes from several runs). This round adds
no ranking change: it widens the test set past Egypt and measures Nour beside the engines an international reader
already uses, on the same queries and the same judgments.

## What was added

- **Queries (`queries.json`, 40 to 90):** 40 English queries from outside the Middle East and North Africa, en-014 to
  en-053: world news (8), science (6), technology (6), sports (6), how-to (7) and local services typed the way people
  type them (7: "dentist near me", "london weather", "pharmacy open now", "pizza delivery near me", "new york subway
  map", "post office opening hours", "weather tomorrow"). 10 Arabic queries from outside Egypt, ar-028 to ar-037: the
  Gulf («طقس دبي», «موسم الرياض», «الدوري السعودي للمحترفين», «شلون الجو في الكويت اليوم» in Gulf dialect), the
  Levant («مرفأ بيروت», «البتراء»), the Maghreb («الدار البيضاء», «المنتخب المغربي») and world topics («الحرب الروسية
  الأوكرانية», «تغير المناخ»). The set is now 37 Arabic and 53 English queries. Local services, how-to pages that only
  the open web holds and the Kuwaiti weather question carry the new `need` value `web` (`src/sets.ts`).
- **Runs (`runs/2026-12-11-*.json`, the shape `src/run.ts` writes):** Nour twice and five engines.
- **Judgments:** 2,112 pages, every page in any run's top 10 that had no grade, in `judgments/codesmith.jsonl` (561 to
  2,673 lines). No page in any top 10 is unjudged.
- **Scoring:** `node eval/src/cli.ts score <run> <run> ...` now compares several runs (`compare` and `compareMarkdown`
  in `src/score.ts`): per engine and language the coverage, nDCG@10, MRR@10, a good result in the top 3, the same on
  the queries every engine answered, the share of each top 10 in the query's language, and nDCG@10 with results in
  another language counted as 0.

## Method

**Nour.** Two local servers, one request at a time with `node eval/src/cli.ts run`:

| Run | Server | What it searches |
| --- | --- | --- |
| `nour-arabic` | `wrangler dev` on port 8808, branch `iiGreenFOXYT/quiet-results` at `97b7d5a`, unchanged | The 200,000-article `wiki-ar-20261206` shards and the news index of 2026-12-10T21:28:53Z (`sources/feeds.json`: 21 Arabic and 6 English feeds) |
| `nour-english-sample` | The throwaway capture stack on port 8794 (worktree `/tmp/codesmith/capture`, `d7ddd62`, never pushed) | The same, plus 20,000 English Wikipedia articles from 1 of the 69 files of the English dump |

`nour-arabic` reproduces the quiet-results baseline exactly on the 40 earlier queries with the 561 earlier
judgments: Arabic nDCG@10 0.772 and MRR@10 0.887, English 0.707 and 0.864. The numbers below are lower because the
judgments now include the other engines' pages (see "Why Nour's numbers fell").

**Other engines.** Chromium 1228 through Playwright 1.61.1, a plain Chrome 141 user agent on Linux, `en-US`, a
1280 x 900 window, no login, no cookies but the engine's own, nothing clicked, no captcha touched. One page at a
time, round-robin across the engines that were still answering, each engine's loads at least 12 seconds apart (at
most 5 a minute; a throttle, never a retry), between 01:03 and 01:22 UTC. The 50 new queries went first. The
addresses asked for:

| Engine | Address | Organic results read from |
| --- | --- | --- |
| Google | `https://www.google.com/search?q=<q>&hl=<ar or en>` | links holding a result heading in `#search` |
| Bing | `https://www.bing.com/search?q=<q>&setlang=<ar or en>` | `#b_results > li.b_algo`, the target read from Bing's `u` parameter |
| DuckDuckGo | `https://duckduckgo.com/?q=<q>&kl=wt-wt` | `article[data-testid="result"]` |
| Brave Search | `https://search.brave.com/search?q=<q>&source=web` | `#results .snippet[data-type="web"]` |
| Kagi | `https://kagi.com/search?q=<q>` | result blocks, for a visitor without an account |

No region was set: each engine placed the sandbox itself, so "near me" and "weather tomorrow" were answered for US
cities (Bing chose places in Oregon, Washington and California; Google spread over Colorado, New Mexico, Nevada and
others). Every result link Google gave was a `google.com/goto?url=` redirect; after the searches its target was read
from the redirect's `Location` header without opening the page in the browser (740 links, about 950 requests in all
with second tries, mostly one at a time). 41 links (4.5% of Google's results) gave no target and stay in the run as
Google's address; they were judged from the title and snippet.
Ads, news carousels and answer boxes were not read: only the organic list, so an engine's instant answer for
"london weather" or "10 km to miles" earns nothing here, as Nour's unit card earns nothing.

**Judging.** One judge, [code]smith, pooled: every page in any run's top 10 got a grade by `README.md`'s scale,
from what the page itself says (its title, description and opening text, read once with a plain browser user agent;
Wikipedia pages through the MediaWiki API, 20 titles a request). Where the page would not load (403, a bot check, a
script-only shell) the grade came from the engine's title and snippet, and the line carries a `note` (335 of the
2,112). Grades follow the earlier rounds so the old judgments keep their meaning: they judge the topic, not the
language, so an Arabic article that answers an English query keeps its grade, and the language is measured
separately (the second table of `2026-12-11-world.md`). For a "near me" or "open now" query a listing for the city
the engine chose answers it (2), the listing for the user's own area would be best (3). A stale story dated months
ago for a "today" query is 1. A results page about a different sense of the words (Bing's "Make" automation software
for "how to make pancakes", JCPenney for "european union news", a Spanish film for "wimbledon") is 0.

## Coverage and blocks

| Engine | Loads | Answered | What happened |
| --- | --- | --- | --- |
| Google | 91 (one a pilot) | 90 of 90 | A results page every time; no captcha this run (the gallery task's capture of the same hour got a reCAPTCHA page) |
| Bing | 91 (one a pilot) | 70 of 90: 53 of 53 English, 17 of 37 Arabic | 20 Arabic queries came back blank or saying «لا توجد نتائج» (no results), among them «نجيب محفوظ» and «قناة السويس»; kept as screenshots, counted as not answered, not tried again |
| DuckDuckGo | 2 | 0 | Both loads went to `static-pages/home-error/418.html` ("Unexpected error"); stopped |
| Brave Search | 2 | 0 | HTTP 429 twice; stopped (the gallery task saw its "Verifying you're not a bot" page) |
| Kagi | 2 | 0 | Cloudflare's "Verify you are human" check at `kagi.com/turnstile` twice; stopped. Kagi also needs an account to search |

The two loads of each stopped engine were a pilot on en-014 and the first full-run load (ar-028): two blocks in a
row, so the rule stopped them.

## Results

nDCG@10 and MRR@10 over the queries each engine answered, pooled judgments (`2026-12-11-world.md`):

| Engine | ar answered | ar nDCG@10 | ar MRR@10 | en answered | en nDCG@10 | en MRR@10 | en nDCG@10, English results only |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Nour, Arabic index (`nour-arabic`) | 37 of 37 | 0.474 | 0.815 | 53 of 53 | 0.226 | 0.541 | 0.001 |
| Nour, with the English sample | 37 of 37 | 0.474 | 0.815 | 53 of 53 | 0.025 | 0.000 | 0.025 |
| Google | 37 of 37 | 0.539 | 0.739 | 53 of 53 | 0.529 | 0.876 | 0.526 |
| Bing | 17 of 37 | 0.407 | 0.490 | 53 of 53 | 0.671 | 0.783 | 0.651 |
| DuckDuckGo, Brave Search, Kagi | 0 | not measured | not measured | 0 | not measured | not measured | not measured |

On the queries all three answered with results (14 Arabic, 45 English): Arabic nDCG@10 Nour 0.470, Google 0.514,
Bing 0.494 and MRR@10 0.929, 0.768, 0.595; English nDCG@10 Nour 0.231 (0.030 with the English sample), Google 0.511,
Bing 0.696.

### By kind of query

Mean nDCG@10 per group; "best other" is the better of Google and Bing on each query.

| Group | Queries | Nour, Arabic index | Nour, English sample | Google | Bing | Best other |
| --- | --- | --- | --- | --- | --- | --- |
| en: Egypt set (en-001 to en-013) | 13 | 0.306 | 0.009 | 0.519 | 0.673 | 0.828 |
| en: world news | 8 | 0.148 | 0.029 | 0.664 | 0.551 | 0.886 |
| en: science | 6 | 0.438 | 0.026 | 0.352 | 0.810 | 0.810 |
| en: technology | 6 | 0.395 | 0.083 | 0.408 | 0.802 | 0.802 |
| en: sports | 6 | 0.153 | 0.037 | 0.421 | 0.688 | 0.765 |
| en: how-to | 7 | 0.069 | 0.010 | 0.683 | 0.526 | 0.934 |
| en: local services | 7 | 0.060 | 0.007 | 0.589 | 0.707 | 0.906 |
| ar: Egypt set (ar-001 to ar-027) | 27 | 0.478 | 0.478 | 0.536 | 0.405 (10 answered) | 0.604 |
| ar: Gulf, Levant, Maghreb, world (ar-028 to ar-037) | 10 | 0.465 | 0.465 | 0.548 | 0.410 (7 answered) | 0.730 |

## Where Nour is behind for an international reader, in order of impact

Loss is the sum over a group's queries of (best other engine's nDCG@10 minus Nour's), Nour on the Arabic index as it
would ship today; "for the reader" counts Nour's results in another language as 0, as a reader who does not read
Arabic sees them. Divided by 53 (English) it is what the group takes off English nDCG@10.

1. **English answers in English: 25 reference queries (science, technology, history, people, places, "china
   economy", "united nations general assembly") and, through them, every English query.** Nour answers English with
   Arabic Wikipedia through English titles: 3% of its English top 10 is in English, and nDCG@10 with English results
   only is 0.001 against Google's 0.526 and Bing's 0.651. On these 25 queries the topic is often right ("theory of
   relativity" 0.58, «نسبية» articles graded 3) so the topical loss is 10.2, but for the reader it is 20.1 (0.38 of
   English nDCG@10). The English sample makes it worse, not better: with 20,000 random English articles the Arabic
   answers leave the English page and unrelated English titles take their place ("pyramids of giza" gives
   Transamerica Pyramid and Luxor Las Vegas; "james webb space telescope" gives nothing), so English nDCG@10 falls from
   0.226 to 0.025 and MRR@10 from 0.541 to 0.000. English Wikipedia helps only complete, and until it is, the Arabic
   article should stay as the fallback when no English page matches well.
2. **Live and local answers: 18 queries (15 English, 3 Arabic), loss 14.5 topical and 15.5 for the reader (the
   English part 13.2, 0.25 of English nDCG@10).** Weather for a named or nearby place ("london weather", "weather tomorrow", «طقس دبي», «شلون
   الجو في الكويت اليوم», «طقس القاهرة غدا»), "near me" and "open now" services, league tables and scores ("premier
   league table", "nba scores", "champions league results", "formula 1 standings"), today's prices ("gold price
   today", "gold price egypt", "egyptian pound exchange rate") and "earthquake today". Nour 0.067, best other 0.874.
   Nour has no pages of weather services, maps, directories, stores or score sites to list; its home already reads
   MET Norway and exchange-api, but the results page does not answer a weather query with them.
3. **Tasks the open web answers: 12 how-to and recipe queries (8 English, 4 Arabic), loss 8.2 topical and 9.0 for
   the reader (the English part 7.4, 0.14 of English nDCG@10).** "how to tie a tie", "how to do cpr", "how to reset an iphone", "how to
   write a cover letter", and the Arabic recipes. Nour 0.175 against 0.861: Wikipedia's article on the dish or object
   is graded 1 to 3, but the pages that walk through the task (wikiHow, the BBC, first-aid guides, recipe sites) are not in any Nour index. The `web-ar` index planned for v0.1.5 covers the Arabic part only.
4. **English news: 4 news queries in English, loss 3.2 topical and 3.5 for the reader (0.07 of English nDCG@10),
   plus the news side of sports in group 2.** "ukraine war news", "us election results", "european union news", "india news today": Nour 0.067 against
   0.872. Nour carries 6 English feeds and none of these outlets' hubs; the stories it has are Arabic.
5. **Unit conversions: 3 queries, loss 2.2.** By design Nour shows a card and no results for "10 km to miles",
   «10 كيلومتر إلى ميل» and «1 أوقية كم جرام», so it scores 0 here while the others list converter pages. A reader
   gets the answer from the card; this is how the measure counts, not a gap a reader sees.
6. **Arabic outside Egypt: about even.** Leaving aside the weather questions (group 2), Nour is level with or ahead of
   the others on the Gulf, Levant, Maghreb and world topics: «الدوري السعودي للمحترفين» 0.84 (Google 0.46),
   «مرفأ بيروت» 0.65 (0.46), «الحرب الروسية الأوكرانية» 0.66 (0.63), «المنتخب المغربي» 0.63 (0.60). It is behind on
   «الدار البيضاء» (0.43, Bing 0.89) and «تغير المناخ» (0.44, Bing 0.98), where the city's and the UN's own pages and
   encyclopaedia entries outside Wikipedia score higher.

Kept as ours (track b of the owner's decisions of 2026-12-11): on Arabic, Nour's first good result comes first more
often than either engine's (MRR@10 0.815 against Google 0.739 and Bing 0.490; 0.929 against 0.768 and 0.595 on the
14 shared queries), 92% of its Arabic top 10 is Arabic (Google 76%, Bing 53%), and on reference topics it is ahead:
«قناة السويس» 0.83 (Google 0.33), «نهر النيل» 0.75 (0.42), «الذكاء الاصطناعي» 0.75 (0.45), «أسعار الذهب اليوم» 0.57
(0.32). Bing gave no page or "no results" for 20 of the 37 Arabic queries from this sandbox.

## Why Nour's numbers fell

The ideal order of a query is built from every page judged for it. Before this round only Nour's pages were
judged, so Nour's best page was usually the ideal; now the engines' pages are in the pool, and the same Nour list is
measured against a better ideal. On the 40 earlier queries `nour-arabic` is 0.772 (ar) and 0.707 (en) with the old
judgments and 0.478 and 0.306 with the pooled ones; Nour's ranking did not change. Earlier rounds' numbers and these
are on different scales and should not be compared.

## Limits

- **One judge**, [code]smith, who also chose the queries; `README.md` asks for two people. Pooling covers only the
  runs here (Nour twice, Google, Bing), so a page no run returned is not in the ideal.
- **Two engines of five.** DuckDuckGo, Brave Search and Kagi refused the sandbox on the first loads and are not
  measured. Bing is measured on 17 of the 37 Arabic queries.
- **A sandbox in a data centre**, placed by the engines in the United States, without cookies or history: not what a
  reader at home in London, Cairo or Riyadh sees. Google's list here held many videos and social posts (YouTube,
  Facebook, Instagram) and few reference pages, which may be how it treats this client rather than what people see.
- **The English sample is 1 of 69 dump files** (20,000 articles), so most English queries have no good article in it;
  `nour-english-sample` measures that sample, not English Wikipedia.
- **Organic results only.** Answer boxes, news carousels, maps and Nour's own cards are not scored.
- **The engines' robots.txt** (read 2026-12-11) disallow `/search` (Google, Bing, Brave) or the whole site
  (DuckDuckGo) to automated readers. This was one measurement the owner asked for, at a person's pace, with no
  captcha or block worked around; repeating it on a schedule is a `[CONFIRM]` (the Brave Search API in
  `src/latency.ts` is the sanctioned path for Brave).
- 41 Google results stayed as Google redirect addresses, so they cannot match the same page from another engine.

## Per query

nDCG@10 per run, pooled judgments; `-` where the engine did not answer.

| Query | Text | Need | Nour (ar index) | Nour (en sample) | Google | Bing |
| --- | --- | --- | --- | --- | --- | --- |
| ar-001 | سعر الذهب اليوم | news | 0.54 | 0.54 | 0.37 | 0.88 |
| ar-002 | الأهرامات | wiki | 0.68 | 0.68 | 0.30 | - |
| ar-003 | اهرامات الجيزه | wiki | 0.56 | 0.56 | 0.31 | 0.98 |
| ar-004 | مترو القاهرة | either | 0.66 | 0.66 | 0.57 | - |
| ar-005 | نجيب محفوظ | wiki | 0.64 | 0.64 | 0.54 | - |
| ar-006 | سعر الدولار في مصر | news | 0.42 | 0.42 | 0.51 | - |
| ar-007 | طقس القاهرة غدا | news | 0.12 | 0.12 | 0.67 | - |
| ar-008 | الدوري المصري | either | 0.60 | 0.60 | 0.51 | - |
| ar-009 | قناة السويس | wiki | 0.83 | 0.83 | 0.33 | - |
| ar-010 | كأس العالم 2026 | either | 0.50 | 0.50 | 0.74 | - |
| ar-011 | ابن خلدون | wiki | 0.66 | 0.66 | 0.56 | - |
| ar-012 | الذكاء الاصطناعي | either | 0.75 | 0.75 | 0.45 | - |
| ar-013 | أسعار البنزين | news | 0.38 | 0.38 | 0.30 | - |
| ar-014 | نهر النيل | wiki | 0.75 | 0.75 | 0.42 | - |
| ar-015 | البنك المركزي المصري | either | 0.48 | 0.48 | 0.55 | - |
| ar-016 | جامعة القاهرة | wiki | 0.64 | 0.64 | 0.62 | - |
| ar-017 | أم كلثوم | wiki | 0.67 | 0.67 | 0.72 | 0.17 |
| ar-018 | المتحف المصري الكبير | either | 0.40 | 0.40 | 0.62 | 0.00 |
| ar-019 | الخوارزمي | wiki | 0.29 | 0.29 | 0.67 | - |
| ar-020 | غزة | news | 0.46 | 0.46 | 0.58 | 0.77 |
| ar-021 | طريقة عمل الكشري | wiki | 0.22 | 0.22 | 0.48 | 0.91 |
| ar-022 | طريقة عمل الملوخية | wiki | 0.23 | 0.23 | 0.68 | - |
| ar-023 | طريقة تحضير الفلافل | wiki | 0.41 | 0.41 | 0.69 | - |
| ar-024 | طريقة عمل البسبوسة | wiki | 0.45 | 0.45 | 0.64 | 0.00 |
| ar-025 | أسعار الذهب اليوم | news | 0.57 | 0.57 | 0.32 | 0.34 |
| ar-026 | 10 كيلومتر إلى ميل | either | 0.00 | 0.00 | 0.70 | 0.00 |
| ar-027 | 1 أوقية كم جرام | either | 0.00 | 0.00 | 0.62 | 0.00 |
| ar-028 | طقس دبي | news | 0.09 | 0.09 | 1.00 | 0.07 |
| ar-029 | موسم الرياض | either | 0.46 | 0.46 | 0.52 | - |
| ar-030 | الدوري السعودي للمحترفين | either | 0.84 | 0.84 | 0.46 | - |
| ar-031 | مرفأ بيروت | either | 0.65 | 0.65 | 0.46 | - |
| ar-032 | البتراء | wiki | 0.45 | 0.45 | 0.43 | 0.87 |
| ar-033 | الدار البيضاء | wiki | 0.43 | 0.43 | 0.18 | 0.89 |
| ar-034 | المنتخب المغربي | either | 0.63 | 0.63 | 0.60 | 0.00 |
| ar-035 | الحرب الروسية الأوكرانية | either | 0.66 | 0.66 | 0.63 | 0.05 |
| ar-036 | تغير المناخ | either | 0.44 | 0.44 | 0.30 | 0.98 |
| ar-037 | شلون الجو في الكويت اليوم | web | 0.00 | 0.00 | 0.90 | 0.00 |
| en-001 | pyramids of giza | wiki | 0.41 | 0.00 | 0.46 | 0.73 |
| en-002 | suez canal | wiki | 0.49 | 0.01 | 0.34 | 0.90 |
| en-003 | naguib mahfouz | wiki | 0.38 | 0.00 | 0.40 | 0.81 |
| en-004 | cairo metro | either | 0.57 | 0.00 | 0.62 | 0.25 |
| en-005 | gold price egypt | news | 0.02 | 0.00 | 0.67 | 0.88 |
| en-006 | nile | wiki | 0.36 | 0.05 | 0.36 | 0.81 |
| en-007 | umm kulthum | wiki | 0.46 | 0.04 | 0.37 | 0.81 |
| en-008 | grand egyptian museum | either | 0.33 | 0.00 | 0.39 | 0.94 |
| en-009 | ibn khaldun | wiki | 0.32 | 0.00 | 0.42 | 0.89 |
| en-010 | egyptian pound exchange rate | news | 0.29 | 0.00 | 0.79 | 0.00 |
| en-011 | how to make koshari | wiki | 0.32 | 0.00 | 0.87 | 0.00 |
| en-012 | gold price today | news | 0.04 | 0.01 | 0.59 | 0.87 |
| en-013 | 10 km to miles | either | 0.00 | 0.00 | 0.48 | 0.85 |
| en-014 | ukraine war news | news | 0.05 | 0.08 | 0.66 | 0.78 |
| en-015 | us election results | news | 0.11 | 0.00 | 0.76 | 0.80 |
| en-016 | european union news | news | 0.05 | 0.00 | 0.97 | 0.00 |
| en-017 | china economy | either | 0.38 | 0.02 | 0.46 | 0.81 |
| en-018 | india news today | news | 0.06 | 0.05 | 0.93 | 0.18 |
| en-019 | amazon rainforest deforestation | either | 0.11 | 0.00 | 0.96 | 0.00 |
| en-020 | united nations general assembly | either | 0.40 | 0.04 | 0.25 | 0.89 |
| en-021 | earthquake today | news | 0.03 | 0.05 | 0.32 | 0.94 |
| en-022 | james webb space telescope | wiki | 0.42 | 0.00 | 0.26 | 0.88 |
| en-023 | black hole | wiki | 0.49 | 0.05 | 0.21 | 0.85 |
| en-024 | crispr gene editing | wiki | 0.35 | 0.00 | 0.46 | 0.80 |
| en-025 | photosynthesis | wiki | 0.35 | 0.05 | 0.50 | 0.67 |
| en-026 | theory of relativity | wiki | 0.58 | 0.00 | 0.29 | 0.87 |
| en-027 | climate change | either | 0.44 | 0.06 | 0.39 | 0.79 |
| en-028 | python programming | either | 0.35 | 0.02 | 0.43 | 0.81 |
| en-029 | what is machine learning | wiki | 0.36 | 0.08 | 0.48 | 0.87 |
| en-030 | linux | wiki | 0.50 | 0.15 | 0.31 | 0.67 |
| en-031 | quantum computing | either | 0.33 | 0.06 | 0.43 | 0.89 |
| en-032 | electric cars | either | 0.37 | 0.15 | 0.46 | 0.77 |
| en-033 | chatgpt | either | 0.46 | 0.05 | 0.34 | 0.81 |
| en-034 | premier league table | either | 0.04 | 0.00 | 0.43 | 0.79 |
| en-035 | champions league results | news | 0.04 | 0.00 | 0.44 | 0.90 |
| en-036 | nba scores | news | 0.04 | 0.00 | 0.41 | 0.88 |
| en-037 | wimbledon | either | 0.42 | 0.15 | 0.46 | 0.00 |
| en-038 | formula 1 standings | either | 0.08 | 0.00 | 0.40 | 0.79 |
| en-039 | cricket world cup | either | 0.29 | 0.07 | 0.38 | 0.77 |
| en-040 | how to tie a tie | web | 0.02 | 0.00 | 0.51 | 0.89 |
| en-041 | how to boil an egg | web | 0.02 | 0.03 | 0.46 | 0.92 |
| en-042 | how to change a tire | web | 0.04 | 0.04 | 0.53 | 0.88 |
| en-043 | how to write a cover letter | web | 0.12 | 0.00 | 0.42 | 1.00 |
| en-044 | how to reset an iphone | web | 0.04 | 0.00 | 0.98 | 0.00 |
| en-045 | how to make pancakes | web | 0.25 | 0.00 | 0.90 | 0.00 |
| en-046 | how to do cpr | web | 0.00 | 0.00 | 0.97 | 0.00 |
| en-047 | dentist near me | web | 0.04 | 0.00 | 0.44 | 0.85 |
| en-048 | london weather | web | 0.03 | 0.00 | 0.46 | 0.89 |
| en-049 | pharmacy open now | web | 0.08 | 0.00 | 0.88 | 0.43 |
| en-050 | pizza delivery near me | web | 0.00 | 0.00 | 0.54 | 0.92 |
| en-051 | new york subway map | web | 0.15 | 0.05 | 0.53 | 1.00 |
| en-052 | post office opening hours | web | 0.09 | 0.00 | 0.95 | 0.00 |
| en-053 | weather tomorrow | web | 0.03 | 0.00 | 0.34 | 0.86 |
