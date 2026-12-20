# AGENTS.md: SadimBrowser

Entry point for coding agents (and humans) working in this repository. Read it
before changing anything. Then read
[SAQR_AGENT_INSTRUCTIONS.md](SAQR_AGENT_INSTRUCTIONS.md) (the Saqr Tech brand,
voice, UI and engineering rules every repository follows),
[brand/SAQR_TECH.md](brand/SAQR_TECH.md) (who Saqr Tech is; wins on conflict)
and [.agents/memory/](.agents/memory/MEMORY.md).

This file is a map and a contract, not a mirror of the code. It follows the
template in SAQR_AGENT_INSTRUCTIONS.md §7.2. Update it in the same commit as
every change (section 8).

## 1. 30-second summary

Sadim (سديم, "nebula") is Saqr Tech's planned web browser, with Wasl (وصل) as its built-in assistant and Nour
(نور, "light", `SaqrCorp/NourSearch`) as its search engine. The owner's words (2026-12-08): "the other projects is
Sadim Browser and its search engine Nour (with ai powered assistant by wasl)".

Status: **M1 in progress; nothing is released.** Sadim is a Firefox fork on Mozilla's Gecko engine with an add-ons
store (decided 2026-12-10, replacing Tauri on the system WebView decided 2026-12-09;
`.agents/memory/engine-gecko-fork.md`). CI builds it from the signed Firefox ESR 153.9.0 source on GitHub-hosted
runners: Windows x64 cross-compiled with English and Arabic installers, and Linux x64 (PGO and LTO in releases only). Each pull
request's packages go on a draft release. Pull requests #13 to #30 were combined into one branch on 2026-12-11
(`CHANGELOG.md`). The combined code carries the Wasl panel as a built-in add-on, Nour as the default search engine,
the new tab's home page, two tab layouts (horizontal by default, the Arc-style sidebar on glass one switch away; the
Rooms redesign, solid by default, Karim's pick of 2026-12-19, is built in public SaqrCorp/SadimBrowser #137 and not
here yet), the Arc importer, the Private window with Tor, a VPN handler for the user's own WireGuard or proxy, the site panel and
privacy defaults, the memory and energy savers, SShield (the built-in content blocker, its signed lists live on `sadim-shield.sqr.workers.dev`), address bar actions and Hijri dates, international defaults with
optional regional features, the sponsored shortcut (built and off), first run, installers and the updater (no
signing keys yet). Still proposed, `[CONFIRM]`: a Sadim add-ons catalogue in Arabic and English over
addons.mozilla.org's API (`docs/ARCHITECTURE.md`). The English spelling is Sadim (decided 2026-12-09) and the licence
is MPL-2.0 (decided 2026-12-09, `LICENSE`), the same licence as Firefox.

## 2. Fast facts

