# Ads and sponsors that are not bloat, slop or annoying (research of 2026-12-10)

The owner's ask (2026-12-10): "make sure both are ready to benefit from ads/sponsors that are not bloat or slop or
annoying". "Both" is Nour and Wasl. Wasl already has its sponsored cards (Spotlight, section 8); this document looks at
how six products that sell privacy carry ads, then decides what Nour does. The plumbing it decides is built in
`worker/src/sponsors.ts`, `sponsorView.ts`, `sponsorRoutes.ts` and `sensitive.ts`, and the rules a person follows are
in [docs/MONETIZATION.md](../MONETIZATION.md).

**Method.** Every page below was opened on 2026-12-10 with Chromium from the sandbox, as an ordinary visitor; the text
was read in full and a screenshot kept in [captures/2026-12-10-ads/](captures/2026-12-10-ads/) (JPEG, 1280 by 860,
about 1 MB in all). Results pages were not captured: on the same day Brave Search answered the sandbox 429 and
DuckDuckGo 202 with a bot check (`AGENTS.md`, section 7), so how an ad looks on a live results page is described from
the vendors' own help pages and marked **UNVERIFIED** where no opened page says it. Mozilla's support site answered
every request with a CAPTCHA; Mozilla's claims come from the Firefox Privacy Notice, which did load, and the support
page's text as a search engine indexed it (marked). This is a research document and names other products and ad
networks; Nour's interface never does (`AGENTS.md`, section 5).

Contents: 1. Brave Search ads. 2. DuckDuckGo and Microsoft Advertising. 3. Kagi. 4. Startpage. 5. Firefox New Tab.
6. Brave New Tab and Brave Ads. 7. The pattern. 8. Wasl's Spotlight. 9. Decision for Nour. 10. Sources.

## 1. Brave Search ads

