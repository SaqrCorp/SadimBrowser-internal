---
name: Model weights boundary
description: Zaki models may be open weight; CGS and Sidra weights and anything derived stay closed; D-MoE is per model, closed by default.
---
Rule: Zaki models (SaqrCorp/ZakiPipeline) may be released as open weights. CGS and Sidra models may not, and neither may
anything derived from their data, tokenizers, checkpoints, weights or eval outputs. D-MoE (SaqrCorp/D-MoE-Research) is
decided per model: one built on Zaki may be open weight; one built on Sidra or CGS, or on anything made from them, is
always closed. D-MoE artifacts are closed by default until the owner marks a model open. In Actopoth every project has a
weights class (open or closed), every artifact inherits the class of its inputs, and closed wins.

Why: the owner decided on 2026-12-09, while asking for Actopoth to run Saqr Tech's model jobs at scale. A job queue
that pushes to a notebook service, Hugging Face or a remote API makes a leak of closed weights one approved card away.

How to apply: enforce it with deny rules checked before any approval card appears (`docs/ARCHITECTURE.md` §21.8): a
closed artifact never goes to a public Hugging Face repository, a public Kaggle dataset, model or notebook, a shared
Colab notebook or Drive folder, a public Cloud Storage bucket, a public git remote or a third-party inference API.
Closed jobs may run on the team's own machines, in private Colab notebooks, and on TPU Research Cloud (if a grant arrives) with a public
write-up of the research and no weights released (owner, 2026-12-09; `company-compute.md`). `KarimSaqr/Sidra-300m` on
Hugging Face stays private (owner, 2026-12-09). Refuse an open mark on any
D-MoE model with a closed input. Releasing Zaki or open D-MoE weights is an R3 action with the release checklist. Never
weaken this to "warn and allow".
