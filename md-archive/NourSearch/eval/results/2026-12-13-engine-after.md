# Engine pipeline: after (2026-12-13)

The same data, queries and machine as `eval/results/2026-12-13-engine-before.md`, on the branch
`iiGreenFOXYT/engine-pipeline`: packed shards (format 2), the query pipeline with stage timings, deadlines, circuit
breakers and a result cache, the `lang:` operator, freshness in `/api/v1/health`, adaptive feed polling. The owner
asked on 2026-12-12; the runs were made on 2026-12-13 (UTC), hence the date.

## Rankings: unchanged

| Compared | Queries | Top 10 not identical |
| --- | --- | --- |
| origin/main, format 1 against origin/main code on the packed build | 90 | 0 |
| origin/main against this branch on the packed build | 90 | 0 |
| this branch, first run against the repeat served from the result cache | 90 | 0 |

Compared address by address on `queries[id].urls` of the runs (`node eval/src/cli.ts run`). Scores are therefore the
before report's: ar nDCG@10 0.403, MRR@10 0.739, good in top 3 76%; en 0.241, 0.571, 57%; spelling pairs 12 of 12.
Server time over the run: p50 7 ms, p95 12 ms before and after (the per-language table moved by 1 ms at most:
ar p50 6 to 7, en p95 12 to 13).

## Packed shards (format 2)

`node builder/src/pack.ts <format-1 folder> <out>` on `wiki-ar-20261206` (200,000 articles, no `x/` extras):

| | Format 1 | Packed, 32 KB target |
| --- | --- | --- |
| Files | 16,399 | 4,825 (4,823 packs, `index.bin`, `meta.json`) |
| Bytes | 164,973,134 | 138,259,704 |
| Bytes per article | 825 | 691 |
| Files per 1,000 articles | 82.0 | 24.1 |
| Postings (`t/`) bytes | 39,304,519 | 17,560,794 (12.46 to 5.57 bytes a posting, 3,155,351 postings) |
| Title keys (`k/`) bytes | 16,569,538 | 12,518,688 |
| Documents (`d/`) bytes | 96,698,257 | 95,582,569 (only the unused page id dropped) |
| Suggestions (`s/`) bytes | 12,400,509 | 12,400,509 (copied) |

Postings and keys become binary (sorted, front-coded keys; gap-coded ids; exact scores, so ranking cannot move).
Documents stay JSON: they are 69% of the packed build and are the next thing to shrink.

**Why 32 KB.** Workers Static Assets ignores `Range` and answers 200 with the whole file (Cloudflare's Billing and
Limitations page; cloudflare-docs PR #34856, merged 2026-11-03; `wrangler dev` does the same). So in production a read
of one logical file loads its whole pack. The eval's fake `ASSETS` can honour Range (206) or not (`--whole-packs`);
both were measured:

| Pack target | Reads | Files | Cold p50 / p95 / max | Warm p50 / p95 / max |
| --- | --- | --- | --- | --- |
| 16 KB | whole packs | 13,318 | 2.14 / 5.78 / 6.87 | 0.98 / 1.90 / 4.99 |
| 32 KB (chosen), run 1 | whole packs | 4,825 | 2.37 / 5.13 / 6.58 | 1.14 / 2.29 / 4.08 |
| 32 KB (chosen), run 2 | whole packs | 4,825 | 2.34 / 6.02 / 8.60 | 1.13 / 2.05 / 4.66 |
| 32 KB, run 1 | ranges | 4,825 | 2.17 / 5.28 / 8.86 | 1.06 / 1.87 / 3.43 |
| 32 KB, run 2 | ranges | 4,825 | 2.12 / 4.47 / 7.96 | 1.07 / 1.99 / 4.32 |
| 128 KB | whole packs | 1,095 | 3.37 / 8.84 / 15.75 | 1.12 / 1.63 / 4.15 |
| 128 KB | ranges | 1,095 | 2.09 / 4.76 / 6.85 | n/a |

CPU per search in ms (Node 24, this machine; cold is a new isolate per query, warm the same query again with files
kept). 128 KB whole packs passes the 10 ms CPU limit at its max, so it is out; 16 KB costs nearly three times the files
for no CPU gain. At 32 KB the production-like reads stay within the before run's range: origin/main cold 2.09 / 4.50
/ 9.50, warm 0.97 / 2.56 / 3.27; this branch on format 1, two runs, cold 2.12 / 5.67 / 8.39 and 2.22 / 5.80 / 8.12.
Runs of one configuration differ by up to 1 ms at p95, so these are the same within noise. WAND or MaxScore was not
added: postings are capped at 200 a term, so a query reads and scores at most a few thousand entries and there is
little to skip.

**Capacity.** The Free plan allows 20,000 static asset files per version; 588 are not Wikipedia, leaving about 19,400.
Format 1 uses 16,399 for 200,000 articles, leaving about 3,000 (with the `x/` extras, about 1,000). Packed, 4,825 files for 200,000 articles: about
800,000 articles would fit by file count, if bytes grow with the articles (arithmetic, not built; postings are capped
at 200 a term, so `t/` grows more slowly than that). The total bytes of assets a Worker may ship are not listed by
Cloudflare: UNVERIFIED past today's size. The `x/` extras (2,000 files, 45 MB when built on 2026-12-10, not in the
published release) are mostly larger than 32 KB, so they would pack about one a file: arithmetic, not measured.

