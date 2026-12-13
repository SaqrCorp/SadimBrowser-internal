---
name: Web search is free and needs no API key
description: Which engines web search uses, in what order, and how to keep the scrapers honest.
---
Rule: web search works without any key. `freeSearch` (`packages/core/src/tools/freeSearch.ts`) tries
DuckDuckGo lite, then Bing, then Wikipedia, moving on only when an engine fails or finds nothing; a parser that
finds nothing must fall through, never fail the call. `BRAVE_API_KEY`, when set, is tried first.
`WEB_SEARCH=off` turns search off; guests never get it. The privacy policy names these engines: update it with
the chain.

Why: the owner wants free services only, no paid API keys. Probed from a Cloudflare Worker (December 2026):
DuckDuckGo lite often answers with an empty page, DuckDuckGo html with a captcha, Bing is steady (links go
through `bing.com/ck/a?u=a1<base64url>`), Wikipedia's API always works, Mojeek answers 403. DuckDuckGo ads use
the same `result-link` class but go through `/y.js` with no `uddg=`, so they are skipped.
