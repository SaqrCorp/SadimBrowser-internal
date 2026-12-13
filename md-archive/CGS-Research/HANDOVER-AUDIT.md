# Handover audit: CGS-Research

Audited on 2026-12-13 at `main` `8cc3c7c`. The code (about 2,800 lines in `src/`, 1,000 in `tests/`) is careful
research code: a pure-PyTorch reference scan checked two ways, a harness that logs every run with its config
hash and commit, and the v6.0 model whose classes name the contract IDs they enforce. No high-severity bug was
found. The weak points are scale (one 800-line ladder file), a few edge cases, and dependence on the archived
documents for every "why".

Moved here (39 files, same paths): the plans and contracts under `docs/`, `CGS_CONTEXT.md` (unchanged),
`.agents/memory/`, the agent change log, the long AGENTS.md, CLAUDE.md, and `archive/legacy-2026/` whole
(nothing imports its `.py` files). Kept in the repository: a short README and AGENTS.md, `results/README.md`,
the eight pre-registrations in `results/prereg/` (every CSV row's `prereg` column points there, and the run
constants name them), and the `.github` notes. The text runs read `docs/*.md` and `AGENTS.md` with
`git show 20763fa:<path>`, so moving those files changes no run.

Pull requests: SaqrCorp/CGS-Research#18 (move plans and notes), SaqrCorp/CGS-Research#19 (handover cleanup).
File and line references are to `main` at `8cc3c7c`.

## High

None found.

## Medium

- OPEN. `src/cgs_v6/ladder.py:49-54` and `src/cgs_harness/runs.py:68-73`: the bits-per-byte and L5 text
  corpus is this repository's own documents at commit `20763fa`, read through git history. A shallow clone
  fails, and the corpus is internal plan text, which is fine for a pipeline check but never a language
  result. Commented in #19; replace with a licensed corpus before any reported number.
- OPEN. `src/cgs_v6/ladder.py` is 800 lines holding every ladder rung, the P12 and P16 analyses and the CLI.
  Split per rung (l1-l3, l5, liveness, p12, p16) when it next changes; settings must stay copied from the
  pre-registrations.
- OPEN (owner). Six owner items a to f in `docs/ROADMAP.md` section 11.3 (how SV-L and FI-L get another
  chance, the curiosity design after P12, the unit of the noise gate, 3 seeds per arm, the held-out set and
  byte rule for bits per byte, the head-to-head size). None blocks the next CPU rerun.
- OPEN. The first CPU rerun (P12 stage 1 and P16) is coded and pre-registered but has never run, not even a
  smoke test. Its wall clock per P16 dispatch (80 to 160 minutes) is a guess against the 180-minute workflow
  limit.

## Low

- FIXED (#19). `src/cgs_harness/hf_store.py:101`: `keep_last=0` kept every checkpoint (`ckpts[-0:]` is the
  whole list); `CheckpointStore.plan` now raises. Test in `tests/test_hf_store.py`.
- FIXED (#19). `src/cgs_harness/train.py:108`: `train_on_task(steps=0)` failed with `UnboundLocalError`; it
  now raises `ValueError`. Test in `tests/test_gpt.py`.
- FIXED (#19). Stale or misleading comments: `src/cgs_harness/__init__.py:4-5` and
  `src/cgs_l0_reference/__init__.py:4-5` said the v6.0 modules wait for contracts (they exist in `cgs_v6`);
  `src/cgs_harness/gpt.py:8-9` called the tuned-arm pin an open decision (accepted, commit not chosen);
  `src/cgs_harness/hf_store.py:4` promised TRC; `src/cgs_harness/hf_store.py:65` and `.gitignore:9` cited
  "AGENTS.md section 5.2", which no longer exists. `.gitignore` gained `.env` and notebook checkpoints.
- OPEN. `src/cgs_v6/model.py:98`: `hebb_after = n_layer // 2 - 1` is -1 for a one-block model, so the
  Hebbian memory is built but never called. Raise in `CGSConfig` when `hebbian` is on and `n_layer < 2`.
- OPEN. `src/cgs_harness/train.py:47-56`: `evaluate` always returns the model in training mode, even if the
  caller had it in eval mode.
- OPEN. `src/cgs_harness/train.py:93-99`: training stops on a non-finite loss only after the optimizer step
  has applied that step's gradients, so the returned model is the broken one. Check before `opt.step()`.
- OPEN. CI runs no linter; `ladder.py` and `runs.py` mix styles. Add ruff with the current code as baseline.
- OPEN. The L0 fp16 and bf16 checks are emulated on CPU; only the Colab notebook's GPU run proves them.
- Kept on purpose. The CI job name "CPU tests (L0 scan, harness, baseline L1 to L3)" may be a required check.

## Cleaned in the move (#18)

- `results/README.md` and the Colab notebook no longer link moved files; the pre-registrations are frozen and
  keep their wording (their `docs/...` references resolve to this folder).
- `.github` notes point at README.md and AGENTS.md; stale copies of SAQR_AGENT_INSTRUCTIONS.md and
  brand/SAQR_TECH.md removed (the shared archive copy belongs in `md-archive/shared/`).

## Domain and launch

Added 2026-12-13 with SaqrCorp/CGS-Research#20. Nothing is hosted and no host, email or operator value is in code.

- `.github/GOVERNANCE.md` line 3 now reads "owned and maintained by **Saqr Tech**" instead of the registered-entity
  name. `docs/LAUNCH-RUNBOOK.md` lists the two literals to edit on domain day: `saqrcorp@gmail.com` in
  `.github/SECURITY.md` (becomes `security@DOMAIN`) and `.github/CODE_OF_CONDUCT.md` (becomes `hello@DOMAIN`).
- Hugging Face `SaqrCorp/...` ids and GitHub URLs stay unless the org is renamed.
- Papers written after the switch use author "Saqr Tech", contact `hello@DOMAIN`, homepage `https://DOMAIN/`.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
