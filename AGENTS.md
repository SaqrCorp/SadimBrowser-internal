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

Status: **Planning.** Nothing is built; the repository holds the plan only. The stack is Tauri v2 on the system
WebView with a React interface (decided 2026-12-09), reusing Wasl's app-tools contract and twlm-playground's Rust
Wasl client and release channels (`docs/ARCHITECTURE.md`). The English spelling is Sadim (decided 2026-12-09) and the
licence is MPL-2.0 (decided 2026-12-09, `LICENSE`).

## 2. Fast facts

| | |
| --- | --- |
| Package manager | `[CONFIRM]` Proposed: npm 11 workspaces and Node 24, as Wasl |
| Dev / build / lint / test | `[CONFIRM]` None yet (no code) |
| Deploy | `[CONFIRM]` Proposed: desktop installers on dev, alpha, beta and release channels with a signed Tauri updater, as twlm-playground (`docs/ARCHITECTURE.md` section 9) |
| CI | None yet. New workflows run on Blacksmith runners (`blacksmith-4vcpu-ubuntu-2604` unless a job needs more), with actions pinned by commit. |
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
| `.github/` | Code of conduct, contributing, governance, security, support, CODEOWNERS, issue and pull request templates (from twlm-playground, made general) | Keep links pointing at this repository |
| `LICENSE` | The full Mozilla Public License 2.0 text | Unchanged from mozilla.org; new source files may carry the MPL-2.0 header from its Exhibit A |
| `.editorconfig`, `.gitattributes` | Editor settings and line endings | |
| `docs/VISION.md` | What Sadim is, for whom, why, the name, how success is measured | Planning status; no claim without a shipped artifact |
| `docs/RESEARCH.md` | AI browsers, engines, signing, updates and free limits, each with its source | Re-check vendor pages before relying on it; mark UNVERIFIED claims |
| `docs/ARCHITECTURE.md` | Engine (decided), proposed process model, reused Wasl and playground modules, app tools, privacy defaults, Arabic, updates, signing | A proposal until the owner confirms; update with every decision |
| `docs/ROADMAP.md` | Milestones v0.1 to v1.0, each with a demo, free limits, later costs and risks | Move a milestone to done only with a dated release |
| `docs/DESIGN.md` | Interface principles on top of Wasl's `docs/UI_PRINCIPLES.md` and `docs/VOICE.md` | Wasl's two documents win on conflict |

## 4. How the system actually works

Nothing is built yet. The planned flow (`docs/ARCHITECTURE.md`): a Tauri v2 host runs the React interface in one
webview and each tab in its own content webview; the Wasl side panel sends an attached page's text to the Wasl
gateway's `POST /api/chat` with Sadim's app tools; Wasl hands a proposed action back as a `client_tool` event, Sadim
shows a card, and runs it only after the user presses Run. Replace this paragraph with the real flow when code lands.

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
- Content webviews get no Tauri capabilities; a web page can never call a Sadim command.

## 6. Quick lookup

| I want to… | Go to |
| --- | --- |
| Check brand, voice or naming | `brand/SAQR_TECH.md`, `SAQR_AGENT_INSTRUCTIONS.md` §1 |
| Check UI rules (palette, contrast, RTL) | `SAQR_AGENT_INSTRUCTIONS.md` §2 |
| Report or handle a security issue | `.github/SECURITY.md` |
| See the plan, engine choice and reuse list | `docs/ARCHITECTURE.md` |
| See what other AI browsers do, with sources | `docs/RESEARCH.md` |
| See what ships next and what it costs | `docs/ROADMAP.md` |
| Check a screen | `docs/DESIGN.md`, then Wasl's `docs/UI_PRINCIPLES.md` and `docs/VOICE.md` |

## 7. Known drift, gotchas and open questions

- The repository holds docs only (seeded 2026-12-08, planned 2026-12-09). Sections 2 and 4 stay `[CONFIRM]` until
  the first code lands.
- `brand/SAQR_TECH.md` section 4 lists "Sadim (browser)" and "Nour (search)" as parked. Both stay off the public
  website until a v0.1 demo exists (decided 2026-12-09).
- The spelling is Sadim (decided 2026-12-09). This repository's copy of `brand/SAQR_TECH.md` is corrected; the
  original in SaqrCorp/saqrcorp.github.io still says "Sadeem" until it gets the same change.
- Tauri's multiple webviews in one window need its `unstable` feature (`docs/ARCHITECTURE.md` section 1). Pin the
  Tauri version and keep every webview call in one module.
- Chrome and Firefox moved to two-week releases in September 2026; `docs/RESEARCH.md` section 3 has the sources.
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
