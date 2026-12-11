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

Status: **M1 in progress.** CI cross-compiles a rebranded Firefox ESR for Windows (`.github/workflows/build-windows.yml`);
there is no release yet. Sadim is a Firefox fork on Mozilla's
Gecko engine with an add-ons store (decided 2026-12-10, replacing Tauri on the system WebView decided 2026-12-09;
`.agents/memory/engine-gecko-fork.md`). Proposed, `[CONFIRM]`: Firefox ESR as the base, built on Blacksmith Linux
runners with Windows first; a Sadim add-ons catalogue in Arabic and English over addons.mozilla.org's API; the Wasl
panel as a built-in add-on in Firefox's sidebar, reusing Wasl's app-tools contract and twlm-playground's Wasl client
and panel (`docs/ARCHITECTURE.md`). The English spelling is Sadim (decided 2026-12-09) and the licence is MPL-2.0
(decided 2026-12-09, `LICENSE`), the same licence as Firefox.

## 2. Fast facts

| | |
| --- | --- |
| Package manager | `[CONFIRM]` Proposed: npm 11 workspaces and Node 24 for the Wasl add-on and the catalogue, as Wasl; Firefox builds with `./mach` |
| Dev / build / lint / test | Builds run in CI only; the owner's computer (8 GB RAM, no GPU) builds nothing. On a Linux machine with about 40 GB free: `scripts/fetch-source.sh engine`, `scripts/apply.sh engine windows-x86_64`, then `./mach configure`, `./mach build` and `./mach package` in `engine/`. Security checks: `python3 -m unittest discover -s tests/security`, `scripts/check-names.sh`, shellcheck and actionlint (`security.yml`); benchmarks in `tests/bench/` |
| Dev / build / lint / test | Builds run in CI only; the owner's computer (8 GB RAM, no GPU) builds nothing. On a Linux machine with about 40 GB free: `scripts/fetch-source.sh engine`, `scripts/apply.sh engine windows-x86_64`, then `./mach configure`, `./mach build` and `./mach package` in `engine/`. Tests: `node --test tests/*.test.mjs` in `extensions/wasl/` (Node 24, no packages; `addon-tests.yml`). No lint yet |
| Dev / build / lint / test | Builds run in CI only; the owner's computer (8 GB RAM, no GPU) builds nothing. On a Linux machine with about 40 GB free: `scripts/fetch-source.sh engine`, `scripts/apply.sh engine windows-x86_64`, then `./mach configure`, `./mach build` and `./mach package` in `engine/`. Checks without a build: `scripts/check-patches.py`, and `scripts/rebase.sh "$(cat upstream.txt)"` (dry-runs every patch and overlay on the pinned source). No unit tests yet |
| Dev / build / lint / test | Builds run in CI only; the owner's computer (8 GB RAM, no GPU) builds nothing. On a Linux machine with about 40 GB free: `scripts/fetch-source.sh engine`, `scripts/apply.sh engine windows-x86_64`, then `./mach configure`, `./mach build` and `./mach package` in `engine/`. Tests: `node --test tests/*.test.mjs` in `extensions/wasl/` (Node 24, no packages; `addon-tests.yml`) and `node --test homepage/tests/*.test.mjs` (`home-tests.yml`; a bare directory argument fails). No lint yet |
| Dev / build / lint / test | Builds run in CI only; the owner's computer (8 GB RAM, no GPU) builds nothing. On a Linux machine with about 40 GB free: `scripts/fetch-source.sh engine`, `scripts/apply.sh engine windows-x86_64`, then `./mach configure`, `./mach build` and `./mach package` in `engine/`. Tests: `node --test tabs/tests/*.test.mjs` (no build); `tabs/tests/check_browser.py` drives a built Sadim. No lint yet |
| Deploy | `[CONFIRM]` Proposed: installers on dev, alpha, beta and release channels through Firefox's updater with Sadim's own signing key and update file (`docs/ARCHITECTURE.md` section 12) |
| CI | `build-windows.yml`: on a pull request that changes anything but documentation, or by hand (Actions, Build Windows, Run workflow); uploads `sadim-<version>.en-US.win64.zip`, kept 7 days. `security.yml` runs the static security checks (`docs/SECURITY.md`) in about a minute. Every run is billed Blacksmith minutes. New workflows run on Blacksmith runners (`blacksmith-4vcpu-ubuntu-2604` unless a job needs more), with actions pinned by commit. Browser builds need `blacksmith-8vcpu-ubuntu-2404` (Mozilla's toolchains on 26.04 are untested; `docs/ARCHITECTURE.md` section 11). |
| CI | `build-windows.yml`: on a pull request that changes the build inputs, or by hand (Actions, Build Windows, Run workflow); puts `sadim-<version>.en-US.win64.zip` and the English and Arabic installers on the branch's draft release; `build-linux.yml` adds the tar.xz. Every run is billed Blacksmith minutes. New workflows run on Blacksmith runners (`blacksmith-4vcpu-ubuntu-2604` unless a job needs more), with actions pinned by commit. Browser builds need `blacksmith-8vcpu-ubuntu-2404` (Mozilla's toolchains on 26.04 are untested; `docs/ARCHITECTURE.md` section 11). |
| Dev / build / lint / test | Builds run in CI only; the owner's computer (8 GB RAM, no GPU) builds nothing. On a Linux machine with about 40 GB free: `scripts/fetch-source.sh engine`, `scripts/apply.sh engine windows-x86_64`, then `./mach configure`, `./mach build` and `./mach package` in `engine/`. No tests or lint yet |
| Deploy | Firefox's updater on the `dev` (pull request builds) and `release` (tags) channels, from Sadim's update Worker, with MARs signed by Sadim's key in `release.yml` (`docs/RELEASING-UPDATES.md`). Nothing released: the keys, the Worker deploy and public MAR hosting wait on the owner `[CONFIRM]` |
| CI | `build-windows.yml`: on a pull request that changes the build inputs, or by hand (Actions, Build Windows, Run workflow); uploads `sadim-<version>.en-US.win64.zip`, kept 7 days. `build-linux.yml` likewise, with a tar.xz. Both also make an unsigned complete MAR. `updates.yml` tests the update scripts and Worker; `release.yml` builds, signs and stages a release on a `v*` tag. Every run is billed Blacksmith minutes. New workflows run on Blacksmith runners (`blacksmith-4vcpu-ubuntu-2604` unless a job needs more), with actions pinned by commit. Browser builds need `blacksmith-8vcpu-ubuntu-2404` (Mozilla's toolchains on 26.04 are untested; `docs/ARCHITECTURE.md` section 11). |
| CI | `build-windows.yml`: on a pull request that changes the build inputs, or by hand (Actions, Build Windows, Run workflow); uploads `sadim-<version>.en-US.win64.zip`, kept 7 days. Every run is billed Blacksmith minutes. New workflows run on Blacksmith runners (`blacksmith-4vcpu-ubuntu-2604` unless a job needs more), with actions pinned by commit. Browser builds need `blacksmith-8vcpu-ubuntu-2404` (Mozilla's toolchains on 26.04 are untested; `docs/ARCHITECTURE.md` section 11). `sponsored-tests.yml` runs `node --test sponsored/tests/*.test.mjs` in about half a minute. |
| Licence | Mozilla Public License 2.0 (`LICENSE`, decided 2026-12-09). The repository is still private. An OSI licence makes free Windows signing through SignPath possible once there is a release (`docs/RESEARCH.md` section 4). |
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
| `brand/sadim/` | The Sadim mark as standalone SVGs (tiles and mark), exported from `docs/design/Branding.svg`; `README.md` lists them | Generated by `scripts/make-branding-art.py`; never edit by hand |
| `.agents/memory/` | Durable decisions that are easy to regress, indexed in `MEMORY.md` | One file per decision |
| `.agents/memory/engine-gecko-fork.md` | The engine decision: a Firefox fork on Gecko with an add-ons store (2026-12-10) | Change only with a new owner decision |
| `.agents/memory/saqr-icons.md` | Every interface icon is a Saqr Icons icon (2026-12-10) | Change only with a new owner decision |
| `.agents/memory/assistant-is-wasl.md` | The assistant panel is Wasl, with the Wasl mark from SaqrCorp/Wasl (2026-12-10) | Change only with a new owner decision |
| `.agents/memory/mistakes-we-wont-make.md` | What users hated in other browsers and search engines, and the Sadim rule that avoids each (2026-12-11); items marked new have no enforcing file yet | Change only with a new owner decision and `docs/RESEARCH.md` section 12 |
| `.agents/memory/international-defaults.md` | Defaults are international; regional features (Hijri, prayer times, Ramadan mode, Arabic-Indic digits, Franco-Arabic help, Arabic news, regional tiles) are optional and off (2026-12-11) | Change only with a new owner decision |
| `.agents/memory/sponsored-content.md` | The owner's rules for ads: one signed, contextual sponsored shortcut; nothing about the reader sent (2026-12-10) | Change only with a new owner decision |
| `.agents/memory/two-tab-layouts.md` | Two tab layouts: horizontal by default, an Arc-style sidebar one switch away (2026-12-11) | Change only with a new owner decision |
| `.github/` | Code of conduct, contributing, governance, security, support, CODEOWNERS, issue and pull request templates (from twlm-playground, made general) | Keep links pointing at this repository |
| `LICENSE` | The full Mozilla Public License 2.0 text | Unchanged from mozilla.org; new source files may carry the MPL-2.0 header from its Exhibit A |
| `.editorconfig`, `.gitattributes` | Editor settings and line endings | |
| `docs/VISION.md` | What Sadim is, for whom, why, the name, how success is measured | Planning status; no claim without a shipped artifact |
| `docs/RESEARCH.md` | AI browsers, Firefox forks, building, trademarks, add-ons stores, Android, Gecko pieces, signing, updates and free limits, the feature matrix against the four major browsers (section 9), and how Chrome and Google Search handle international and regional use, mapped to Sadim and Nour (section 10), what people like and hate about browsers and search engines (11), the mistakes Sadim and Nour won't make (12), what users ask for (13) and feature parity with Edge, Brave and Opera in an international and a regional track, with a plan per row (14), how Brave won: timeline, feedback, competitors, money, uBlock Origin's licence and start-up, PrivacyTests.org results (15), each with its source | Re-check vendor pages before relying on it; mark UNVERIFIED claims |
| `docs/research/` | How real browsers are built, packaged, signed, updated and maintained (Firefox, its forks) and how they look and behave in English and Arabic (Chromium browsers, Safari, Arc, Dia, Orion); captures in `img/`; `README.md` maps each build decision to its research and proposes the release budgets | Research only; dated captures named `<product>-<view>-<en or ar>[-<light or dark>]-<date>.png`; build pull requests cite the section they follow |
| `docs/research/behaviour.md` | Hands-on comparison of Firefox ESR 153, Firefox 162, Chrome, Brave, Edge and Vivaldi (Safari and Arc from their guides): address bar, new tab, tabs, menus, settings, prompts, sessions, first run, shortcuts, with Sadim today and Sadim's decision per row | Rule: keep Firefox's tested behaviour; change the look, and behaviour only where research shows a better convention |
| `docs/research/content-and-ranking.md` | Frecency, top sites, tile icons, fresh-profile network calls, Nour as the search engine, the Wasl panel and the curated empty state | Update when a ranking, tile or network default changes |
| `docs/research/ai-page-actions.md` | How Brave, Edge, Opera and Firefox ESR offer AI page and selection actions, what each sends and their English and Arabic labels, beside Sadim's Wasl page actions | Research only; re-test before relying on vendor behaviour |
| `docs/research/protection-benchmark.md` | The protection lab benchmark (2026-12-11): five setups on 50 sites and YouTube, uBlock Origin's start-up and the selfie fix, and the figures the privacy report's estimates use | The 50-site run is not done and the harness is not committed yet; rerun before changing a shipped figure |
| `docs/research/protection-benchmark.md` | The protection lab benchmark (2026-12-11): five setups on 50 sites and YouTube, uBlock Origin's start-up and the selfie fix, and the figures the privacy report's estimates use | Harness in `tests/bench/` (`PROTECTION.md`); rerun before changing a shipped figure |
| `docs/research/usable-browser-checklist.md` | 67 checks a build must pass before it is called usable | Replace "to test in Sadim" with date, commit and result as checks run |
| `docs/research/unique-features.md` | Address bar actions, tab search, split view, Arabic reader view, Hijri dates, Arabic defaults, workspaces and spell check: how others do them, threats, cost, licence, Sadim's choice, rebase cost | Cite a URL, a source path or a dated run; mark the rest UNVERIFIED; other browsers' names stay out of the interface |
| `docs/research/img/` | Dated screenshots cited by the research pages | Name `<what>-<YYYY-MM-DD>.png` |
| `docs/MONETIZATION.md` | The sponsored shortcut: what the reader sees, what is sent, the list and keys, the counting design, how to turn it on, owner decisions | Built and off; update with every change to `sponsored/` |
| `docs/research/sponsored.md`, `docs/research/img/` | How Firefox, Brave, DuckDuckGo, Startpage and Kagi handle ads, with sources and dated screenshots | Research may name products; Sadim's interface never does |
| `docs/RESEARCH.md` | AI browsers, Firefox forks, building, trademarks, add-ons stores, Android, Gecko pieces, signing, updates and free limits, and the feature matrix against the four major browsers (section 9), each with its source | Re-check vendor pages before relying on it; mark UNVERIFIED claims |
| `docs/research/` | How real browsers are built, packaged, signed, updated and maintained (Firefox, its forks) and how they look and behave in English and Arabic (Chromium browsers, Safari, Arc, Dia, Orion); captures in `img/`; `README.md` maps each build decision to its research and proposes the release budgets | Research only; dated captures named `<product>-<view>-<en or ar>-<date>.png`; build pull requests cite the section they follow |
| `docs/SECURITY.md` | Threat model, assets, trust boundaries, the testable requirements R1 to R7 (attach-only, no page to chrome, add-on signing, no data upload, checked build inputs, CI least privilege, names), locked defaults and the audit's findings by severity | Update with every finding, lock or boundary change; `.github/SECURITY.md` stays the reporting policy |
| `docs/research/tor-window.md` | The Private window with Tor: what Brave and Tor Browser do, with sources; why a second process and profile; every preference with its reason (section 4); tor, bridges, circuits, onion sites; the leak test and its numbers; what it does not do | Re-measure on a built Sadim before M1 is done; mark UNVERIFIED claims |
| `docs/research/privacy-security.md` | Privacy research: what other browsers ship, the measurement of Firefox's levels against an ad blocker add-on on ten Arabic and English sites, Sadim's defaults, DNS resolvers, the site panel design, owner decisions | Numbers come from `tests/privacy/`; re-measure before changing a default |
| `docs/research/img/` | Captures the privacy research cites, named `<product>-<subject>-<locale>-<date>.png` | Never reuse a name |
| `docs/research/arc-import.md` | Arc's files and format, Firefox's upstream Arc migrator and the ESR 153 gap, other exporters and their licences, how a space maps to a container, pinned tabs and tab groups, what is not imported, the UNVERIFIED list | Update with the importer; re-check Arc's pages before relying on them |
| `docs/ARCHITECTURE.md` | Engine and fork base, process model, rebranding and Mozilla services, reused modules, Wasl panel, app tools, privacy defaults, Arabic, add-ons store, building, updates, signing, Android, repository layout | A proposal until the owner confirms; update with every decision |
| `docs/ROADMAP.md` | Standing upkeep of Firefox releases, then milestones M0 to M9 and Android, each with a demo, free limits, later costs and risks; ranked proposals from user feedback and the paid wishes with estimates (2026-12-11) | Move a milestone to done only with a dated release |
| `docs/DESIGN.md` | Interface principles on top of Wasl's `docs/UI_PRINCIPLES.md` and `docs/VOICE.md` | Wasl's two documents win on conflict |
| `docs/research/tab-layouts.md` | The two tab layouts: what Firefox ESR 153 ships (with source lines), Arc, Zen, Chrome, Edge, Vivaldi and Firefox 162, what Sadim adds, the spaces model, the design system check, effects on other PRs | Update with every change to `tabs/` |
| `docs/design/` | The owner's concept drawing of the new tab (`home-en.svg`), brand board (`Branding.svg`) and interface concept (`Elements.svg`) | Concepts, not specifications; described in `docs/DESIGN.md`, Concepts. Only row 1 of `Branding.svg` is Sadim's mark; rows 2 and 3 are Zaki's and Nour's. Nour's concepts live in `SaqrCorp/NourSearch` |
| `docs/design/compare/chrome-i18n/` | Chrome 159 captured in en-US, ar-EG, ar-SA and fr-FR on 2026-12-11: first run, the EEA choice screen, new tab, languages, search engines, Translate, history, menus; `README.md` is the gallery | Research for `docs/RESEARCH.md` section 10; captures from a US IP; names `chrome-<view>-<locale>-<date>.png` |
| `docs/design/protection.md` | Sadim Protection (2026-12-11): defaults (Strict plus uBlock Origin), the shield panel, sites that must keep working, honest numbers and "How we count", the privacy report, weekly report, share card, trust rules | Planning; every decision `[CONFIRM]`; follows `docs/DESIGN.md` on `iiGreenFOXYT/home-page` |
| `docs/design/compare/protection/` | Protection mockups in English and Arabic, light and dark, beside captures of Brave, Firefox and uBlock Origin, the PrivacyTests.org table and the benchmark chart; `README.md` is the gallery | Mockups are pictures of a design, not a build; each image under 250 KB |
| `docs/design/compare/google-search-i18n/` | Google Search captured in the same four locales on 2026-12-11: home, weather, a football club, an Arabic query, Language and region settings; `README.md` is the gallery | Research for `docs/RESEARCH.md` section 10; captures from a US IP |
| `docs/design/compare/` | Visual comparison gallery: the same screens in Sadim and eight other browsers, English, Arabic and French, light and dark, 1280 and 1920 wide; `sheets/` puts one screen side by side; `README.md` is the gallery | Dated captures, WebP under 250 KB, named `<screen>-<browser>-<lang>-<theme>-<width>.webp`; Sadim's are captioned with branch and commit |
| `docs/INSTALL.md` | How to install and uninstall each package on Windows and Linux, silent options, what first run asks, how it was tested; English and Arabic | Change with the installer, `packaging/` or `settings/firstrun.json` |
| `docs/design/SYSTEM.md` | The design system for Sadim and Nour: colour with measured contrast, type, space, density, icons, the motion rules and the table of every animation, Firefox motion to remove, the open PR motion audit, states, right to left, focus | A proposal until the owner confirms; any motion not in its section 5.3 table does not ship |
| `docs/design/BEFORE_AFTER.md` | Sadim's screens before (builds of main and open PRs, each with branch and short SHA) beside the mockups after | Before captures name their build; never edit a capture |
| `docs/design/NOUR.md` | Nour's pages before (the live site) and after (mockups), for `SaqrCorp/NourSearch` | Moves to NourSearch once the owner agrees |
| `docs/design/inspiration/` | The reference board: shipped products, search engines and their motion, credited in its `README.md` | For internal study; every file keeps its credit |
| `docs/design/before/` | Captures and motion recordings of Sadim builds and the live Nour site, 2026-12-11 | Dated; replaced only by a new dated capture |
| `docs/design/mockups/` | HTML and CSS mockups on SYSTEM.md's tokens, their WebP renders, `motion.html` and `motion/` recordings, `tools/` to render, record and time them | Not built into Sadim; every screen in English and Arabic, light and dark |
| `docs/NETWORK.md` | Every connection a fresh profile makes in 60 seconds (measured 2026-12-11), what each is for, the pref or patch that controls it and Sadim's decision | Add a row in the same pull request as any change that adds, removes or moves a connection |
| `docs/DEPENDENCIES.md` | Every dependency Sadim adds, with its version, reason and licence | Add a row with every new dependency |
| `docs/ENGINEERING.md` | For a new engineer: repository tour, the build step by step, measured build minutes and sccache, how to add a preference, a patch, a string in both languages and an icon, how to debug CI and run the benchmark | Update with the build or the workflows |
| `docs/RELEASING.md` | From Mozilla's ESR point release to Sadim's: no public release without Sadim's own Safe Browsing key, the owner's one-time steps, security first and within two days, the rebase, budgets with `tests/bench/bench.py`, the smoke list, staged rollout (Mozilla-only fixes to everyone once dev passes) and rollback | A budget past its limit blocks the release |
| `upstream.txt` | The pinned Firefox ESR version (`153.9.0esr`) | Bump only to a version Mozilla has published with signatures |
| `scripts/fetch-source.sh` | Downloads that version's source tarball, checks Mozilla's signatures on it and on `SHA256SUMS`, checks the sha256, extracts it | Keep the pinned key fingerprint; never skip a check |
| `scripts/keys/mozilla-software-releases.asc` | Mozilla's release signing key (`KEY` from archive.mozilla.org) | Replace only with Mozilla's published key |
| `scripts/apply.sh` | Applies patches, branding, the `theme/` icons and `theme/**/sadim/` files, the Sadim tile over Mozilla's fox illustrations, preferences, string overlays and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file that Firefox already has fails it |
| `scripts/check-prefs.py` | Fails if a pref in `settings/prefs.js` or `settings/locked-prefs.js` is not a pref in the extracted Firefox source; run by `scripts/apply.sh` | A lock on a renamed pref would do nothing |
| `scripts/check-names.sh` | Fails if Sadim's branding or brand-name overlays name Mozilla or Firefox (Latin or Arabic) outside `trademarkInfo`; run by `security.yml` | Comments and the MPL header are skipped |
| `scripts/install-rustup.sh` | Installs rustup from a pinned rustup-init after checking its sha256, when the runner has none | Never a script piped into a shell |
| `scripts/apply.sh` | Applies patches, branding, the `theme/` icons and `theme/**/sadim/` files, the Sadim tile over Mozilla's fox illustrations, preferences (with `settings/firstrun.json` appended as `browser.aboutwelcome.screens`), string overlays and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file that Firefox already has fails it |
| `scripts/fetch-tor.sh` | Downloads the tor expert bundle pinned in `components/tor/tor-bundle.txt` for a platform, checks the Tor Browser Developers signature and the sha256, lays it out with its licences and writes `bundle.mozbuild` | Called by `scripts/apply.sh`; never skip a check |
| `scripts/check-tor.sh` | Reports whether the Tor Project has published a newer Tor Browser release than the pin; `--update` rewrites the pin from the release's signed sums | Exit 10 means a newer release; review the bundle before committing the pin |
| `scripts/keys/tor-browser-developers.asc` | The Tor Browser Developers signing key (primary `EF6E286DDA85EA2A4BA7DE684E2C6E8793298290`) | Replace only with the Tor Project's published key; the signing subkey expires 2028-11-28 |
| `scripts/apply.sh` | Applies patches, branding, the `theme/` icons and `theme/**/sadim/` files, the Sadim tile over Mozilla's fox illustrations, preferences, string overlays, the Private window with Tor (`components/tor/` and the verified tor bundle) and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file that Firefox already has fails it |
| `scripts/apply.sh` | Applies patches, branding, the `theme/` icons and `theme/**/sadim/` files, the Sadim tile over Mozilla's fox illustrations, preferences, string overlays and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file that Firefox already has fails it. The VPN block (between the patches and Branding) copies `vpn/` and downloads the sha256-pinned wireproxy |
| `scripts/apply.sh` | Applies patches, branding, the `theme/` icons and `theme/**/sadim/` files, the Sadim tile over Mozilla's fox illustrations, `features/` (to `browser/components/sadimfeatures`, its Fluent into `browser/locales/en-US` and `l10n-base`), preferences, string overlays and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file that Firefox already has fails it |
| `scripts/apply.sh` | Applies patches, Sadim's components (`components/`), branding, the `theme/` icons and `theme/**/sadim/` files, the Sadim tile over Mozilla's fox illustrations, preferences, string overlays and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file or a component folder that Firefox already has fails it |
| `scripts/apply.sh` | Applies patches, branding, the `theme/` icons and `theme/**/sadim/` files, the Sadim tile over Mozilla's fox illustrations, preferences, string overlays, `international/`, the Arabic dictionary and bundled Arabic font, and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file that Firefox already has fails it |
| `scripts/apply.sh` | Applies patches, branding, the `theme/` icons and `theme/**/sadim/` files, the Sadim tile over Mozilla's fox illustrations, `tabs/` into `browser/components/sadimtabs/` with its strings, preferences, string overlays and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file that Firefox already has fails it |
| `scripts/fetch-l10n.sh` | Checks out Mozilla's translations for given locales (`ar`) into `<source>/l10n-base` at the firefox-l10n commit in the pinned release's `l10n-changesets.json` | Never a different commit than the release's |
| `scripts/apply-l10n.py` | For Arabic, first rewrites every form of «لسان» to «تبويب» in Mozilla's files (`arabic_tabs`); then replaces Fluent messages by id and `.properties` keys from `l10n/<locale>/`, appends `.properties` keys named `SADIM_*`, and copies files under a `sadim/` folder as new files; last, puts a right-to-left mark after the closing punctuation of the Arabic installer strings (`rtl_marks`) | Fails on a missing file, id or key, a new key not named `SADIM_*`, a `sadim/` file Firefox already has, or an unknown form of «لسان» |
| `scripts/make-installers.sh` | Builds the English and Arabic Windows installers from the packaged zip: `setup.exe` per language through Mozilla's objdir make targets, the Arabic `helper.exe` and `distribution/setup.ini` («سديم») in a copy of the zip, then `./mach repackage installer` with Sadim's 7-Zip tag | Runs in CI after `./mach package-multi-locale`; prints each installer's name and bytes; fails if the Arabic package lacks its `helper.exe` or `setup.ini` |
| `scripts/apply.sh` | Applies patches, branding, the `theme/` icons and `theme/**/sadim/` files, the Sadim tile over Mozilla's fox illustrations, preferences, the search configuration, the new tab's site icons, the built-in add-ons, string overlays and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file that Firefox already has fails it |
| `scripts/fetch-l10n.sh` | Checks out Mozilla's translations for given locales (`ar`) into `<source>/l10n-base` at the firefox-l10n commit in the pinned release's `l10n-changesets.json` | Never a different commit than the release's |
| `scripts/apply-l10n.py` | For Arabic, first rewrites every form of «لسان» to «تبويب» in Mozilla's files (`arabic_tabs`); then replaces Fluent messages by id from `l10n/<locale>/`, and adds a message Mozilla's translators have not translated yet when en-US has its id | Fails on a missing file or id, or an unknown form of «لسان» |
| `scripts/apply-l10n.py` | For Arabic, first rewrites every form of «لسان» to «تبويب» in Mozilla's files (`arabic_tabs`); then replaces Fluent messages by id from `l10n/<locale>/` | Fails on a missing file or id, or an unknown form of «لسان» |
| `scripts/rebase.sh` | Moves `upstream.txt` to a given ESR version, fetches and verifies its source and Arabic, then runs `rebase-check.py` on it; nothing is built | The rebase procedure in `docs/RELEASING.md`; exit 1 when anything failed |
| `scripts/rebase-check.py` | Lists everything that no longer fits a Firefox tree, instead of stopping at the first: each patch (fuzz is a warning), `theme/` targets, `l10n/` files and ids, Arabic word forms, preference names, the branding base, then `scripts/apply.sh` itself; writes a Markdown report | Keep its checks in step with `scripts/apply.sh` |
| `scripts/check-patches.py` | Fails when a patch has no reason in `patches/README.md`, a row names a missing patch, two patches share a number or a patch is not `-p1` | Run by the Upstream check workflow on pull requests |
| `scripts/make-branding-art.py` | Exports the Sadim mark from `docs/design/Branding.svg` to `brand/sadim/`, then renders every image in `branding/sadim/` from it (resvg, Pillow) | Rerun and commit its output together; run it in `.venv` from `scripts/requirements.txt` |
| `scripts/sync-icons.mjs` | Fetches the Saqr Icons named in its `ICONS` list at the pinned commit into `theme/`, and those in `ADDON_ICONS` into `extensions/wasl/extension/icons/`; fails on a missing name | Rerun and commit `theme/` and the add-on icons together; never edit `theme/` by hand outside `sadim/` folders, which it leaves alone |
| `scripts/check-nour.sh` | Checks that Nour's results page and suggestions answer in English and Arabic, the two addresses `search/nour.json` uses; `CURL_OPTS` passes curl options such as `--resolve` | Not Nour's health address, which says `degraded` while its news index has no feeds |
| `scripts/make-search-config.py` | Writes Sadim's search configuration into the source tree: Mozilla's engines plus `search/nour.json` as `sadim-search-config-*` Remote Settings dumps, with Nour's icon, listed in the dumps' `moz.build` | Run by `scripts/apply.sh`; read by `patches/0043`; fails on a fresh-tree conflict or an engine id Firefox already has |
| `search/` | `nour.json` (Nour's two engines, `nour` and `nour-ar`, the default and the order) and `nour.svg` (Nour's mark) | The engine definitions use Firefox's search-config-v2 schema; check a change with Firefox's own selector |
| `homepage/` | The new tab's home page blocks: `lib/` (the page module `SadimHome.mjs`, `home.css`, the parent feed `SadimHomeFeed.sys.mjs`, the shared rules and formatting, adhan, the city list, the Sadim picture), `locales/` (`newtab.ftl` in English and Arabic, appended to Firefox's by `scripts/apply.sh`), `tests/` | Everything off by default but search and the shortcuts, on a plain page; regional rows off everywhere; only the feed talks to the network; the page never fetches (tests check it). Research and decisions in `docs/research/home-page.md` |
| `homepage/lib/icons/` | The home page's Saqr Icons, generated by `scripts/sync-icons.mjs` (`HOME_ICONS`) | Never edit by hand |
| `scripts/make-cities.py` | Writes `homepage/lib/cities.json` from GeoNames' `cities15000` and alternate names: capitals and places of 100,000 or more, English and Arabic names | Rerun only to refresh the list; record the date in `docs/DEPENDENCIES.md` |
| `.github/workflows/home-tests.yml` | Runs the home page's tests on Node 24 for changes under `homepage/` | Actions pinned by commit; `blacksmith-4vcpu-ubuntu-2604` |
| `newtab/tippytop/` | Bundled icons for new tab shortcuts (Wasl, Nour, Al Jazeera) and `sites.json`, merged into Firefox's `top_sites.json` by `scripts/apply.sh` | Each source in `docs/ICON-LICENSES.md`; a domain or file Firefox already has fails the apply |
| `theme/` | Saqr Icons at the paths of the Firefox toolbar icons they replace, plus Saqr Icons' licence notices | Generated; `scripts/apply.sh` fails if Firefox no longer has a target file |
| `theme/toolkit/themes/shared/sadim/` | `tokens.css` (Wasl's palette as Firefox's design tokens, light and dark, unlayered so they win; radii, shadows and controls stay Firefox's; IBM Plex Sans Arabic for Arabic), `content.css` (Firefox's pages and the flat new tab with the Sadim mark; long shortcut names end in an ellipsis, with Firefox's two-line clamp turned off), `fonts/` (IBM Plex Sans Arabic and its OFL). `scripts/apply.sh` also copies `brand/sadim/sadim-mark*.svg` here (`patches/0048`) | Hand-written; every colour from Wasl's `tokens.css`; never under a user theme or high contrast; registered by `patches/0002-sadim-theme.patch` |
| `theme/browser/themes/shared/sadim/` | `browser.css` (frame rules tokens cannot reach; hides Firefox's "Ask" chatbot menu items), `wasl.svg` (the Wasl mark at 16 px for the sidebar's provider icon, from Wasl's `WaslMark.tsx`, in the icon colour through `context-fill`) | Hand-written; the Wasl mark is never redrawn, only recoloured |
| `scripts/sponsored-sign.mjs` | Makes the list's Ed25519 key, signs and verifies a list, prints the public TEST key; Node's own crypto | The private key never enters this repository |
| `sponsored/` | The sponsored shortcut: `SadimSponsoredRules.mjs` (rules, no browser API), `SadimSponsored.sys.mjs` (preferences, download, cache, menu actions), `locales/` (strings appended to `newtab.ftl`), `tests/` (Node), `test/` (a list signed with the public TEST key) | Copied in by `scripts/apply.sh`; `docs/MONETIZATION.md` |
| `scripts/sync-icons.mjs` | Fetches the Saqr Icons named in its `ICONS` list at the pinned commit into `theme/`; fails on a missing name | Rerun and commit `theme/` together; never edit `theme/` by hand outside `sadim/` folders, which it leaves alone |
| `scripts/sync-privacy-icons.mjs` | Fetches the site panel's three shields from Saqr Icons at the same pinned commit into `theme/browser/themes/shared/sadim/privacy/` | Rerun and commit the folder together; CI does not rerun it yet |
| `theme/` | Saqr Icons at the paths of the Firefox toolbar icons they replace, plus Saqr Icons' licence notices | Generated; `scripts/apply.sh` fails if Firefox no longer has a target file |
| `theme/toolkit/themes/shared/sadim/` | `tokens.css` (Wasl's palette, radii and buttons as Firefox's design tokens, light and dark, unlayered so they win; IBM Plex Sans Arabic for Arabic), `content.css` (Firefox's pages and the new tab), `sponsored.css` (the sponsored shortcut's label: plain muted text on its own line, Firefox's own label in Saqr slate, `patches/0113`), `fonts/` (IBM Plex Sans Arabic and its OFL) | Hand-written; every value from Wasl's `tokens.css`; never under a user theme or high contrast; registered by `patches/0002-sadim-theme.patch` |
| `scripts/apply.sh` | Applies patches, branding, the `theme/` icons and `theme/**/sadim/` files, the Arc importer (`arcimport/`), the Sadim tile over Mozilla's fox illustrations, preferences, string overlays and a platform mozconfig to an extracted tree | One entry point for CI and people; a `sadim/` file that Firefox already has fails it |
| `scripts/fetch-l10n.sh` | Checks out Mozilla's translations for given locales (`ar`) into `<source>/l10n-base` at the firefox-l10n commit in the pinned release's `l10n-changesets.json` | Never a different commit than the release's |
| `scripts/apply-l10n.py` | For Arabic, first rewrites every form of «لسان» to «تبويب» in Mozilla's files (`arabic_tabs`); then replaces Fluent messages by id from `l10n/<locale>/`, and adds an id Mozilla's translation lacks when en-US has it | Fails on a missing file, an id en-US does not have, or an unknown form of «لسان» |
| `scripts/make-branding-art.py` | Exports the Sadim mark from `docs/design/Branding.svg` to `brand/sadim/`, then renders every image in `branding/sadim/` from it (resvg, Pillow) | Rerun and commit its output together; run it in `.venv` from `scripts/requirements.txt` |
| `scripts/sync-icons.mjs` | Fetches the Saqr Icons named in its `ICONS` list at the pinned commit into `theme/`; fails on a missing name | Rerun and commit `theme/` together; never edit `theme/` by hand outside `sadim/` folders, which it leaves alone |
| `theme/` | Saqr Icons at the paths of the Firefox toolbar icons they replace (and the import wizard's loading icon), plus Saqr Icons' licence notices | Generated; `scripts/apply.sh` fails if Firefox no longer has a target file |
| `theme/toolkit/themes/shared/sadim/` | `tokens.css` (Wasl's palette, radii and buttons as Firefox's design tokens, light and dark, unlayered so they win; IBM Plex Sans Arabic for Arabic), `content.css` (Firefox's pages and the new tab), `fonts/` (IBM Plex Sans Arabic and its OFL) | Hand-written; every value from Wasl's `tokens.css`; never under a user theme or high contrast; registered by `patches/0002-sadim-theme.patch` |
| `theme/browser/themes/shared/sadim/` | `browser.css` (frame rules tokens cannot reach), `wasl.svg` (the Wasl mark for the sidebar's provider icon, from Wasl's `WaslMark.tsx`) | Hand-written; the Wasl mark is never redrawn |
| `theme/browser/themes/shared/sadim/privacy-panel.css`, `privacy/` | The site panel's shields in place of the fox mascot, Firefox's card flattened to a plain heading and a line, and the "This site" section on Firefox's panel spacing (no Sadim toggle or button styles) | Hand-written CSS, generated icons; registered by `patches/0080-sadim-privacy-panel.patch` |
| `privacy/chrome/` | `SadimPrivacy.sys.mjs` (Strict once per profile, the per-site rules for scripts, HTTPS-Only and forget on close, reset) and `sitePanel.js` (the "This site" section of the site panel, built at run time) | Copied to `browser/base/content/sadim/privacy/` by `scripts/apply.sh`; per-site rules are Firefox permissions, so Firefox's permission UI lists and clears them |
| `privacy/locales/` | The site panel's strings, `privacy.ftl` in English and Arabic | Copied to `browser/sadim/privacy.ftl` in each locale; Arabic `[CONFIRM]` native review |
| `docs/ICON-LICENSES.md` | Where the icons come from, how to add one, and the CC BY 4.0, ISC and MIT attribution | Update with every icon change |
| `scripts/requirements.txt` | Pinned Python packages for `make-branding-art.py` | Each has a row in `docs/DEPENDENCIES.md` |
| `mozconfigs/` | `common`, `windows-x86_64` (clang-cl cross-compile) and `linux-x86_64` (native, sccache); toolchains from `--enable-bootstrap` | Each option has a reason in a comment |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0010` Firefox's user agent name (`docs/SECURITY.md` M8) | Keep the set small |
| `mozconfigs/` | `common` (sccache when `SADIM_SCCACHE` is set), `windows-x86_64` (clang-cl cross-compile) and `linux-x86_64` (native, PGO and LTO); toolchains and sccache from `--enable-bootstrap` | Each option has a reason in a comment |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge | Keep the set small |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences (the locks are in `settings/locked-prefs.js`): telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `settings/locked-prefs.js` | Sadim's locked prefs: add-on signing, no data upload, no studies or system add-on updates, attach-only for the chatbot sidebar, Mozilla's blocked-URI list | Appended to the branding prefs file by `scripts/apply.sh`; lock only what protects the user (`docs/SECURITY.md` section 5); no `policies.json` |
| `theme/toolkit/themes/shared/sadim/` | `tokens.css` (Wasl's palette, radii and buttons as Firefox's design tokens, light and dark, unlayered so they win; IBM Plex Sans Arabic for Arabic), `content.css` (Firefox's pages and the new tab), `fonts/` (IBM Plex Sans Arabic and its OFL) | Hand-written; every value from Wasl's `tokens.css`; never under a user theme or high contrast; registered by `patches/0002-sadim-theme.patch` |
| `theme/browser/themes/shared/sadim/` | `browser.css` (frame rules tokens cannot reach), `wasl.svg` (the Wasl mark for the sidebar's provider icon, from Wasl's `WaslMark.tsx`) | Hand-written; the Wasl mark is never redrawn |
| `components/tor/` | The Private window with Tor: `modules/` (tor's process and control port, paths, the window, Settings, startup hooks, `about:sadim-tor`), `content/` (the page, icons, the Tor window and onion button styles), `profile/tor-window-prefs.js`, `locales/` (English and Arabic), build files, `tor-bundle.txt` | Copied to `browser/components/sadimtor/` by `scripts/apply.sh`; registered by patches `0060` to `0062`; no content-process code. `about:sadim-tor` uses Firefox's own controls (`moz-card`, `moz-fieldset`, `moz-radio-group`, `moz-textarea`, `moz-button`) and design tokens as Settings does; the badge and onion button have no fill of their own |
| `components/tor/profile/tor-window-prefs.js` | The Tor window profile's preferences, written to its `user.js` before every launch | Every name must exist in the pinned source (`components/tor/tests/prefs-exist.sh`); each group has a reason in `docs/research/tor-window.md` section 4 |
| `components/tor/tests/` | `TorConfig.test.mjs` (bridge lines, tor's command line, control replies, onion addresses, Onion-Location; `node --test components/tor/tests/*.test.mjs`) and `prefs-exist.sh` | Not in CI yet |
| `components/tor/sync-icons.mjs` | Fetches the Tor window's Saqr Icons into `components/tor/content/icons/` at the same pinned commit as `scripts/sync-icons.mjs` | Rerun and commit its output together |
| `docs/ICON-LICENSES.md` | Where the icons come from, how to add one, and the CC BY 4.0, ISC and MIT attribution | Update with every icon change |
| `scripts/requirements.txt` | Pinned Python packages for `make-branding-art.py` | Each has a row in `docs/DEPENDENCIES.md` |
| `mozconfigs/` | `common`, `windows-x86_64` (clang-cl cross-compile) and `linux-x86_64` (native, sccache); toolchains from `--enable-bootstrap` | Each option has a reason in a comment |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0060` to `0062` the Private window with Tor (build and packaging, menus and shortcut, Settings group) | Keep the set small |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; the ".onion available" button on | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `scripts/sync-icons.mjs` | Fetches the Saqr Icons named in its `ICONS` list at the pinned commit into `theme/`, and those in `FEATURE_ICONS` into `theme/browser/themes/shared/sadim/icons/`; fails on a missing name | Rerun and commit `theme/` together; never edit `theme/` by hand outside `sadim/` folders, which it leaves alone except `sadim/icons/` |
| `theme/` | Saqr Icons at the paths of the Firefox toolbar icons they replace, plus Saqr Icons' licence notices | Generated; `scripts/apply.sh` fails if Firefox no longer has a target file |
| `theme/toolkit/themes/shared/sadim/` | `tokens.css` (Wasl's colours as Firefox's design tokens, light and dark, unlayered so they win; Firefox's own shapes, sizes and spacing stay; IBM Plex Sans Arabic for Arabic), `content.css` (Firefox's pages and the new tab), `fonts/` (IBM Plex Sans Arabic and its OFL) | Hand-written; every value from Wasl's `tokens.css`; never under a user theme or high contrast; registered by `patches/0002-sadim-theme.patch` |
| `theme/browser/themes/shared/sadim/` | `browser.css` (frame rules tokens cannot reach), `wasl.svg` (the Wasl mark for the sidebar's provider icon, from Wasl's `WaslMark.tsx`), `features.css` (the address bar's list of actions and its flat typed buttons, split view's chosen panel, splitter and footer, the splitter's colour with no transition; registered by `patches/0094`) | Hand-written; the Wasl mark is never redrawn |
| `theme/browser/themes/shared/sadim/icons/` | The Saqr Icons for Sadim's address bar actions | Generated by `scripts/sync-icons.mjs` (`FEATURE_ICONS`); never edit by hand |
| `theme/toolkit/themes/shared/sadim/reader.css` | Reader view: Saqr surfaces and gold links in light and dark; IBM Plex Sans Arabic, larger and with more line space, and no italics for Arabic articles; the date line; none of Firefox's reader fades or slides | Hand-written; registered by `patches/0091`; other reader themes keep Firefox's colours |
| `features/` | Sadim's chrome code: address bar actions and the F2 key (`SadimQuickActions`, `SadimFeatures`), the list's groups, order and shortcuts (`SadimActionsList`), Hijri dates and the reader date line (`SadimDates`), the Settings Regional group, English and Arabic Fluent, Node unit tests; `features/README.md` lists the files and hooks | New chrome code goes here, not into patches; every string in `locales/*/features.ftl` |
| `docs/ICON-LICENSES.md` | Where the icons come from, how to add one, and the CC BY 4.0, ISC and MIT attribution | Update with every icon change |
| `scripts/requirements.txt` | Pinned Python packages for `make-branding-art.py` | Each has a row in `docs/DEPENDENCIES.md` |
| `mozconfigs/` | `common`, `windows-x86_64` (clang-cl cross-compile) and `linux-x86_64` (native, sccache); toolchains from `--enable-bootstrap` | Each option has a reason in a comment |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0090` to `0096` Sadim's features (`features/`), reader view, Hijri dates, the Settings Regional group, feature styles, the actions list and the split view picker | Keep the set small; features add calls into `features/`, not logic |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; address bar actions and the translate action on; `sadim.regional.hijri.enabled` (Sadim's own pref, off) | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0110` to `0113` the sponsored shortcut | Keep the set small |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, Mozilla's sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; Sadim's sponsored shortcut with no list address and regional campaigns off | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `theme/browser/themes/shared/sadim/icons/` | Saqr Icons for Sadim's own features (`globe` for Settings, Regional) | Generated by `scripts/sync-icons.mjs`, which owns the folder; each feature's jar manifest registers its icon |
| `international/` | Sadim's files for languages and regions, at their paths in Firefox's tree: Franco-Arabic help in the address bar (`browser/components/urlbar/sadim/`), Settings' Regional group and the language pack offer on the first window (`browser/components/preferences/sadim/`), their English strings (`browser/locales/en-US/browser/sadim/international.ftl`) and Arabic ones (`l10n-base/ar/...`) | Copied as new files by `scripts/apply.sh`; Sadim strings load as optional Fluent resources so language packs keep working |
| `docs/research/international.md` | Language packs, search region, digits, Arabic spell check and fonts, sizes against the budget, Franco-Arabic accuracy, the right-to-left check and the regional switches, measured on 153.9.0esr | Re-measure on every ESR bump |
| `tests/arabizi/` | `run.mjs` scores the Franco-Arabic converter on `dev.tsv` and the held-out `heldout.tsv` | Report the held-out number, not the dev one |
| `docs/ICON-LICENSES.md` | Where the icons come from, how to add one, and the CC BY 4.0, ISC and MIT attribution | Update with every icon change |
| `scripts/requirements.txt` | Pinned Python packages for `make-branding-art.py` | Each has a row in `docs/DEPENDENCIES.md` |
| `mozconfigs/` | `common`, `windows-x86_64` (clang-cl cross-compile) and `linux-x86_64` (native, sccache); toolchains from `--enable-bootstrap` | Each option has a reason in a comment |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0130` to `0136` and `0138` languages and regions (Sadim's names in language packs, region from the locale, Western digits in Arabic, Franco-Arabic, Settings Regional, the Arabic dictionary and font, the offer of a language pack for the system's language); `if-absent/` holds patches `scripts/apply.sh` applies only when an earlier patch has not made the same change (`0137`, the Regional group id) | Keep the set small |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; language packs on demand, the search region from the locale with no location request, every regional feature off | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `scripts/sync-icons.mjs` | Fetches the Saqr Icons named in its `ICONS` list (and `TABS_ICONS`, the tab layouts' icons) at the pinned commit into `theme/`; fails on a missing name | Rerun and commit `theme/` together; never edit `theme/` by hand outside `sadim/` folders, which it leaves alone |
| `theme/` | Saqr Icons at the paths of the Firefox toolbar icons they replace, plus Saqr Icons' licence notices | Generated; `scripts/apply.sh` fails if Firefox no longer has a target file |
| `theme/toolkit/themes/shared/sadim/` | `tokens.css` (Wasl's palette, radii and buttons as Firefox's design tokens, light and dark, unlayered so they win; IBM Plex Sans Arabic for Arabic), `content.css` (Firefox's pages and the new tab), `fonts/` (IBM Plex Sans Arabic and its OFL) | Hand-written; every value from Wasl's `tokens.css`; never under a user theme or high contrast; registered by `patches/0002-sadim-theme.patch` |
| `theme/browser/themes/shared/sadim/` | `browser.css` (frame rules tokens cannot reach; imports `tabs/tabs.css`), `wasl.svg` (the Wasl mark for the sidebar's provider icon, from Wasl's `WaslMark.tsx`) | Hand-written; the Wasl mark is never redrawn |
| `docs/ICON-LICENSES.md` | Where the icons come from, how to add one, and the CC BY 4.0, ISC and MIT attribution | Update with every icon change |
| `scripts/requirements.txt` | Pinned Python packages for `make-branding-art.py` | Each has a row in `docs/DEPENDENCIES.md` |
| `mozconfigs/` | `common`, `windows-x86_64` (clang-cl cross-compile) and `linux-x86_64` (native, sccache); toolchains from `--enable-bootstrap` | Each option has a reason in a comment |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0150` and `0151` the tab layouts | Keep the set small; tab layout patches are numbered 0150 to 0159 |
| `tabs/` | The two tab layouts: `tabs.css` (the Arc-style sidebar, compact mode, folders, the spaces switcher), `SadimTabs.sys.mjs` (per window: sizes, compact mode, keys, the tab context menu item), `SadimSpaces.sys.mjs` (spaces as containers, the switcher, the API for the Arc importer), `SadimTabsModel.sys.mjs` (the rules, no Firefox imports), `sadim-tabs-settings.mjs` (Settings items), `moz.build`, `jar.mn`, `locales/` (English and Arabic), `tests/` | Copied to `browser/components/sadimtabs/` by `scripts/apply.sh`; every rule in the model has a test |
| `theme/browser/themes/shared/sadim/tabs/` | Saqr Icons for spaces and folders | Generated by `scripts/sync-icons.mjs` |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; horizontal tabs with the toolbar given in full (`browser.uiCustomization.state`), tab groups and split view on, the Arc-style sidebar settings (`sadim.tabs.*`, `sadim.spaces.*`); Wasl as the only chatbot provider | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `l10n/ar/` | Arabic string overlays: Mozilla's Arabic with Mozilla named where Mozilla is the actor, Sadim's About wording and feature names `[CONFIRM]` native review | Same contract as `l10n/en-US/` |
| `l10n/en-US/` | English string overlays, at their firefox-l10n paths | Mozilla stays named where Mozilla is the actor (quarantined sites, abuse reports) |
| `tests/security/` | `test_security.py`: static checks of `docs/SECURITY.md`'s requirements (locks, patches, downloads, workflows); stdlib only | Run in `security.yml`; a new forbidden pattern needs a reason in the test |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0040` the About dialog's links, `0041` the Wasl add-on in the build, `0042` the data collection section without reporting switches, `0043` Sadim's own search collections, `0044` the default browser question at most twice, `0045` Settings' General section without the account card, `0046` Labs off, `0047` default shortcuts named in the interface language, `0048` the Sadim mark on the new tab, `0049` Firefox Suggest off in every region | Keep the set small |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, trending searches, wallpapers, Firefox Labs, Safe Browsing, Sync, Mozilla's AI features, weather, search shortcut tiles, the region lookup, system add-on updates and Mozilla's product cards in the private window off; vertical tabs, tab groups and split view on; the toolbar layout; the session restored on start; the four default shortcuts with Wasl pinned and their names in English and Arabic (`sadim.newtab.siteLabels`); Wasl as the only chatbot provider | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0040` the About dialog's links, `0041` the Wasl add-on in the build, `0042` the data collection section without reporting switches, `0043` Sadim's own search collections, `0044` the default browser question at most twice, `0045` Settings' General section without the account card, `0046` Labs off, `0047` default shortcuts named in the interface language, `0048` the Sadim mark on the new tab, `0049` Firefox Suggest off in every region, `0120` the home page's files and feed, `0121` the home page's module and styles on every new tab page, `0122` the home page's rows in Settings, Home | Keep the set small |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, trending searches, wallpapers, Firefox Labs, Safe Browsing, Sync, Mozilla's AI features, weather, search shortcut tiles, the region lookup and system add-on updates off; vertical tabs, tab groups and split view on; the toolbar layout; the session restored on start; the four default shortcuts with Wasl pinned and their names in English and Arabic (`sadim.newtab.siteLabels`); Wasl as the only chatbot provider; at the end, the home page's block (`sadim.home.*`, `sadim.regional.*`), everything off, the background plain and the Sadim mark hidden | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `l10n/ar/` | Arabic string overlays: Mozilla's Arabic with Mozilla named where Mozilla is the actor, Sadim's About wording and feature names `[CONFIRM]` native review | Same contract as `l10n/en-US/` |
| `l10n/en-US/` | English string overlays, at their firefox-l10n paths, including the About dialog's privacy link, Settings' data collection section and General, the crash restore page, `about:glean` and `about:third-party` | Mozilla stays named where Mozilla is the actor (quarantined sites, abuse reports, Glean, third-party module signers) |
| `extensions/wasl/` | The Wasl panel, a built-in WebExtension (`wasl@sadim`) in Firefox's sidebar: sign-in, attach with preview, streamed answers, Stop, and the page actions (context menu, and `window.SadimWasl` for the frame through its one experiment API, `extension/api/`); a JavaScript port of twlm-playground's Wasl client and panel; `README.md` explains it | Apache-2.0 with its `NOTICE`, not MPL; answers only its own panel; reads a page only on Attach or a page action the user picked; tests in `tests/` must pass |
| `extensions/wasl/extension/icons/` | The panel's Saqr Icons, generated by `scripts/sync-icons.mjs`; `wasl.svg`, the gold Wasl mark for the panel and the add-on's icon; `wasl-16.svg`, a copy of the theme's 16 px mark for the sidebar entry | Never edit the generated icons by hand |
| `.github/workflows/addon-tests.yml` | Runs the Wasl add-on's tests on Node 24 for changes under `extensions/` | Actions pinned by commit; `blacksmith-4vcpu-ubuntu-2604` |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0070` to `0072` the VPN component, its error page and its Settings section | Keep the set small |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; at the end, the VPN block (exit check, WebRTC through the proxy only, three locked proxy prefs) | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source, or `sadim.*` names that Sadim's own code reads |
| `l10n/ar/` | Arabic string overlays: Mozilla's Arabic with Mozilla named where Mozilla is the actor, Sadim's About wording and feature names `[CONFIRM]` native review | Same contract as `l10n/en-US/` |
| `l10n/en-US/` | English string overlays, at their firefox-l10n paths | Mozilla stays named where Mozilla is the actor (quarantined sites, abuse reports) |
| `vpn/` | The VPN handler, copied to `browser/components/sadimvpn` by `scripts/apply.sh`: `SadimVPN.sys.mjs` (service, channel filter, kill switch), `SadimVPNConfig.sys.mjs` (pure parsing and checks), `SadimVPNStore.sys.mjs` (`sadim-vpn.json`, secrets in OSKeyStore), `SadimVPNBridge.sys.mjs` (starts wireproxy), `SadimVPNUI.sys.mjs` (toolbar button and panel), `content/` (Settings section and connection dialog), `skin/`, `moz.build`, `jar.mn` | Never answers `direct` for a channel in a VPN scope; never logs a key, password or the bridge's output |
| `vpn/locales/` | `sadim-vpn.ftl` in `en-US` and `ar`, put in the source and l10n trees by `scripts/apply.sh` | Same ids in both; native Arabic |
| `vpn/icons/` | Saqr Icons for the VPN button, panel and Settings | Generated by `scripts/sync-vpn-icons.mjs`; never edit by hand |
| `vpn/wireproxy.json`, `vpn/bin/` | The pinned wireproxy release (URL, sha256, archive member per platform); `bin/` holds its ISC licence and the `moz.build` that installs both next to the browser's programs (`DIST_SUBDIR` empty), where `scripts/apply.sh` puts the downloaded binary | Bump the version and both sha256 values together |
| `scripts/sync-vpn-icons.mjs` | Fetches the VPN icons into `vpn/icons/` at the pinned Saqr Icons commit | Rerun and commit `vpn/icons/` together |
| `tests/vpn/` | Node tests of `vpn/SadimVPNConfig.sys.mjs`: WireGuard parsing, refusals (no DNS, partial routes), proxy checks, rule precedence | `node --test tests/vpn/*.test.mjs` |
| `docs/research/vpn-handler.md`, `docs/research/img/` | Research behind the VPN handler: other browsers' VPNs with sources, Firefox's proxy code, leak classes, costs, hands-on captures and bridge tests, upkeep | Re-check vendor pages before relying on it; images are dated captures |
| `l10n/*/toolkit/toolkit/neterror/netError.ftl` | The VPN error page's title and text, naming no product | Same ids in both languages |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; HTTPS-Only, cookie banner rejection, Global Privacy Control and DNS over HTTPS through Quad9 on (the "Privacy" block) | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `l10n/ar/` | Arabic string overlays: Mozilla's Arabic with Mozilla named where Mozilla is the actor, Sadim's About wording and feature names `[CONFIRM]` native review | Same contract as `l10n/en-US/` |
| `l10n/en-US/` | English string overlays, at their firefox-l10n paths; `browser/browser/browser.ftl` says what the site panel's header does instead of "on guard" | Mozilla stays named where Mozilla is the actor (quarantined sites, abuse reports) |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0140` to `0145` the Arc importer, its option in the import wizard and the wizard's still loading icon | Keep the set small |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; the Arc import block at the end | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `l10n/ar/` | Arabic string overlays: Mozilla's Arabic with Mozilla named where Mozilla is the actor, Sadim's About wording and feature names, the import wizard's result lines Mozilla's Arabic lacks `[CONFIRM]` native review | Same contract as `l10n/en-US/` |
| `l10n/en-US/` | English string overlays, at their firefox-l10n paths | Mozilla stays named where Mozilla is the actor (quarantined sites, abuse reports) |
| `arcimport/` | The Arc importer: Mozilla's Arc parser backported from Firefox 162 (`ArcMigrationUtils.sys.mjs`), Sadim's additions (`SadimArcMigrationUtils`, `SadimArcMapping`, `SadimArcWorkspaces`), the migrator (`ArcProfileMigrator`), `moz.build` and `locales/` (English and Arabic) | Copied to `browser/components/migration/sadim` by `scripts/apply.sh`; MPL-2.0; `docs/research/arc-import.md` |
| `arcimport/tests/` | Node unit tests with stubs for Firefox's modules; `make-fixtures.mjs` writes `fixtures/` (Arc's Windows folder, corrupt, not Arc, no sidebar) from `sidebar-builder.mjs` | `node arcimport/tests/make-fixtures.mjs`, then `node --test 'arcimport/tests/*.test.mjs'`; commit the fixtures with the builder; not run in CI yet |
| `tests/bench/` | `bench.py` compares Sadim with stock Firefox ESR on one machine: cold start, memory with five sites, Speedometer 3.1, the ten-site smoke list, startup console errors | Run before calling a build ready; a regression over 5% blocks it |
| `tests/privacy/` | `blocking.py` (requests, blocking, bytes, memory and breakage per setup over `sites.json`), `startup.py` (an add-on's start-up cost), `site_panel.py` (the site panel's controls on a build, English and Arabic) | Run `blocking.py` three times per setup and compare medians |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0100` the memory saver and energy saver in the build, Settings and the exceptions dialog | Keep the set small; `0100` to `0109` are performance's |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; at the end, the memory saver, energy saver and preloading block | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `l10n/ar/` | Arabic string overlays: Mozilla's Arabic with Mozilla named where Mozilla is the actor, Sadim's About wording and feature names `[CONFIRM]` native review | Same contract as `l10n/en-US/` |
| `l10n/en-US/` | English string overlays, at their firefox-l10n paths | Mozilla stays named where Mozilla is the actor (quarantined sites, abuse reports) |
| `tests/bench/` | `bench.py` compares Sadim with stock Firefox ESR, and with other Gecko or Chromium browsers (`name=chromium:path`), on one machine: cold start, memory with five sites, Speedometer 3.1, page load on five Arabic and English sites, the ten-site smoke list, startup console errors; `--speedometer-url` for a local copy of Speedometer, `--cpus` to pin every browser to the same cores, results saved after every measure, each measure reported as the median and interquartile range | Run before calling a build ready, on an idle machine with at least 10 rounds (7 for Speedometer); a regression over 5% blocks it, and a spread wider than 5% settles nothing (`docs/research/performance.md` section 6) |
| `components/sadimperformance/` | The memory saver (`SadimMemorySaver.sys.mjs`: unloads tabs unused for a set time), the energy saver (`SadimEnergySaver.sys.mjs`: 30 frames a second, slower background timers and no frame animations on battery), their pure rules (`SadimPerformanceRules.sys.mjs`), the Settings rows (`content/settings.mjs`), the unloaded-tab look (`content/performance.css`: a muted title, no motion) and their strings in English and Arabic (`locales/`) | Copied to `browser/components/sadimperformance/` by `scripts/apply.sh`; started through the category manager (`sadimperformance.manifest`), so no Firefox file calls it; decisions in `docs/research/performance.md` |
| `tests/performance/` | `rules.test.mjs` (the rules under Node: `node --test tests/performance/rules.test.mjs`) and `test_performance.py` (the memory saver, energy saver and Settings rows in a built Sadim, through selenium) | Run `test_performance.py` on every build that changes `components/sadimperformance/` |
| `docs/research/performance.md` | How Chrome, Edge, Brave, Vivaldi, Opera, Zen, Floorp and Firefox unload tabs, save energy and preload, Firefox 153's own machinery, Sadim's choices, and the benchmark against ESR 153.9.0, Firefox 162.0 and Brave 1.101.63 (section 6); screenshots in `docs/research/img/` | Cite it from every performance change; re-measure before quoting numbers |
| `tests/bench/` | `bench.py` compares Sadim with stock Firefox ESR on one machine: cold start, memory with five sites, Speedometer 3.1, the ten-site smoke list, startup console errors. `protection_bench.py` (with `protection_chart.py`, `protection_rounds.py`, `sites.json`, method in `PROTECTION.md`) measures blocking on 50 sites against Brave; `ubo_startup.py` measures uBlock Origin's start-up | Run before calling a build ready; a regression over 5% blocks it |
| `.github/workflows/build-linux.yml` | The Linux x64 build (native, sccache, PGO and LTO under Xvfb), English and Arabic; hands the tar.xz to `publish-draft.yml` | Actions pinned by commit; `blacksmith-8vcpu-ubuntu-2404` |
| `.github/workflows/build-windows.yml` | The Windows build, after a check that the committed branding art matches the script; hands the zip to `publish-draft.yml` | Actions pinned by commit; `blacksmith-8vcpu-ubuntu-2404` |
| `.github/workflows/security.yml` | Security checks on pull requests: `tests/security`, `scripts/check-names.sh`, shellcheck, actionlint (pinned by sha256) | `permissions: {}` plus read; `blacksmith-4vcpu-ubuntu-2604`; no build |
| `.github/workflows/delete-draft.yml` | When a pull request from this repository closes, deletes the draft "Test build: <branch>" and its tag if no release uses it (owner's decision, 2026-12-10) | `pull_request_target`, so it runs as on `main`; checks out nothing, uses no action; `contents: write` in its one job only |
| `.github/actionlint.yaml` | Tells actionlint the `blacksmith-*` runner labels | |
| `.github/workflows/publish-draft.yml` | Puts a built package on the branch's draft release (`build-<branch>`), with `delete-draft.yml` the only jobs with write access; skipped for pull requests from forks and for closed pull requests | Runs no build code; the org's artifact storage is full, so builds are not uploaded as artifacts |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0020` to `0023` the Windows installer (per user, Sadim's registry names, no telemetry, keep the data unless asked), `0024` and `0025` first run | Keep the set small; installer patches use `0020` to `0029` |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather and default shortcuts off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; first run opens `about:welcome` with its screen transitions off | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `settings/firstrun.json` | Sadim's first-run screens for `about:welcome`: language and tab position (an Arabic and an English variant, chosen by the system locale), default browser, ready. Strings are ids in `browser/sadim/firstrun.ftl` | Valid JSON (`scripts/apply.sh` fails otherwise); every string an id in both `l10n/*/browser/browser/sadim/firstrun.ftl`; nothing pre-ticked |
| `l10n/ar/` | Arabic string overlays: Mozilla's Arabic with Mozilla named where Mozilla is the actor, Sadim's About wording and feature names `[CONFIRM]` native review | Same contract as `l10n/en-US/` |
| `l10n/en-US/` | English string overlays, at their firefox-l10n paths, including `browser/installer/custom.properties` (installer and uninstaller) and Sadim's own `browser/browser/sadim/firstrun.ftl` | Mozilla stays named where Mozilla is the actor (quarantined sites, abuse reports) |
| `tests/bench/` | `bench.py` compares Sadim with stock Firefox ESR on one machine: cold start, memory with five sites, Speedometer 3.1, the ten-site smoke list, startup console errors | Run before calling a build ready; a regression over 5% blocks it |
| `.github/workflows/build-linux.yml` | The Linux x64 build (native, sccache, PGO and LTO under Xvfb), English and Arabic; adds `packaging/linux/sadim.desktop` and hicolor icons to the tar.xz and hands it to `publish-draft.yml` | Actions pinned by commit; `blacksmith-8vcpu-ubuntu-2404` |
| `.github/workflows/build-windows.yml` | The Windows build, after a check that the committed branding art matches the script; makes the installers (`scripts/make-installers.sh`), fails if one is over 10% above Mozilla's ESR installer in its language, and hands the zip and installers to `publish-draft.yml` | Actions pinned by commit; `blacksmith-8vcpu-ubuntu-2404` |
| `.github/workflows/publish-draft.yml` | Puts the built packages (a space-separated `files` list) on the branch's draft release (`build-<branch>`), the only job with write access | Runs no build code; the org's artifact storage is full, so builds are not uploaded as artifacts |
| `packaging/linux/sadim.desktop` | The Linux menu entry (English and Arabic names, new window and new private window), copied into the tarball | `desktop-file-validate` clean; `Exec` and `Icon` are `sadim` |
| `.github/workflows/build-linux.yml` | The Linux x64 build (native, sccache, PGO and LTO under Xvfb), English and Arabic; hands the tar.xz to `publish-draft.yml`. Run by hand with sccache `on`, `cold` or `off` | Actions pinned by commit; `blacksmith-8vcpu-ubuntu-2404` |
| `.github/workflows/build-windows.yml` | The Windows build with sccache, after a check that the committed branding art matches the script; hands the zip to `publish-draft.yml`. Run by hand with sccache `on`, `cold` or `off` to time it | Actions pinned by commit; `blacksmith-8vcpu-ubuntu-2404` |
| `.github/workflows/sponsored-tests.yml` | The sponsored shortcut's Node tests and the test list's signature, on pull requests that touch them | `blacksmith-4vcpu-ubuntu-2604`; actions pinned by commit |
| `.github/workflows/publish-draft.yml` | Puts a built package on the branch's draft release (`build-<branch>`), the only job with write access | Runs no build code; the org's artifact storage is full, so builds are not uploaded as artifacts |
| `.github/workflows/upstream-check.yml` | Daily: when Mozilla's newest ESR on Sadim's line is newer than `upstream.txt`, runs `scripts/rebase.sh` on it and opens an issue and a pull request from `upstream/<version>` with the report; when GitHub refuses the pull request, the issue links the branch and the run still passes. On pull requests that change patches, overlays or preferences: the same dry run on the pinned version, and `scripts/check-patches.py` | `blacksmith-2vcpu-ubuntu-2404`, no build; only the propose job can write, and it runs no downloaded code |
| `.gitignore` | Ignores `engine/`, the extracted Firefox tree, and `.venv/` | |
| `scripts/requirements-updates.txt` | Pinned Python packages (mar and its dependencies) for `sign-mar.sh` and `tests/update/` | Each has a row in `docs/DEPENDENCIES.md` |
| `scripts/make-mar-keys.sh` | Makes the two 4096-bit MAR signing key pairs and their certificates, offline, for the owner | Never run in CI; never commit its private keys |
| `scripts/sign-mar.sh` | `sign` a MAR with the key in `SADIM_MAR_KEY_PRIMARY` or `SADIM_MAR_KEY_FILE`, `verify` it against a certificate; refuses a key that matches no committed certificate | No fallback key; used by `release.yml` and `tests/update/` |
| `scripts/make-update-xml.py` | `info` prints a MAR's product, version, channel and build ID; `write` makes `update.xml` and updates `channels.json` (current moves to previous, no downgrade) | Output byte for byte the same as the Worker's; standard library only |
| `docs/RELEASING-UPDATES.md` | How updates reach users, channels, making and storing the keys, releasing, the update server, staged rollout, rollback, tests, key rotation | Update with every change to the updater, `release.yml` or `updates/` |
| `updates/` | `certs/` (the certificates the updater trusts, placeholders today), `channels.json` (rollout and releases per channel and target), `worker/` (the Cloudflare Worker that answers update checks, not deployed); `README.md` | `channels.json` changes only by reviewed pull request; never a private key |
| `.agents/memory/update-signing.md` | Updates come only from Sadim's host, signed with Sadim's keys; keys never in the repository; rollbacks are newer build IDs (2026-12-10) | Change only with a new owner decision |
| `mozconfigs/` | `common`, `windows-x86_64` (clang-cl cross-compile) and `linux-x86_64` (native, sccache); toolchains from `--enable-bootstrap`; `common` sets the update channel from `SADIM_UPDATE_CHANNEL` (default `dev`) | Each option has a reason in a comment |
| `patches/` | Patches to Firefox's source, each with its reason in `patches/README.md`: `0001` the vendor, `0002` Sadim's theme files, `0003` Wasl in the chatbot sidebar's provider list, `0004` Sadim's brand names in the multi-locale merge, `0030` Sadim's update host, `0031` Sadim's MAR certificates on every channel | Keep the set small |
| `branding/sadim/` | Sadim's branding: `brand.ftl` and `brand.properties` in English and Arabic (`locales/`), `configure.sh`, `branding.nsi`, the images rendered from the Sadim mark | Copied over Mozilla's `unofficial` branding; no Mozilla artwork on Windows |
| `settings/prefs.js` | Sadim's default preferences: telemetry, studies, sponsored content, Safe Browsing, Sync, Mozilla's AI features, weather, default shortcuts and system add-on updates off; vertical tabs, tab groups and split view on; Wasl as the only chatbot provider; update check every 6 hours | Becomes the branding prefs file, which loads after `firefox.js`; only names that exist in the pinned source |
| `l10n/ar/` | Arabic string overlays: Mozilla's Arabic with Mozilla named where Mozilla is the actor, Sadim's About wording and feature names `[CONFIRM]` native review | Same contract as `l10n/en-US/` |
| `l10n/en-US/` | English string overlays, at their firefox-l10n paths | Mozilla stays named where Mozilla is the actor (quarantined sites, abuse reports) |
| `tests/update/` | Unit tests for `make-update-xml.py` and `sign-mar.sh`, `respin.py`, `serve.mjs` (a local Worker), `apply_update.py` (a real N to N+1 update over Marionette); `README.md` | Throwaway keys only in temporary folders |
| `tests/bench/` | `bench.py` compares Sadim with stock Firefox ESR on one machine: cold start, memory with five sites, Speedometer 3.1, the ten-site smoke list, startup console errors | Run before calling a build ready; a regression over 5% blocks it |
| `.github/workflows/build-linux.yml` | The Linux x64 build (native, sccache, PGO and LTO under Xvfb), English and Arabic; makes an unsigned MAR; hands the tar.xz to `publish-draft.yml`; callable by `release.yml` with a channel | Actions pinned by commit; `blacksmith-8vcpu-ubuntu-2404` |
| `.github/workflows/build-windows.yml` | The Windows build, after a check that the committed branding art matches the script; makes an unsigned MAR; hands the zip to `publish-draft.yml`; callable by `release.yml` with a channel | Actions pinned by commit; `blacksmith-8vcpu-ubuntu-2404` |
| `.github/workflows/updates.yml` | On changes to the update files: no private key committed, the certificates' fingerprints, the scripts parse, Worker and Python tests | `blacksmith-2vcpu-ubuntu-2404`; actions pinned by commit |
| `.github/workflows/release.yml` | On a `v*` tag on `main`: both builds on the `release` channel, signing in the `release` environment, update files, a draft release, N to N+1 update tests (Windows on release candidates only) | Fails first without the `SADIM_SAFEBROWSING_KEY` secret (owner's decision, 2026-12-10); refuses placeholder certificates; skips signing without the MAR key secret |
| `.github/workflows/publish-draft.yml` | Puts a built package on the branch's draft release (`build-<branch>`), the only job with write access | Runs no build code; the org's artifact storage is full, so builds are not uploaded as artifacts |
| `.gitignore` | Ignores `engine/`, the extracted Firefox tree, `.venv/`, and the Worker's `node_modules/` and `.wrangler/` | |

## 4. How the system actually works

Build (M1): `build-windows.yml` first reruns `scripts/make-branding-art.py` and fails if `brand/sadim/` or
`branding/sadim/` differ from what is committed, and reruns `scripts/sync-icons.mjs` and fails if `theme/` differs.
It then installs `msitools` and Rust with the Windows target, restores `~/.mozbuild` from
the cache, runs `scripts/fetch-source.sh` (Mozilla's signatures and sha256 checked), `scripts/fetch-l10n.sh engine ar` and
`scripts/apply.sh` (English and Arabic overlays, Arabic brand names), then
`./mach configure`, which bootstraps clang, Wine, the Visual Studio and Windows SDK files (Mozilla's `get_vs.py`) and
the other toolchains, sccache included, on a cache miss. It saves the cache, builds through sccache (its directory
restored before and saved after, from Blacksmith's Actions cache), packages English and Arabic with
`./mach package-multi-locale`, and `publish-draft.yml` puts the zip on the branch's draft release (Releases page,
write access only). The interface language follows the system (`intl.locale.requested` is empty in
`settings/prefs.js`). `scripts/apply.sh` appends `settings/locked-prefs.js` to the same branding prefs file, so its
`locked` values (add-on signing, no upload, no studies, attach-only) win over any user value, and checks that every pref
name exists in the source (`docs/SECURITY.md` section 5). `scripts/apply.sh` also copies Sadim's theme (`theme/**/sadim/`), which
`patches/0002-sadim-theme.patch` imports from Firefox's token files, so Wasl's colours, radii and Arabic font apply to
the frame, Firefox's pages and the new tab. Firefox's sidebar holds vertical tabs and the chatbot panel, which shows
Wasl's web app (`patches/0003-wasl-provider.patch`). Every cache key and restore-key starts with a hash of the
branch name, so each branch restores only its own caches (owner's decision, 2026-12-10). When the pull request closes,
`delete-draft.yml` deletes its draft. `build-linux.yml` does the same natively for Linux x64 with sccache, whose cache is saved
after every build, and PGO and LTO, and publishes a tar.xz.
`./mach package-multi-locale`, and `scripts/make-installers.sh` makes an English and an Arabic installer from the zip
(Mozilla's NSIS installer with patches `0020` to `0023`: per user in `%LOCALAPPDATA%\Programs\Sadim`, `HKCU` only,
no telemetry, the uninstaller keeps the profile unless asked). The step fails if an installer is more than 10% larger
than Mozilla's ESR installer in its language. `publish-draft.yml` puts the zip and the installers on the branch's
draft release (Releases page, write access only). The interface language follows the system (`intl.locale.requested`
is empty in `settings/prefs.js`) until the first-run screens set it: the first start opens `about:welcome` with
Sadim's screens from `settings/firstrun.json` (language and tab position, default browser, ready), which
`scripts/apply.sh` writes into the branding prefs and whose strings are Sadim's own `firstrun.ftl`
(`patches/0025-firstrun-strings.patch`); `patches/0024-firstrun-locale-pref.patch` lets a screen set the language. `scripts/apply.sh` also copies Sadim's theme (`theme/**/sadim/`), which
`settings/prefs.js`); other languages install as Mozilla's signed language packs, with Sadim's names (`patches/0130`):
a bar on the first window offers the system's language when it is not built in, and installs the pack only when the
user presses its button (`patches/0138`); Settings, Languages offers all 103. The search region comes from the system's locale with no network lookup
(`patches/0131`). Every regional feature is a switch in Settings, Languages, Regional, off by default
(`international/`, `docs/research/international.md`). `scripts/apply.sh` also copies Sadim's theme (`theme/**/sadim/`), which
`patches/0002-sadim-theme.patch` imports from Firefox's token files, so Wasl's colours, radii and Arabic font apply to
the frame, Firefox's pages and the new tab. Tabs start above the address bar; with vertical tabs on, `tabs/` lays the
sidebar out like Arc (the toolbar at its top, spaces at its bottom, compact mode), loaded through
`patches/0150-sadim-tabs.patch`. Firefox's sidebar holds the chatbot panel, which shows
Wasl's web app (`patches/0003-wasl-provider.patch`). `build-linux.yml` does the same natively for Linux x64 with sccache, whose cache is saved
after every build, and PGO and LTO, and publishes a tar.xz with `packaging/linux/sadim.desktop` and the icons in
hicolor layout added (`docs/INSTALL.md`).
Wasl's web app (`patches/0003-wasl-provider.patch`). `build-linux.yml` does the same natively for Linux x64, with
PGO and LTO, and publishes a tar.xz.

Updates: every build has Firefox's updater on, pointed at `sadim-updates.sqr.workers.dev` (`patches/0030`) and
trusting only `updates/certs/` (`patches/0031`, copied by `scripts/apply.sh`). Pull request builds are on the `dev`
channel; after packaging they run `./mach repackage mar` and `scripts/make-update-xml.py info` on the result, unsigned.
A `v*` tag runs `release.yml`: the same two builds on the `release` channel, then, after the owner approves the
`release` environment, `scripts/sign-mar.sh` signs and verifies each MAR, `scripts/make-update-xml.py write` makes
`update.xml` and the next `channels.json`, a draft release holds the files, and `tests/update/apply_update.py` updates
an unpacked build to a respin of itself. The owner publishes the draft, merges `channels.json` and deploys
`updates/worker/` (`docs/RELEASING-UPDATES.md`).

The Wasl panel (product UI, in review): `scripts/apply.sh` copies `extensions/wasl/` into `browser/extensions/` with
the fonts, and `patches/0041-wasl-builtin-addon.patch` packages it as a built-in add-on. In the browser, pages run in
Gecko's sandboxed content processes; the frame runs in the parent process; the add-on runs in the extension process
and shows its panel in Firefox's sidebar. The panel has no network access and talks to the background script over a
`runtime.onConnect` port, which the background accepts only from its own panel (`lib/guard.js`). The background holds
the session token. When the user presses Attach, it reads the active `http` or `https` tab with
`scripting.executeScript`, trims it to 24,000 characters and shows a preview; on Send it posts the question and the
attachment to the Wasl gateway's `POST /api/chat` as a temporary chat and streams the answer back to the panel.
The page actions take the same path: a click in the page's Wasl submenu (or `window.SadimWasl.run()` from the frame,
set by the add-on's experiment API in the parent process) opens the panel, the background reads that tab's page or
selection, and hands it to that window's panel, which sends Summarise, Explain and Translate at once and waits for
the question on Ask.

Search (product UI, in review): `patches/0043` points Firefox's search service at `sadim-search-config-*`
collections that only exist as dumps in the build. `scripts/apply.sh` runs `scripts/make-search-config.py`, which
copies Mozilla's engines and icons and adds Nour from `search/nour.json`, so Firefox's own selector makes Nour the
default («نور» in Arabic) and its suggestions come from Nour. The new tab's default shortcuts come from
`settings/prefs.js`, their icons from `newtab/tippytop/`.

Home page (in review): `scripts/apply.sh` copies `homepage/lib/` to `browser/extensions/newtab/sadim/` and appends
`homepage/locales/*/newtab.ftl` to Firefox's. `patches/0120` packages it as the new tab's `data/sadim/` and adds
`SadimHomeFeed` to the new tab's feeds; `patches/0121` loads `home.css` and `SadimHome.mjs` from
`chrome://newtab/content/sadim/` in every page the new tab renders from. The page module adds its blocks after
Firefox's shortcuts (no change to Firefox's bundle) and asks the feed for its state with a `SADIM_HOME` action
(`hello`, `set`, `firefox`, `layout`, `cities`, `protections`); the feed answers that tab with `SADIM_HOME_STATE` and
broadcasts on a pref change. Only the feed, in the parent process, fetches: the picture of the day (Wikimedia
Commons, once a day, saved in the profile and shown as `moz-newtab-wallpaper://`), the weather (MET Norway) and the
news (Nour), each only when turned on. Prayer times and dates are computed on the device. Settings, Home
shows the same rows (`patches/0122`), and its wallpaper link opens the page's panel at `about:home#sadim-customize`.

The planned rest (`docs/ARCHITECTURE.md`): the chat carries Sadim's app tools; Wasl hands a proposed action back as a
`client_tool` event, Sadim shows a card, and runs it through WebExtension APIs only after the user presses Run.
Add-ons come from addons.mozilla.org, signed by Mozilla.

Private window with Tor (`docs/research/tor-window.md`): File, New private window with Tor (Alt+Shift+N) runs a
second Sadim process on `<profile local folder>/tor-window/profile`, after writing its `user.js` from
`components/tor/profile/tor-window-prefs.js`. That process starts the bundled tor from `browser/tor/` with no torrc,
owns it through the control port (tor exits with it), points the SOCKS proxy at tor's port once tor reports one and
holds page loads on `about:sadim-tor` until then. A proxy filter gives each site its own circuit. Bridges are saved in
`tor-window/bridges.json` by Settings or `about:sadim-tor` and applied to a running tor at once. In normal windows a
`.onion` load is stopped with an offer to open it in a Tor window, and an `Onion-Location` header shows ".onion
available" in the address bar.

VPN (`vpn/`, `docs/research/vpn-handler.md` section 12): the user adds their own WireGuard file or SOCKS5, HTTP or
HTTPS proxy in Settings, VPN, and picks a rule per profile, private windows, container, or (from the toolbar panel)
window. `SadimVPN` registers a channel filter at position 0xffff at `browser-before-ui-startup`. For each request it
picks the rule (window, then container, then private, then profile), skips local addresses and DNS over HTTPS, and
answers with the connection's proxy. A WireGuard connection starts a wireproxy bridge on a loopback port with random
credentials. A connection that is down answers with a closed loopback port that resolves names itself, so nothing is
looked up locally (the kill switch), and pages show the VPN error page (`patches/0071`); a reload reconnects. An exit check through the connection shows the exit's country.
Privacy (`docs/research/privacy-security.md`): `settings/prefs.js` turns on HTTPS-Only, cookie banner rejection, Global
Privacy Control and DNS over HTTPS through Quad9. Tracking protection's level only sticks as a user value, so
`SadimPrivacy.init()` (called by `sitePanel.js` in each window, runs once per session) sets Strict once per profile and marks it done in
`sadim.privacy.etpDefaultApplied`. The site panel's "This site" section stores each rule as a Firefox permission:
`sadim-javascript` deny (fed to the script security manager's domain policy, which every content process applies),
`https-only-load-insecure` on the http:// origin, and `cookie` session (cleared by Firefox's sanitizer at shutdown).
Wasl's web app (`patches/0003-wasl-provider.patch`). `scripts/apply.sh` copies `components/sadimperformance/` into
`browser/components/` and its strings to `browser/sadim/performance.ftl`; `patches/0100-sadim-performance.patch` lists it
in the build. At idle startup it starts the memory saver, which every minute unloads tabs not selected for the chosen
time (`sadim.memorysaver.*`) through Firefox's own `TabUnloader` and `discardBrowser`, asking the page first, and the
energy saver, which reads the battery and, on battery, sets lower defaults for the frame rate and background timers
and turns off the frame's animations (`sadim.energysaver.*`). `build-linux.yml` does the same natively for Linux x64 with sccache, whose cache is saved
after every build, and PGO and LTO, and publishes a tar.xz.

The new tab can show one sponsored shortcut (`docs/MONETIZATION.md`): `patches/0110` asks `SadimSponsored.sys.mjs`,
which reads a list signed with a key in `PINNED_KEYS`, downloaded at most daily from `browser.sadim.sponsored.listURL`
or read from a test file, and picks one campaign for the reader's country and language on the device. The list address
is empty and no key is pinned, so nothing is fetched or shown.
Import from Arc: the import wizard (Settings, Import data) lists Arc (`patches/0140`) when its folder exists (`patches/0141`; or `sadim.arcImport.dataDir`). For Arc it adds a "Spaces and pinned tabs" checkbox and the counts of spaces, pinned tabs and folders in its summary line (`patches/0143`, `0144`). `ArcProfileMigrator` imports Arc's Chromium data per profile, its Favorites and spaces as toolbar bookmarks, and, as the SESSION resource, each space as a container with its pinned tabs and its top-level folders as collapsed tab groups, then reports what opened on the wizard's progress page (`docs/research/arc-import.md` sections 6 and 7).

The planned rest (`docs/ARCHITECTURE.md`): built-in add-ons join the build. In the browser, pages run in Gecko's sandboxed content processes; the browser frame runs in the parent process; the
built-in Wasl add-on runs in the extension process and shows its panel in Firefox's sidebar. When the user attaches a
tab, the add-on reads it with `scripting.executeScript` and sends the text to the Wasl gateway's `POST /api/chat`
with Sadim's app tools; Wasl hands a proposed action back as a `client_tool` event, Sadim shows a card, and runs it
through WebExtension APIs only after the user presses Run. Add-ons come from addons.mozilla.org, signed by Mozilla.
Replace this paragraph with the real flow when code lands.

Features (`features/`, `patches/0090` to `0096`): at each window's delayed startup `SadimFeatures.init` links
`browser/sadim/features.ftl`, loads `features.css` and adds F2. When Firefox loads its address bar actions,
`QuickActionsLoaderDefault.load()` calls `SadimQuickActions.load`, which adds Sadim's actions and removes help and
Labs. F2 runs `gURLBar.search(">")`, Firefox's Actions mode, whose provider (`patches/0095`) lists only the actions
that can run now, ordered and headed by `SadimActionsList` (Tabs, Page, Sadim, Settings), each with the shortcut of
its Firefox `<key>`; `features.css` draws them as one row each, about eight visible, the rest scrolling. The split
view picker (`about:opentabs`, `patches/0096`) sits on the neutral surface in a flat panel. The Wasl and Tor actions show only when
`window.SadimWasl.run(action, window)` or `window.SadimTor.openWindow(window)` exists. Reader view links
`reader.css` and calls `SadimDates.showReaderDate` after the reading time. With `sadim.regional.hijri.enabled` on
(off by default), mozIntl's `DateTimeFormat` writes dates in the Umm al-Qura calendar and the reader adds the Hijri
date; the Settings, Languages, Regional group («إقليمي», `sadimRegional`) sets it.

## 5. Invariants

- English and Arabic are equal. Every user-facing string exists in both;
  Arabic is written natively, never machine-translated; layouts work
  right-to-left.
- Defaults are international; every regional feature is optional and off by default. The Hijri date, prayer times
  and qibla, Ramadan mode, Arabic-Indic digits, Franco-Arabic help, Arabic news and regional sponsored tiles live in
  Settings, Regional, and the new tab's customise panel; none turns on from the system region, IP or language. The
  interface language following the system is localisation, not a regional feature
  (`.agents/memory/international-defaults.md`, owner 2026-12-11).
- Every public claim points to something that exists (the proof rule).
- Every interface icon Sadim adds or replaces is a Saqr Icons outline icon (24 grid, 1.75 stroke, square caps),
  fetched by `scripts/sync-icons.mjs` at its pinned commit. No other icon set, no emoji as icons. Icons mirror right
  to left only when they point a direction (`.agents/memory/saqr-icons.md`).
- No animation by default: something moves only to show where it came from or went (opening and closing, 150 to
  250 ms); hover, focus and press change colour only; reduced motion makes every change instant (`docs/DESIGN.md`,
  Motion; owner rule, 2026-12-11).
- No hype words. See SAQR_AGENT_INSTRUCTIONS.md §1.5 and brand/SAQR_TECH.md.
- Every dependency gets a one-line reason in the dependency record,
  `docs/DEPENDENCIES.md`.
- Report results honestly. Never claim something works that was not run.
- Never commit secrets.
- The Tor window connects only through tor and fails closed: its proxy points at a closed port until tor answers,
  name lookups and UDP are off, and a load made before tor is ready waits on `about:sadim-tor`. Its preferences are
  rewritten before every launch (`docs/research/tor-window.md` sections 3 and 4).
- The code is MPL-2.0 (`LICENSE`). Wasl is proprietary (`UNLICENSED`): copying its code here needs the owner's
  release under MPL-2.0 first. twlm-playground is Apache-2.0: its code may be reused with its licence and notices
  kept.
- Ads are contextual only: one sponsored shortcut from one signed list for every reader, matched on the device by
  country and language; labelled «إعلان» / "Sponsored"; never on sensitive topics; no impression or click address, no
  identifier, no cookie; images inside the list (`.agents/memory/sponsored-content.md`). The label is plain muted text
  on its own line under the name, never a pill, a border or a background (owner, 2026-12-11).
- Defaults are international for everyone, everywhere, MENA included (owner, 2026-12-11). A campaign marked
  `"regional": true` shows only after the reader turns on `sadim.regional.sponsored.enabled` (false; its switch is in
  Settings, Regional, from `iiGreenFOXYT/international`) `[CONFIRM]`.
- Wasl panel chats are temporary by default (decided 2026-12-09); saving them to the account is an opt-in setting.
- The assistant never sees a page the user did not attach, and no app tool that changes anything runs without the
  user's click (`docs/ARCHITECTURE.md` sections 4 and 5).
- A web page can never call a Sadim feature: no privileged page loads web content, no window actor, message
  listener or Experiment API answers a page, and the Wasl add-on answers no message from a page
  (`docs/ARCHITECTURE.md` section 2).
- The Wasl session token stays in the Wasl add-on and goes only to the Wasl gateway.
- Sadim is never called Firefox and never uses Mozilla's logos (the user agent's `Firefox/` token is for sites, not people:
  `docs/SECURITY.md` M8); every `brand.ftl` value is Sadim's; the "not
- The new tab shows only one search box and the shortcuts on a plain page until the user turns more on; the
  picture of the day and the Sadim mark are opt-in too. One type scale, a 4 px grid, no shadows, boxes, pills or
  gradients (`homepage/lib/home.css`, checked by `homepage/tests/repo.test.mjs`). Regional
  features (Hijri date, prayer times, Ramadan times, Arabic-Indic digits) are off in every region, MENA included, and
  digits are Western by default (owner, 2026-12-11). No prompt, nag, upsell or assistant on the new tab.
- Sadim is never called Firefox and never uses Mozilla's logos; every `brand.ftl` value is Sadim's; the "not
  officially associated with Mozilla" statement stays (Mozilla's trademark policy).
- Add-on signing stays on: `xpinstall.signatures.required` is locked true and Sadim signs no add-on. Only built-in add-ons in
  the omni jar skip Mozilla's signature.
- Mozilla's security releases ship before feature work, within two days of Mozilla (`docs/RELEASING.md`). Keep the
  patch set small and give each patch a reason in
  `patches/README.md`.
- Sadim is measured against the Firefox ESR it is built from (`upstream.txt`), on the same machine: Speedometer 3,
  start time and memory with the same tabs open. Budgets against the ESR base are `[CONFIRM]`; no number is recorded
  yet. `docs/VISION.md` holds the other measures. Owner rule, 2026-12-10: `SAQR_AGENT_INSTRUCTIONS.md` §1.6.

## 6. Quick lookup

| I want to… | Go to |
| --- | --- |
| Check brand, voice or naming | `brand/SAQR_TECH.md`, `SAQR_AGENT_INSTRUCTIONS.md` §1 |
| Check UI rules (palette, contrast, RTL) | `SAQR_AGENT_INSTRUCTIONS.md` §2 |
| Report or handle a security issue | `.github/SECURITY.md` |
| See the threat model, security requirements and audit findings | `docs/SECURITY.md` |
| See the plan, engine choice and reuse list | `docs/ARCHITECTURE.md` |
| See why Gecko, and what must not regress | `.agents/memory/engine-gecko-fork.md` |
| See the add-ons store plan | `docs/ARCHITECTURE.md` section 10 |
| See build minutes and costs | `docs/ENGINEERING.md`, "Build minutes and sccache"; `docs/ARCHITECTURE.md` section 11 |
| Move to a new Firefox ESR, or release | `docs/RELEASING.md`, `scripts/rebase.sh` |
| Build, or add a preference, patch, string or icon | `docs/ENGINEERING.md` |
| See what other AI browsers do, with sources | `docs/RESEARCH.md` |
| See how the Private window with Tor works and what it does not do | `docs/research/tor-window.md` |
| See what ships next and what it costs | `docs/ROADMAP.md` |
| Check a screen | `docs/DESIGN.md`, then Wasl's `docs/UI_PRINCIPLES.md` and `docs/VOICE.md` |

## 7. Known drift, gotchas and open questions

- The first code is the M1 build (2026-12-10). Nothing has been released.
- `branding/sadim/` uses the owner's Sadim mark (row 1 of `docs/design/Branding.svg`, 2026-12-10). Open `[CONFIRM]`:
  square tiles as drawn or rounded corners; the private-window tile (gold mark on ink); a Sadim wordmark (none exists,
  so the About dialog sets "Sadim" in the system font). Below 32 px the tile drops the thin second underline and the
  shadow, which blur. Rows 2 and 3 of the board are the Zaki and Nour marks and stay out of Sadim's branding;
  `Elements.svg`'s third-party logos are not used, and its "Zaki Ai" panel label is superseded: the panel is Wasl,
  with the Wasl mark (`.agents/memory/assistant-is-wasl.md`). macOS-only `Assets.car` and `dsstore` are still Mozilla's (copied from `unofficial`); replace them in
  M5.
- The import wizard's loading icon is Saqr Icons' clock, held still (`patches/0145`). The frame's toolbar icons are Saqr Icons (`theme/`): back, forward, reload, stop, home, new tab, list all tabs,
  close tab, menu, downloads, extensions. Every other Firefox icon is still Mozilla's (`docs/ROADMAP.md` M2), and so
  is the short reload and stop animation. Firefox's CSS mirrors reload and menu right to left, which Saqr Icons' rule
  does not; fix it with the Arabic work in M2. The overlay replaces whole files, so a Firefox rename fails
  `scripts/apply.sh` on rebase; `scripts/rebase.sh` lists every such rename at once.
  `scripts/apply.sh` on rebase.
- Language packs from addons.mozilla.org have no Sadim strings. A Sadim `.ftl` loaded as a required resource puts the
  whole document in English for a pack user; load it as `{ path, optional: true }` (`international/`). #19's
  `features.ftl` is loaded with `insertFTLIfNeeded` and has this problem.
- The language pack offer on the first window is written in the interface's language (English or Arabic), with the
  offered language named in itself ("Use Français"); Sadim's strings have no other languages yet. Its list of
  languages with packs is `browser/locales/all-locales` at 153.9.0esr, copied into `LanguageOffer.sys.mjs`; refresh
  it on an ESR bump.
- Settings has one `sadimRegional` group, whichever of #19 and `international/` lands first. #19 registers it
  (`features/sadim-regional.mjs`, `patches/0093`) with the Hijri switch on `sadim.regional.hijri.enabled`;
  `international/`'s `regional.mjs` is imported at the end of `languages.mjs`, so it runs after #19's file, adds its
  switches to that group as `moz-toggle`s and registers the group only when it is absent. The group id in
  `preferences.js` comes from `patches/if-absent/0137`, which `scripts/apply.sh` applies only when no earlier patch
  listed it. Firefox refuses a group id twice, so never register `sadimRegional` anywhere else.
- From the second start, every Sadim profile shows the back, forward and sidebar buttons after the address bar, in
  reverse order (`browser.uiCustomization.state`), stock builds too. Cause not found.
- Settings, Languages, Browser language and About Sadim in the Settings list use Firefox's logo
  (`chrome://browser/skin/sidebar/firefox.svg`).
- Franco-Arabic help scores 6 of 30 held-out phrases (`tests/arabizi/`); the held-out set needs a native review.
- Arabic-Indic digits in dates and numbers (`patches/0132`) change at the next start; `bidi.numeral` changes at once.
- Arabic is built in. Mozilla's Arabic calls a tab «لسان»; `scripts/apply-l10n.py` turns every form into «تبويب»
  (about 750 words in 60 files at ESR 153.9.0). Both nouns are masculine and the plurals take feminine agreement, so
  the swap keeps the grammar, but a native review of the result is still `[CONFIRM]`. «السانغو» (Sango) is the one
  word that contains the letters and is left alone. `l10n/ar/` only names Mozilla where it acts and sets Sadim's names.
- The theme overrides Firefox's tokens, not its layout. Firefox pages that set their own colours (for example the
  settings page's selected row) may keep a Firefox detail; fix them in `content.css` when found. The new tab page
  sets tokens on `:root.nova-tokens` after the theme loads, which `tokens.css` matches with one more class.
- Wasl's sidebar panel stayed on Wasl's loading mark in four of five tries on 2026-12-10 between 04:46 and 04:51 UTC,
  in Sadim and in the stock-ESR prototype alike, and one of those shots also shows a blank new tab. Re-tested the same
  day on the same build: it loaded in 18 of 18 tries (light and dark, a new-tab or web-page start, under CPU load,
  three browsers at once, under WebDriver), with no console error. The panel is a top-level content browser
  (`webIsolated=https://sqr.workers.dev`, partition key `(https,sqr.workers.dev)`, the default cookie behaviour 5), so
  Wasl's `frame-ancestors 'none'`, `X-Frame-Options: DENY` and third-party storage partitioning do not apply to it.
  Wasl had no deploy then. Cause unknown; watch for it on a real machine before M1 is called done.
- Wasl's inspector guard (Wasl `apps/web/src/features/guard/detect.ts`) treats outer minus inner window size over
  160 px as a sign of open developer tools. In Sadim that is always true: 250 px with the tab sidebar, 966 px in the
  400 px Wasl panel. The guard then covers Wasl with its warning after a single main-thread stall over 150 ms instead
  of two in a row, which a slow machine can hit. The fix belongs in Wasl (`docs/SECURITY.md` finding L13): measure the
  gap against the window's own sidebar width, or require two stalls in a row as on a plain browser.
  of two in a row, which a slow machine can hit. The fix belongs in Wasl.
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
- Sadim's own Fluent files live beside their component (`components/<name>/locales/`) and `scripts/apply.sh` copies
  them; `scripts/apply-l10n.py` on main only replaces messages in Mozilla's files.
- `theme/browser/themes/shared/sadim/wasl.svg` does not parse: its comment holds `--mark-line, --gold`, and `--` is
  not allowed inside an XML comment (line 5, column 29), so the sidebar's Wasl icon fails to load (found 2026-12-10
  in the browser console of the maintenance build). Fix the comment, not the mark.
- The new tab's content security policy (`default-src 'none'`) blocks IBM Plex Sans Arabic from
  `chrome://global/skin/sadim/fonts/`, so the Arabic new tab falls back to the system font (browser console,
  2026-12-10).
- The new tab's wordmark is the Latin "Sadim" image in Arabic too; an Arabic wordmark «سديم» `[CONFIRM]`.
  of two in a row, which a slow machine can hit. The fix belongs in Wasl.
- The new tab's Sadim mark (`brand/sadim/`), off by default since 2026-12-11, shows with the Latin wordmark beside it in English on a wide page and
  the mark alone in Arabic: there is no Arabic wordmark «سديم» yet `[CONFIRM]`.
- A window narrower than about 650 px cuts off the new tab's content with tabs in the sidebar; Firefox will not size a
  window below that. Phones are the Android milestone.
- Home page: a module script from `resource://` is refused ("Module source URI is not allowed"), so the page loads
  from `chrome://newtab/content/sadim/`, which maps to the new tab's `data/sadim/`; the parent imports the feed from
  `resource://newtab/data/sadim/`. The built-in new tab is packaged from `addon-jar.mn`, the train-hop XPI from
  `webext-glue/moz.build`; `patches/0120` changes both.
- The new tab's feeds start with the first new tab, so the page asks again when it sees Firefox's
  `NEW_TAB_INITIAL_STATE`. Under Marionette, activity stream never starts unless `remote.prefs.recommended` is false.
- CSS for Firefox's new tab elements needs `#root` (`body.sadim-image #root ...`) to beat Nova's `.nova-enabled`
  selectors without `!important`; the cards need `grid-column: 1 / -1` because `main.content` is a grid.
- The home page's news address (`sadim.home.news.endpoint`, Nour's search API) and the contact address in the
  request header Wikimedia and MET Norway ask for (`sadim.home.contact`, the repository for now) are `[CONFIRM]`.
- Round shortcuts (`homepage/lib/home.css`) override the theme's 8 px squares in `content.css`; the theme still owns
  the tile's size, colours and hover (owner decision, 2026-12-11).
- Wasl's address in the sidebar is `https://wasl.sqr.workers.dev/` `[CONFIRM]`; it changes in `settings/prefs.js`,
  `patches/0003-wasl-provider.patch` and the default shortcuts together.
- Translation works on the device, but its language models download from Mozilla's Remote Settings `[CONFIRM]`.
- Chrome on Linux has no Arabic spell check (Arabic is not in Chromium's dictionary list). Shipping an Arabic
  dictionary in Sadim is `[CONFIRM]`, its licence UNVERIFIED (`docs/RESEARCH.md` section 10). Every capture in `docs/design/compare/chrome-i18n/` and `google-search-i18n/` came from a US IP, so
  what Google decides from the IP is the US answer.
- Sync is the one row of the major browsers' shared minimum Sadim lacks (`docs/RESEARCH.md` section 9); plan after
  the first stable release in `docs/ROADMAP.md`.
- Linux is built with PGO and LTO like Mozilla's; the Windows cross-build has neither (the training run needs
  Windows), so Windows may trail stock Firefox on speed until it does. Only Linux is benchmarked (`tests/bench/`).
- Builds are delivered on draft releases, not as Actions artifacts: the org's 500 MB artifact storage is full
  (twlm-playground holds 11.3 GB until 2027-01-01). A branch's draft is deleted when its pull request closes
  (`delete-draft.yml`, owner's decision, 2026-12-10); it runs once it is on `main`, and drafts from before it, or from
  a hand-run build with no pull request, are deleted by hand. Pull requests from forks build but never publish.
- Each build cache is scoped to its own branch (owner's decision, 2026-12-10): Blacksmith's branch scoping stays on, and
  the keys carry the branch's hash (`CACHE_SCOPE`), so a new branch's first build compiles cold even when `main` has a
  warm cache.
- `MOZ_APP_VENDOR` is `SaqrTech` (`patches/0001-app-vendor.patch`), so profiles live in `%APPDATA%\SaqrTech\Sadim`.
  The spelling without a space `[CONFIRM]`.
- `-vendor-short-name` is Saqr Tech, so Firefox strings that mean Mozilla would say Saqr Tech. `l10n/en-US/` fixes
  the quarantined-sites, abuse-report and Mozilla-sites strings. Still wrong, for M2's privacy page: the data
  collection section of Settings ("Send technical and interaction data to Saqr Tech"; nothing is sent, telemetry is
  compiled out), `about:glean` and `about:third-party`.
- The About dialog's bottom links still go to Mozilla's terms of use and privacy notice (`aboutDialog.xhtml`);
  changing them needs a patch (M2).
- Preferences in `settings/prefs.js` are defaults; the ones that protect the user are locked in
  `settings/locked-prefs.js` (2026-12-10), not with `policies.json`, because any active policy makes Settings say the
  browser is managed by an organisation. Enterprise policies still apply from `distribution/policies.json`,
  `/etc/sadim/policies/` and `Software\Policies\Mozilla\Sadim` (Firefox's registry key is `Mozilla\<app name>`).
- The build and security workflows run on every pull request path except documentation (`docs/**` but
  `docs/design/Branding.svg`, `**/*.md`, `brand/**` but `brand/sadim/**`, `.agents/**`, `LICENSE`), not on a list of
  build inputs (2026-12-10), so a new top-level code folder such as `vpn/` or `privacy/` builds without editing the
  workflows. A documentation-only pull request still starts no build.
- `updates/certs/` holds placeholder certificates whose keys were destroyed: no build can be updated until the owner
  makes Sadim's keys offline and commits the certificates (`docs/RELEASING-UPDATES.md` section 3), and `release.yml`
  refuses to sign until then. The `release` environment and its `SADIM_MAR_KEY_PRIMARY` secret do not exist yet.
- The update host `sadim-updates.sqr.workers.dev` `[CONFIRM]` is inferred from Wasl's `wasl.sqr.workers.dev`; the
  Worker is written but not deployed, so dev builds' update checks fail quietly today.
- MARs are served from GitHub Releases, which a private repository serves only to signed-in members: the repository
  goes public before the first release, or the MARs move to Cloudflare R2 `[CONFIRM]`.
- A `dev` build's internal name is `sadim-dev` (Firefox's `MOZ_APP_REMOTINGNAME` adds non-release channels), so the
  Linux window class and the remote name differ from a release build's `sadim`, and both can run at once.
- The update tests in `release.yml` have not run: they need a tag and the key. The N to N+1 harness ran only in a
  sandbox on a pull request build with a throwaway key; the Windows update test has never run.
- The running build ID is compiled into libxul and the launcher; `application.ini` and `platform.ini` only copy it.
  Packaging used to regenerate them with a later ID (the 2026-12-10 Linux build: 20261210205152 compiled,
  20261210211809 in the files), so a client would be offered its own build again. Both build workflows now set
  `MOZ_BUILD_DATE` once per job, and the "Update file" step fails if the MAR's ID is not the one in libxul or xul.dll.
- `rollout` 0 in `updates/channels.json` stops a release even for "Check for updates", unlike Mozilla's Balrog.
- A release with only Mozilla's fixes (an ESR bump, no Sadim change) goes to 100 at once once its dev build passes;
  any Sadim change keeps 25 then 100 after 48 hours (owner's decision, 2026-12-10; `docs/RELEASING-UPDATES.md`
  section 7). `make-update-xml.py` never changes `rollout`; the `channels.json` pull request sets it.
  the quarantined-sites, abuse-report and Mozilla-sites strings; the product UI branch also fixes Settings' data
  collection section (`patches/0042`: it says Sadim sends nothing and drops the reporting switches), `about:glean`
  and `about:third-party`, which trusts modules signed by "Mozilla Corporation" (`ModuleEvaluator.cpp`). The
  English and Arabic overlays for those pages must be checked again on each rebase.
- The About dialog has no terms link (Sadim has no terms yet `[CONFIRM]`), and its privacy link opens Sadim's privacy
  settings (`patches/0040`). A privacy notice of Sadim's own replaces it when one exists.
- Preferences in `settings/prefs.js` are defaults, not locks; locking (autoconfig or policies) is M2.
- With `browser.startup.page` 3 the session comes back after every crash and Firefox's restore page never appears
  (`SessionStartup.sys.mjs` reports a resumed session before it counts crashes; checklist row 54) `[CONFIRM]`.
- Remote Settings still syncs `nimbus-desktop-experiments`, `newtab-frecency-boosted-sponsors`, `ai-window-prompts`
  and the unused `search-config-*` collections, because Firefox ships local copies of them; the requests fetch public
  records and enrol nothing (checklist row 60). The sponsored shortcuts work (PR #24) owns the frecency collection.
- "Report Broken Site" sends the report to Mozilla's webcompat service when the user clicks it `[CONFIRM]`.
- Nour's suggestions are dropped when Nour answers after 500 ms (`browser.search.suggest.timeout`); one query took
  527 ms on 2026-12-11.
- Settings' privacy section warns "Sadim recommends some security improvements" on a fresh profile, because Safe
  Browsing is off until the owner decides.
- Preferences in `settings/prefs.js` are defaults, not locks, except the VPN's three proxy prefs
  (`retry_failed_proxies`, `failover_direct`, `allow_bypass`), locked with the default-prefs `locked` attribute.
  Locking the rest (autoconfig or policies) is M2.
- VPN gaps: under window or container rules, requests with no window or container (service workers in a window
  scope, favicons fetched by the parent process, OCSP) follow the next rule down, often direct. DNS over HTTPS skips
  the VPN, as in IP Protection; the captive portal check does not, unlike IP Protection, so a portal login needs the
  rule set to Off (`docs/research/vpn-handler.md` section 9). Bridges outlive a crash of Sadim; the next start deletes any bridge config left behind, and no bridge starts after `SadimVPN.uninit`. HTTP proxies take no user name and password (Firefox sends
  `Proxy-Authorization` only to HTTPS proxies).
- VPN `[CONFIRM]`: the exit check endpoint (Cloudflare's trace page, named in Settings), the button placing itself on
  the toolbar when the first connection is added, and window rules lasting only for the session.
- `vpn/icons/` is not checked in CI the way `theme/` is; rerun `scripts/sync-vpn-icons.mjs` by hand. wireproxy's
  compiled-in Go modules have no notices file in the package yet `[CONFIRM]`.
- Firefox traps the VPN code hit (2026-12-11): `registerChannelFilter` rejects an object that extends `EventTarget`,
  so `SadimVPN` registers a plain filter object; a setting class counts as async only when it extends
  `Preferences.AsyncSetting` directly; `moz-select` keeps its old choice when its value and options change in one
  update, so the rule settings give both on the first render; a module script inside `<dialog>` does not run, so the
  connection dialog loads a classic script; `ownerGlobal` is gone, use `ownerDocument.defaultView`. A blocked
  request needs `TRANSPARENT_PROXY_RESOLVES_HOST`, or Firefox resolves its name locally (a DNS leak).
- The VPN error page reuses Firefox's IP Protection page and ids; when a manual system proxy fails while a Sadim VPN
  is on elsewhere, that page shows the VPN wording too.
- The site panel's script switch uses the script security manager's domain policy, which has no window scope: a rule
  set in a private window applies to that origin in every window until the private session ends, and container tabs
  share one rule per origin. Only one consumer may hold the domain policy; nothing else in Firefox 153 uses it.
- uBlock Origin is not bundled: on the ten-site measurement it saved 6% of bytes over Strict, none on the Arabic news
  sites, for 6% more memory and about two seconds on the first page after each start. The site panel links to it on
  addons.mozilla.org; naming it `[CONFIRM]`.
- Mozilla says its cookie banner blocker is no longer offered; ESR 153 still ships it with 558 rules. If the rules
  stop updating, the rejection fades out.
- Quad9, the default DNS over HTTPS resolver `[CONFIRM]`, is not in Mozilla's trusted resolver program; Cloudflare
  and NextDNS, the other two in Settings, are. Mullvad's public resolver closed on 2026-11-02.
- `docs/research/README.md` (from #13) needs a row for `privacy-security.md` once both are merged.
- Arc's spaces use the wizard's SESSION resource type, which Firefox otherwise keeps for a profile reset
  (`content/migration-wizard-constants.mjs` `PROFILE_RESET_ONLY_RESOURCE_TYPES`); the checkbox shows only for Arc.
  The first run (#18) has no import step, so Arc is not offered there yet; add it when the first run gets one. The
  wizard uses Firefox's own look until `docs/design/SYSTEM.md` exists.
- Firefox's build merges each translation's Fluent selectors into one tree (`moz.l10n.bin.build`,
  `toolkit/locales/l10n.mk`), so a message that selects on one variable twice loses text in Arabic. One selector per
  variable per message; `arcimport/tests` checks Sadim's Arc strings.
- Mozilla's Arabic at ESR 153.9.0 lacks the import wizard's result lines (`migration-wizard-progress-success-*`),
  which showed in English; `l10n/ar/browser/browser/migrationWizard.ftl` adds them. When Mozilla adds its own, drop
  Sadim's.
- `arcimport/ArcMigrationUtils.sys.mjs` is Mozilla's file from Firefox 162; at the ESR 175 rebase delete it and
  patches `0140` and `0141`, and keep only Sadim's subclass, mapping and workspace resource on top of Mozilla's.
- The Arc importer has run in Node against fixtures and in stock Firefox ESR 153.9.0 with the same fixture, never
  against a real Arc install or in a Sadim build. Arc for Windows may encrypt passwords and cookies with app-bound
  `v20`, which ESR 153 cannot read (UNVERIFIED). Arc stops working on 2026-12-22.
- Sadim has no workspace object (PR #19 deferred it), so an Arc space becomes a container plus tab groups; space
  colours land on the nine colours containers and tab groups share.
- No sccache yet: every build compiles from scratch. Measure a cold build first, then add it.
- Both builds compile through sccache, its directory kept in Blacksmith's Actions cache, not sccache's Actions
  backend, so Mozilla's build code never holds the Actions runtime token (owner's decision, 2026-12-10;
  `docs/ENGINEERING.md`, "Build minutes and sccache"). Measured on Linux: an empty cache took 49 to 65 minutes for the
  build step, a warm one 28. On Windows an empty cache made the build step slower, 29.3 minutes against 18.0 to 23.6 without it;
  the warm gain is measured on pull request #14's second build. Caches follow GitHub's branch scope and `main` never
  builds, so each pull request's first build is cold. `main` is not built after each merge (about 75 runner minutes
  a merge) until the Windows gain is known (owner's decision, 2026-12-10).
- `brand/SAQR_TECH.md` section 4 lists "Sadim (browser)" and "Nour (search)" as parked. Both stay off the public
  website until a demo exists (decided 2026-12-09 for "a browser that opens pages"; mapped to M2 `[CONFIRM]`).
- The spelling is Sadim (decided 2026-12-09). This repository's copy of `brand/SAQR_TECH.md` is corrected; the
  original in SaqrCorp/saqrcorp.github.io still says "Sadeem" until it gets the same change.
- The engine changed on 2026-12-10 from Tauri on the system WebView to a Firefox fork. Anything still mentioning
  Tauri, webviews or a Rust host as Sadim's stack is stale, except the dated notes in `docs/ARCHITECTURE.md` section 1
  and `docs/RESEARCH.md` section 3.6. twlm-playground's `src-tauri/src/wasl/` is still the source of the Wasl client
  port.
- Firefox moved to two-week releases from Firefox 155 (2026-09-01), and ESR gets a point release every two weeks.
  The first ESR rebase window is ESR 175.0 (2027-06-29) to the end of ESR 153 (2027-09-21).
- The Upstream check opens its pull request with the workflow's token, and GitHub starts no workflow for that: run
  Build Linux and Build Windows on `upstream/<version>` by hand. It needs "Allow GitHub Actions to create and approve
  pull requests" on, an owner step (`docs/RELEASING.md`, "Owner steps"; owner's decision, 2026-12-10) that the
  workflow token cannot set (403). Until then the issue links the branch and the run passes. It runs daily, so an
  unscheduled Mozilla security release is seen within a day (owner's decision, 2026-12-10).
- The actions list is Firefox's address bar list in Actions mode: arrows, Enter and Escape work as for any result,
  but nothing is selected until an arrow key is pressed, so Enter right after typing does nothing (Firefox's
  behaviour). Firefox's split view keys (`key_addTabSplitView`, `key_separateTabSplitView`) have no key yet, so those
  rows show no shortcut. The reading time's range ("10 to 13 minutes" with an en dash) is Firefox's string and stays as Firefox writes it.
- Sadim changes colours only; buttons, toggles, cards, menus and panels keep Firefox's shapes (no pills, no Sadim
  shadows; `docs/DESIGN.md`, Frame). The address bar and the new tab keep the concept's radii. Firefox's own focus
  border in the accent marks the focused address bar; the halo is gone.
- F2 opens the address bar actions `[CONFIRM]`. about:keyboard lists only keys hardcoded in `CustomKeysParent.sys.mjs`,
  so F2 is not listed or changeable there.
- Hijri dates are a regional feature, off by default for everyone, Arabic interface included (owner, 2026-12-11,
  `.agents/memory/international-defaults.md` on #13): `sadim.regional.hijri.enabled` is false and the reader adds the
  Hijri date only when it is on. The Regional group (`sadimRegional`, heading `sadim-regional-header`) is in Settings,
  Languages; the international PR builds the full Regional section, and whichever merges second joins the two.
  Sidebar history and Firefox View headings use Fluent `DATETIME()`, and the Library's month
  folders `nsNavHistory::GetMonthName`, both C++; they stay Gregorian.
- Firefox 153's reader view sets the font type as `--font-family` in the root's style attribute, not as a body class,
  so `reader.css` matches `:root[style*="--font-family: sans-serif;"]`; a change there in Firefox drops the Arabic
  font silently.
- `features.ftl` loads as an optional Fluent resource (`FEATURES_FTL` in `features/SadimDates.sys.mjs`,
  `{ path, optional: true }`) in the browser window, Settings, the reader and the actions' word lists. A language pack
  from addons.mozilla.org has no Sadim file, and a required one would put the whole document in English; optional,
  only Sadim's messages fall back to English. Never load it with `insertFTLIfNeeded` or `<link rel="localization">`.
- The Settings group id `sadimRegional` is shared with the international work (#25), which adds its switches there;
  keep the id and the pref names (`sadim.regional.*`).
- The features' Node tests (`features/tests/`) are not run in CI. The Settings group, the reader date line and the
  feature styles can be checked only in a built browser, by hand.
- `sadim.regional.hijri.enabled` appears quoted in the patched `mozIntl.sys.mjs` and in `SadimDates.sys.mjs`, so a check that
  every pref in `settings/prefs.js` exists in the patched tree finds it.
- The Wasl and Tor actions wait on hooks those features put on the window: `SadimWasl.run(action, window)` with
  "summarise", "translate", "explain-selection" or "ask-page", and `SadimTor.openWindow(window)`. A hook set after the
  window opens calls `SadimQuickActions.refresh()`. Wasl translates and explains only a selection, and those two
  actions show only when the page has one; a whole page is translated by Firefox Translations (`cmd_translate`).
- Arabic spell check is not bundled: the addons.mozilla.org dictionary is GPL-2.0-or-later with a 2012 word list
  `[CONFIRM]` (`docs/research/unique-features.md` section 6). Workspaces are not built (section 7).
- ESR builds do not compile in `MOZ_REQUIRE_SIGNING` (release and beta only); the pref decides, so Sadim must keep
  `xpinstall.signatures.required` true.
- Even Mozilla's `unofficial` branding says Firefox and Mozilla in `brand.ftl`; replace every value.
- A click inside a sidebar does not grant `activeTab`, so the Wasl add-on holds host permissions for all sites. The
  attach-only rule is enforced in Sadim's code and tests, not by Firefox.
- Ctrl/Cmd+Shift+J, the old plan's attach shortcut, opens Firefox's Browser Console. Pick another `[CONFIRM]`.
- Tab layouts (`tabs/`): horizontal by default `[CONFIRM]`. Spaces and the Settings items for the sidebar layout apply
  only with vertical tabs; with horizontal tabs every tab shows. Ctrl+Alt+C (compact) and Ctrl+Alt+PageDown/PageUp
  (spaces) may clash with AltGr letters on Windows layouts `[CONFIRM]`. The toolbar over the sidebar relies on
  Firefox's element ids (`#navigator-toolbox`, `#nav-bar-customization-target`, `#urlbar-container`) and on the open
  address bar being a top-layer popover that `tabs/tabs.css` places over the page; recheck both
  layouts on every rebase. `sidebar.animation.expand-on-hover.duration-ms` is 200 (Firefox: 400, over
  `docs/design/SYSTEM.md`'s 250 ms cap); recheck the pref name on a rebase.
- Not verified: AMO terms for forks and for API use, AMO API rate limits, Mozilla's position on forks using Remote
  Settings and push, Turnstile inside an extension page, Blacksmith's job time limit. Each is marked UNVERIFIED where it is used.
- Visual Studio files in CI: Microsoft's licensing guide says a user without a Visual Studio licence may use the Build
  Tools to build open-source C++ components their software depends on, and Visual Studio Community is free for
  individuals and open-source projects
  (https://visualstudio.microsoft.com/wp-content/uploads/2025/04/Visual-Studio-Licensing-Whitepaper-April2025.pdf).
  Whether that covers building Sadim itself `[CONFIRM]` with the owner.
- Safe Browsing is off in test builds: it needs Sadim's own Google key, and Google's terms bar commercial use without
  a separate agreement. Owner's decision, 2026-12-10: no public release until Sadim has its own key and that
  agreement; `release.yml` (#16) fails without the `SADIM_SAFEBROWSING_KEY` secret. The owner's steps are in
  `docs/SECURITY.md` section 6 (finding H1). Mozilla's blocked-URI list is locked on.
  a separate agreement. Owner's decision, 2026-12-10: no release ships without it; `release.yml` fails before building
  when the `SADIM_SAFEBROWSING_KEY` repository secret is missing. Getting the key and compiling it in is
  `docs/SECURITY.md` H1 (pull request #15); until that lands, the check only proves the secret exists.
- Safe Browsing is off until the owner decides: it needs Sadim's own Google key, and Google's terms bar commercial use
  without a separate agreement.
- Wasl requires a Cloudflare Turnstile token for every sign-in and guest session (`turnstile_required` on
  `/api/auth/login`, `/api/auth/firebase` and `/api/guest/session`, checked 2026-12-10). An add-on page cannot run
  Turnstile, so the Wasl panel cannot sign in to Wasl yet; it shows a notice that opens Wasl's website. The fix belongs
  in Wasl (a session handed over from its website, or a desktop allowance).
- There are two Wasl entries in the sidebar launcher: the chatbot sidebar's (`patches/0003`) and the built-in add-on's.
  Firefox does not filter hidden add-ons out of the sidebar. Remove the chatbot entry once the panel can sign in.
- The panel carries its own copy of IBM Plex Sans Arabic (about 480 KB), because an add-on page cannot load the
  theme's `chrome://` fonts. Firefox's duplicate-file check runs only under `MOZ_AUTOMATION`, which CI does not set.
- Nour cannot be a built-in add-on: Firefox refuses search engines from built-in and system add-ons
  (`SearchService.addEngineFromExtension`), and a policy makes Settings say "managed by your organisation". Sadim's
  search collections (`patches/0043`) never sync, so Mozilla's engine changes arrive only with a rebase. Nour's
  health address says `degraded` (no news feeds); search and suggestions answer. The build machine's DNS could not
  resolve `search.nourengine.workers.dev` on 2026-12-10 while public DNS could; checks there use `--resolve`.
  Nour's suggestion time from the region Sadim's users are in is not measured yet.
- Firefox ESR 153 with vertical tabs on from the first start drops reload, the sidebar button and downloads from the
  toolbar (seen on stock ESR 153.9.0). `settings/prefs.js` gives the layout as a default `browser.uiCustomization.state`
  with `browser.proton.toolbar.version` 3, without which an old migration moves the sidebar button to the end.
- The toolbar layout in `settings/prefs.js` keeps Firefox's two springs around the address bar. Without them the bar
  fills the toolbar, which runs over the tab column, and its list covered the column by 107 px at 1440 px
  (checklist row 70). With them the list stays in the content area while the tab column is at its 250 px default; a
  tab column dragged wider than about 265 px brings the overlap back, as in Firefox, because no CSS value tracks the
  column's width. A layout override (the horizontal tabs pull request) must keep both springs.
- The sidebar's two Wasl entries (the chatbot provider and the Wasl add-on) draw the 16 px mark in one colour
  through `context-fill`; the gold mark showed as two gold squares at that size. Built-in add-ons get context paint
  because Firefox treats them as privileged. The owner keeps both entries.
- Firefox builds the "Ask Wasl" items in the page, selection and tab context menus without reading
  `browser.ml.chat.menu`; `browser.css` hides them, so the Wasl page actions are the only Wasl items there.
- The Wasl page actions hook (`window.SadimWasl`) is what pull request 19's address bar actions call. That pull
  request labels its Arabic translate action «ترجم هذه الصفحة مع وصل» (the whole page), while the add-on translates
  only a selection and leaves whole pages to Firefox Translations `[CONFIRM]`; the two must agree before both merge.
- `l10n/ar/browser/browser/aboutSessionRestore.ftl` uses «الإنعاش» for a refresh, following Mozilla's «أنعش»
  `[CONFIRM]` native review.
- The Wasl mark in `theme/browser/themes/shared/sadim/wasl.svg` had `--` inside an XML comment, which made the file
  invalid, so the chatbot sidebar's Wasl icon was broken from M1 until the product UI branch fixed it.
- The panel attaches only `http` and `https` pages; Firefox's own pages, files and PDFs in the viewer are refused.
- The narrow layout is a 390 px panel in a 640 px window, the narrowest Firefox allows.
- The sponsored shortcut is built and off: `browser.sadim.sponsored.listURL` is empty, `PINNED_KEYS` is empty and
  Settings hides its switch. `showSponsoredTopSites` is true by default `[CONFIRM]`, so ads show once a list exists.
  Counting is off; a design waits in `docs/MONETIZATION.md`. `sponsored/test/campaigns.json` expires on 2027-12-31:
  re-sign it before then.
- Firefox still records a shown or clicked sponsored shortcut in its local Glean metrics, as for any shortcut; nothing
  uploads (telemetry is off and compiled out).
- A Nimbus "train-hop" of the new tab would replace the patched bundle with Mozilla's. Studies and rollouts are off
  (`settings/prefs.js`), so it does not happen today; `browser.newtabpage.trainhopAddon.*` is not locked.
- `patches/0111` edits Mozilla's built bundle, not `content-src/`; a rebase must redo it by hand. The menu items have
  no icons because the new tab draws none.
- Firefox's AI chatbot sidebar (`browser.ml.chat.*`) shows Wasl's web app only, until the built-in Wasl add-on (M4)
  replaces it; its selection and page shortcuts are locked off. The context menu's "Ask Wasl" on a selection still
  sends the selected text in the address (`?q=`) when the user picks it (`docs/SECURITY.md` L6); no pref hides it. Mozilla's other AI features are blocked
  (`browser.ai.control.*`).
- `main`'s builds are stock Firefox for privacy: PrivacyTests.org fails them on 95 of 152 tests, stock ESR on 96. The
  #21 defaults bring it to 46; the strip list and uBlock Origin to 40, the same as Brave on those rows; the other 32
  are data kept across restarts (`docs/RESEARCH.md` section 15.7). Internal numbers: the runner was adapted to Linux,
  and its author asks to be contacted before results are published.
- `docs/design/protection.md` proposes shipping uBlock Origin (the AMO file in `distribution/extensions/`), which
  reverses #21's "do not bundle" `[CONFIRM]`. uBO's start-up wait comes from its saved engine, written 53 s after a
  list change; a 5 s delay through its managed `advancedSettings` cut the first page's wait from 1.2 s to 0.4 s after a
  45 s first session (`docs/research/protection-benchmark.md` section 3). Peter Lowe's list, on in uBO by default, says
  "noncommercial uses only": turn it off or ask.
- `main`'s builds download Mozilla's system add-on updates at start, including `ipp-activator.xpi` (Mozilla's VPN
  activator); #15's locked prefs stop it. `docs/NETWORK.md` lists the other connections still on.
- The home-page branch's privacy card estimates time saved at 50 ms per tracker, Brave's method; Protection replaces it
  with a lab figure (`docs/design/protection.md` section 5).
- `docs/RESEARCH.md` section 14.4 item 3 offers uBlock Origin unticked at first run; `docs/design/protection.md`
  installs Mozilla's signed file and turns it on. The owner picks one `[CONFIRM]`.
- In the 50-site benchmark, the two setups that use DNS over HTTPS (Quad9) had windows of 3 to 8 s page loads, one
  browser at a time; the others did not. Cause UNVERIFIED. Load time per blocked request did not pass the round rule,
  so Sadim shows no time-saved figure (`docs/research/protection-benchmark.md` section 4).
- In this sandbox, after about five minutes of back-to-back browser launches, every start took 5 s longer and uBO
  launches timed out; it cleared later. Cause unknown; benchmarks record and exclude those rounds.
- reddit.com answers the sandbox with 403. Research reads Reddit through the Arctic Shift archive, and its keyword
  search times out, so threads are found by web search first (`docs/RESEARCH.md` section 11).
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
- Motion (owner rule, 2026-12-11): nothing moves unless it shows where something came from or went. This branch
  adds no animation. It turns off about:welcome's staggered screen transitions (`browser.aboutwelcome.transitions`);
  the NSIS progress bar is determinate and stays. A rebase that brings motion back into the first run must turn it off
  again.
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
- `arabic_tabs` in `scripts/apply-l10n.py` rewrites `.ftl` files only. «لسان» is still in Arabic `.properties` files:
  `browser/chrome/browser/browser.properties`, `sitePermissions.properties`, `taskbar.properties` and devtools.
- `un.SendUninstallPing` and `PrepareTelemetryPing` stay in the NSIS source, unreferenced; makensis warns (6010,
  6001) and the build continues, as `MAKENSISU_FLAGS` has no `-WX`.
- A Sadim Windows package ships Mozilla's `firefox.VisualElementsManifest.xml` beside `sadim.exe` (seen in the CI
  installer's install under Wine, with `private_browsing.VisualElementsManifest.xml`). Windows looks for
  `sadim.VisualElementsManifest.xml`, so the Start menu tile falls back to the default look until it is renamed.
- Choosing a language on the first-run screen sets `intl.locale.requested`, so Sadim no longer follows the system
  language after that. Strings from Firefox's older `.properties` files switch after a restart. The first-run
  layout pictures are Firefox's and stay white in dark mode.
- `docs/research/apple-and-sidebar-browsers.md` 7.5 says not to ask about the default browser before the user has used
  Sadim; `docs/research/README.md`, Installation, lists a default-browser screen. First run follows the README and
  skips the screen when Sadim already is the default `[CONFIRM]`.
- The installers are named like Mozilla's (`sadim-<version>.<locale>.win64.installer.exe`), not
  `sadim-<version>-ar.exe` as the research proposed. Their size is checked on every Windows build; the cross-build
  has no PGO or LTO, so it is not yet comparable with Mozilla's.
- The Private window with Tor (`components/tor/`): 0 packets outside loopback in seven runs on stock ESR 153.9.0 with
  its files added and one run on the CI build (2026-12-11, `docs/research/tor-window.md` section 7). Windows is
  untested.
- In an Arabic Tor window, Firefox's fingerprinting protection asks once whether to request English pages
  (`privacy.spoof_english`). Sadim keeps Firefox's question; a fixed answer is `[CONFIRM]`.
- The Tor window has its own profile, so it cannot see the main window's theme. At launch `TorWindow._userJS()` copies
  the main window's resolved light or dark look as `ui.systemUsesDarkTheme`, so its frame and `about:sadim-tor` match.
  A theme change while a Tor window is open reaches it at the next launch. Web pages in it stay light
  (resistFingerprinting).
- Opening a second Tor window reaches the running one through Firefox's remote service, which on Linux needs a D-Bus
  session bus (without one the second launch hangs). Windows remoting is untested.
- The Tor window reads Onion-Location from the response header only; the `<meta http-equiv>` form would need
  content-process code, which R2.1 rules out `[CONFIRM]`.
- The bundled tor is built with `--enable-gpl` and says it is GPL-3.0: each release must offer tor's source
  `[CONFIRM]`. tor adds 29 MB unpacked on Linux and Windows `[CONFIRM]` the size budget. No macOS bundle yet, so the
  Tor window items are hidden there.
- Alt+Shift+N may be taken by the Windows keyboard-layout switch (Alt+Shift) `[CONFIRM]`.
- The build workflows' `paths:` filters do not include `components/**`, so a change only there does not start a
  build `[CONFIRM]` with the workflow owners.
- The Tor window has no "New identity" yet, and an `http://` onion site shows as not secure in the identity block
  `[CONFIRM]`.
- `SAQR_AGENT_INSTRUCTIONS.md` and `brand/SAQR_TECH.md` are copies. When the
  originals change in SaqrCorp/Wasl or SaqrCorp/saqrcorp.github.io, copy them
  again.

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
