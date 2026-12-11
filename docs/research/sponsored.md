# Research: ads in browsers and search engines

How six products put ads in a browser or a search page, what each sends, how a reader turns it off, and what Sadim
takes from them (`docs/MONETIZATION.md`). Sources were read on 2026-12-10. "Hands-on" means a browser was run in a
sandbox that day; the screenshots are in `img/`. A claim no source supports says UNVERIFIED.

How pages were read: most were fetched directly. support.mozilla.org answered every scripted and browser request with a
JavaScript challenge, so its quotes come from Internet Archive copies of the same addresses (dates given). Brave's and
Startpage's help pages returned 403 to scripts and were read in a real browser, or from an archive copy where marked.

## Summary

| | Firefox sponsored shortcuts | Brave new tab images | Brave Search ads | DuckDuckGo | Startpage | Kagi |
| --- | --- | --- | --- | --- | --- | --- |
| Where | First 2 or 3 shortcuts on the new tab | Full-page new tab background | Search results | Search results | Search results | None |
| Chosen by | Region (from a proxy), one context category; history matching on the device | Country from the catalog request | Query and country from IP | Query and GeoIP location | Query only | |
| On by default | Yes, in some regions | Yes, for everyone | Yes (not for Rewards users with a wallet) | Yes | Yes | No ads |
| Reporting | Shown and clicked over OHTTP; aggregate counts to sponsors | Anonymous report over OHTTP (ad, browser version, OS) | Anonymous views and clicks; IP stripped at the CDN | Microsoft sees IP and user agent on a click | "Non-identifying system information" for click fraud | |
| Label | "Sponsored" under the tile (hands-on) | UNVERIFIED | "Clearly marked", text UNVERIFIED | "Sponsored links" (help page) | "Sponsored links" | |
| Off | Tile menu "Dismiss"; Settings, Home, "Sponsored shortcuts" | New tab, Customize, "Show Sponsored Ads" (hands-on) | Search Premium (paid) or aggressive Shields | Settings, "Advertisements" | Not found | |

What every product above shares, and Sadim keeps: the ad is labelled; the choice uses context (the query, the place,
the language), not a profile; a reader can turn it off. Where they differ is reporting: all the ad-showing products
count views or clicks, some through privacy relays. Sadim counts nothing for now (`docs/MONETIZATION.md`, Counting).

## 1. Firefox sponsored shortcuts

Sources: https://support.mozilla.org/en-US/kb/sponsor-privacy (archive 2026-12-09),
https://support.mozilla.org/en-US/kb/respectful-ads-mozilla (archive 2026-04-03),
https://support.mozilla.org/en-US/kb/ohttp-explained (archive 2026-08-10), https://github.com/mozilla-services/mars-telemetry,
https://github.com/mozilla/application-services/tree/main/components/ads-client,
https://github.com/mozilla-mobile/firefox-ios/wiki/Sponsored-tiles, https://mozilla-services.github.io/contile/api.html,
and Firefox ESR 153.9.0's source (`browser/extensions/newtab/lib/`).

- "To support Firefox development, the first 2-3 shortcuts are sponsored in the default configuration for some
  regions. These are clearly labeled and can be individually dismissed or disabled entirely" (sponsor-privacy).
- Ads come from Mozilla's own proxy, MARS (`https://ads.mozilla.org/`, Contile at
  `https://contile.services.mozilla.com/v1/tiles` before it; `browser/app/profile/firefox.js` lines 1829 and 1830).
  "We replace the real IP with a synthetic/proxied IP from a Mozilla-controlled pool, mapped only to the general
  region" and "no third-party cookies and no device IDs" (respectful-ads). The request carries one context category,
  a coarse region and a normalised user agent. In the ESR 153 source the MARS request body also carries a `context_id`
  (`TopSitesFeed.sys.mjs`, `_fetchSites`), read from `browser/modules/ContextId.sys.mjs`.
- "Sponsors also have the option to provide Firefox with a set of matching rules [...] All processing of browsing
  history happens on-device" (sponsor-privacy). In the source this is `FrecencyBoostProvider`, fed by the Remote
  Settings collection `newtab-frecency-boosted-sponsors`.
