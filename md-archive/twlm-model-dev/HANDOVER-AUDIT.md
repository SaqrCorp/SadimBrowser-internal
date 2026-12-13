# Handover audit: SaqrCorp/twlm-model-dev

Audited at `e19c297` (main, 13 December 2026). Focus: `twlm/sft`, `twlm/train`, `twlm/eval`; the rest read for
context. Pull requests: SaqrCorp/twlm-model-dev#16 (Markdown) and #17 (code).

## Summary for the engineer who takes over

The package is well split and tested on CPU: model, tokenizer, data streams, SFT build with a final-row gate,
trainer with Hub resume, a BFCL-style scorer, an inference engine with constrained decoding and a release builder.
Nothing has run on a GPU and no TWLM model has been trained, so every training-side number (memory, throughput,
fp16 stability) is unknown. Start with `AGENTS.md`, then `docs/TWLM_V2_CONTEXT.md`, then run `pytest` and both
smoke scripts. The biggest risks are in data labels (masked no-tool rows without a check) and checkpoint
selection by loss rather than by exact match.

## Findings

### High

- OPEN `twlm/train/loop.py:337`: SFT `best` is the lowest validation loss, not the best tool-calling accuracy.
  The checkpoint that calls best can lose. Suggested fix: score a BFCL dev split (the 1,734 cases outside core) with
  `predict` every N evals and select on exact match (noted in `docs/AUDIT.md` P1).
- OPEN, needs the owner: training runs on Kaggle (`kaggle/*.ipynb`, README). Other Saqr Tech repositories record
  an owner decision that company training never runs on Kaggle because its terms allow only internal, personal,
  non-commercial use, and that Kaggle-trained weights stay internal. TWLM's release plan publishes weights trained
  there. Decide where TWLM trains before the first run.

### Medium

- FIXED (#17) `twlm/sft/schema.py:33`: `"required": true` (draft-3 style) raised a TypeError in `parameters()`;
  one such schema crashed validation, scoring and the engine. Test added.
- FIXED (#17) `twlm/eval/score.py:123`: `outcome_labels` removed `None` from the predicted labels only (`-` binds
  before `|`), so a case set without gold outcomes crashed `sorted()`. Test added.
- FIXED (#17) `twlm/train/loop.py:306-309`: a `save_every` step that a new best had already saved pushed the same
  full state again as `latest`, a second blocking upload of model and optimizer files.
- OPEN `twlm/sft/build.py:131-136`: `mask_called_tool` checks only shared name words. The stand-in tool and the
  kept tools are not checked against the request (`tools_overlap_request`) or `CONFUSABLE`, as
  `add_distractors` does, so a `no_tool_found` copy can keep a tool that serves the request. Suggested fix: apply
  the same three checks; rebuild the SFT set and compare `results/sft_build_report.json`.
- OPEN `twlm/model/io.py:46-53`: `load_model_files` loads with `strict=False` and drops the missing-key list, so
  a file with renamed keys loads as a partly random model in predict, release and the engine. Suggested fix: raise
  when keys other than decision heads are missing (a test loads with heads turned on, so heads must stay allowed).
- OPEN `twlm/model/layers.py:116-155`, `twlm/model/twlm.py:59-74`: dense T x T attention with a boolean mask per
  layer; about 30% of attention FLOPs fall on masked blocks. Suggested: one shared mask, chunked local attention,
  `enable_gqa`. Measure on a T4 first.
- OPEN `twlm/train/feed.py:226-235`, `twlm/train/hub.py:45-52`, `twlm/train/loop.py:279-280`: rank 0 does not
  prefetch, Hub uploads block the loop, and `.item()` forces a sync on every micro step. Throughput items; measure
  on GPU before changing.
- OPEN `twlm/train/loop.py:118-120`: a weights-only resume sets the data state to `None`, so the data stream
  restarts from the beginning. Suggested: store the stream state in `training_state.json` with the model files.
- OPEN `twlm/train/optim.py:10-18`: weight decay applies to the tied embedding (2-D). A training behaviour
  choice; decide with an ablation.

### Low

- OPEN `twlm/train/backend.py:34-35`: DeepSpeed fp16 has `min_loss_scale: 1` and no bound on skipped steps;
  a run can skip for a long time before the NaN guard sees anything (`loop.py:287`). Suggest logging skips per
  window and stopping past a threshold.
- OPEN `twlm/sft/build.py:37`: Glaive takes its first 30,000 parsed rows (a prefix, not a sample).
- OPEN `twlm/sft/parsers.py:295-299, 305`: `request_input` labels are heuristic (a question followed by a call)
  and `tool_error` results are cut at 300 characters. No `invalid_request` rows exist.
- OPEN `results/preds/needle2_bfcl_v3_core.jsonl.meta.json` is missing (every other prediction file has one).
  Regenerate with `scripts/predict_needle.py` if the run details matter.
- OPEN, needs the owner: release licence defaults to Apache 2.0 (`twlm/release/build.py:99`) while training uses
  CC-BY-SA data (Wikipedia, BoolQ, ARC). Budgets in `eval/budgets.json` are proposed, not confirmed.

## Cleanup done

- Markdown (#16): moved the audit, the website engineering standards and two shared company documents to this
  archive; replaced the brief and `AGENTS.md` with concise versions (originals here); rewrote `README.md`.
- No junk or stray files found in the tree; `.gitignore` covers caches, run output and builds.

## Domain and launch

Added 2026-12-13 with SaqrCorp/twlm-model-dev#18. Nothing is hosted.

- One place: `twlm/release/publisher.py` (`OPERATOR`, `OPERATOR_AR`, `WEBSITE`, `CONTACT_EMAIL`), read by the model
  card ("Developed by", citation author, Website and Contact rows); a test checks the card reads it.
- Domain day: set `WEBSITE` and `CONTACT_EMAIL`; hand-edit cards already on the Hub; update the Hugging Face org
  website link. Hugging Face ids stay.
- OPEN. The card shows `saqrcorp@gmail.com` publicly until domain day.

Org-wide order of work: `md-archive/LAUNCH-RUNBOOK.md`. This repository's steps: its `docs/LAUNCH-RUNBOOK.md`.
