# SShield

SShield is the content blocker built into Sadim: part of the browser, not an add-on. It blocks ads, trackers and
harmful sites before they load, hides what is left, and gets its lists as signed bundles that take effect with no app
update and no restart. This file is its design and its record: what is built, how it works, what was measured, and
what is still open. Claims are labelled **verified** (run or read in this repository, with where), **reported**
(someone else's number or statement, with its source) or **UNVERIFIED**.

Status (2026-12-11): built on branch `iiGreenFOXYT/sadim-shield`, on top of the combined pull request #31. It builds and
passes its end-to-end test on Linux x64 (verified, section 10). Windows is not compiled yet (UNVERIFIED). The signing key
is pinned in `PINNED_KEYS` (section 6.2), the same key as SadimBrowser's, and SadimBrowser's `shield-publish.yml`
publishes a signed bundle every six hours to `https://sadim-shield.sqr.workers.dev/manifest.json` (2026-12-17 05:55,
serial 1797486936, checked with this copy's `SadimShieldRules.sys.mjs`: signature, format and every list's sha256).

## 1. What it does

| Piece | Where | What it does |
| --- | --- | --- |
| Network blocking | Gecko's URL classifier, parent process | Stops ad, tracker and harmful requests, first- and third-party, for every frame and every request type |
| Stand-ins | Same | Answers a blocked script or image with a small local file, so pages that wait for it keep working |
| Address cleaning | Same | Removes tracking parameters (`$removeparam`) from page, frame and fetch addresses |
| Harmful sites | Same | Stops opening a page only when a harmful-sites rule (uAssets badware risks, uAssets resource abuse) or an emergency rule names it, with Firefox's warning page |
| Hiding | Content process, every frame | Hides ad slots with a user style sheet and procedural rules (`:has-text()`, `:upward()`) |
| Scriptlets | Content process, the page's own world | Runs the lists' small fix-up scripts (for example, stopping an anti-ad-blocker check) |
| Updates | Parent process | Downloads a signed bundle every 6 hours and signed emergency rules every 30 minutes, checks them, compiles a new engine off the main thread and swaps it in |
| Site panel | Firefox's trust panel, from the SShield or the site information button | One protection area: what was stopped on the page, by category and host, the switch for the site, and tracking protection as a row under it |
| Settings | Privacy and Security | On or off, Standard or Strict, list status, "Check now", the sites where SShield is off |

## 2. Decision

The owner decided on 2026-12-11 to build SShield into Sadim as a browser feature (relayed by the parent session; the
dated entry is in `.agents/memory/decisions-2026-12-11.md`). It replaces two earlier positions:

- "The blocker stays a design" and "uBlock Origin is not bundled" (`docs/design/protection.md`, same day). SShield is not
  uBlock Origin and bundles no add-on; it reuses the uAssets lists and resources as data (section 4.2).
- The site panel's "Block more ads with an add-on" link (`privacy/chrome/sitePanel.js`), removed by this change.

Why built in rather than an add-on: the request check runs inside Gecko's classifier on the same thread pool as
Firefox's tracking protection, with no extension process round trip and no start-up wait for an add-on to load its
filters (`docs/research/protection-benchmark.md` section 3 measured uBlock Origin holding the first page while it
rebuilds its engine). The engine is the adblock crate Firefox ESR 153 already ships for its own content classifier, so
SShield adds no third-party code to the build (section 4).

Still decided by `docs/design/protection.md`: no shield icon in the address bar, no count badge, no time-saved figure.

## 3. Levels

| Level | Compiles | Default |
| --- | --- | --- |
| Off | Nothing; the engine is dropped and the window actor unregistered | |
| Standard | Lists in the categories ads, trackers, harmful and fixes (9 of the 11 lists, section 4.2) | Yes (`sadim.shield.level`) |
| Strict | Standard plus annoyances (cookie notices, pop-ups, newsletter boxes) | |

A user can turn single lists off with `sadim.shield.lists.disabled` (comma-separated ids; no interface yet). Changing
the level or the disabled lists recompiles from the files already saved, with no download.

Unlike some built-in blockers, Standard blocks first-party requests that a list names too: the lists decide with their
own `$third-party` options. Whether that breaks more sites than third-party-only blocking is UNVERIFIED; the benchmark
in section 9 counts breakage per site.

## 4. Engine

**The crate.** adblock 0.12.1 (Brave's adblock-rust), MPL-2.0, vendored by Firefox ESR 153.9.0 in
`third_party/rust/adblock` for `toolkit/components/content-classifier` (verified: `Cargo.toml` there,
`license = "MPL-2.0"`). SShield links the same copy with the same features (`full-regex-handling`, `single-thread`), so
`Cargo.lock` gains only SShield's own two crates.

**Layout.** `components/sadimshield/` in this repository, copied to `browser/components/sadimshield/` in the engine
tree by `scripts/apply.sh`:

| Path | Role |
| --- | --- |
| `rust/core/` | `sadim_shield_core`: the engine set (bundle layer and emergency layer), the list index, verdicts, cosmetic work. No XPCOM; 28 `cargo test` tests |
| `rust/ffi/` | C functions over the core for C++, headers by cbindgen; one lock per engine, because `single-thread` engines are not `Sync` |
| `SadimShield.cpp`, `.h`, `nsISadimShield.idl`, `components.conf` | The service `@saqrtech/sadim-shield;1`: holds the engine in use, builds new ones off the main thread, and the classifier hook |
| `SadimShield.sys.mjs` | Start-up, schedule, preferences, the per-site permission, counts for the panel |
| `SadimShieldBundle.sys.mjs` | The updater (section 6) |
| `SadimShieldRules.sys.mjs` | Formats, limits, checks and keys, with no browser API, so the tools and Node tests run the same file |
| `SadimShieldStore.sys.mjs` | Files in the profile (`sadim-shield/`) |
| `SadimShieldCount.sys.mjs` | The new tab's count, this week and all time, and what clearing history removes from it (section 7.1), with no browser API, so Node tests it |
| `SadimShieldParent.sys.mjs`, `SadimShieldChild.sys.mjs`, `SadimShieldProcedural.sys.mjs` | The window actor: hiding and scriptlets in pages |
| `content/panel.js`, `panel.css`, `settings.mjs` | Site panel section and Settings group |
| `locales/{en-US,ar}/shield.ftl` | Strings, both written natively |

### 4.1 Integration with Gecko

`patches/0160-sadim-shield.patch` touches ten engine files:

- `netwerk/url-classifier/AsyncUrlChannelClassifier.cpp`, `CheckChannelHelper`: on the blocking pass,
  `SadimShieldService::MakeRequest` reads the channel on the main thread (address, host, type, the document's host,
  whether it is third-party, and whether the top site has SShield off); `Classify` runs on the classifier's worker
  thread beside Firefox's own checks; `Apply` acts on the main thread before Firefox's content classifier. A stopped
  or redirected channel still completes classification, so Firefox's bookkeeping stays right.
- `browser/components/moz.build`, `toolkit/library/rust/shared/{Cargo.toml,lib.rs}`, `Cargo.lock`: build and link.
- `browser/base/content/browser-main.js`: loads the panel script into every window.
- `browser/components/preferences/preferences.js` and `config/privacy.mjs`: the Settings group, listed in the privacy
  section's `groupIds` the way patch 0062 lists `sadimTor`.
- `browser/components/preferences/dialogs/permissions.{js,xhtml}`: the "Sites where SShield is off" dialog.

**Rebase note.** The hook sits inside Firefox's `CheckChannelHelper` lambda chain. Every ESR rebase must re-read that
function; a change in its captures or in `MaybeBlockChannel` breaks the patch loudly (it fails to apply or to compile)
rather than silently.

### 4.2 Lists and licences

`shield/sources.json` is the list catalogue, in compile order. Licences were checked on 2026-12-11 from each list's
own licence page (verified: the URLs in the file).

| Id | Title | Category | Trusted | Licence |
| --- | --- | --- | --- | --- |
| `easylist` | EasyList | ads | no | GPL-3.0-or-later, dual CC BY-SA 3.0 |
| `easyprivacy` | EasyPrivacy | trackers | no | GPL-3.0-or-later, dual CC BY-SA 3.0 |
| `liste-ar` | Liste AR | ads | no | CC BY-SA 3.0 |
| `ubo-filters` | uAssets filters | ads | yes | GPL-3.0 |
| `ubo-privacy` | uAssets privacy | trackers | yes | GPL-3.0 |
| `ubo-badware` | uAssets badware risks | harmful | yes | GPL-3.0 |
| `ubo-resource-abuse` | uAssets resource abuse | harmful | yes | GPL-3.0 |
| `ubo-unbreak` | uAssets unbreak | fixes | yes | GPL-3.0 |
| `ubo-quick-fixes` | uAssets quick fixes | fixes | yes | GPL-3.0 |
| `ubo-cookies` | uAssets cookie notices | annoyances | yes | GPL-3.0 |
| `ubo-annoyances` | uAssets annoyances | annoyances | yes | GPL-3.0 |

"Trusted" lists may use scriptlets marked as needing trust. Liste AR is on for every interface language, because
Arabic pages are read in English interfaces too (`docs/design/protection.md` section 12).

The harmful category is two lists, uAssets badware risks and uAssets resource abuse, plus emergency rules (section 4.3
explains why the Online Malicious URL Blocklist is not one of them).

Left out until the owner settles them (section 11): Peter Lowe's list (its licence allows non-commercial use only
without permission), OpenPhish (needs permission), and Disconnect, whose list Firefox's own tracking protection
already uses under its own terms.

### 4.3 Dropped: the Online Malicious URL Blocklist (2026-12-11)

The list `urlhaus` (malware-filter's Online Malicious URL Blocklist) was in `shield/sources.json` and is removed. The
list itself is CC0 and MIT, but its data comes from URLhaus, and the API terms of abuse.ch (https://urlhaus.abuse.ch/api/,
read 2026-12-11) make free use not-for-profit only. Sadim is a product with a planned sponsored shortcut, so Sadim does
not take that data. `shield/tools/build.mjs` now refuses any list whose URL is on `abuse.ch`, a subdomain of it, or
`openphish.com` (`tests/shield/rules.test.mjs`). The rule reads the list's URL only: a mirror of the same data on
another host, as this one was, needs the owner's check of where its data comes from before it is added.

Harmful sites stay covered by the uAssets badware risks and resource abuse lists and by emergency rules. Coverage
against URLhaus's own feed was not measured, so no claim of equal coverage is made (UNVERIFIED). A licence from
abuse.ch for commercial use would let the list return (section 11).

**GPL data, MPL code.** The lists and the stand-in and scriptlet resources (`shield/tools/resources.mjs`, from
uBlock Origin's source, GPL-3.0) travel as data files in the bundle, never compiled into Sadim, which stays MPL-2.0.
Brave ships its resources the same way, as a separate signed component (reported: `adblock-resources` and
`brave-core-crx-packager` on GitHub, read 2026-12-11). Whether shipping GPL data beside an MPL binary needs anything more than attribution
and a source offer is a question for a lawyer (section 11).

## 5. Behaviour

### 5.1 Network

Checked: every `http`, `https`, `ws` and `wss` request, in normal and private windows, including the page itself.
Each request is matched against the emergency layer first, then the bundle layer. A block in the emergency layer wins
over every exception in the lists; an exception in the emergency layer undoes a block in the lists, so a false
positive can be undone in minutes too (`rust/core/src/lib.rs`, `Shield::check`).

A subresource block goes through `ChannelClassifierUtils::MaybeBlockChannel` with `NS_ERROR_TRACKING_URI`, the path
Firefox's tracking protection uses. So the tab's content blocking log and Firefox's web compatibility shims see it,
and the benchmark counts it as a classifier block. A side effect from the code path: a site on Firefox's tracking
protection exception list also lets SShield's network blocks through, because `MaybeBlockChannel` answers "allowed"
there (UNVERIFIED by a test).

### 5.2 Stand-ins and address cleaning

A rule with `redirect=` answers the request with a `data:` stand-in (an empty script, a one-pixel image) by
`nsIHttpChannel::RedirectTo`, setting the load info's flag that lets a script redirect to `data:`, as Firefox's
WebExtensions code does. If the redirect fails the request is stopped. Whether a page's Content Security Policy can
refuse a `data:` stand-in is UNVERIFIED.

`$removeparam` rewrites the address and redirects to it. A rule with no type applies to pages, frames and
`fetch`/XHR only, as uBlock Origin does (verified in the adblock source and by `removeparam_types` in
`rust/core/src/tests.rs`); images and scripts keep their parameters. Only `http` and `https` results are accepted.

### 5.3 Page loads

A page the user opens is stopped only by a list in the harmful category or by an emergency rule. An ad or tracker rule
that happens to name the page's host lets the page open; its subresources are still checked
(verified: `smoke.py` opens `ads.test`, named by an ad rule, and it loads). The stop shows Firefox's own harmful-site
page (`NS_ERROR_HARMFUL_URI`), whose "continue" loads the page without classification.

### 5.4 Hiding

The child actor asks for the page's cosmetic work when the document element is inserted. Plain selectors become a
user style sheet (`display: none !important`), in groups of 64 so one selector the engine cannot parse drops only its
group; a page cannot override a user sheet. Procedural selectors and `:style()`/`:remove()` actions run in
`SadimShieldProcedural.sys.mjs`, again after `DOMContentLoaded` and when the page changes: 100 ms after a change, at
most 600 times per page.
Generic hiding rules follow the classes and ids the page uses, unless the page has `$generichide`.

### 5.5 Scriptlets

Scriptlets run in the page's own world: `ChromeUtils.compileScript` once per script text per content process, then
`executeInGlobal` on the page's window. Each layer's scriptlets are wrapped in their own scope with a
`scriptletGlobals` object, which uAssets scriptlets expect from uBlock Origin's wrapper (verified:
`each_layer_runs_its_scriptlets_in_its_own_scope` in `rust/core/src/tests.rs`, and `smoke.py` runs both a plain
scriptlet and a function-style one with a `.fn` dependency).

Scriptlets meant for uBlock Origin's isolated world are left out of the resources (`resources.mjs`); whether any list
SShield ships needs them is UNVERIFIED.

**Timing gap (UNVERIFIED how often it matters).** The rules are asked for at document-element insertion and arrive
asynchronously, so a page's first inline scripts may run before the scriptlets do. uBlock Origin on Firefox avoids
this with a synchronous `contentScripts.register` path. A synchronous answer from a shared-memory copy of the rules
would close the gap; it is not built.

### 5.6 Per site

The site panel's switch sets the permission `sadim-shield` to deny for the site (with an expiry of one hour when
paused; with none when the user picks "Keep SShield off on this site"). The C++ side reads the permission for the top
site with the request's origin attributes, so a private window and a container keep their own choices. Whether the
origin attributes the C++ check builds always match the ones the panel's principal carries is UNVERIFIED for
containers; `smoke.py` covers normal windows.

## 6. Bundles and signing

A **bundle** is a signed manifest plus the files it names. The manifest names each file by its SHA-256, so a file is
covered by the signature without being signed itself. The **emergency file** is a second, small signed file, checked
more often (section 6.3).

**Envelope** (both): `{"v":1,"payload":"<base64>","signature":"<base64>"}`. The signature is Ed25519 over the payload's
bytes. The payload is JSON.

**Manifest payload** (format 1): `format`, `serial` (a positive integer that only goes up), `issued`, `expires`,
`rollout` (optional, 1 to 100), `lists` (`id`, `title`, `category`, `trusted`, `sha256`, `bytes`, `rules`,
`licence`, `licenceUrl`, `source`), `resources` (optional `sha256` and `bytes`), `canaries` (`block` and `allow` request lists the compiled engine must
decide as stated) and `changes` (per list, rules added and removed and up to five affected sites, for the notes).

**Limits** (`LIMITS` in `SadimShieldRules.sys.mjs`):

| Limit | Value |
| --- | --- |
| Manifest | 256 KiB |
| Emergency file | 64 KiB |
| One list | 8 MiB |
| Resources | 4 MiB |
| Whole bundle | 24 MiB |
| Lists | 40 |
| Canaries | 200 |
| Rule drop per list in one update | 30% |
| Bundle age | 45 days |
| Emergency file age | 14 days |

**Tools** (`shield/tools/`, Node 24 only, no packages):

| Tool | Does |
| --- | --- |
| `fetch.mjs <dir>` | Downloads every list with its last ETag, keeps the old file when a download fails |
| `resources.mjs <uBlock checkout> <out.json>` | Builds the stand-ins and scriptlets file (180 resources from uBlock Origin at `107ff911`, 485 KB; verified) |
| `build.mjs --lists <dir> --out <dir>` | Builds the manifest payload and `files/<sha256>.txt`, refuses what Sadim would refuse |
| `emergency.mjs <entries.json> <out.json> --serial <n>` | Builds an emergency payload, 72 hours by default |
| `sign.mjs keygen / sign / verify / test-key` | Ed25519 keys and envelopes, Node's own crypto |
| `feed.mjs <out.json> <payload.json>...` | Builds the public "SShield updates" feed (section 8) |

### 6.1 Fetching and the server

One server job fetches the upstream lists, never each browser: list hosts see one request per run, not one per user.
The job runs `fetch.mjs`, `build.mjs --previous <last output>`, signs on a machine that holds the key, and uploads:

```
<server>/manifest.json
<server>/emergency.json
<server>/files/<sha256>.txt | .json
<server>/updates.json
```

`<server>` is `sadim.shield.server`, `https://sadim-shield.sqr.workers.dev/` by default, as in SadimBrowser. The browser accepts
only an `https` server, sends no cookies (`credentials: "omit"`), revalidates with `If-None-Match`, gives up after 60
seconds and never reads more than the limit for the file. Files never change once written, so a new bundle shares
unchanged lists with the old one. The live bundle also carries SadimBrowser's `dangerous` lists (phishing hosts and
links for its deceptive-site page): this copy accepts them so the signature and format check pass, but no level
compiles them and the browser never downloads their files (`SadimShieldBundle.sys.mjs`, `#downloadFiles`).

