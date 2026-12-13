# AGENTS.md

Entry point for coding agents (and humans) working in this repository. Read it
before changing anything, then read [`.agents/memory/`](.agents/memory/MEMORY.md).

## Summary

TWLM Playground is a desktop application for running and evaluating TinyWorkLM
(TWLM) language models on the local machine. It is a Tauri v2 Rust host, a
React 19 + TypeScript renderer built with Vite, and a Python inference sidecar
that serves the model over an authenticated loopback HTTP API.

## Commands

| Task | Command |
|---|---|
| Install frontend dependencies | `npm ci --legacy-peer-deps` |
| Renderer only (no Rust, no Python) | `npm run dev` |
| Full desktop app in development | `npm run tauri:dev` |
| Typecheck | `npm run lint` |
| Tests (TypeScript, React, Python) | `npm test` |
| Rust tests | `cargo test --lib` in `src-tauri/` |
| Release build with the bundled sidecar | `npm run tauri:build` |

CI runs the typecheck and all four test suites on every pull request
(`.github/workflows/ci.yml`).

## Map

| Path | Contents |
|---|---|
| `src/` | Renderer: `app/` shell, `features/*`, `services/`, `domain/`, `lib/` (i18n) |
| `src-tauri/` | Rust host: commands, model store, sidecar supervision (`sidecar.rs`: one start at a time, 25 s to report its address, a failed start retried by health checks after 60 s; `get_health` reports `starting`, `start_ms` and `start_error`), capabilities |
| `runtime/` | Python sidecar: HTTP adapter, runtime, tokenizer, engine |
| `tests/` | `ts/` contract tests, `react/` component tests, `python/` runtime tests |
| `scripts/` | Build, version-stamping and icon-sync scripts |
| `docs/` | Architecture, dependencies, releasing, performance figures and measurements, interface and copy style |
| `.github/` | Contributing, security, support, governance, code of conduct, issue and pull request templates, workflows (`ci.yml` checks; `desktop-release.yml` releases, or with `build_only` builds every platform unsigned and publishes nothing) |

The layer rules are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). The
"where does X live" table is in [.github/CONTRIBUTING.md](.github/CONTRIBUTING.md).

## Invariants

- TypeScript is `strict`. No `any`, no `@ts-ignore`
  (`tests/ts/type-safety.test.ts` walks every file under `src/`).
- Every user-facing string goes in both `src/lib/i18n/en.ts` and
  `src/lib/i18n/ar.ts`. First launch follows the system language (`readLang`
  in `src/lib/i18n/index.tsx`: Arabic when the system prefers it), then the
  saved choice. Arabic is written natively, not machine-translated.
  Layouts must work right-to-left.
- Downloaded artifacts are "full models" or "model files", never
  "checkpoints", in user-facing copy.
- UI: sharp corners only, colours only from `twl-*` tokens, no font size below
  11px. The full rules are in [docs/STYLE.md](docs/STYLE.md).
- Report run outcomes honestly: `valid`, `parse_error`, `unparseable`,
  `error`. Never claim something works that was not verified.
- The renderer has no filesystem, shell or Python access. Privileged work goes
  through typed `#[tauri::command]` handlers. File dialogs run in the host;
  the renderer never names a file path.
- Workspace navigation: Welcome opens as a tab, closing every tab shows a
  distinct no-tabs state, and labs are subtabs of a playground.
- The repository is private. Links users see (`src/config/links.ts`, the
  release notes, the installers' homepage) go to the product page on the
  Saqr Tech website, never to GitHub; releases go to the public repository
  named by `RELEASES_REPO` ([docs/RELEASING.md](docs/RELEASING.md)).
- Every dependency gets a one-line reason in
  [docs/DEPENDENCIES.md](docs/DEPENDENCIES.md).
- User-visible changes get an entry under `## [Unreleased]` in
  [CHANGELOG.md](CHANGELOG.md).
- The playground is measured against the LM Studio and Ollama desktop apps on
  the same machine: app start time (not measured yet), memory with a model
  loaded (the status bar's RAM and VRAM), model load time (`loadMs`) and
  tokens per second (`tokensPerSec`: decode speed after the prompt is read,
  beside `prefillMs` and `ttftMs`). Budgets are [CONFIRM]; no side-by-side
  comparison is recorded yet. Record each number with its method and date in
  [docs/PERFORMANCE.md](docs/PERFORMANCE.md). Owner rule, 2026-12-10: `SAQR_AGENT_INSTRUCTIONS.md` §1.6
  in SaqrCorp/Wasl. User-facing copy and release notes never name those apps.

## Brand and voice

Copy and interface rules are in [docs/STYLE.md](docs/STYLE.md): plain,
declarative, no hype words, and every claim points to something that exists.
Where it conflicts with this file, this file wins for this repository.
