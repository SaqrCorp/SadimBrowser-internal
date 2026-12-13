---
name: Sidra and CGS are never open weights
description: Sidra and CGS weights are never released publicly; public output is papers and reports only. Zaki models may be open weight.
---

**Rule.** Sidra and CGS models are never released as open weights. Nothing in
this repository publishes their weights, checkpoints, adapters, memory contents,
or any file from which they can be rebuilt, on Hugging Face, GitHub, Kaggle, a
website or anywhere else. What leaves the repository is papers and reports:
method, data recipe, evaluation settings, numbers with their uncertainty, and
what failed.

The same holds for anything made from Sidra or CGS: a D-MoE model built on
Sidra or CGS is always closed.

Zaki models may be released as open weights. That permission covers Zaki only.
An open-weight Zaki model is not initialised from, distilled from, or trained on
the outputs of Sidra or CGS.

**Why.** Owner decision, 2026-12-09: "for CGS and sidra they cant be open
weight", "zaki models they can be open weight". Also decided 2026-12-09: Zaki is
never initialised or distilled from Sidra or CGS, and OALL tasks are run by us,
never by submitting Sidra or CGS.

**How to apply.**
- Never add an upload step, a `push_to_hub` call, a public bucket, or a release
  asset that makes a Sidra or CGS checkpoint public. The one store for
  checkpoints is a private Hugging Face repository written through
  `cgs_harness.hf_store`, which refuses a public repository (decision 24,
  `storage-private-hf.md`). Making such a repository public is a weight release.
- Leaderboards that require public weights (the Open Arabic LLM Leaderboard
  requires a public model with an open licence) are run on our own compute with
  the same settings and labelled "own run, not a leaderboard entry"; Sidra and CGS are
  never submitted.
- A report's model card documents data and results and says the weights are not
  released.
- Code and evaluation sets may be published case by case; the scored split of a
  private test set stays private.
- Weights trained on Kaggle (the v5 runs, `docs/lineage.md` §1) stay internal
  on a second ground too: Kaggle's terms allow only internal, personal,
  non-commercial use (December 2026 audit, decision 13).
- If a plan, script or archived note says to publish Sidra or CGS weights (the
  archived how-to in SaqrCorp/Wasl `docs/archive/sidra/` does), this rule wins.
  So do `SIDRA_V6_DESIGN.md` (push to `KarimSaqr/Sidra-300m`, which stays
  private by owner decision 16, 2026-12-09) and
  `SIDRA_CGS_V6_PREPLAN_FINAL.md` (a public "Iqra 1.0" 4-bit GGUF preview) in
  `archive/legacy-2026/`.
