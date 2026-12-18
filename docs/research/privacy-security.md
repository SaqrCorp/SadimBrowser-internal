# Sadim: privacy and security defaults, and the site panel

Date: 2026-12-10. This is the research behind Sadim's privacy defaults (`settings/prefs.js`, the "Privacy" block)
and the "This site" controls in the site panel (`privacy/`, `patches/0080-sadim-privacy-panel.patch`). It follows the
browser research in this folder (pull request #13: `chromium-browsers.md` sections 1.2 to 5.2, `firefox-forks.md`
"Locked defaults") and the security defaults in pull request #15 (`docs/SECURITY.md`, `settings/locked-prefs.js`).

Internal research names other products; Sadim's interface and public copy never do (`SAQR_AGENT_INSTRUCTIONS.md`
sections 1.5 and 1.6). Every number below was measured here on 2026-12-10 with the scripts in `tests/privacy/`, on
Firefox ESR 153.9.0 (the base in `upstream.txt`) for Linux, headless, from a datacenter address. **UNVERIFIED** marks
what was not checked. `[CONFIRM]` marks an owner decision.

## 1. What the others ship

| Browser | Trackers and ads | Cookies | HTTPS | Fingerprinting | Per-site panel |
| --- | --- | --- | --- | --- | --- |
| Firefox ESR 153, default | Standard: tracking content blocked in private windows only | Total Cookie Protection (cross-site cookies partitioned) | HTTPS-First, falls back to HTTP (`dom.security.https_first`) | Known fingerprinters blocked | Trust panel: count, one switch, clear site data |
| Firefox, Strict | Tracking content, social trackers, cryptominers, fingerprinters in every window; bounce tracking protection [F1] | All cross-site cookies isolated | Same | Plus suspected fingerprinting protection | Same |
| Brave | Third-party ads and trackers, Standard by default, Aggressive optional [B1] [B2] | Third-party cookies and storage blocked (#13 `chromium-browsers.md` 3.2) | Upgrades to HTTPS (capture below) | Randomised per site and per restart (#13 `chromium-browsers.md` 3.2) | Shields: switch, count, trackers, HTTPS, scripts, fingerprinting, cookies, forget on close |
| LibreWolf | uBlock Origin installed by policy | Cleared on shutdown | HTTPS-Only | `resistFingerprinting` on | Firefox's, plus uBlock Origin's popup (#13 `firefox-forks.md`) |
| Mullvad Browser | uBlock Origin with two extra lists; Mullvad's DNS over HTTPS without fallback | Private browsing always on | HTTPS-Only | `resistFingerprinting`, letterboxing (#13 `firefox-forks.md`) | Firefox's, plus NoScript's security levels |
| Edge | Tracking prevention Basic, Balanced (recommended) or Strict (#13 `chromium-browsers.md` 2.2) | Not covered | Not covered | Not covered | Site info panel |

Hands-on captures, 2026-12-10:

[Brave Shields on aljazeera.net](../GALLERY.md) (`docs/research/img/brave-shields-en-2026-12-10.png`)
[Brave Shields, trackers list](../GALLERY.md) (`docs/research/img/brave-shields-trackers-en-2026-12-10.png`)
[Firefox ESR 153 trust panel on bbc.com](../GALLERY.md) (`docs/research/img/firefox-esr-trustpanel-en-2026-12-10.png`)

What the captures show:

- Brave puts every per-site choice in one panel, behind "Advanced options": blocking level with a count, HTTPS,
  scripts, fingerprinting, cookies, "Forget me when I close this site", then "Filter lists" and "Global Settings",
  and a footer: "If this site seems broken, try Shields down". Each row has an icon.
- Firefox's trust panel has the site, "Connection secure", a violet card with Mozilla's fox mascot ("Firefox is on
  guard"), "7 Trackers blocked on this site" with "See All", the tracking protection switch, "Clear cookies and site
  data" and "Privacy Settings". It lists no permissions and has no per-site rule other than the switch.

## 2. Measurement: lists, an add-on, or both

### Method

`tests/privacy/blocking.py` loads ten sites in one fresh profile per setup: Arabic news (aljazeera.net, youm7.com,
skynewsarabia.com, alarabiya.net), Arabic shopping (amazon.sa in Arabic), English news (bbc.com/news,
edition.cnn.com, theguardian.com/international) and English shopping (amazon.com, walmart.com). noon.com and ebay.com
were dropped: both refused the datacenter address in every setup ("Access Denied", "Error Page").

For each site it counts every HTTP request of the tab in the parent process (`http-on-opening-request`) and reads how
it ended: a URL classifier error means Firefox's tracking lists blocked it; `NS_ERROR_ABORT` from a page request
means an add-on cancelled it. It scrolls the page, waits until the network is quiet for 3 seconds, sums
`transferSize`, counts requests to other sites, saves a screenshot, and flags breakage (a load error, a page with
under 500 characters of text, or a challenge or "access denied" title). Then it opens the first five sites in five
tabs and sums the memory (PSS) of every Sadim process. The tracking lists are fetched before the first site.

Setups: `standard` and `strict` are stock Firefox ESR 153.9.0 at those levels; `sadim` is stock Firefox with
Sadim's privacy block (Strict, HTTPS-Only, cookie banner rejection, Global Privacy Control, DNS over HTTPS through
Quad9); `sadim + uBO` adds uBlock Origin 1.77.4, the signed file from addons.mozilla.org, with its default lists.
Three rounds per setup. Rounds 2 and 3 ran the four setups at the same time on one machine, so memory and time
numbers carry that noise; request counts do not.

### Results, totals over the ten sites, median of three rounds [range]

| Setup | Requests | Blocked by lists | Cancelled by the add-on | Transferred | To other sites | Memory, 5 tabs |
| --- | --- | --- | --- | --- | --- | --- |
| standard | 2956 [2600 to 3051] | 1 | 28 (noise floor) | 75.8 MB [75.4 to 77.7] | 2074 | 1410 MB [1273 to 1430] |
| strict | 2247 [2242 to 2490] | 161 [153 to 161] | 8 | 67.2 MB [66.3 to 92.9] | 1361 | 927 MB [876 to 974] |
| sadim | 2263 [2113 to 2273] | 168 [122 to 168] | 4 | 69.3 MB [65.5 to 69.9] | 1367 | 1001 MB [911 to 1015] |
| sadim + uBO | 1956 [1930 to 1976] | 7 | 122 [119 to 122] | 65.2 MB [65.0 to 66.0] | 1073 | 1063 MB [983 to 1097] |

Against Firefox's standard level, Sadim's defaults make 23% fewer requests, 34% fewer to other sites, move 9% fewer
bytes and use 29% less memory with five tabs. Adding uBlock Origin to Sadim's defaults makes another 14% fewer
requests and 22% fewer to other sites, moves 6% fewer bytes, and uses 62 MB (6%) more memory.

Per site, median requests / blocked by lists / cancelled by the add-on / MB:

| Site | standard | strict | sadim | sadim + uBO |
| --- | --- | --- | --- | --- |
| aljazeera.net | 200 / 0 / 1 / 4.2 | 203 / 5 / 0 / 4.7 | 203 / 4 / 0 / 4.7 | 202 / 0 / 7 / 4.3 |
| youm7.com | 392 / 0 / 1 / 3.7 | 258 / 4 / 1 / 2.5 | 257 / 4 / 0 / 2.5 | 257 / 0 / 3 / 2.4 |
| skynewsarabia.com | 425 / 0 / 2 / 7.7 | 333 / 10 / 0 / 6.0 | 363 / 10 / 0 / 6.5 | 320 / 0 / 7 / 4.6 |
| alarabiya.net | 191 / 0 / 5 / 2.9 | 146 / 9 / 0 / 2.1 | 143 / 9 / 0 / 2.1 | 141 / 0 / 1 / 1.7 |
| amazon.sa (Arabic) | 280 / 0 / 1 / 5.4 | 199 / 37 / 0 / 4.0 | 296 / 37 / 0 / 4.6 | 157 / 0 / 19 / 3.8 |
| bbc.com/news | 304 / 0 / 14 / 4.8 | 171 / 15 / 0 / 2.5 | 179 / 15 / 0 / 2.5 | 167 / 5 / 34 / 2.4 |
| edition.cnn.com | 118 / 1 / 0 / 17.2 | 110 / 1 / 0 / 17.0 | 110 / 1 / 0 / 17.2 | 99 / 1 / 5 / 17.4 |
| theguardian.com | 523 / 0 / 0 / 9.1 | 219 / 39 / 0 / 7.0 | 207 / 47 / 0 / 6.9 | 196 / 1 / 19 / 7.0 |
| amazon.com | 232 / 0 / 1 / 19.1 | 253 / 40 / 0 / 16.6 | 257 / 40 / 0 / 19.1 | 184 / 0 / 20 / 19.3 |
| walmart.com | 269 / 0 / 4 / 3.3 | 313 / 1 / 8 / 4.1 | 259 / 1 / 4 / 3.0 | 235 / 0 / 7 / 2.8 |

The Arabic news sites gain least from the add-on: their ads and analytics are mostly first-party or not on its
lists. The biggest gains are on the English news and the two Amazon stores.

### Start-up cost of the add-on

uBlock Origin holds network requests at browser start until its filters are loaded. Measured on the same machine: a persistent profile per setup, a local page opened as soon as the browser
is up, five launches after one warm-up, median of process start to the page's load event: **714 ms** without the
add-on and **2944 ms** with it (navigation start to load: 130 ms against 2164 ms). The first page after every start
waits about two seconds more. Later pages are not affected.

### Breakage

No setup broke a page visibly in the 120 screenshots: menus, articles, images, video players and product pages
loaded. Differences seen:

- Cookie banners: with Sadim's rejection on, Al Jazeera's consent banner is gone; Strict alone keeps it.
  Al Arabiya's and CNN's prompts stay in every setup (no rule for them).
  [Al Jazeera, Strict (left) and Sadim's defaults (right)](../GALLERY.md) (`docs/research/img/aljazeera-cookie-banner-strict-vs-sadim-ar-2026-12-10.png`)
- Strict removes the ad slots on BBC and the Guardian (empty space, not broken layout).
- Challenges, from the datacenter address: Al Arabiya showed Cloudflare's "لحظة…" page once (Sadim's defaults,
  round 3) and Walmart its "Robot or human?" page once (Strict). Neither came back on the other rounds; both are
  bot checks, not blocking.

Strict's known costs, from Mozilla [F1]: "You may encounter breakage on some sites when you're in Strict ... Login
fields, Forms, Payments, Comments, Videos". The site panel's switch turns protection off for one site, and the
new "Reset this site" restores it.

### Decision: Strict and Firefox's lists, not a bundled add-on

Sadim ships Strict with the rest of the block in section 4 and does **not** build uBlock Origin into the browser:

1. The gain over Strict is small where it counts: 6% fewer bytes, and none on the Arabic news sites, for 6% more
   memory and about two seconds on the first page after every start.
2. A built-in add-on skips addons.mozilla.org's signing and updates. Sadim would ship every filter engine update
   itself, through its own releases, and a user could not remove it.
3. uBlock Origin is GPL-3.0 [L3]. Shipping it beside MPL-2.0 code is allowed as an aggregate (GPL-3.0 section 5,
   last paragraph [L1]; MPL-2.0 section 3.3 [L2]), but every Sadim release would carry its source and licence
   obligations.
4. It fetches its filter lists from third-party servers on its own schedule. Firefox's lists come from Mozilla's
   servers that Sadim already uses for updates to the tracking lists.

For users who want more, the site panel ends with "Block more ads with an add-on", which opens uBlock Origin's page
on addons.mozilla.org: version 1.77.4, a Recommended extension there, 11.8 million daily users [L3]. Installed that
way it is signed by Mozilla and updates itself. `[CONFIRM]` Recommending this add-on by link.

## 3. Firefox pieces Sadim uses, from the source

- `browser.contentblocking.category` only stays "strict" as a user value: at startup
  `ContentBlockingPrefs.matchCBCategory()` (browser/components/protections/ContentBlockingPrefs.sys.mjs:384) sets
  "standard" whenever the individual preferences match Standard, and Mozilla's policy code notes that the category
  "only works as a default pref if it is locked" (browser/components/enterprisepolicies/Policies.sys.mjs:1433). Sadim sets it once per profile from
  `privacy/chrome/SadimPrivacy.sys.mjs` and records that it did (`sadim.privacy.etpDefaultApplied`), so a user's
  later choice is kept. Firefox's own observer then sets every preference of the level.
- The Strict feature list (`browser.contentblocking.features.strict`, browser/app/profile/firefox.js) already
  includes `cookieBehavior5` (Total Cookie Protection), `qps` (query parameter stripping), `fpp` (fingerprinting
  protection), `btp` (bounce tracking protection), `lvl2` lists, `rp` and `lna`.
- Per-site scripts: the script security manager's domain policy (`nsIScriptSecurityManager.activateDomainPolicy`,
  caps/DomainPolicy.cpp). Its blocklist is sent to every content process, and a document from a listed origin is
  created with scripts off (js/xpconnect/src/XPCJSRuntime.cpp:493, `GetIsScriptAllowedByPolicy`). Firefox itself does
  not use it; only one consumer may hold it. The rule is saved as a permission, `sadim-javascript` with deny, so it is
  listed and cleared with the site's other permissions.
- HTTPS-Only exceptions: the `https-only-load-insecure` permission on the site's http:// principal
  (browser/base/content/browser-trustPanel.js:1347, the menu Firefox shows in its security subview).
- Forget on close: the `cookie` permission with `ACCESS_SESSION` (8). At shutdown Firefox's sanitizer clears
  cookies, storage, caches and the rest for every such site, whether or not clear on exit is on
  (browser/modules/Sanitizer.sys.mjs:1096 to 1142).
- The site panel is Firefox's trust panel in 153 (`browser.urlbar.trustPanel.featureGate`), built from a template the
  first time it opens (browser/components/controlcenter/content/trustPanel.inc.xhtml). The fox comes from
  `--trustpanel-image-legacy` and the violet card from `--trustpanel-background`
  (browser/themes/shared/controlcenter/panel.css:941 to 961).

## 4. Sadim's defaults

| Setting | Value | Why | What it can break | Turned off |
| --- | --- | --- | --- | --- |
| Tracking protection | Strict, once per profile | Section 2: a quarter fewer requests and a third less memory than Standard | Logins, comments, embedded video on some sites [F1] | Site panel switch, per site |
| Total Cookie Protection, query stripping, fingerprinting protection, bounce tracking protection | On, from Strict | Mozilla's set; no Sadim-specific preference | Cross-site logins that rely on third-party cookies; Firefox prompts for storage access | Settings, Custom |
| HTTPS-Only | On in every window | A page that cannot load over HTTPS shows a warning first instead of loading in clear | Old sites without HTTPS show "Secure Site Not Available" with "Continue to HTTP Site" [F2] | Site panel "Secure connection only", per site |
| Cookie banners | Reject (mode 1) | Removed Al Jazeera's banner (section 2) | Nothing seen; a site without a rule keeps its banner | about:config |
| Global Privacy Control | On | Sends the `Sec-GPC` signal asking sites not to sell or share the user's data | Nothing | Settings |
| DNS over HTTPS | Off by default (mode 0, Firefox's default) since 2026-12-11; Settings offers it with Quad9 first. #21 shipped mode 2 (DoH first, system resolver as fallback) | When on, the network operator no longer sees every site name. Off because both benchmark setups on Quad9 had 3 to 8 s page loads in stretches (`docs/research/protection-benchmark.md` section 4, "Slow windows") `[CONFIRM]` | Company names that only the local resolver knows resolve through the fallback; a portal check is exempt [F3] [F4] | Settings, "DNS over HTTPS" |
| Fingerprinting | Firefox's fingerprinting protection (from Strict), not `resistFingerprinting` | `resistFingerprinting` forces UTC, a light theme, rounded windows and English page requests: wrong for Arabic users (#13 `firefox-forks.md`, "Locked defaults") | Nothing seen | Settings, Custom |
| Clear on exit | Off; per-site "Forget this site" in the panel `[CONFIRM]` | Clearing everything signs the user out of every site at each start | Nothing | Settings, "Delete cookies and site data when Sadim is closed" |
| Dangerous site warnings (Safe Browsing) | Off, unchanged (`docs/ARCHITECTURE.md` section 3) | Needs Sadim's own Google key and terms | No warning on phishing or malware pages; Quad9's malware blocking covers part of it when DNS over HTTPS is on | Owner decision |

Mozilla says the cookie banner blocker "is not currently available anymore" in its help pages [F5]; ESR 153 still
has the code and ships 558 rules (services/settings/dumps/main/cookie-banner-rules-list.json), and the measurement
shows it working. If Mozilla stops updating the rules, the rejection fades out with them.

## 5. DNS over HTTPS resolvers

| Resolver | Address | Keeps the user's IP | Filters | In Mozilla's program | Home |
| --- | --- | --- | --- | --- | --- |
| Quad9 | `https://dns.quad9.net/dns-query` | No: it "does not collect or record user IP addresses"; only integer counters [R1] | Known malware domains on the default address; `dns10` is unfiltered [R2] | No | Swiss public-benefit foundation [R1] |
| Cloudflare | `https://mozilla.cloudflare-dns.com/dns-query` | Truncated (last octet), deleted within 25 hours [R3] | None [R3] | Yes [R4] | US company |
| NextDNS | `https://dns.nextdns.io/dns-query` | "If not specifically requested by the user, no data is logged" [R5] | None without an account | Yes [R4] | US company (UNVERIFIED) |
| Mullvad | `https://dns.mullvad.net/dns-query` | UNVERIFIED | None on this address; ad, tracker and malware lists on others [R6] | No | Sweden; the public service is **discontinued from 2026-11-02** [R6] |

All four answered an RFC 8484 query on 2026-12-10. Settings lists the first three (`doh-rollout.provider-list`),
Quad9 first, the one Settings offers when the user turns DNS over HTTPS on; it is off by default (2026-12-11, after
the benchmark's slow stretches on Quad9). Mozilla's resolver policy asks for no filtering by default [R4]; Quad9's
malware filter is the reason to offer it first while Safe Browsing is off. `[CONFIRM]` turning DNS over HTTPS on by
default after a test on a real network, and Quad9 or Cloudflare (inside Mozilla's program) as the resolver.

## 6. The site panel

Sadim keeps Firefox's trust panel and its order, and changes three things:

1. **No card.** Firefox's violet card with its inset box becomes a plain heading and a separator line, as the
   protections panel's header is: a 24 px Saqr Icons shield (`shield-check`, `shield-off`;
   `triangle-exclamation-point` when the connection is not secure) in place of the fox mascot, no fill, border or
   radius, and "See All" as a plain text button. The headline says what it does: "Sadim is protecting you",
   «سديم يحميك», instead of "on guard" and "off-duty" (`l10n/*/browser/browser/browser.ftl`).
2. **"This site", below the tracking protection switch**, only on http and https pages that loaded (not on error
   pages, which have their own buttons):
   - Scripts (on): off stops scripts from this origin after a reload. Frames from other origins follow their own rule.
   - Secure connection only (on): the HTTPS-Only exception. Shown when HTTPS-Only is on.
   - Forget this site when Sadim closes (off): the session cookie rule. Hidden in private windows, which forget
     everything anyway. Saving announces the result in a status line.
   - Site permissions: a row with the count that opens Firefox's permission panel, or a dimmed "No site
     permissions".
   - Reset this site, a plain row: back to Sadim's defaults (scripts, HTTPS, the cookie rule, the tracking protection exception
     and every site permission), then a reload. The site's cookies and data stay; "Clear cookies and site data" is
     right below.
3. **"Block more ads with an add-on"** after "Privacy Settings" (section 2).

What Sadim leaves out from Brave's panel: the icon on every row and a blocking-level menu (Sadim's level is global, in
Settings), per-site fingerprinting and cookie menus (Strict covers both, and a per-site menu is a way to break a site
without knowing it), and the "Shields down" footer (Firefox's switch and its description already say it).

Changed for fingerprinting by SaqrCorp/SadimBrowser #131 (2026-12-18), answering the owner's request of that day:
SShield's "Fingerprinting protection" switch, off by default, has one switch in the site panel that turns it off for
the site, shown only while the protection is on. It is a way to fix a site, not a menu of protections
(`.agents/memory/fingerprinting-protection.md`). The cookie menu stays out.

Keyboard and screen readers: the section is a group named by its heading; the switches are Firefox's `moz-toggle`
(a labelled button with `aria-pressed` and a description), tinted only by the accent token like every other switch
in Sadim; the rows are the panel's own `subviewbutton`s; the status line is `role="status"`. Spacing is Firefox's
panel spacing (`--panel-menuitem-*`), so every row lines up with the tracking protection switch. Text sits in logical
properties, so the panel mirrors in Arabic.

Limits:

- A script rule set in a private window applies to that origin in every window until the private session ends
  (the domain policy has no window scope); the permission itself is dropped with the session.
- Container tabs share one rule per origin, as Firefox's permissions do.
- Developer tools' "Disable JavaScript" is a separate, per-tab switch and is not shown in the panel.

## 7. Owner decisions

| Question | Recommendation |
| --- | --- |
| DNS over HTTPS default resolver | Off by default until a real-network test; Quad9 offered first (no IP logs, malware filter while Safe Browsing is off); Cloudflare if staying inside Mozilla's program matters more |
| Recommend uBlock Origin by link in the site panel | Yes, as a link to addons.mozilla.org; do not bundle it |
| Clear on exit by default | No; keep the per-site "Forget this site" and Settings' switch |
| Safe Browsing | Still open from `docs/ARCHITECTURE.md` section 3; until then Quad9, when the user turns DNS over HTTPS on, is the only malware filter |
| Arabic wording of the new strings | Native review of `privacy/locales/ar/privacy.ftl` and `l10n/ar/browser/browser/browser.ftl` |

## Sources

- [F1] Mozilla, Enhanced Tracking Protection in Firefox for desktop,
  https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop (read from
  https://web.archive.org/web/20261209171755/https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop)
- [F2] Mozilla, HTTPS-Only Mode in Firefox, https://support.mozilla.org/en-US/kb/https-only-prefs (archived
  https://web.archive.org/web/20261207095813/https://support.mozilla.org/en-US/kb/https-only-prefs)
- [F3] Mozilla, Firefox DNS-over-HTTPS, https://support.mozilla.org/en-US/kb/firefox-dns-over-https (archived
  https://web.archive.org/web/20261209030150/https://support.mozilla.org/en-US/kb/firefox-dns-over-https): "Firefox
  will fall back and use the default DNS"
- [F4] Mozilla source docs, Captive portals, https://firefox-source-docs.mozilla.org/networking/captive_portals.html:
  the check "needs to be exempted from HTTPS upgrades, DNS over HTTPS"
- [F5] Mozilla, Cookie banner reduction, https://support.mozilla.org/en-US/kb/cookie-banner-reduction (archived
  https://web.archive.org/web/20260720163156/https://support.mozilla.org/en-US/kb/cookie-banner-reduction)
- [B1] Brave, Shields, https://brave.com/shields/
- [B2] Brave, Features controlled by Shields, https://github.com/brave/brave-browser/wiki/Features-controlled-by-Shields
- [B3] Brave Help Center, How do I use Shields while browsing (archived
  https://web.archive.org/web/20261210050551/https://support.brave.app/hc/en-us/articles/360022806212-How-do-I-use-Shields-while-browsing)
- [R1] Quad9, Privacy Policy 1.1 (2026-06-24), https://quad9.net/privacy/policy/
- [R2] Quad9, Service addresses and features, https://quad9.net/service/service-addresses-and-features/
- [R3] Cloudflare, 1.1.1.1 public DNS resolver privacy,
  https://developers.cloudflare.com/1.1.1.1/privacy/public-dns-resolver/
- [R4] Mozilla, DoH resolver policy, https://wiki.mozilla.org/Security/DOH-resolver-policy (archived
  https://web.archive.org/web/20261208172303/https://wiki.mozilla.org/Security/DOH-resolver-policy)
- [R5] NextDNS, Privacy Policy, https://nextdns.io/privacy
- [R6] Mullvad, DNS over HTTPS and DNS over TLS, https://mullvad.net/en/help/dns-over-https-and-dns-over-tls
- [L1] GNU General Public License v3.0, section 5, https://www.gnu.org/licenses/gpl-3.0.html
- [L2] Mozilla Public License 2.0, section 3.3, https://www.mozilla.org/en-US/MPL/2.0/
- [L3] uBlock Origin on addons.mozilla.org, https://addons.mozilla.org/firefox/addon/ublock-origin/ (data from
  https://addons.mozilla.org/api/v5/addons/addon/ublock-origin/), licence https://github.com/gorhill/uBlock
