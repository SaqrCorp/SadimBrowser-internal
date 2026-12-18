# SShield

Design for how Sadim blocks ads and trackers, shows what it did, and proves its numbers. **Later on 2026-12-11 the
owner decided to build the blocker into Sadim: SShield, `docs/SHIELD.md`.** SShield takes the blocking and the
site panel's switch; this design's reports, "How we count" and share card are still planning only. Before that:
planning only, nothing here built. **Owner, 2026-12-11: this stays a design.** uBlock Origin is not bundled (#21's "do not bundle" and
`docs/RESEARCH.md` section 14.4 item 3 stand) and the address bar gets no shield; the sections below that propose
either are kept as the record of the recommendation, not as a plan. Every other decision is `[CONFIRM]` with the
owner; the recommendation comes first. Research behind it:
`docs/RESEARCH.md` section 15 (How Brave won), `docs/research/protection-benchmark.md` (the lab method and numbers),
`docs/NETWORK.md` (every connection a fresh profile makes), and #21's `docs/research/privacy-security.md` on
`iiGreenFOXYT/privacy-features` (the measured Firefox defaults and the site panel).

Rules it follows: `docs/DESIGN.md` on `iiGreenFOXYT/home-page` (Firefox's own controls, radii and shadows, one
toggle style, `moz-toggle`; no pills, badges, filled cards, decorative icons or gradients; no animation except a panel
opening from its button in 150 to 250 ms and colour changes), Saqr Icons only (`.agents/memory/saqr-icons.md`), and
`.agents/memory/mistakes-we-wont-make.md`. `.agents/memory/international-defaults.md` (defaults are international for everyone; regional features are
optional and off), which landed on `iiGreenFOXYT/browser-research` the same day. The conflict with
`docs/RESEARCH.md` section 14.4 item 3 (uBlock Origin offered unticked, "no bundled copy") is decided for 14.4: no
bundled copy (owner, 2026-12-11). Both keep add-on signing on.

## 1. What it is

One sentence for the About page and the store listing: **Sadim blocks ads and trackers on every site from the first
start, shows you what it blocked, and publishes how every number is counted.**

What users love about Brave is that blocking works with nothing to set up, YouTube included, and that the counter
feels like theirs (section 15.2 of the research: 110 posts in r/brave_browser sharing their totals). What they hate
is what came with it: crypto, sponsored images inside an ad blocker, a VPN service installed without asking, and a
"time saved" figure that is 50 ms times the count. SShield copies the first two and none of the rest.

## 2. Defaults

What a new profile gets, with nothing touched. Kept from #21 unless the last column says otherwise.

