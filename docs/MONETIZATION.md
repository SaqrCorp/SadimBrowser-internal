# Monetization: the sponsored shortcut

Status: built and off (2026-12-10). Sadim ships with no list address and no pinned key, so it downloads nothing and
shows nothing. This document says what is built, what it sends, and what the owner decides before it is turned on.
The research behind it is `docs/research/sponsored.md`.

## The owner's rules

- Contextual only: the reader's country and language, never a profile.
- No pixels, no third-party scripts, no ad cookies. Nothing about the reader goes to an advertiser.
- Counting is aggregate per day, or off. It is off (see Counting).
- Labelled «إعلان» in Arabic and "Sponsored" in English.
- "Why this ad", hide that sponsor, at most one ad on a page, no animation, never on sensitive topics.
- Images come from the list's own host or the build. Campaigns live in one small static file the owner edits.

## What the reader sees

At most one sponsored shortcut on the new tab, after the reader's own shortcuts and never past the sixth place
`[CONFIRM]`. It looks like the other shortcuts, with «إعلان» or "Sponsored" as plain text on its own line under its name, in the muted colour Firefox uses
for secondary text (Saqr slate), with no border or background (`theme/toolkit/themes/shared/sadim/sponsored.css`). Its menu has:

| English | Arabic | What it does |
| --- | --- | --- |
| Why am I seeing this ad? | لماذا أرى هذا الإعلان؟ | A dialog: matched on country and language on this device; the same list for everyone; nothing sent to the advertiser; how to turn it off. A test ad says it is a test |
| Hide this sponsor | أخفِ إعلانات هذا المعلن | Firefox's own dismiss for sponsored shortcuts: the sponsor's name goes in `browser.topsites.blockedSponsors` and never shows again |
| Show fewer ads like this | اعرض إعلانات أقل من هذا النوع | No ads of that category for 30 days (`browser.sadim.sponsored.fewer`) |
| Turn off sponsored shortcuts | أوقف الاختصارات الإعلانية | Sets `browser.newtabpage.activity-stream.showSponsoredTopSites` to false |

Settings, Home has one switch, "Sponsored shortcuts" («الاختصارات الإعلانية»), in place of Firefox's "Support
Firefox" group and its link to Mozilla's page (`patches/0112`). The switch appears only when a list address or a test
file is set, so a build with ads off shows no switch for a feature that does nothing.

It never shows:

- in private windows (they open `about:privatebrowsing`, not the new tab) or in always-private mode (the module checks
  `PrivateBrowsingUtils.permanentPrivateBrowsing`);
- when shortcuts are hidden, or the switch is off;
- for a campaign in a sensitive category (Wasl's `health`, `wellbeing`, `news`, `budget`, `parenting`, plus Sadim's
  `religion`, `gambling`, `alcohol`, `dating`, `adult`, `weapons`, `politics`, `loans` `[CONFIRM]`): the list cannot
  carry them;
- for a sponsor whose site is already one of the reader's shortcuts, or that the reader hid;
- in a child's profile (`browser.sadim.kids.enabled`, reserved, false);
- for a campaign marked `"regional": true` (a Ramadan or MENA-only campaign, for example), unless the reader turned
  on regional sponsored shortcuts (`sadim.regional.sponsored.enabled`, false for everyone, everywhere; its switch is
  in Settings, Regional, from the international PR `iiGreenFOXYT/international`) `[CONFIRM]`. Sadim's defaults are
  international, including for readers in MENA (owner, 2026-12-11). Since 2026-12-18 that switch, still off by
  default, shows only while the region is in MENA, and a regional campaign shows only then
  (`.agents/memory/regional-by-os-region.md`); SaqrCorp/SadimBrowser #133 builds it, not yet here, and redraws the
  shortcut as soon as the switch or the region changes. Country and language matching for other
  campaigns is unchanged, and turning regional on does not skip it. "Why am I seeing this ad?" says when an ad is
  regional;