| | |
| --- | --- |
| Package manager | No npm dependencies: Node 24 runs the JavaScript tests with its own test runner (`extensions/wasl/package.json` and `worker/package.json` list none). Python 3 scripts use the standard library or pinned packages in `.venv` (`scripts/requirements.txt`, `scripts/requirements-updates.txt`, `tests/bench/requirements.txt`). Firefox builds with `./mach`. `[CONFIRM]` Proposed: npm 11 workspaces for the add-ons catalogue, as Wasl |
| Dev / build | Builds run in CI only; the owner's computer (8 GB RAM, no GPU) builds nothing. On a Linux machine with about 40 GB free: `scripts/fetch-source.sh engine`, `scripts/fetch-l10n.sh engine ar`, `scripts/apply.sh engine linux-x86_64` (or `windows-x86_64`), then `./mach configure`, `./mach build` and `./mach package` in `engine/` (`docs/ENGINEERING.md`). Checks without a build: `scripts/check-patches.py`, and `scripts/rebase.sh "$(cat upstream.txt)"` (dry-runs every patch and overlay on the pinned source) |
| Test | `python3 -m unittest discover -s tests/security`; `python3 -m unittest discover -s tests/rebase`; `node --test tests/*.test.mjs` in `extensions/wasl/`; `node --test homepage/tests/*.test.mjs` (a bare directory argument fails); `node --test sponsored/tests/*.test.mjs`; `node --test tests/shield/*.test.mjs` and `cargo test` in `components/sadimshield/rust/core`; `tests/update/` (Python unittest and the Worker's `node --test`); `node --test tabs/tests/*.test.mjs`, `features/tests/`, `tests/vpn/`, `tests/performance/rules.test.mjs`, `components/tor/tests/`, `arcimport/tests/` and `node tests/arabizi/run.mjs` (not in CI). Built-browser checks: `tests/shield/smoke.py`, `tabs/tests/check_browser.py`, `tests/performance/test_performance.py`, `tests/privacy/site_panel.py`, `tests/update/apply_update.py`. Benchmarks: `tests/bench/` |
| Lint | `scripts/check-names.sh`, shellcheck and actionlint in `security.yml`; no JavaScript or Python linter |
| Deploy | Firefox's updater on the `test` (pull request and hand builds, never updated), `dev`, `beta` and `release` channels, from static update files on this repository's `updates` prerelease (`patches/0030`), written by `publish-updates.yml` from `updates/channels.json` and by `release.yml` for dev; MARs signed by Sadim's key in `release.yml`, which runs by hand on `main` with a channel and signs only once the owner sets `SADIM_RELEASE_ENV_PROTECTED` (`docs/AUDIT-2026-12.md` S1). Versions from `version.txt` (`153.9.0.1`) by `scripts/sadim-version.py` (`docs/RELEASE_ENGINEERING.md`, `docs/RELEASING-UPDATES.md`, `docs/RELEASING.md`). The Worker `sadimbrowser` at `sadimbrowser.sqr.workers.dev` serves the website (`site/`) as static assets and takes opt-in crash summaries; `deploy-site.yml` deploys it from `main` once `DEPLOY_ENABLED` is set (`docs/DEPLOYMENT.md`). SadimBrowser #94 (open) moves it to `sadim.saqrcorp.tech`, with Wasl, Saqr ID and the icons on `wasl.`, `id.` and `icons.saqrcorp.tech`; every host is in `launch/hosts.json`, and Nour's browser calls stay on `search.nourengine.workers.dev` (SadimBrowser `docs/research/2026-12-15-audit-second-pass.md` section 3, #99). Nothing released or deployed: the keys, the protected `release` environment, the Cloudflare token, the D1 database and Sadim's own Safe Browsing key wait on the owner `[CONFIRM]` |
| CI | `build-windows.yml` and `build-linux.yml`: on a pull request that changes anything but documentation only while it carries the `build` label (add it to request a build; each push with it on builds again), on a push to `main`, by hand (Actions, Run workflow, with sccache `on`, `cold` or `off`), or called by `release.yml`. They put the Windows zip and the English and Arabic installers, or the Linux tar.xz, on the branch's draft release, and make an unsigned complete MAR. `security.yml` runs the static security checks in about a minute; `addon-tests.yml`, `home-tests.yml`, `sponsored-tests.yml` (about half a minute), `shield-tests.yml` (about two minutes) and `updates.yml` run their folder's tests; `upstream-check.yml` runs daily and on patch changes; `release.yml` (by hand, on `main`, channel `dev`, `beta` or `release`) builds with PGO and LTO and no build cache, signs and stages a release; `publish-updates.yml` writes the update files on each merge that changes `updates/channels.json`, or empties a channel's at once (by hand, `halt`); `deploy-site.yml` deploys the website and crash intake from `main`; `crash-summary.yml` commits the daily crash record once enabled; `delete-draft.yml` deletes a closed pull request's draft. The browser builds run on Blacksmith (owner, 2026-12-17: "Build here in blacksmith instead"; `.agents/memory/github-runners.md`, reversing 2026-12-11): `build-linux.yml` and `build-windows.yml` on `blacksmith-8vcpu-ubuntu-2404`, and `Generated files`, `publish-draft.yml`, `delete-draft.yml` and `release.yml`'s jobs on `blacksmith-4vcpu-ubuntu-2404` (the beta's Windows update test on `blacksmith-4vcpu-windows-2025`), in SaqrCorp/SadimBrowser and SaqrCorp/SadimBrowser-internal alike, because GitHub's billing block stops every GitHub-hosted job in the private repository; the labels are listed in `.github/actionlint.yaml`. Actions are pinned by commit. The browser builds add a 16 GB swap file, record peak memory and take a `jobs` input (run by hand) that caps compile parallelism; their caches go in the 10 GB per-repository Actions cache, which Blacksmith's colocated cache serves; a pull request from a fork never builds (`docs/ARCHITECTURE.md` section 11). The light checks stay on GitHub's free `ubuntu-24.04`, and in SadimBrowser-internal they are skipped since 2026-12-15 (`if: github.repository == 'SaqrCorp/SadimBrowser'`, joined to a job's own condition with `&&`), because this repository is private and GitHub minutes are limited (GitHub Free: 2,000 private Linux minutes a month for the whole org). `build-windows.yml`'s `Generated files` job runs on every push in both repositories: `tests/security` (`test_cheap_checks_run_without_the_label`) keeps it free of any `if:` (section 7) |
| Licence | Mozilla Public License 2.0 (`LICENSE`, decided 2026-12-09). The repository is public since 2026-12-11 (owner's decision). An OSI licence makes free Windows signing through SignPath possible once there is a release (`docs/RESEARCH.md` section 4). `extensions/wasl/` is Apache-2.0 with its `NOTICE` |
| Branches | `main`; feature branches `<github-login>/<slug>` |

## 3. Repository map

| Path | Purpose | Contract |
| --- | --- | --- |
| `AGENTS.md` | This map | Update with every change |
| `README.md` | What Sadim is, in Arabic and English, and the Installation table of packages | Keep the table in step with `docs/INSTALL.md` |
| `CLAUDE.md` | Points agents that read `CLAUDE.md` here | Keep it a pointer |
| `CHANGELOG.md` | Every change, one row each | Append a row with every change |
| `SAQR_AGENT_INSTRUCTIONS.md` | Org-wide brand, voice, UI and engineering rules, copied from SaqrCorp/Wasl | Shared across repositories; change it upstream first |
| `brand/SAQR_TECH.md` | Source of truth for who Saqr Tech is, copied from SaqrCorp/saqrcorp.github.io | Wins on conflict; `[CONFIRM]` items need a founder decision |
| `handover/` | The handover kit for every Saqr Tech project (2026-12-15): `README.md` (start here, order of work, audit findings), `INVENTORY.md` (every account, Worker, database, domain record and outside service with its free limit), `SECRETS.md` (every secret by name, where it lives, rotation), `ACCESS.md` (who holds which login, tokens per job), `MOVE.md` (moving a project to another account, Nour in full), `OWNER-STEPS.md` (what only the owner can do, in order), `RUN-WITHOUT-AGENTS.md` (English and Arabic: what runs by itself, what needs a person, the CI runners and GitHub's billing block, changing and rolling back by hand, the monthly checklist). Each product repository's `docs/HANDOVER.md` links here | Names only, never a secret value; replace `[OWNER TO CONFIRM]` with the answer when known; re-read live facts before relying on them |
| `brand/sadim/` | The Sadim mark as standalone SVGs (tiles, mark, white mark, `sadim-mark-plain.svg` in `context-fill`, `sadim-mark-auto.svg` black on light and white on dark by `prefers-color-scheme`), exported from `docs/design/Branding.svg`; `README.md` lists them. The tile is for the operating system's app icon only | Generated by `scripts/make-branding-art.py`; never edit by hand |
| `LICENSE` | The full Mozilla Public License 2.0 text | Unchanged from mozilla.org; new source files may carry the MPL-2.0 header from its Exhibit A |
| `.editorconfig`, `.gitattributes` | Editor settings and line endings | |
| `.gitignore` | Ignores `engine/` (the extracted Firefox tree), `__pycache__/`, `.venv/`, and the Worker's `node_modules/` and `.wrangler/` | |
| `upstream.txt` | The pinned Firefox ESR version (`153.9.0esr`) | Bump only to a version Mozilla has published with signatures |
| `version.txt` | Sadim's core version: the ESR version and Sadim's build number (`153.9.0.1`) | Reset the last number with an ESR bump, raise it for a Sadim change or a rollback; `scripts/sadim-version.py` reads it |
| `.agents/memory/` | Durable decisions that are easy to regress, indexed in `MEMORY.md` | One file per decision; change one only with a new owner decision |
| `.agents/memory/engine-gecko-fork.md` | The engine decision: a Firefox fork on Gecko with an add-ons store (2026-12-10) | Change only with a new owner decision |
| `.agents/memory/saqr-icons.md` | Every interface icon is a Saqr Icons icon (2026-12-10) | Change only with a new owner decision |
| `.agents/memory/assistant-is-wasl.md` | The assistant panel is Wasl, with the Wasl mark from SaqrCorp/Wasl (2026-12-10); the built-in add-on, with Firefox's chatbot entry beside it until Wasl's tab-handoff sign-in lands (2026-12-11); drawn as the sidebar's own pages (SaqrCorp/SadimBrowser #128's answer to the owner's feedback of 2026-12-18) | Change only with a new owner decision |
| `.agents/memory/decisions-2026-12-11.md` | The owner's decisions on the combined pull request: folder icons for sidebar tab groups, tab motion, `--line-strong`, the Arc importer first, the blocker a design only, the name SShield, the benchmark figures | Change only with a new owner decision |
| `.agents/memory/decisions-2026-12-17.md` | The owner's decisions of 2026-12-17 on #74: menus and toolbar panels open in 150 ms with a 4 px move and close at once (instant under reduced motion; `--sadim-dur-menu` in `tokens.css`); tabs above the address bar stay the default; focus mode keeps the address bar at the top, Sadim's own design; SaqrCorp/SadimBrowser #129's answer to the owner's ask of 2026-12-18, "make easy gestures like in zen on compact mode", replaces its opt-in edge with an edge on by default and the top of the window | Change only with a new owner decision |
| `.agents/memory/decisions-2026-12-18.md` | The problems the owner named on 2026-12-18 and SaqrCorp/SadimBrowser #128's answers, which become his decisions when the file merges with or after #128: the Wasl panel and Firefox's other sidebar pages in the sidebar's own look (cards 24 px with 8 px inside, menus and notification bars 12 px; Wasl's gold only on its mark, send, the account and the browse switch), one written "+ New Tab" row as the sidebar's only new tab button with the toolbar's + hidden, spaces from the second space with New space in the menus, new tab cards that never cover the shortcuts; not yet ported here (section 7) | Change only with a new owner decision |
| `.agents/memory/mistakes-we-wont-make.md` | What users hated in other browsers and search engines, and the Sadim rule that avoids each (2026-12-11); items marked new have no enforcing file yet | Change only with a new owner decision and `docs/RESEARCH.md` section 12 |
| `.agents/memory/new-tab-hero.md` | The new tab is Sadim's own: the picture of the day, the plain mark and the search box in the middle; since 2026-12-17 (owner) a bottom row of quiet glass cards (Today, SShield counts only, Where you left off, Headlines from Nour off), each one switch in Customise, no sponsored card; the code still ships the 2026-12-16 panel; the weather is one request to Nour's `/api/v1/here` (2026-12-11); Rooms (Karim, 2026-12-19, `rooms-redesign.md`) makes it a card in the room with one opaque sheet and no search box or mark in the middle, built in public SaqrCorp/SadimBrowser #137, not yet here (section 7) | Change only with a new owner decision |
| `.agents/memory/international-defaults.md` | Defaults are international; regional features (Hijri, prayer times, Ramadan mode, Arabic-Indic digits, Franco-Arabic help, Arabic news, regional tiles) are optional and off (2026-12-11); they live in Settings, Languages, Regional, with no tile in Settings' Built into Sadim (2026-12-18); off everywhere replaced on 2026-12-18 by `regional-by-os-region.md` | Change only with a new owner decision |
| `.agents/memory/regional-by-os-region.md` | Regional features show and turn on only in MENA (the Arab League, Iran and Turkey, without Israel; the same list in all three products), by the system's regional format or the Region choice in Settings, never the IP or the interface language (owner, 2026-12-18); English copy never names Arabic or regional features; digits stay a choice; built in SaqrCorp/SadimBrowser #133, not yet here | Change only with a new owner decision |
| `.agents/memory/sponsored-content.md` | The owner's rules for ads: one signed, contextual sponsored shortcut; nothing about the reader sent (2026-12-10) | Change only with a new owner decision |
| `.agents/memory/two-tab-layouts.md` | Two tab layouts (2026-12-11): horizontal by default, the Arc-style sidebar on glass one switch away (the 2026-12-16 sidebar default withdrawn on 2026-12-17), its glass kept in focus mode (SaqrCorp/SadimBrowser #129's answer to the owner's question of 2026-12-18, "on compact/focus mode why u removed the curved edges glassy?"); the address bar stays in the top toolbar in both; ideas from other browsers are never copied (owner, 2026-12-16); Rooms (Karim, 2026-12-19, `rooms-redesign.md`) draws both in one solid room with no glass by default and the space's chip in both, built in public SaqrCorp/SadimBrowser #137, not yet here (section 7) | Change only with a new owner decision |
| `.agents/memory/focus-mode.md` | One focus mode (owner, 2026-12-17) replacing compact mode: off by default and never offered, Ctrl+Shift+F; the toolbar thins to a 24 px line that keeps the address at the top, the host only at rest, unfolding from it; the pointer at the top of the window, a swipe or Ctrl+Alt+Z grows the frame over the page, and the window's edge brings the sidebar as a rounded glass panel (on, 8 px, 50 ms); a focus button at the toolbar's end (the top, the edge, the glass panel and the button are SaqrCorp/SadimBrowser #129's answers to the owner's problems of 2026-12-18); the tab count opens a tab shelf; a first-use hint once; built in `tabs/SadimFocus.sys.mjs` (2026-12-17), the 2026-12-18 changes in public SadimBrowser #129, except the parts it lists; Rooms (public SaqrCorp/SadimBrowser #137, `rooms-redesign.md`) replaces the glass panel with the solid room and keeps its curved edges | Change only with a new owner decision |
| `.agents/memory/fingerprinting-protection.md` | SShield's "Fingerprinting protection", off by default with browsing unchanged (owner, 2026-12-18), and SaqrCorp/SadimBrowser #131's answers, which become his decisions when the file merges with or after #131: on, it only adds Gecko fingerprinting protection targets, never `privacy.resistFingerprinting` or a target in `NEVER`, so phone or computer, language, time zone, region and country stay real; one per-site off in the site panel, added by #131 answering his request; no connection; not ported here yet (section 7) | Change only with a new owner decision |
| `.agents/memory/motion-graphics.md` | The website's feature scenes are explainer scenes drawn in the page (Karim, 2026-12-19), under the public repository's `docs/design/MOTION-GRAPHICS.md`: inline SVG whose markup is the last frame, played once by `site/assets/motion.js`, no text, mirrored for Arabic, done within 5 s or with a pause control, at most 3,000 B brotli a scene and 2,500 B for the engine, no clip or screenshot in a home scene; a pull request that changes a scene shows its GIFs, MP4 and last frames; built in public SaqrCorp/SadimBrowser #136 | Change only with a new owner decision |
| `.agents/memory/rooms-redesign.md` | The frame is direction B, Rooms, in direction A's ink (Karim, 2026-12-19): one solid ink room with no glass by default, focus mode included (a glass option is its own pull request); the page, the side panel and the tabs sidebar as cards with 14 px corners, 10 px apart; island tabs after the space's chip in both layouts; the host alone in the address field at rest; the main menu on four tiles; the new tab as a card in the room with one opaque sheet and no search box; side panels that resize by keyboard and move on critically damped springs (735 ms in, 368 ms out); what is left for later; built in public SaqrCorp/SadimBrowser #137, not ported here yet (section 7) | Change only with a new owner decision |
| `.agents/memory/update-signing.md` | Updates come only from Sadim's update files on its GitHub Releases, signed with Sadim's keys; keys never in the repository; a rollback is the next build number (2026-12-10, updated 2026-12-11) | Change only with a new owner decision |
| `.agents/memory/updates-2026-12-18.md` | The update problems the owner named on 2026-12-18 and SaqrCorp/SadimBrowser #130's answers, which become his decisions when the file merges with or after #130: partial MARs on beta and release with the complete MAR as fallback; the menu button's dot and "Restart to update" row as soon as an update has downloaded, in `--sadim-accent` with Saqr Icons' `circle-arrow-up`; the menu button as three lines labelled "Menu"; the update log once after every update to a higher version on beta and release, through `/update-log/?to=`, replacing `openURL`, after a release with only Mozilla's security fixes too (#130's choice, `[CONFIRM]`); not yet ported here (section 7) | Change only with a new owner decision |
| `.github/` | Code of conduct, contributing, governance, security, support, CODEOWNERS, issue and pull request templates (from twlm-playground, made general) | Keep links pointing at this repository |
| `.github/workflows/build-windows.yml` | Windows x64 build (cross-compile, sccache, English and Arabic) behind the `build` label on pull requests; never for a pull request from a fork; its `Generated files` job (every push) checks branding art and icons; makes the installers (10% size budget against Mozilla's) and an unsigned MAR; crash report symbols for dev, beta and release; hands them to `publish-draft.yml`; callable by `release.yml`, whose builds use no build cache and get the Safe Browsing key file | Actions pinned by commit; the build on `blacksmith-8vcpu-ubuntu-2404`, `Generated files` on `blacksmith-4vcpu-ubuntu-2404`, in both repositories (section 2, CI); `permissions: {}` |
| `.github/workflows/build-linux.yml` | Linux x64 build (native, sccache; PGO and LTO under Xvfb only with the `optimize` input, which `release.yml` sets; separate `pgo` and `plain` sccache keys; crash report symbols for dev, beta and release), English and Arabic, behind the `build` label on pull requests and never for a fork's; adds the desktop entry and hicolor icons; unsigned MAR; hands the tar.xz to `publish-draft.yml`; callable by `release.yml`, whose builds use no build cache and get the Safe Browsing key file | Actions pinned by commit; the build on `blacksmith-8vcpu-ubuntu-2404`, `Generated files` on `blacksmith-4vcpu-ubuntu-2404`, in both repositories (section 2, CI); `permissions: {}` |
| `.github/workflows/publish-draft.yml` | Puts built packages on the branch's draft release "Test build: `<branch>`" (tag `build-<branch>`); not for forks or release builds | Runs no build code; with `delete-draft.yml` the only writers; no artifacts (storage full); `blacksmith-4vcpu-ubuntu-2404`, in both repositories |
| `.github/workflows/delete-draft.yml` | When a pull request from this repository closes, deletes its draft and the tag if no release uses it (owner's decision, 2026-12-10) | `pull_request_target`, so it runs as on `main`; checks out nothing, uses no action; `contents: write` in its one job only; `blacksmith-4vcpu-ubuntu-2404`, in both repositories |
| `.github/actionlint.yaml` | The Blacksmith runner labels the workflows use, so actionlint knows them | Add a label here with its first `runs-on:`; `tests/security` checks it |
| `.github/workflows/security.yml` | Security checks on pull requests: `tests/security`, `scripts/check-names.sh`, shellcheck, actionlint (pinned by sha256) | `permissions: {}` plus read; `ubuntu-24.04`; no build |
| `.github/workflows/addon-tests.yml` | Runs the Wasl add-on's tests on Node 24 for changes under `extensions/` | Actions pinned by commit; `ubuntu-24.04` |
| `.github/workflows/home-tests.yml` | Runs the home page's tests on Node 24 for changes under `homepage/` | Actions pinned by commit; `ubuntu-24.04` |
| `.github/workflows/sponsored-tests.yml` | The sponsored shortcut's Node tests and the test list's signature, on pull requests that touch them | `ubuntu-24.04`; actions pinned by commit |
| `.github/workflows/updates.yml` | On changes to the update files or `site/`: no private key committed, the certificates' fingerprints, the scripts parse, the Worker's, update, version and crash summary tests, the site's build and tests | `ubuntu-24.04`; actions pinned by commit |
| `.github/workflows/shield-tests.yml` | SShield without a browser build: `node --test tests/shield/*.test.mjs`, then `cargo fmt --check`, `rustfmt --check` on the ffi crate, `cargo test` and `cargo build --examples` in `components/sadimshield/rust/core` | `ubuntu-24.04`; actions pinned by commit; `permissions: {}` plus read; Rust as `build-linux.yml`; crates pinned by `rust/core/Cargo.lock` |
| `.github/workflows/release.yml` | By hand on `main` with a channel: plans the version (`scripts/sadim-version.py`), builds both platforms with no build cache (Linux with PGO and LTO, both with crash report symbols and the Safe Browsing key file written from `SADIM_SAFEBROWSING_KEY`), signs in the `release` environment, writes the update files with `openURL` when `site/releases/<version>.json` is published; beta and release: a draft with the installers, MARs, symbols, `release/channels.json` and `SHA256SUMS`; dev: replaces the rolling `dev` prerelease and its update files; N to N+1 update tests (Windows on beta) | Fails without the `SADIM_SAFEBROWSING_KEY` repository secret or when `mozconfigs/common` does not pass its key file; refuses placeholder certificates; refuses a release version whose tag exists; its jobs run on Blacksmith (`blacksmith-4vcpu-ubuntu-2404`, the Windows update test on `blacksmith-4vcpu-windows-2025`), in SaqrCorp/SadimBrowser only; its sign job is off until the owner sets `SADIM_RELEASE_ENV_PROTECTED` to `true` on a protected `release` environment (`docs/AUDIT-2026-12.md` S1), and its builds use no build cache (S2) |
| `.github/workflows/publish-updates.yml` | On a push to `main` that changes `updates/channels.json`, or by hand with `halt` (`none`, `release`, `beta`, `dev`, `all`): `scripts/make-update-xml.py manifests` writes every `<channel>-<target>.xml` and uploads them to the `updates` prerelease | Main only; `ubuntu-24.04`; `contents: write` in its one job; a halt empties the files without review, a pull request setting `halt` keeps it |
| `.github/workflows/deploy-site.yml` | On a push to `main` that changes `site/` or `worker/`, or by hand: builds and tests the site and Worker, refuses the placeholder D1 id, then `npx wrangler@4.173.1 deploy` | Only when the variable `DEPLOY_ENABLED` is `true`; `ubuntu-24.04`; `production` environment holds `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`; `contents: read` |
| `.github/workflows/crash-summary.yml` | Daily, and by hand for a day: reads the day's crash counts from the Worker with `CRASH_READ_TOKEN`, names functions from the releases' symbols (`scripts/crash-summary.py`) and commits `crashes/YYYY-MM-DD.json` to the `crash-data` branch `[CONFIRM]` | Only when the variable `CRASH_SUMMARY_ENABLED` is `true`; `ubuntu-24.04`; `contents: write` |
| `.github/workflows/upstream-check.yml` | Daily: on a newer ESR, runs `scripts/rebase.sh` and opens an issue and a pull request from `upstream/<version>`; on every pull request that changes anything but documentation: the same dry run (p50 62 s), `scripts/check-patches.py` and `tests/rebase/` | `ubuntu-24.04`, no build; only the propose job writes, and it runs no downloaded code |
| `.github/workflows/unit-tests.yml` | The Node tests of `tests/vpn`, `tests/performance`, `features/tests`, `tabs/tests`, `arcimport/tests` and `components/tor/tests`, the Arabizi held-out score floor (`tests/arabizi/run.mjs`) and `tests/bench/test_bench.py`, on a pull request that changes them or what they read | `ubuntu-24.04`, seconds, no build |
| `docs/VISION.md` | What Sadim is, for whom, why, the name, how success is measured | Planning status; no claim without a shipped artifact |
| `docs/RESEARCH.md` | Sourced research: AI browsers, Firefox forks, building, trademarks, add-ons stores, Android, signing, updates, free limits; the feature matrix (9); international and regional use (10); likes and hates (11); mistakes Sadim won't make (12); user requests (13); parity with Edge, Brave and Opera (14); how Brave won, uBlock Origin, PrivacyTests.org (15) | Re-check vendor pages before relying on it; mark UNVERIFIED claims |
| `docs/ARCHITECTURE.md` | Engine and fork base, process model, rebranding and Mozilla services, reused modules, Wasl panel, app tools, privacy defaults, Arabic, add-ons store, building, updates, signing, Android, repository layout | A proposal until the owner confirms; update with every decision |
| `docs/ROADMAP.md` | Standing upkeep of Firefox releases, milestones M0 to M9 and Android, each with a demo, free limits, later costs and risks; ranked proposals from user feedback (the Arc importer is rank 1, owner 2026-12-11) and the paid wishes with estimates | Move a milestone to done only with a dated release |
| `docs/DESIGN.md` | Interface principles on top of Wasl's `docs/UI_PRINCIPLES.md` and `docs/VOICE.md`, including Frame, Words and Motion | Wasl's two documents win on conflict |
| `docs/PERFORMANCE.md` | Sadim against Brave on one machine (d2236a1, 2026-12-11): method and its cgroup limit, start, memory at 1 and 10 tabs, Speedometer, page load, the new tab's contents, idle CPU, wakeups and disk writes, picture of the day and package sizes, what was measured but not changed | Re-measure with `tests/bench/bench.py` before a build is called ready; numbers only from a run, with its build and machine |
| `docs/DEPENDENCIES.md` | Every dependency Sadim adds, with its version, reason and licence | Add a row with every new dependency |
| `docs/ENGINEERING.md` | For a new engineer: repository tour, the build step by step, measured build minutes and sccache, how to add a preference, a patch, a string in both languages and an icon, how to debug CI and run the benchmark | Update with the build or the workflows |
| `docs/ICON-LICENSES.md` | Where the icons come from, how to add one, and the CC BY 4.0, ISC and MIT attribution | Update with every icon change |
| `docs/INSTALL.md` | How to install and uninstall each package on Windows and Linux, silent options, what first run asks, how it was tested; English and Arabic | Change with the installer, `packaging/` or `settings/firstrun.json` |
| `docs/MONETIZATION.md` | The sponsored shortcut: what the reader sees, what is sent, the list and keys, the counting design, how to turn it on, owner decisions | Built and off; update with every change to `sponsored/` |
| `docs/NETWORK.md` | Every connection a fresh profile makes in 60 seconds (measured 2026-12-11), what each is for, the pref or patch that controls it and Sadim's decision | Add a row in the same pull request as any change that adds, removes or moves a connection |
| `docs/RELEASING.md` | From Mozilla's ESR point release to Sadim's: security first within two days, the rebase, budgets, smoke list, beta then release, the stop, rollback, the owner's steps | A budget past its limit blocks the release |
| `docs/RELEASE_ENGINEERING.md` | How a release reaches users: the path, versions, channels, update files on GitHub Releases, the stop and rollback, the update log, installers, partials, build cost with and without PGO and LTO, crash reports, the user rules and their status, the website, UNVERIFIED items | Cites Firefox ESR 153.9.0's source and measured CI costs; re-measure before quoting a cost |
| `docs/DEPLOYMENT.md` | Deploying the Worker `sadimbrowser` (the website and the crash intake): what counts toward the free limit, the D1 database and token, the owner's one-time steps, by hand, rollback, watching the limit | Update with `deploy-site.yml` or `worker/wrangler.toml` |
| `docs/research/release-engineering/` | `firefox-release.md` (Firefox's update, post-update page, installers, partials, cadence, with ESR 153 source lines), `chromium-release.md` (Chrome, Edge, Brave), `user-feedback.md` (what users said about updates and what's-new pages, 71 findings, 20 rules for Sadim), `crash-reports.md` (Firefox ESR 153's crash reporter from the source, Socorro, Crashpad, Brave, the free limits, Sadim's design) | Research only; may name products; re-check before relying on vendor behaviour |
| `docs/RELEASING-UPDATES.md` | How updates reach users, channels, making and storing the keys, releasing by channel, the update files, the stop, pace and rollback, tests, key rotation | Update with every change to the updater, `release.yml` or `updates/` |
| `docs/SECURITY.md` | Threat model, trust boundaries, requirements R1 to R8 (R8 SShield), locked defaults, audit findings by severity | Update with every finding, lock or boundary change |
| `docs/AUDIT-2026-12.md` | The December 2026 audit at #31: 61 findings P0 to P3 with evidence and fixes (security, build chain, upstream, stress measurements against stock ESR, first-day screens and polish, code health), owner decisions, the pending Shield audit, what was not verified | A finding moves to fixed only with its test; the next audit is a new file |
| `security/AUDIT-2026-12-15.md` | The org-wide security audit of 2026-12-15 across all 15 SaqrCorp repositories: a plain summary for the owner (English and Arabic), findings P0 to P3 with file:line, impact, fix and status, the pull requests, the secret names and rotation list, and the owner's click-by-click steps | A finding moves to fixed only with its merged pull request; the next audit is a new file |
| `docs/GALLERY.md` | The research images moved out of git (images under `docs/design/compare/`, `inspiration/`, `before/`, `mockups/` and `docs/research/img/`): 1,916 files in `research-gallery-2026-12-11.zip` on this repository's prerelease `research-gallery-2026-12-11` (SaqrCorp/SadimBrowser has none), with size and sha256; unzip at the repository root | Owner, 2026-12-11; `docs/design/mockups/assets/` stays in git because the mockups load it |
| `docs/design/` | The owner's concept drawing of the new tab (`home-en.svg`), brand board (`Branding.svg`) and interface concept (`Elements.svg`) | Concepts, not specifications; described in `docs/DESIGN.md`, Concepts. Only row 1 of `Branding.svg` is Sadim's mark; rows 2 and 3 are Zaki's and Nour's. Nour's concepts live in `SaqrCorp/NourSearch` |
| `docs/design/SYSTEM.md` | The design system for Sadim and Nour: colour with measured contrast, type, space, density, icons, the motion rules and the table of every animation, Firefox motion to remove, the PR motion audit, states, right to left, focus | A proposal until the owner confirms; any motion not in its section 5.3 table does not ship |
| `docs/design/BEFORE_AFTER.md` | Sadim's screens before (builds with branch and short SHA; captures in the gallery zip under `docs/design/before/`) beside the mockups after | Before captures name their build; never edit a capture |
| `docs/design/NOUR.md` | Nour's pages before (the live site) and after (mockups), for `SaqrCorp/NourSearch` | Moves to NourSearch once the owner agrees |
| `docs/design/protection.md` | SShield: shield panel, sites that must work, "How we count", privacy and weekly reports | A design (owner, 2026-12-11): no bundled uBlock Origin, no address-bar shield; the blocker itself is now SShield (`docs/SHIELD.md`); other decisions `[CONFIRM]` |
| `docs/SHIELD.md` | SShield, the built-in content blocker: levels, engine and hook, lists and licences, behaviour, bundle format and signing, install checks, interface, the updates feed, measurements, tests, owner steps | Claims labelled verified, reported or UNVERIFIED; update with every change to `components/sadimshield/`, `shield/` or patch `0160` |
| `docs/design/compare/` | Comparison gallery: the same screens in Sadim and eight browsers, three languages, light and dark, two widths; `README.md` | Images in the gallery zip; WebP under 250 KB; Sadim's captioned with branch and commit |
| `docs/design/compare/chrome-i18n/` | Chrome 159 in en-US, ar-EG, ar-SA and fr-FR (2026-12-11); `README.md` | `docs/RESEARCH.md` section 10; from a US IP; images in the gallery zip |
| `docs/design/compare/google-search-i18n/` | Google Search in the same four locales on 2026-12-11: home, weather, a football club, an Arabic query, Language and region settings; `README.md` is the gallery | Research for `docs/RESEARCH.md` section 10; captures from a US IP, in the gallery zip |
| `docs/design/compare/protection/` | SShield's first mockups in English and Arabic, light and dark, beside captures of Brave, Firefox and uBlock Origin, the PrivacyTests.org table and the benchmark chart; `README.md` is the gallery | Mockups are pictures of a design, not a build; images in the gallery zip, each under 250 KB |
| `docs/design/inspiration/` | The reference board: shipped products, search engines and their motion, credited in its `README.md` | For internal study; images in the gallery zip; every file keeps its credit |
| `docs/design/mockups/` | HTML and CSS mockups on SYSTEM.md's tokens, `motion.html`, `everywhere.html` (every screen in one style, both layouts, focus mode; 2026-12-17), `assets/` (icons, images and site icons the pages load), `tools/` to render, record and time them and to measure the new tab's text contrast over the picture (`check-contrast.mjs`); their WebP renders and `motion/` recordings are in the gallery zip | Not built into Sadim; every screen in English and Arabic, light and dark |
| `docs/research/` | How browsers are built, packaged, signed and updated (`firefox-engineering.md`, `firefox-forks.md`) and how they look and behave (`chromium-browsers.md`, `apple-and-sidebar-browsers.md`); `README.md` maps build decisions to research and proposes budgets | Research only; captures in the gallery zip; build pull requests cite the section they follow |
| `docs/research/behaviour.md` | Hands-on comparison of Firefox ESR 153, Firefox 162, Chrome, Brave, Edge and Vivaldi, with Sadim's decision per row | Keep Firefox's tested behaviour unless research shows a better convention |
| `docs/research/content-and-ranking.md` | Frecency, top sites, tile icons, fresh-profile network calls, Nour as the search engine, the Wasl panel and the curated empty state | Update when a ranking, tile or network default changes |
| `docs/research/ai-page-actions.md` | How Brave, Edge, Opera and Firefox ESR offer AI page and selection actions, what each sends and their English and Arabic labels, beside Sadim's Wasl page actions | Research only; re-test before relying on vendor behaviour |
| `docs/research/home-page.md` | The new tab as a home page: what three browsers put there, user complaints, decisions, network per block, prayer time accuracy, performance, open items | Update with `homepage/` |
| `docs/research/international.md` | Language packs, search region, digits, Arabic spell check and fonts, sizes against the budget, Franco-Arabic accuracy, the right-to-left check and the regional switches, measured on 153.9.0esr | Re-measure on every ESR bump |
| `docs/research/privacy-security.md` | What other browsers ship, the measurement of Firefox's levels against an ad blocker add-on on ten Arabic and English sites, Sadim's defaults, DNS resolvers, the site panel design, owner decisions | Numbers come from `tests/privacy/`; re-measure before changing a default |
| `docs/research/protection-benchmark.md` | The protection lab benchmark (2026-12-11): five setups, 50 sites, three rounds, uBlock Origin's start-up; data saved (232 KiB median per blocked request) verified, time saved UNVERIFIED | Harness in `tests/bench/`; rerun before changing a figure |
| `docs/research/competitors-2026-12-15.md` | Desktop browsers on 2026-12-15: versions, prices, praise and complaints, the gaps they leave, and Sadim's ranked list (built: Read later #86, data saver #88; planned: Peek; needs money: sync, a Saqr-run VPN, send to phone); SadimBrowser #89 | Some versions and prices are from search results; check the vendor's page before quoting |
| `docs/research/2026-12-17-killer-features.md` | Features users ask for in other browsers on 2026-12-17, each with its source, its complaints and how Sadim does it differently; the ranked top eight (focus mode, a quiet import offer, Peek, split view, tab search in F2, new tab cards, screenshot markup, hide an item on this site) | Ideas only, never copied; re-check sources before quoting |
| `docs/research/2026-12-17-compact-focus-mode.md` | Focus mode's research and spec: how Zen, Arc, Vivaldi, Brave, Opera, Edge and Firefox hide the frame, the complaints, free shortcuts in ESR 153 and DevTools, the reveal timings, the prefs, the hint and the motion (section 4) | The spec for the build; `[CONFIRM]` items need the owner; its edge, top, delays, glass and motion are superseded by public SadimBrowser `docs/research/2026-12-18-focus-mode-motion.md` (#129, Zen 1.27b and Brave 1.101.67 recorded and measured) |
| `docs/research/performance.md` | How Chrome, Edge, Brave, Vivaldi, Opera, Zen, Floorp and Firefox unload tabs, save energy and preload, Firefox 153's own machinery, Sadim's choices, and the benchmark against ESR 153.9.0, Firefox 162.0 and Brave 1.101.63 (section 6) | Cite it from every performance change; re-measure before quoting numbers |
| `docs/research/performance-sources.md` | Sources for the old-machine round (2026-12-11): Firefox's own tools, every process, unloading, timer, preload, session, cache, image and font pref with its ESR 153 default and Searchfox line, other browsers' thresholds, outside benchmarks, user quotes, how to emulate an old machine, and seven candidate changes | Re-read a default on Searchfox before relying on it; each candidate is `[CONFIRM]` until measured |
| `docs/research/browser-ux-feedback.md` | What users praise and complain about in Zen, Arc, Brave, Vivaldi, Floorp, LibreWolf and Firefox's redesigns, and in Arabic and right to left, with dated links; every IDENTITY row against it and the changes it implies | Quote with a link and date; mark search-result-only sources |
| `docs/research/tor-window.md` | The Private window with Tor: what Brave and Tor Browser do; why a second process and profile; every preference with its reason (section 4); tor, bridges, circuits, onion sites; the leak test and its numbers; what it does not do | Re-measure on a built Sadim before M1 is done; mark UNVERIFIED claims |
| `docs/research/vpn-handler.md` | Research behind the VPN handler: other browsers' VPNs with sources, Firefox's proxy code, leak classes, costs, hands-on captures and bridge tests, upkeep | Re-check vendor pages before relying on it |
| `docs/research/sponsored.md` | How Firefox, Brave, DuckDuckGo, Startpage and Kagi handle ads, with sources | Research may name products; Sadim's interface never does |
| `docs/research/arc-import.md` | Arc's files and format, Firefox's upstream Arc migrator and the ESR 153 gap, other exporters and their licences, how a space maps to a container, pinned tabs and tab groups, what is not imported, the UNVERIFIED list | Update with the importer; re-check Arc's pages before relying on them |
| `docs/research/tab-layouts.md` | The two tab layouts: what Firefox ESR 153 ships (with source lines), Arc, Zen, Chrome, Edge, Vivaldi and Firefox 162, what Sadim adds, the spaces model, the design system check | Update with every change to `tabs/` |
| `docs/research/unique-features.md` | Address bar actions, tab search, split view, Arabic reader view, Hijri dates, Arabic defaults, workspaces and spell check: how others do them, threats, cost, licence, Sadim's choice, rebase cost | Cite a URL, a source path or a dated run; mark the rest UNVERIFIED; other browsers' names stay out of the interface |
| `docs/research/usable-browser-checklist.md` | 67 checks a build must pass before it is called usable | Replace "to test in Sadim" with date, commit and result as checks run |
| `company/papers/` | Saqr Tech's papers, each in English and Arabic: feasibility study, revenue strategy (30, 60 and 90 days, marketing with no budget, gates), investor memo, co-founder brief, and the one-sheet keep-running guide for running without paid tools: HTML sources, `paper.css`, `sources.json`, `build.mjs` (Playwright, run outside the repository), the PDFs in `pdf/`, screenshots and fonts in `assets/`, `UNSOURCED.md`; `README.md` | Every fact cites a `sources.json` key; planned work is labelled; no dashes (the build refuses them); rebuild and look at every page after an edit |
| `company/design/` | Saqr Tech's motion and material across every product: `2026-12-19-motion-and-material.md` (the owner's 2026-12-19 direction, the philosophy, Apple and the other references measured, contrast floors for glass, engine limits, how to check, the panel rules R1 to R4, and a review of every product), `saqr-motion.css` (the shared tokens: durations, curves, four `linear()` springs tested in Gecko and Chromium, glass) | Each product copies the tokens under its own names and keeps its own colours; captures of other companies stay out of git (linked from the pull request) |
| `company/strategy/` | The company strategy in the owner's voice (`STRATEGY.md`) and the seven research notes it cites (`research/R1` to `R7`: AI, search and browsers, street opinion, Egyptian law and funding, case studies, getting noticed, market numbers); `README.md` | Every fact cites a research note by line, a repository file or a `company/papers/sources.json` key; UNVERIFIED stays marked; a note changes only by adding lines at its end; no dashes |
| `scripts/fetch-source.sh` | Downloads the pinned version's source tarball, checks Mozilla's signatures on it and on `SHA256SUMS`, checks the sha256, extracts it into an emptied folder (which may be a mount point) | Keep the pinned key fingerprint; never skip a check |
| `scripts/ci-swap.sh` | On a GitHub-hosted runner: turns off its 3 GB swap and makes one swap file of the given size (default 16 GB) on `/`, with low swappiness, so a link step that goes over the 16 GB of RAM slows down instead of being killed | Called by both build workflows' Runner step after `ci-disk.sh`; needs sudo |
| `scripts/ci-memory.sh` | `start` samples MemTotal minus MemAvailable and swap in use every 5 seconds in the background; `report` prints the two peaks and stops it | The Resources step's "peak memory in use"; page cache is not counted, unlike the cgroup's `memory.peak` |
| `scripts/ci-disk.sh` | On a GitHub-hosted runner: deletes the SDKs a build never uses and Docker's images, prints `df -h` before and after, and puts the source, `~/.mozbuild` and sccache on the larger of `/` and `/mnt` | Called by both build workflows' Runner step; deletes only the four folders it names |
| `scripts/keys/mozilla-software-releases.asc` | Mozilla's release signing key (`KEY` from archive.mozilla.org) | Replace only with Mozilla's published key |
| `scripts/keys/tor-browser-developers.asc` | The Tor Browser Developers signing key (primary `EF6E286DDA85EA2A4BA7DE684E2C6E8793298290`) | Replace only with the Tor Project's published key; the signing subkey expires 2028-11-28 |
| `scripts/fetch-l10n.sh` | Checks out Mozilla's translations for given locales (`ar`) into `<source>/l10n-base` at the firefox-l10n commit in the pinned release's `l10n-changesets.json` | Never a different commit than the release's |
| `scripts/apply.sh` | Turns an extracted Firefox tree into Sadim's for one platform, in the order in section 4 | One entry point for CI and people; a file, folder or string id Firefox already has, or a replaced file it no longer has, fails it |
| `scripts/apply-l10n.py` | Applies `l10n/<locale>/` overlays: Fluent messages by id and `.properties` keys, new `SADIM_*` keys, untranslated ids en-US has, new files under `sadim/`; for Arabic first «لسان» to «تبويب» in `.ftl` files (`arabic_tabs`) and last right-to-left marks in the installer strings (`rtl_marks`) | Fails on a missing file or id, an unknown key or form of «لسان», or a `sadim/` file Firefox has |
| `scripts/check-prefs.py` | Fails if a pref in `settings/prefs.js` or `settings/locked-prefs.js` is not read by the extracted Firefox source or a Sadim file copied in; run at the end of `scripts/apply.sh` | A lock on a renamed pref would do nothing |
| `scripts/check-names.sh` | Fails if Sadim's branding or brand-name overlays name Mozilla or Firefox (Latin or Arabic) outside `trademarkInfo`; run by `security.yml` | Comments and the MPL header are skipped |
| `scripts/check-patches.py` | Fails when a patch has no reason in `patches/README.md`, a row names a missing patch, two patches share a number or a patch is not `-p1` | Run by the Upstream check workflow on pull requests |
| `scripts/rebase.sh` | Moves `upstream.txt` to a given ESR version, fetches and verifies its source and Arabic, then runs `rebase-check.py` on it; nothing is built | The rebase procedure in `docs/RELEASING.md`; exit 1 when anything failed |
| `scripts/rebase-check.py` | Lists everything that no longer fits a Firefox tree instead of stopping at the first: each patch (fuzz is a warning), `theme/` targets, `l10n/` files and ids, Arabic word forms, preference names, the branding base, then `scripts/apply.sh` itself; writes a Markdown report. A `sadim/` overlay file is Sadim's own; an Arabic id passes when Mozilla's Arabic or the patched en-US file has it; a pref passes when Firefox or Sadim's own code reads it | Keep its checks in step with `scripts/apply.sh` and `scripts/apply-l10n.py`; `tests/rebase/` tests its rules |
| `scripts/install-rustup.sh` | Installs rustup from a pinned rustup-init after checking its sha256, when the runner has none | Never a script piped into a shell |
| `scripts/fetch-tor.sh` | Downloads the tor expert bundle pinned in `components/tor/tor-bundle.txt` for a platform, checks the Tor Browser Developers signature and the sha256, lays it out with its licences and writes `bundle.mozbuild` | Called by `scripts/apply.sh`; never skip a check |
| `scripts/gpg-status.sh` | `signed_by`: a signature counts only with `GOODSIG` and `VALIDSIG` by the pinned primary key, and no bad, expired or revoked signature; sourced by `fetch-source.sh`, `fetch-tor.sh` and `check-tor.sh` | `tests/security` `GpgStatus` covers it; ignore `KEYEXPIRED`, which gpg prints for unused expired subkeys |
| `scripts/check-tor.sh` | Reports whether the Tor Project has published a newer Tor Browser release than the pin; `--update` rewrites the pin from the release's signed sums | Exit 10 means a newer release; review the bundle before committing the pin |
| `scripts/make-branding-art.py` | Exports the Sadim mark from `docs/design/Branding.svg` to `brand/sadim/`, then renders every image in `branding/sadim/` from it (resvg, Pillow) | Rerun and commit its output together; run it in `.venv` from `scripts/requirements.txt` |
| `scripts/plain-mark.py` | Run by `scripts/apply.sh` after the branding: points every place Firefox draws the app's logo inside the app (about: pages and their tab icons, Settings, dialogs, the identity box, the default browser card) at `sadim-mark-auto.svg` instead of the tile; the operating system's icons keep the tile | Fails on a listed file or use that is missing, and on a use of the logo it does not list |
| `scripts/requirements.txt` | Pinned Python packages, with hashes, for `make-branding-art.py` | Each has a row in `docs/DEPENDENCIES.md` |
| `scripts/requirements-updates.txt` | Pinned Python packages (mar and its dependencies) for `sign-mar.sh` and `tests/update/`, every wheel by sha256 | Each has a row in `docs/DEPENDENCIES.md`; installed only with `--require-hashes --no-deps --only-binary=:all:` |
| `scripts/sync-icons.mjs` | Fetches Saqr Icons at the pinned commit into `theme/` (`ICONS`, `FEATURE_ICONS`, `TABS_ICONS`), `extensions/wasl/extension/icons/` (`ADDON_ICONS`) and `homepage/lib/icons/` (`HOME_ICONS`; `focus` and `minimize-2` for focus mode are in `FEATURE_ICONS`); fails on a missing name | Commit its output together; outside its own `sadim/icons/` and `sadim/tabs/` it leaves `sadim/` folders alone |
| `scripts/sync-privacy-icons.mjs` | Fetches the site panel's three shields at the same pinned commit into `theme/browser/themes/shared/sadim/privacy/` | Rerun and commit the folder together; CI does not rerun it |
| `scripts/sync-vpn-icons.mjs` | Fetches the VPN icons into `vpn/icons/` at the pinned Saqr Icons commit | Rerun and commit `vpn/icons/` together; CI does not rerun it |
| `scripts/make-search-config.py` | Writes Mozilla's engines plus Nour (`search/nour.json`) into the tree as `sadim-search-config-*` dumps | Run by `scripts/apply.sh`; read by `patches/0043`; fails on an engine id Firefox has |
| `scripts/check-nour.sh` | Checks that Nour's results page and suggestions answer in English and Arabic, the two addresses `search/nour.json` uses; `CURL_OPTS` passes curl options such as `--resolve` | Not Nour's health address, which says `degraded` while its news index has no feeds |
| `scripts/make-cities.py` | Writes `homepage/lib/cities.json` from GeoNames' `cities15000` and alternate names: capitals and places of 100,000 or more, English and Arabic names | Rerun only to refresh the list; record the date in `docs/DEPENDENCIES.md` |
| `scripts/make-installers.sh` | Builds the English and Arabic Windows installers from the zip (per-language `setup.exe`, the Arabic `helper.exe` and `setup.ini` «سديم», `./mach repackage installer`) | Runs in CI after packaging; clears `ZIP` and `ZIPOPT`; fails if the Arabic package lacks its files |
| `scripts/make-mar-keys.sh` | Makes the two 4096-bit MAR signing key pairs and their certificates, offline, for the owner | Never run in CI; never commit its private keys |
| `scripts/setup-release.sh` | The owner's one-time release setup in one command: Actions settings, the protected `release` environment (reviewer, `main` only), both MAR keys, the primary key secret and `SADIM_RELEASE_ENV_PROTECTED`, optionally the Safe Browsing key, and a pull request with the public certificates | Run on the owner's computer as an admin; protects the environment before any secret; never in CI |
| `scripts/sign-mar.sh` | `sign` a MAR with the key in `SADIM_MAR_KEY_PRIMARY` or `SADIM_MAR_KEY_FILE`, `verify` it against a certificate; refuses a key that matches no committed certificate | No fallback key; used by `release.yml` and `tests/update/` |
| `scripts/make-update-xml.py` | `info` prints a MAR's product, version, channel and build ID; `write` makes an update file and updates `channels.json` (current moves to previous, no downgrade); `manifests` writes every channel's and target's file, empty when halted; `halt` sets a channel's stop | Standard library only |
| `scripts/sadim-version.py` | `plan --channel` names a build from `version.txt` (version, display version with `esr`, tag, MAR channel ID, next beta number); `stamp` writes `sadim/config/version*.txt` into the tree for `scripts/apply.sh`; `compare` orders versions as Firefox's `nsVersionComparator` | Standard library only; `tests/update/test_versions.py` |
| `scripts/crash-summary.py` | Turns a day of crash counts from the Worker into `crashes/YYYY-MM-DD.json`: names functions from the releases' Breakpad symbols, a signature from Sadim's own frames, `<other module>` below `SHOW_MODULE_AT` reports `[CONFIRM]` | Standard library only; `tests/crash/` |
| `scripts/sponsored-sign.mjs` | Makes the sponsored list's Ed25519 key, signs and verifies a list, prints the public TEST key; Node's own crypto | The private key never enters this repository |
| `patches/` | Patches to Firefox's source, applied in name order, each with its reason in `patches/README.md`. By range: `0001` to `0004` vendor, theme, Wasl in the chatbot sidebar (`0003-wasl-provider.patch`), multi-locale brand names; `0010` user agent name; `0020` to `0025` installer and first run; `0030`, `0031` updates; `0040` to `0049` product UI; `0060` to `0062` Tor window; `0070` to `0072` VPN; `0080` site panel; `0090` to `0097` features; `0100` performance; `0110` to `0113` sponsored; `0120` to `0123` home page and the private window clock; `0130` to `0138` languages and regions; `0140` to `0145` Arc importer; `0150`, `0151` tab layouts; `0152` Sora and IBM Plex Sans Arabic in the global skin, `0153` the new tab's plain-mark tab icon, `0154` `font-src chrome:` on the new tab, `0155` the Wasl mark at 20 px in the sidebar, `0156` a line round the chosen section of Settings | Keep the set small; patches add calls into Sadim's own files, not logic; each area keeps its number range |
| `mozconfigs/` | `common` (Sadim's names, the version files, the crash reporter to the Worker, debug symbols only with `SADIM_SYMBOLS`, the Google Safe Browsing key file only with `SADIM_SAFEBROWSING_KEYFILE`, which only `release.yml`'s builds set, updater channel from `SADIM_UPDATE_CHANNEL`, default `test`, sccache when `SADIM_SCCACHE` is set), `windows-x86_64` (clang-cl cross-compile, no maintenance service), `linux-x86_64` (PGO and LTO only with `SADIM_OPTIMIZE`) | Each option has a reason in a comment |
| `patches/` | Patches to Firefox's source, applied in name order, each with its reason in `patches/README.md`. By range: `0001` to `0004` vendor, theme, Wasl in the chatbot sidebar (`0003-wasl-provider.patch`), multi-locale brand names; `0010` user agent name; `0020` to `0025` installer and first run; `0030`, `0031` updates; `0035` to `0037` crash reports; `0040` to `0049` product UI; `0060` to `0062` Tor window; `0070` to `0072` VPN; `0080` site panel; `0090` to `0097` features; `0100` performance; `0110` to `0113` sponsored; `0120` to `0123` home page and the private window clock; `0130` to `0138` languages and regions; `0140` to `0145` Arc importer; `0150`, `0151` tab layouts; `0152` Sora and IBM Plex Sans Arabic in the global skin, `0153` the new tab's plain-mark tab icon, `0154` `font-src chrome:` on the new tab, `0155` the Wasl mark at 20 px in the sidebar, `0156` a line round the chosen section of Settings; `0160` SShield (classifier hook, build, Settings group, exceptions dialog), `0161` true warnings, `0162` about:license lists Sadim's additions, `0163` SShield's count in Clear browsing data | Keep the set small; patches add calls into Sadim's own files, not logic; each area keeps its number range |
| `patches/if-absent/` | Patches `scripts/apply.sh` applies only when an earlier patch has not made the same change: `0137`, the `sadimRegional` group id | Skipped today, because `0093` lists the id |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences, in blocks: language follows the system; first run without Mozilla's pages or motion; tab groups and split view on; Wasl in Firefox's chatbot sidebar (until the add-on signs in) and Mozilla's other AI features blocked; updates every 6 hours, with the website's download and update log pages; crash reports unsent unless the user ticks send; telemetry, studies, Mozilla's sponsored content, weather, Suggest, Sync, Safe Browsing, Labs, the region lookup and system add-on updates off; Wasl pinned among four named shortcuts (`sadim.newtab.siteLabels`); session restore; then the Tor, VPN, Privacy (HTTPS-Only, cookie banners, GPC; DNS over HTTPS off, Quad9 offered), features, performance, sponsored, home page, international, Arc import and, last, tab layout blocks (`sidebar.verticalTabs` false, the toolbar in `browser.uiCustomization.state`, `sadim.spaces.*`, focus mode's `sadim.focus.*`) | Becomes the branding prefs file, loaded after `firefox.js`; a later block wins over an earlier one; only names the pinned source or Sadim's own code reads |
| `settings/locked-prefs.js` | Locked prefs: add-on and language pack signing, no Experiment APIs, no data upload, no studies or system add-on updates, the chatbot sidebar's page, menu and selection shortcuts off, Mozilla's blocked-URI list, no page address or heap in a crash report and no on-demand crash reports | Appended by `scripts/apply.sh`; lock only what protects the user; no `policies.json` |
| `settings/firstrun.json` | First-run screens for `about:welcome`: language and tab position, default browser, ready; strings are ids in `sadim/firstrun.ftl` | Valid JSON; every id in both languages; nothing pre-ticked |
| `l10n/en-US/` | English overlays at their firefox-l10n paths: About dialog, Settings' data collection and General, crash restore, the crash window and tab crash page (`toolkit/crashreporter/`, `aboutTabCrashed.ftl`) and Settings' crash reports box, `about:glean`, `about:third-party`, the site panel's header, the installer strings, Sadim's `sadim/firstrun.ftl`; Settings' Backup state, privacy card update line, dashboard row, Address bar heading and DNS over HTTPS Default, and the certificate error tab's title (ported from SaqrCorp/SadimBrowser, 2026-12-15) | Mozilla stays named where Mozilla acts (quarantined sites, abuse reports, Glean, module signers) |
| `l10n/ar/` | Arabic string overlays: Mozilla's Arabic with Mozilla named where Mozilla is the actor, Sadim's About wording and feature names, the import wizard's result lines Mozilla's Arabic lacks, the installer strings, the first-run strings, the crash window and tab crash page, the address bar's and private window's search wording as the new tab's («ابحث في { $name } أو أدخل عنوانًا») | Same contract as `l10n/en-US/`; `[CONFIRM]` native review |
| `l10n/*/toolkit/toolkit/neterror/netError.ftl` | The VPN error page's title and text, naming no product | Same ids in both languages |
| `theme/` | Saqr Icons at the paths of the Firefox icons they replace (the toolbar icons and the import wizard's loading icon), plus Saqr Icons' licence notices | Generated by `scripts/sync-icons.mjs`; `scripts/apply.sh` fails if Firefox no longer has a target file |
| `theme/toolkit/themes/shared/sadim/` | `tokens.css` (Sadim's colours from its mark, steel and violet, as Firefox's tokens, light and dark, unlayered; `--sadim-line-strong` #6f7682 / #7d8390; the faces Sora and IBM Plex Sans Arabic with Plex Arabic at `size-adjust` 108% (14 px for the 13 px UI size, its own ascent and descent, so no mark is clipped), one UI size 13 px and one small size 12 px; Sadim's menus and panels off macOS, which open in `--sadim-dur-menu` 150 ms with a 4 px move and close at once, 0 ms under reduced motion), `content.css` (Firefox's pages, the new tab's plain mark and wordmark, its 1 px focus line), `reader.css` (`patches/0091`), `sponsored.css` (`patches/0113`), `fonts/` (the woff2 faces from Fontsource 5.3.1 with their OFL texts, `patches/0152`, and Wasl's Plex Arabic TTFs for the panel and web pages); `scripts/apply.sh` adds `brand/sadim/sadim-mark*.svg` here (`patches/0048`, `patches/0152`) | Hand-written; no Saqr Tech colour (`.agents/memory/no-saqr-colours.md`); never under a user theme or high contrast; registered by `patches/0002`; values and contrasts in `docs/design/IDENTITY.md` sections 6 to 8 |
| `theme/browser/themes/shared/sadim/` | `browser.css` (frame rules; imports `tabs.css` before any rule; the UI size on the root, the address bar's 1 px focus line, the selected tab's weight 500, the main menu's Saqr Icons; hides the "Ask" chatbot menu items), `features.css` (`patches/0094`), `privacy-panel.css` (`patches/0080`), `wasl.svg` (the 16 px Wasl mark in `context-fill`, for the address bar's quick actions and, as the add-on's copy, the Wasl panel's sidebar entry; the chatbot entry uses the `message-square-text` icon) | Hand-written; the Wasl mark is never redrawn, only recoloured |
| `theme/browser/themes/shared/sadim/icons/` | Saqr Icons for Sadim's features (address bar actions, `globe` for Settings, Regional) | Generated by `scripts/sync-icons.mjs` (`FEATURE_ICONS`), which owns the folder; never edit by hand |
| `theme/browser/themes/shared/sadim/tabs/` | Saqr Icons for spaces and the sidebar's tab group folders | Generated by `scripts/sync-icons.mjs` (`TABS_ICONS`) |
| `theme/browser/themes/shared/sadim/privacy/` | The site panel's three shields, in place of the fox mascot | Generated by `scripts/sync-privacy-icons.mjs` |
| `licenses/` | `sadim-licenses.html`, Sadim's additions to about:license (Saqr Icons, Lucide and Feather, Sora and IBM Plex Sans Arabic, wireproxy and its Go modules, the Tor bundle, adhan, GeoNames, SShield's lists), with the notices `#include`d from `theme/LICENSE-*`, `theme/NOTICE`, the fonts' OFL files and `homepage/lib/adhan-LICENSE.txt` | Copied beside `license.html` by `scripts/apply.sh`, included by `patches/0162`; a new dependency with a licence that asks for a notice gets its section here (docs/AUDIT-2026-12.md B2); no line may start with a hash; unbuilt until one build shows it |
| `components/` | Sadim's own browser components, each a new folder in Firefox's `browser/components/` listed by its patch; their Fluent files become `browser/sadim/*.ftl` | Copied by `scripts/apply.sh`; a folder Firefox already has fails it; `tor/` has its own step |
| `components/tor/` | The Private window with Tor: `modules/` (tor's process and control port, the window, Settings, `about:sadim-tor`), `content/`, `profile/`, `locales/`, build files, `tor-bundle.txt` | Copied to `browser/components/sadimtor/`; patches `0060` to `0062`; no content-process code; Firefox's own controls and tokens |
| `components/tor/profile/tor-window-prefs.js` | The Tor window profile's preferences, written to its `user.js` before every launch | Every name must exist in the pinned source (`components/tor/tests/prefs-exist.sh`); each group has a reason in `docs/research/tor-window.md` section 4 |
| `components/tor/tests/` | `TorConfig.test.mjs` (bridge lines, tor's command line, control replies, onion addresses, Onion-Location; `node --test components/tor/tests/*.test.mjs`) and `prefs-exist.sh` | Not in CI |
| `components/tor/sync-icons.mjs` | Fetches the Tor window's Saqr Icons into `components/tor/content/icons/` at the same pinned commit as `scripts/sync-icons.mjs` | Rerun and commit its output together |
| `components/sadimshield/` | SShield: the C++ service and classifier hook, `rust/core` (the engine set over the adblock crate Firefox vendors, `cargo test`), `rust/ffi`, the updater, rules, store, window actor (hiding, scriptlets; page-chosen class names and ids clipped by `clipNames` to 1,000 of at most 256 characters, SadimBrowser #103), site panel section, Settings group, strings, and the new tab's count (`SadimShieldCount.sys.mjs`: `sadim-shield-count.json` in the profile, this week and last and a running total, four numbers each, no sites, not from private or Tor windows, written about once a minute and at shutdown, cleared with history unless unticked, `patches/0163`; `docs/SHIELD.md` section 7.1). Fingerprinting protection (off by default, owner 2026-12-18) is in SaqrCorp/SadimBrowser #131 (`SadimShieldFingerprinting.sys.mjs`, `SadimShieldFingerprintRules.sys.mjs`), not ported here yet (`.agents/memory/fingerprinting-protection.md`) | Copied to `browser/components/sadimshield/`; patches `0160`, `0163`; `docs/SHIELD.md`; `PINNED_KEYS` holds the key that signs the live lists, the same as SadimBrowser's; the live bundle's `dangerous` lists are accepted, never downloaded or compiled |
| `shield/` | SShield's publishing side: `sources.json` (the lists, categories, licences), `canaries.json`, and `tools/` (`fetch`, `resources`, `build`, `emergency`, `sign`, `feed`; Node only, no packages) | The server job runs them, never the browser; private keys never in this repository; `build` refuses a list whose URL is on `abuse.ch`, a subdomain or `openphish.com` (URLhaus's data is not-for-profit only, dropped 2026-12-11: `docs/SHIELD.md` section 4.3) |
| `components/sadimperformance/` | Memory saver (`SadimMemorySaver.sys.mjs`), energy saver (`SadimEnergySaver.sys.mjs`), data saver (`SadimDataSaver.sys.mjs`, off by default, `sadim.datasaver.enabled`; SadimBrowser #88, ported here on 2026-12-17), `SadimDefaultPrefs.sys.mjs` (shared holds on default-branch prefs, so the data saver and the VPN letting go never undo each other), their rules, the Settings rows, the unloaded-tab look (`content/performance.css`) and strings | Copied to `browser/components/`; started by the category manager, so no Firefox file calls it; `docs/research/performance.md` |
| `components/sadimwarnings/` | `SadimWarningRules.mjs`, shipped as `chrome://browser/content/sadimwarnings/rules.mjs`: when Settings, Privacy and Security warns (owner, 2026-12-11). The Safe Browsing item only in a build with a Safe Browsing key; the update line for a failed check only after Sadim's update server has answered this profile (`sadim.update.serverAnswered`, set by the update service). `patches/0161` wires it into `config/privacy.mjs`, `security-privacy-card.mjs` and `UpdateService.sys.mjs` | No browser objects, so Node tests it; a warning that is not true for this user never shows |
| `vpn/` | The VPN handler: `SadimVPN.sys.mjs` (channel filter, kill switch), `SadimVPNConfig.sys.mjs` (parsing), `SadimVPNStore.sys.mjs` (secrets in OSKeyStore), `SadimVPNBridge.sys.mjs` (wireproxy), `SadimVPNUI.sys.mjs`, `content/`, `skin/` | Copied to `browser/components/sadimvpn`; never `direct` in a VPN scope; never logs a key, password or bridge output |
| `vpn/locales/` | `sadim-vpn.ftl` in `en-US` and `ar`, put in the source and l10n trees by `scripts/apply.sh` | Same ids in both; native Arabic |
| `vpn/icons/` | Saqr Icons for the VPN button, panel and Settings | Generated by `scripts/sync-vpn-icons.mjs`; never edit by hand |
| `vpn/wireproxy.json`, `vpn/bin/` | The pinned wireproxy release (URL, sha256, archive member per platform); `bin/` holds its ISC licence and the `moz.build` that installs both next to the browser's programs, where `scripts/apply.sh` puts the downloaded binary | Bump the version and both sha256 values together |
| `privacy/chrome/` | `SadimPrivacy.sys.mjs` (Strict once per profile, per-site rules, reset) and `sitePanel.js` (the site panel's "This site" section; the add-on link is gone, SShield has its own section) | Copied to `browser/base/content/sadim/privacy/`; rules are Firefox permissions |
| `privacy/locales/` | The site panel's strings, `privacy.ftl` in English and Arabic | Copied to `browser/sadim/privacy.ftl` in each locale; Arabic `[CONFIRM]` native review |
| `features/` | Sadim's chrome code: address bar actions and F2 (`SadimQuickActions`, `SadimFeatures`, `SadimActionsList`), Read later (`SadimReadLater`, its rules and its `SadimReadLater` window actor, `patches/0097`; SadimBrowser #86, ported here on 2026-12-17), Hijri dates and the reader date line (`SadimDates`), the Regional group (`sadim-regional.mjs`), Fluent, `tests/`; `README.md` lists the hooks | Copied to `browser/components/sadimfeatures`; new chrome code goes here, not into patches; tests not in CI |
| `arcimport/` | The Arc importer: Mozilla's parser from Firefox 162 (`ArcMigrationUtils.sys.mjs`), Sadim's `SadimArcMigrationUtils`, `SadimArcMapping`, `SadimArcWorkspaces`, `ArcProfileMigrator`, `locales/` | Copied to `browser/components/migration/sadim`; `docs/research/arc-import.md` |
| `arcimport/tests/` | Node tests with stubs for Firefox's modules; `make-fixtures.mjs` writes `fixtures/` (Arc's Windows folder, corrupt, not Arc, no sidebar) from `sidebar-builder.mjs` | `node arcimport/tests/make-fixtures.mjs`, then `node --test 'arcimport/tests/*.test.mjs'`; commit the fixtures with the builder; not in CI |
| `search/` | `nour.json` (Nour's two engines, `nour` and `nour-ar`, the default and the order) and `nour.svg` (Nour's mark) | Firefox's search-config-v2 schema; check a change with Firefox's own selector |
| `newtab/tippytop/` | Bundled icons for new tab shortcuts the user visits (Wasl, Nour) and `sites.json`, merged into Firefox's `top_sites.json` by `scripts/apply.sh` | Each source in `docs/ICON-LICENSES.md`; a domain or file Firefox already has fails the apply |
| `extensions/wasl/` | The Wasl panel, a built-in WebExtension (`wasl@sadim`) in Firefox's sidebar: sign-in, attach, streamed answers, page actions, and `window.SadimWasl` (`run`, `toggle`) through one experiment API; a port of twlm-playground's Wasl client; `README.md` | Apache-2.0 with `NOTICE`; answers only its own panel; reads a page only when the user asks; `tests/` must pass |
| `extensions/wasl/extension/icons/` | The panel's Saqr Icons (`ADDON_ICONS`); `wasl.svg`, the gold Wasl mark for the panel and the add-on's icon; `wasl-16.svg`, a copy of the theme's 16 px mark for the sidebar entry | Never edit the generated icons by hand |
| `homepage/` | The new tab's blocks: `lib/` (`SadimHome.mjs`, `home.css`, the feed `SadimHomeFeed.sys.mjs`, rules, adhan, cities, the picture), `locales/` (`newtab.ftl`), `tests/` | On by default (owner 2026-12-17): the picture, the plain mark and a neutral search box in the middle; at the bottom a row of soft cards, each as high as the tallest one's content, Today (the time, the date, the weather), SShield once it has blocked something (`sadim.home.shield`, SShield's own count for this week or all time, `sadim.home.shield.period`, cleared with history, never a zero, never in a private or Tor window), Where you left off once there is a Read later page or closed tab (`sadim.home.resume`, read on the device) and Headlines from Nour's offer (one switch, a hide button, `sadim.home.news.offer`); shortcuts and news off behind the one customise button; no default tiles; only the feed uses the network (tests check it); `docs/research/home-page.md` |
| `homepage/lib/icons/` | The home page's Saqr Icons (`HOME_ICONS`) | Generated by `scripts/sync-icons.mjs`; never edit by hand |
| `homepage/tests/preview/` | `render.mjs` captures the shipped `homepage/lib/` on a stand-in of Firefox's new tab in Chromium at 1366 by 768 and checks every text run's contrast over the picture; `README.md` lists what the stand-in leaves out | Not a browser build; needs playwright@1.61.1 outside the repository; not in CI |
| `sponsored/` | The sponsored shortcut: `SadimSponsoredRules.mjs`, `SadimSponsored.sys.mjs`, `locales/`, `tests/`, `test/` (a list signed with the TEST key) | Copied into the new tab's `lib/`; `docs/MONETIZATION.md` |
| `tabs/` | The two tab layouts: `tabs.css` (Arc-style sidebar, focus mode, groups as folders, spaces switcher), `SadimTabs.sys.mjs` (per window), `SadimFocus.sys.mjs` (focus mode: the reading line, its chip and leave button, growing the frame, the menus and the first-use hint), `SadimSpaces.sys.mjs` (spaces as containers, the Arc importer's API), `SadimTabsModel.sys.mjs` (rules), `sadim-tabs-settings.mjs`, `locales/`, `tests/` | Copied to `browser/components/sadimtabs/`; every model rule has a test (not in CI); `tests/check_browser.py` drives a built Sadim |
| `international/` | Files at their Firefox paths: Franco-Arabic help (`browser/components/urlbar/sadim/`), Regional switches and the language pack offer (`browser/components/preferences/sadim/`), English and Arabic `international.ftl` | Copied as new files; strings load as optional Fluent resources |
| `packaging/linux/sadim.desktop` | The Linux menu entry (English and Arabic names, new window and new private window), copied into the tarball | `desktop-file-validate` clean; `Exec` and `Icon` are `sadim` |
| `updates/` | `certs/` (the certificates the updater trusts, placeholders today), `channels.json` (`halt` and releases per target for `beta` and `release`), `README.md` | `channels.json` changes only by reviewed pull request; never a private key |
| `worker/` | The Cloudflare Worker `sadimbrowser`: serves `site/dist/` as static assets, the 404 page (`src/site.js`) and the crash summary intake (`src/crash.js`, D1 table in `schema.sql`); bodies read only up to their cap (`src/limit.js` `readCapped`) and at most 1,000 waitlist sign-ups a day (`waitlist_days`, SadimBrowser #103); `wrangler.toml`, `test/` | No dependencies; stores no address or identifier; not deployed (`docs/DEPLOYMENT.md`) |
| `site/` | An older copy: the live site (`sadimbrowser.sqr.workers.dev`, moved to `sadim.saqrcorp.tech`) is built from the public SaqrCorp/SadimBrowser `site/`, so change it there, under the owner's site rules of 2026-12-16 (`.agents/memory/site-headline.md`); the home page's scenes there (`site/scenes/`, played by `site/assets/motion.js`) follow `.agents/memory/motion-graphics.md`. The website at `sadimbrowser.sqr.workers.dev`: `build.mjs` writes static pages to `dist/` (ignored) in Arabic and English, the home page with downloads from `updates/channels.json`, the update log per release with an optional walkthrough of at most three steps, the 404 page; `lib/`, `assets/` (CSS, `route.js` for `/` and `/update-log/`, `walkthrough.js`), `releases/<version>.json` (notes, `draft` until published), `tests/` | No dependencies; every string in both languages; no Saqr colour, pills, gradients or shadows; pages work without JavaScript; `node --test site/tests/*.test.mjs` in `updates.yml` |
| `tests/shield/` | `*.test.mjs` (bundle rules, procedural selectors, the resources tool, repository rules; Node's runner) and `smoke.py` (SShield end to end in a built Sadim with a local web and a TEST-signed server) | Node tests in `shield-tests.yml`; `smoke.py` by hand on every build that changes SShield |
| `tests/security/` | `test_security.py`: static checks of `docs/SECURITY.md`'s requirements (locks, patches, downloads, workflows; R6.8: each secret named only in its own workflows and environment, no `secrets: inherit`, SadimBrowser #103); standard library only | Run in `security.yml`; a new forbidden pattern needs a reason in the test; `AboutLicense` checks the licence page's includes, patch and credits |
| `tests/identity/` | `test_identity.py`: no Saqr Tech colour in a shipped file (Wasl's files excepted), the bundled faces and their registration, no network font, `font-src chrome:` on the new tab, `@import` before any rule, the 1 px focus line, the plain mark and its tab icon, menus that open in 150 ms and close at once; standard library only | Runs in `security.yml`; keep it in step with `docs/design/IDENTITY.md` |
| `tests/defaults/` | `test_defaults.py`: the defaults a fresh profile gets from `settings/prefs.js` and `settings/firstrun.json` (tabs above the address bar and first run preselecting them, no empty bookmarks toolbar, no default tiles, the new tab hero, DNS over HTTPS only from Settings, no network geolocation or region lookup, tab unloading and density); standard library only | Runs in `security.yml`; keep in step with `.agents/memory/two-tab-layouts.md` and `decisions-2026-12-17.md` |
| `tests/rebase/` | `test_rebase_check.py`: the l10n and preference rules of `scripts/rebase-check.py` on small fake Firefox trees | Runs in `upstream-check.yml`; add a case with every new rule |
| `tests/bench/` | `bench.py` compares Sadim with stock Firefox ESR and other browsers on one machine (cold and warm start, memory with five sites and at 1, 10 and 50 tabs of `sites.json`, idle CPU, wakeups and disk writes, the new tab's elements, fonts and pictures, Speedometer 3.1, page load, smoke list, console errors; median and IQR; `--set` for a one-pref variant of a Gecko build; OOM kills read from its own cgroup), `test_bench.py` its logic without a browser; `protection_bench.py` with `protection_chart.py`, `protection_rounds.py`, `sites.json` and `PROTECTION.md` measures blocking on 50 sites (SShield with `--shield-bundle`); `ubo_startup.py`; `requirements.txt` | Before calling a build ready: an idle machine, at least 10 rounds (7 for Speedometer); a regression over 5% blocks it, a spread over 5% settles nothing (`docs/PERFORMANCE.md`). Gecko on Linux reads `/proc/meminfo`, not a cgroup limit, so a capped scope cannot test tab unloading |
| `tests/privacy/` | `blocking.py` (requests, blocking, bytes, memory and breakage per setup over `sites.json`), `startup.py` (an add-on's start-up cost), `site_panel.py` (the site panel's controls on a build, English and Arabic) | Run `blocking.py` three times per setup and compare medians |
| `tests/performance/` | `rules.test.mjs` (the performance rules under Node), `defaults.test.mjs` (`SadimDefaultPrefs` holds and releases) and `test_performance.py` (the memory saver, energy saver, data saver and Settings rows in a built Sadim, through selenium) | Run `test_performance.py` on every build that changes `components/sadimperformance/`; not in CI |
| `tests/warnings/` | `rules.test.mjs` (the warning rules and patch 0161's wiring under Node, in `unit-tests.yml`) and `settings.py` (a built browser against a local update server named by the AppUpdateURL policy: no warning on a fresh profile, the update line after a failure that follows an answer) | Run `settings.py` on a build before calling a warnings change done |
| `tests/vpn/` | Node tests of `vpn/SadimVPNConfig.sys.mjs`: WireGuard parsing, refusals (no DNS, partial routes), proxy checks, rule precedence | `node --test tests/vpn/*.test.mjs`; not in CI |
| `tests/arabizi/` | `run.mjs` scores the Franco-Arabic converter on `dev.tsv` and the held-out `heldout.tsv` | Report the held-out number, not the dev one; not in CI |
| `tests/update/` | Unit tests for `make-update-xml.py`, `sadim-version.py` and `sign-mar.sh`, `respin.py`, `serve.mjs` (a local stand-in for the GitHub releases), `apply_update.py` (a real N to N+1 update over Marionette); `README.md` | Throwaway keys only in temporary folders; run by `updates.yml` and `release.yml` |
| `tests/crash/` | Unit tests for `scripts/crash-summary.py` (symbols, signatures, the module threshold, the record's shape) | Standard library only; run by `updates.yml` |

## 4. How the system actually works

Build (M1). `build-windows.yml` and `build-linux.yml` run the same steps on `ubuntu-24.04` (after `scripts/ci-disk.sh`
makes room and `scripts/ci-swap.sh` adds swap). The
Windows job first reruns `scripts/make-branding-art.py` and `scripts/sync-icons.mjs` and fails if `brand/sadim/`,
`branding/sadim/`, `theme/` or the add-on's and home page's icons differ from what is committed; it then installs
`msitools`. Both install Rust, hash the branch name into `CACHE_SCOPE` so every cache key and restore-key is the
branch's own (owner's decision, 2026-12-10), and restore `~/.mozbuild` and the sccache directory from GitHub's
Actions cache (10 GB per repository, oldest entries evicted; sccache is capped at 2.5 GB on Linux and 1 GB on Windows). They run `scripts/fetch-source.sh` (Mozilla's signatures and sha256 checked), `scripts/fetch-l10n.sh
engine ar` and `scripts/apply.sh`, set `MOZ_BUILD_DATE` once for the job, and run `./mach configure`. On a cache
miss configure bootstraps clang, the sysroot, Wine, the Visual Studio and Windows SDK files (Mozilla's `get_vs.py`),
sccache and the other toolchains. The build compiles through sccache. A release (`release.yml` with `optimize: true`) adds PGO (a profiling run under
Xvfb) and LTO on Linux; Windows has neither, and pull request and by-hand builds have neither. `./mach package-multi-locale` packages English and Arabic in one
package. Windows then runs `scripts/make-installers.sh`, which makes an English and an Arabic installer from the zip
(Mozilla's NSIS installer with patches `0020` to `0023`: per user in `%LOCALAPPDATA%\Programs\Sadim`, `HKCU` only,
no telemetry, the uninstaller keeps the profile unless asked), and fails if one is more than 10% larger than
Mozilla's ESR installer in its language. Linux adds `packaging/linux/sadim.desktop` and the icons in hicolor layout
to the tar.xz (`docs/INSTALL.md`). Both run `./mach repackage mar` and `scripts/make-update-xml.py info` on the
package, unsigned, and fail if the MAR's build ID is not the one compiled into libxul or `xul.dll`. The job hands
its files to `publish-draft.yml` through the Actions cache, and that job, the only one with write access, puts them
on the branch's draft release "Test build: `<branch>`" (Releases page, write access only). Pull requests from forks
build but never publish. When the pull request closes, `delete-draft.yml` deletes its draft.

`scripts/apply.sh <source> <platform>` changes the tree in this order. Patches in name order. The Private window with Tor:
`components/tor/` to `browser/components/sadimtor`, tor from `scripts/fetch-tor.sh`, `sadimTor.ftl` per locale. The
VPN: `vpn/` to `browser/components/sadimvpn`, with wireproxy downloaded and checked against the sha256 in
`vpn/wireproxy.json`. The other `components/` folders, their strings as `browser/sadim/*.ftl`. Branding: Mozilla's
`unofficial` folder copied to `browser/branding/sadim`, `branding/sadim/` over it, and `settings/prefs.js` as its
`firefox-branding.js`; then `settings/firstrun.json` appended as `browser.aboutwelcome.screens`, and
`settings/locked-prefs.js` appended so its `locked` values win over any user value. Saqr Icons over Firefox's icons
(`theme/`, each target must exist), then Sadim's own theme files (`theme/**/sadim/`, each target must be new) and
the Sadim mark from `brand/sadim/`. The site panel (`privacy/`), features (`features/` to
`browser/components/sadimfeatures`) and the Arc importer (`arcimport/` to `browser/components/migration/sadim`). The
Sadim tile over Mozilla's fox illustrations and the Sadim mark over the sidebar's Firefox logo, which Settings'
About and language sections also show. The search configuration (`scripts/make-search-config.py`), the new tab's
site icons (`newtab/tippytop/`), the built-in add-ons (`extensions/`, with the Arabic font), the home page
(`homepage/`) and the tab layouts (`tabs/` to `browser/components/sadimtabs`). String overlays
(`scripts/apply-l10n.py` for en-US, then each locale in `l10n/` with Sadim's brand names). Sadim's update
certificates over Mozilla's (`updates/certs/`). The sponsored shortcut (`sponsored/` into the new tab's `lib/`).
`international/`, Mozilla's Arabic dictionary and IBM Plex Sans Arabic for web pages, then the about:license page and its notices (`licenses/`, `patches/0162`). Last, `scripts/check-prefs.py`
checks every pref name in `settings/prefs.js` and `settings/locked-prefs.js` against the tree, and the mozconfig is
copied.

Frame and languages. `patches/0002-sadim-theme.patch` imports Sadim's theme from Firefox's token files, so Wasl's
colours and the Arabic font apply to the frame, Firefox's pages and the new tab, while Firefox's shapes stay. The
interface language follows the system (`intl.locale.requested` is empty) until the first-run screens set it: the
first start opens `about:welcome` with Sadim's screens (language and tab position, default browser, ready), whose
strings are Sadim's own `firstrun.ftl` (`patches/0025`); `patches/0024` lets a screen set the language. Other
languages install as Mozilla's signed language packs with Sadim's names (`patches/0130`): a bar on the first window
offers the system's language when it is not built in and installs the pack only when the user presses its button
(`patches/0138`), and Settings, Languages offers all 103. The search region comes from the system's locale with no
network lookup (`patches/0131`). Every regional feature is a switch in Settings, Languages, Regional, off by
default (`international/`, `docs/research/international.md`). SaqrCorp/SadimBrowser #133's answer to the owner's rule
of 2026-12-18 (`.agents/memory/regional-by-os-region.md`) shows that group only in MENA, by the system's regional
format or a Region group for everyone (Automatic, then every country), and makes the Hijri date and Franco-Arabic help
on there by default, on the default branch with sticky prefs, never in the profile; not yet ported here (section 7,
Arabic and languages).

Tabs (`tabs/`, `docs/research/tab-layouts.md`). Tabs start above the address bar; the Arc-style sidebar is one
switch away (Settings, Tabs and browsing; the tab context menu; the toolbar context menu; first run, which offers tabs
on top first). The sidebar default of 2026-12-16 was withdrawn on 2026-12-17. With vertical tabs on,
the address bar stays in the toolbar at the top (owner, 2026-12-16), and the sidebar holds pinned tabs in a grid, the
tab list ending in a + alone (so "New tab" is written once), tab groups as folders with the folder icon in the group's
colour, and spaces at the bottom with a + to add one. The owner asked on 2026-12-18 "why making new tab button is not
clear? why there is two '+' buttons?"; SaqrCorp/SadimBrowser #128's answer is one written "+ New Tab" row, New space
in the menus and the switcher from the second space (`.agents/memory/decisions-2026-12-18.md`), not yet ported here
(section 7, Tabs). Focus mode (`SadimFocus.sys.mjs`, both layouts, off) thins the toolbar to a 24 px
line and hides the tab strip or the sidebar until the frame grows over the page. In public SadimBrowser #129
(2026-12-18, not yet in this repository) the pointer at the top of the window grows the line and the window's edge
brings the sidebar in as a glass panel on the page card's edges, each after 50 ms and gone 150 ms after the pointer
leaves; turning the mode on or off moves the page, the line and the sidebar from where they were drawn in 250 ms by
`transform`; and a focus button sits at the toolbar's end. The frame round the page is glass:
`SadimTabs.initFramePicture` puts the new tab's picture (`framePictureOf` in `SadimTabsModel.sys.mjs`: the saved
`moz-newtab-wallpaper://` picture of the day or the built-in one, never a remote address) in `#sadim-frame-picture` at
the back of the window, and `tabs.css` draws it blurred under the frame's translucent tone; never in a private window,
under a user theme, forced colours, high contrast or reduced transparency. Spaces are Firefox containers
(`SadimSpaces.sys.mjs`), and a new tab opens in the window's space (`patches/0151`). `patches/0150` registers the
folder in the build, `SadimTabs.init` at each window's delayed startup and the Settings items. Horizontal tabs keep
Firefox's 100 ms open and close; vertical tab rows are instant.

The Wasl panel (`extensions/wasl/`). `scripts/apply.sh` copies it into `browser/extensions/` with the fonts, and
`patches/0041` packages it as a built-in add-on. Pages run in Gecko's sandboxed content processes; the frame runs in
the parent process; the add-on runs in the extension process and shows its panel in Firefox's sidebar. Firefox's
own chatbot sidebar shows Wasl's web app beside it (`patches/0003-wasl-provider.patch`, `browser.ml.chat.*`), the
entry that signs in today, and Ctrl+Alt+X (Control+X on macOS) opens that one; it goes once Wasl's tab-handoff
sign-in lets the add-on sign in. The panel has no network access and talks to the background script over a
`runtime.onConnect` port, which the background accepts only from its own panel (`lib/guard.js`). The background
holds the session token. When the user presses Attach, it reads the active `http` or `https` tab with
`scripting.executeScript`, trims it to 24,000 characters and shows a preview; on Send it posts the question and the
attachment to the Wasl gateway's `POST /api/chat` as a temporary chat and streams the answer back to the panel. The
page actions take the same path: a click in the page's Wasl submenu, or `window.SadimWasl.run()` from the frame (set
by the add-on's experiment API in the parent process), opens the panel; the background reads that tab's page or
selection and hands it to that window's panel, which sends Summarise, Explain and Translate at once and waits for
the question on Ask.

Search. `patches/0043` points Firefox's search service at `sadim-search-config-*` collections that only exist as
dumps in the build. `scripts/make-search-config.py` copies Mozilla's engines and icons and adds Nour from
`search/nour.json`, so Firefox's own selector makes Nour the default («نور» in Arabic) and its suggestions come from
Nour. The new tab has no default or pinned shortcuts (`settings/prefs.js`); icons for sites the user visits come
from `newtab/tippytop/`. DuckDuckGo comes second (`search/nour.json`): the default for interface languages Nour
does not serve (Nour answers in English and Arabic only) and the first one-off button elsewhere, without Mozilla's
partner code (`withoutPartnerCodes`).

Home page (`homepage/`, `docs/research/home-page.md`). `scripts/apply.sh` copies `homepage/lib/` to
`browser/extensions/newtab/sadim/` and appends `homepage/locales/*/newtab.ftl` to Firefox's. `patches/0120`
packages it as the new tab's `data/sadim/` and adds `SadimHomeFeed` to the new tab's feeds; `patches/0121` loads
`home.css` and `SadimHome.mjs` from `chrome://newtab/content/sadim/` in every page the new tab renders from. The page
module adds its blocks after Firefox's shortcuts (no change to Firefox's bundle) and asks the feed for its state with
a `SADIM_HOME` action (`hello`, `set`, `firefox`, `layout`, `cities`, `protections`); the feed answers that tab with
`SADIM_HOME_STATE` and broadcasts on a pref change. Only the feed, in the parent process, fetches: the picture of the
day (Wikimedia Commons, once a day, saved in the profile and shown as `moz-newtab-wallpaper://`), the weather (one
request to Nour's `/api/v1/here` while a new tab is visible, cached 30 minutes, with `?lat=&lon=` for a picked city)
and the news (Nour), each only when turned on. In a private or Tor window the feed answers with the clock only and
fetches nothing; `patches/0123` adds a clock to `about:privatebrowsing`. Prayer times and dates are computed on the device. Settings,
Home shows the same rows (`patches/0122`), and its wallpaper link opens the page's panel at
`about:home#sadim-customize`.

Sponsored shortcut (`docs/MONETIZATION.md`). `patches/0110` asks `SadimSponsored.sys.mjs`, which reads a list signed
with a key in `PINNED_KEYS`, downloaded at most daily from `browser.sadim.sponsored.listURL` or read from a test
file, and picks one campaign for the reader's country and language on the device. The list address is empty and no
key is pinned, so nothing is fetched or shown.

Privacy (`docs/research/privacy-security.md`). `settings/prefs.js` turns on HTTPS-Only, cookie banner rejection,
Global Privacy Control; DNS over HTTPS is off (`network.trr.mode` 0) and offered in Settings with Quad9 first. Tracking protection's level only sticks as a user value,
so `SadimPrivacy.init()` (called by `sitePanel.js` in each window, once per session) sets Strict once per profile and
marks it done in `sadim.privacy.etpDefaultApplied`. The site panel's "This site" section stores each rule as a
Firefox permission: `sadim-javascript` deny (fed to the script security manager's domain policy, which every content
process applies), `https-only-load-insecure` on the http:// origin, and `cookie` session (cleared by Firefox's
sanitizer at shutdown). SShield is built (`docs/SHIELD.md`, design in `docs/design/protection.md`); its key is pinned and it reads the signed lists SadimBrowser's `shield-publish.yml` puts on `sadim-shield.sqr.workers.dev`.

Private window with Tor (`docs/research/tor-window.md`). File, New private window with Tor (Alt+Shift+N) runs a
second Sadim process on `<profile local folder>/tor-window/profile`, after writing its `user.js` from
`components/tor/profile/tor-window-prefs.js`. That process starts the bundled tor from `browser/tor/` with no torrc,
owns it through the control port (tor exits with it), points the SOCKS proxy at tor's port once tor reports one and
holds page loads on `about:sadim-tor` until then. A proxy filter gives each site its own circuit. Bridges are saved
in `tor-window/bridges.json` by Settings or `about:sadim-tor` and applied to a running tor at once. In normal windows
a `.onion` load is stopped with an offer to open it in a Tor window, and an `Onion-Location` header shows ".onion
available" in the address bar.

VPN (`vpn/`, `docs/research/vpn-handler.md` section 12). The user adds their own WireGuard file or SOCKS5, HTTP or
HTTPS proxy in Settings, VPN, and picks a rule per profile, private windows, container, or (from the toolbar panel)
window. `SadimVPN` registers a channel filter at position 0xffff at `browser-before-ui-startup`. For each request it
picks the rule (window, then container, then private, then profile), skips local addresses and DNS over HTTPS, and
answers with the connection's proxy. A WireGuard connection starts a wireproxy bridge on a loopback port with random
credentials. A connection that is down answers with a closed loopback port that resolves names itself, so nothing is
looked up locally (the kill switch), and pages show the VPN error page (`patches/0071`); a reload reconnects. An exit
check through the connection shows the exit's country.

Performance. `components/sadimperformance/` is copied into `browser/components/` with its strings as
`browser/sadim/performance.ftl`, and `patches/0100` lists it in the build. At idle startup it starts the memory
saver, which every minute unloads tabs not selected for the chosen time (`sadim.memorysaver.*`) through Firefox's own
`TabUnloader` and `discardBrowser`, asking the page first, and the energy saver, which reads the battery and, on
battery, sets lower defaults for the frame rate and background timers and turns off the frame's animations
(`sadim.energysaver.*`). The data saver starts with the first window (`windowDelayedStartup`, so restored tabs load
under it) and, while `sadim.datasaver.enabled` is true (off by default, Settings, Performance, "Use less data"), sets
`DATA_SAVER_PREFS` on the default branch: no autoplay, no video download before play, animated pictures once, no
prefetch, DNS prefetch or speculative connection; off restores the defaults, or `DATA_SAVER_FALLBACKS` for the two
`media.preload.*` prefs ESR 153 has no default for. On a test page it cut 8,920,391 bytes to 113,841
(`docs/PERFORMANCE.md` section 5).

Import from Arc. The import wizard (Settings, Import data) lists Arc (`patches/0140`) when its folder exists
(`patches/0141`, or `sadim.arcImport.dataDir`). For Arc it adds a "Spaces and pinned tabs" checkbox and the counts
of spaces, pinned tabs and folders in its summary line (`patches/0143`, `0144`). `ArcProfileMigrator` imports Arc's
Chromium data per profile, its Favorites and spaces as toolbar bookmarks, and, as the SESSION resource, each space as
a container with its pinned tabs and its top-level folders as collapsed tab groups, then reports what opened on the
wizard's progress page (`docs/research/arc-import.md` sections 6 and 7).

Features (`features/`, `patches/0090` to `0097`). At each window's delayed startup `SadimFeatures.init` links
`browser/sadim/features.ftl`, loads `features.css` and adds F2. When Firefox loads its address bar actions,
`QuickActionsLoaderDefault.load()` calls `SadimQuickActions.load`, which adds Sadim's actions and removes help and
Labs. F2 runs `gURLBar.search(">")`, Firefox's Actions mode, whose provider (`patches/0095`) lists only the actions
that can run now, ordered and headed by `SadimActionsList` (Tabs, Page, Sadim, Settings), each with the shortcut of
its Firefox `<key>`; `features.css` draws them as one row each, about eight visible, the rest scrolling. The split
view picker (`about:opentabs`, `patches/0096`) sits on the neutral surface in a flat panel. The Wasl action shows
only when `window.SadimWasl.run(action, window)` exists, the Tor action only while the `Tools:SadimTorWindow` command
(`patches/0061`) is enabled, which it is only when tor is bundled. Reader view
links `reader.css` and calls `SadimDates.showReaderDate` after the reading time. With `sadim.regional.hijri.enabled`
on (off by default), mozIntl's `DateTimeFormat` writes dates in the Umm al-Qura calendar and the reader adds the
Hijri date; the Settings, Languages, Regional group («إقليمي», `sadimRegional`) sets it. Read later (`patches/0097`):
the page context menu and the actions list save the page as a bookmark in a "Read later" folder, and the
`SadimReadLater` actor's child sends the reader-mode article to the parent, which writes it to the profile; reader
view opens that copy offline. Private windows are refused, and deleting the bookmark or the remove action deletes the
file. The parent answers only its own child (`tests/security` `ALLOWED`, `docs/SECURITY.md` R2.7).

Updates (`docs/RELEASE_ENGINEERING.md`, `docs/RELEASING-UPDATES.md`). Every build has Firefox's updater on, trusting
only `updates/certs/` (`patches/0031`) and reading
`https://github.com/SaqrCorp/SadimBrowser/releases/download/updates/%CHANNEL%-%BUILD_TARGET%.xml` (`patches/0030`):
static files, one per channel and platform, on the `updates` prerelease. `scripts/apply.sh` stamps the version from
`version.txt` (`scripts/sadim-version.py stamp`), and `mozconfigs/common` sets the channel and MAR channel IDs from
`SADIM_UPDATE_CHANNEL`. Pull request and hand builds are `test` (`153.9.0.1a0`), for which no update file exists.
`release.yml`, run by hand on `main` with a channel, plans the version (`dev` `153.9.0.1a1`, `beta` `153.9.0.1b<n>`,
`release` `153.9.0.1`), builds both platforms with `optimize` (Linux PGO and LTO) and crash report symbols, then,
after the owner approves the `release` environment, signs and verifies each MAR, writes the update files (with
`openURL` for a beta or release whose notes in `site/releases/` are published) and `tests/update/apply_update.py`
updates an unpacked build to a respin of itself. Dev replaces the rolling `dev` prerelease and uploads `dev-*.xml`
at once. Beta and release stage a draft with `release/channels.json`; the owner publishes it and merges that file
into `updates/channels.json`, and `publish-updates.yml` writes every channel's files with
`scripts/make-update-xml.py manifests`. A dispatch of `publish-updates.yml` with `halt` empties a channel at once.
Firefox opens a post-update page, `openURL` included, only when Gecko's version changes (`needHomepageOverride` in
`BrowserContentHandler.sys.mjs`), and every Sadim release on ESR 153.9.0 keeps Gecko 153.9.0, so an update between
them opens nothing (the owner's report on beta 153.9.0.1b3, 2026-12-18; section 7, Updates and release).

Crash reports (`docs/RELEASE_ENGINEERING.md` section 10). The crash reporter is built and posts to
`https://sadimbrowser.sqr.workers.dev/crash/submit` only when the user ticks "send", unticked by default
(`patches/0035`), with the `extra` part reduced on the device to `SADIM_REPORT_ANNOTATIONS` and no minidump
(`patches/0035`, `0036`); the tab crash page has no comment or address box (`0037`). The Worker
(`worker/src/crash.js`) keeps the crashing thread's first frames as module, debug ID and offset and adds one to a
daily count in D1, refusing test builds. `crash-summary.yml` reads the counts with `CRASH_READ_TOKEN`, names
functions from the symbols on each release (`scripts/crash-summary.py`) and commits `crashes/YYYY-MM-DD.json`.

The planned rest (`docs/ARCHITECTURE.md`): the chat carries Sadim's app tools; Wasl hands a proposed action back as
a `client_tool` event, Sadim shows a card, and runs it through WebExtension APIs only after the user presses Run.
Add-ons come from addons.mozilla.org, signed by Mozilla; Sadim's catalogue over AMO's API is `[CONFIRM]`.

## 5. Invariants

- English and Arabic are equal. Every user-facing string exists in both;
  Arabic is written natively, never machine-translated; layouts work
  right-to-left.
- Defaults are international for everyone, and regional features show and turn on only in MENA: the Arab League, Iran
  and Turkey, not Israel (owner, 2026-12-18, replacing the 2026-12-11 rule that kept them off everywhere, MENA
  included). The region is the country the system's
  regional format names or the one picked in Settings, Languages, Region; never the IP address, the interface language
  or a request. In MENA the Hijri date and Franco-Arabic help start on, as defaults never written into the
  profile and never over the person's choice, and prayer times and qibla, Ramadan mode and regional sponsored
  shortcuts show and stay off; elsewhere no
  regional row, switch or action appears. English copy, and any language but Arabic, never names Arabic, Arabic-only
  features or regional features. Arabic-Indic digits are a choice, never set by the region, and their switch shows in
  MENA and in any Arabic interface; SaqrCorp/SadimBrowser starts them on in an Arabic interface (owner, 2026-12-15),
  and this copy still starts every interface with Western digits.
  The switches live in Settings, Languages, Regional, and the new tab's customise panel, with no tile in Settings'
  Built into Sadim (owner, 2026-12-18). The interface language following the system is localisation, not a regional feature
  (`.agents/memory/regional-by-os-region.md`, `.agents/memory/international-defaults.md`). Built in
  SaqrCorp/SadimBrowser #133; this repository's code still keeps every regional feature off everywhere (section 7,
  Arabic and languages).
- Every public claim points to something that exists (the proof rule).
- Every interface icon Sadim adds or replaces is a Saqr Icons outline icon (24 grid, 1.75 stroke, square caps),
  fetched by `scripts/sync-icons.mjs` (or its sibling scripts) at the pinned commit. No other icon set, no emoji as
  icons. Icons mirror right to left only when they point a direction (`.agents/memory/saqr-icons.md`).
- No animation by default: something moves only to show where it came from or went (opening and closing, 150 to
  250 ms); hover, focus and press change colour only; reduced motion makes every change instant (`docs/DESIGN.md`,
  Motion; owner rule, 2026-12-11). Decided exception: horizontal tabs keep Firefox's 100 ms open and close, and
  vertical tab rows are instant (`.agents/memory/decisions-2026-12-11.md`). The website (`site/` in the public
  SaqrCorp/SadimBrowser) has one motion system of three kinds (owner, 2026-12-17, replacing the stage's scroll moment
  of the same day), proposed in SadimBrowser #120 and landing with SadimBrowser #125, which carries #120's commits.
  It uses the tokens of SaqrCorp/saqrcorp.github.io's motion references note
  (https://github.com/SaqrCorp/saqrcorp.github.io/blob/main/docs/research/2026-12-17-motion-references.md): arrive
  (fade plus a 1rem rise, 500 ms on `cubic-bezier(0.215, 0.61, 0.355, 1)`, siblings 80 ms apart, once, hidden first
  only under `.js`, shown at once while it holds the keyboard's focus, never tied to the scroll position); show the
  product working (a drawing's beats or a home scene play once when 60% of it shows, or 60% of the screen's height
  where it is taller, rest on the last frame and end within 5 s, replaying only after leaving the screen, so no
  pause button; since SadimBrowser #136 the home page's three scenes are drawn in the page, inline SVG whose markup
  is the last frame, played by `site/assets/motion.js`, with no clip (Karim, 2026-12-19;
  `.agents/memory/motion-graphics.md`); respond (menus and a download's next step in 150 ms, hover colour only).
  Opacity and transform only, except that a scene may also draw a stroke or move a part along a path, all under
  `prefers-reduced-motion: no-preference`, whole without script, mirrored in Arabic; no loops, floats, breathing,
  backdrop motion or hover tilts.
- Sadim changes colours, not Firefox's shapes: buttons, toggles, cards, menus and panels keep Firefox's radii and
  shadows; no pills, Sadim shadows or gradients (`docs/DESIGN.md`, Frame). Dated exception (owner, 2026-12-16): glass, a
  translucent surface with a backdrop blur over the picture of the day and a thin light line, no shadow, on the
  sidebar layout's frame and the new tab only (`docs/design/SYSTEM.md` section 1.4). Rooms (Karim, 2026-12-19;
  `.agents/memory/rooms-redesign.md`) ends the exception: no glass by default, focus mode included; the window is one
  solid ink room, and the page, the side panel and the tabs sidebar are cards in it with 14 px corners, 10 px apart.
  Public SaqrCorp/SadimBrowser #137 builds it; this repository's code keeps the glass until #137 is ported (section 7).
  Glass comes back only as the option Karim asked for the same day, off until the person turns it on, on the floating
  layer with a solid twin (`company/design/2026-12-19-motion-and-material.md` rules 7 and 8), in its own pull request.
- Two tab layouts ship and stay: horizontal by default, the Arc-style sidebar one switch away; a change to the frame,
  toolbar or sidebar is checked in both, in English and Arabic (`.agents/memory/two-tab-layouts.md`).
- No hype words. See SAQR_AGENT_INSTRUCTIONS.md §1.5 and brand/SAQR_TECH.md.
- Every dependency gets a one-line reason in the dependency record,
  `docs/DEPENDENCIES.md`.
- Report results honestly. Never claim something works that was not run.
- Never commit secrets.
- The code is MPL-2.0 (`LICENSE`). Wasl is proprietary (`UNLICENSED`): copying its code here needs the owner's
  release under MPL-2.0 first. twlm-playground is Apache-2.0: its code may be reused with its licence and notices
  kept (`extensions/wasl/`).
- The built-in add-on is the Wasl panel to keep. Firefox's chatbot sidebar shows Wasl's web app beside it only until
  Wasl's tab-handoff sign-in lands, with its page, menu and selection shortcuts locked off; a new Wasl entry point
  goes through the add-on (`.agents/memory/assistant-is-wasl.md`, 2026-12-11).
- Wasl panel chats are temporary by default (decided 2026-12-09); saving them to the account is an opt-in setting.
- The assistant never sees a page the user did not attach, and no app tool that changes anything runs without the
  user's click (`docs/ARCHITECTURE.md` sections 4 and 5).
- A web page can never call a Sadim feature: no privileged page loads web content, no message listener or Experiment
  API answers a page, and the Wasl add-on answers no message from a page (`docs/ARCHITECTURE.md` section 2). A Sadim
  window actor's parent may answer only its own child actor, read-only, with every input from the child bounded and
  the page's address taken from the actor's manager, never from a message; each such actor is listed in
  `tests/security` `ALLOWED` with its reason (SShield's today, `docs/SECURITY.md` R8.4).
- The Wasl session token stays in the Wasl add-on and goes only to the Wasl gateway.
- The Tor window connects only through tor and fails closed: its proxy points at a closed port until tor answers,
  name lookups and UDP are off, and a load made before tor is ready waits on `about:sadim-tor`. Its preferences are
  rewritten before every launch (`docs/research/tor-window.md` sections 3 and 4).
- Ads are contextual only: one sponsored shortcut from one signed list for every reader, matched on the device by
  country and language; labelled «إعلان» / "Sponsored"; never on sensitive topics; no impression or click address, no
  identifier, no cookie; images inside the list (`.agents/memory/sponsored-content.md`). The label is plain muted text
  on its own line under the name, never a pill, a border or a background (owner, 2026-12-11). A campaign marked
  `"regional": true` shows only after the reader turns on `sadim.regional.sponsored.enabled` (false; its switch is in
  Settings, Regional) `[CONFIRM]`, and since 2026-12-18 only in MENA, where that switch shows
  (`.agents/memory/regional-by-os-region.md`).
- The new tab is Sadim's own (owner, 2026-12-16): the picture of the day, the plain mark, and one panel shaped like a
  small Sadim window (the greeting, the date, the weather and the time on its head, the search box set 6 px into it),
  glass on the picture, customise behind one button; no default or pinned tiles; shortcuts and news are opt-in. Under
  Rooms (Karim, 2026-12-19; `.agents/memory/rooms-redesign.md`, public SaqrCorp/SadimBrowser #137) it is a card in
  the room: the picture in the page card with one opaque sheet at its bottom, and no search box or mark in the
  middle, since the address field focused on a new tab is the search.
- Ideas, never copies (owner, 2026-12-16): take an idea from another browser, change it into Sadim's own and improve
  it; a screen that could pass for a competitor with the name swapped is redone. A pull request that borrows lists
  each idea, its source and what Sadim improved.
- No strong borders on tabs, buttons and highlightable items, text fields included (owner, 2026-12-16): they use the
  soft `--sadim-line` or none; the address field and search boxes are soft fills with no line at rest, the steel focus
  line only while focused; `--sadim-line-strong` (3:1) stays only on checkbox and toggle edges. The mark is the plain one-colour mark, never a tile or a
  gradient. The weather is one request to Nour, never a third party,
  never a geolocation prompt, never in a private or Tor window. One type scale, a 4 px grid, no shadows, pills or gradients
  (`homepage/lib/home.css`, checked by `homepage/tests/repo.test.mjs`). No prompt, nag, upsell or assistant on the new
  tab (`.agents/memory/new-tab-hero.md`).
- No Saqr Tech colour in Sadim: no gold (`#DAA842`, `#c0902f`, `#8a6420`) and no Saqr ink (`#14171D`) as a brand
  colour; Sadim's colours come from its mark, steel `#3a5a7a` and violet `#6c4f98`. Only the Wasl panel and Wasl's
  chatbot entry keep Wasl's colours (owner, 2026-12-11; `.agents/memory/no-saqr-colours.md`, `tests/identity/`).
- Sadim is never called Firefox and never uses Mozilla's logos (the user agent's `Firefox/` token is for sites, not
  people: `docs/SECURITY.md` M8); every `brand.ftl` value is Sadim's; the "not officially associated with Mozilla"
  statement stays (Mozilla's trademark policy).
- Add-on signing stays on: `xpinstall.signatures.required` is locked true and Sadim signs no add-on. Only built-in
  add-ons in the omni jar skip Mozilla's signature.
- Updates come only from Sadim's host, signed with Sadim's keys; private keys never enter the repository or a pull
  request build; a rollback is a newer build ID, never an older version (`.agents/memory/update-signing.md`).
- Mozilla's security releases ship before feature work, within two days of Mozilla (`docs/RELEASING.md`). Keep the
  patch set small and give each patch a reason in `patches/README.md`.
- Sadim is measured against the Firefox ESR it is built from (`upstream.txt`), on the same machine: Speedometer 3,
  start time and memory with the same tabs open. Budgets against the ESR base are `[CONFIRM]`. `docs/VISION.md` holds
  the other measures. Owner rule, 2026-12-10: `SAQR_AGENT_INSTRUCTIONS.md` §1.6.

## 6. Quick lookup

| I want to… | Go to |
| --- | --- |
| Check brand, voice or naming | `brand/SAQR_TECH.md`, `SAQR_AGENT_INSTRUCTIONS.md` §1 |
| Check UI rules (palette, contrast, RTL) | `SAQR_AGENT_INSTRUCTIONS.md` §2, `docs/design/SYSTEM.md` |
| Check a screen | `docs/DESIGN.md`, then Wasl's `docs/UI_PRINCIPLES.md` and `docs/VOICE.md` |
| See the owner's latest decisions | `.agents/memory/decisions-2026-12-11.md`, `.agents/memory/MEMORY.md` |
| Report or handle a security issue | `.github/SECURITY.md` |
| See the threat model, security requirements and audit findings | `docs/SECURITY.md` |
| See the latest audit, its ranking and what the owner decides | `docs/AUDIT-2026-12.md` |
| See every connection a fresh profile makes | `docs/NETWORK.md` |
| See the plan, engine choice and reuse list | `docs/ARCHITECTURE.md` |
| See why Gecko, and what must not regress | `.agents/memory/engine-gecko-fork.md` |
| See the add-ons store plan | `docs/ARCHITECTURE.md` section 10 |
| Build, or add a preference, patch, string or icon | `docs/ENGINEERING.md` |
| See build minutes and costs | `docs/ENGINEERING.md`, "Build minutes and sccache"; `docs/ARCHITECTURE.md` section 11 |
| Move to a new Firefox ESR, or release | `docs/RELEASING.md`, `scripts/rebase.sh`, `docs/RELEASING-UPDATES.md` |
| Install or test a package | `docs/INSTALL.md` |
| See what other AI browsers do, with sources | `docs/RESEARCH.md` |
| See the research images | `docs/GALLERY.md` |
| See how the Private window with Tor works and what it does not do | `docs/research/tor-window.md` |
| See SShield's first design and benchmark | `docs/design/protection.md`, `docs/research/protection-benchmark.md` |
| See how SShield blocks, updates and is signed | `docs/SHIELD.md` |
| See what ships next and what it costs | `docs/ROADMAP.md` |

## 7. Known drift, gotchas and open questions

Status and branding

- Native Arabic review deferred (owner, 2026-12-11; `.agents/memory/decisions-2026-12-11.md`): the current Arabic
  stands, and every Arabic string or wording marked `[CONFIRM]` for a native read stays marked until a later review.
- Section 1 says nothing is released, but the beta 153.9.0.1b1 was published on SaqrCorp/SadimBrowser's releases on
  2026-12-14 (read 2026-12-15 for `company/papers/`). Section 1, section 2 (Deploy) and `docs/ROADMAP.md` need the
  beta.
- Builds are behind the `build` label (2026-12-11). In the 30 days to 2026-12-11 the two builds were $67.89 of
  SadimBrowser's $68.77 and of the org's $103.75 on Blacksmith: 67 Linux builds (p50 37 minutes, $0.59) and 75 Windows
  builds (p50 23 minutes, $0.37), on `blacksmith-8vcpu-ubuntu-2404` at $0.016 a minute (blacksmith.sh/pricing and
  Blacksmith's runner list, read 2026-12-11), before every build moved to GitHub's free runners the same day. A pull request now builds only while labelled: `gh pr edit <n>
  --add-label build`, then remove the label once the build you need has run. A push to `main` and a run by hand always
  build. A pull request from a fork never builds. A run that will not build gets its own concurrency group, so an
  unlabelled event never cancels a labelled build. Details: `docs/ARCHITECTURE.md` section 11.
- The repository is public since 2026-12-11 and every build runs on GitHub's `ubuntu-24.04`, with no Blacksmith option
  left (owner, 2026-12-11: Blacksmith is billed and its invoice is unpaid). Disk, memory and time on it are measured in
  `docs/ARCHITECTURE.md` section 11. GitHub's Actions cache is 10 GB per repository and one branch's build caches
  were 9.8 GB, so older caches are evicted and a build that loses its toolchains fetches them again. Public review
  (2026-12-11): no workflow checks out a pull request's code under `pull_request_target`; the two secrets are read
  only by `release.yml` on a `v*` tag; two old commits carry a personal email address as author, which a public
  history keeps; the `research-gallery-2026-12-11` prerelease (third-party screenshots and designers' pages) and
  `docs/design/mockups/assets/` were public then. On 2026-12-18 both are only in this private repository, and
  SaqrCorp/SadimBrowser has neither.
- Review of pull request #31 (2026-12-11), found and not fixed in it: Settings' Regional group is built by two modules
  (`features/sadim-regional.mjs` adds the Hijri row, `international/browser/components/preferences/sadim/regional.mjs`
  the rest); patches 0047, 0095, 0122, 0123 and 0131 carry logic that no unit test reaches (16 to 68 added lines
  each); shipped code reads two test hooks, `sadim.home.here.testFile` and `browser.sadim.sponsored.testFile`, that
  replace a network answer with a local file; `scripts/sync-icons.mjs`, `sync-privacy-icons.mjs` and
  `sync-vpn-icons.mjs` repeat the same fetch and write; `release.yml` refuses to run without
  `SADIM_SAFEBROWSING_KEY` while Safe Browsing stays off until the owner decides (below), so no release can run yet;
  the Arabic-Indic digits switch also sets `bidi.numeral`, which changes digits in every web page `[CONFIRM]`.
- The first code is the M1 build (2026-12-10). Nothing has been released. Pull requests #13 to #30 were combined on
  2026-12-11 (`CHANGELOG.md`).
- Under WebDriver (geckodriver, selenium) the new tab is blank: WebDriver's recommended preferences set
  `browser.newtabpage.activity-stream.testing.shouldInitializeFeeds` false. A capture or test of the new tab sets it
  true.
- `branding/sadim/` uses the owner's Sadim mark (row 1 of `docs/design/Branding.svg`, 2026-12-10). Open `[CONFIRM]`:
  square tiles as drawn or rounded corners; the private-window tile (white mark on `#2B203D`, the mark's violet at 40%
  over black, since 2026-12-11); a Sadim wordmark (none exists, so the About dialog sets "Sadim" in the system font
  and the new tab sets it in Sora). Below 32 px the tile drops the thin second underline and the
  shadow, which blur. Rows 2 and 3 of the board are the Zaki and Nour marks and stay out of Sadim's branding;
  `Elements.svg`'s third-party logos are not used, and its "Zaki Ai" panel label is superseded: the panel is Wasl,
  with the Wasl mark (`.agents/memory/assistant-is-wasl.md`). macOS-only `Assets.car` and `dsstore` are still
  Mozilla's (copied from `unofficial`); replace them in M5.
- `brand/SAQR_TECH.md` section 4 lists "Sadim (browser)" and "Nour (search)" as parked. Both stay off the public
  website until a demo exists (decided 2026-12-09 for "a browser that opens pages"; mapped to M2 `[CONFIRM]`).
- The spelling is Sadim (decided 2026-12-09). This repository's copy of `brand/SAQR_TECH.md` is corrected; the
  original in SaqrCorp/saqrcorp.github.io still says "Sadeem" until it gets the same change.
- The engine changed on 2026-12-10 from Tauri on the system WebView to a Firefox fork. Anything still mentioning
  Tauri, webviews or a Rust host as Sadim's stack is stale, except the dated notes in `docs/ARCHITECTURE.md` section 1
  and `docs/RESEARCH.md` section 3.6. twlm-playground's `src-tauri/src/wasl/` is still the source of the Wasl client
  port.
- `MOZ_APP_VENDOR` is `SaqrTech` (`patches/0001-app-vendor.patch`), so profiles live in `%APPDATA%\SaqrTech\Sadim`.
  The spelling without a space `[CONFIRM]`.
- `-vendor-short-name` is Saqr Tech, so Firefox strings that mean Mozilla would say Saqr Tech. `l10n/en-US/` fixes
  the quarantined-sites, abuse-report and Mozilla-sites strings, Settings' data collection section (with
  `patches/0042`: it says Sadim sends nothing and drops the reporting switches), `about:glean` and
  `about:third-party`, which trusts modules signed by "Mozilla Corporation" (`ModuleEvaluator.cpp`). Check the
  English and Arabic overlays for those pages again on each rebase.
- The About dialog has no terms link (Sadim has no terms yet `[CONFIRM]`), and its privacy link opens Sadim's privacy
  settings (`patches/0040`). A privacy notice of Sadim's own replaces it when one exists.
- Even Mozilla's `unofficial` branding says Firefox and Mozilla in `brand.ftl`; replace every value.
- Research images are not in git (owner, 2026-12-11): 1,916 files are in `research-gallery-2026-12-11.zip` on this
  repository's prerelease of the same name (`docs/GALLERY.md`). Third-party screenshots are internal research; their
  reuse rights are UNVERIFIED, so they never go to SaqrCorp/SadimBrowser, which has no such release.

Icons, theme and design

- The frame's toolbar icons are Saqr Icons (`theme/`): back, forward, reload, stop, home, new tab, list all tabs,
  close tab, menu, downloads, extensions; the import wizard's loading icon is Saqr Icons' clock, held still
  (`patches/0145`). Every other Firefox icon is still Mozilla's (`docs/ROADMAP.md` M2), and so is the short reload and
  stop animation. Firefox's CSS mirrors reload and menu right to left, which Saqr Icons' rule does not; fix it with
  the Arabic work in M2. The overlay replaces whole files, so a Firefox rename fails `scripts/apply.sh` on rebase;
  `scripts/rebase.sh` lists every such rename at once.
- `vpn/icons/` and the privacy shields are not checked in CI the way `theme/` is; rerun `scripts/sync-vpn-icons.mjs`
  and `scripts/sync-privacy-icons.mjs` by hand.
- The theme overrides Firefox's tokens, not its layout. Firefox pages that set their own colours (for example the
  settings page's selected row) may keep a Firefox detail; fix them in `content.css` when found. The new tab page
  sets tokens on `:root.nova-tokens` after the theme loads, which `tokens.css` matches with one more class.
- `--line-strong` is #6f7682 light and #7d8390 dark (`--sadim-line-strong` in `tokens.css`), so control edges reach
  3:1 on every surface (owner, 2026-12-11).
- The address bar and the new tab keep the concept's radii. Firefox's own focus border in the accent marks the
  focused address bar; the halo is gone.
- The new tab's content security policy (`default-src 'none'`) blocks IBM Plex Sans Arabic from
  `chrome://global/skin/sadim/fonts/`, so the Arabic new tab falls back to the system font (browser console,
  2026-12-10).
- The new tab's Sadim mark (`brand/sadim/`), off by default since 2026-12-11, shows with the Latin wordmark beside it
  in English on a wide page and the mark alone in Arabic: there is no Arabic wordmark «سديم» yet `[CONFIRM]`.
- Motion (owner rule, 2026-12-11): first run turns off about:welcome's staggered screen transitions
  (`browser.aboutwelcome.transitions`); the NSIS progress bar is determinate and stays. A rebase that brings motion
  back into the first run must turn it off again.

Tabs

- Tab layouts: #29's horizontal default replaced #17's vertical one (owner, 2026-12-11). Spaces and the sidebar's
  Settings items apply only with vertical tabs; with horizontal tabs every tab shows. Ctrl+Alt+Z (focus mode's grow) and
  Ctrl+Alt+PageDown/PageUp (spaces) may clash with AltGr letters on Windows layouts `[CONFIRM]`. Ctrl+Alt+Z was kept
  on 2026-12-18 (SadimBrowser #129) because it is Firefox's own sidebar key, which in focus mode would otherwise fold
  a launcher the user cannot see; the focus button and the pointer are the easy paths. The toolbar over the
  sidebar relies on Firefox's element ids (`#navigator-toolbox`, `#nav-bar-customization-target`,
  `#urlbar-container`) and on the open address bar being a top-layer popover that `tabs/tabs.css` places over the
  page; recheck both layouts on every rebase. `sidebar.animation.expand-on-hover.duration-ms` is 200 (Firefox: 400,
  over `docs/design/SYSTEM.md`'s 250 ms cap); recheck the pref name on a rebase.
- Firefox ESR 153 with vertical tabs on from the first start drops reload, the sidebar button and downloads from the
  toolbar (seen on stock ESR 153.9.0). `settings/prefs.js` therefore gives the layout as a default
  `browser.uiCustomization.state` with `browser.proton.toolbar.version` 3, without which an old migration moves the
  sidebar button to the end. A build of the international branch showed the back, forward and sidebar buttons
  after the address bar in reverse order from the second start, stock builds too, cause not found; recheck on the
  combined build.
- The toolbar layout keeps Firefox's two springs around the address bar. Without them the bar fills the toolbar,
  which runs over the tab column, and its list covered the column by 107 px at 1440 px (checklist row 70). With them
  the list stays in the content area while the tab column is at its 250 px default; a column dragged wider than about
  265 px brings the overlap back, as in Firefox. In the Arc-style sidebar `tabs/tabs.css` hides the springs, since
  the address field has its own row. Any layout override must keep both springs.
- A window narrower than about 650 px cuts off the new tab's content with tabs in the sidebar; Firefox will not size
  a window below that. Phones are the Android milestone.
- The sidebar layout here still shows two + buttons for new tab (the toolbar's, which vertical tabs move into the
  address bar's row, and the tab list's + alone) and a third for spaces (`#sadim-spaces-add`), which the owner
  questioned on 2026-12-18 ("why making new tab button is not clear? why there is two '+' buttons?";
  `.agents/memory/decisions-2026-12-18.md`). SaqrCorp/SadimBrowser #128 builds the answer in `tabs/tabs.css`,
  `tabs/SadimSpaces.sys.mjs` and `tabs/locales/`, drops `plus.svg` from `TABS_ICONS` and `tabs/jar.mn`, and adds a
  one-button check to `tabs/tests/check_browser.py`; port them together. Its `editSpace` opens Firefox's container
  dialog with `gDialogBox`: the `win.openDialog` call this repository still makes opened the dialog empty on the
  public build (`adjustableTitle.js`: `this._containerEl is undefined`).
- Focus mode in this repository's `tabs/` predates public SadimBrowser #129 (2026-12-18): no top or default edge
  reveal, 200 and 300 ms delays, the page moving in one frame, no glass in focus mode and no focus button. Port #129's
  changes to `tabs/`, the `sadim.focus.*` block of `settings/prefs.js` and `tests/defaults/test_defaults.py` together.
  Left as it is in #129 (its research file, section 7): at turn-on the line thins 40 to 24 px in one frame; at
  turn-off the tab chip, the leave button and the host go in one frame; a drag to the edge brings nothing in; in a
  sandbox without a GPU the sidebar layout's turn-on ran at about 30 fps, to re-measure on a machine with one.
- The frame here predates the Rooms redesign (Karim, 2026-12-19; `.agents/memory/rooms-redesign.md`), which public
  SaqrCorp/SadimBrowser #137 builds and which is open there: this repository still draws the sidebar layout's frame,
  the new tab and focus mode on glass, the new tab with the search box and mark in the middle and the cards below,
  spaces only with vertical tabs, and side panels with Firefox's own motion. Port #137's `tabs/` (with the new
  `SadimPanels.sys.mjs` and the tests it adds and removes), `theme/`, `homepage/`, `l10n/`, the Tor window's strings,
  `patches/0195`, `scripts/sync-icons.mjs`, `tests/defaults/` and `tests/identity/` together once it merges, after
  #128 and #129, whose files it builds on. The sheet shows the public repository's gradient mark (owner,
  2026-12-12), where this repository's new tab shows the plain mark (`tests/identity` `PlainMark`); that older drift
  comes with the port.

Wasl

- The sidebar has two Wasl entries, the chatbot sidebar's (`patches/0003-wasl-provider.patch`) and the add-on's.
  An add-on-only build (9bc4300) was reverted on 2026-12-11 because the add-on cannot sign in yet; the tab-handoff
  sign-in is follow-up work on the Wasl side (`SaqrCorp/Wasl`), and the chatbot entry, its prefs and the patch go
  once it lands.
- The chatbot panel stayed on Wasl's loading mark in four of five tries on 2026-12-10 (04:46 to 04:51 UTC), in Sadim
  and stock ESR alike, then loaded in 18 of 18 tries the same day. Cause unknown; watch for it on a real machine.
- Wasl requires a Cloudflare Turnstile token for every sign-in and guest session (`turnstile_required` on
  `/api/auth/login`, `/api/auth/firebase` and `/api/guest/session`, checked 2026-12-10). An add-on page cannot run
  Turnstile, so the Wasl panel cannot sign in to Wasl yet; it shows a notice that opens Wasl's website. The fix belongs
  in Wasl (a session handed over from its website, or a desktop allowance). Until it lands the chatbot sidebar's
  Wasl entry is the working way to chat with Wasl in Sadim.
- Wasl's default address is `https://wasl.sqr.workers.dev` `[CONFIRM]`: the add-on's `DEFAULT_SERVER`
  (`extensions/wasl/extension/lib/address.js`) and the pinned default shortcut in `settings/prefs.js` change together.
  SadimBrowser #94 (open) makes it `https://wasl.saqrcorp.tech` and maps a saved former default to it
  (`serverFor`).
- Wasl's inspector guard (Wasl `apps/web/src/features/guard/detect.ts`) treats outer minus inner window size over
  160 px as a sign of open developer tools. With the tab sidebar (250 px) that is always true for Wasl's website in a
  tab. The guard then covers Wasl with its warning after a single main-thread stall over 150 ms instead of two in a
  row, which a slow machine can hit. The fix belongs in Wasl (`docs/SECURITY.md` finding L13): measure the gap
  against the window's own sidebar width, or require two stalls in a row as on a plain browser.
- The add-on's sidebar entry draws the 16 px Wasl mark (`wasl-16.svg`) in one colour through `context-fill`; the gold
  mark showed as two gold squares at that size. Built-in add-ons get context paint because Firefox treats them as
  privileged.
- Firefox builds "Ask" chatbot items in the page, selection and tab context menus without reading
  `browser.ml.chat.menu`; `browser.css` hides them, so the Wasl page actions are the only Wasl items there.
  `docs/SECURITY.md` L6 (the old "Ask Wasl" item sent the selection in the address) concerned the chatbot provider.
- A click inside a sidebar does not grant `activeTab`, so the Wasl add-on holds host permissions for all sites. The
  attach-only rule is enforced in Sadim's code and tests, not by Firefox.
- The panel attaches only `http` and `https` pages; Firefox's own pages, files and PDFs in the viewer are refused.
  The narrow layout is a 390 px panel in a 640 px window, the narrowest Firefox allows.
- The panel carries its own copy of IBM Plex Sans Arabic (about 480 KB), because an add-on page cannot load the
  theme's `chrome://` fonts. Firefox's duplicate-file check runs only under `MOZ_AUTOMATION`, which CI does not set.
- The Wasl address bar actions wait on the hook the Wasl panel puts on the window: `SadimWasl.run(action, window)`
  with "summarise", "translate", "explain-selection" or "ask-page"; the Tor action runs the `Tools:SadimTorWindow`
  command. A hook set after the window opens calls `SadimQuickActions.refresh()`. Wasl translates and explains only a selection, and
  those two actions show only when the page has one; a whole page is translated by Firefox Translations
  (`cmd_translate`).
- A `ConfirmationHint` anchored on `gURLBar` opens the address bar's results list under the hint. Anchor it to
  `.urlbar-input-container` (`SadimQuickActions.showConfirmation`, fixed in SadimBrowser #86).
- Ctrl/Cmd+Shift+J, the old plan's attach shortcut, opens Firefox's Browser Console. Pick another `[CONFIRM]`.
- The owner called the Wasl panel messy on 2026-12-18 ("wasl needs some ui improvements its messy the side panel
  has broken layout") and said Firefox's other sidebar pages do not match the frame
  (`.agents/memory/decisions-2026-12-18.md`). SaqrCorp/SadimBrowser #128's answer draws both in the sidebar's own
  look, with the Shapes rule in its `docs/DESIGN.md` (cards 24 px with Firefox's 8 px controls and rows inside, menus
  and notification bars 12 px, no pills): `extensions/wasl/extension/panel/` (the radii checked in
  `extensions/wasl/tests/rules.test.mjs`), and `theme/browser/themes/shared/sadim/sidebar.css` with `patches/0178`,
  which also turns the system's dialog grey round an add-on's panel transparent and puts Bookmarks' search icon at
  the right in Arabic. Here the panel still follows Wasl's look (gold as the one accent, a 2 px gold focus outline),
  `docs/DESIGN.md`'s Wasl panel bullets still describe it, and there is no `sidebar.css`. The card corner is open
  (24 px in #128, 12 px at most in this repository's `docs/DESIGN.md` and `docs/design/SYSTEM.md` section 3;
  SadimBrowser-internal #80). #128 also asks the owner how the search field that Bookmarks and History focus as they
  open shows focus: the 2 px steel line, a 1 px line, or no line until focus moves by keyboard. It keeps the 2 px line
  until he chooses.

Arabic and languages

- Arabic is built in. Mozilla's Arabic calls a tab «لسان»; `scripts/apply-l10n.py` turns every form into «تبويب»
  (about 750 words in 60 files at ESR 153.9.0). Both nouns are masculine and the plurals take feminine agreement, so
  the swap keeps the grammar, but a native review of the result is still `[CONFIRM]`. «السانغو» (Sango) is the one
  word that contains the letters and is left alone. `l10n/ar/` only names Mozilla where it acts and sets Sadim's names.
- `arabic_tabs` rewrites `.ftl` files only. «لسان» is still in Arabic `.properties` files:
  `browser/chrome/browser/browser.properties`, `sitePermissions.properties`, `taskbar.properties` and devtools.
- `l10n/ar/browser/browser/aboutSessionRestore.ftl` uses «الإنعاش» for a refresh, following Mozilla's «أنعش»
  `[CONFIRM]` native review.
- Language packs from addons.mozilla.org have no Sadim strings, and a Sadim `.ftl` loaded as a required resource
  puts the whole document in English. Load it as `{ path, optional: true }`, as `features.ftl` (`FEATURES_FTL`) and
  `international.ftl` do, never with `insertFTLIfNeeded` or `<link rel="localization">`. `sadimTor.ftl`
  (`components/tor/modules/`) and `privacy.ftl` (`privacy/chrome/sitePanel.js`) still use `insertFTLIfNeeded`.
- Sadim's own Fluent files live beside their code (`components/<name>/locales/`, `features/locales/`,
  `tabs/locales/` and the like) and `scripts/apply.sh` copies them as new files.
- Firefox's build merges each translation's Fluent selectors into one tree (`moz.l10n.bin.build`,
  `toolkit/locales/l10n.mk`), so a message that selects on one variable twice loses text in Arabic. One selector per
  variable per message; `arcimport/tests` checks Sadim's Arc strings.
- The language pack offer on the first window is written in the interface's language (English or Arabic), with the
  offered language named in itself ("Use Français"); Sadim's strings have no other languages yet. Its list of
  languages with packs is `browser/locales/all-locales` at 153.9.0esr, copied into `LanguageOffer.sys.mjs`; refresh
  it on an ESR bump.
- Settings has one `sadimRegional` group (heading `sadim-regional-header`): `features/sadim-regional.mjs` registers
  it (`patches/0093`); `international/`'s `regional.mjs` (`patches/0134`) adds its `moz-toggle`s and registers it
  only when absent. Firefox refuses a group id twice: never register it elsewhere; keep the `sadim.regional.*` names.
- Hijri dates are a regional feature, off for everyone, Arabic interface included (owner, 2026-12-11); since
  2026-12-18 they show only in MENA and start on there (owner; SaqrCorp/SadimBrowser #133, not yet ported here). Sidebar
  history and Firefox View headings use Fluent `DATETIME()`, and the Library's month folders
  `nsNavHistory::GetMonthName`, both C++; they stay Gregorian. `sadim.regional.hijri.enabled` appears quoted in the
  patched `mozIntl.sys.mjs` and in `SadimDates.sys.mjs`, so `scripts/check-prefs.py` finds it.
- Regional features by region (owner, 2026-12-18; `.agents/memory/regional-by-os-region.md`) are built only in
  SaqrCorp/SadimBrowser #133. This copy lacks `features/SadimRegion.sys.mjs` and `features/tests/region.test.mjs`; the
  Region group (`sadimRegion`, `sadim.region.choice`) and the Regional group shown only while `sadim.region.mena` is
  true; the MENA gates in `features/SadimDates.sys.mjs`, `features/SadimQuickActions.sys.mjs`,
  `UrlbarProviderArabizi.sys.mjs`, `sponsored/SadimSponsored.sys.mjs` and `homepage/`; patches `0090`, `0092`, `0093`
  and `0122` as changed there; the removal of the Arabic news switch (`sadim-intl-regional-news`); and English copy
  that no longer names Arabic (here `l10n/en-US/browser/installer/custom.properties` still says "in Arabic and
  English", `site/lib/copy.mjs` "Installer in Arabic", and Wasl's English Translate prompt names Arabic; there the
  download page names the Arabic installer «العربية», as its language menu does, and the prompt asks for a language
  when the text is already in English). #133's open questions for the owner: English labels on the MENA-only rows for
  an English interface in MENA; Retype for an Arabic interface outside MENA; the prayer methods of DZ, KM, DJ, MR, MA,
  SO and TN, which fall back to the Muslim World League (Morocco's own 19° and 17° has no preset). Left there for
  later: the English reader screenshots that show a Hijri date (`site/assets/shots/reader-en-*`).
- Franco-Arabic help scores 6 of 30 held-out phrases (`tests/arabizi/`); the held-out set needs a native review.
- Arabic-Indic digits in dates and numbers (`patches/0132`) change at the next start; `bidi.numeral` changes at once.
- Mozilla's Arabic at ESR 153.9.0 lacks the import wizard's result lines (`migration-wizard-progress-success-*`),
  which showed in English; `l10n/ar/browser/browser/migrationWizard.ftl` adds them. When Mozilla adds its own, drop
  Sadim's.
- Arabic spell check: Mozilla's Arabic dictionary (Ayaspell) is packaged in every build (`patches/0135`); the
  addons.mozilla.org dictionary is GPL-2.0-or-later with a 2012 word list, and its licence for bundling is UNVERIFIED
  (`docs/research/unique-features.md` section 6, `docs/RESEARCH.md` section 10) `[CONFIRM]`. Chrome on Linux has no
  Arabic spell check. Workspaces are not built (section 7 of that file).
- Every capture in `docs/design/compare/chrome-i18n/` and `google-search-i18n/` came from a US IP, so what Google
  decides from the IP is the US answer.
- Translation works on the device, but its language models download from Mozilla's Remote Settings `[CONFIRM]`.

Search and the new tab

- Nour cannot be a built-in add-on: Firefox refuses search engines from built-in and system add-ons
  (`SearchService.addEngineFromExtension`), and a policy makes Settings say "managed by your organisation". Sadim's
  search collections (`patches/0043`) never sync, so Mozilla's engine changes arrive only with a rebase. Nour's
  health address says `degraded` (no news feeds); search and suggestions answer. The build machine's DNS could not
  resolve `search.nourengine.workers.dev` on 2026-12-10 while public DNS could; checks there use `--resolve`.
- Nour's suggestions are dropped when Nour answers after 500 ms (`browser.search.suggest.timeout`); one query took
  527 ms on 2026-12-11. Nour's suggestion time from the region Sadim's users are in is not measured yet.
- Home page: a module script from `resource://` is refused ("Module source URI is not allowed"), so the page loads
  from `chrome://newtab/content/sadim/`, which maps to the new tab's `data/sadim/`; the parent imports the feed from
  `resource://newtab/data/sadim/`. The built-in new tab is packaged from `addon-jar.mn`, the train-hop XPI from
  `webext-glue/moz.build`; `patches/0120` changes both.
- The new tab's feeds start with the first new tab, so the page asks again when it sees Firefox's
  `NEW_TAB_INITIAL_STATE`. Under Marionette, activity stream never starts unless `remote.prefs.recommended` is false.
- CSS for Firefox's new tab elements needs `#root` (`body.sadim-image #root ...`) to beat Nova's `.nova-enabled`
  selectors without `!important`; the cards need `grid-column: 1 / -1` because `main.content` is a grid.
- The home page's news address (`sadim.home.news.endpoint`, Nour's search API) and the contact address in the
  request header Wikimedia asks for (`sadim.home.contact`, the repository for now) are `[CONFIRM]`.
- The weather reads Nour's `/api/v1/here` (`sadim.home.here.endpoint`), which is not deployed yet (SaqrCorp/NourSearch
  #49): until it is, the request fails and the widget stays hidden. Tests and captures use
  `homepage/tests/fixtures/here-riyadh.json` through `sadim.home.here.testFile`. A picked city sending `?lat=&lon=` and
  the condition words (`clear|partly|cloudy|fog|rain|snow|thunder`, optional `-night`) are `[CONFIRM]` with Nour.
- The Tor window has no new tab page (`browser.newtabpage.enabled` false) and its home is `about:sadim-tor`, so it
  shows no clock; a normal private window shows the clock on `about:privatebrowsing` (`patches/0123`) `[CONFIRM]`.
- Round shortcuts (`homepage/lib/home.css`) override the theme's 8 px squares in `content.css`; the theme still owns
  the tile's size, colours and hover (owner decision, 2026-12-11).
- A Nimbus "train-hop" of the new tab would replace the patched bundle with Mozilla's. Studies and rollouts are off
  and locked, so it does not happen today; `browser.newtabpage.trainhopAddon.*` is not locked.
- `measureCards` (`homepage/lib/SadimHome.mjs`) keeps the bottom card row clear of the search box only, so with
  shortcuts on the row can sit over them until the page is scrolled. The owner reported the overlap on the public
  build on 2026-12-18 ("the shortcuts are being overlapped with the cards"); SaqrCorp/SadimBrowser #128's answer
  measures the whole middle (the mark, the search box and the shortcuts) and keeps the cards and the picture's credit
  off the shortcuts (`.agents/memory/decisions-2026-12-18.md`). It also stops a page under about 700 px from
  scrolling sideways: Firefox's newer new tab keeps an empty 150 px column on each side, so 559 px of page was 679 px
  wide on public `main`; not measured on this repository's code.

Sponsored shortcut

- The sponsored shortcut is built and off: `browser.sadim.sponsored.listURL` is empty, `PINNED_KEYS` is empty and
  Settings hides its switch. `showSponsoredTopSites` is true by default `[CONFIRM]`, so ads show once a list exists.
  Counting is off; a design waits in `docs/MONETIZATION.md`. `sponsored/test/campaigns.json` expires on 2027-12-31:
  re-sign it before then.
- Firefox still records a shown or clicked sponsored shortcut in its local Glean metrics, as for any shortcut; nothing
  uploads (telemetry is off and compiled out).
- `patches/0111` edits Mozilla's built bundle, not `content-src/`; a rebase must redo it by hand. The menu items have
  no icons because the new tab draws none.
- Remote Settings still syncs `nimbus-desktop-experiments`, `newtab-frecency-boosted-sponsors`, `ai-window-prompts`
  and the unused `search-config-*` collections, because Firefox ships local copies of them; the requests fetch public
  records and enrol nothing (checklist row 60). `patches/0110` stops the frecency-boosted sponsors unless share of
  voice is on, which Sadim never sets.

Privacy and SShield

- SShield is the built-in content blocker (owner, 2026-12-11, superseding "the blocker stays a design" the same
  day; `docs/SHIELD.md`). uBlock Origin is still not bundled and the address bar still gets no shield; the site
  panel's add-on link is gone. Its key is pinned (`PINNED_KEYS`, the same as SadimBrowser's) and
  it reads the live lists on `sadim-shield.sqr.workers.dev` (2026-12-17). The
  page that shows the "SShield updates" feed, a lawyer's reading of the GPL-3.0 lists and resources shipped as data,
  and Peter Lowe's list and OpenPhish (left out), and URLhaus (dropped 2026-12-11, `docs/SHIELD.md` section 4.3), wait on the owner (`docs/SHIELD.md` section 11).
- Fingerprinting protection (the switch, off by default: owner, 2026-12-18; `.agents/memory/fingerprinting-protection.md`)
  is built in SaqrCorp/SadimBrowser #131 and not ported here: this repository's `components/sadimshield/` has no
  fingerprinting module, Settings row or site panel switch yet. #131 (2026-12-18), answering the owner's request of
  that day, changes `docs/research/privacy-security.md` section 6's rule against per-site fingerprinting menus: one
  per-site off, shown only while the protection is on. The owner asked for the switch, not for the per-site off; the
  memory file records #131's answers as his decisions once it merges with or after #131. Open there: no audio
  noise, canvas pixels stay real (only PNG copies carry Gecko's keyed tag), the constant WebGL renderer reads rarer on
  Cover Your Tracks `[CONFIRM]`, no Windows or CI build run, and Mozilla's exception record format to re-read at every
  ESR rebase.
- SShield's hook sits inside Firefox's `CheckChannelHelper` (`netwerk/url-classifier/AsyncUrlChannelClassifier.cpp`,
  patch `0160`); re-read that function on every ESR rebase. SShield uses the adblock crate Firefox vendors
  (0.12.1); a Firefox bump of that crate changes SShield's engine too, so rerun `cargo test` and `smoke.py`.
- SShield's scriptlets arrive asynchronously after the document element is inserted, so a page's first inline
  scripts can run before them (UNVERIFIED how often it matters, `docs/SHIELD.md` section 5.5). Windows is not
  compiled yet. `smoke.py` is not in CI.
- Kept as the record from the uBlock Origin research: its start-up wait comes from its saved engine, written 53 s
  after a list change, and a 5 s delay through its managed `advancedSettings` cut the first page's wait from 1.2 s to
  0.4 s after a 45 s first session (`docs/research/protection-benchmark.md` section 3); Peter Lowe's list, on in uBO
  by default, says "noncommercial uses only".
- SShield's first benchmark (`docs/research/protection-benchmark.md`, three rounds on 50 sites): data saved, a median of
  232 KiB per blocked request, is verified; time saved stays UNVERIFIED (its IQR includes zero), so no time-saved
  figure is shown (owner, 2026-12-11).
- `[CONFIRM]` DNS over HTTPS is off by default since 2026-12-11 (`network.trr.mode` 0, Firefox's default; #21 had
  mode 2 with Quad9). Both benchmark setups that used Quad9 had stretches of 3 to 8 s page loads (round 1 04:43 to
  04:52 and 05:12 to 05:21, round 3 06:18 to 06:39; `docs/research/protection-benchmark.md` section 4); the others
  did not. Cause unknown. Turn it on only after a test on a real network.
- PrivacyTests.org fails stock ESR 153 on 96 of 152 tests and Sadim before #21 on 95. #21's defaults bring it to 46;
  the strip list and uBlock Origin to 40, the same as Brave on those rows; the other 32 are data kept across restarts
  (`docs/RESEARCH.md` section 15.7). Internal numbers: the runner was adapted to Linux, and its author asks to be
  contacted before results are published.
- Quad9, the resolver Settings offers first `[CONFIRM]`, is not in Mozilla's trusted resolver program; Cloudflare
  and NextDNS, the other two in Settings, are. Mullvad's public resolver closed on 2026-11-02.
- Mozilla says its cookie banner blocker is no longer offered; ESR 153 still ships it with 558 rules. If the rules
  stop updating, the rejection fades out.
- The site panel's script switch uses the script security manager's domain policy, which has no window scope: a rule
  set in a private window applies to that origin in every window until the private session ends, and container tabs
  share one rule per origin. Only one consumer may hold the domain policy; nothing else in Firefox 153 uses it.
- System add-on updates (including Mozilla's VPN activator `ipp-activator.xpi`) are off and locked.
  `docs/NETWORK.md` lists the connections still on.
- "Report Broken Site" sends the report to Mozilla's webcompat service when the user clicks it `[CONFIRM]`.
- `docs/research/README.md` has no row for `privacy-security.md` yet.
- In this sandbox, after about five minutes of back-to-back browser launches, every start took 5 s longer and uBO
  launches timed out; it cleared later. Cause unknown; benchmarks record and exclude those rounds.
- reddit.com answers the sandbox with 403. Research reads Reddit through the Arctic Shift archive, and its keyword
  search times out, so threads are found by web search first (`docs/RESEARCH.md` section 11).

VPN

- Preferences in `settings/prefs.js` are defaults. The locks are in `settings/locked-prefs.js`, among them the VPN's
  three proxy prefs (`retry_failed_proxies`, `failover_direct`, `allow_bypass`), set with the default-prefs `locked`
  attribute. The locks that protect the user are there (2026-12-10), not in `policies.json`, because any active policy makes
  Settings say the browser is managed by an organisation. Enterprise policies still apply from
  `distribution/policies.json`, `/etc/sadim/policies/` and `Software\Policies\Mozilla\Sadim` (Firefox's registry key
  is `Mozilla\<app name>`).
- VPN gaps: under window or container rules, requests with no window or container (service workers in a window
  scope, favicons fetched by the parent process, OCSP) follow the next rule down, often direct. DNS over HTTPS skips
  the VPN, as in IP Protection; the captive portal check does not, unlike IP Protection, so a portal login needs the
  rule set to Off (`docs/research/vpn-handler.md` section 9). Bridges outlive a crash of Sadim; the next start deletes
  any bridge config left behind, and no bridge starts after `SadimVPN.uninit`. HTTP proxies take no user name and
  password (Firefox sends `Proxy-Authorization` only to HTTPS proxies).
- VPN `[CONFIRM]`: the exit check endpoint (Cloudflare's trace page, named in Settings), the button placing itself on
  the toolbar when the first connection is added, and window rules lasting only for the session. wireproxy's
  compiled-in Go modules have no notices file in the package yet `[CONFIRM]`.
- Firefox traps the VPN code hit (2026-12-11): `registerChannelFilter` rejects an object that extends `EventTarget`,
  so `SadimVPN` registers a plain filter object; a setting class counts as async only when it extends
  `Preferences.AsyncSetting` directly; `moz-select` keeps its old choice when its value and options change in one
  update, so the rule settings give both on the first render; a module script inside `<dialog>` does not run, so the
  connection dialog loads a classic script; `ownerGlobal` is gone, use `ownerDocument.defaultView`. A blocked
  request needs `TRANSPARENT_PROXY_RESOLVES_HOST`, or Firefox resolves its name locally (a DNS leak).
- The VPN error page reuses Firefox's IP Protection page and ids; when a manual system proxy fails while a Sadim VPN
  is on elsewhere, that page shows the VPN wording too.

Private window with Tor

- The Private window with Tor (`components/tor/`): 0 packets outside loopback in seven runs on stock ESR 153.9.0 with
  its files added and one run on the CI build (2026-12-11, `docs/research/tor-window.md` section 7). Windows is
  untested, and so is Windows remoting.
- In an Arabic Tor window, Firefox's fingerprinting protection asks once whether to request English pages
  (`privacy.spoof_english`). Sadim keeps Firefox's question; a fixed answer is `[CONFIRM]`.
- The Tor window has its own profile, so it cannot see the main window's theme. At launch `TorWindow._userJS()` copies
  the main window's resolved light or dark look as `ui.systemUsesDarkTheme`, so its frame and `about:sadim-tor` match.
  A theme change while a Tor window is open reaches it at the next launch. Web pages in it stay light
  (resistFingerprinting).
- Opening a second Tor window reaches the running one through Firefox's remote service, which on Linux needs a D-Bus
  session bus (without one the second launch hangs).
- The Tor window reads Onion-Location from the response header only; the `<meta http-equiv>` form would need
  content-process code, which R2.1 rules out `[CONFIRM]`.
- The bundled tor is built with `--enable-gpl` and says it is GPL-3.0: each release must offer tor's source
  `[CONFIRM]`. tor adds 29 MB unpacked on Linux and Windows `[CONFIRM]` the size budget. No macOS bundle yet, so the
  Tor window items are hidden there.
- Alt+Shift+N may be taken by the Windows keyboard-layout switch (Alt+Shift) `[CONFIRM]`.
- The Tor window has no "New identity" yet, and an `http://` onion site shows as not secure in the identity block
  `[CONFIRM]`.

Performance

- Memory saver defaults: on, after 2 hours `[CONFIRM]` (`settings/prefs.js`). It never unloads pinned tabs, tabs
  playing sound, using the camera, microphone or screen sharing, in picture in picture, private, from a site allowed
  to notify, or from "Sites that stay active". A page with a `beforeunload` handler or an open dialog refuses and is
  asked again only after the user returns to it. Session restore brings back the scroll position and form text, but a
  web app's own state (an unsent chat draft kept only in script) is lost, as in Chrome.
- The memory saver marks its tabs `discarded`, as Firefox marks only tabs unloaded by hand, so both look the same: a
  greyed icon (`browser.tabs.fadeOutExplicitlyUnloadedTabs`) and, Sadim's addition, a muted title. Tabs restored at
  startup but not yet loaded are `pending` without `discarded` and keep their normal look.
- The energy saver changes defaults on the default branch, so a value the user set in about:config wins, and puts
  them back when it turns off and at quit. It changes nothing a page can detect: no `prefers-reduced-motion`, no
  battery API for pages. It reads the battery through a hidden chrome frame (`HiddenFrame.sys.mjs`); Firefox has no
  hidden window on Windows and Linux. A desktop reports charging and full, so the saver stays off there.
- Preloading: Sadim turns off the address bar's connection to its autofill guess while typing and the DNS lookup of
  every link's host on http pages; preloading a page or a click asks for stays (`docs/research/performance.md`
  section 4). Firefox 153 has no Speculation Rules, so pages cannot ask it to prerender. Task Manager
  (`about:processes`, Shift+Esc) is Firefox's own and stays as it is.
- PGO and LTO run only in releases (owner, 2026-12-11): `build-linux.yml`'s `workflow_call` input `optimize`
  (boolean, false by default) sets `SADIM_OPTIMIZE`, and only `release.yml` passes `optimize: true`. A pull
  request build is therefore not what ships: benchmark a release build, or say which one was measured. The
  Windows cross-build has neither (PGO's training run needs Windows); only Linux is benchmarked.

Features

- The actions list is Firefox's address bar list in Actions mode: arrows, Enter and Escape work as for any result,
  but nothing is selected until an arrow key is pressed, so Enter right after typing does nothing (Firefox's
  behaviour). Firefox's split view keys (`key_addTabSplitView`, `key_separateTabSplitView`) have no key yet, so those
  rows show no shortcut. The reading time's range ("10 to 13 minutes" with an en dash) is Firefox's string and stays
  as Firefox writes it.
- F2 opens the address bar actions `[CONFIRM]`. about:keyboard lists only keys hardcoded in
  `CustomKeysParent.sys.mjs`, so F2 is not listed or changeable there.
- Firefox 153's reader view sets the font type as `--font-family` in the root's style attribute, not as a body class,
  so `reader.css` matches `:root[style*="--font-family: sans-serif;"]`; a change there in Firefox drops the Arabic
  font silently.
- The Settings group, the reader date line and the feature styles can be checked only in a built browser, by hand.

Arc importer

- The Arc importer is rank 1 among the features (`docs/ROADMAP.md`, owner 2026-12-11). It has run in Node against
  fixtures and in stock Firefox ESR 153.9.0 with the same fixture, never against a real Arc install or in a Sadim
  build. Arc for Windows may encrypt passwords and cookies with app-bound `v20`, which ESR 153 cannot read
  (UNVERIFIED). Arc stops working on 2026-12-22.
- Arc's spaces use the wizard's SESSION resource type, which Firefox otherwise keeps for a profile reset
  (`content/migration-wizard-constants.mjs` `PROFILE_RESET_ONLY_RESOURCE_TYPES`); the checkbox shows only for Arc.
  First run has no import step, so Arc is not offered there yet; add it when first run gets one. The wizard keeps
  Firefox's own controls and look.
- `arcimport/ArcMigrationUtils.sys.mjs` is Mozilla's file from Firefox 162; at the ESR 175 rebase delete it and
  patches `0140` and `0141`, and keep only Sadim's subclass, mapping and workspace resource on top of Mozilla's.
- Sadim has no workspace object (#19 deferred it), so an Arc space becomes a container plus tab groups; space colours
  land on the nine colours containers and tab groups share.

Installers and first run

- The Windows installers were tested only under Wine (2026-12-10 and 2026-12-11): first with Sadim's `setup.exe` and
  `helper.exe` around Mozilla's ESR files, then with the CI-built installers. None has run on Windows. Shortcuts are
  untested: Wine fails to create any NSIS shortcut.
- Wine 9.0 draws the Arabic installer's text wrong, and Mozilla's own Arabic ESR 153.9.0 installer the same way under
  the same Wine. NSIS lays an RTL page out mirrored and gives each control `WS_EX_RTLREADING`
  (`CDialogTemplate::ConvertToRTL`, nsDialogs `ConvertStyleToRTL`); Wine's static control ignores that style
  (`dlls/comctl32/static.c` maps only `WS_EX_RIGHT`), so it lays each line out left to right. Three effects: closing
  punctuation lands where the line starts, fixed by the right-to-left marks `scripts/apply-l10n.py` adds; each line
  starts at the box's left edge and stops short of its right edge, because Wine wraps and aligns by the width of
  unjoined Arabic letters and draws the narrower joined ones; and the access-key underline of «ا&لبدء» shows as a
  stray "_" beside the line. The last two have no fix in Sadim's files. How Windows draws it is unverified.
- The Arabic buttons read «< التالي» and «السابق >», as in Mozilla's Arabic installer: in a right-to-left wizard Next
  sits left of Back and its arrow points left, the direction of the next page. Keep them.
- The Sadim mark is not mirrored in the Arabic installer, under Wine or on Windows: NSIS mirrors control positions
  but sets `WS_EX_LAYOUTRTL` only on tree and list views, so the bitmaps are drawn as they are. A mark is not a
  direction and must not mirror (`.agents/memory/saqr-icons.md`).
- Info-ZIP's `zip` reads default options from the `ZIP` and `ZIPOPT` environment variables. The first CI build set
  `ZIP` to the package name, so `zip` wrote the Arabic `helper.exe` and `setup.ini` to another file and the Arabic
  installer shipped the English uninstaller and the Latin brand name. `scripts/make-installers.sh` now clears both
  variables and fails if the Arabic package lacks either file.
- Run as an administrator (as Wine runs), the installer still writes two `HKLM` keys: `Software\Mozilla\Sadim\TaskBarIDs`
  (`InitHashAppModelId` tries `HKLM` before `HKCU`) and the AccessibleMarshal class through `regsvr32`. A standard
  user's install writes neither there. The uninstaller leaves empty `HKCU\Software\Mozilla\Sadim` and
  `HKCU\Software\SaqrTech\Sadim\Launcher` keys.
- `BrowserGlue.sys.mjs:840` offers a profile refresh when `HKCU\Software\Mozilla\Firefox` has an `Uninstalled-<channel>`
  value. Sadim's uninstaller no longer writes it (`patches/0022-installer-no-telemetry.patch`), so Sadim never offers
  a refresh after a reinstall.
- The installer and uninstaller keep Mozilla's defaults: the shortcut boxes and "Launch Sadim now" start ticked.
  Whether that fits "nothing pre-ticked" `[CONFIRM]`.
- The Arabic installer sets the brand to «سديم» through `distribution/setup.ini`, so its shortcuts and its entry in
  Windows' Apps list say «سديم», and the English installer's say Sadim `[CONFIRM]`.
- Mozilla's Arabic installer strings use both «تنصيب» and «تثبيت» for install; `l10n/ar/browser/installer/` fixes
  six strings and «بابت» (byte) only. A native review of the rest `[CONFIRM]`.
- `un.SendUninstallPing` and `PrepareTelemetryPing` stay in the NSIS source, unreferenced; makensis warns (6010,
  6001) and the build continues, as `MAKENSISU_FLAGS` has no `-WX`.
- A Sadim Windows package ships Mozilla's `firefox.VisualElementsManifest.xml` beside `sadim.exe` (seen in the CI
  installer's install under Wine, with `private_browsing.VisualElementsManifest.xml`). Windows looks for
  `sadim.VisualElementsManifest.xml`, so the Start menu tile falls back to the default look until it is renamed.
- The installers are named like Mozilla's (`sadim-<version>.<locale>.win64.installer.exe`), not
  `sadim-<version>-ar.exe` as the research proposed. Their size is checked on every Windows build; the cross-build
  has no PGO or LTO, so it is not yet comparable with Mozilla's.
- Choosing a language on the first-run screen sets `intl.locale.requested`, so Sadim no longer follows the system
  language after that. Strings from Firefox's older `.properties` files switch after a restart. The first-run
  layout pictures are Firefox's and stay white in dark mode.
- `docs/research/apple-and-sidebar-browsers.md` 7.5 says not to ask about the default browser before the user has used
  Sadim; `docs/research/README.md`, Installation, lists a default-browser screen. First run follows the README and
  skips the screen when Sadim already is the default `[CONFIRM]`. `patches/0044` stops Firefox's default browser
  question after two prompts `[CONFIRM]`.
- With `browser.startup.page` 3 the session comes back after every crash and Firefox's restore page never appears
  (`SessionStartup.sys.mjs` reports a resumed session before it counts crashes; checklist row 54) `[CONFIRM]`.
- Settings' privacy section warns "Sadim recommends some security improvements" on a fresh profile, because Safe
  Browsing is off.

Build and CI

- sccache's directory is kept in GitHub's Actions cache (Blacksmith's until 2026-12-11), not sccache's Actions backend, so Mozilla's build code
  never holds the Actions runtime token (owner, 2026-12-10; `docs/ENGINEERING.md`, "Build minutes and sccache").
  Linux build step: 49 to 65 minutes cold, 28 warm. Windows: 29.3 minutes cold against 18.0 to 23.6 without
  sccache; it keeps sccache only if pull request #14's second (warm) build wins. `main` is not built after each merge (about 75 runner minutes a merge) until the Windows gain is known
  (owner's decision, 2026-12-10).
- Each build cache is scoped to its own branch (owner's decision, 2026-12-10): the scoping stays on with GitHub's cache,
  and the keys carry the branch's hash (`CACHE_SCOPE`), so a new branch's first build compiles cold even when `main`
  has a warm cache.
- Builds are delivered on draft releases, not as Actions artifacts: the org's 500 MB artifact storage is full
  (twlm-playground holds 11.3 GB until 2027-01-01). A branch's draft is deleted when its pull request closes
  (`delete-draft.yml`, owner's decision, 2026-12-10); it runs once it is on `main`, and drafts from before it, or from
  a hand-run build with no pull request, are deleted by hand.
- The build and security workflows run on every pull request path except documentation (`docs/**` but
  `docs/design/Branding.svg`, `**/*.md`, `brand/**` but `brand/sadim/**`, `.agents/**`, `LICENSE`), not on a list of
  build inputs (2026-12-10), so a new top-level code folder builds without editing the workflows. A
  documentation-only pull request starts no build.
- Not in CI: the tests of `features/`, `tabs/`, `arcimport/`, `components/tor/`, `tests/vpn/`,
  `tests/performance/` and `tests/arabizi/`, and every check that needs a built browser. Run them by hand.
- Only `build-windows.yml` checks that the committed branding art and Saqr Icons match their scripts;
  `build-linux.yml` does not.
- The Upstream check opens its pull request with the workflow's token, and GitHub starts no workflow for that: run
  Build Linux and Build Windows on `upstream/<version>` by hand. It needs "Allow GitHub Actions to create and approve
  pull requests" on, an owner step (`docs/RELEASING.md`, "Owner steps"; owner's decision, 2026-12-10) that the
  workflow token cannot set (403). Until then the issue links the branch and the run passes. It runs daily, so an
  unscheduled Mozilla security release is seen within a day (owner's decision, 2026-12-10).
- Firefox moved to two-week releases from Firefox 155 (2026-09-01), and ESR gets a point release every two weeks.
  The first ESR rebase window is ESR 175.0 (2027-06-29) to the end of ESR 153 (2027-09-21).
- Visual Studio files in CI: Microsoft's licensing guide says a user without a Visual Studio licence may use the Build
  Tools to build open-source C++ components their software depends on, and Visual Studio Community is free for
  individuals and open-source projects
  (https://visualstudio.microsoft.com/wp-content/uploads/2025/04/Visual-Studio-Licensing-Whitepaper-April2025.pdf).
  Whether that covers building Sadim itself `[CONFIRM]` with the owner.

Updates and release

- `updates/certs/` holds placeholder certificates whose keys were destroyed: no build can be updated until the owner
  makes Sadim's keys offline and commits the certificates (`docs/RELEASING-UPDATES.md` section 3), and `release.yml`
  refuses to sign until then. The `release` environment and its `SADIM_MAR_KEY_PRIMARY` secret do not exist yet.
- Update files are static files on the `updates` prerelease at github.com (owner, 2026-12-11), so update checks cost
  no Cloudflare requests and have no staged share; GitHub's limits on release downloads are UNVERIFIED
  (`docs/RELEASE_ENGINEERING.md` section 4). The `updates` prerelease does not exist until the first `release.yml` or
  `publish-updates.yml` run, so update checks fail quietly today; after ten failed checks in a row Firefox shows a
  "check-attempts-exceeded" notice. `https://github.com/SaqrCorp/SadimBrowser/releases/tag/dev` answers 404 until
  the first dev release.
- A build on the `beta` channel has not been made; `mozconfigs/common` accepts the `sadim-release` MAR ID on beta, not
  yet tested (`docs/RELEASE_ENGINEERING.md` section 3, UNVERIFIED).
- A `dev` build's internal name is `sadim-dev` (Firefox's `MOZ_APP_REMOTINGNAME` adds non-release channels), so the
  Linux window class and the remote name differ from a release build's `sadim`, and both can run at once.
- The update tests in `release.yml` have not run: they need the key. The N to N+1 harness ran only in a
  sandbox on a pull request build with a throwaway key; the Windows update test has never run.
- The owner's report on beta 153.9.0.1b3 (2026-12-18) found three gaps this repository still has: every update
  downloads the complete MAR (no partials), the menu button's dot waits 4 days (`app.update.badgeWaitTime` 345600),
  and no page opens after an update (section 4). SaqrCorp/SadimBrowser #130 (open) answers all three and the owner's
  question about the menu button (three lines labelled "Menu"); port it with `.agents/memory/updates-2026-12-18.md`,
  whose `[CONFIRM]` (the update log after a release with only Mozilla's security fixes) waits on the owner.
- The running build ID is compiled into libxul and the launcher; `application.ini` and `platform.ini` only copy it.
  Packaging used to regenerate them with a later ID (the 2026-12-10 Linux build: 20261210205152 compiled,
  20261210211809 in the files), so a client would be offered its own build again. Both build workflows now set
  `MOZ_BUILD_DATE` once per job, and the "Update file" step fails if the MAR's ID is not the one in libxul or xul.dll.
- A release goes to `beta` first and to `release` after 48 hours; a release with only Mozilla's fixes (an ESR bump,
  no Sadim change) goes to `release` at once (owner's decision, 2026-12-10; `docs/RELEASING-UPDATES.md` section 7).
  A rollback is the last good source as the next build number.
- PGO and LTO run only in `release.yml`'s Linux builds: 2,003 to 2,262 s on 8 vCPU ($0.53 to $0.60); a plain Linux
  build's time is not measured (`docs/RELEASE_ENGINEERING.md` section 9). The Windows cross-build has neither.
- Crash reports: the D1 database id in `worker/wrangler.toml` is a placeholder and `deploy-site.yml` refuses it; the
  Windows crash window, `StackTraces` reaching the Worker and the absence of any telemetry request after a forced
  crash are not verified on a built Sadim; the `crash-data` branch and `SHOW_MODULE_AT` are `[CONFIRM]`.
- Safe Browsing is off in test builds: it needs Sadim's own Google key, and Google's terms bar commercial use without
  a separate agreement. Owner's decision, 2026-12-10: no public release until Sadim has its own key and that
  agreement; `release.yml` fails before building when the `SADIM_SAFEBROWSING_KEY` repository secret is missing or
  `mozconfigs/common` lacks `--with-google-safebrowsing-api-keyfile`. Its builds write the secret to
  `SADIM_SAFEBROWSING_KEYFILE`, which `mozconfigs/common` passes to configure and on which `scripts/apply.sh` turns
  Safe Browsing on; no build has had a key yet, so this is untested (`docs/SECURITY.md` H1, section 6). Never create a
  repository secret named `SAFEBROWSING_KEY`: the builds read `secrets.safebrowsing_key`, and a pull request build
  would see a repository secret of that name. Mozilla's blocked-URI list is locked on.
- ESR builds do not compile in `MOZ_REQUIRE_SIGNING` (release and beta only); the pref decides, so Sadim must keep
  `xpinstall.signatures.required` true (it is locked).
- Sync is the one row of the major browsers' shared minimum Sadim lacks (`docs/RESEARCH.md` section 9); plan after
  the first stable release in `docs/ROADMAP.md`.

Not verified and copies

- Not verified: AMO terms for forks and for API use, AMO API rate limits, Mozilla's position on forks using Remote
  Settings and push, Turnstile inside an extension page, Blacksmith's job time limit. Each is marked UNVERIFIED where
  it is used.
- `SAQR_AGENT_INSTRUCTIONS.md` and `brand/SAQR_TECH.md` are copies. When the
  originals change in SaqrCorp/Wasl or SaqrCorp/saqrcorp.github.io, copy them
  again.
- The workflows here are copies of SaqrCorp/SadimBrowser's with one change (2026-12-15): every job carries
  `github.repository == 'SaqrCorp/SadimBrowser'`, so nothing runs in this private repository. `build-windows.yml`'s
  `Generated files` job does not, because `tests/security` asserts it has no `if:`; it still runs here on every push
  to `main` and every pull request that changes code, once GitHub Billing lets private jobs start. Gating it needs
  that test changed first (owner's call). Keep the gate when copying a workflow from the public repository.
- Settings' look is only in SaqrCorp/SadimBrowser (SadimBrowser #127 of 2026-12-18 and the pull requests before it):
  this copy has no `theme/browser/themes/shared/sadim/settings.css`, `features/sadim-overview.mjs` (Built into
  Sadim), `features/sadim-saqrid.mjs`, their strings in `features/locales/*/features.ftl`,
  `features/tests/overview.test.mjs`, patches 0185, 0187 and 0188, or the Settings look in `docs/DESIGN.md`. The next
  port takes all of them from public whole. The owner asked on 2026-12-18 for no sideways scroll ("the horizontal
  scroll here in areas where this is not supposed to exsit"), simpler keys and no Regional tile
  (`.agents/memory/international-defaults.md`). The scroll comes from Firefox's own rules (the content column's
  `min-width: min-content`, the section list's separators at `width: 100%` plus margins), which this copy does not
  override; it was not measured on a build of this copy. SadimBrowser #127 measured none left on the page or the
  section list in 560 views per language (683 to 1920 px, 80% to 150% zoom, both tab layouts; the beta 153.9.0.1b3
  with its `omni.ja` rebuilt, not a CI build), and three lists inside a card still scroll at 683 px and 150% with
  tabs in the sidebar.
  SadimBrowser #127's own choices, which merging it accepts, not the owner's: a tile's keys are never in its words;
  they show at the end of its state's line on hover and keyboard focus and reach screen readers as
  `aria-keyshortcuts` and a description. Settings opens on its search field without the focus line (patch 0188,
  which narrows the owner's 2 px focus rule of 2026-12-15 for that field, on open only). Everything inside a 24 px
  card takes 8 px corners, so they nest. The column stays beside the rail, in place of an older rule to centre it
  that never took effect. #127's Zen and Brave pictures and recordings are in SadimBrowser-internal #80's
  description, for internal study only, never in public.
  Waiting on the owner: one card corner (24 px in public's `docs/DESIGN.md`, 12 px in `docs/design/SYSTEM.md` section
  3, 20 px in public's `pages.css`) and a smaller set of keys (16 to 9 on Windows and Linux, 5 on macOS), in
  SadimBrowser `docs/research/2026-12-18-settings-look.md` sections 7 and 9, which also records Zen 1.27b and Brave
  1.101.67 run hands-on.

## 8. Update protocol

| Your change | Update |
| --- | --- |
| New file or folder | A row in section 3 |
| Changed behaviour | The file's row in section 3, and section 4 |
| New dependency | The dependency record, then section 2 or 4 if it changes how things work |
| New gotcha or drift found | A bullet in section 7 |
| Fixed something in section 7 | Remove or update that bullet |

Then append one row to `CHANGELOG.md`:
`| YYYY-MM-DD | <agent or handle> | <scope> | <one imperative line> | <paths> |`
