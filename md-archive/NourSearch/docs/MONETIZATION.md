# How Nour can earn money: sponsored results

Status, 2026-12-10: **built and switched off.** Nour has no advertiser, no campaign and no price. The plumbing below
exists so that the first real sponsor Saqr Tech signs can be shown the day the contract is done, without an ad
network, a script or a profile. Until then `SPONSORS = "off"` in `worker/wrangler.toml`, and off means the Worker
reads no campaign, writes no count, shows no ad and sets no ad cookie. No fictional campaign is in any migration, seed
or test that ships; the screenshots in the pull request used one row inserted into a local preview database only.

Research behind every rule: [docs/research/ADS.md](research/ADS.md) (Brave Search, DuckDuckGo, Kagi, Startpage,
Firefox, Brave New Tab and Brave Ads, and Wasl's Spotlight, read 2026-12-10). Code: `worker/src/sponsors.ts`
(campaigns, matching, counts), `sponsorView.ts` (the markup and `homeSponsorCard`), `sponsorRoutes.ts` (click and
hide), `sensitive.ts` (topics never sold), `worker/public/sponsor.css`, migration
`packages/news/migrations/0004_sponsors.sql`; tests `worker/test/sponsors.test.ts`.

## 1. Principles

1. **Contextual only.** An ad is chosen by what is on the page: the query's words, the reader's country as Cloudflare
   reads it for that request (`request.cf.country`, never stored) and the page's language. Never a profile, a history,
   an identifier or another site's data.
2. **Labelled.** Every ad says "Sponsored" («إعلان»), names its sponsor and explains itself ("Why this ad").
3. **Not annoying.** One ad a page at most, styled as a result, no motion, no pop-up, no interstitial, no autoplay,
   never on a sensitive topic.
4. **Nothing about the reader leaves Nour.** No pixel, no third-party script, no request from the reader's browser to
   the sponsor before a click, and after a click only the visit itself (`Referrer-Policy: no-referrer`).
5. **Counted in aggregate.** Impressions and clicks per campaign per UTC day: what an invoice needs, nothing more.
6. **Inside the free limits.** Off costs nothing; on, a campaign's daily cap bounds what it writes (section 7).
7. **Managed by a person.** A campaign is a row someone at Saqr Tech wrote after a contract; nothing is bought by a
   machine.

## 2. The rules, as the code applies them

| Rule | Where | Detail |
| --- | --- | --- |
| Switch | `sponsorsOn` | Only `SPONSORS = "on"` turns it on. Any other value, or none, returns before any read |
| Where | `resultSponsor` | First page of the All tab only, with at least one organic result; never in `/api/v1` (Wasl and Sadim get results only) |
| Matching | `pickResultSponsor` | A campaign matches when every stem of one of its keywords is among the query's stems, after `@nour/text` folds and stems both, in any order and among other words: «سعر الذهب» matches «سعر الذهب اليوم» and «الذهب سعر», «أسعار الذهب» matches «اسعار الذهب», "gold price" matches "Gold prices today". A broken plural is another stem («سعر» and «أسعار»), so write both when readers use both |
| Best match | `pickResultSponsor` | The keyword that names the largest share of the query's words wins; equal campaigns rotate by day and query |
| Language and country | `reaches` | `lang` is `ar`, `en` or `any`, and the campaign needs a title and text in the page's language. `countries` empty means everywhere; otherwise the reader's country must be listed, and an unknown country (`XX`, Tor's `T1`) matches only campaigns with no list |
| Dates and switch per row | `readLiveCampaigns` | `active = 1` and `start_day <= today <= end_day`, UTC days |
| Daily cap | `countEvent` | Each campaign has `daily_cap` impressions; the upsert stops counting at the cap, and an isolate that sees the cap stops showing the campaign until the next UTC day. Clicks are counted up to the same number |
| Day budget | `readLiveCampaigns` | The live campaigns' caps add up to at most `SPONSOR_LIMITS.dayBudget` (10,000); a campaign that would pass it is skipped, in id order, with a log line that counts it |
| How many | `resultsPage` | One ad a page at most |
| Placement | `pickResultSponsor`, `resultsPage` | Above the first result only when the ad's keyword names at least the share of the query's words that the first result's title names. An exact title (the article the query names) scores 2, so an ad never goes above it. Otherwise the ad goes right after the result ranked first, in whichever block the page shows it (the list or the top stories) |
| Sensitive topics | `sensitive.ts` | Health, religion, politics, crisis, children, money worries and sexuality, in English and Arabic: a query that names one gets no ad, and a campaign whose name, title, text or keywords name one is never loaded |
| Checked rows | `campaignFromRow` | `url` and `image_url` https with a host name and no credentials; lengths (sponsor 60, title 90, text 200, display address 60 characters; 50 keywords, 60 countries); countries as two capital letters; a row that fails any check is skipped, never shown half-checked |
| Label | `sponsorHtml` | "Sponsored" or «إعلان» beside the sponsor's name; the address shown is the campaign's `display_url` only when it names the link's own host, else the host |
| Why this ad | `whyLines` | "Your search has the words “gold price”. This ad is shown to everyone who searches for them in English in Egypt." and "Nour keeps no profile of you and does not keep your country. The sponsor gets only daily counts of views and clicks." («في بحثك كلمات «سعر الذهب»، ويظهر هذا الإعلان لكل من يبحث بها بالعربية في مصر.») |
| Hide a sponsor | `/ad/hide/<id>` | "Hide ads from this sponsor" («أخفِ إعلانات هذا المعلن»), a link that works without script (section 6) |
| Click | `/ad/c/<id>` | Counts one click, then 302 to the campaign's `url` read from its row; nothing in the request can change where it goes. Unknown or ended ids are the page's 404. A HEAD or a prefetch is not counted; one address counts at most 10 clicks a minute per isolate |
| Picture | `/img/s/<id>` | Optional, 112 by 112 at the reading end like a story's; fetched by Nour from the row's `image_url`, https at every redirect, sniffed as JPEG, PNG, GIF, WebP or AVIF, 1.5 MB at most; the page's CSP stays `img-src 'self'` |
| No motion | `sponsor.css` | No animation, no transition beyond nour.css's hover fades, nothing that moves under reduced motion or otherwise |

## 3. The home card

The home page is being rebuilt on its own branch (`iiGreenFOXYT/home-v2`), so this branch only provides the card:

```ts
import { homeSponsorCard } from './sponsorView.ts';

const card = await homeSponsorCard(env, request, ctx, runtime.wait); // null when off, none matches, or hidden
// in the head: <link rel="stylesheet" href="${card.stylesheet}">  (the CSP allows no inline style)
// under the search box: ${card.html}
```

It picks a campaign with `placement = 'home'` for the reader's country and the page's language, rotated by day, counts
one impression, and returns the same marked card as a result (`.card.ad.ad-home`) with "Why this ad" saying it is shown
to everyone who opens Nour in that language and country. A home campaign needs no keywords. Rules for the home page:
at most one card, under the box and the examples, never above the box; none when the reader came with a query.

## 4. Adding, pausing and reading a campaign

Only after a signed agreement and payment (section 5). A campaign is one row in `sponsor_campaigns` on the production
database `nour-news`. The owner can run the SQL in Cloudflare's dashboard (Storage and databases, D1, `nour-news`,
Console), with nothing installed, or with Wrangler from `worker/`:

```sh
npx wrangler d1 execute nour-news --remote --command "SELECT id, sponsor, start_day, end_day, active FROM sponsor_campaigns"
```

Add a campaign (every value below is an example to replace; `active = 0` until it has been checked on the page):

```sql
INSERT INTO sponsor_campaigns
  (sponsor, sponsor_ar, title_ar, title_en, text_ar, text_en, url, display_url, image_url,
   countries, lang, keywords, placement, start_day, end_day, daily_cap, active)
VALUES
  ('Brand name', 'اسم العلامة',
   'العنوان كما يكتبه المعلن', 'The title as the sponsor writes it',
   'سطر واحد يصف العرض بصدق.', 'One honest line about the offer.',
   'https://brand.example/offer', 'brand.example/offer', NULL,
   '["EG"]', 'any', '["سعر الذهب", "gold price"]', 'results',
   '2027-01-01', '2027-01-31', 2000, 0);
```

- `keywords`: a JSON array of phrases as readers type them; folding happens when Nour reads them.
- `countries`: a JSON array of ISO 3166 codes; `'[]'` for every country.
- `lang`: `ar`, `en` or `any` (then both titles and texts are needed).
- `placement`: `results` or `home`.
- `daily_cap`: impressions a UTC day; all live campaigns together at most 10,000.
- `image_url`: an https picture or `NULL`.

Turn it on after checking it: `UPDATE sponsor_campaigns SET active = 1 WHERE id = ?;`. Pause it: `active = 0`. A change
reaches every isolate within 5 minutes (`SPONSOR_LIMITS.cacheMs`). Read the counts for an invoice:

```sql
SELECT day, impressions, clicks FROM sponsor_daily WHERE campaign_id = ? ORDER BY day;
```

Turning the whole feature on is a one-line pull request that sets `SPONSORS = "on"` in `worker/wrangler.toml` (a
variable set only in the dashboard is replaced by the file at the next deploy).

## 5. How revenue would flow

- **Direct sold sponsorships, invoiced by Saqr Tech.** As Wasl's Spotlight is sold (`docs/SELLING-SPOTLIGHT.md` in
  SaqrCorp/Wasl): agree the words, countries, languages, dates, cap and price in writing; check the link opens over
  https, the offer is lawful and its claims are true; invoice from Saqr Tech; take payment by bank transfer, InstaPay
  or a Paymob payment link; then add the row. At the end, send the daily totals from `sponsor_daily`.
