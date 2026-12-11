# Release engineering

How a Sadim release gets from a tag to a running browser, what the update server and the website cost on
Cloudflare's free plan, what opens after an update, and what is left for later. Status, 2026-12-11: everything here
is written and tested in CI and locally; nothing is released or deployed. `docs/RELEASING-UPDATES.md` is the
step-by-step for a release, `docs/DEPLOYMENT.md` for the server and site.

The research behind it, with every source and the date it was opened:

- `docs/research/release-engineering/firefox-release.md` [F]: Firefox's stub installer, the page after an update,
  partial MARs, how Zen, Floorp, LibreWolf and Waterfox update, the ESR cadence.
- `docs/research/release-engineering/chromium-release.md` [C]: how Chrome, Edge, Brave, Vivaldi and Opera install,
  update, sign and show what is new, with measured installer sizes.
- `docs/research/release-engineering/user-feedback.md` [U]: 71 user complaints and requests about installers,
  updates, "What's new" pages and download pages, and the 20 rules drawn from them.

## 1. The path of a release

```mermaid
sequenceDiagram
    participant O as Owner
    participant R as release.yml
    participant G as Releases repository
    participant M as main
    participant D as deploy-site.yml
    participant W as sadimbrowser Worker
    participant S as Sadim
    O->>R: push tag v153.10.0-1
    R->>R: build Windows and Linux, sign MARs in the release environment
    R->>G: draft release with installers, MARs, update files, channels.json
    O->>G: publish the draft
    O->>M: pull request with the new channels.json, reviewed and merged
    M->>D: push to main
    D->>W: build site/, test, wrangler deploy
    S->>W: update check
    W-->>S: update.xml
    S->>G: download the complete MAR
    S->>W: after the restart, open the update log (static page)
```

The Worker has no state: `updates/channels.json` is bundled at deploy time, so every change to what is offered is a
reviewed pull request and a deploy. The one exception is the emergency stop (section 4).

## 2. Channels

| Channel | Who | Built by | MAR channel ID | Accepts | Offered |
| --- | --- | --- | --- | --- | --- |
| `dev` | Testers | Pull request and manual builds | `sadim-dev` | `sadim-dev` | Nothing from the server: test builds come from draft releases |
| `beta` | People who want a release early | A `-rc` tag | `sadim-beta` | `sadim-beta`, `sadim-release` | Every candidate, then every release |
| `release` | Everyone | A tag without `-rc` | `sadim-release` | `sadim-release` | Releases, at the channel's `rollout` |

`mozconfigs/common` sets the channel, the MAR channel ID and the accepted IDs from `SADIM_UPDATE_CHANNEL`. A final
release is recorded in both `beta` and `release`, so a beta install moves on to the release and never stays behind.

UNVERIFIED: no build with `--enable-update-channel=beta` has run, and Firefox's code has conditions on the channel
name `beta` that were not reviewed for this. The first release candidate tag is the test; if a `beta` build
misbehaves, rename the channel (`mozconfigs/common`, `updates/channels.json`, `release.yml`) before any install
exists.

## 3. The update server and the website: one Worker on the shared free plan

Owner's decision, 2026-12-11: the update server and the website are one Worker, `sadimbrowser`, on the Cloudflare
account `kimo` (workers.dev subdomain `sqr`), at `https://sadimbrowser.sqr.workers.dev`. The same account runs `wasl`,
`saqrtech` and `icons`, and soon `nour` and `nour-ingest`. All of them share the Workers Free limit.

### What counts

| | Counts toward 100,000 requests a day? | Source |
| --- | --- | --- |
| A request that a static asset answers | No: "Requests to static assets are free and unlimited" | https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/ (opened 2026-12-11) |
| A request that runs the Worker script | Yes; the limit resets at midnight UTC and a Worker over it answers Error 1027 | https://developers.cloudflare.com/workers/platform/limits/#daily-requests (opened 2026-12-11) |

So the website is all static assets, including the two addresses that need a decision: `/` and `/update-log/`
(the page the updater opens) are static pages whose script (`site/assets/route.js`) picks the language and the
release in the browser. The Worker runs only for update checks (`/update/*`) and for paths no asset matches (the 404
page). `saqrtech` shows the effect already: it is served the same way and does not appear in the account's Worker
request counts at all.

### What the account uses today

Worker requests per day on `kimo`, from Cloudflare's GraphQL analytics (`workersInvocationsAdaptive`), read on
2026-12-11:

| Date | 12-05 | 12-06 | 12-07 | 12-08 | 12-09 | 12-10 | 12-11 (part) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Requests | 1,000 | 31,377 | 6,900 | 6,002 | 3,492 | 2,528 | 1,209 |

Almost all of it is `wasl`. The peak day used 31% of the limit.

### What one install costs

From Firefox ESR 153.9.0's source:

- The timer manager fires the update check when `lastUpdateTime + app.update.interval` has passed, per profile
  (`toolkit/components/timermanager/UpdateTimerManager.sys.mjs`, `notify`). Each profile keeps its own last check
  time, so checks are spread over the day by when each install last checked; there is no shared clock to jitter. An
  overdue check runs shortly after start (`app.update.timerFirstInterval`, 30 s, `browser/app/profile/firefox.js:97`).
- Sadim sets `app.update.interval` to 21600 (6 hours, `settings/prefs.js`). On Windows, with
  `app.update.background.allowUpdatesForUnelevatedInstallations` true, the background update task also checks while
  Sadim is closed, every `app.update.background.interval` (25200 s, 7 hours, `firefox.js:181`).
- Each check bypasses every cache (`LOAD_BYPASS_CACHE`, `toolkit/mozapps/update/UpdateService.sys.mjs:5614`), so no
  cache lifetime on the Worker's answer saves a request. The Worker answers `Cache-Control: no-store` because the
  rollout dice are rolled per check.

That is at most 4 Worker requests per install per day, open or closed. Everything else an install fetches from the
`sqr` account is free: the update log, the home page and the assets are static, the MARs and installers come from
GitHub Releases. One more Worker request per update would be a 404, never the update log.

### The budget `[CONFIRM]`

| | Requests a day |
| --- | --- |
| Free limit, whole account | 100,000 |
| Highest day so far (`wasl`, 2026-12-06) | 31,377 |
| Proposed for `sadimbrowser` | 20,000 |
| Installs that fit, at 4 checks a day | 5,000 |
| Installs that fit, at 2 checks a day (12 hour intervals) | 10,000 |

Nour's weather widget is the account's other large client: the new tab asks Nour's `/api/v1/here` while a new tab is
visible, cached 30 minutes (`homepage/`, `.agents/memory/new-tab-hero.md`), so one install that keeps a new tab open
all day can make up to 48 requests to the `nour` Worker. That budget belongs with Nour; it is named here because the
two share one limit.

Levers, in the order to pull them:

1. Watch the account's daily Worker requests (an alert at 70% is being set up on the account).
2. Lengthen the intervals: `app.update.interval` and `app.update.background.interval` to 43200 (12 hours) halves the
   cost per install. A security release then reaches a running install within 12 hours instead of 6, inside the
   two-day promise in `docs/RELEASING.md`.
3. Serve `update.xml` as a static asset per channel and target, built by `deploy-site.yml` from `channels.json`. Update
   checks then cost nothing, but staged rollout goes (Firefox's update URL carries no per-install value to bucket on;
   [C] "What Sadim takes"), and the emergency stop becomes a deploy instead of a dashboard switch.
4. Workers Paid ($5 a month for 10 million requests) is not free and needs the owner.

If the limit is hit anyway: update checks get Error 1027 until midnight UTC, Firefox counts a failed check, and only
after 10 failed checks in a row (`app.update.backgroundMaxErrors`) tells the user to update by hand
(`UpdateService.sys.mjs:3440` to `3456`). At 4 checks a day that takes more than two days of being over the limit.
Static pages keep working throughout.

## 4. Staged rollout and the emergency stop

