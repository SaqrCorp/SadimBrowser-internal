# Evaluation

Written 2026-12-09; section 9 (E1 to E5) added the same day, after the owner
clarified that D-MoE means dynamic experts (O16 in `docs/ROADMAP.md`). Only
E0's CPU checks have run (`docs/E0.md`). This file fixes what we measure
before any run, so results cannot pick their own metric afterwards.
Three questions, each with its metric and how it is reported.

## 1. Rules for every comparison

- Same data, same order, same token count, same schedule, same tokenizer.
- Report the measured average active parameters per token, not the target.
- Report the seed-to-seed spread where we have two seeds, and call a
  difference real only when it is larger than that spread.
- Held-out shards never appear in training. FLORES+ is used only for
  evaluation (CC BY-SA 4.0, gated with automatic approval;
  [dataset card](https://huggingface.co/datasets/openlanguagedata/flores_plus)).
- Every table names the commit, the config and the checkpoint step.

## 2. Quality per active parameter

**Metric:** held-out cross-entropy (nats per token) against measured average
active parameters per token. All Phase 1 models share one tokenizer, so loss
per token is comparable. For comparisons across tokenizers, report bits per
byte.

**The static frontier.** Train static top-k at k = 2, 3 and 4
(`docs/ROADMAP.md`, E1). Join their points (loss against active
parameters) with straight lines. For a D-MoE model at measured active
parameters a, its gap is:

```
gap = loss(D-MoE) - frontier(a)
```

A negative gap larger than the seed spread means D-MoE gives more quality per
active parameter than choosing a fixed k. A gap inside the spread is "no
difference", and we say so.

**Splits:** report the loss on the whole held-out set and separately on
English, MSA Arabic and Egyptian Arabic.

**Phase 2 adds:** the Zaki evaluation tasks named in ZakiPipeline
`docs/ROADMAP.md` v0.4 (the FineWeb ablation tasks and the FineTasks Arabic
set), against the parent checkpoint continued dense on the same tokens. Any
non-commercial set among them follows section 6.

## 3. Arabic and English routing

For every token in the held-out shards and in FLORES+ dev (`arb_Arab`,
`arz_Arab`, `eng_Latn`):

| Measure | Definition | Why |
| --- | --- | --- |
| Real experts per token | Count of non-null experts picked, per layer | The core D-MoE quantity |
| By language | Mean of the above for English, MSA and Egyptian | Do Arabic tokens get more or fewer experts? |
| By token type | Arabic letters, Latin letters, digits, punctuation, whitespace; word start against continuation; frequency bucket | Ada-K found content words get more experts ([Ada-K](https://arxiv.org/abs/2410.10456)) |
| By layer | The above per layer | Earlier work finds lower layers want more experts ([Huang et al.](https://arxiv.org/abs/2403.07652)) and middle layers more ([Ada-K](https://arxiv.org/abs/2410.10456)); we report which holds here |
| Zero-expert rate | Share of tokens that use no real expert in a layer | Shows how far the router skips computation |
| Per byte | Real experts summed over a token's layers, divided by the token's UTF-8 bytes, by language | The tokenizer splits Arabic and English at different rates, so per-token counts alone can mislead |
| Cross-language overlap | For each FLORES+ sentence pair, the similarity of the two sentences' expert-usage distributions per layer | Bandarkar et al. find routing aligns across languages in middle layers ([arXiv 2510.04694](https://arxiv.org/abs/2510.04694)) |
| Language-exclusive experts | Experts used mostly by one language, per layer | Chen et al. find low-resource languages use language-exclusive experts ([arXiv 2601.14050](https://arxiv.org/abs/2601.14050)) |
| Routing collapse | Entropy of expert usage per language per layer; flag a layer where Arabic's entropy is far below English's | Bar Joseph et al. find deep-layer collapse for Hebrew ([arXiv 2605.17598](https://arxiv.org/abs/2605.17598)) |

The exact similarity measure (cosine or Jensen-Shannon over expert-usage
distributions) is chosen in E0 and then kept fixed.

Report the same table for static top-3 and for the random-k control (both
from E1), so differences come from the router's decision and not from MoE
alone or from varying k at random.

## 4. Compute saved

Two numbers, never one without the other:

1. **Analytic FLOPs per token**, from the measured real experts per token in
   each layer and the formulas in `docs/ARCHITECTURE.md` section 5. This is
   what the model needs.
2. **Measured throughput** (tokens per second, training and inference) on a T4
   with our dispatch that skips null experts. This is what the hardware gives.
   Loop dispatch has fixed costs per expert, so the measured saving will be
   smaller than the analytic one.

The stock `transformers` path computes null experts as zero-weight experts
(`docs/ARCHITECTURE.md` section 3), so a model loaded there saves nothing.
Every claim of compute saved names which path it was measured on.

## 5. Health checks on every run

- Maximum expert load over mean load, per layer.
- Average real experts per token against the target, per layer (budget
  error), and the budget multiplier λ_l or bias per layer over training.
- Dead experts: real experts that received no token in the last 10% of
  training.
- For capped routers (D2, top-p): the share of token and layer pairs where the
  cap binds.
- The correlation between a token's real experts and its training-data
  frequency bucket, to see whether the decision reduces to frequency.
- Router z-loss and the size of the largest router logit.
- fp16 overflow count from the loss scaler.

## 6. Non-commercial test sets: internal only

Owner decision, 2026-12-09. ArabicMMLU
([MBZUAI/ArabicMMLU](https://huggingface.co/datasets/MBZUAI/ArabicMMLU)) and
MadinahQA ([MBZUAI/MadinahQA](https://huggingface.co/datasets/MBZUAI/MadinahQA))
are licensed CC BY-NC 4.0 (the Hub's licence tag on both, checked
2026-12-09).

- Run them internally, as evaluation only. Never train on them.
- Keep their scores in a separate internal table (section 7), never mixed into
  the public tables.
- Leave them out of every public report, paper, model card, post and TRC
  write-up until a legal reading says otherwise.
- The same holds for any other non-commercial set we add.

## 7. Report template

Public table (only sets whose licence allows public reporting):

| Model | Active params (measured) | Held-out loss (all / EN / MSA / EGY) | Gap to frontier | Real experts per token (EN / MSA / EGY) | Analytic FLOPs saved | Measured speed |
| --- | --- | --- | --- | --- | --- | --- |
| T-dense | | | n/a | n/a | n/a | |
| T-moe top-2 | | | 0 | 2 | | |
| T-moe top-3 (2 seeds) | | | 0 | 3 | | |
| T-moe top-4 | | | 0 | 4 | | |
| T-moe random-k (E1 control) | | | | | | |
| T-dmoe D1, average 3 (2 seeds) | | | | | | |
| T-dmoe D2, average 3 (E2) | | | | | | |
| T-dmoe top-p, average 3 (E2) | | | | | | |

Internal table (never published; see section 6):

| Model | ArabicMMLU | MadinahQA |
| --- | --- | --- |
| Parent (Phase 2) | | |
| D-MoE (Phase 2) | | |

## 8. E0 pre-registration

Written 2026-12-09, before any E0 measurement run (CPU or T4). The thresholds
below do not change after results are seen. Development smoke checks of the
export code ran on random-initialised micro models while the code was being
written, before this section; they are logged in `results/e0_runs.csv` as
run `e0-dev-smoke-20261209` and are not E0 results.

**Hypothesis H-E0** (from `docs/ROADMAP.md`, E0): on one Colab T4, the harness
trains T-moe top-4 at no less than half the tokens per hour of T-dense.

- Setup: fp16 autocast with a dynamic loss scaler, PyTorch SDPA, context
  2,048, the same micro-batch, gradient accumulation, tokens, seed and
  learning-rate schedule for both models, loop dispatch from
  `dmoe/moe.py`. One run per model, in the same Colab session.
- Tokens per hour: tokens in the measured steps divided by their wall time
  (CUDA synchronised at each step boundary), times 3,600. The first 5 steps of
  each run are left out (allocator and kernel warm-up). Checkpoint saves are
  outside the timed steps.
- Ratio r = tokens per hour (T-moe top-4) / tokens per hour (T-dense).
  **Pass: r >= 0.50. Fail: r < 0.50.** If 0.45 <= r < 0.55, run both models
  twice more in the same session and use the median of three for each.
- If the session's GPU is not a T4, the row is logged with its GPU name and
  does not test H-E0.

**Also reported, no threshold:** effective TFLOPS (tokens per second times the
analytic training FLOPs per token from `dmoe/flops.py`, the formula of
`docs/ARCHITECTURE.md` section 5, divided by 10^12); peak memory
(`torch.cuda.max_memory_allocated`); the fp16 overflow count; T-dmoe M = 8
tokens per hour and its measured real experts per token.

**Export tolerance.** Our forward pass against stock `transformers` on the
exported file (`dmoe/export.py`), same token ids, logits compared:

| Precision | Routing agreement (share of layer and token pairs with the same K experts) | Max absolute logit difference |
| --- | --- | --- |
| fp32 (CPU or GPU) | 100% | <= 1e-4 over all tokens |
| fp16 (T4), router in fp32 on both sides (amended 2026-12-09, decision O14) | >= 99.9% | <= 5e-2 over tokens routed the same in every layer; the overall maximum is reported too |
| fp16 (T4), stock router in fp16 | reported, no threshold | reported, no threshold |

Why these numbers: in fp32 both paths do the same operations in nearly the
same order, so differences come from summation order alone (about 1e-6 at
logit sizes near 10). fp16 has a relative step of about 1e-3, so a logit near
10 moves in steps of about 0.008; a few steps over 8 layers stays under 0.05.
Our router runs in fp32 and the stock router in fp16, so a near-tie between
two experts can flip; such tokens are counted in routing agreement and
reported, not hidden. The fp16 check runs on the T-moe top-4 and T-dmoe M = 8
models after their E0 steps (trained, not only random weights).

**Amendment, 2026-12-09 (owner decision O14).** The router stays in fp32 at
inference, weights and math, with the rest of the model in fp16. So the fp16
check above compares against stock `transformers` with its router weights and
router math in fp32 (`compare_with_stock(..., router="fp32")` in
`dmoe/export.py`), and the exported file stores router weights in fp32. The
thresholds do not move: routing agreement >= 99.9% and <= 5e-2 over
identically routed tokens. What changed is the reference: before, it was the
stock router in fp16. That comparison still runs and is reported as
`fp16-stock-router` with no threshold. This amendment was made before the T4
run, but after the CPU fp16 rows (informational, stock router in fp16:
99.61% and 99.76%) had been seen; those rows are why O14 was asked. It was
written before the first CPU rows with the fp32 stock router (stamp
`20261209T1814`: 99.85% and 99.88%, informational) were run.

**CPU checks** (results logged with `hardware = cpu`; they test the harness,
not H-E0, because CPU speed says nothing about a T4):

| Check | Pass rule |
| --- | --- |
| Gradient flow | Every parameter has a finite gradient after one step; every parameter except experts that received no token has a non-zero gradient |
| Overfit one batch | Language-model loss on one fixed micro batch falls below 0.5 nats within 300 steps |
| Resume after a kill | A run killed with SIGKILL after a checkpoint and resumed gives the same per-step losses as an uninterrupted run, bit for bit (fp32, CPU) |
| fp16 path | With CPU fp16 autocast, an overflowing loss scale makes the scaler skip the step and halve the scale, and training continues with finite loss |
| Export | fp32 row of the table above |

**Routing similarity measure** (section 3, fixed here): Jensen-Shannon
divergence, base 2, between two expert-usage distributions over the N + M
experts of a layer. It is symmetric, bounded in [0, 1] and defined when an
expert is unused on one side, which cosine similarity of counts handles less
clearly.

### What this teaches

A threshold chosen after seeing the numbers can always be moved to make the
result pass. Writing it down first, with the measurement method, turns "it
seems fast enough" into a test that can fail. The same goes for numeric
tolerances: a parity test needs a bound set from what the arithmetic can
produce (fp32 or fp16 rounding), not from what the code happened to output.

## 9. E1 to E5 pre-registration

Written 2026-12-09, before any E1 to E5 run and before any training run on a
GPU or TPU. The rules below do not change after results are seen. The owner
approved the margin δ below on 2026-12-09 (O21 (a) in `docs/ROADMAP.md`), and
the E1 comparison: D1 first (O18) at an average of 3 real experts of 16
against static top-3 (O19), its budget held by a training-only loss term
(O20). Only η (V1) is still to be recorded, before E1 starts.

### 9.1 Shared definitions

- **Loss.** Held-out cross-entropy in nats per token at the final step, on the
  whole held-out set (English, MSA and Egyptian shards together), with the
  Zaki tokenizer. Every hypothesis is decided on this number; the
  per-language losses are reported beside it with no threshold, except H-E5b.
- **Two seeds.** Static top-3 and D1 each run with two seeds. Their reported
  loss is the mean of the two.
- **Seed spread s.** The larger of |L(seed 1) − L(seed 2)| for static top-3
  and for D1.
- **Margin δ = max(2s, 0.005)** (O21, decided 2026-12-09). A difference smaller than δ is "no
  difference" and is reported as such. 0.005 nats is a floor so that two
  seeds that happen to agree closely do not make every difference "real".
- **Measured average k.** Real experts per token on the held-out set,
  averaged over tokens and then over layers. Reported per layer too.

### 9.2 Validity conditions

A run that breaks one of these does not test any hypothesis. It is logged in
`results/` with the reason, and may be repeated once.

- **V1, budget (D1, D2 and top-p):** measured average k in [2.95, 3.05], and
  every layer in [2.8, 3.2]. The random-k control meets this by construction.
  D1's multiplier step η is chosen on micro models before E1, as the smallest
  value whose budget error over the last 10% of a 2,000-step micro run is
  under 0.05, and recorded here before E1 starts (`[CONFIRM 2026-12-09]`).
  Budget error: over the last 10% of steps, the largest of the per-layer
  distances |mean k̄_l − target|, where k̄_l is layer l's mean real experts
  per token in one optimizer step (`scripts/budget_eta_sweep.py`, on
  `micro-d1`, target 2 of K = 4). **η: not recorded.** A development sweep
  on 2026-12-10 found no η from 0.0003 to 0.3 under 0.05 (`docs/E0.md`
  section 5); the controller or this rule needs an owner decision before E1.
- **V2, data:** the same tokens, order, schedule and tokenizer for every run
  in a comparison; never the E0 stand-in tokenizer (O13); held-out shards
  unseen in training.
- **V3, completion:** 1B tokens, with no non-finite loss after step 1,000
  other than steps the fp16 scaler skipped.
- **V4, hardware:** every run in one comparison on the same hardware type (all
  T4 or all TPU), because a TPU port drops tokens over capacity (E0b).

### 9.3 Hypotheses and rules

L_x is the loss of model x as defined above. "top-k" is static top-k, "D1" the
null-expert design with a budget multiplier, "rand" the random-k control
(`docs/ROADMAP.md`, E1; `docs/ARCHITECTURE.md` section 3).

| Id | Claim | Pass | Fail | Otherwise |
| --- | --- | --- | --- | --- |
| H-E1a | D1 beats static top-3 at matched compute | L_top3 − L_D1 >= max(δ, 0.25 · (L_top3 − L_top4)) | L_top3 − L_D1 < δ | "Small gain": reported, does not pass. If L_top3 − L_top4 < δ the frontier is flat at this scale: H-E1a is judged on δ alone and flagged |
| H-E1b | The gain comes from the content-dependent decision | L_rand − L_D1 >= δ | L_rand − L_D1 < δ | |
| H-E1c | D1 at 3 matches static top-4 | L_D1 <= L_top4 + δ | L_D1 > L_top4 + δ | |
| H-E1d | Sanity: MoE beats dense at this scale | L_dense − L_top4 >= δ | L_dense − L_top4 < δ | |
| H-E2 | D2 beats D1 at the same budget | L_D1 − L_D2 >= δ | L_D1 − L_D2 < δ | Top-p is compared with D1 by the same rule and reported, with no hypothesis |
| H-E3 | A global budget beats a per-layer budget | L_D1 − L_global >= δ | L_D1 − L_global < δ | E3's other runs are compared with D1 by the same rule and reported |
| H-E4 | Arabic (MSA) tokens take more real experts than English in early and late layers, about the same in middle layers | See below | See below | |
| H-E5a | A model grown from 8 to 16 experts ends level with D1 | L_grown − L_D1 <= δ | L_grown − L_D1 > δ | |
| H-E5b | Pruning to 12 of 16 experts costs little, and no more for Arabic | L_pruned − L_D1 < 0.5 · (L_top2 − L_top3), and the MSA loss rise is at most the English loss rise plus δ, both with no retraining | Either part fails | The same after 50M tokens of retraining is reported, with no threshold |

**H-E4 rule.** On FLORES+ dev (`arb_Arab`, `eng_Latn`) with D1 from E1, for
each layer group of the 8 layers (early: 1 and 2, middle: 4 and 5, late: 7
and 8), compute mean real experts per token for MSA minus English. The 95%
interval comes from 10,000 bootstrap resamples of sentences. **Pass:** the
interval is above 0 in both the early and the late group, and in the middle
group it contains 0 or the difference is under 0.25 experts. **Fail:**
anything else; the signs and sizes are reported either way. Egyptian
(`arz_Arab`), per-byte counts and the token-type table are reported with no
threshold.

**Compute saved.** If H-E1c passes, the claim is "the quality of static top-4
at three quarters of its expert FLOPs", reported as analytic FLOPs (about 9.6%
fewer forward FLOPs per token, estimate from `docs/ARCHITECTURE.md` section 5)
and as measured throughput, each naming its path (section 4).

### What this teaches

A variable number of experts can help for a reason that has nothing to do
with the router's judgement: varying k is itself a kind of regularisation.
Only a control that varies k the same way at random can tell the two apart.
And "matched compute" has to be measured, not assumed: a budget that drifts
by half an expert changes compute by about 5% at this size (estimate), as
much as the effect being measured.

## 10. Written budgets (proposed 2026-12-10, `[CONFIRM 2026-12-10]`)

`SAQR_AGENT_INSTRUCTIONS.md` §1.6 (owner, 2026-12-10) asks every product
for written speed, size and error budgets, checked before it ships, and for
a named leader to measure against. For a research model the "release" is a
published result or an exported checkpoint. Nothing below is pre-registered
until the owner accepts it (O23 in `docs/ROADMAP.md`); every number is a
proposal, and the ones already fixed elsewhere say where.

**What D-MoE is measured against.** In Phase 1, the static top-2, top-3
and top-4 frontier and the random-k control at matched measured compute
(sections 2 and 9). In Phase 2, the parent Zaki model continued dense, and
open models of about its size measured in the same harness on the same
tasks: LFM2-350M (open licence, Arabic in its training), SmolLM2-135M and
SmolLM2-360M for English, with Hala-350M as an internal-only point because
its licence is non-commercial (`docs/RESEARCH.md` section 7a). No small model
has published Arabic scores we could compare with, so no gap can be stated
until those runs exist.

| Kind | Budget | Applies to | Why this number |
| --- | --- | --- | --- |
| Speed | T-moe top-4 tokens per hour >= 0.50 of T-dense on one T4 | E0 | Already H-E0 (section 8) |
| Speed | D1 and random-k tokens per hour >= 0.90 of static top-3 on the same T4 | E1 runs | Same expert FLOPs; the 32-row router and the budget update should cost little (hypothesis). Below this, the dispatch, not the routing, is what E1 would measure |
| Speed | Measured inference tokens per second with null experts skipped, reported next to analytic FLOPs | Any claim of compute saved | Already section 4; a claim without both is not made |
| Size | Total parameters within 0.1% of `docs/ARCHITECTURE.md` section 5 (97.6M for the T MoE models) | Every T preset | Already checked by `tests/test_flops.py` |
| Size | Peak T4 memory <= 14 GB of 16 at the chosen micro-batch | Every T4 run | 2 GB of headroom for fragmentation; above it the run falls back to micro-batch 2 (E0) |
| Size | Checkpoint <= 1.2 GB for T MoE models | Every run | Measured 1.17 GB (`docs/E0.md` section 3.5); keeps one E1 run's last 2 checkpoints under 2.5 GB of the 100 GB private quota |
| Errors | Export: routing agreement 100% and <= 1e-4 in fp32; >= 99.9% and <= 5e-2 in fp16 with an fp32 router | Every exported file | Already section 8 |
| Errors | Budget: average k in [2.95, 3.05], each layer in [2.8, 3.2] | D1 in E1 | Already V1 (section 9.2) |
| Errors | Zero-real-expert rate <= 5% per layer over the last 10% of steps | D1 | Polarised routing sends most tokens to no real expert (arXiv 2601.15370 reports over 60% at its sparsest setting); 5% is a proposal |
| Errors | fp16 steps skipped by the scaler <= 1% after step 1,000 | Every T4 run | V3 already rules out non-finite loss; this bounds how often the scaler intervenes (proposal) |
| Errors | Dead experts: none over the last 10% of steps | Every MoE run | A dead expert is lost capacity; section 5 already logs it |

A run that breaks a speed or size budget is logged and fixed before the
comparison it belongs to; a run that breaks an error budget does not count
toward any hypothesis, as with section 9.2.
