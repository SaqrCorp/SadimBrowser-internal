# Spike: Arabic Wikipedia as static shards (2026-12-10)

The question from `docs/ROADMAP.md` v0.1: can the 200,000 most read Arabic Wikipedia articles be searched from
static files on Workers Free, inside 10 ms of CPU per query and Workers Assets' file limits? Measured on the
CirrusSearch dump of 2026-12-06 with `builder/` and `packages/wiki/`. Answer: yes, with room.

## Input

| | |
| --- | --- |
| Dump | `https://dumps.wikimedia.org/other/cirrus_search_index/20261206/index_name%3Darwiki_content/`, 8 files `arwiki_content-20261206-0000{0..7}.json.bz2`, 5.7 GB compressed (709 to 719 MB each), about 85 GB of JSON |
| Format | Elasticsearch bulk: an `{"index": ...}` line before each document (page_id, title, opening_text, redirect, popularity_score, text and more) |
| Documents | 2,461,181 documents in the 8 files (lines / 2), 1,300,008 of them with opening text |
| English titles | `https://dumps.wikimedia.org/arwiki/latest/arwiki-latest-langlinks.sql.gz`, 282 MB, one `(ll_from,'en','Title')` row per line |
| Download | about 8 minutes at 3 connections from the sandbox; Wikimedia's dump servers ask for few parallel connections |

## Method

- Each dump file is decompressed by `bzip2 -dc` in a child process and scanned in its own worker thread
  (`builder/src/scan.ts`). A document's `popularity_score` is read with a regular expression first; only documents
  above the worker's current floor are parsed. Each worker keeps its top 200,000 in a min-heap; the main thread
  merges them. Pages with no opening text (the Main Page, table-only lists) are skipped.
- English titles come from the langlinks dump for the kept pages.
- `builder/src/shards.ts` scores every stem of the title (weight 4), English title (2), redirects (2, once) and the
  first 600 characters of the lead (1) with BM25 (k1 1.2, b 0.5 on the lead's length), keeps each stem's 200 best
  documents by score plus popularity prior, and writes three kinds of file (format in `packages/wiki/src/format.ts`):
  postings by stem hash (`t/`), title keys by hash (`k/`: title, redirects, English title, each stemmed), and
  documents, 20 per file (`d/`: page id, title, a 300-character snippet, English title).
- A query (`packages/wiki/src/search.ts`) reads one `t/` file per stem and one `k/` file, sums the postings, favours
  documents with every stem (score times the share of stems matched, squared), adds the popularity prior (a function
  of the document's rank, so it costs no data), puts an exact title, redirect or English title first, then reads the
  `d/` files of the top ten: about 4 to 14 file reads in all.

## Results

Run in the sandbox (8 vCPU, 30 GB) on 2026-12-10 with `node builder/src/main.ts --date 2026-12-06 --langlinks ...
arwiki_content-20261206-0000*.json.bz2`:

| | |
| --- | --- |
| Build time | 396 s: 376 s scanning (eight `bzip2` processes decompress about 85 GB), 6 s English titles, 14 s shards |
| Peak memory | under 3 GB resident (`--max-old-space-size=12000` leaves room) |
| Articles kept | 200,000; 158,958 with an English title |
| Files | 15,001: 3,201 postings (`t/`, 39.3 MB), 1,799 key (`k/`, 16.6 MB), 10,000 document (`d/`, 96.7 MB), `meta.json` |
| Size | 152.6 MB of JSON; 59.3 MB as `.tar.gz` (the release asset) |
| Largest file | 35.9 KB (a postings file) |

Parse and rank per query, Node 24, files already in memory, mean of 30 runs (the Workers runtime freezes timers, so
Node is the proxy, as for the feeds):

| Query | First result | ms |
| --- | --- | --- |
| الأهرامات | أهرام الجيزة (title key, through a redirect) | 0.24 |
| اهرامات الجيزه | أهرام الجيزة (title key) | 0.29 |
| pyramids of giza | مجمع أهرامات الجيزة ("Giza pyramid complex") | 0.24 |
| سعر الذهب اليوم | استثمار الذهب | 0.30 |
| نجيب محفوظ | نجيب محفوظ (title key) | 0.24 |
| كأس العالم 2026 | كأس العالم 2026 (title key) | 0.33 |
| الذكاء الاصطناعي | ذكاء اصطناعي (title key) | 0.24 |
| تاريخ الدولة العثمانية في مصر | الدولة العثمانية | 0.50 |
| القاهرة | القاهرة (title key) | 0.17 |
| egypt | مصر (English title key) | 0.17 |

## Workers fit

- **Files:** Workers Assets allows 20,000 files a version and 25 MiB a file
  (https://developers.cloudflare.com/workers/platform/limits/#static-assets); the shards use 15,001 files and the
  largest is 35.9 KB. The builder caps the total at `MAX_WIKI_FILES` (19,000) by shrinking the buckets.
- **Total size:** Cloudflare lists no total size for Workers Assets on that page; about 150 MB is uploaded once a
  month, and only changed files on a redeploy (UNVERIFIED for this size until the first deploy).
- **CPU:** parsing and ranking stay under half a millisecond in Node 24 for every query measured (table above), a few
  per cent of the 10 ms limit. Reading files from Workers Assets is I/O, not CPU; it is measured on the first deploy.
- **Subrequests:** fetches through the `ASSETS` binding are at most 14 per query, under the 50 a request allows.

## Quality notes

- «الأهرامات» goes to the article that Arabic Wikipedia's own redirect names. Wikipedia moves titles: in this dump
  the Giza article is «أهرام الجيزة» (English "Giza Necropolis"), and «أهرامات الجيزة» is a redirect to it.
- "pyramids of giza" in English finds articles by their English titles: «مجمع أهرامات الجيزة» ("Giza pyramid
  complex") and «الهرم الأكبر» ("Great Pyramid of Giza") come before «أهرام الجيزة», whose English title has no
  "pyramid". English redirects are not in the langlinks dump; enwiki's redirect table would add them (v0.2).
- A query of common words («سعر الذهب اليوم») finds topic articles («استثمار الذهب»); news answers it, and the page
  puts news first when the query asks for news (`isNewsQuery`).

## Rebuild

`.github/workflows/wiki-build.yml` runs the same build monthly on a Blacksmith 8-vCPU runner and publishes
`wiki-ar-<date>.tar.gz` as a release; CI runs the builder on a 40-article sample (`builder/test/fixtures/`) on every
pull request. Wikimedia replaces its legacy dumps by January 2027 (AGENTS.md, section 7): the download step will need
the new paths then.
