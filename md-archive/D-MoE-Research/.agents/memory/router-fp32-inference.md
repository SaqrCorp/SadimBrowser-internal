---
name: router-fp32-inference
description: The MoE router stays in fp32 at inference (weights and math) even when the rest runs in fp16; exports store router weights in fp32 and the fp16 export check compares against an fp32 stock router, with the 99.9% threshold unchanged.
---

**Rule.** Owner decision O14, 2026-12-09:

- The router's weights and its matmul, softmax and top-K run in fp32 at
  training and at inference. The rest of the model may run in fp16.
- `dmoe/export.py` writes `mlp.gate.weight` in fp32 whatever the export
  dtype, and records the rule in `dmoe_export.json`
  (`inference_router_precision`).
- The pre-registered fp16 export check (`docs/EVAL.md` section 8, amendment)
  compares with stock `transformers` whose router runs in fp32
  (`compare_with_stock(..., router="fp32")`). Pass: routing agreement
  >= 99.9% and <= 5e-2 over identically routed tokens. The stock all-fp16
  router is still compared (`router="native"`) and reported with no
  threshold.

**Why.** Top-K is a hard choice: an fp16 rounding error in a router logit can
swap which expert wins (Switch Transformer's selective precision). On CPU,
the stock fp16 router agreed with ours on 99.61% and 99.76% of layer and
token pairs on the T models. With an fp32 router on both sides it was 99.85%
and 99.88% (`e0-cpu-export-<model>-20261209T1814-fp16`), still below 99.9%,
because fp16 hidden states differ slightly between our code and stock code;
a micro model agreed 100% (`e0-dev-o14-o15-smoke-20261209`).

**How to apply.**

- Never cast router weights to fp16 or bf16 in an export, a training loop or
  an inference path. `.half()` on a model converts them; restore them after.
- Never move the 99.9% threshold. If the fp32-router check fails, report a
  fail.
- A release card says the router must run in fp32 and names the stock
  all-fp16 agreement from the `fp16-stock-router` row.
