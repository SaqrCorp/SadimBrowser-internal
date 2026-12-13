# SadimBrowser: handover audit

Date: 13 December 2026, at `main` `da6cc33`. Pull requests from this audit: SaqrCorp/SadimBrowser#58 (move internal
notes) and #59 (cleanup).

## What it is

Sadim is Saqr Tech's web browser: Firefox ESR (version in `upstream.txt`) plus the patches, branding, preferences,
strings, theme and components in this repository. Built in: SShield (content and dangerous-site blocker, its code
synced from SaqrCorp/SShield-Extended into `shield/` and `components/sadimshield/rust/core`), the Wasl panel
(`extensions/wasl/`, a built-in WebExtension), Nour as the default search engine, a new tab with picture, clock and
weather (`homepage/`), two tab layouts (`tabs/`), a Private window with Tor (`components/tor/`), a VPN handler
(`vpn/`), the Arc importer (`arcimport/`). A Cloudflare Worker (`worker/`) serves the website (`site/`), takes
opt-in crash summaries and holds the paid-features waitlist that Wasl mails from.

## Stack

- Build: Mozilla's `./mach` on Linux, Windows cross-compiled; `scripts/apply.sh` turns a verified Firefox source
  tree into Sadim's. Bash and Python 3 (standard library, pinned wheels with hashes for the art and MAR tools).
- Browser code: Gecko chrome JavaScript (`*.sys.mjs`), CSS, Fluent; one C++ service and two Rust crates for SShield.
- Tests: Node 24's own runner, Python unittest, cargo test. No npm dependencies outside `shield/crawler`.
- CI: GitHub Actions on free `ubuntu-24.04` (the repository is public). A pull request builds the browser only with
  the `build` label. A repository variable `SADIM_RUNNER=blacksmith` would move builds to paid Blacksmith runners.
- Hosting: Cloudflare Workers (account subdomain `sqr`), D1 database `sadim-crashes`.

## How to run

See the README ("Build from source", "Test") and `docs/ENGINEERING.md`. A build needs Linux, about 40 GB and a few
hours; most checks need no build. Releasing: `docs/RELEASING.md`, `docs/RELEASING-UPDATES.md`; website:
`docs/DEPLOYMENT.md`.

## State