Schedule: the first check runs when the browser is idle after start-up; then every 30 minutes
(`sadim.shield.emergencyMinutes`, at least 5) the emergency file is checked and, every 6 hours
(`sadim.shield.checkHours`, at least 1), the bundle. "Check now" in Settings forces both.

### 6.2 Keys

`PINNED_KEYS` in `SadimShieldRules.sys.mjs` lists the Ed25519 public keys Sadim accepts. It holds one key,
`myqBM2PFZZqmMxoXoJkGwJt2v+AqPxOT6gKuCO8Cdb8=`, pinned in SadimBrowser on 2026-12-12 and here on 2026-12-17. Its
private half lives only in SadimBrowser's `shield` environment as `SADIM_SHIELD_SIGNING_KEY`, read only by
`shield-publish.yml`: never in this repository and never on the server that serves the bundles. Rotating it: add the
new public key to `PINNED_KEYS` first, ship that, then switch the secret.

The **TEST key** is public on purpose: its private half is SHA-256 of a seed written in the source, so anyone can sign
test bundles (`sign.mjs sign --test`). Sadim accepts it only when `sadim.shield.testKey` is true, and a build on the `release` update channel
ignores that preference altogether (`SadimShield.sys.mjs`, `docs/SECURITY.md` R8.2). Its public half is `Jq5bbT4UQggbxInh9o9xWz0iO5UWAo0Ag5HTbXzKmKo=`.

