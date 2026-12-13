# SShield-Extended: handover audit (13 December 2026)

## Summary for an engineer

SShield is a content blocker: list tools in Node (`tools/`, `lib/`), a Rust engine (`engine/`), a crawler and its
Cloudflare Worker, and the product page with a waitlist Worker (`site/`). Start with `README.md`, then
`docs/SHIELD.md` (bundle format, signing, publishing setup in section 11) and `docs/DETECTION.md` (crawler).

The code is in good shape: small modules with no packages at the root, tests for nearly every tool, workflows pinned
by commit with `permissions: {}`. The main risks are operational, not code: publishing still runs from the browser
repository because the signing key secret here is malformed, and the waitlist depends on Wasl serving its key.

Audited in depth: `tools/*.mjs`, `site/` (build, stats, worker), `test/`. Read lightly: `lib/`, workflows. Not
audited: `engine/` (Rust), `crawler/`, `crawler-worker/` beyond their entry points.

Pull requests: Markdown move #14 (https://github.com/SaqrCorp/SShield-Extended/pull/14), cleanup #15
(https://github.com/SaqrCorp/SShield-Extended/pull/15).

## Findings

### High

1. **Publishing from this repository fails at signing.** OPEN. `SADIM_SHIELD_SIGNING_KEY` here does not decode as a
   PEM key (runs 49017978566 and 49115982897). The live lists come from the browser repository's copy of the
   workflows. Fix: the owner re-sets the secret from the key file (`docs/SHIELD.md` section 11.1, step 1), then
   follows the rest of 11.1. `tools/sign.mjs` now says what is wrong with a key without printing it.

### Medium

2. **Scriptlets with a missing helper two levels down were shipped.** FIXED (#15). `tools/resources.mjs:83` filtered
   dependencies once, so a scriptlet whose helper needed a dropped (isolated-world) helper stayed in the resources
   file and could never run. Now repeats until stable; test in `test/resources.test.mjs`.
3. **Tools did nothing when run from a path with a space or other escaped character.** FIXED (#15). Nine tools and
   three crawler scripts compared `import.meta.url` with a hand-built `file://` string, so `main` silently never ran.
   Now `process.argv[1] === fileURLToPath(import.meta.url)` (for example `tools/build.mjs:281`).
4. **Waitlist confirms on GET.** OPEN. `site/worker/waitlist.mjs:238` confirms every unconfirmed row of an email on a
   plain GET, so a mail scanner that opens links confirms a sign-up nobody made. Leave already asks first. Suggested
   fix: GET shows a Confirm button that POSTs the token, as `handleLeave` does (a behaviour change, so left for the
   owner).
5. **docs/SHIELD.md describes the browser client.** OPEN. Most of it is the browser-side design (patches,
   `SadimShield*.sys.mjs`, Settings) moved from the browser repository. #14 trimmed internal history, fixed the
   engine paths, rewrote sections 2, 10 and 11 and says which paths are the browser's. Suggested: split it into a
   short "bundle format and publishing" doc here and leave the client design in the browser repository.

### Low

6. **Emergency entry with neither rule nor dangerous crashed with a TypeError.** FIXED (#15). `tools/emergency.mjs:47`
   now names the entry; test in `test/dangerous.test.mjs`.
7. **Page build could hang on a stalled manifest server.** FIXED (#15). `site/stats.mjs:39` now times out after 30 s
   and builds without numbers.
8. **Dead and duplicate code.** FIXED (#15). Unused `export { esc, icon }` in `site/build.mjs`; `crawlerHost` in
   `tools/cloudflare.mjs` parsed `server.json` again instead of `readServer()`.
9. **Stale or misleading comments and docs.** FIXED (#15). `lib/rules.mjs` said `PINNED_KEYS` was empty;
   `docs/DETECTION.md` said the crawler list was not wired into `shield-publish.yml` (it is, in the `crawler` job);
   a test comment pointed at internal agent instructions; workflow comments addressed "the owner".
10. **.gitignore gap.** FIXED (#15). The working folders the README and workflow use (`lists/`, `bundle/`,
    `previous/`) are ignored at the root.
11. **Whole response read before the size check.** OPEN. `tools/fetch.mjs:77` reads a list fully, then compares with
    the limit; `site/worker/waitlist.mjs:468` reads an API body before checking the signature. Both are bounded by the
    platforms in practice. Suggested: stop reading past the limit.
12. **State pages return 200 when the asset is missing.** OPEN. `site/worker/waitlist.mjs:218` passes the asset's body
    through with status 200 whatever the asset answered. Suggested: return 503 when `asset.ok` is false.
13. **Turnstile lookup reads 50 widgets.** OPEN. `tools/cloudflare.mjs:120`; on an account with more, the crawler
    deploy could create a duplicate widget. Suggested: page through, or match by name.
14. **No test for `tools/check-live.mjs`.** OPEN. `listLive` is exported but untested. Suggested: tests like
    `test/publish.test.mjs` with a fake reader.
15. **lib/rules.mjs has a twin in the browser.** OPEN. The browser's `SadimShieldRules.sys.mjs` is the same module;
    nothing here checks they stay in step. Suggested: the browser's sync script compares hashes at the pinned commit.
16. **adblock 0.12.1, 0.13.2 is out.** OPEN (dependency change, out of scope; `docs/ROADMAP.md`).

## For the owner

- Re-set `SADIM_SHIELD_SIGNING_KEY` and run the cutover in `docs/SHIELD.md` section 11.1.
- Delete the unused `WAITLIST_READ_TOKEN` secret from the repository and the `secure` Worker if it was set.
- Waitlist emails start only once Wasl serves `/.well-known/saqr-waitlist-key` and runs its sender.
- `TRADEMARK.md` and `COMMERCIAL.md` are drafts awaiting legal review; Phishing.Database's upstream feeds are not
  all named; the GPL-3.0 and CC BY-SA lists beside an MPL-2.0 client need a lawyer's reading.
- Decide on finding 4 (confirm by button).

## Domain and launch

Added 2026-12-13 with SaqrCorp/SShield-Extended#16. Workers on two accounts: `sadim-shield` and
`sadim-shield-crawler` on kimo, `secure` and a second `sadim-shield-crawler` on the SShield account.

- One place: `server.json` (deploy targets `server`, `reportURL`, `site`; `wasl`, `company`, `nour`, `contact`,
  `operator` EN and AR; `canonical.site`, `canonical.server`, `canonical.reportURL`, empty today), read by
  `lib/hosts.mjs`. `test/hosts.test.mjs` keeps the `wrangler.toml` routes and `run_worker_first` in step with the
  canonical values.
- Legal: `NOTICE` reads "Copyright 2026 Saqr Tech."; the page footer reads the operator value. A new test fails on
  registered-entity wording (English and Arabic names, LLC, Ltd, S.A.E, commercial register).
- SUPERSEDED plan (see the DECIDED line below). Domain day: recommended first, as its own PR, move the SShield account's Workers and the waitlist rows to kimo
  (`node tools/set-host.mjs sqr`, switch account variables, deploy, copy rows, redirect-only Worker on the old page
  host, delete the duplicate crawler and its widget); then add `DOMAIN` to the allowlists, routes `shield.DOMAIN`,
  `sshield.DOMAIN`, `shield-report.DOMAIN`, Turnstile hostname; then set the canonical values and the Markdown
  literals; then Sadim's prefs and `shield/server.json`, Wasl's waitlist origin and family link.
- Secrets and variables: `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`, `TURNSTILE_SECRET_KEY`,
  `SHIELD_TURNSTILE_SITE_KEY`, `SHIELD_CRAWLER_ENABLED`, `SHIELD_PUBLISH_ENABLED`. Unchanged: `SHIELD_CRAWLER_TOKEN`,
  `SADIM_SHIELD_SIGNING_KEY`.
- SUPERSEDED. Which account holds the zone and whether the SShield account's Workers move (a), get a proxy (b,
  unsupported: it breaks Origin and Turnstile hostname checks) or a second domain (c).
- OPEN. `sadim-shield-crawler.*.workers.dev` is not in `allowlist.txt`, so a dangerous list could block it; fixing it
  changes a bundle (`node tools/brands.mjs`).
- OPEN. Waitlist emails sent in the last 12 months link to secure.sshield.workers.dev; after the move a one-click
  unsubscribe gets a 308, and whether mail clients follow it is unverified.
- OPEN. kimo's 5 Cron Triggers and Browser Run minutes are shared with Wasl and the other Workers.
- OPEN. Store trader details must be the operator's real ones if SShield ever ships as an extension.
- DECIDED 2026-12-13 (owner). SShield stays on its own accounts as today ("use whats easier"): no move to kimo, no custom domains
  or routes, `canonical.*` stays empty, Turnstile and account variables unchanged. `sshield.DOMAIN` is a free Single
  Redirect on kimo's zone to secure.sshield.workers.dev; lists and the report form keep their workers.dev URLs.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
