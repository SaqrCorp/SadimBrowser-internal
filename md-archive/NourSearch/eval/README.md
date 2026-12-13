# Nour's test set

How we know whether Nour's results are relevant, whether its Arabic folding works and whether it is fast
(`docs/VISION.md`, "How we will know it works"). Measured numbers are published with the method and the data, or
not at all.

## Status (2026-12-11)

- **Queries:** 90 of the planned 300 (37 Arabic, 53 English), including the v0.1 demo queries, since the fourth
  ranking change how-to, food, price and unit queries (ar-021 to ar-027, en-011 to en-013), and since 2026-12-11 a
  world half: 40 English queries from outside the Middle East and North Africa (en-014 to en-053: world news,
  science, technology, sports, how-to, local services) and 10 Arabic ones from the Gulf, the Levant, the Maghreb and
  world topics (ar-028 to ar-037). The set grows to 200 Arabic and 100 English before the v0.1 baseline is recorded.
- **Spelling pairs:** 12 of the planned 50, two or more for each kind (hamza, ta marbuta, alef maqsura, harakat,
  tatweel, Arabic-Indic digits).
- **Spelling corrections (2026-12-11):** `misspellings.json`, 101 cases (Arabic, Franco-Arabic, English; 79
  misspelled, 22 correct). Precision 35% to 100% and recall 9% to 99% with the correction of 2026-12-11; the main set
  unchanged (`results/2026-12-11-spelling.md`, with what the held-out cases are worth now).
