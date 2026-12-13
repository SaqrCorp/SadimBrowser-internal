---
name: model-lineage-and-weights
description: D-MoE models built on Zaki may be open weights, decided per model (licence to confirm); anything built on Sidra or CGS is closed (private weights, public write-up allowed); no initialisation from or distillation of other companies' models.
---

**Rule.**

- A D-MoE model is trained from scratch, converted from a Saqr Tech Zaki
  checkpoint (open line), or built on Sidra or CGS (closed line). No other
  parent.
- D-MoE models built on Zaki may be released as open weights, decided per
  model. The licence is open decision O1 in `docs/ROADMAP.md`
  (recommendation: Apache 2.0, `[CONFIRM 2026-12-09]`).
- ZakiPipeline decision D1, revised by the owner on 2026-12-09, allows open
  Zaki weights (`.agents/memory/zaki-open-weights.md` there), so a model
  converted from a Zaki checkpoint needs no exception.
- Except the Zaki 500M alpha: it was trained on Kaggle, whose terms allow only
  internal, personal, non-commercial use, so its weights stay internal
  (December 2026 audit, decision 13). A D-MoE model converted from it (E7, or
  the O2 fallback) stays internal too and is never open weight.
- Anything built on Sidra or CGS (SaqrCorp/CGS-Research, Wasl
  `docs/archive/sidra/`) is never released as open weights. Owner decisions,
  2026-12-09: closed work may run on TRC (if a grant arrives) with a public write-up and no weights
  released, and on Colab in private notebooks. Its checkpoints go only to
  private repositories; `KarimSaqr/Sidra-300m` on Hugging Face stays private.
- No weights from another company's model are used to initialise a D-MoE
  model, and no outputs of another company's model are used as training data.

**Why.** The founder decided Saqr models are trained from scratch with no
distillation from other companies' models (Wasl
`.agents/memory/no-third-party-distillation.md`). Release rules for Zaki and
Sidra are owner decisions: Zaki may be open, Sidra and CGS never
(ZakiPipeline `.agents/memory/sidra-cgs-never-open.md`). The old CGS plan used synthetic data from Llama 3
70B, which the no-distillation rule excludes for closed work too.

**How to apply.**

- Every checkpoint's model card names its parent: "from scratch", a Zaki
  checkpoint, or a Sidra or CGS checkpoint, with its repository and step.
- Do not add a `LICENSE` for weights or make a weights repository public until
  O1 confirms the licence for that model. Working repositories (runs,
  optimizer state, shards) stay private, as in Zaki.
- Published papers and their methods are fine to use. Their released weights
  and their models' outputs are not training inputs.
- Keep the lines apart: no Sidra or CGS code, checkpoints or data in a
  Zaki-derived or from-scratch model that may be released, and nothing from
  closed work in an open release. Never make `KarimSaqr/Sidra-300m` or any
  closed checkpoint repository public.
- A public write-up of closed work describes method and results only: no
  weights, no download links, and no non-commercial test set scores
  (`nc-eval-sets-internal.md`).