### 6.3 Emergency rules

The emergency file carries a few rules, each with its reason in English and Arabic, signed apart from the bundle so
they reach every user within one check (30 minutes by default) without a whole bundle. It lives 72 hours by default and
at most 14 days; the next bundle should carry any rule that must stay. Publishing an empty file withdraws every
emergency rule. An expired emergency file is not loaded; an expired bundle still is, because old rules protect more
than none (verified: `smoke.py` publishes an emergency rule, sees it stop a script within one check, then withdraws it).

### 6.4 What the browser checks before installing

In order (`SadimShieldBundle.sys.mjs`); the first failure keeps the engine already in use and is recorded:

1. **Signature** against the pinned keys. Refused: `signature`.
2. **Format and age**: format 1, every field well formed, `issued` not more than 5 minutes in the future, not
   expired. Refused: `format`.
3. **Newer serial only**, so an old signed bundle cannot be served again to undo a fix. An older or equal serial is
   ignored, not refused.
4. **Rollout**: each profile has a fixed number from 0 to 99 (`sadim.shield.bucket`); a bundle with `rollout` 10
   goes to buckets 0 to 9 first, and the next check sees the wider rollout.
5. **Drop guard**: a list that lost more than 30% of its rules since the installed bundle is a broken upstream file,
   not a clean-up. Refused: `shrunk`.
