# Nour: security

How Nour can be attacked, what stops it, and what the audit of 2026-12-10 found and fixed. Reporting a problem:
`.github/SECURITY.md`. The research behind each change: `docs/research/ENGINES.md`, section 9.

## 1. What Nour is, for an attacker

- **The search Worker** (`worker/`) serves the pages, the JSON API, suggestions and static files. Anyone on the
  internet can call it. It reads the Wikipedia shards (static assets) and the news table (D1). It writes nothing but
the settings cookies and, only while sponsored results are on, a campaign's daily counts and a reader's hide-sponsor
cookie.
- **The ingest Worker** (`ingest/`) reads 32 news feeds every 15 minutes and writes headlines to D1. It has no
  public route. Its input is whatever those sites and their robots.txt files send, and the `<meta>` tags of a few
  story pages a run (`fillImages`: a picture for a story whose feed attaches none).
- **The image route** (`/img/n/<id>`, `/img/w/<id>`, `/img/s/<id>`, `/img/p/...` and `/img/c/...` in
  `worker/src/images.ts`) is the search Worker's only fetch on a reader's behalf: it serves a story's picture, an
  article's lead image, a sponsored result's picture, the picture of the day or a Wikimedia Commons file from
  Nour's origin. The Images tab also asks Commons' search API, from a fixed address with the query as its one
  parameter (`worker/src/commons.ts`).
- **Sponsored results** (`worker/src/sponsors.ts`, `sponsorRoutes.ts`, `sponsorView.ts`; off unless `SPONSORS` is
  "on"): campaigns a person writes into D1, a click redirect `/ad/c/<id>` and a "hide this sponsor" cookie
  (`docs/MONETIZATION.md`).
- **The builder** (`builder/`) turns a Wikimedia dump into shards in CI. Its input is the dump.
- **CI and deploy** (`.github/workflows/`) hold the one secret, the Cloudflare token, in the `production`
  environment.

Nour keeps no accounts, no query log and no address with a query, so there is little to steal. The risks are
running out of the 10 ms of CPU and the 100,000 requests a day of Workers Free, showing a reader something a third
party put there, and a deploy of code nobody reviewed.

## 2. Controls in place