| Question | What Brave says |
| --- | --- |
| How an ad is chosen | By the words of the search: "advertisers can buy ads for specific keywords" and an ad "will appear at the top of the search results whenever someone searches the query" bought; also by country, "determined by IP address", and US state ([conversion reporting](https://search.brave.com/help/conversion-reporting); [ad targeting](https://ads-help.brave.com/campaign-performance/targeting/)). No profile. |
| Label | "Anonymous, Clearly marked" ([Ads in Brave Search](https://search.brave.com/help/ads)). The label's exact word on the page is **UNVERIFIED** (results page not captured). |
| Measurement | Views and clicks recorded "to help Brave measure the effectiveness", "No personal data is processed. We cannot link the measurement data back to individuals" ([privacy notice](https://search.brave.com/help/privacy-policy)). Conversions: after a click, the Brave browser keeps the advertiser's "conversion page" address for 1, 7 or 30 days and, if the reader reaches it, reports "that an anonymous Brave user made a purchase" through a CDN set to remove IP addresses; advertisers get totals. |
| What is sent | To Brave: a view or click per ad, the country "based on a device IP address" ("We do not retain IP addresses"). To the advertiser: aggregate counts only. |
| What readers can turn off | Brave Search Premium (no ads at all), Shields set to "Aggressively block trackers and ads", or clear "Brave Ads data"; Brave Rewards users "will not see Search Ads by default". |
| Capture | [brave-search-help-ads.jpg](captures/2026-12-10-ads/brave-search-help-ads.jpg), [brave-search-conversion-reporting.jpg](captures/2026-12-10-ads/brave-search-conversion-reporting.jpg) |

## 2. DuckDuckGo and Microsoft Advertising

| Question | What DuckDuckGo says |
| --- | --- |
| How an ad is chosen | "Search ads on DuckDuckGo are based on the search results page you're viewing instead of being based on who other companies and their tracking algorithms assume you are as a person. For example, if you search for cars, we'll show you ads about cars." Localized ads come from an approximate location that is not kept ([How does DuckDuckGo make money?](https://duckduckgo.com/duckduckgo-help-pages/company/how-duckduckgo-makes-money)). |
| Label | "Sponsored links that appear adjacent to search results"; a "Report Ad" link on each ad. The label's exact word is **UNVERIFIED** (results page not captured). |
| Who serves them | "Most ad clicks are managed by Microsoft's ad network"; similar arrangements with Tripadvisor and Yelp. |
| What is sent | Viewing: "we do not store any personal identifiers (e.g., IP address) with your search terms, and we also proxy all requests to partners through us". Clicking: "you will be redirected to the advertiser's landing page through Microsoft Advertising's platform. At that point, Microsoft Advertising will use your full IP address and user-agent string so that it can properly process the ad click and charge the advertiser", and "does not associate your ad-click behavior with a user profile" ([Ads by Microsoft](https://duckduckgo.com/duckduckgo-help-pages/company/ads-by-microsoft-on-duckduckgo-private-search)). |
| What readers can turn off | Settings, "Advertisements": On by default, a switch that turns them off, with "If you still want to support us, help spread DuckDuckGo" ([settings](https://duckduckgo.com/settings)). |
| Capture | [ddg-how-makes-money.jpg](captures/2026-12-10-ads/ddg-how-makes-money.jpg), [ddg-ads-by-microsoft.jpg](captures/2026-12-10-ads/ddg-ads-by-microsoft.jpg), [ddg-settings.jpg](captures/2026-12-10-ads/ddg-settings.jpg) |

The lesson: a contextual ad needs no profile, but an ad network on the click path learns the reader's address on
every click. DuckDuckGo limits the damage by contract, not by design.

## 3. Kagi

No ads: "Kagi has no ads, no tracking, no noise, and is fully funded by its users". Plans on 2026-12-10: a trial of 100
searches, Starter $5 a month for 300 searches, Professional $10 unlimited, Ultimate $25; a month without use is
credited back ([pricing](https://kagi.com/pricing)). Capture: [kagi-pricing.jpg](captures/2026-12-10-ads/kagi-pricing.jpg).

The lesson: an engine paid for by its readers needs a product people already value; Nour, with no users yet, cannot
start there. A "no sponsored results" switch for readers who pay, through a later Saqr Tech plan, is the version of
this Nour can offer (`[CONFIRM]` in the pull request).

## 4. Startpage

"Our search result pages may include a small number of clearly labeled 'sponsored links,' which generate revenue and
cover our operational costs. Those links are retrieved from platforms such as Google AdSense. In order to enable the
prevention of click fraud, some non-identifying system information is shared". "Startpage serves strictly
non-personalized ads. Sure, our ads make only a fraction of what other search engine ads make, but they pay all our
bills." Clicking a sponsored link leaves Startpage's protection ([privacy policy](https://www.startpage.com/en/privacy-policy/)).
Whether readers can turn the sponsored links off in Startpage's settings is **UNVERIFIED** (the support page that
would say returned 404 to the sandbox). Capture: [startpage-privacy-policy.jpg](captures/2026-12-10-ads/startpage-privacy-policy.jpg).

The lesson: non-personalized ads earn less, and a search engine can still live on them.

## 5. Firefox New Tab: sponsored shortcuts and stories

From the Firefox Privacy Notice, effective 4 May 2026 ([privacy notice](https://www.mozilla.org/en-US/privacy/firefox/),
section "To serve relevant content and advertising on Firefox New Tab"):

- Chosen by: "technical data, language preference, and IP-derived location". "In some regions, we use this data to
  build models and group users based on common attributes ... We use on-device processing and OHTTP to avoid revealing
  to Mozilla the attributes of any specific user." "The shortcuts feature also uses browsing data locally on your
  device to select top shortcuts, some of which may be sponsored."
- Programmatic partners: Mozilla "may share limited, non-identifying information, such as device type, IP-derived
  location information, and category of content viewed, to help determine which ads to display".
- Measured: "the position, size, views and clicks on New Tab content or ads", "shared with our advertising partners
  on an aggregated and/or de-identified basis".
- Turned off: "You can turn off sponsored content in your New Tab settings at any time", while keeping the rest of
  New Tab.
- Label and the exact switches: Mozilla's support page "Sponsors on the home page and New Tab page"
  (https://support.mozilla.org/en-US/kb/sponsor-privacy) answered the sandbox with a CAPTCHA. As indexed by a search
  engine on 2026-12-10, it says sponsored shortcuts, sponsored stories and advertisements "are always" labelled and
  gives the switches "Sponsored shortcuts" and "Sponsored stories" under Settings, Home, Firefox Home Content
  (**UNVERIFIED**: not opened). Pocket as a product was closed by Mozilla in 2025 and New Tab's stories continue
  without it (**UNVERIFIED**: from memory, no page opened).

Capture: [firefox-privacy-notice-newtab.jpg](captures/2026-12-10-ads/firefox-privacy-notice-newtab.jpg).

The lesson: a placement that is not a search (a new tab, a home page) has no query to match, so it falls back to
language and country, or to on-device signals. Nour's home card takes the first and never the second.

## 6. Brave New Tab sponsored images and opt-in Brave Ads

- **New Tab sponsored images:** "full-page visual ads that appear as the background image on newly opened tabs". To
  measure them the browser sends "an anonymous report ... whenever you view or click on such an ad" naming the ad,
  the browser version and the operating system, encrypted through Oblivious HTTP and "an independent relay operated
  by Fastly", so "Brave can process the report without receiving your IP address" and cannot link two reports;
  advertisers get "how many users saw their ad" and "how many users clicked". Turned off in the New Tab page's
  Customize menu ([New Tab Page Sponsored Images](https://support.brave.app/hc/en-us/articles/35182999599501-What-are-New-Tab-Page-Sponsored-Images)).
- **Brave Ads (opt in, with Brave Rewards):** "matched directly on the user's device ... without any personal data
  phoning home", by keyword (search), country and US state from the IP address, time of day, and "contextual category
  segments based on page content and domains visited by the user" ([ad targeting](https://ads-help.brave.com/campaign-performance/targeting/);
  [Brave Ads FAQ](https://support.brave.app/hc/en-us/articles/360026361072-Brave-Ads-FAQ)).
- **Confirmations:** two rounds of the Privacy Pass protocol: the browser holds blinded tokens signed in advance,
  spends one to confirm a view, and receives a payment token that cannot be linked to the confirmation; the CDN is set
  to "neither log nor forward client address information" ([security and privacy model for ad confirmations](https://github.com/brave/brave-browser/wiki/Security-and-privacy-model-for-ad-confirmations)).
  "We cannot tell which specific Brave Ads you've seen" ([browser privacy policy](https://brave.com/privacy/browser/)).

Captures: [brave-ntp-sponsored-images.jpg](captures/2026-12-10-ads/brave-ntp-sponsored-images.jpg),
[brave-ads-targeting.jpg](captures/2026-12-10-ads/brave-ads-targeting.jpg), [brave-ads-faq.jpg](captures/2026-12-10-ads/brave-ads-faq.jpg).

The lesson: per-view reporting that stays private needs cryptography and a relay. Nour has neither and needs neither:
it counts on its own server, per campaign and day, which never needs a report from the reader's browser at all.

## 7. The pattern

| | Chosen by | Label | Measured | Sent to the advertiser | Reader turns off |
| --- | --- | --- | --- | --- | --- |
| Brave Search | Keywords, country | "Clearly marked" | Views, clicks, anonymous conversions | Totals | Premium, Shields |
| DuckDuckGo | The results page, approximate place | Sponsored link, Report Ad | By Microsoft at the click | Microsoft gets IP and user agent at the click | A settings switch |
| Kagi | No ads | | | | |
| Startpage | Non-personalized, from Google AdSense | "Clearly labeled sponsored links" | By the network | "Non-identifying system information" | **UNVERIFIED** |
| Firefox New Tab | Language, country, on-device signals | Labelled (**UNVERIFIED** wording) | Views, clicks, de-identified | Aggregated | Settings switches |
| Brave New Tab | Country, campaign | Sponsored image | OHTTP reports | Totals | Customize |
| Wasl Spotlight | Chat topic on the device, country, language | "Sponsored", «إعلان» | Per campaign, day, placement | Totals, by hand | Hide sponsor, fewer like this, a matching switch |

Five things every careful product does, and Nour takes: contextual or on-device matching, never a server-side
profile; a plain label; totals rather than people for the advertiser; a way to turn ads down; and a statement in its
privacy text that matches the code. Two things some do that Nour leaves out: an ad network on the click path (the
reader's address goes to a third party) and per-view reports from the browser (Nour counts on its server instead).

## 8. Wasl's Spotlight (SaqrCorp/Wasl, read 2026-12-10 at commit 47ce6ee7)

- `packages/core/src/spotlight.ts`: placements `home`, `answer`, `plan`; `SENSITIVE_TOPICS = ['health', 'wellbeing',
  'news', 'budget', 'parenting']` ("A card next to such a chat would read as Wasl having looked. Religion is not in the
  catalogue at all"); `isSponsorUrl` (https, no credentials, a host name); limits (sponsor 40, headline 60, body 140
  characters); a campaign's daily cap; paid campaigns before Wasl's own ("house").
- `server/src/routes/spotlight.ts`: `GET /api/spotlight?lang=` sends every app in a country and language the same
  list (Cloudflare's country, never stored); `POST /api/spotlight/event` adds an impression or click to a counter,
  120 per address per 10 minutes. `server/src/store/spotlight.ts`: migration 18, `spotlight_campaigns` and
  `spotlight_daily` (campaign, UTC day, placement, impressions, clicks: "No user, session, address or device column,
  by design"); one read of the live campaigns a minute per isolate (`LIVE_CACHE_MS`), dropped after an admin change.
- `apps/web/src/features/spotlight/`: the card is chosen on the device (`select.ts`: the open chat's topic from
  `classifyTopic`, interests, caps of one card per three answers and four a day, hidden sponsors and "fewer like
  this" in localStorage). The card says "Sponsored" («إعلان»), "Why am I seeing this?" («لماذا أرى هذا؟») and "Hide
  {sponsor}"; the link goes straight to the sponsor with `rel="sponsored noopener noreferrer"`, and the click is
  counted by a separate request.
- `.agents/memory/spotlight.md` and `docs/SELLING-SPOTLIGHT.md`: sold by hand, invoiced by Saqr Tech, paid by a Paymob
  payment link, bank transfer or InstaPay; "They get daily totals, not audiences"; medicines, finance, gambling,
  alcohol and tobacco turned down until a lawyer says which need a licence.
- Drift found: Wasl's `docs/MONETIZATION.md` still says "No ads, no engagement tricks ... The older plan's
  'contextual ads' stream is dropped", while Spotlight ships. Recommended: Wasl's document is updated to describe
  Spotlight and its rules (a `[CONFIRM]` in the pull request; not changed here, since that repository is read only for
  this work).

## 9. Decision for Nour

| Question | Decision | Why |
| --- | --- | --- |
| Who chooses the ad | Nour's Worker, from the query's words, Cloudflare's `request.cf.country` (read, never kept) and the page's language | Like Brave Search and DuckDuckGo: a search already says what the reader wants, so no profile is needed. Unlike Wasl, nothing has to run on the device: the query is on the server anyway. |
| Ad network | None now. Campaigns are sold directly by Saqr Tech and written by a person into D1 | A network would put a third party on the click (section 2) or its script in the page (against `img-src 'self'` and no third-party request) |
| Label | "Sponsored" and «إعلان» beside the sponsor's name, styled as a result | «إعلان» is the word Wasl's Spotlight uses, so both products say the same; «برعاية» reads as "sponsored by" and needs a name after it, which the line already shows (`[CONFIRM]`) |
| Explanation | "Why this ad", a `<details>` without script: the words that matched, the language and country it is shown in, and that Nour keeps no profile and does not keep the country | Wasl's "Why am I seeing this?" and Brave's and Mozilla's statements, shown on the ad itself |
| Turn it down | "Hide ads from this sponsor": a first-party cookie of sponsor keys, never read by anyone but Nour | Wasl keeps hidden sponsors on the device; Nour's page has no storage without script, so a cookie is the device. A switch for all sponsored results is a `[CONFIRM]` |
| Measurement | Impressions and clicks per campaign per UTC day in D1, one upsert per event, stopped at the campaign's daily cap | Wasl's `spotlight_daily`, minus the placement column Nour does not need on the results page and with the cap in SQL |
| Click | First-party `/ad/c/<id>`: count, then 302 to the address in the campaign's row, with `Referrer-Policy: no-referrer` | The advertiser sees a visit from nowhere in particular, with no query; Nour counts the click without a script |
| Pictures | Optional, through `/img/s/<id>` from the campaign's row, https at every hop | The page's CSP stays `img-src 'self'`; the advertiser's image host never sees the reader |
| Sensitive topics | Wasl's list and matcher, extended with religion, politics, crisis and sexuality, folded with `@nour/text`, checked on the query and on every campaign | A search box sees war, illness and grief far more often than a chat's home does |
| How many and where | At most one ad a page, on the first page of All only; above the first result only when its keyword covers at least as much of the query as that result's title does (an exact title always wins), else right after that result | Section 7's "a small number"; Startpage's and DuckDuckGo's single row of sponsored links, without the row |
| Home page | `homeSponsorCard`: one card chosen by country and language only, for the home branch to place | Firefox's and Brave's new tab ads without on-device signals |
| Switch | `SPONSORS = "off"` in `worker/wrangler.toml`; off means no D1 read and no markup | Nour has no advertiser; nothing should run, cost or show until a real one signs |

## 10. Sources (all fetched 2026-12-10)

| Source | URL | Opened |
| --- | --- | --- |
| Ads in Brave Search | https://search.brave.com/help/ads | Yes, captured |
| Brave Search Ads conversion reporting | https://search.brave.com/help/conversion-reporting | Yes, captured |
| Brave Search privacy notice | https://search.brave.com/help/privacy-policy | Yes |
| Brave Ads targeting | https://ads-help.brave.com/campaign-performance/targeting/ | Yes, captured |
| Brave Ads FAQ | https://support.brave.app/hc/en-us/articles/360026361072-Brave-Ads-FAQ | Yes, captured |
| New Tab Page Sponsored Images | https://support.brave.app/hc/en-us/articles/35182999599501-What-are-New-Tab-Page-Sponsored-Images | Yes, captured |
| Security and privacy model for ad confirmations | https://github.com/brave/brave-browser/wiki/Security-and-privacy-model-for-ad-confirmations | Yes |
| Brave browser privacy policy | https://brave.com/privacy/browser/ | Yes |
| How does DuckDuckGo make money? | https://duckduckgo.com/duckduckgo-help-pages/company/how-duckduckgo-makes-money | Yes, captured |
| Ads by Microsoft on DuckDuckGo Private Search | https://duckduckgo.com/duckduckgo-help-pages/company/ads-by-microsoft-on-duckduckgo-private-search | Yes, captured |
| DuckDuckGo settings | https://duckduckgo.com/settings | Yes, captured |
| Kagi pricing | https://kagi.com/pricing | Yes, captured |
| Startpage privacy policy | https://www.startpage.com/en/privacy-policy/ | Yes, captured |
| Firefox Privacy Notice | https://www.mozilla.org/en-US/privacy/firefox/ | Yes, captured |
| Sponsors on the home page and New Tab page (Mozilla) | https://support.mozilla.org/en-US/kb/sponsor-privacy | No: a CAPTCHA; text as indexed by a search engine |
| Cloudflare D1 pricing (free limits for MONETIZATION.md) | https://developers.cloudflare.com/d1/platform/pricing/ | Yes |
| Wasl's Spotlight | SaqrCorp/Wasl at 47ce6ee7: the files in section 8 | Yes |