Each channel in `updates/channels.json` has `rollout` (the share of background checks offered the current release,
rolled per check like Balrog's `backgroundRate`) and `halt`.

- **Raise or lower a rollout, or halt a channel, with review**: Actions, Rollout, Run workflow. It edits
  `channels.json` from the default branch with `scripts/make-update-xml.py rollout` and opens a pull request; merging
  deploys it. Repository Settings, Actions, General, "Allow GitHub Actions to create and approve pull requests" must be
  on for the pull request step (owner, once).
- **Stop now, without a review or a deploy**: in Cloudflare's dashboard, Workers, `sadimbrowser`, Settings,
  Variables, set `SADIM_HALT` to `release` (or `beta,release`, or `all`) and save. Every check on those channels gets
  an empty `<updates/>` within seconds. `wrangler.toml` has `keep_vars = true`, so a later deploy keeps the switch.
  Clear it, and set `halt` in `channels.json` through the Rollout workflow if the stop should last.

User feedback asks for exactly this: a stop that works in minutes, while security releases still go to everyone
quickly ([U] rule 10; Chrome 79 on Android reached about half of devices before it was halted, [U] 2.14).

## 5. The page after an update

What Firefox does (ESR 153.9.0 source, [F] "the page after an update"):

- It opens a page after an update only when the platform version changed (`OVERRIDE_NEW_MSTONE`), once per profile,
  and only for an update the updater applied (a `succeeded` record). A respin with the same version opens nothing, and
  neither does an upgrade made with the full installer.
- The page comes from the update: `update.xml` must carry `actions` containing `showURL` and an `openURL`.
- The client replaces the first `%OLD_VERSION%` in `openURL` with the version the profile last ran. It does not
  replace `%LOCALE%`, so the Worker fills that in for each request.
- It is turned off by `startup.homepage_override_nimbus_disable_wnp`, the `OverridePostUpdatePage` policy, and a
  `browser.startup.homepage_override.mstone` of `ignore`, which the Tor window's profile sets. Sadim keeps
  `startup.homepage_override_url` empty, so nothing opens without `openURL`.

What users said ([U] rules 15 to 17): show it once, after feature releases only, never after a security point
release; make it a short changelog with the security fixes linked, not marketing; any walkthrough has three steps at
most and can be skipped.

What Sadim does:

- `release.yml` adds `openURL` only when the release has published notes, `site/releases/<version>.json` with
  `draft: false`. A release with nothing but Mozilla's security fixes has no notes file and opens nothing. Every
  release still has `detailsURL`, which About links to.
- The address is `https://sadimbrowser.sqr.workers.dev/update-log/?lang=<ar|en-US>&from=<old>&to=<version>`. It is a
  static page; its script goes to `/<lang>/update-log/<version>/?from=<old>`, or to the list of versions when that
  version has no page.
- The release page has the version, the date, a line naming the version the reader came from, a summary, at most
  three steps (`site/lib/releases.mjs`, `MAX_STEPS`) and a link to Mozilla's security advisory for the ESR version.
  With script, the steps show one at a time with Back, Next, the arrow keys and Show all; without script, all steps are
  listed.
- `[CONFIRM]` An off switch in Settings (rule 15) needs a small patch to Settings, Updates; not built. Until then
  `browser.startup.homepage_override.mstone` set to `ignore` in `about:config` turns it off.
- UNVERIFIED: whether the page opens in a window that starts in permanent private browsing mode.

## 6. Installers

Today: the full NSIS installers in English and Arabic and the Windows zip (`build-windows.yml`,
`scripts/make-installers.sh`), the Linux tar.xz (`build-linux.yml`). The website lists each file with its size and
SHA-256, the reader's language first, once a release exists (`site/lib/downloads.mjs`, from the release channel's
`downloads` in `channels.json`).

**No stub installer now** `[CONFIRM]`. Reasons ([F] "What Sadim takes", [C] "What Sadim takes"):

- Mozilla builds no stub for ESR; its configure builds one only for 32-bit nightly, beta and release
  (`browser/moz.configure:34` to `37`), so Sadim would need a 32-bit build or a configure patch.
- Firefox's stub trusts only an Authenticode signer (`CertNameDownload`, `CertIssuerDownload`) and checks no hash.
  Sadim has no code signing certificate yet (M9, SignPath once the repository is public).
- It installs machine-wide with UAC by default and calls product-details.mozilla.org and Mozilla telemetry, all of
  which a fork must change.
- Users' complaints about stubs are about proxies, hangs at 0% and hidden full installers ([U] rules 1 and 2); the full
  installer avoids all three.

The design for later (M9, after signing): a stub of about Firefox's size (508,168 bytes measured for Firefox 162)
that asks the Worker for the full installer's address and SHA-256, downloads it with the system proxy, checks the hash
and Sadim's Authenticode signer, and runs it silently with `/S /INI=`, as Floorp's stub does. On any failure it shows
the reason and a link to the full installer in the same language. No install identifier, no bundled offers ([U] rules
3 to 6).

Measured sizes for comparison ([C], 2026-12-11): online installers Chrome 13.0 MB, Brave 1.28 MB, Edge 1.99 MB, Opera
3.56 MB, Vivaldi none; offline Chrome 175 MB, Brave 176 MB, Edge's MSI 296 MB.

## 7. Partial updates: later

