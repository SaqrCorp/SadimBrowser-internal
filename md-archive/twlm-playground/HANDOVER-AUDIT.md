# Handover audit: SaqrCorp/twlm-playground

Audited at `62b6bf6` (main, 13 December 2026). Focus: `src/services/`, `src-tauri/src/` (`sidecar.rs`,
`commands.rs`), `runtime/*.py`; the rest read for context. Pull requests: SaqrCorp/twlm-playground#36 (Markdown)
and #37 (code). PR #1 was not touched.

## Summary for the engineer who takes over

A well-kept Tauri app: the renderer has no filesystem or shell access, the sidecar is loopback-only with a
per-launch token and a Host check, downloads are hash-checked, and tests enforce the style and type rules. The
docs under `docs/` and `.github/` are accurate and worth reading (`docs/ARCHITECTURE.md` first, then
`.github/CONTRIBUTING.md`). The main risk is not in this repository's code quality but in its fit with the model:
the sidecar runs the v1 TWLM architecture and prompt, while SaqrCorp/twlm-model-dev now trains v2.

## Findings

### High

- OPEN `runtime/private/twlm_engine.py:46-66`, `runtime/private/twlm.py`: the inference network is TWLM v1
  (8,192-piece default vocabulary, every layer local, one RoPE theta). v2 from twlm-model-dev adds global
  attention layers (`global_every`, `global_first_last`), two RoPE thetas and decision heads. `EngineConfig.from_json`
  skips unknown keys, so a v2 `config.json` loads with those fields ignored: either the weights fail to match, or
  the model runs with the wrong attention pattern and produces noise. Suggested fix: port twlm-model-dev's
  `twlm_engine/` (or `twlm/model/`) into `runtime/private/`, keep the parity test against it, and reject configs
  with keys the engine does not implement.
- OPEN `runtime/twlm_runtime.py:127-143, 157-161`: with no manifest template, the built-in prompt adds a
  `[Today is ...]` line and uses `<|prev_call|>`/`<|prev_result|>` markers. v2's locked format is
  `<|tools|>[...]\n<|user|>{request}\n<|call|>` with `<|call|>`/`<|result|>` history (twlm-model-dev
  `twlm/sft/format.py`). A v2 model run without a manifest template gets a prompt it never saw. The time line also
  makes the same request render differently every minute, so a seeded run is not reproducible across minutes.
  Suggested fix: make the v2 format the default, or require the manifest to declare the template.

### Medium

- FIXED (#37) `src/services/evaluationInput.ts:56-69`: the import dialog offers `.txt` (`commands.rs:185`), and
  the README promised plain text, but the reader JSON-parsed text files and always failed. Text is now one prompt
  per line. Test added.
- FIXED (#37) `src-tauri/src/sidecar.rs:271-293`: a `stop` that landed between the start's generation check and
  storing the child found nothing to kill, so a runtime started anyway after a stop (update install, restart).
  The generation is checked again under the lock, and `stop` clears `running` under the lock. Not unit tested
  (timing window).
- OPEN `src-tauri/src/sidecar.rs:105-126, 145-169`: a runtime that crashes after starting is reaped by
  `is_running`, which does not set `failed_at`, so the next health check restarts it at once. A model that crashes
  the sidecar on every load restarts in a loop at the health-check rate. Suggested fix: count crashes within a
  window and back off like a failed start.

### Low

- FIXED (#37) `.github/SUPPORT.md:46`, `docs/ARCHITECTURE.md:108`: the docs said the session log rotates when it
  reaches 5 MiB; `rotate_log` runs only at launch (`sidecar.rs:388-393`). Docs corrected. A long session can still
  grow the log past 5 MiB.
- FIXED (#37) `src/services/projectStore.ts:145-146`: the icon comment sat above the evaluation code.
- FIXED (#37) `docs/images/setup-check.png` was not referenced anywhere; removed.
- OPEN `src-tauri/src/commands.rs:224-238`, `src-tauri/src/models/updates.rs:44-45`: when the GitHub release list
  cannot be fetched (offline), only `dev` is listed and Preferences shows `dev` as the active channel even for a
  Stable install. Display only; suggested fix: always list the saved channel.
- OPEN `src/services/projectStore.ts:188`: `readInitialProjects` takes an unused `_autoSaveHistory` argument.
- OPEN, needs the owner: builds are not code signed or notarized (`docs/RELEASING.md` lists the secrets). App start
  time and performance budgets are not measured or agreed (`docs/PERFORMANCE.md`).

## Cleanup done

- Markdown (#36): moved `.agents/memory/` (4 files) and `.github/GOVERNANCE.md` here; their rules are now in
  `AGENTS.md`. Replaced `AGENTS.md` and `README.md` with short engineer versions (originals here). Kept
  `CHANGELOG.md` (a real Keep a Changelog file), `docs/`, `runtime/README.md`, `src-tauri/updater-keys/README.md`,
  the icon attribution and the `.github` contributor files the issue templates link to.
- No tracked junk found; `.gitignore` already covers the Python build output, Tauri targets and updater keys.

## Domain and launch

Added 2026-12-13 with SaqrCorp/twlm-playground#38.

- One place: `SAQR` in `src/config/links.ts` (`site`, `icons`, `waslServer`, `contactEmail`, `operator` EN and AR);
  `tests/ts/links.test.ts` keeps the literals equal to it, including the Rust default in
  `src-tauri/src/wasl/address.rs`, `tauri.conf.json` homepage and `public/release-notes.json`.
- Legal: installer copyright and `NOTICE` read "Saqr Tech"; publisher stays "Saqr Tech".
- Domain day: after `wasl.DOMAIN` serves the same Worker and D1, update `SAQR` and the literals, run
  `npm run icons:sync`, add a CHANGELOG entry, release Development, Beta, then Stable. Keep `localhost` in the "Wasl
  web" Turnstile widget.
- Old host: wasl.sqr.workers.dev must answer the API indefinitely: every existing build compiles it in, users may
  have saved it, and the client follows no redirects.
- OPEN. Users who saved the old address never move; a later build could treat the old default as the default.
- OPEN (owner, 2026-12-13: decided at first publish, also whether it says Saqr Tech or Saqr Corp). Bundle id `com.saqrtech.twlmplayground` assumes a domain Saqr Tech does not own; changing it breaks upgrades.
  Kept, guarded by a test.
- OPEN. Restricting the Firebase API key by HTTP referrer would break desktop sign-in.
- OPEN. Code signing: SignPath is free only for open source, so not for this private app; Azure Artifact Signing is
  $9.99 a month (owner's later choice).
- DECIDED 2026-12-13 (owner). The bundle id stays in code until the app is first published.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