| Area | Control | Where |
| --- | --- | --- |
| Pages | A strict Content-Security-Policy (`default-src 'none'`, scripts, styles, images and the web app manifest from Nour only (`manifest-src 'self'`, added 2026-12-10: without it `default-src 'none'` blocks the manifest; nothing else changed), `frame-ancestors 'none'`), `nosniff`, `Referrer-Policy: no-referrer`, HSTS for a year. The home's JSON-LD is a data block, which no script policy applies to; it is written with `<` escaped so no value can close it (`jsonForHtml`) | `worker/src/app.ts` (`PAGE_CSP`, `HSTS`), `worker/src/head.ts` |
| Head and crawlers | Every value in the head goes through `esc`; addresses are built from the request's origin and the page's own parameters, percent-encoded, never from other headers. `/robots.txt` and `/sitemap.xml` are text from the Worker with `nosniff`, naming nothing but the origin. The link preview pictures are static files made ahead of time: no picture is drawn per request and nothing third party is fetched for one | `worker/src/head.ts`, `worker/src/crawl.ts`, `worker/public/og/` |
| Pictures | Not an open proxy: the address comes from D1 (a story's row, stored by the ingest, or a live campaign's `image_url`, https at every hop) or the `x/` files (an upload.wikimedia.org thumbnail), never from the request; the id is digits only. A Commons file (`/img/c/<width>/<a>/<ab>/<name>`) is named by the request but read only from the Commons tree of upload.wikimedia.org, at 330, 500 or 960 pixels, with `<ab>` starting with `<a>`, a picture's extension and no `/` or control character in the name (`commonsThumb`): it serves nothing Wikimedia does not show anyone, at most two at a time per isolate. Each fetch: no cookie or referrer, redirects followed by hand (3 at most, http(s), a name rather than an IP literal, `upload.wikimedia.org` over https only for an article), 8 s and 1.5 MB at most. The answer must be JPEG, PNG, GIF, WebP or AVIF by its first bytes (an SVG or HTML answer is a 404 whatever its type says) and is sent with that type, `nosniff`, `Content-Security-Policy: default-src 'none'; sandbox` and `Cross-Origin-Resource-Policy: same-origin` | `worker/src/images.ts` |
| The home's sources | Three fixed addresses only (MET Norway's forecast for the place's coordinates rounded to 2 decimals, exchange-api's dated rates file and its mirror, Wikipedia's featured feed for a day), no cookie, no redirect followed, 6 s and a byte cap each, NourBot's User-Agent; answers are read field by field and cut to what the page shows. The picture of the day (`/img/p/<lang>/<day>/<width>`) is fetched only as the feed names it, on upload.wikimedia.org, at one of three widths, for a day within two of today, then through the same checks as any picture. The reader's place (the chosen city, else Cloudflare's `request.cf` city, latitude, longitude and time zone) is read per request, rounded to about 1 km before MET sees it, never stored, logged or put in a cookie; `GET /api/v1/here` returns it `private, no-store`, inside the per-address limiter, with no CORS header so no other site's page can read it. Recent searches live in the browser's `localStorage` (`nour.recent`, eight at most) and are never sent | `worker/src/home/sources.ts`, `worker/src/images.ts` |
| Picture addresses | Only `http:` and `https:` addresses without credentials, 512 characters at most, are stored; a story page is read for its `og:image` only where its robots.txt allows NourBot, without following a redirect, only as `text/html`, 96 KB at most, 4 pages a feed run | `ingest/src/rss.ts` (`itemImage`, `pageImage`), `ingest/src/run.ts` (`fillImages`) |
| Ask Wasl (on; Workers AI on Nour's own account since 2026-12-13) | Not a chat proxy: the Worker searches its own index for every turn (the first search's words, or a follow-up's), so the model reads only Nour's own results; earlier turns in the form are untrusted text (`readTurns`: the shape checked, links http or https only, every text cut, at most five) and reach the model only as quoted context, their last two, never as instructions. Refused before anything is read when off (the flag first, nothing else), from another site (`sameOrigin`: `Sec-Fetch-Site`, else `Origin`; neither header is refused too), when the reader hid answers (`ai=0`, `nour_ai`), past 6 a minute per address, over a 64 KB form, with malformed or too many turns, and past 90% of `ASK_WASL_DAILY` or of the day's 10,000 Workers AI neurons in D1. No key and no outside request: one run through the `AI` binding, which carries nothing from the reader's request and nothing to Wasl's servers; 20 s over the whole reply, a streamed reply cut at 128 KB. The model's text and carried turns are escaped like any other; only `[n]` that matches a result becomes a link, to that result's place on the page. Answers are `no-store`, `noindex`, and `/ask` is in robots.txt. Nothing of a conversation is stored | `worker/src/ask.ts`, `worker/src/app.ts` (`askRoute`, `aiHidden`), `worker/src/sites.ts` (`sameOrigin`) |
| Text on pages | Every value is escaped (`esc` in `worker/src/html.ts`); `nour.js` builds nodes with `textContent`, never HTML strings; the settings panel and Ask Wasl's answer are nodes imported from a page Nour rendered and escaped | `worker/src/html.ts`, `worker/public/nour.js` |
| Links | Only `http:` and `https:` addresses from feeds are stored and shown | `ingest/src/rss.ts` |
| Redirects in the app | `back` must be a path on Nour: `//host` and `/\host` are refused, also after the URL parser resolves dot segments (`/.//host`, S-5) | `safeBack` in `worker/src/app.ts` |
| Cookies | `Secure`, `HttpOnly`, `SameSite=Lax`, settings only (theme, safe search, language, and the home's `nour_home`: module order, hidden modules, background, a listed city, a currency, shortcut ids), no identifier; set only by `/settings/save` and `/home/save`, GETs from Nour's own forms and links (`form-action 'self'`); a save whose `Sec-Fetch-Site` is `cross-site` or `same-site` changes nothing (S-7); `nour_home` is read only when it matches `[a-z0-9.:-]{1,400}` and each field is checked against Nour's own lists | `worker/src/app.ts` |
| Hide-sponsor cookie | `nour_ads_hidden`: at most 20 sponsor keys (a hash of the folded sponsor name, the same for every reader), `Secure`, `HttpOnly`, `SameSite=Lax`; set only by `/ad/hide/<id>` for a live campaign, read only to drop that sponsor, never logged or stored; read with a fixed pattern limited to letters, digits and dots | `worker/src/sponsors.ts` (`hiddenSponsors`, `hideCookie`) |
| Ad click | Not an open redirect: `/ad/c/<id>` takes digits only, finds a live campaign by id and sends the reader to the `url` in its row, checked again (https, a host name, no credentials, only the default ports); query parameters are ignored. `302` with `no-store`, `Referrer-Policy: no-referrer` and `noindex`; unknown or ended ids get the page's 404, and an id past its daily cap still redirects (the reader saw the ad) but is not counted; `/ad/` is in robots.txt | `worker/src/sponsorRoutes.ts` |
| Ad counts | Impressions and clicks per campaign per UTC day only (`sponsor_daily`: four columns); one upsert per event that stops at the campaign's daily cap, so a script cannot write past the caps (at most 20,000 rows a day in all); a HEAD or prefetch is not counted; 10 clicks a minute per address per isolate | `worker/src/sponsors.ts` (`countEvent`) |
| Ad content | A campaign row is checked on every read: https links and pictures, lengths, countries, and no sensitive topic in its name, title, text or keywords (`worker/src/sensitive.ts`); every value on the page goes through `esc`; the shown address is the row's only when it names the link's own host | `worker/src/sponsors.ts` (`campaignFromRow`), `sponsorView.ts` |
| Site controls | `nour_sites` (blocked, raised and lowered hosts) is set only by `POST /search/sites`, which answers 403 unless `Sec-Fetch-Site` is `same-origin` or, without it, `Origin` is Nour's own origin (`sameOrigin`; the header is read first because the page's `no-referrer` policy makes Nour's own forms send `Origin: null`, U-1; `POST /ask` uses the same check, H-3); the body is read through `readUpTo` and refused past 2 KB, chunked or not (S-6); `back` goes through `safeBack`; the cookie is `Path=/search`, `HttpOnly`, `SameSite=Lax`, `Secure` over https, read only when it matches `[a-z0-9.:~\|-]{1,1500}` and each host is checked again; nothing of it is stored or logged | `worker/src/sites.ts` |
| Operators | The query is read in one pass with `indexOf`; no regular expression is built from it; `site:` must be a host and reaches D1 only as a bound parameter | `worker/src/operators.ts`, `packages/news/src/search.ts` |
| Queries | FTS5 `MATCH` is a bound parameter; every word is quoted with `""` escaping, and a query with no words never reaches D1 | `packages/news/src/search.ts`, `packages/text/src/query.ts` |
| Limits | Query length, terms, offset and page size capped; searches, suggestions and homes limited per address and minute, in the isolate and in Cloudflare's Rate Limiting binding shared by a location's isolates (S-14) | `worker/src/params.ts`, `worker/src/rateLimit.ts`, `worker/wrangler.toml` `[[ratelimits]]` |
| Outgoing fetches | `global_fetch_strictly_public` on both Workers: no private or internal addresses; a time limit on every fetch; feeds read to 512 KB at most | `worker/wrangler.toml`, `ingest/wrangler.toml`, `ingest/src/run.ts` |
| Crawling | robots.txt read once a day per host and obeyed, a named user agent with a contact address | `ingest/src/robots.ts`, `ingest/src/run.ts` |
| XML | No entity expansion and no DTD: a single pass over six named entities and numeric references | `decodeEntities` in `ingest/src/rss.ts` |
| CI | Actions pinned by commit, `persist-credentials: false`, read-only token by default; `wiki-build.yml` publishes a release only from `main`, and only its build job may write | `.github/workflows/` |
| News size | Addresses and pictures over 2,048 characters dropped; at most 500 new stories per feed per UTC day, then the feed waits for the next day; ETag and Last-Modified over 256 characters not kept, and saved only after the stories are stored (S-3) | `packages/news/src/store.ts`, `ingest/src/run.ts` |
| Static files | `_headers`: `nosniff` on every static file, `default-src 'none'; sandbox` on `/wiki/*` | `worker/public/_headers` |
| Deploy | Only `main`, only after CI passed on a push to this repository, only with `DEPLOY_ENABLED`, the token in an environment limited to `main`; a shard release is unpacked apart and refused unless it holds only `wiki/**.json` regular files, then moved in (S-4) | `.github/workflows/deploy.yml`, `builder/src/checkShards.ts` |

## 3. Findings of the 2026-12-10 audit

Severity: what an outsider could do with it, on Workers Free. All are fixed in this change, each with a test.

| Id | Severity | Finding | Fix |
| --- | --- | --- | --- |
| N-1 | Medium | **robots.txt patterns were turned into regular expressions.** A site in the feed list could publish `Disallow: /*a*a*a*a*ab`; against a 200-character path that took 11.3 s in Node (measured), far past the consumer's CPU, and every run of that feed would fail. RFC 9309 section 3 says to treat robots.txt as untrusted. | `matches` finds each piece between stars with `indexOf`, in linear time; 30 stars against 5,000 characters takes 0.2 ms. Checked against the old matcher on 200,000 random patterns with no difference. |
| N-2 | Medium | **Feed items were found with lazy patterns** (`<item[\s\S]*?</item>`), which rescan to the end from each unclosed start: 180 KB of `<item ` took 621 ms, 90 KB of nested tags 861 ms. | Tags are found by scanning (`tagAt`, `blocks`, `element`, `stripTags`, `unwrapCdata`); items past four times the limit are never read; an item over 64 KB is skipped; a date is read from its first 120 characters. Half a megabyte of hostile markup now takes under 35 ms in Node, most of it a single pathological item, and 2 ms otherwise. |
| N-3 | Low | **A feed that redirected to another host was read without that host's robots.txt.** The fetch followed redirects silently, so a feed could send NourBot anywhere public. | Redirects are followed by hand: at most 5 (RFC 9309's number for robots.txt), `http:` or `https:` only, and a new host is asked for its robots.txt first. |
| N-4 | Low | **The per-address limit could be reset for everyone**: when the table of 5,000 addresses filled, all counts were cleared. An IPv6 user could also rotate through the addresses of their /64. | When full, the oldest windows go first; IPv6 addresses are counted by their /64. The limit is still per isolate (section 4). |
| N-5 | Low | **Headers.** JSON and OpenSearch answers had no `nosniff`; pages had no HSTS; a rate-limited suggestion (an empty list) could be cached for an hour by the browser. | `nosniff` on every JSON and XML answer, HSTS on pages and redirects, `no-store` on a limited suggestion. |
| N-6 | Low | **A date in the future stayed the freshest.** A story dated next year got the largest recency bonus for a year. | A date later than the fetch plus 10 minutes is stored as the fetch time plus 10 minutes. |
| N-7 | Info | **Inputs to workflows.** `wiki-build.yml` put the `dump_date` input into download addresses unchecked (only someone with write access can start it); `deploy.yml` did not check which repository a CI run came from. | `dump_date` must be eight digits; the deploy also requires the run's head repository to be this one. |

## 3a. Findings of the 2026-12-11 audit

The second audit (security, local stress, a walk-through in both languages, code health) is in
`docs/AUDIT-2026-12.md`. It found no P0. Fixed with it: S-1 (spelling correction on a very long word), S-2 (two
quadratic patterns in Ask Wasl), S-3 (a feed filling D1), S-4 (a shard release replacing Nour's own files), S-5 to
S-8, S-9 (D1 rows read per search, mean 2,463 to 42), S-14 (a rate limit shared by isolates), U-1 and H-1. Still
open, ranked there with a fix each: subrequests per search (S-10), the first request's CPU (S-11) and the P2 and P3
rows.

## 4. Known limits, not fixed here

- **The rate limit is per isolate.** Cloudflare runs many isolates, so an address can search more than 60 times a
  minute in all. A shared limit is the open `[CONFIRM]` in `docs/ARCHITECTURE.md`
  section 7 ("Access"): Cloudflare's rate-limiting rule, if the free plan has it, else a shared counter. Recommended:
  decide before the first public link, since the per-isolate limit is the only one until then.
- **Feed text is trusted to be a headline.** Nour shows what the outlet wrote. The safe search word list
  (`worker/src/safe.ts`) is the only filter.
- **Pictures cost requests.** Each picture on a page is a Worker request (up to about ten a results page), and an
  uncached one is a fetch to the outlet or Wikimedia. The browser keeps a picture a week; the Cache API keeps it per
  data centre only on a custom domain (it does nothing on `*.workers.dev`: `docs/research/RESULTS_PAGES.md`,
  section 10). Someone could request every `/img/n/<id>` to spend the day's requests; that is the same exposure as
  any page, and the route is not rate limited separately. `[CONFIRM]` a custom domain before launch; recommended:
  yes.
- **A picture is the outlet's choice.** Nour shows the image a feed or a page names for a story, as it shows the
  headline; safe search does not look at pictures, only at their words: a Commons file whose title or categories name
  nudity is left out at Moderate and Strict, and the words of every picture go through the safe search lists. A
  picture with innocent words can still show what they do not say. `/img/c/` serves any Commons file by its name,
  including one safe search would leave off a page; that is what Commons serves anyone.
- **Commons and its limits.** Wikimedia asks for at most two picture requests at once per operator; Nour keeps that
  per isolate only (`MEDIA_LIMITS`), and a reader who loads many tabs could make several isolates ask at once. A 429
  pauses that isolate for its `Retry-After`. `[CONFIRM]` in `docs/RESEARCH.md`, section 8.3.
- **Ad counts can be inflated up to the cap.** The click limit is per isolate, like the search limit, so a script on
  many addresses can push a campaign's counts to its daily cap. The cap bounds the writes; clicks are reported, not
  billed (`docs/MONETIZATION.md`, section 5).
- **A sponsor's landing page is the sponsor's.** After a click the reader is on the advertiser's site, under its
  policies; Nour sends no referrer and nothing else, and checks only that the address is https.
- **Cloudflare's own logs** are outside Nour's code. "Nour keeps no query log" is true of the code and D1; whether
  the account keeps request logs is a setting the owner checks after the first deploy.

## 5. Checklist for a change

1. Untrusted text (a feed, a robots.txt, a query, a dump) is never turned into a regular expression, and no pattern
   over it can backtrack: prefer `indexOf` and bounded loops; test the worst case with a time limit.
2. Every outgoing fetch has a time limit, a size cap, and stays on `http:` or `https:`.
3. Every value on a page goes through `esc`; script never builds HTML from strings.
4. Every response has a content type and `nosniff`; pages keep the CSP, and a change to `PAGE_CSP` is a row in section
   2 and a test (`worker/test/head.test.ts` holds it to the 2026-12-10 policy plus `manifest-src`).
5. A redirect reads its destination from a stored row by id, never from the request; a new cookie holds no identifier
   and is documented here.
6. A new workflow pins actions by commit, sets `persist-credentials: false` and the smallest permissions, and never
   puts an input into a shell line unchecked.