- **Price models.** A flat fee per day or per week for a set of words (simplest, and what a small index can promise);
  or a price per thousand impressions computed from `sponsor_daily`, with the daily cap as the ceiling of what can be
  billed. Clicks are reported but not billed at first: a per-click price invites fraud that the per-isolate limit
  only slows. `[CONFIRM]` which model and what price.
- **What advertisers get:** the counts per day and nothing about who saw or opened the ad. This is a feature to sell,
  not a gap to apologise for.
- **No ad network now.** A network would need: a partner agreement (DuckDuckGo's is with Microsoft Advertising;
  Startpage's is through Google's syndication), traffic large enough for the partner to accept Nour, the network's
  script or a server-to-server feed, its click redirect (which receives the reader's IP address and user agent, as
  DuckDuckGo's page says), its policies on content and placement, and changes to Nour's CSP and privacy text. Nour does
  not use one now because it would send the reader's address to a third party on every click, could not apply Nour's
  Arabic sensitive-topic rules, would pay little at Nour's traffic, and would add requests the page budget does not
  have. Revisit only with traffic, a proxy that keeps the address from the network, and a written privacy review.
- **Readers who pay.** A later Saqr Tech plan could turn sponsored results off for its members, as Kagi and Brave
  Search Premium do. `[CONFIRM]`.

## 6. Privacy

- **What Nour reads:** the query (it already searches with it), the page's language, and `request.cf.country` for
  the one request. Nothing is written about the reader: `sponsor_daily` has four columns, `campaign_id`, `day`,
  `impressions`, `clicks`, and a test checks it.
- **What the sponsor gets:** a visit after a click, with no referrer, and the totals Saqr Tech sends.
- **The hide cookie, and why it is allowed.** `nour_ads_hidden` holds up to 20 short keys, each the FNV-1a hash of a
  folded sponsor name: the same value for every reader who hid that sponsor, so it identifies the sponsor, not the
  reader. It is first-party, `Secure`, `HttpOnly` and `SameSite=Lax`, set only when the reader clicks "Hide ads from
  this sponsor", read only while rendering a page to drop that sponsor, and never logged, stored or sent to anyone.
  Without it a reader's choice would be forgotten at the next page, because Nour's pages work without script and so
  have no other storage. It is the same kind of cookie as the theme and language settings (`docs/SECURITY.md`).
- **Logs.** The only sponsor log line is a count of rows skipped for failing their checks; never a campaign's words,
  a query or an address.
- **Privacy text.** Nour has no published privacy policy yet. Before `SPONSORS` is turned on, the policy must say
  exactly this section, in both languages (`[CONFIRM]` with the legal review).

## 7. Free-limit arithmetic

Workers Free gives D1 **5 million rows read and 100,000 rows written a day**, reset at 00:00 UTC; past either, every
query fails until the reset ([Cloudflare D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/), fetched
2026-12-10). Nour's own budget at 3,000 searches a day is about 60% of reads and 20% of writes (`docs/ARCHITECTURE.md`,
section 10).

