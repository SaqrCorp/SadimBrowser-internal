# Nour: vision

Status: **Planning** (2026-12-09). Nothing is built. Every capability below is a plan, not a claim (the proof rule,
`brand/SAQR_TECH.md` section 5).

## What it is

Nour (نور) is a search engine by Saqr Tech for Arabic and English, starting with a small index it can keep fresh and
honest: Arabic and MENA news and Arabic Wikipedia, with a curated set of sites later. It has a search page, a JSON API, and
answers with citations written by Wasl (وصل), Saqr Tech's assistant, when the user asks for one. It is the default
search engine of Sadim (سديم), Saqr Tech's planned browser (`SaqrCorp/SadimBrowser`), and the planned search backend
of Wasl's `web_search` tool.

The owner's words (2026-12-08): "the other projects is Sadim Browser and its search engine Nour (with ai powered
assistant by wasl)".

## The name

- **نُور** (nūr) is Arabic for "light, ray of light, brightness, illumination"; plural أنوار (anwār). Source:
  Wiktionary, https://en.wiktionary.org/wiki/نور .
- Written **Nour** in English (the common Egyptian transliteration, as in the repository name), **نور** in Arabic,
  signed "by Saqr Tech". `[CONFIRM]` Nour or Nur. `brand/SAQR_TECH.md` section 4 already writes "Nour (search)".
- With Sadim (nebula) and Saqr (falcon) it belongs to one family of sky and light names: search is what sheds light
  on the web.
- Nour is also a common given name; the product is always written with "search" or "by Saqr Tech" near it in copy
  where that could confuse.

## For whom

1. **Wasl's users.** Wasl's web search has no paid API today: Brave's API now gives a $5 monthly credit with a card
   required and no free plan (https://api-dashboard.search.brave.com/documentation/pricing), Bing's APIs were retired
   on 2025-08-11 (https://learn.microsoft.com/en-us/lifecycle/announcements/bing-search-api-retirement), and Google's
   Custom Search JSON API is closed to new customers (https://developers.google.com/custom-search/v1/overview). Wasl
   reads results pages instead (`packages/core/src/tools/freeSearch.ts`), and those pages change or refuse Workers.
   Nour gives Wasl a source Saqr Tech controls, for the questions Nour's index covers.
2. **Arabic readers** who search news and reference material in Arabic, write the same word several ways (أحمد,
   احمد; مدرسة, مدرسه), and mix dialect and English.
3. **Sadim's users**, as the default engine with a choice screen.

## Why

- **Built for Arabic in the index, not in the slogan.** Folding, stemming and dialect handling are designed for
  Arabic from the start, and measured on a published Arabic test set.
- **Private by default.** No accounts, no cookies, no query log tied to a person; counts only.
- **Honest scope.** Nour says when its index does not cover a question and points to other engines, instead of
  padding results.
- **Open research.** The test set, the method and the numbers are published, including what did not work.

## What v0.1 is, honestly

A search page and API over:

- Arabic Wikipedia's most-read articles (title, lead paragraph, link), refreshed monthly from Wikimedia dumps;
- headlines and summaries from 32 news feeds (Arabic and MENA outlets, and since 2026-12-11 ten openly licensed
  international English feeds; four whose terms forbid Nour's use were dropped on 2026-12-13), refreshed every 15 minutes, kept 30 days;
- nothing else: curated reference sites and English Wikipedia come in v0.4 (scope decided 2026-12-09).

It is not a general web search engine. A question outside that index gets "Nour has no results for this yet" and
links to search it elsewhere.

## How we will know it works

| Question | Measure | Target for v0.1 |
| --- | --- | --- |
| Are results relevant? | A published test set of 200 Arabic and 100 English queries with graded judgments; nDCG@10 and "a good result in the top 3" | Baseline recorded; v0.2 must beat it |
| Does Arabic folding work? | 50 spelling-variant pairs (hamza, ta marbuta, alef maqsura, harakat, tatweel, Arabic-Indic digits) return the same top 3 | 50 of 50 |
| Is it fresh? | Median age of the newest result for 20 news queries | Under 1 hour |
| Is it fast? | p95 server time | Under 300 ms |
| Does it stay free? | Daily use of every Cloudflare free limit | Under 70%, as Wasl's `opsWarnings` |
| Does Wasl gain? | Share of Wasl web searches where Nour returned a cited result | Measured from v0.2 |
