# Ranking change of 2026-12-10 (second): method and limits

Read with `2026-12-10-backend-before.md`, `2026-12-10-backend-after.md` and `2026-12-10-backend-perf.md`. The change
follows the decision map in `docs/research/ENGINES.md`, section 10.

## What changed

1. **Bands of exactness before rank.** An exact title, then a title that names every query word, then the rest;
   reciprocal rank (k = 60) orders each band. Vespa's global phase and Meilisearch's ranking rules both put exactness
   before the fused score (`ENGINES.md`, section 4).
2. **One story, shown once.** Two headlines from two outlets whose stems overlap by 0.6 or more (Jaccard) are one
   story: the better ranked is shown, and the others are named on it ("Also in", "وأيضًا في") and in the API's
   `also_from`. Headlines from one outlet are never merged: in the local index, "the Omani central bank raises rates"
   and "the Saudi central bank raises rates" from one outlet overlap by 0.6 and are two stories.
3. **All words but one, before any word.** A news query of three words or more that matches no story with every
   word now tries every word but one before any single word, as Typesense drops words one at a time
   (`ENGINES.md`, section 4). The hits stay marked partial.

## How the threshold was chosen

Every pair of headlines among the 616 local stories, from two outlets, with three or more stems each, sorted by
overlap: the 11 pairs at 0.55 or more are all one story told twice (for example "دول الخليج ترفع أسعار الفائدة عقب
قرار الفيدرالي الأمريكي" in two outlets at 0.90); at 0.50 two pairs are different stories (Oman's or Saudi Arabia's
rate rise against the Federal Reserve's). 0.6 keeps a margin above the first wrong pair and collapses 8 of the 11.
616 stories from one feed run is a small sample; the threshold is checked again when the index has a week of news.

## Tried and dropped: at most two results per outlet in the top 10

Capping each outlet at two of the first ten places (Google's site diversity, `ENGINES.md`, section 2) lowered Arabic
nDCG@10 from 0.901 to 0.867 on the same judgments: for "سعر الذهب" and "سعر الدولار" it moved stories graded 3 from
one Egyptian outlet below Wikipedia articles graded 0. With about 30 feeds, one outlet is often the only one with
today's price. It is not in this change; it can come back once the index has more outlets per subject.

## Results

Same server, index (`wiki=wiki-ar-20261206; news=2026-12-10T02:29:13.675Z`) and judgments for both runs. One page
new to a top 10 ("أم كلثوم العامرية" for "أم كلثوم") was graded 1, like the other people of that name, before both
runs were scored.

| Run | ar nDCG@10 | ar MRR@10 | ar good in top 3 | en nDCG@10 | en MRR@10 | en good in top 3 | Spelling pairs |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Before (`da78bd5`) | 0.900 | 0.963 | 95% | 0.745 | 0.850 | 90% | 12 of 12 |
| After | 0.903 | 0.963 | 95% | 0.745 | 0.850 | 90% | 12 of 12 |

The relevance numbers barely move, as expected: the 30 queries were written for v0.1's demo and few of them have
one story in several outlets in their top 10. What the change fixes shows on news queries instead: "الفائدة الخليج"
now lists the Gulf rate story once, with "وأيضًا في عربي21", where it listed it twice. Five queries changed order
(ar-008, ar-009, ar-011, ar-016, ar-017), each by moving a title that names every word above one that names some.

## Time and CPU

`took_ms` in the eval runs is wall time on a shared sandbox and moved between runs of the same code by more than the
change (p95 39 ms for "before", run first after the server started; 9 to 16 ms after). It is not evidence either way.

CPU, measured as in `README.md` ("Performance budget"): the first search on a new isolate p50 3.2 ms, p95 6.0 ms,
max 8.2 ms; with the files kept p50 1.3 ms, p95 2.4 ms. On this machine, runs of the code before the change
alternated with runs after gave p95 8.2 and 11.4 ms before and 7.9 and 9.1 ms after: the machine's noise is larger
than the change. `fuse` alone, timed over 31 Wikipedia and 51 news items with each title analysed once, costs
0.6 to 0.7 ms a call warm, against 0.02 ms before; the analyser (`fold` and `stem`) is most of it.

The largest results page with its stylesheet is 49,601 bytes, inside the 50 KB line by 399 bytes.