## Query pipeline and result cache

Stage timings (`Server-Timing: cache, parse, retrieve, fuse, spell, enrich`, no query text) on every search page and
API answer. A deadline of 1,000 ms per index (`DEADLINES`) and a breaker per index and binding (3 failures open it
for 30 s, then one trial): an index that misses its deadline or is open is left out, the answer says which in
`missing`, the page says it in one line with Try again, and a partial answer is never cached.

The result cache is isolate memory (200 answers, fresh 60 s, served stale up to 5 minutes while one refresh runs after
the answer). It is never used for a page with the reader's site choices. Measured over HTTP on the local Worker by
running the 90 queries twice (`node eval/src/cli.ts run` then again):

| | took_ms p50 | took_ms p95 |
| --- | --- | --- |
| First run | 8 | 12 |
| Repeat | 0 | 1 |

`/api/v1/health` after the repeat: 108 entries, 7 fresh hits, 113 stale serves, 108 misses, hit ratio 0.526 (the
repeat came more than 60 s after the first answers, so most were stale serves). In Node with `--result-cache` (same
isolate keeps its cache): warm p50 0.33, p95 0.67, max 1.22 ms against 1.14 / 2.29 / 4.08 without it.

## Page weight

`nour.css` minified (as deployed): 25,145 bytes before, 25,734 after (the search tips and the missing line, 589
bytes).

| Path | HTML before | HTML after | With minified `nour.css`, before | After |
| --- | --- | --- | --- | --- |
| `/?hl=ar` | 14,161 | 14,173 | 39,306 | 39,907 |
| `/?hl=en` | 13,397 | 13,403 | 38,542 | 39,137 |
| `/search?q=سعر الذهب اليوم&hl=ar` | 22,462 | 23,180 | 47,607 | 48,914 |
| `/search?q=الأهرامات&hl=ar` | 21,984 | 22,702 | 47,129 | 48,436 |
| `/search?q=pyramids of giza&hl=en` | 20,452 | 21,002 | 45,597 | 46,736 |

Every page stays under the 50,000-byte budget; the heaviest has 1,086 bytes left. HTML is from the `perf` runs; the tips' examples
lost a byte each when `dir="auto"` became `rtl` or `ltr` after those runs.

## Adaptive feed polling

A feed that found nothing new on 4 polls in a row is read every 30 minutes instead of 15 until it finds a story
(`pollEvery` in `ingest/src/messages.ts`; `feeds.quiet`, migration `0008_feed_poll.sql`). Simulated on the snapshot's
`published_at` over its last 3 days, 34 feeds with stories, 15-minute Cron ticks, a feed due when its interval has
passed less 1 minute (the code allows 2 minutes):

