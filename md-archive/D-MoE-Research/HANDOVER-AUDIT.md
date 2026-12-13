# Handover audit: D-MoE-Research

Audited on 2026-12-13 at `main` `98fb465`. The repository is a small, readable pure-PyTorch harness (`dmoe/`,
about 1,400 lines) with CPU tests, a generated Colab notebook and an append-only results file. The code is in
good shape: one module per concern, pinned dependencies, deterministic data order, atomic checkpoints and
tested resume. Plans, research, memory, the agent change log and the long AGENTS.md moved here (18 files, same
paths); the repository keeps a short README and AGENTS.md, `results/README.md` (read by `dmoe/results.py`) and
the `.github` notes. Dependency reasons moved from `docs/DEPENDENCIES.md` into comments beside the pins.

Pull requests: SaqrCorp/D-MoE-Research#14 (move plans and notes), SaqrCorp/D-MoE-Research#15 (handover
cleanup). File and line references are to `main` at `98fb465`.

## High

None found.

## Medium

- OPEN. `dmoe/train.py:224-227`: on an fp16 overflow step the scaler skips the optimizer step, but the D1
  budget multiplier still moves (`update_budget` runs every step). The multiplier then reacts to a step that
  changed no weight. Skip the update when `overflow` is true; it changes E1 behaviour, so it needs the owner
  before E1 runs.
- OPEN. `dmoe/data.py:19`: `TokenBatches` copies the whole memory-mapped token file into an int64 tensor (8
  bytes per token). Fine for E0's 1M to 3M tokens; for E1's planned 1B tokens it needs 8 GB of RAM on a free
  Colab runtime. Index the memory map per batch instead.
- OPEN (owner). The D1 budget step sweep found no step size that holds the target: the multiplier makes routing
  all-or-nothing on `micro-d1` (`results/e0_runs.csv`, rows `e0-dev-budget-eta-*`). E1 cannot start until the
  owner decides how to fix D1 (`docs/ROADMAP.md`, E0 status).
- OPEN. The T4 run of `notebooks/e0_colab_t4.ipynb` has never been done, so H-E0, effective TFLOPS, peak memory
  and the fp16 export check are unmeasured. On CPU the fp16 export with the router in fp32 agreed 99.85% and
  99.88%, under the pre-registered 99.9%: the T4 check may fail.

## Low

- FIXED (#15). `dmoe/hub.py:109`: `upload_checkpoint(keep_last=0)` kept every checkpoint, because `index[-0:]`
  is the whole list; it now raises `ValueError`. Test in `tests/test_hub.py`.
- FIXED (#15). `dmoe/results.py:69` and `dmoe/train.py:108`: a results or log file that existed but was empty
  got rows with no header, so `csv.DictReader` read the first row as the header. Test in `tests/test_results.py`.
- OPEN. `dmoe/checkpoint.py:46`: `torch.load(..., weights_only=False)` unpickles checkpoints downloaded from
  the Hub. The repositories are private, but anyone with write access could plant code. Save RNG and config as
  plain types and load with `weights_only=True`.
- OPEN. `scripts/e0_cpu.py:130` and `scripts/e0_t4.py:213`: the "held-out" export batch is the last tokens of
  the training file, not excluded from training. Safe only because E0's runs never reach the end of the file;
  E1 needs a real held-out split.
- OPEN. `scripts/prepare_tokens.py:68`: `token_to_id("</s>")` may return `None` for another tokenizer and fail
  later with an unclear error. Check it when the Zaki tokenizer replaces the stand-in.
- OPEN. `dmoe/train.py:100`: CPU peak memory assumes Linux (`ru_maxrss` in KiB); macOS reports bytes.
- OPEN. `pyproject.toml` configures ruff, but CI runs no lint step.

## Cleaned in the move (#14)

- Notebook generator text no longer cites moved files, names a stale branch or addresses an agent; the
  notebook was regenerated from it.
- `.github` notes point at README.md and AGENTS.md; stale copies of SAQR_AGENT_INSTRUCTIONS.md and
  brand/SAQR_TECH.md removed (the originals live in SaqrCorp/Wasl and SaqrCorp/saqrcorp.github.io; the
  shared archive copy belongs in `md-archive/shared/`).
- Code comments still cite `docs/...` and decision numbers; README says they resolve to this folder.

## Domain and launch

Added 2026-12-13 with SaqrCorp/D-MoE-Research#16. Nothing is hosted and no host, email or operator value is in code.

- `.github/GOVERNANCE.md` line 3 now reads "owned and maintained by **Saqr Tech**" instead of the registered-entity
  name. `docs/LAUNCH-RUNBOOK.md` lists the two literals to edit on domain day: `saqrcorp@gmail.com` in
  `.github/SECURITY.md` (becomes `security@DOMAIN`) and `.github/CODE_OF_CONDUCT.md` (becomes `hello@DOMAIN`).
- Hugging Face `SaqrCorp/...` ids and GitHub URLs stay unless the org is renamed.
- If a Zaki-converted model is ever published, its card gets the author, contact and homepage lines.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
