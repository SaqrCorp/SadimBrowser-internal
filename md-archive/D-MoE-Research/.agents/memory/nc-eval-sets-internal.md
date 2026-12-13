---
name: nc-eval-sets-internal
description: ArabicMMLU and MadinahQA (CC BY-NC 4.0) are run internally only; their scores stay in a separate internal table and out of every public report.
---

**Rule.** Owner decision, 2026-12-09: ArabicMMLU and MadinahQA, both CC BY-NC
4.0 (Hub licence tags on MBZUAI/ArabicMMLU and MBZUAI/MadinahQA), are run
internally as evaluation only. Their scores live in the internal table in
`docs/EVAL.md` section 7 and are left out of every public report, paper, model
card, post and TRC write-up until a legal reading says otherwise.

**Why.** Saqr Tech is a company and its reports support its products. Whether
publishing scores on a non-commercial set counts as commercial use has not been
read by a lawyer, so the safe default is to keep them inside.

**How to apply.**

- Never train on these sets.
- Never put their scores in a public table, chart or average (for example an
  OALL-style mean that includes them).
- Apply the same rule to any other non-commercial evaluation set we add, and
  record it in `docs/EVAL.md` section 6.
- When a legal reading arrives, update this note and `docs/EVAL.md` together.