6. **Sizes and hashes** of every file. Refused: `too-large`, `missing-file`, `hash`.
7. **Compile** off the main thread. Refused: `compile`.
8. **Canaries** against the new engine. Refused: `canary`.
9. **Install**: the files are saved (temporary file, then rename), the engine is swapped, requests that start after
   the swap use it.

Network and server failures (`network`, `server`) are retried at the next check and not written to the history.
`smoke.py` checks three refusals end to end: a bundle signed by another key, a file over its stated size and a file
whose hash does not match; in each case the lists in use stay (verified).

## 7. Interface

**Site panel.** Firefox's trust panel, from the SShield or the site information button, has one protection area led
by SShield (owner, 2026-12-15): Firefox's "Sadim is protecting you" headline is hidden on web pages, and its tracking
protection section and tracker count move into the area. Top to bottom: SShield's name; one status line ("Blocked on
this page: 12" or "Nothing blocked on this page."); the categories with counts for this page (Ads, Trackers, Harmful
sites, Annoyances, Site fixes; rows with 0 are hidden; the reader's digits) and the hosts stopped; a `moz-toggle`
"SShield on this site"; tracking protection as a quiet row; Firefox's "If something looks broken" hint once; and
"SShield settings". Firefox's own tracker count shows only while SShield does not block on the page. Turning the switch off pauses SShield on the site for an
hour and reloads; a notification bar then asks "Is the site working now?". "No, turn SShield back on" turns it on and
reloads, since SShield was not the cause; the bar stays through the reload. While paused, the panel says until when
and offers "Keep SShield off on this site".