**Off:** 0 rows read, 0 rows written. A test checks that no SQL naming `sponsor_` runs.

**Writes, worst case:**

- One counted impression or click is one upsert of one row on a `WITHOUT ROWID` table with no other index: 1 row
  written.
- Each campaign counts at most `daily_cap` impressions and `daily_cap` clicks a day; the live campaigns' caps add up
  to at most 10,000 (`dayBudget`).
- So at most 10,000 + 10,000 = **20,000 rows written a day, 20% of 100,000**, whatever the traffic. With the ingest's
  20,000 that is 40%, under the 70% warning line.
- An upsert that finds its count at the cap changes nothing; whether D1 still counts it as a written row is
  **UNVERIFIED**. It happens at most once per isolate, campaign and day for impressions, because the isolate then stops
  showing the campaign; for clicks it is bounded by 10 a minute per address per isolate.

**Reads, worst case:**

- The live read returns at most 20 campaign rows through the index `(active, end_day)`; with the index entries that is
  at most about 40 rows read (**UNVERIFIED** until `meta.rows_read` is read on the first deploy).
- It runs at most once per isolate per 5 minutes and at most once per search: reads ≤ 40 × min(searches,
  isolates × 288).
- Each counted event reads the one row it updates: at most 20,000.
- At 3,000 searches a day, even if every search landed on a new isolate: 3,000 × 40 + 20,000 = **140,000 rows read,
  2.8% of 5 million**. With 50 long-lived isolates instead: 50 × 288 × 40 + 20,000 = 596,000 (12%). At Workers Free's
  ceiling of 100,000 requests a day, all on new isolates: 4.02 million (80%), but at that volume the news search's own
  reads (about 1,000 rows a search) would have passed the limit first. If the sponsor read ever matters, lower
  `SPONSOR_LIMITS.live` or raise `cacheMs`.