Measured: a partial MAR from 153.8.0 to 153.9.0 for win64 is 14,529,754 bytes, 14.9% of the complete MAR, and took
206 s on 8 vCPU ([F] "maintenance service and partial updates"). Waterfox makes one partial from the previous release
only. Sadim stays on complete MARs until there are users; then one partial from the previous release, served when the
check's build ID is the previous release's.

## 8. Cadence and CI cost

Mozilla ships an ESR point release every two weeks in the current period ([F] "ESR point-release cadence"; ESR
153.10.0 on 2027-01-12 is UNVERIFIED). Sadim ships each within two days (`docs/RELEASING.md`).

A release runs one Windows and one Linux browser build (p50 23 and 37 minutes on 8 vCPU, measured on this repository's
CI in the two weeks to 2026-12-11), the signing job and the Linux update test. Owner's rule, 2026-12-11: never go over
a free tier. So:

- Publish the candidate's draft as the release when nothing changed after the candidate (`docs/RELEASING-UPDATES.md`
  section 5, step 5): one build pair per ESR point release instead of two.
- Browser builds run only on `workflow_dispatch`, pushes to `main` and pull requests labelled `build` (being added to
  the build workflows on the combined branch; `docs/ARCHITECTURE.md` section 11). Stacked pull requests run none.
- Blacksmith gives 3,000 free minutes a month (https://www.blacksmith.sh/pricing, opened 2026-12-11) and has an open
  source programme that supports Zen. `[CONFIRM]` Apply once the repository is public.

## 9. What users said, and where Sadim stands

From [U] "Rules for Sadim":

| Rule | Status |
| --- | --- |
| 1. Full offline installer is a first-class download | Done: the site lists the full installers first; there is no stub |
| 2. A stub uses the system proxy and fails clearly | Deferred with the stub (section 6) |
| 3. Sign everything from the first public build | M9 `[CONFIRM]` (SignPath) |
| 4, 5. No bundles, no identifier in the installer | Done: none in the NSIS installer or on the site |
| 6. Per-user and per-machine are explicit | Per-user today (`docs/INSTALL.md`); MSI not built |
| 7. Never interrupt a session to update | Firefox's behaviour: applied at the next start |
| 8. Users and admins control updates | Firefox's settings and policies |
| 9. Protect the profile; rollbacks are newer build IDs | Done (`docs/RELEASING-UPDATES.md` section 7) |
| 10. Staged rollout, a stop in minutes | Done (section 4) |
| 11. Track every expiry date | `docs/RELEASING-UPDATES.md` section 9 for the MAR keys; an alarm is not built |
| 12. Mozilla's fixes within two days, published | Rule in `docs/RELEASING.md`; the delay is not on the site yet |
| 13. The updater reports its own health | Firefox's About dialog |
| 14. Respect bandwidth | Complete MARs only for now (section 7) |
| 15. What's new once, after feature releases only | Done (section 5); the Settings switch is `[CONFIRM]` |
| 16. A changelog, not marketing | Done: version, steps, the advisory link |
| 17. Three steps at most, skippable | Done: enforced by the site build |
| 18. An update never changes the user's choices | Firefox's behaviour; no Sadim migration changes them |
| 19. Honest download page with checksums | Done: size and SHA-256 per file; no OS-detection pop-ups |
| 20. Clear Linux packaging | The tar.xz self-updates when extracted to a user's folder (`docs/INSTALL.md`) |

## 10. The website

`site/` builds the website with Node's standard library only (`node site/build.mjs`, output in `site/dist/`, not
committed): the home page, the update log and one page per release, in Arabic and English, light and dark, with
Sadim's colours and faces from `theme/toolkit/themes/shared/sadim/`, no third-party request, and a content security
policy that allows only the site's own files. `site/tests/` checks the pages, both languages' strings, the release
notes, the downloads and the routing. `deploy-site.yml` deploys it with the Worker (`docs/DEPLOYMENT.md`).

## 11. UNVERIFIED and open

- A build on the `beta` update channel (section 2).
- ESR 153.10.0's date.
- Whether the post-update page opens in permanent private browsing mode (section 5).
- The Arabic on the website needs a native read `[CONFIRM]`.
- `[CONFIRM]` The 20,000 a day budget for `sadimbrowser` (section 3).
- `[CONFIRM]` No stub until signing (section 6).
- `[CONFIRM]` Where the MARs and installers live: `RELEASES_REPO`, a public repository with a `main` branch, or this
  repository once it is public (`docs/RELEASING-UPDATES.md` section 10).