- Beta `153.9.0.1b1` is published; release signing waits on the owner (`SADIM_RELEASE_ENV_PROTECTED`, MAR keys),
  Windows Authenticode waits on SignPath (draft policy in #57).
- SShield's signing key is pinned and lists publish every six hours from this repository until publishing moves to
  SShield-Extended.
- The code is careful: every download is signature- or hash-checked, workflows are pinned by commit with
  `permissions: {}`, the Wasl add-on accepts only its own panel and never sees an unattached page, no
  `innerHTML` or `eval` in the browser code. Tests are many and specific.
- Risks: the patch set is 90 patches, each a cost on every ESR rebase (ESR 175 move due by 2027-09-21); much of the
  knowledge sits in comments that cite internal notes and dated owner decisions.

## Markdown triage

Moved to `md-archive/SadimBrowser/` (15 files, removed from the repository in #58): `docs/ARCHITECTURE.md`,
`docs/design/IDENTITY.md`, `docs/design/REDESIGN.md`, `docs/SHIELD-DETECTION.md` (its live copy is
`docs/DETECTION.md` in SShield-Extended), and 11 of 12 files in `docs/research/`. Originals of the four docs rewritten
in place are archived too: `docs/ENGINEERING.md`, `docs/RELEASING.md`, `docs/DESIGN.md`, `docs/SHIELD.md`.

Kept because code, tests or the site read them: `docs/DEPENDENCIES.md` (`tests/shield/crawler.test.mjs`),
`docs/NETWORK.md` and `docs/PERFORMANCE.md` (linked from the website), `docs/PRIVACY.md` (cited by the Worker and the
site), `docs/SHIELD.md` (scanned by `tests/shield/repo.test.mjs`, cited in workflow errors), `patches/README.md`
(`scripts/check-patches.py`), `.github/*.md` (issue templates, CODEOWNERS, the README's signing policy).

Wanted to move but left: `docs/RELEASE_ENGINEERING.md` (a design and research record that names the private
repository), `docs/research/installer.md`, `docs/INSTALL.md`, `docs/PRIVACY.md`, because open PR #57 changes them.

## Findings

### High

None found.

### Medium

1. OPEN. `worker/src/crash.js:22` and `:116`: the crash intake caps each stack at 1,000 counts a day, but a client
   posting a different made-up stack each time writes one D1 row per post with no other limit, so anyone can use up
   D1's free daily writes (100,000 rows) and stop the waitlist and crash intake for the day. The body is also read
   whole before its size is checked when no Content-Length is sent. Suggested fix: a Workers Rate Limiting binding
   (or the waitlist's per-isolate counter) on `/crash/submit`, a daily cap on new rows per day
   (`SELECT COUNT(*) ... WHERE day = ?` is cheap, the primary key starts with `day`), and a streamed read capped at
   `MAX_BODY`. #59 corrects the comment that claimed the cap protected D1.
2. OPEN. `components/sadimshield/SadimShield.sys.mjs:85`: dev and beta builds accept bundles signed with the public
   TEST key whenever `sadim.shield.testKey` is true. That pref is a normal default (`settings/prefs.js:374`), so
   anything that can write a profile's prefs can point SShield at its own server and inject scriptlets into every
   page, which locked add-on signing otherwise prevents. Beta is now published. Suggested fix: accept the TEST key
   only on the `test` channel (pull request builds), or lock the pref false outside it; update the regex in
   `tests/shield/repo.test.mjs` "a release build never accepts the TEST key".

### Low

3. FIXED (#59). `homepage/lib/SadimHomeFeed.sys.mjs:666`: a failed news fetch did not record the attempt, so with
   news on and Nour unreachable every new tab (preloaded ones included) asked again. It now waits 30 minutes, as a
   success and the weather do. No Node harness exists for the feed, so no unit test.
4. FIXED (#59). `scripts/make-mar-keys.sh:22` named `tests/update/replace_certs.py`, which no longer exists; the
   helper is `replace_certs` in `tests/update/updatetools.py`.
5. FIXED (#59). `components/sadimshield/SadimShieldBundle.sys.mjs:111` said no key was pinned; one is.
6. FIXED (#59). `.gitignore` did not cover the benchmark's downloaded geckodriver and chromedriver
   (`docs/ENGINEERING.md` tells people to unpack them into `tests/bench/`) or `tests/bench/out/`.
7. FIXED (#58). Code and docs cited files that were already gone (`AGENTS.md`, `CHANGELOG.md`, `.agents/memory/`,
   `docs/AUDIT-2026-12.md`, `docs/MONETIZATION.md`, `docs/design/SYSTEM.md`, ...) or that moved; `scripts/check-tor.sh`
   told people to record changes in a `CHANGELOG.md` the repository does not have. Citations now name the note in
   words ("the internal tor-window notes") and no longer give the private repository's name.
8. FIXED (#58). `docs/ENGINEERING.md` described Blacksmith runners and builds on every pull request; it now
   describes GitHub runners, the `build` label and the tests by workflow. `docs/DESIGN.md` contradicted the code on
   shapes (no pills, while `tokens.css` sets pill buttons); rewritten to match.
9. FIXED (#58). `tests/shield/crawler.test.mjs` checked sentences in `docs/SHIELD-DETECTION.md`, a stale copy of
   SShield-Extended's design document; the doc-agreement checks are gone, the code checks stay. That agreement is
   SShield-Extended's to test.
10. OPEN. `worker/src/waitlist.js:63`: the join limit (5 an hour) is per isolate and in memory, so it is weaker than
    it reads; `UNIQUE(email, feature)` keeps repeats from adding rows. Acceptable for a waitlist; a Rate Limiting
    binding per minute would add a floor.
11. OPEN. `tests/security/test_security.py:644` asserts a comment string in `release.yml` (now
    "internal audit notes S1"). A wording change in the comment fails a security test. Suggested fix: assert the
    condition only.
12. OPEN. `scripts/check-patches.py:26`: the `---`/`+++` header regex also matches body lines that start with
    `--- ` (a removed line beginning `-- `), which would be misreported as a bad path. Harmless today; anchor on
    `diff --git` blocks if it ever fires.
13. OPEN. Patch files keep comments that cite moved notes (`patches/0024`, `0141`, `0190`, `0193`); changing a
    patch to edit a comment was out of scope. Refresh them on the next rebase.
14. OPEN. About 100 files carry dated decision history in comments ("owner, 2026-12-11; ...", "round 3"). They read
    as provenance, not reasons. Trim when a file is next touched; no bulk rewrite was done.
15. OPEN. `docs/SECURITY.md` findings table still describes Blacksmith cache scoping (M6) and other pre-move details,
    and its intro cites internal research. Review it with the next security pass.
16. OPEN. Files in #57 (`docs/RELEASE_ENGINEERING.md`, `docs/INSTALL.md`, `docs/research/installer.md`,
    `packaging/windows/installer/sadim-window.nsh`, `site/tests/build.test.mjs`) still cite
    `docs/design/REDESIGN.md`, now moved, and `docs/RELEASE_ENGINEERING.md` names the private repository. Fix after
    #57 merges, or move `docs/RELEASE_ENGINEERING.md` to the archive then.
17. OPEN. `extensions/wasl/extension/background.js:282`: the limit message says "Six steps" while the number is
    `APP_TOOL_LIMITS.steps`; the localised message says six too. Change both if the limit changes.

### Not audited in depth

The VPN kill switch (`vpn/SadimVPN.sys.mjs`), the Tor process and control port (`components/tor/modules/`), the
SShield C++ and Rust code, and the patches themselves were read only for structure. Their tests exist; a focused
review is worth doing before a stable release.

## Domain and launch

Added 2026-12-13 with SaqrCorp/SadimBrowser#64. Kept off the files open release PRs touch (#57, #60, #61, #62, #63).

- One place: `launch/hosts.json` (`hosts.site`, `crash`, `nour`, `wasl`, `shield`, `shieldReport`, `icons`,
  `contact`, `operator` EN and AR, `operatorPlaces`, `watch`, `allowed`, `skip`). The hosts are baked into prefs,
  `mozconfigs/common`, `search/nour.json`, the add-on, the site and generated icon headers, so
  `scripts/launch-hosts.py check` (run by `security.yml`) fails on an undeclared host and `rewrite --to NEW.json`
  rewrites every literal on domain day.
- Legal: `.github/GOVERNANCE.md` and `extensions/wasl/NOTICE` now say "Saqr Tech"; patch 0141's comment no longer
  names the archive repository. Brand vendor, installer `CompanyName` and copyright already said "Saqr Tech".
- Domain day: custom domains `sadim.DOMAIN` (`sadimbrowser`) and `icons.DOMAIN` (no SShield custom domains, see the
  DECIDED line); change SShield-Extended first and sync; `rewrite --dry-run`, `rewrite`,
  `check`; hand edits it lists (`newtab/tippytop/sites.json`, SECURITY.md); ship dev, beta, release; Search Console;
  SignPath application.
- Why old hosts stay: installed builds call the crash URL (sadimbrowser.sqr.workers.dev `/crash/submit`), Nour's
  search, suggestion, weather and news URLs, Wasl's URL and the SShield list URL compiled into them. Updates read
  github.com, so updates keep flowing and carry the new hosts. Keep `workers_dev = true` on every Worker for good:
  with no telemetry there is no way to know when old builds are gone.
- OPEN. `docs/RELEASE_ENGINEERING.md` lines 14 to 20 still name the archive repository in this public repository;
  left because open PR #57 touches the file. Fix after #57 merges.
- OPEN. A site redirect and `security.txt` need `worker/wrangler.toml` (`run_worker_first`) and `site/build.mjs`,
  both in open PRs; written up in the runbook. `run_worker_first` makes every page view count on kimo's 100,000 a
  day.
- OPEN. SignPath's certificate names "SignPath Foundation" as the Windows publisher, not the operator.
- OPEN. `shield/*` is a synced copy of SShield-Extended: change hosts there first.
- DECIDED 2026-12-13 (owner). `hosts.nour`, `hosts.shield` and `hosts.shieldReport` stay on workers.dev for good: Nour and SShield stay
  on their own accounts behind free redirects (`nour.DOMAIN`, `sshield.DOMAIN`) that builds never use.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
