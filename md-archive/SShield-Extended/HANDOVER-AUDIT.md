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
