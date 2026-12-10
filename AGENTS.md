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

Status: **Planning.** Nothing is built; the repository holds the plan only. Sadim is a Firefox fork on Mozilla's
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
| Dev / build / lint / test | `[CONFIRM]` None yet (no code). Nothing builds on the owner's computer (8 GB RAM, no GPU); builds run in CI. The Wasl add-on can be tried as a temporary add-on in Firefox ESR |
| Deploy | `[CONFIRM]` Proposed: installers on dev, alpha, beta and release channels through Firefox's updater with Sadim's own signing key and update file (`docs/ARCHITECTURE.md` section 12) |
| CI | None yet. New workflows run on Blacksmith runners (`blacksmith-4vcpu-ubuntu-2604` unless a job needs more), with actions pinned by commit. Browser builds need `blacksmith-8vcpu-ubuntu-2404` (Mozilla's toolchains on 26.04 are untested; `docs/ARCHITECTURE.md` section 11). |
| Licence | Mozilla Public License 2.0 (`LICENSE`, decided 2026-12-09). The repository is still private. An OSI licence makes free Windows signing through SignPath possible once there is a release (`docs/RESEARCH.md` section 4). |
| Branches | `main`; feature branches `<github-login>/<slug>` |

## 3. Repository map

| Path | Purpose | Contract |
| --- | --- | --- |
| `AGENTS.md` | This map | Update with every change |
| `CLAUDE.md` | Points agents that read `CLAUDE.md` here | Keep it a pointer |
| `CHANGELOG.md` | Every change, one row each | Append a row with every change |
| `SAQR_AGENT_INSTRUCTIONS.md` | Org-wide brand, voice, UI and engineering rules, copied from SaqrCorp/Wasl | Shared across repositories; change it upstream first |
| `brand/SAQR_TECH.md` | Source of truth for who Saqr Tech is, copied from SaqrCorp/saqrcorp.github.io | Wins on conflict; `[CONFIRM]` items need a founder decision |
| `.agents/memory/` | Durable decisions that are easy to regress, indexed in `MEMORY.md` | One file per decision |
| `.agents/memory/engine-gecko-fork.md` | The engine decision: a Firefox fork on Gecko with an add-ons store (2026-12-10) | Change only with a new owner decision |
| `.github/` | Code of conduct, contributing, governance, security, support, CODEOWNERS, issue and pull request templates (from twlm-playground, made general) | Keep links pointing at this repository |
| `LICENSE` | The full Mozilla Public License 2.0 text | Unchanged from mozilla.org; new source files may carry the MPL-2.0 header from its Exhibit A |
| `.editorconfig`, `.gitattributes` | Editor settings and line endings | |
| `docs/VISION.md` | What Sadim is, for whom, why, the name, how success is measured | Planning status; no claim without a shipped artifact |
| `docs/RESEARCH.md` | AI browsers, Firefox forks, building, trademarks, add-ons stores, Android, Gecko pieces, signing, updates and free limits, each with its source | Re-check vendor pages before relying on it; mark UNVERIFIED claims |
| `docs/ARCHITECTURE.md` | Engine and fork base, process model, rebranding and Mozilla services, reused modules, Wasl panel, app tools, privacy defaults, Arabic, add-ons store, building, updates, signing, Android, repository layout | A proposal until the owner confirms; update with every decision |
| `docs/ROADMAP.md` | Standing upkeep of Firefox releases, then milestones M0 to M9 and Android, each with a demo, free limits, later costs and risks | Move a milestone to done only with a dated release |
| `docs/DESIGN.md` | Interface principles on top of Wasl's `docs/UI_PRINCIPLES.md` and `docs/VOICE.md` | Wasl's two documents win on conflict |
| `docs/design/` | The owner's concept drawing of the new tab (`home-en.svg`) | A concept, not a specification; described in `docs/DESIGN.md`, Concepts. Nour's concepts live in `SaqrCorp/NourSearch` |

## 4. How the system actually works

Nothing is built yet. The planned flow (`docs/ARCHITECTURE.md`): CI downloads Mozilla's Firefox ESR source
tarball, applies Sadim's preferences, branding, patches and built-in add-ons, and cross-compiles Windows on Linux.
In the browser, pages run in Gecko's sandboxed content processes; the browser frame runs in the parent process; the
built-in Wasl add-on runs in the extension process and shows its panel in Firefox's sidebar. When the user attaches a
tab, the add-on reads it with `scripting.executeScript` and sends the text to the Wasl gateway's `POST /api/chat`
with Sadim's app tools; Wasl hands a proposed action back as a `client_tool` event, Sadim shows a card, and runs it
through WebExtension APIs only after the user presses Run. Add-ons come from addons.mozilla.org, signed by Mozilla.
Replace this paragraph with the real flow when code lands.

## 5. Invariants

- English and Arabic are equal. Every user-facing string exists in both;
  Arabic is written natively, never machine-translated; layouts work
  right-to-left.
- Every public claim points to something that exists (the proof rule).
- No hype words. See SAQR_AGENT_INSTRUCTIONS.md §1.5 and brand/SAQR_TECH.md.
- Every dependency gets a one-line reason in a dependency record
  (`docs/DEPENDENCIES.md` once there is one).
- Report results honestly. Never claim something works that was not run.
- Never commit secrets.
- The code is MPL-2.0 (`LICENSE`). Wasl is proprietary (`UNLICENSED`): copying its code here needs the owner's
  release under MPL-2.0 first. twlm-playground is Apache-2.0: its code may be reused with its licence and notices
  kept.
- Wasl panel chats are temporary by default (decided 2026-12-09); saving them to the account is an opt-in setting.
- The assistant never sees a page the user did not attach, and no app tool that changes anything runs without the
  user's click (`docs/ARCHITECTURE.md` sections 4 and 5).
- A web page can never call a Sadim feature: no privileged page loads web content, no window actor, message
  listener or Experiment API answers a page, and the Wasl add-on answers no message from a page
  (`docs/ARCHITECTURE.md` section 2).
- The Wasl session token stays in the Wasl add-on and goes only to the Wasl gateway.
- Sadim is never called Firefox and never uses Mozilla's logos; every `brand.ftl` value is Sadim's; the "not
  officially associated with Mozilla" statement stays (Mozilla's trademark policy).
- Add-on signing stays on: `xpinstall.signatures.required` is true and Sadim signs no add-on. Only built-in add-ons in
  the omni jar skip Mozilla's signature.
- Mozilla's security releases ship before feature work. Keep the patch set small and give each patch a reason in
  `patches/README.md`.

## 6. Quick lookup

| I want to… | Go to |
| --- | --- |
| Check brand, voice or naming | `brand/SAQR_TECH.md`, `SAQR_AGENT_INSTRUCTIONS.md` §1 |
| Check UI rules (palette, contrast, RTL) | `SAQR_AGENT_INSTRUCTIONS.md` §2 |
| Report or handle a security issue | `.github/SECURITY.md` |
| See the plan, engine choice and reuse list | `docs/ARCHITECTURE.md` |
| See why Gecko, and what must not regress | `.agents/memory/engine-gecko-fork.md` |
| See the add-ons store plan | `docs/ARCHITECTURE.md` section 10 |
| See build minutes and costs | `docs/ARCHITECTURE.md` section 11, `docs/ROADMAP.md` |
| See what other AI browsers do, with sources | `docs/RESEARCH.md` |
| See what ships next and what it costs | `docs/ROADMAP.md` |
| Check a screen | `docs/DESIGN.md`, then Wasl's `docs/UI_PRINCIPLES.md` and `docs/VOICE.md` |

## 7. Known drift, gotchas and open questions

- The repository holds docs only (seeded 2026-12-08, planned 2026-12-09). Sections 2 and 4 stay `[CONFIRM]` until
  the first code lands.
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
- ESR builds do not compile in `MOZ_REQUIRE_SIGNING` (release and beta only); the pref decides, so Sadim must keep
  `xpinstall.signatures.required` true.
- Even Mozilla's `unofficial` branding says Firefox and Mozilla in `brand.ftl`; replace every value.
- A click inside a sidebar does not grant `activeTab`, so the Wasl add-on holds host permissions for all sites. The
  attach-only rule is enforced in Sadim's code and tests, not by Firefox.
- Ctrl/Cmd+Shift+J, the old plan's attach shortcut, opens Firefox's Browser Console. Pick another `[CONFIRM]`.
- Firefox's Arabic translation calls a tab «لسان». Sadim says «تبويب» (decided 2026-12-10), so the Arabic overlay
  (`l10n/ar/`) replaces Mozilla's tab strings on every rebase.
- Not verified: AMO terms for forks and for API use, AMO API rate limits, Mozilla's position on forks using Remote
  Settings and push, Turnstile inside an extension page, Blacksmith's job time limit, the terms for fetching Visual
  Studio files in CI. Each is marked UNVERIFIED where it is used.
- Safe Browsing is off until the owner decides: it needs Sadim's own Google key, and Google's terms bar commercial use
  without a separate agreement.
- Firefox's own AI chatbot sidebar (`browser.ml.chat.*`) is turned off so Wasl is the one assistant.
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