| Piece | Default | From | Change from #21 |
| --- | --- | --- | --- |
| Firefox tracking protection | Strict, set once per profile (`sadim.privacy.etpDefaultApplied`) | #21 | Kept |
| Total Cookie Protection, query stripping, fingerprinting protection (not `resistFingerprinting`), bounce tracking protection | On, from Strict | #21 | Kept |
| uBlock Origin | **Installed and on**: the AMO file pinned by sha256 in `distribution/extensions/`, signed by Mozilla, updated from AMO (research 15.6, option b) | New | **Reverses #21's "do not bundle"** (reasons below) |
| uBO lists | uBO's defaults minus Peter Lowe's list (its licence says non-commercial use only); Liste AR added for everyone, not only Arabic interfaces `[CONFIRM]` | New | |
| uBO start-up | Requests held until filters load (uBO's Firefox default, kept); the saved engine written 5 s after a change instead of 53 s (`selfieDelayInSeconds`), set once through a Mullvad-style one-time default | New | Cuts the first page's extra wait after start from 1.2 s to 0.4 s once a 45 s first session has passed (`docs/research/protection-benchmark.md` section 3) |
| Private windows | uBO allowed in private windows at first run | New | Needs a small patch or a first-run grant (mechanism UNVERIFIED) |
| HTTPS-Only | On in every window | #21 | Kept |
| Cookie banners | Reject (Firefox's mode 1) | #21 | Kept; uBO's cookie lists stay off, so one engine decides |
| Global Privacy Control | On | #21 | Kept |
| DNS over HTTPS | Quad9, mode 2 | #21 | Off by default (mode 0) since 2026-12-11 after the benchmark's slow stretches on Quad9; Quad9 offered first in Settings `[CONFIRM]` |
| Safe Browsing | Off until the owner decides | `docs/ARCHITECTURE.md` section 3 | Kept |
| Memory saver | Unload tabs not used for 30 minutes when memory is low, never a tab playing sound or holding a form `[CONFIRM]` | New | |
| Low-data mode | Off; one switch | New | |
| Weekly report | Off; one switch on the privacy report | New | |

Why uBO now, against #21's decision:

1. **Ads are the reason people pick Brave.** Strict blocks trackers; it does not block ads that are not on
   Disconnect's tracking lists, and it does not stop YouTube's ads, which YouTube serves from its own servers.
   YouTube without ads is the reason Brave users give most often (research 15.2).
2. **The measured gain is real on top of Strict:** 14% fewer requests, 22% fewer to other sites and 6% fewer bytes
   over ten sites (#21). #21's machine had an English system language, so uBO most likely never turned on Liste AR
   (it picks regional lists by interface language, research 15.6); the Arabic news sites that
   "gain least" were tested without the Arabic list. The new benchmark (`docs/research/protection-benchmark.md`)
   repeated this on 50 sites, also in English: uBO on top of Strict cut requests by another 18% and data by another
   13% (2.44 to 2.00 MB on Arabic sites), for about 93 MB more memory; a run with Liste AR on is next.
3. **The start-up cost has a cause and a fix.** uBO writes its saved engine 53 s after any list update and deletes it
   on every update, so short sessions start without it and rebuild the engine while holding the first page. Writing it
   after 5 s keeps the hold and cuts the wait to about 0.3 s once the first session lasted 45 s (measured, benchmark
   section 3).
4. **Option (b) keeps AGENTS.md's rules:** Mozilla signs it, `xpinstall.signatures.required` stays true, AMO updates
   it within a day, and the user can disable or remove it. The GPL duties are small and listed in research 15.6.

What it costs: about 6% more memory with five tabs (#21), the GPL source duty on every release, and uBO's own list
fetches from GitHub Pages, Cloudflare Pages and jsDelivr (37 s after start, then hourly), which `docs/NETWORK.md` must
list once it ships.

## 3. The shield panel

One shield in the address bar, where Firefox's trust panel opens today. It is a Saqr Icons outline (`shield-check`;
`shield-off` when protection is off for the site). **No count on the icon**: Brave's red number badge is the first
thing the owner's rules exclude, and a number that changes on every page is noise.

[SShield panel, English, light](../GALLERY.md) (`docs/design/compare/protection/sadim-protection-panel-en-light-2026-12-11.png`)

The panel is Firefox's trust panel, flattened by #21 (no card, no mascot), with Sadim's rows:

1. Heading "SShield for bbc.com" and one line: "Sadim blocks ads and trackers on this site."
2. One `moz-toggle`: "SShield is on for this site", with "Turn it off if the site does not work. Your choice is
   kept for this site only." Turning it off adds the site to both Firefox's tracking protection exceptions and uBO's
   trusted sites, so one switch controls both engines.
3. "Blocked on this page", plain rows with counts: Ads, Trackers (with its kinds indented: social media trackers,
   cross-site tracking cookies, fingerprinters), Cookie banner refused, Connections upgraded to HTTPS. Rows with 0 are
   hidden.
4. "Data not downloaded: about 1.4 MB, estimated." and a "How we count" link (section 5).
5. Report a broken site, SShield settings, Privacy report.

#21's "This site" rows (scripts, secure connection only, forget this site, site permissions, reset this site) stay
under a separator when they ship; the mockup leaves them out to show the new part.

**As built (owner, 2026-12-15).** The panel states protection once. Firefox's "Sadim is protecting you" headline is
gone, and its tracking protection switch is a quiet row inside SShield's section: SShield's name, one status line (the
blocked count, or "Nothing blocked on this page."), the counts by category and the hosts, the SShield switch, the
tracking protection row, the "if something looks broken" hint once, SShield settings, then "This site". It shows
from either button, and the new tab keeps SShield's block. SaqrCorp/SadimBrowser#84, `docs/SHIELD.md` section 7.

**SShield off for a site** keeps counting without blocking, so the user sees what they let through:

[SShield panel with protection off, Arabic, dark](../GALLERY.md) (`docs/design/compare/protection/sadim-protection-off-ar-dark-2026-12-11.png`)

"Would be blocked on this page" lists the same rows. "These requests are counted, not blocked. Upgrading connections
to HTTPS stays on." The date the user turned it off is shown, so an old exception is easy to spot.

Keyboard and screen readers: as #21 section 6 (`moz-toggle`, `subviewbutton` rows, the counts in each row's label so
a screen reader reads "Ads, 23").

## 4. Sites that must keep working

Strict plus uBO will break some logins and payments. The rule: **no silent built-in allowlist.** Every exception
Sadim ships is a line in a file in this repository, listed in the privacy report's "How we count" page, and the user
can see it.

Test plan before the first release with uBO, on a fresh profile with Sadim's defaults, recorded with the date, build
and result in `docs/research/usable-browser-checklist.md`:

| Flow | Sites `[CONFIRM]` the list with the owner |
| --- | --- |
| Sign in with a third-party account | Google, Microsoft, Apple and Facebook sign-in on a site that is not theirs; GitHub OAuth |
| Government sign-in | Nafath and Absher (Saudi Arabia), UAE Pass, Egypt's digital portal (UNVERIFIED which ones allow a test account) |
| Card payment with 3-D Secure | Stripe and Checkout.com test pages; a bank challenge page in an iframe |
| Regional payment | Tap, PayTabs, Fawry, mada and STC Pay checkouts (test or sandbox modes only) |
| Wallets | PayPal checkout in a popup; Apple Pay and Google Pay buttons render |
| Embedded content | YouTube embeds on a news site, comments (Disqus), maps, captchas (reCAPTCHA, hCaptcha, Cloudflare Turnstile) |
| Video | YouTube watch page plays with no ad and no "ad blockers violate" wall; Shahid and OSN+ start (Widevine) |
| Mail and office | Gmail, Outlook, Google Docs, Microsoft 365 |

For each failure, in order: report the rule to uBO's or EasyList's tracker (fixes reach every uBO user), use Firefox's
own exception lists (`url-classifier-skip-urls` from Remote Settings), and only then add a Sadim line. The panel's
"Report a broken site" sends nothing by itself in the first version: it opens a prefilled issue on Sadim's
repository, which the user reads before sending `[CONFIRM]`.

## 5. Honest numbers ("How we count")

Brave shows three numbers: blocked, bandwidth saved, time saved. Time is the count times 50 ms; Brave's own 2019 post
calls that "very conservative and somewhat naive". Users treat it as rough ("Don't look at time saved", 316 points).
Sadim shows fewer numbers and says how each is made, on a page anyone can open from the panel, the report and the
share card. The home page's privacy card shows the blocked count only; its 50 ms time line is gone (owner,
2026-12-11).

| Number | Kind | How it is made |
| --- | --- | --- |
| Ads and trackers blocked | Counted | Every request Firefox's classifier or uBO cancelled, once. The same address blocked again on the same page within 2 seconds counts once, so a page that retries in a loop (YouTube) does not inflate it. Cookie banners refused and HTTPS upgrades are listed separately and not added in |
| Data not downloaded | **Estimated** | Each blocked request times the median size of its type on the web: script 4.7 KiB, image 7.9, font 22.5, stylesheet 1.7, document 0.2, data 0.2, video 288 (HTTP Archive, Web Almanac 2025, desktop home pages, July 2025 crawl). The table ships with the build and is updated once a year. It counts only the blocked request, not what that script would have loaded next, so it is low. The lab figure is better: 232 KiB per blocked request with Strict plus uBO (IQR 85 to 406; the three rounds 212, 231 and 262), verified under the round rule (`docs/research/protection-benchmark.md` section 4). Proposed: blocked requests times the lab figure, labelled estimated, with the per-type table as the floor `[CONFIRM]` |
| Loading time | **Estimated** | Blocked requests times a lab-measured cost per blocked request: Sadim's benchmark loads 50 sites (25 international, 25 Arabic) with protection on and off, and divides the difference in load time by the number of requests blocked. **UNVERIFIED and not shown**: the 2026-12-11 run gave 29 ms per blocked request with an IQR of -47 to 75 ms, and 20 of 44 sites were slower with protection, so no saving can be claimed. Network quiet (how long the page keeps fetching) did pass, 300 ms per blocked request, but it is not load time; showing it is `[CONFIRM]` |
| Memory freed | Measured | When the memory saver unloads a tab, Sadim records that tab's process memory from Firefox's own memory reporter at that moment |
| Saved by low-data mode | Measured | Bytes of images not fetched at full size and of video not preloaded, from the network layer |

Never shown: battery saved (no laptop measurement; the sandbox has no battery), "x times faster", or any figure Sadim
cannot recompute from the user's own counters.

Where the numbers live: on the device, in the profile. Not in private windows (Firefox does not count there either).
Not synced, because Sadim has no Sync yet; the export is the way to carry them (Brave users asked for this in about 11
threads). The report offers: last 7 days, last 30 days, since a date; by day; by type; most blocked sites; sites where
protection is off; clear stats; export as a JSON file.

## 6. Privacy report

`about:privacy`, opened from the panel and from Settings. It replaces Firefox's about:protections, which shows a fox,
a weekly bar chart and Mozilla's Monitor and VPN offers.

[Privacy report, English, light](../GALLERY.md) (`docs/design/compare/protection/sadim-protection-privacy-en-light-2026-12-11.png`)

- "Counted on this device. Nothing is sent to Sadim or anyone else."
- The period menu, then the five numbers, each with its one-line method under it. Estimated numbers say "estimated"
  in the label, not only in a footnote.
- By day (plain bars in the accent colour, values printed on them), by type, most blocked on, protection is off on
  (each with "Turn on").
- Weekly report switch, "Make a stats card", "Clear stats", "How we count".

Arabic, dark:

[Privacy report, Arabic, dark](../GALLERY.md) (`docs/design/compare/protection/sadim-protection-privacy-ar-dark-2026-12-11.png`)

## 7. Weekly report

Off by default. When on, the new tab shows one line on Mondays, under the search box, and nothing else changes:

[New tab with the weekly line, English, light](../GALLERY.md) (`docs/design/compare/protection/sadim-protection-newtab-en-light-2026-12-11.png`)

"This week Sadim blocked 4,812 ads and trackers, and about 312 MB was not downloaded." It links to the report. No
notification, no badge, no email. It is the replacement for the home-page branch's privacy card `[CONFIRM]` which of
the two ships.

Decided 2026-12-17 (owner): a card ships instead of this line. The new tab's SShield card is on by default and shows
this week's ads and trackers blocked and the dangerous pages stopped, counted on the device; no data saved figure,
since that is UNVERIFIED (`docs/research/protection-benchmark.md`). See `docs/SHIELD.md` section 7.1.

## 8. Share card

Brave added `brave://recap` with a share card for X and Reddit on 2026-11-20 because users already post their
screenshots. Sadim's version is a still image the user copies or saves:

[Share dialog, English, light](../GALLERY.md) (`docs/design/compare/protection/sadim-protection-share-en-light-2026-12-11.png`)

- The Sadim tile and name, "Since <date>", up to four numbers the user picks (Blocked, Data, Time, Memory), each
  estimated one labelled "estimated" on the card itself.
- Footer: "Counted on my device. The method is in Sadim, Privacy report, How we count."
- No name, no sites, no hashtag, no "post to" buttons, no link with a tracking parameter. Copy image, Save image,
  Cancel.

## 9. Trust

What Sadim will not do, each one a Brave incident (research 15.3):

| Brave did | Sadim's rule | Where it is enforced |
| --- | --- | --- |
| Added an affiliate code when users typed binance.us (2020) | No affiliate links or codes anywhere, including Nour's suggestions and Wasl's answers | `docs/MONETIZATION.md` "Who may advertise"; review rule |
| Installed a VPN service on Windows without asking (2023) | Nothing is installed outside Sadim's folder and profile without a dialog | Installer review (`iiGreenFOXYT/installer`) |
| Crypto wallet, BAT, Rewards on by default | No crypto, no token, no wallet | `.agents/memory/mistakes-we-wont-make.md` |
| Sponsored images in an ad blocker, re-enabled after an update (2026) | The one sponsored shortcut (#24) is a first-party image with no tracking, never counted as blocked, and an update never turns it back on | `docs/MONETIZATION.md`; a test that the pref survives an update `[CONFIRM]` |
| Paid build to remove extras (Origin, $59.99) | Extras ship off or not at all; there is nothing to pay to remove | This file, section 2 |

What Sadim publishes:

- `docs/NETWORK.md`: every address a fresh profile contacts, and why.
- The counting code and the two shipped figures (sizes per type, lab cost per blocked request), with the benchmark
  that produced them (`docs/research/protection-benchmark.md`, harness in `tests/bench/`). The data figure is verified in the lab; the
  load-time figure is UNVERIFIED and not shown.
- uBO's exact source next to every download (research 15.6).
- Reproducible builds as a goal, in steps: pin the toolchains and build image; set `MOZ_BUILD_DATE` and
  `SOURCE_DATE_EPOCH` from the release commit; build releases without sccache; have a second builder compare the
  output; publish signed hashes beside the downloads. Mozilla's own tracking bug (885777) is still open, so Sadim
  cannot promise byte-identical builds before Firefox has them.

## 10. Performance beyond idle tabs

Brave's speed claims are its own tests (20% faster loads, against an old patched Firefox build); Edge's 32% memory
figure is a fleet average from its test channels. Sadim claims only what its own benchmark measured on the same
machine against the Firefox ESR it is built from (`SAQR_AGENT_INSTRUCTIONS.md` section 1.6).

- **Blocking is the speed feature.** The benchmark measures it per site: requests, bytes, load time, memory, CPU time.
- **Start-up with uBO.** The saved-engine fix above. Measured cost with a selfie: about 320 ms on the first page after
  start, none on later pages. Budget: at most 400 ms on the first page, measured on the bench `[CONFIRM]`.
- **Memory saver.** Firefox already unloads tabs when memory is critically low. Sadim adds a time limit and shows the
  memory freed per tab, measured, not a fleet average.
- **Low-data mode.** Smaller images where the page offers `srcset`, no video preload, no autoplay. One switch.
- **Background tabs.** Firefox's timer throttling stays; Sadim does not add its own until a measurement shows a gap.
- **Not claimed:** battery. CPU time is measured as the proxy until a real laptop run exists.

## 11. Mockups

Made from Sadim's `tokens.css` and Saqr Icons (commit `c51c2452f5b4608e3c944fbc9781f37bc9731cf0`) in HTML, rendered
with Playwright at 1440 by 900. They are pictures of the design, not of a build. Every view exists in English and
Arabic, light and dark, in `compare/protection/`:

| View | Files |
| --- | --- |
| SShield panel, protection on | `sadim-protection-panel-{en,ar}-{light,dark}-2026-12-11.png` |
| SShield panel, protection off | `sadim-protection-off-{en,ar}-{light,dark}-2026-12-11.png` |
| Privacy report | `sadim-protection-privacy-{en,ar}-{light,dark}-2026-12-11.png` |
| New tab with the weekly line | `sadim-protection-newtab-{en,ar}-{light,dark}-2026-12-11.png` |
| Share dialog | `sadim-protection-share-{en,ar}-{light,dark}-2026-12-11.png` |

Next to them, the products they answer, captured on 2026-12-11 from fresh profiles:

| Capture | What it shows |
| --- | --- |
| `brave-shields-en-light-2026-12-11.png` | Brave 1.101 Shields on bbc.com: "12 trackers, ads, and more blocked", a red count on the icon |
| `brave-newtab-stats-en-light-2026-12-11.png` | Brave's new tab counters (37 trackers, 262 KB, 2 seconds) and the Rewards card shown by default |
| `firefox-protections-panel-en-light-2026-12-11.png` | Firefox ESR 153's panel, "Firefox is on guard" with the fox |
| `firefox-about-protections-en-light-2026-12-11.png` | about:protections: trackers by type this week, no data or time figure |
| `ublock-origin-popup-en-light-2026-12-11.png` | uBO 1.77.4 on bbc.com: 62 blocked (40%), 14 of 25 domains |

Arabic copy in the mockups is Sadim's own wording, written natively, `[CONFIRM]` native review before any string
ships (`l10n/ar/`).

## 12. Owner decisions

| Question | Recommendation |
| --- | --- |
| Ship uBlock Origin in the build | Recommended yes, option (b). **Decided no** (owner, 2026-12-11) |
| Peter Lowe's list | Off, or ask Peter Lowe for permission |
| Liste AR for every interface language | Yes; Arabic pages are read in English interfaces too |
| `selfieDelayInSeconds` 5 | Yes; the start-up test measured the gain (benchmark section 3); confirm in a Sadim build with uBO in `distribution/extensions/` |
| Count badge on the shield | No. **No shield at all** (owner, 2026-12-11) |
| Time figure | None for now: the lab load-time figure did not pass (benchmark section 4). The home-page card's 50 ms line is removed. Network quiet as a figure `[CONFIRM]` |
| Weekly report | Off by default, one line on Mondays |
| Share card | Yes, a still image, no posting buttons |
| Memory saver time limit | 30 minutes, only when memory is low |
| Which logins and payments to test | The table in section 4 |
| Arabic wording | Native review of every string in the mockups |