- when the list has expired or no pinned key verifies it.

## How it works

```mermaid
flowchart LR
  owner[Owner edits campaigns.payload.json] --> sign[scripts/sponsored-sign.mjs sign]
  sign --> host[Static file on the list host]
  host -->|one GET a day, no cookies| module[SadimSponsored.sys.mjs]
  module -->|Ed25519 check with PINNED_KEYS| rules[SadimSponsoredRules.mjs]
  rules -->|country, language, dates, sensitive topics, hidden sponsors| pick[At most one campaign]
  pick --> feed[TopSitesFeed, patches/0110]
  feed --> tab[New tab tile, patches/0111]
```

- `sponsored/SadimSponsoredRules.mjs` holds the rules with no browser API in them, so Node tests the same file
  (`sponsored/tests/`). `sponsored/SadimSponsored.sys.mjs` holds the preferences, the download, the profile cache and
  the menu actions. `scripts/apply.sh` copies both into Firefox's `browser/extensions/newtab/lib/`.
- `patches/0110` asks the module for a tile where Firefox builds its sponsored list, so Firefox's own code places,
  dedupes and draws it; Mozilla's sponsored list is replaced, not added to. It also stops Firefox's
  frecency-boosted sponsors (a Mozilla Remote Settings collection whose sponsors' icons download) unless share of
  voice is on, which Sadim never sets.
- `patches/0111` gives Sadim's tile its own menu in the new tab's bundle and lets screen readers hear the label.
- The pick is weighted by each campaign's `weight` and stable for the day: it hashes the day with a random value kept
  in the profile (`browser.sadim.sponsored.seed`), which never leaves the device.

### What is sent

One request, at most once a day (six hours after a failure): `GET <listURL>` from the browser process with
`credentials: "omit"` (no cookies), `cache: "no-store"` (no ETag or Last-Modified a host could use to tell readers
apart), no referrer, and no redirects. Like any download it carries the reader's IP address, Sadim's user agent and
the Accept-Language header to the list host, which is Saqr Tech's, not an advertiser's. The response is the same for
every reader.

Nothing else. The image is inside the signed list as a `data:` URI, so nothing is fetched to draw it, and Firefox
makes no screenshot or icon request for a tile with a 96 px icon. The tile has no impression or click address, so
Firefox's reporting code sends nothing (`TelemetryFeed.sys.mjs` calls back only when `reporting_url` is set). Firefox
still records the shown and clicked tile in its local Glean metrics, like any shortcut; Sadim's builds upload no
telemetry (`settings/prefs.js`). Opening the ad opens the advertiser's address as written in the list: the owner should
not accept addresses with per-reader parameters, and the advertiser's site sees the visit like any other.

### The list

One file for every reader, on the list host:

```json
{"v": 1, "payload": "<base64 of the payload's UTF-8 JSON>", "signature": "<base64 Ed25519 signature of those bytes>"}
```

The payload:

```json
{
  "v": 1,
  "issued": "2027-01-01",
  "expires": "2027-01-31",
  "campaigns": [
    {
      "id": "travel-sa-2027-01",
      "sponsor": "Sponsor name",
      "title": "Shortcut title",
      "url": "https://sponsor.example/",
      "image": "data:image/png;base64,...",
      "start": "2027-01-01",
      "end": "2027-01-31",
      "countries": ["SA", "AE"],
      "languages": ["ar"],
      "category": "travel",
      "placements": ["newtab"],
      "weight": 10,
      "regional": false
    }
  ]
}
```

Checks (`checkCampaign` and `parseList`): `https` addresses with no user name or password; `id` in lower case
letters, digits and hyphens; sponsor and title up to 40 characters; a PNG, WebP or SVG `data:` image up to 32 KB of
text; start and end as UTC days; ISO country codes and language codes; a category from `CATEGORIES` and not from
`SENSITIVE_TOPICS`; weight from 1 to 100; `regional` absent, `true` or `false`. An empty `countries` or `languages` means every country or language. A
bad campaign is dropped alone; a list that is malformed, not yet issued, expired, larger than 256 KB, or older than
the one already held is refused whole, so an old list cannot be replayed. The verified list is cached in the profile
(`sadim-sponsored.json`) and checked again when read.

### The keys

`PINNED_KEYS` in `sponsored/SadimSponsoredRules.mjs` holds the Ed25519 public keys Sadim accepts. It is empty. A
compromised list host cannot add an ad: it has no private key.

The TEST key's private half is SHA-256 of a sentence written in the same file, so anyone can sign test lists. Sadim
accepts it only from the file named in `browser.sadim.sponsored.testFile`, never from the list address, and only for
campaigns marked `"test": true` with "TEST" in the title. Production refuses any campaign marked test.
`sponsored/test/campaigns.json` is such a list: two TEST campaigns, English and Arabic, pointing at `example.com`
and `example.org` (domains reserved for examples), with a bundled image. It expires on 2027-12-31; re-sign it with
`node scripts/sponsored-sign.mjs sign --test sponsored/test/campaigns.payload.json sponsored/test/campaigns.json`.

## Counting

Off. Nothing counts views or clicks, so no advertiser gets numbers from Sadim. Advertisers usually pay per view or
click, so a sale today is a flat fee for a time and a place `[CONFIRM]`.

A design for when the owner wants numbers, not built:

- The browser keeps counts on the device per campaign, UTC day and placement: shown, clicked. No other field.
- Once a day, after a random delay, it sends yesterday's counts to Saqr Tech's endpoint with no cookies and no
  identifier, then deletes them. Wasl's spotlight counters (`SaqrCorp/Wasl` `.agents/memory/spotlight.md`) count the
  same way, per campaign, day and placement, and limit each IP to 120 events in 10 minutes.
- The server adds to totals and keeps nothing else: no IP, no log lines with IPs. Totals under a threshold (for
  example 50 readers) are not reported to an advertiser.
- A stronger option is an Oblivious HTTP relay run by someone else, as Mozilla and Brave do, so Saqr Tech never sees
  the IP at all. It costs money and a partner.

## Turning it on

1. `node scripts/sponsored-sign.mjs keygen <file>` on a computer the owner controls. Keep the private key off this
   repository and off the list host. Add the printed public key to `PINNED_KEYS`.
2. Write the payload, sign it with `sign <file> payload.json campaigns.json`, and check it with
   `verify campaigns.json`. Keep `expires` within about a month, so a lost key or a mistake ages out.
3. Publish `campaigns.json` as a static file, for example `https://sadim.sqr.workers.dev/sponsored/v1/campaigns.json`
   on Cloudflare's free static assets `[CONFIRM]`.
4. Set `browser.sadim.sponsored.listURL` in `settings/prefs.js` to that address and build.

## Owner decisions

Each is `[CONFIRM]`; the recommendation comes first.

- Turn ads on at all, and when: after Sadim's first public release, once a sponsor is signed.
- Default for readers: on, with the switch in Settings and in the ad's menu (as Firefox, Brave and DuckDuckGo do).
  Off by default would be gentler and would earn almost nothing.
- Counting: keep it off for the first sponsors and sell a flat fee; add the aggregate design above only if a sponsor
  needs numbers.
- Position: after the reader's own shortcuts, never past the sixth. Firefox puts its ads first.
- Sadim's extra sensitive topics: religion, gambling, alcohol, dating, adult, weapons, politics, loans.
- Who may advertise: no affiliate redirects, no per-reader parameters, the advertiser's own `https` site only.
- Host: a static file on Cloudflare (free) beside Wasl, and the signing key on the owner's computer.
- Kids: `browser.sadim.kids.enabled` stays reserved until Sadim has a child's profile.