- **Judgments:** `judgments/codesmith.jsonl`, one judge ([code]smith): every page in a top 10 of the runs below,
  Nour's and, since 2026-12-11, Google's and Bing's (pooled). The branches of 2026-12-11 each added to the 561 pages
  of 2026-12-10: cross-language 43 (604 in that branch), the world set 2,112 (2,673; 335 of them graded from the
  engine's title and snippet because the page would not load, those lines carry a `note`), morphology to 951 (the
  segment's 385 among them). Two people still have to grade them (below); until they do, the numbers measure
  against one judge's grades.
- **Ranking change (2026-12-10):** Arabic nDCG@10 0.778 to 0.901 and MRR@10 0.822 to 0.963, English nDCG@10 0.731 to
  0.745 (`results/2026-12-10-before.md`, `-after.md`, method and limits in `-notes.md`).
- **Second ranking change (2026-12-10):** bands of exactness, one story shown once, all words but one before any
  word. Arabic nDCG@10 0.900 to 0.903, English unchanged (`results/2026-12-10-backend-before.md`, `-after.md`,
  `-notes.md`); a per-outlet cap was tried and dropped (0.867).
- **Third ranking change (2026-12-10):** news from one outlet waits behind another outlet's story of the same band
  past two in the top ten (`diversify`). Arabic nDCG@10 0.792 and English 0.743 before and after; the most from one
  site other than Wikipedia, 2.11 (Arabic) and 1.00 (English), is unchanged too, because where one outlet holds more
  no other outlet has a story in that band (`results/2026-12-10-v2-before.md`, `-after.md`, `-notes.md`). The numbers
  are lower than the second change's because the news index was rebuilt between the runs (notes, "Why these numbers
  are lower").
- **Fourth ranking change (2026-12-10):** host clustering (two results a host in the top ten, Wikipedia included,
  with a "More from" link and a `site` filter), the full-term rule (a result carries the query's words whole, not only
  their stems), phrase proximity, and intent (how-to subject, price words never required, no results under a unit
  card). On all 40 queries Arabic nDCG@10 0.797 to 0.772 and MRR@10 0.870 to 0.887, English nDCG@10 0.618 to 0.707
  and MRR@10 0.773 to 0.864; without the three unit queries, which show only their card by design, Arabic 0.803 to
  0.803 and English 0.641 to 0.766. The most results from one site in a top ten, Wikipedia counted, 8.59 to 7.20
  (Arabic) and 9.92 to 7.50 (English) (`results/2026-12-10-cluster-before.md`, `-after.md`, method, per-query notes
  and limits in `-notes.md`). The report has a new column for it.
- **Cross-language results (2026-12-11):** an English query is also read in Arabic through Arabic Wikipedia's
  language links (`worker/src/crossLang.ts`). Against the judgments as they were (561 pages) English nDCG@10 0.707 to
  0.688 and MRR@10 0.864 to 0.841, with 3.1 unjudged pages a query counted as 0; with the 43 new pages graded (41
  copied from the same judge's grade for the Arabic query that asks the same thing, two graded new) English nDCG@10
  0.593 to 0.787, MRR@10 0.792 to 0.938, a good result in the top 3 77% to 85%. Arabic unchanged at 0.772 and 0.887,
  every Arabic top ten the same (`results/2026-12-11-cross-before.md`, `-after.md`, method, per-query notes, cost and
  limits in `-notes.md`).
- **Arabic morphology (2026-12-11):** broken plurals, clitics, dialect words and roots, searched as other forms of a
  query word at a lower weight. On the 40 queries Arabic nDCG@10 0.770 to 0.775 (MRR@10 0.887 both), English 0.707 and
  0.864 unchanged, 12 of 12 spelling pairs. On the new segment, `morphology.json` (36 Arabic queries where morphology
  matters, reported on its own), nDCG@10 0.609 to 0.886 and MRR@10 0.659 to 0.919, most of it from dialect question
  words that had to be on a page before. Word lists, CPU and limits in `results/2026-12-11-morphology.md`.
- **First run:** `runs/2026-12-10-local.json` and `results/2026-12-10-local.md`, against the local demo
  (`wrangler dev` with the 200,000-article `wiki-ar-20261206` shards and 616 stories from one feed run). It measured
  12 of 12 spelling pairs with the same top 3 and a server time of p50 3 ms and p95 4 ms in both languages. The p95
  target of 300 ms applies to the deployed Worker, which has not been measured yet.
- **English:** 0% of the English queries' top 10 is in English, and no English query gets an English first result,
  against 100% for Arabic. Every English query is answered from Arabic Wikipedia through English titles, and none of
  the 119 English stories in that run matched. English stays second-class until English Wikipedia is indexed
  (`docs/ROADMAP.md`, "English Wikipedia"). Prepared on 2026-12-10, not deployed (R2 is on, the first upload has
  not run): on a local sample in R2, `pyramids of giza` answers from English Wikipedia and a Latin-script search
  reads one build, as before (`results/2026-12-10-wiki-en.md`, with the R2 reads per search: 13 to 43 on a new
  isolate). Not scored yet: the sample holds one dump file of 69.
- **Performance budget:** `results/2026-12-10-perf.md` (main) and `results/2026-12-10-perf-after.md` (the redesign
  and the rerank): inside the v0.1 budget locally. The largest results page with its stylesheet is 49,607 bytes, close
  to the 50 KB line; the first search on a new isolate is p95 6.6 ms in Node.
- **Ask Wasl's question rule (2026-12-11):** `question-queries.json`, 129 queries (65 Arabic, 64 English, about half
  questions) labelled by one judge, [code]smith, with the reason for each label, written with the rule known, so it
  leans towards the cases the rule was tuned on. `node eval/src/cli.ts questions`: Arabic precision 0.923 and recall
  0.750, English 0.871 and 0.844 (`results/2026-12-11-question-rule.md`); the owner's list taken literally, without
  the «ما» and «من» guards and the two-word floor, scores Arabic 0.750 and 0.750, English 0.844 and 0.844. With a
  server (`--base`), the line shows on 0 of these 40 queries and on 8 of the 90 on the eval-world branch (all English
  how-to and "what is" queries); the others are names, topics, news or units.
- **Against other engines (2026-12-11):** Nour, Google and Bing on all 90 queries with pooled judgments
  (`results/2026-12-11-world.md`; method, gaps in order of impact and limits in `-world-notes.md`). nDCG@10 and
  MRR@10: Arabic, Nour 0.474 and 0.815, Google 0.539 and 0.739, Bing 0.407 and 0.490 (17 of 37 answered); English,
  Nour 0.226 and 0.541 (3% of its English top 10 in English; 0.025 and 0.000 with the 20,000-article English sample),
  Google 0.529 and 0.876, Bing 0.671 and 0.783. DuckDuckGo (error page), Brave Search (429) and Kagi (a human check)
  refused the sandbox on the first two loads and are not measured. The pooled pages raise each query's ideal, so these
  numbers are on a lower scale than the rounds above: Nour's ranking is unchanged and still scores 0.772 and 0.707 on
  the earlier 40 queries with the earlier judgments. `latency` still needs the deployed Worker and a `BRAVE_API_KEY`.
- **Engine pipeline (2026-12-13):** packed shards, stage timings, deadlines and breakers, the result cache, `lang:`
  and adaptive polling (`results/2026-12-13-engine-before.md` and `-after.md`). The 90 queries' top 10s are identical
  before and after (0 of 90 differ), so the scores do not move: Arabic nDCG@10 0.403, English 0.241, spelling pairs 12
  of 12. CPU per search on a new isolate with whole-pack reads, p50 2.37 and p95 5.13 ms, against 2.09 and 4.50 on
  main (within run-to-run noise); a repeated query from the result cache answers in took_ms p50 0.

## Files

| Path | What it holds |
| --- | --- |
| `queries.json` | `{ id, lang, q, need }`; `lang` is `ar` or `en`, `need` is `news`, `wiki`, `either` or `web` (only the open web has it: local services, most how-to) (for reading the report; the ranking never sees it) |
| `question-queries.json` | `{ lang, q, question, why }`: queries labelled question or not for Ask Wasl's rule (`worker/src/ask.ts` `isQuestionLike`), the reason in `why` |
| `variants.json` | `{ id, kind, a, b }`: two spellings of one query that must return the same top 3 |
| `morphology.json` | A segment of 36 Arabic queries where morphology matters, `{ id, lang, q, need, kind, why }` (`kind`: plural, singular, clitic, dialect, derived; `why`: what the query tests); run and scored with `--set morphology`, reported apart from the 40 |
| `misspellings.json` | `{ id, split, kind, rule, q, want, note? }`: a query as typed and the corrections that count as right (`want`, empty when the query is right as typed); `kind` is `ar`, `franco` or `en`, `split` is `tune` or `held-out` |
| `judgments/<judge>.jsonl` | One file per judge, a line per graded page: `{"query":"ar-001","url":"https://...","grade":2}`, with an optional `note` when the page could not be read |
| `runs/<date>.json` | What a server returned: the `x-nour-index` header, each query's ranked addresses and `took_ms`; `runs/2026-12-11-<engine>.json` holds another engine's organic top 10 in the same shape, with how it was read in `index` |
| `results/<date>.md` | The report of a run against every judgment file, or of several runs compared (`2026-12-11-world.md`) |
| `src/` | `metrics.ts` (the measures), `sets.ts` (reading and checking the files), `run.ts`, `score.ts`, `perf.ts` (page weight, CPU per search), `latency.ts` (Nour, Brave and DuckDuckGo timed on the same queries), `questions.ts` (the question rule's precision and recall), `cli.ts` |

## Grades

| Grade | Meaning |
| --- | --- |
| 3 | The best page for the query: the article it names, or today's story it asks for |
| 2 | Answers the query |
| 1 | On the subject but does not answer it |
| 0 | Not relevant, or a dead link |

A judge sees the query and the page, never the rank or the other judge's grade. A page's grade is the mean of its
judges' grades; pages two or more apart are listed in the report and judged again. Unjudged pages count as 0, and the
report shows how many of each query's top 10 are unjudged, so a new round of judging can follow a ranking change.

## Measures

- **nDCG@10** (Järvelin and Kekäläinen, "Cumulated gain-based evaluation of IR techniques", ACM TOIS 20(4), 2002,
  https://doi.org/10.1145/582415.582418): discount `1 / log2(rank + 1)`, against the ideal order of every page
  judged for the query. The gain is `2^grade - 1`, our choice, so a grade 3 page counts more than two grade 2 pages.
  Queries with no page graded above 0 are left out.
- **MRR@10:** the mean over judged queries of 1 / the rank of the first page graded 2 or 3 in the first ten (0 when
  none is); queries with no page graded 2 or more are left out.
- **A good result in the top 3:** the share of judged queries with a page graded 2 or 3 in the first three.
- **Spelling pairs:** both spellings return the same three pages first, in any order.
- **Spelling corrections:** precision is right corrections over corrections offered (one offered to a correct query
  counts against it); recall is right corrections over misspelled cases. A correction is right when it folds to one
  of the case's `want` (harakat, hamza on alef, ى and ة, case and spaces aside).
- **Server time:** p50 and p95 of `took_ms` over every search in the run, and per language (nearest rank).
- **Language:** the mean share of each query's top 10 written in the query's language, and the share of queries
  whose first result is in it. English is first-class (`docs/VISION.md`), so both languages are reported side by
  side.

## Running it

```sh
node eval/src/cli.ts run --base http://localhost:8787      # writes eval/runs/<date>.json
node eval/src/cli.ts score eval/runs/<date>.json --out eval/results/<date>.md
node eval/src/cli.ts score eval/runs/2026-12-11-nour-arabic.json eval/runs/2026-12-11-google.json ... --out eval/results/<date>-world.md
node eval/src/cli.ts run --base http://localhost:8787 --set morphology --out eval/runs/<date>-morphology.json
node eval/src/cli.ts score eval/runs/<date>-morphology.json --set morphology
```

With two or more runs `score` compares them on the same judgments: per run and language how many queries it answered,
nDCG@10, MRR@10 and a good result in the top 3 over those, the same on the queries every run answered with results,
the share of each top 10 in the query's language, and nDCG@10 counting results in another language as 0. Every page
in any run's top 10 has to be judged first (pooling), or the comparison favours the runs that were judged.

`--set` picks the query file (`queries`, the default, or `morphology`); the spelling pairs run with the main set only,
and one judge file covers every set's ids. `perf --set morphology` measures CPU on the segment's queries.

`run` sends one request at a time with the user agent `NourEval/0.1` and waits out a 429 (the Worker allows 60
searches a minute per address). A run of the whole set is 54 searches today.

Spelling corrections, against this server and, with `--before`, another one:

```sh
node eval/src/cli.ts spell --base http://localhost:8787 [--before http://localhost:8792] --out eval/results/<date>-spelling.md
```

## Performance budget

```sh
node eval/src/cli.ts perf --base http://localhost:8787 --db .wrangler/nour/v3/d1/miniflare-D1DatabaseObject/<id>.sqlite \
  --out eval/results/<date>-perf.md
```

It weighs both homes, three results pages and the stylesheet over HTTP (bytes, gzip, script tags), then runs the
search Worker's `handle` in this process over `worker/public/wiki` and the local D1 file, and reports CPU per search
as the first request on a new isolate and with the files kept; `--queries misspellings` measures the spelling cases
instead, the searches that run a correction. `--wiki-en <folder>` adds an English build (the builder's `--lang en`
output) as the `WIKI_EN` R2 binding, served under `wiki-en/<version>/` behind the `wiki-en/current` pointer as the
bucket serves it, so Latin-script queries read it (`results/2026-12-10-wiki-en.md`). Packed shards (format 2) are read with
ranges by default; `--whole-packs` answers each read with the whole pack, as Workers Static Assets does (it ignores
`Range`), and `--result-cache` keeps the isolate's result cache for the warm requests, so they measure cache hits
(`results/2026-12-13-engine-after.md`). Node's CPU count includes
node:sqlite and the garbage
collector, so it is an upper bound on what Cloudflare bills. Lighthouse is run by hand (the command is in the results
file). The budget: server p95 under 50 ms and inside 10 ms CPU, HTML plus CSS under 50 KB with no blocking script,
Lighthouse mobile performance and accessibility 95 or more on the Arabic and English pages.

## Against Brave and DuckDuckGo

```sh
BRAVE_API_KEY=... node eval/src/cli.ts latency --base https://<deployed nour> --out eval/results/<date>-latency.md
```

Wall time from one machine, request sent to body read, p50 and p95 per engine and language, the engines taking turns
on each query, one request a second.

- **Brave:** the Web Search API (https://api-dashboard.search.brave.com/api-reference/web/search/get) with
  `search_lang` set to the query's language. Only with `BRAVE_API_KEY`, and at most 30 queries a run, so a run costs
  about 3% of the $5 free monthly credit (https://api-dashboard.search.brave.com/documentation/pricing).
- **DuckDuckGo:** it has no API for its result list, and https://duckduckgo.com/robots.txt disallows `/html` and
  `/lite`, so the tool does not read them. It times the Instant Answer API (https://api.duckduckgo.com/), which
  returns a topic summary, and the report marks that row "not a result list".

Run it against the deployed Worker only: a local server's time leaves out the network that Brave's and DuckDuckGo's
times include.

## Relevance against other engines

On 2026-12-11, at the owner's request, Google's, Bing's, DuckDuckGo's, Brave Search's and Kagi's results pages were
read once in a real browser (Chromium through Playwright), one page at a time, round-robin, at most five loads per
engine a minute, no login, no captcha touched, an engine stopped after two blocks in a row. Their organic top 10s are
`runs/2026-12-11-<engine>.json`; every page in any top 10 was judged; `score` compared them
(`results/2026-12-11-world.md`, `-world-notes.md`). The collecting script is not in the repository: it needs a
browser this workspace does not carry, and every engine's robots.txt disallows automated reads of its results pages
(DuckDuckGo's the whole site), so running it again, or on a schedule, waits for the owner (`[CONFIRM]` in the
notes). For Brave the Search API above is the sanctioned path once there is a key.