**Settings**, Privacy and Security, group "SShield": the on and off checkbox, Standard or Strict, a status row ("Lists
from <date>", with "The last check failed" or "These lists are old" when so), "Check now", and "Sites where SShield is
off", which opens Firefox's permissions dialog filtered to `sadim-shield`. `openPreferences("privacy-sadimShield")`
opens it.

Screenshots, English and Arabic, are in the pull request (the repository keeps images out of git,
`docs/GALLERY.md`). Arabic writes the name as the Latin «SShield» between Unicode isolates, with no translation (owner, 2026-12-11; the
Arabic form is [CONFIRM] with the owner), and «التتبع» for tracking, and the layout mirrors right to left.

No shield in the address bar, no count badge, no animation beyond Firefox's own panel opening, Saqr Icons only.

### 7.1 The new tab's count

The new tab's SShield card (owner, 2026-12-17; `homepage/`, `sadim.home.shield`, on) shows what SShield blocked this
week, or in total: one number for ads and trackers, the line "ads and trackers blocked this week" («الإعلانات والمتتبعات
المحظورة هذا الأسبوع») or "ads and trackers blocked in total" («الإعلانات والمتتبعات المحظورة حتى الآن»), "Dangerous pages stopped: N" only when there were any, and "SShield settings", which opens the group
above. No upsell, no comparison, no zero: with nothing blocked this week the feed sends no count and the card does not
show. It never shows in a private or Tor window. Its switch is in the new tab's customise panel and in Settings, Home
(`patches/0122`), and so is the period, Count: This week or All time (`sadim.home.shield.period`, `week` by default;
owner, 2026-12-17). Digits are Western unless Settings, Regional's digits switch is on.

What is counted (`SadimShieldCount.sys.mjs`, `countable`): each request SShield blocked or replaced with a stand-in,
by the list's category. Ads, trackers and harmful have their own numbers; annoyances and site fixes count as other,
which the card does not show. A rewritten address or an allowed request does not count, and nothing from a private
window (`privateBrowsingId` above 0) or the Tor window (`sadim.tor.window.instance`) is counted.

What is kept: `sadim-shield-count.json` in the profile, `{version: 1, weeks: {"2026-W51": {ads, trackers, harmful,
other}}, total: {ads, trackers, harmful, other}}`: this ISO week and last week, on the device's calendar day, and one
running total since the profile began or was last cleared. No address, site, rule, list or time of day; never sent,
and not in a crash report. The count stays in memory and is written about once a minute (`FLUSH_MS`) and at
shutdown, one write after another (`#write`), so a crash can lose up to a minute of it. A total lower than the kept
weeks' sum is raised to it (`parseRecord`); a file that fails its checks reads as empty. The file is outside
`sadim-shield/`, so "Reset SShield" and a new list do not clear it. Turning the card off hides it.

Clearing history clears it (owner, 2026-12-17). Clear browsing data and Settings' "Delete history when Sadim closes"
have a "SShield's blocked count" box («عدد ما أوقفه SShield»), ticked by default
(`privacy.clearHistory.sadimShieldCount`, `privacy.clearOnShutdown_v2.sadimShieldCount`), so a user can keep the count
by unticking it; clearing only site data and cache never touches it (`patches/0163`, Firefox's `Sanitizer` item
`sadimShieldCount`). Everything clears the file's weeks and total; a time range (the last hour, today) clears this
week, and last week too when the range starts before this Monday, and takes those weeks off the total, never below
zero (`clearRange`), because the count keeps no time of day to clear more exactly. UNVERIFIED in a build.

With the key pinned, a build installs the live lists at its first idle check and the card shows once SShield has
blocked something (UNVERIFIED in a build of this copy).

## 8. "SShield updates" feed

`feed.mjs` writes `<server>/updates.json`: the newest 100 published bundles and emergency files, newest first, each
with its serial, date and notes in English and Arabic (`updateNotes`, `emergencyNotes` in `SadimShieldRules.sys.mjs`:
for a bundle, per list, rules added and removed and up to five affected sites; for emergency rules, each reason). The
feed is public and unsigned. The browser never reads it.

The browser keeps its own history in `state.json` (`SadimShield.history()`, newest first): `{kind: "bundle", serial,
issued, notes}`, `{kind: "emergency", serial, issued, notes}` and `{kind: "refused", of, reason}`.

The website page that shows the feed is not in this repository, and which repository will hold it is UNVERIFIED
(section 11).

## 9. Measurements

### 9.1 Engine alone

`rust/core/examples/measure.rs`, release build, on this session's machine (8 vCPU AMD EPYC, Linux), with 9 lists
(6.30 MB of rule text, the Standard lists without the resources) and the 242,945 requests of the request log that
adblock-rust's own benchmarks use (reported provenance; not rechecked). Time per request includes parsing both
addresses, which Gecko does not repeat, so it is an upper bound (verified, measured 2026-12-11; the JSON output is
not committed):

| | Rule texts kept (as shipped) | Not kept |
| --- | --- | --- |
| Build | 189 ms | 134 ms |
| Compiled engine | 14.2 MB | 9.4 MB |
| Process memory after build | +56 MB | +40 MB |
| After all requests | +64 MB | +47 MB |
| Per request, median | 5.73 µs | 5.45 µs |
| p90 / p99 | 10.82 / 21.53 µs | 10.43 / 20.83 µs |
| Cosmetic work for one page | 174 µs | 192 µs |
| Requests blocked | 104,309 (43%) | same |

Sadim keeps the rule texts so the panel can say which list acted and so a page load is stopped only by a harmful
list (section 5.3); that costs about 4.8 MB of engine and 16 MB of process memory. In the browser with the real
10-list bundle the engine reported 14,237,093 bytes, 132,989 indexed rules and 180 resources (verified, SShield's status
read in the benchmark's set-up, section 9.2).

Brave reports 5.7 µs per request on the same request log for EasyList and EasyPrivacy on a 2018 laptop (reported,
Brave blog, 2019-06-26); the figures are not comparable beyond order of magnitude.

### 9.2 Browsers on real sites

Verified: one run of `tests/bench/protection_bench.py` (`tests/bench/PROTECTION.md`), 2026-12-11 14:35 to 15:12
UTC, 2 rounds, 22 of the 50 sites in `tests/bench/sites.json` (12 international, 10 Arabic), no video. Five setups:

- `shield`: a local Sadim build with this branch, SShield at Standard, fed a TEST-signed bundle the script serves.
- `shield-off`: the same build with SShield off (Sadim's defaults: Enhanced Tracking Protection strict).
- `shield-off-ubo`: the same build, SShield off, uBlock Origin with its default lists.
- `esr-ubo`: Firefox ESR 153.9.0esr from Mozilla, uBlock Origin with its default lists.
- `brave`: Brave 1.101.63, Shields at Standard.

Median over sites of each site's median over the two rounds:

| Setup | Load s | Quiet s | Data MB | Requests | Blocked | CPU s | Memory MB | Flagged loads |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| shield | 0.83 | 2.5 | 2.29 | 129 | 10 | 1.99 | 663 | 6 of 44 |
| shield-off | 2.23 | 6.1 | 4.33 | 156 | 8 | 2.72 | 736 | 5 of 44 |
| shield-off-ubo | 1.19 | 4.7 | 1.63 | 87 | 6 | 1.04 | 651 | 9 of 44 |
| esr-ubo | 0.59 | 1.7 | 2.17 | 124 | 6 | 1.65 | 898 | 7 of 44 |
| brave | 0.55 | 1.4 | 2.14 | 128 | 8 | 1.31 | 663 | 6 of 44 |

"Load" is the load event, "quiet" the time until the network went quiet, "blocked" the requests the browser
reported as blocked, "memory" the summed PSS of the browser's processes. A flagged load is an error page, under 500
characters of text, or a challenge page.

What the run shows:

- **SShield against the same build without it** is the clean comparison: same binary, same profile defaults. SShield
  cut the median load time from 2.23 to 0.83 s, data from 4.33 to 2.29 MB, CPU from 2.72 to 1.99 s and memory from
  736 to 663 MB. Pooled over sites, each request SShield blocked saved about 118 ms of load time and 126 KiB of data.
- **No load broke because of SShield.** All 6 of its flagged loads (nytimes, forbes, imdb, alarabiya) were flagged
  in every setup in some round: a challenge page, an "access denied" page or a page that refused this machine.
  uBlock Origin in Sadim had one flag no other setup had (dailymail, almost no text, both rounds).
- **uBlock Origin in the same build blocks more.** On the 18 sites every setup loaded without a flag, it made 109
  requests to SShield's 129 and spent less CPU (1.26 against 1.99 s), at a slower load (1.10 against 0.84 s). The
  lists are nearly the same (section 4.2); Standard lacks Peter Lowe's list until its permission arrives
  (section 11). Other causes are UNVERIFIED and not yet measured: uBlock Origin uncloaks CNAME records on Firefox,
  and runs its own generic hiding and scriptlets in place of SShield's.
- **Against ESR with uBlock Origin and against Brave**, SShield made about as many requests and moved about as much
  data (129 against 124 and 128; 2.29 against 2.17 and 2.14 MB) and used less memory than ESR (663 against 898
  MB, equal to Brave). On the 18 unflagged sites it made fewer requests than both (129 against 136 and 138). It loaded slower (0.83 against 0.59 and 0.55 s) and used more CPU. These two timings do not
  compare builds fairly: the local Sadim build has no profile-guided or link-time optimisation, which Mozilla's
  ESR and Sadim's CI builds have (`mozconfigs/linux-x86_64`).

Limits: one datacenter machine with a US address, Xvfb and no GPU; two rounds, so the run to run spread is wide
(the SShield-off median load moved from 0.86 to 3.36 s between rounds; SShield's from 0.78 to 0.79 s); 22 sites,
not 50; one bundle (section 4's Standard lists at the time of the run). Repeat it on a CI build with PGO and LTO,
on a laptop, before quoting any number in public. The raw `results.json`, `summary.md`, chart and screenshots are
not committed (images stay out of git, `docs/GALLERY.md`).

## 10. Tests and checks

| Check | Runs | Covers |
| --- | --- | --- |
| `cargo test` in `rust/core` | CI (`shield-tests.yml`) and locally | 28 tests: blocking, exceptions, emergency precedence, page loads, stand-ins, `$removeparam` types, hiding, scriptlet scopes, list index, bad input |
| `cargo fmt --check`, `rustfmt --check rust/ffi/src/lib.rs`, `cargo build --examples` | Same | Formatting, the measurement tools build |
| `node --test tests/shield/*.test.mjs` | Same | 47 tests: envelopes and keys, every manifest and emergency check, limits, drop guard, canaries, rollout, notes, procedural selectors, the resources tool, repository rules (prefs, strings in both languages, no competitor names in strings, no pinned key, the TEST key off in releases), the weekly count (what counts, private and Tor windows, ISO weeks across the year's end, only two weeks kept, no zero, the saved file's checks) |
| `tests/shield/smoke.py` | Locally, against a built Sadim | End to end in a real build with a local web and a TEST-signed server: install with no restart, blocking, stand-ins, address cleaning, hiding, scriptlets, page loads, the panel, pause and "Keep off", bundle 2, emergency rules and their withdrawal, three refusals, the history, Settings |
| `scripts/check-patches.py` and the patch dry run | CI (`upstream-check.yml`) and locally | 0160 applies on ESR 153.9.0 with the other patches |
| `tests/bench/protection_bench.py --shield-bundle` | By hand | Section 9.2 |

`smoke.py` needs a Linux build, geckodriver 0.37.1, Node 24, openssl and Xvfb; it does not run in CI yet, because CI
does not build the browser on pull requests that only change SShield's tests.

## 11. Open, for the owner

1. **Lawyer review** of bundling GPL-3.0 and CC BY-SA lists and the GPL-3.0 uBlock Origin resources as data beside an
   MPL-2.0 browser.
2. **Peter Lowe's list, OpenPhish and URLhaus**: ask for permission, or leave them out. URLhaus (abuse.ch) is out since
   2026-12-11 (section 4.3); abuse.ch would have to grant commercial use before it returns.
3. **Disconnect**: Firefox's tracking protection already uses it; adding it to SShield needs its licence for this use.
4. **The website page** that shows the "SShield updates" feed: which repository.
5. **Windows**: compile and run `smoke.py` there.
6. Close the UNVERIFIED items above: CSP against `data:` stand-ins (5.2), origin attributes for containers (5.6),
   the scriptlet timing gap (5.5), isolated-world scriptlets (5.5), and the tracking protection exception side effect
   (5.1).
