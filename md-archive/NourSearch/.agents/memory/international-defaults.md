---
name: International by default, regional features as switches
description: Nour's defaults are international for every reader; prayer times and the other regional features are off until the reader turns them on under Settings, Regional; the Hijri date is on by default since 2026-12-11 round 3.
---

**Rule:** every default in Nour is international, for every reader, MENA readers included. English is first-class,
not a fallback. Results come in the reader's language first, and the page's language follows the browser or the
query: that is localisation, not a regional feature. Each regional feature is a switch under one "Regional"
(«إقليمي») section of the home's settings (`/home/settings#regional`), stored in the `nour_home` cookie as `r:`
(written only when it differs from the default; `r:` alone means all off) and off by default, except the Hijri date,
which the owner turned on by default in round 3 (2026-12-11) (`worker/src/home/regional.ts`):

| Switch | Code | Off (default) | On |
| --- | --- | --- | --- |
| Hijri date (on by default) | `hj` | Gregorian date only, on the home and in today's date answer | Hijri date under it |
| Prayer times | `pr` | No prayer module, not even in Customize or the sections list | The module, movable and hideable |
| Arabic caption on the picture of the day | `ca` | The caption in the page's language, else English | The Arabic caption first on any page, when Commons has one |
| Regional trending | `tr` | Rising in the news counts international outlets only (`REGIONAL_SITES` left out) | Every outlet |
| Regional shortcuts | `sc` | Wikipedia, OpenStreetMap, Wiktionary, UN News, BBC, Internet Archive | The Quran and Arab news sites |
| Regional currencies | `cu` | Rates against USD, EUR, GBP, JPY, CNY, CHF | Against USD, EUR, SAR, AED, GBP, KWD, EGP |
| Arabic-Indic digits | `dg` | Western digits | Arabic-Indic digits on the Arabic home, footer included |

A search that asks for one still answers it with every switch off: «التاريخ الهجري», "hijri date" and «اليوم كام
هجري» get the Hijri date (`HIJRI_WORDS` in `worker/src/instant.ts`).

**Why:** the owner decided on 2026-12-11: "International by default. Regional features are optional and off by
default", and "the home's shortcuts and trending searches default to an international set". Nour competes with
international engines in English and other languages (`SAQR_AGENT_INSTRUCTIONS.md` §1.6); a reader in London, Lagos
or Cairo gets the same home until they choose otherwise. Nour's regional strengths (Arabic folding and dialects,
Franco-Arabic queries, Egyptian and Gulf news, Hijri dates, prayer times, Arabic answer boxes) stay, as choices and as
answers to queries that ask for them.

**Round 3 (the owner, 2026-12-11):** the home is the picture-of-the-day hero with the time and the weather, and
nothing below it until the reader presses Shortcuts or News (every module hidden by default). The place is the city
chosen in Settings, else the city Cloudflare places the connection in (`request.cf`), shown with Change; with no cf
city the weather is left out and the time stands alone. This replaces "never guess a city". The place is never
stored or logged, and MET gets it rounded to 2 decimals. The page's language and the connection's country still turn
no regional switch on.

**How to apply:** a new feature that belongs to one region is a new id in `REGIONAL` (with its two-letter code and
both languages' label in `worker/src/home/strings.ts`), off by default, and its own test that the default home does
not show it. A new outlet whose news is one region's goes into `REGIONAL_SITES`; a new international outlet needs
nothing. Never turn a regional feature on by the page's language or the reader's country: Arabic page or Cairo
connection, the defaults are the same. Answers to a query that names the feature are not switches.