**Worker requests:** a shown ad adds `/sponsor.css` (a static asset, not a Worker request), one `/img/s/<id>` request
when the campaign has a picture (cached a week by the browser), and one `/ad/c/<id>` per click.

## 8. Measured (local preview, 2026-12-10)

`wrangler dev` with the local copy of the index and one test campaign ("Test campaign · not a real advertiser"),
bytes without compression:

| Page | HTML | + nour.css (26,131) | + sponsor.css (908) when an ad shows |
| --- | --- | --- | --- |
| `/search?q=الأهرامات&hl=ar` (the heaviest, no ad) | 23,142 | 49,273 | 49,273 |
| `/search?q=سعر الذهب اليوم&hl=ar` (budget page, with the ad) | 21,845 | 47,976 | 48,884 |
| `/search?q=سعر الذهب&hl=ar` (with the ad, after an exact title) | 22,954 | 49,085 | 49,993 |
| `/search?q=gold price&hl=en` (with the ad, above) | 19,786 | 45,917 | 46,825 |
| `/search?q=pyramids of giza&hl=en` (no ad) | 20,412 | 46,543 | 46,543 |

Every page stays under the 50,000-byte budget; the heaviest page has not changed, because a page without an ad
carries neither the markup nor the stylesheet link. The ad's markup is 1,025 bytes in English and 1,276 in Arabic with
the test campaign's long sponsor name. The margin on the third row is 7 bytes: a sponsor name or title near the
length limits on the heaviest kind of page could pass 50,000 by a few hundred bytes (`[CONFIRM]` whether the budget
counts `sponsor.css`).

CPU in Node 24 (`process.cpuUsage`, same machine): matching 20 live campaigns against a query 0.013 ms, the ad's markup
0.004 ms, the sensitive-topic check of a query 0.002 ms, reading and checking 20 campaign rows on a cache refill
0.44 ms; with sponsors off, nothing. Whole searches with and without sponsors stayed within the run-to-run noise (warm
medians 0.9 to 1.8 ms, first requests on a new isolate 2.9 to 5.8 ms), under Workers Free's 10 ms.

## 9. Open questions

- `[CONFIRM]` The label: «إعلان» and "Sponsored". Recommended: yes, the words Wasl's Spotlight already uses.
- `[CONFIRM]` The price model. Recommended: a flat weekly fee per set of words to start, CPM from `sponsor_daily` once
  traffic is steady; no per-click price.
- `[CONFIRM]` Who approves a campaign. Recommended: the owner, after a second person checks the link, the claims and
  the sensitive-topic list, as Wasl's Spotlight is sold.
- `[CONFIRM]` Legal disclosure. Recommended: a lawyer reads the label, the privacy text and the advertiser terms
  (Egypt's consumer protection and personal data laws; which categories need a licence) before `SPONSORS` is on.
- `[CONFIRM]` A switch in Settings to turn all sponsored results off. Recommended: yes, before the first campaign.
