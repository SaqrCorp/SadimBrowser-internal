---
name: nc-eval-sets-internal
description: ArabicMMLU and MadinahQA (CC BY-NC 4.0) are run internally only; their scores never appear in public.
---

**Rule.** ArabicMMLU and MadinahQA scores are written to `results/internal/`
and kept out of the model card, public reports, charts, the published Arabic
mean and any leaderboard submission, until a legal reading says otherwise
(owner decision D10, 2026-12-09, `docs/ROADMAP.md`).

**Why.** Both are licensed CC BY-NC 4.0 (Hub licence tags of
`MBZUAI/ArabicMMLU` and `MBZUAI/MadinahQA`, checked 2026-12-09). Zaki is a
company model, and publishing scores on them may count as commercial use.
OALL v2 includes both, so submitting Zaki there publishes them too.

**How to apply.**
- The card, report and release builders never read `results/internal/`.
- The public Arabic mean uses only the other OALL v2 tasks and the dialect
  sets (`docs/ROADMAP.md`, "How we will know").
- OALL submission is `[CONFIRM]` against the legal reading.
- Never train on either set.
