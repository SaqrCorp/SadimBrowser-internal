---
name: sidra-cgs-never-open
description: Sidra and CGS are never open weights; no Sidra or CGS weights, data or code enters or leaves ZakiPipeline.
---

**Rule.** Hard rule from the owner, 2026-12-09: Sidra and CGS (Contextual
Generative Systems) are never released as open weights. No Sidra or CGS
weights, data or code may be copied into ZakiPipeline (this repository, its
Hub repositories, its notebooks, its shards) or published from it.

**Why.** Zaki may be open-weight; Sidra and CGS may not. Keeping them out of the
Zaki pipeline entirely means a Zaki release can never carry them by accident.

**How to apply.**
- Do not copy Sidra or CGS architecture code, configs, tokenizers,
  checkpoints, training data or notes (for example SaqrCorp/Wasl
  `docs/archive/sidra/`) into this repository, even as a reference or a record.
- Zaki code never imports from Sidra or CGS repositories, and Zaki notebooks
  never download from their Hub repositories.
- The release step checks that every file in a release is Zaki's own.
- Describing that Sidra and CGS exist (as `brand/SAQR_TECH.md` does) is fine;
  their contents are not.
- The Hub model `KarimSaqr/Sidra-300m` stays private (owner, 2026-12-09).
- Sidra and CGS may run on TRC if a grant arrives (none so far), with a public write-up and no weights, and on
  private Colab (D13). That shares compute, not files: their own Google Cloud
  project, Colab notebooks and repositories, never Zaki's.
- If someone asks to bring Sidra or CGS work in, stop and ask the owner.
