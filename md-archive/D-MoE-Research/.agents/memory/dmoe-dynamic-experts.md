---
name: dmoe-dynamic-experts
description: D-MoE means dynamic experts, the model deciding its own expert computation per token instead of a fixed top-k; H-Net's dynamic chunking is the inspiration only, never the design; designs come from the dynamic-MoE literature.
---

**Rule.** Owner decision O16, 2026-12-09:

- D-MoE is dynamic mixture of experts. Inspired by H-Net's dynamic chunking
  (the model decides its own chunk boundaries instead of a fixed tokenizer),
  D-MoE lets the model decide its own expert computation per token instead of
  a fixed top-k and a fixed expert setup.
- H-Net ([arXiv 2507.07955](https://arxiv.org/abs/2507.07955)) is cited once
  as the inspiration. D-MoE is not "H-Net's mechanisms applied to MoE". Its
  routing module, ratio loss and straight-through estimator are never the
  default design; they may appear only as options, labelled as coming from
  H-Net (`docs/ARCHITECTURE.md` section 3.4).
- The core meaning is per-token compute: the number of real experts a token
  uses is learned and content-dependent, under a budget on the average.
  Whether "dynamic" also covers the expert set (experts added, split, merged
  or pruned) was decided as O17 (a) on 2026-12-09: the expert set stays
  fixed in E1 to E3 and is tested only in E5, after the per-token design
  settles.

**Why.** The owner corrected an earlier framing on 2026-12-09: the idea of
dynamic MoE came from H-Net's idea of dynamic chunking. The idea is a learned decision in place of a fixed rule, not H-Net's architecture.
Designing from the MoE literature (null or zero-computation experts,
threshold and ReLU routers, adaptive expert counts, expert growth and
pruning) keeps the comparison with static top-k clean and the export path to
stock Qwen3MoE open.

**How to apply.**

- In `docs/VISION.md`, describe D-MoE in the owner's terms and cite H-Net once,
  as the inspiration.
- Do not describe D-MoE as a byte-level, hierarchical or chunking model, and
  do not drop the tokenizer.
- Every new D-MoE design states its per-token decision, its budget, its
  balancing, how gradients reach the discrete choice, static-shape needs and
  export (`docs/ARCHITECTURE.md` section 2).
- Judge D-MoE against static top-k at the same measured average compute and
  against a random-k control (`docs/EVAL.md` section 9).
