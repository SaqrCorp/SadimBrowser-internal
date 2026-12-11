# Sadim: how a browser decides what to show

Date: 2026-12-10. Research only; nothing here is shipped code. [behaviour.md](behaviour.md) records what browsers do
when a user acts. This file records how they choose what to put in front of the user before any action: which pages
the address bar suggests, which tiles the new tab shows, which icons those tiles get, what the browser fetches from
the network to do it, and where Nour (search) and Wasl (the assistant) fit.

Citations follow [behaviour.md](behaviour.md) section 1. Firefox paths are in the shipped ESR 153.9.0 `omni.ja`;
`StaticPrefList.yaml`, `SQLFunctions.cpp` and `nsNavHistory.cpp` are the same revision's source. Chromium paths are
`main` on 2026-12-10. **UNVERIFIED** marks what was not confirmed.

## 1. Summary

1. Firefox ESR 153 ranks pages with a new frecency: up to 10 recent visits, each worth 200, 100, 50 or 20 by how it
   happened, halving every 30 days. Chrome uses the same idea with different numbers. **Sadim keeps Firefox's.**
2. The new tab fills its 8 tiles from history first. Default sites only fill the gaps, and a site needs about "5
   visits in the last 30 days" to appear. **Sadim's job is the gaps: a short, curated list in both languages.**
   Superseded 2026-12-11: no default tiles (section 3.3).
3. A default tile with no bundled icon makes Firefox load the site in a hidden tab to take a screenshot. Wasl's tile
   has no bundled icon, so it shows a letter today. **Sadim bundles icons for its own sites.**
4. A fresh Firefox profile calls about 36 Remote Settings collections, a sponsored-tiles relay, Safe Browsing, a region
   lookup and the add-on update server in its first minute. `settings/prefs.js` already turns off the sponsored and
   tracking parts. **The rest are listed in section 5 with a keep or cut for each.**
5. Nour already speaks the format Firefox expects: an OpenSearch file and a suggest endpoint that returns
   `application/x-suggestions+json` in about a third of a second. **It can be the default engine once the owner
   confirms.**

## 2. The address bar

### 2.1 Firefox ESR 153: frecency

The SQL is `CalculateFrecencyFunction` in `toolkit/components/places/SQLFunctions.cpp`; Mozilla explains it at
https://firefox-source-docs.mozilla.org/browser/urlbar/ranking.html.

- **Sample.** The last 10 visits (`places.frecency.pages.numSampledVisits`, `StaticPrefList.yaml:17189`), merged with
  "interesting" interactions: a page viewed for 60 seconds, or for 20 seconds with 50 key presses.
- **Weight per visit** (`SQLFunctions.cpp:676-697`):

| Bucket | Weight | What counts |
| --- | --- | --- |
| Very high | 200 | A typed or bookmark visit that was also interesting |
| High | 100 | A typed or bookmark visit; or an ordinary visit that was interesting |
| Medium | 50 | An ordinary link or download visit |
| Low | 20 | Redirects, embedded frames, reloads, sponsored |

- **Decay.** Each sample is multiplied by `exp(-ln 2 / 30 * days)`, so it halves every 30 days
  (`places.frecency.pages.halfLifeDays`, `StaticPrefList.yaml:17184`).
- **Stored value.** `t_ref + ln(total) / lambda`: the day number when the score decays to 1 (`SQLFunctions.cpp:726-733`).
  That is why our seeded profile showed frecency values near 21,000: they are day counts, not points. No nightly
  decay pass is needed.
- **Inline completion** uses origin frecency: average page frecency times the number of days with typed visits in the
  last 90 days, and only origins above the median fill inline (`PlacesFrecencyRecalculator.sys.mjs:54-88`,
  `UrlbarProviderAutofill.sys.mjs:81-108`).
- **Adaptive history.** Each time a user picks a result for some typed text, that pair's count becomes
  `count * 0.9 + 1` (`UrlbarUtils.sys.mjs:1084`); up to 3 such results lead the history group.
- **Order on screen** (`UrlbarPrefs.sys.mjs:814-952`): one heuristic row, then search suggestions (flex 2) and history
  and bookmarks (flex 1), so about 6 and 3 of the 10 rows. Duplicates of open tabs and suggestions are dropped
  (`UrlbarMuxerStandard.sys.mjs:987-1060`).

### 2.2 Chrome 159: scored history

From `components/omnibox/browser/scored_history_match.cc` and `history_url_provider.cc`:

- The last 10 visits; a typed visit is worth 1.5 and others 1. Recency weight 1.0 up to 4 days, then falling to 0.7
  at 14 days, 0.5 at 31, 0.3 at 90 and 0.1 at 365 (`scored_history_match.cc:84-107`, `860-899`).
- Final relevance 550 to 1399, from topicality times frequency times specificity (`scored_history_match.cc:921-980`).
- Inline completion only for a URL typed at least twice, or a host typed once, at score 1413 against 1203 for "what
  you typed" (`history_url_provider.cc:235-282`).

### 2.3 What Sadim does

Both browsers rank by the same things: how often, how recently, and whether the user typed it. Neither number set is
proven better. **Keep Firefox's frecency and every weight unchanged.** Changing them means patches that Mozilla's
own tests do not cover. Two prefs change, both for privacy, not ranking:

| Pref | Firefox | Sadim decision and why |
| --- | --- | --- |
| `browser.urlbar.suggest.trending` | true (`firefox.js:148`): "Trending on Google" when the bar is empty [S] | **false.** Server-chosen searches are not the user's; Chrome shows them too, but nothing requires it |
| `browser.search.suggest.enabled` | true (`greprefs.js:1335`): each key press after the second goes to the engine | **Keep true**, pointed at Nour, which Saqr Tech runs (section 4) |

Firefox already sends nothing while typing when the text is one character, looks like an address, is over 100
characters, or the window is private (`UrlbarUtils.sys.mjs:3417-3458`, `firefox.js:178`). Our capture of typing
"weather in riy" in a fresh profile showed one request to `www.google.com/complete/search`.

## 3. The new tab

### 3.1 Firefox's tile logic

`getLinksWithDefaults` in `TopSitesFeed.sys.mjs:1530-1801`, in order:

1. **History.** Pages with frecency at or above `pageFrecencyThreshold(30, 5)`, "as relevant as 5 visits 30 days
   ago", one per host, with `www.` merged (`NewTabUtils.sys.mjs:995-1144`). One visit is not enough.
2. **Default sites.** From Remote Settings `top-sites` when `browser.topsites.useRemoteSetting` is true, else from
   `browser.newtabpage.activity-stream.default.sites` (`TopSitesFeed.sys.mjs:1055-1075`).
3. **Sponsored** tiles, when on.
4. **Pins** at fixed places; the user's own shortcuts are pins.
5. **Dedupe by host**, cut to 8 (one row, `topsites/constants.mjs:5-6`).

Chrome desktop has no default list at all: a new profile shows Web Store and "Add shortcut" until history builds up
(`chrome_most_visited_sites_factory.cc:38-48`) [S]. Firefox fills the row from day one.

### 3.2 Icons, and why Wasl shows a letter

`_fetchIcon` (`TopSitesFeed.sys.mjs:2051-2068`), in order:

1. A favicon of at least 96 px already in Places (a site's `apple-touch-icon` counts as rich, `LinkHandlerChild.sys.mjs:105-130`).
2. A bundled "tippy top" icon. The list ships with Firefox: 41 entries at
   `chrome/browser/content/activity-stream/data/content/tippytop/top_sites.json`, including `wikipedia.org` and
   `youtube.com`, not Wasl or Nour.
3. A lookup in the Remote Settings collection `tippytop`, and a **page screenshot**: Firefox loads the site in a
   hidden browser, waits 2.5 seconds and captures it (`BackgroundPageThumbs.sys.mjs:358-396`).

Sadim M1's new tab ([capture](../GALLERY.md) (`docs/research/img/sadim-m1-newtab-en-2026-12-10.png`)) shows Wikipedia and YouTube with their bundled
icons, and Wasl as a green "W" labelled `wasl.sqr`. The label is the host minus its public suffix:
`sqr.workers.dev` is the registrable domain because `workers.dev` is on the public suffix list. Chrome draws the same
kind of letter when it has no favicon [S: [Chrome after use](../GALLERY.md) (`docs/research/img/chrome-newtab-seeded-en-light-2026-12-10.png`)].

**Sadim decision.** Add Wasl and Nour to the bundled tippy top list with Saqr Tech's own icons, so the tile is never
a letter and Firefox never loads a hidden page to screenshot it. The label needs a name, not a host: give each service
a domain whose short form reads as its name (for example `wasl.<saqr domain>`) `[CONFIRM]`, or pin the tile with a
`label` (`browser.newtabpage.pinned`, `NewTabUtils.sys.mjs:138-273`), which also fixes its place. The source path of
the tippy top file inside Mozilla's tree is UNVERIFIED; find it when writing the patch.

### 3.3 The empty state: a curated list

**Superseded 2026-12-11.** The owner replaced the default tiles with a photo hero: no default or pinned tiles, and
Shortcuts and News off behind two switches (`.agents/memory/new-tab-hero.md`). The proposed list below was never
shipped as a default after that date; the research is kept.

What a fresh profile shows today:

| Browser | Fresh profile tiles |
| --- | --- |
| Firefox ESR 153, region unknown | Amazon, Expedia and a shopping tile (sponsored), Wikipedia, YouTube, Reddit, Add-ons, "Add Shortcut" |
| Chrome 159 | Web Store, "Add shortcut" [S: [capture](../GALLERY.md) (`docs/research/img/chrome-newtab-empty-en-light-2026-12-10.png`)] |
| Vivaldi 8.3 | Its own sites plus partner tiles (Booking, Walmart) [S: [capture](../GALLERY.md) (`docs/research/img/vivaldi-newtab-en-light-2026-12-10.png`)] |
| Sadim M1 | Wikipedia, YouTube, Wasl, "Add Shortcut" |

Rules for Sadim's list, from what the leaders do:

- **No sponsored or partner tiles.** Firefox ships three and Vivaldi two; Sadim already turns them off.
- **Fewer than 8.** Leave at least two empty slots so history can show through, and so "Add Shortcut" is visible.
  Chrome shows only one real tile; Firefox fills the row.
- **Sites that serve both languages from one address,** because the pref is one string for every locale. Firefox's
  own per-country lists key on region, not language (`DefaultSites.sys.mjs:5-43`).
- **Real, widely used sites, no Saqr Tech service the user did not ask for,** except Wasl, which is part of Sadim.

Proposed list (superseded 2026-12-11, above), in this order:

| # | Site | Why | Both languages from one address |
| --- | --- | --- | --- |
| 1 | `https://www.wikipedia.org/` | The language portal; Firefox and the old Sadim list already lead with it | Yes: it offers Arabic and English |
| 2 | `https://www.youtube.com/` | Video in both languages; already in the bundled icon list | Yes: follows the account or system language |
| 3 | Wasl | Sadim's assistant; the one Saqr Tech tile | Yes: Wasl is bilingual |
| 4 | `https://www.aljazeera.net/` or `https://www.bbc.com/arabic` | One news source with strong Arabic and English editions (superseded: no default tiles) | No: Arabic address; English users can remove it |
| 5 to 7 | (empty) | Filled by history | |
| 8 | "Add Shortcut" | Firefox's placeholder | |

Nour is not a tile: it is the search box above the tiles (section 4). A second list per language needs a patch to
`DefaultSites.sys.mjs` that keys on the interface language; propose it only if the owner wants different news
sources per language `[CONFIRM]`.

## 4. Nour as the search engine

Tested live on 2026-12-10:

| Check | Result |
| --- | --- |
| OpenSearch file | `https://search.nourengine.workers.dev/opensearch.xml?hl=ar` and `?hl=en`; ShortName «نور» and "Nour" |
| Search address | `/search?q={searchTerms}&hl=ar` |
| Suggest address | `https://search.nourengine.workers.dev/api/v1/suggest?q=`, `application/x-suggestions+json`, `["q",[...]]`, up to 8 |
| Short input | `q=a` returns `[]`; an empty query returns `[]`. Firefox does not ask under 2 characters anyway |
| Cache | `cache-control: public, max-age=3600` |
| Speed | 10 requests: 0.21 to 0.49 seconds, median about 0.33. Firefox gives up after 500 ms (`SearchSuggestionController.sys.mjs:36-37`) |
| Icons | `favicon-32.png`, `apple-touch-icon.png` and `favicon.svg` all return 200 |
| Headers | A strict content security policy; `referrer-policy: no-referrer` |
| Suggestion content | Wikipedia-style titles; `hl` changes nothing |

What Sadim must do:

- **Make Nour the default engine** `[CONFIRM]`. Firefox ESR 153 takes its engine list from the Remote Settings
  collection `search-config-v2` (seen in the fresh-profile traffic, section 5). How a fork replaces that list and keeps
  Mozilla's updates out is UNVERIFIED here; the three routes are a patched bundled config with that collection's sync
  off, the `SearchEngines` enterprise policy (which makes Settings say the browser is managed, `docs/research/README.md`),
  or adding Nour from its OpenSearch file at first run. Decide in M2.
- **Keep one fallback engine** in the list for when Nour is down (`README.md`, Product UI) `[CONFIRM]` which.
- **Watch the 500 ms limit.** The slowest of ten Nour answers took 0.49 seconds. Firefox drops suggestions that arrive
  later, so a slow day means no suggestions rather than a wait. Measure from Saudi Arabia and Egypt before shipping;
  our numbers are from the sandbox's data centre.
- **Arabic suggestions** were not tested: UNVERIFIED. `hl` has no effect, so Arabic quality depends on Nour's index.

## 5. Network calls before the user does anything

Observed on a fresh Firefox ESR 153 profile, 25 seconds on the new tab, with WebDriver's quieting prefs off. Sadim
today is read from `settings/prefs.js`; **it was not measured on a Sadim build**, which is a check in
[usable-browser-checklist.md](usable-browser-checklist.md).

| Call | What for | Sadim today | Sadim decision and why |
| --- | --- | --- | --- |
| `firefox.settings.services.mozilla.com`, about 36 collections | Certificate revocation, tracking lists, search config, wallpapers, translation models, experiments and more | Partly: experiments and the `top-sites` list are off | **Keep** the security collections (certificate revocation, intermediates, tracking lists). **Cut** `newtab-wallpapers-v2` and sponsor boosts. Search config per section 4 `[CONFIRM]` |
| `mozilla-ohttp.fastly-edge.com`, `ads-img.mozilla.org` | Sponsored tiles | Off (`showSponsoredTopSites` false, `contile` off) | **Keep off** |
| `safebrowsing.googleapis.com` | Safe Browsing lists | Off until the owner decides (AGENTS.md section 7) | Owner decision |
| `location.services.mozilla.com` | Region lookup, which picks default sites, search shortcuts and weather | Off: `browser.region.network.url` empty and `browser.region.update.enabled` false (`settings/prefs.js`); the region comes from the system's locale (`patches/0131`) | **Cut**, done: there are no default sites, and the new tab's weather asks Nour's `/api/v1/here`, which reads the city on Nour's side (`.agents/memory/new-tab-hero.md`, `docs/NETWORK.md`) |
| `aus5.mozilla.org` | System add-on updates | Not changed | **Cut** `[CONFIRM]`: Sadim's updater is its own (`docs/ARCHITECTURE.md` section 12) |
| `services.addons.mozilla.org` | Theme metadata | Not changed | **Keep:** the add-ons store uses it (`docs/ARCHITECTURE.md` section 10) |
| `www.google.com/complete/search` | Suggestions while typing | Not changed: Google is default | **Move to Nour** (section 4) |
| Speculative connection to the engine on the first result | Faster search | Not changed | **Keep:** it goes to Nour once Nour is default |
| A hidden page load for a tile screenshot | Tiles with no icon | Happens for Wasl's tile (section 3.2) | **Cut** by bundling icons |

## 6. The Wasl panel

| | Firefox ESR 153 | Chrome 159 | Edge 158 | Brave | Sadim today | Sadim decision |
| --- | --- | --- | --- | --- | --- | --- |
| What opens | A provider picker, then that provider's site [S: [capture](../GALLERY.md) (`docs/research/img/firefox-esr-chatbot-sidebar-en-light-2026-12-10.png`)] | Gemini in a side panel (not opened here) | Copilot in the sidebar | Leo | Wasl's web app in the same sidebar (`patches/0003-wasl-provider.patch`) | **Keep** |
| What it reads | Selected text through shortcuts and the menu | Not checked | Page, open tabs and history unless the user turns it off (Copilot in Edge page, [behaviour.md](behaviour.md) section 13) | The page, attached when Leo opens [S: [capture](../GALLERY.md) (`docs/research/img/brave-sidepanel-en-light-2026-12-10.png`)] | Nothing: shortcuts and menu items are off | **Keep.** Only what the user attaches (AGENTS.md section 5) |
| Chats kept | The provider's choice | The account's | The account's | Brave's | Temporary by default | **Keep** |

The panel's empty state is Wasl's own and follows Wasl's `docs/VOICE.md`. Sadim adds nothing to it except the attach
button the built-in add-on brings in M4 (`docs/ARCHITECTURE.md` section 5).