- "Firefox sends which shortcuts were selected, shown, and clicked to Mozilla using [...] Oblivious HTTP" and Mozilla
  reports "how many times their site was shown and clicked" to sponsors (sponsor-privacy).
- Hands-on, Firefox 162.0 on Linux from a US address: three of the first shortcuts were sponsored (Amazon, Walmart and
  a Mozilla product), each with "Sponsored" under its name (`img/firefox162-sponsored-shortcuts-en-2026-12-10.png`).
  The tile's menu has Open in a New Window, Open in a New Private Window, Dismiss and "Our sponsors & your privacy"
  (`img/firefox162-sponsored-menu-en-2026-12-10.png`). With the Amazon tile focused, the status bar shows an affiliate address,
  `www.amazon.com/?tag=admarketus-20&ref=pd_sl_...&mfadid=adm` (`img/firefox162-sponsored-affiliate-url-en-2026-12-10.png`):
  the advertiser learns the visit came from the sponsored tile. Settings, Home has a "Support Firefox" switch with a
  "Sponsored shortcuts" box and a "Find out how" link to Mozilla's page
  (`img/firefox162-settings-sponsored-en-2026-12-10.png`). The new tab's Customize panel has no sponsored switch.
- In Sadim today (ESR 153.9.0): Contile and MARS are off (`browser.topsites.contile.enabled` false, `unifiedAds.*`
  false by default in `ActivityStream.sys.mjs`), and Mozilla's default sites come from `default.sites`, not Remote
  Settings. One Mozilla call remained: `TopSitesFeed.init` registered the `newtab-frecency-boosted-sponsors` Remote
  Settings collection whatever the settings, and every system tick asked it for records, so its sponsors' icons could
  download. `patches/0110` now registers and updates it only when share of voice is on, which Sadim never sets.

## 2. Pocket and sponsored stories

Sources: https://support.mozilla.org/en-US/kb/recommendations-firefox-new-tab (archive 2026-04-18),
https://support.mozilla.org/en-US/kb/future-of-pocket (archive 2026-12-09),
https://blog.mozilla.org/en/mozilla/building-whats-next/.

- "Pocket services have shut down on July 8, 2025. Pocket integration with desktop Firefox was removed in Firefox
  version 140" (recommendations). The new tab's "Recommended stories" took its place.
- Sponsored stories carry a "sponsored by" label; "Except for an aggregated total count of impressions and clicks that
  a particular item receives, sponsors do not receive any additional data from Mozilla" (recommendations).
- Sadim turns stories and sponsored stories off (`settings/prefs.js`, New tab).

## 3. Brave new tab sponsored images

Sources: https://support.brave.app/hc/en-us/articles/35182999599501-What-are-New-Tab-Page-Sponsored-Images (browser;
archive 2026-11-17 for the full text), https://support.brave.app/hc/en-us/articles/47175807694989-What-are-New-Tab-Page-Sponsored-Sites
(archive 2026-11-03), https://brave.com/blog/introducing-sponsored-images-in-brave/, https://brave.com/privacy/browser/.

- "Sponsored images are full-page visual ads that appear as the background image on newly opened tabs in Brave."
- Reporting goes over OHTTP "through an independent relay operated by Fastly"; a report reveals "Which ad was
  involved / Your browser version / Your operating system". Data "is stored locally [...] for two days", and
  "Sponsored images do not appear in private/Tor windows".
- "Sponsored images will be shown by default to everyone using Brave globally" (blog, 2020). Off: "disable sponsored
  images from the Customize menu on the new tab page".
- Sponsored Sites: "Brave distributes a per-country catalog of sponsored sites to your browser [...] All matching
  happens locally; nothing leaves your browser", with a "tag" query parameter that "has the same value for all users".
- Hands-on, Brave 1.101.63 on Linux: eight new tabs in a fresh profile showed only Brave's own photographs, no
  sponsored image. The Customize panel's Background Image page has "Show Sponsored Ads" on by default, with "With Brave
  Rewards, you can earn for seeing New Tab Page ads" (`img/brave1101-newtab-sponsored-setting-en-2026-12-10.png`). The
  label on a sponsored image is UNVERIFIED: none appeared.

