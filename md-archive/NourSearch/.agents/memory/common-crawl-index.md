---
name: Arabic web index from Common Crawl
description: Nour's web index is the Arabic part of Common Crawl, selected by host and fetched page by page in CI or Colab, stored as title, summary, link, language and crawl date in R2.
---

# Arabic web index from Common Crawl

**Rule** (owner, 2026-12-10): the next milestone after v0.1 is `web-ar`, Arabic pages from Common Crawl
(`docs/ROADMAP.md` v0.1.5, `docs/ARCHITECTURE.md` section 13).

- Never download a crawl whole. Query the URL Index (`content_languages LIKE 'ara%'`) and fetch only the chosen pages'
  WARC records by byte range.
- Choose hosts first: the most-linked hosts in Common Crawl's host web graph, minus UT1's adult, gambling, phishing,
  malware and redirector lists, `sources/web-blocked.json`, and Wikipedia hosts. Cap pages per host.
- Store only title, a summary of at most 300 characters, link, language and crawl date. Never the page.
- Shards go to R2, not static assets: the Wikipedia shards already use 15,001 of the 20,000 files per Worker version.
- The job runs in CI on Blacksmith or on a free Colab CPU runtime, never on the owner's computer. Estimate minutes and
  bytes before each new kind of run.
- Read Common Crawl politely: at most four requests at a time, stop on the first 4xx or 5xx and resume later.
- Refresh monthly from each new crawl; a page with the same `content_digest` is not fetched again.
- Nour's own crawler (NourBot) stays for news feeds and curated sites.

**Why:** Wikipedia and about 30 feeds leave most Arabic questions unanswered (how-to, services, recipes, local
sites). Common Crawl is free, monthly, and its Arabic part is small: 0.6771% of 2.20 billion pages in CC-MAIN-2026-47,
about 570 GB of records, concentrated on a few thousand hosts (spike, `docs/RESEARCH.md`). Downloading the 87.78 TiB
of WARC files is far past a $0 budget. On 2026-12-10, sixteen parallel readers were blocked by Common Crawl's CDN
within a minute, and an earlier plan put the job on the owner's laptop; both are easy to repeat.

**How to apply:**

- A change that downloads whole WARC, WAT or WET files, raises the parallel requests, or stores page bodies breaks
  this rule: change the decision first.
- A change to the stored fields, the storage or the host filters updates `docs/ARCHITECTURE.md` section 13 and this
  file in the same commit.
- Common Crawl's terms recommend legal advice before commercial use: `web-ar` is not listed publicly before that
  review.