| Policy | Polls a day | Queue operations a day | Delay mean (min) | p50 | p95 | Max |
| --- | --- | --- | --- | --- | --- | --- |
| Every 15 minutes (before) | 3,264 | about 4,899 | 6.4 | 6.2 | 14.2 | 15 |
| 15, 30, 60, then 120 after 2, 4, 8 quiet polls | 770 | 1,158 | 16.6 | 10.5 | 56.3 | 120 |
| Doubling to 120 | 609 | 918 | 24.3 | 13.7 | 97.3 | 119 |
| 15, 30, then 60 | 1,063 | 1,599 | 13.6 | 10.0 | 46.4 | 60 |
| 15, then 30 after 4 quiet polls (chosen) | 1,835 | 2,757 | 8.7 | 7.7 | 24.6 | 30 |

The chosen rule cuts queue operations by 44% for 2.3 more minutes of mean delay and never leaves a story more than
30 minutes. A feed's RSS lists only its recent items, so stories a busy feed published and dropped between two reads
are not in the snapshot: the simulation approximates. When every feed is busy the cost is as before, so the
48-feed guard (`queueOpsPerDay`) stays; the room it frees on a normal day is what lets more feeds in
(`docs/research/DATA_WIDENING.md`, "Queue").

The script (run as `node sim.mjs <D1 sqlite file>`):

```js
import { DatabaseSync } from 'node:sqlite';
const db = new DatabaseSync(process.argv[2], { readOnly: true });
const rows = db.prepare('SELECT feed, published_at AS p, fetched_at AS f FROM docs').all();
const end = Math.max(...rows.map((r) => r.f));
const DAYS = 3, start = end - DAYS * 86400000, TICK = 15 * 60000;
const feeds = new Map();
for (const r of rows) if (r.p > start && r.p <= end) (feeds.get(r.feed) ?? feeds.set(r.feed, []).get(r.feed)).push(r.p);
const allFeeds = db.prepare('SELECT DISTINCT feed FROM docs').all().map((r) => r.feed);
const policies = {
  every15: () => 15,
  steps: (q) => (q < 2 ? 15 : q < 4 ? 30 : q < 8 ? 60 : 120),
  double: (q) => 15 * 2 ** Math.min(q, 3),
  cap60: (q) => (q < 2 ? 15 : q < 4 ? 30 : 60),
  cap30: (q) => (q < 4 ? 15 : 30),
};
for (const [name, every] of Object.entries(policies)) {
  let polls = 0, delaySum = 0, stories = 0, maxDelay = 0;
  const delays = [];
  for (const id of allFeeds) {
    const pub = (feeds.get(id) ?? []).sort((a, b) => a - b);
    let quiet = 0, last = start, i = 0;
    for (let t = start + TICK; t <= end; t += TICK) {
      if (t - last < every(quiet) * 60000 - 60000) continue;
      polls++;
      let found = 0;
      while (i < pub.length && pub[i] <= t) {
        const d = t - pub[i];
        delays.push(d); delaySum += d; maxDelay = Math.max(maxDelay, d); found++; i++;
      }
      stories += found;
      quiet = found ? 0 : quiet + 1;
      last = t;
    }
  }
  delays.sort((a, b) => a - b);
  const pct = (p) => (delays[Math.floor(p * (delays.length - 1))] / 60000).toFixed(1);
  const perDay = polls / DAYS;
  console.log(JSON.stringify({ name, pollsPerDay: Math.round(perDay), queueOps: Math.round(Math.ceil(perDay / 2) * 3 + 3),
    meanDelayMin: (delaySum / stories / 60000).toFixed(1), p50: pct(0.5), p95: pct(0.95), maxMin: (maxDelay / 60000).toFixed(0) }));
}
```

## Not verified

- Latency after: `node eval/src/cli.ts latency` stalled twice with no CPU (most likely on a DuckDuckGo fetch) and was
  stopped, so wall-time latency after is not reported; server time is the `took_ms` above.

- Production CPU and latency: every number here is local (Node 24 or `wrangler dev`); nothing was deployed.
- Whether an `ASSETS` read counts among the 50 subrequests of a Free invocation (`docs/AUDIT-2026-12.md`, S-10).
  Packing does not change the number of reads a search makes, only the bytes each one loads.
- The deadlines and breakers were exercised by tests with a fake slow or failing index, not by a real D1 or assets
  outage.
- Whether the Cache API stores anything on workers.dev (`docs/research/DATA_WIDENING.md` found the page no longer says
  it does not); the result cache does not depend on it.