## 4. Brave Ads and Brave Search ads

Sources: https://search.brave.com/help/ads, https://search.brave.com/help/privacy-policy,
https://search.brave.com/help/conversion-reporting, https://search.brave.com/help/premium,
https://ads-help.brave.com/campaign-performance/targeting/, https://support.brave.app/hc/en-us/articles/360026361072-Brave-Ads-FAQ
(archive 2026-12-03), https://github.com/brave/brave-browser/wiki/Security-and-privacy-model-for-ad-confirmations,
https://brave.com/blog/intro-to-brave-ads/.

- Search ads are bought on keywords; country (and US state) comes from the IP, which is "not retained". "When you see
  or click on a search ad, Brave does not report any personal data or user identifiers to the advertiser."
- Conversions are found in the browser: after a click it watches for the advertiser's conversion page and reports
  "that an anonymous Brave user made a purchase", kept "for 1 day, 7 days, or 30 days", never in private windows.
- Ads go away with Search Premium, paid and "exclusively available on the Brave Browser", or with Shields set to
  aggressive.
- Opt-in Brave Ads: "the browser doesn't request ads in real-time but periodically downloads a catalog [...] for each
  country"; matching runs on the device; confirmations use blinded Privacy Pass tokens so Brave "cannot learn that a
  user in Segment X and a user in Segment Y are the same user".

## 5. DuckDuckGo

Sources: https://duckduckgo.com/duckduckgo-help-pages/company/ads-by-microsoft-on-duckduckgo-private-search,
https://duckduckgo.com/duckduckgo-help-pages/company/how-duckduckgo-makes-money, https://duckduckgo.com/privacy,
https://duckduckgo.com/duckduckgo-help-pages/privacy/anonymous-localized-results, https://duckduckgo.com/settings (browser).

- "Search ads on DuckDuckGo are based on the search results page you're viewing instead of being based on who other
  companies and their tracking algorithms assume you are."
- "We do not store any personal identifiers (e.g., IP address) with your search terms, and we also proxy all requests
  to partners through us." On a click, "Microsoft Advertising will use your full IP address and user-agent string",
  and "does not associate your ad-click behavior with a user profile".
- Settings has an "Advertisements" switch, on by default.

## 6. Startpage and Kagi

Sources: https://www.startpage.com/en/privacy-policy/, https://support.startpage.com/hc/en-us/articles/5381505381012
(browser), https://kagi.com/, https://help.kagi.com/kagi/why-kagi/noads.html,
https://help.kagi.com/kagi/why-kagi/why-pay-for-search.html.

- Startpage: "a small number of clearly labeled 'sponsored links'" from Google AdSense, "anonymously generated solely
  based on the search term you entered"; "Startpage serves strictly non-personalized ads." No setting that removes them
  was found (UNVERIFIED).
- Kagi: "No ads or sponsored content", paid by subscriptions ("$5/mo (Starter plan) or $10/mo (unlimited search
  plan)", help page; the pricing page's own figures are UNVERIFIED).

## What Sadim takes

- From Firefox: the place (a labelled shortcut on the new tab), the tile menu, and Firefox's own code for both, so the
  patch set stays small. Not taken: the remote ad request, the context id, OHTTP reporting, affiliate redirects and the
  link to Mozilla's page.
- From Brave's Sponsored Sites and Brave Ads: one catalogue for a country or for everyone, matched on the device. Sadim
  goes further: one list for every reader, so the download itself says nothing about the reader beyond any download.
- From DuckDuckGo and Startpage: context only (for a new tab, the country and the language), and a switch in Settings.
- From Wasl's spotlight (SaqrCorp/Wasl `packages/core/src/spotlight.ts` and `.agents/memory/spotlight.md` at
  45d93e3): the sensitive topics, the label «إعلان», "Why am I seeing this?", "Hide" and "Fewer like this".
- Not taken from anyone yet: counting. Every product above counts views or clicks for its advertisers; Sadim leaves it
  off until the owner decides (`docs/MONETIZATION.md`, Counting).
