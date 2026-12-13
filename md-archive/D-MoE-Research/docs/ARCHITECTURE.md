# Architecture: design options and the one to try first

Written 2026-12-09; sections 2 and 3 rewritten the same day after the owner
clarified that D-MoE means dynamic experts (O16 in `docs/ROADMAP.md`,
`docs/VISION.md` section 1). The null-expert design (D1 below, without its
budget term) and the tiny models are built in `dmoe/` for E0 (`docs/E0.md`);
everything else here is design. Sources are in `docs/RESEARCH.md`. Labels as in
`docs/VISION.md`: **verified**, **reported**, **hypothesis**; parameter and
FLOP counts are our own estimates (section 5).

## 1. The base block

Every model in this plan uses the Qwen3 dense layout that Zaki v1 adopts
(ZakiPipeline decision D4, `docs/ARCHITECTURE.md` section 4 on `main`): pre-norm RMSNorm, grouped-query attention
with QK-norm and RoPE, SwiGLU feed-forward, tied embeddings, the 32,768-entry
Zaki tokenizer (D5) and 2,048 tokens of context (D8). Zaki does not fix the
RoPE base or the RMSNorm epsilon yet; `dmoe/config.py` assumes Qwen3's
defaults, 1,000,000 and 1e-6 (assumption, 2026-12-09). E0 uses a stand-in
tokenizer of the same size; E1 onward uses the Zaki tokenizer (O13 in
`docs/ROADMAP.md`, decided 2026-12-09).

D-MoE changes one thing: the SwiGLU feed-forward block becomes a set of
experts with a router that decides how much expert computation each token
gets. Attention, norms, embeddings and the tokenizer stay as they are, so a
dense Zaki checkpoint can be converted (`docs/ROADMAP.md`, E6).

## 2. What has to be decided, and the design space

Notation for one MoE layer: x in R^d is a token's hidden state, E_1 ... E_N
are N real SwiGLU experts of width f, W_r is the router. A design must say:

1. **The per-token decision**: how the router picks the set R(x) of real
   experts, with k(x) = |R(x)| free to vary per token (`docs/VISION.md` 1.1).
2. **The budget**: what holds the average E[k] at a target k_target, so that
   D-MoE can be compared with static top-k at the same average compute.
3. **Balance**: what keeps real experts evenly used.
4. **Gradients**: how training signal reaches a discrete choice.
5. **Static shapes**: whether a TPU (XLA) can run it without recompiling.
6. **Export**: whether the file loads in stock `Qwen3MoeForCausalLM`.

The options from the literature, read 2026-12-09:

| Option | How k varies per token | Budget on E[k] | Causal | Stock Qwen3MoE | Static shapes | Source |
| --- | --- | --- | --- | --- | --- | --- |
| Null (zero-computation) experts in top-K | A slot taken by a null expert runs nothing, so k is 0 to K | Even balance over N + M experts sets the null share; or a selection bias on experts updated each step | Yes | Yes for the loss-based budget (nulls exported as zero-weight experts, verified in E0); no for a selection bias | Yes: K slots per token | [AdaMoE](https://arxiv.org/abs/2406.13233), [MoE++](https://arxiv.org/abs/2410.07348), [LongCat-Flash](https://arxiv.org/abs/2509.01322) |
| ReLU router with an adaptive L1 penalty | Every expert with a positive gate runs, 0 to N | L1 weight adapted each step toward a target sparsity | Yes | No | Needs a cap K_max | [ReMoE](https://arxiv.org/abs/2412.14711) |
| Top-p (cumulative threshold) | Experts added in score order until their probability passes p, 1 to N | Not by itself: p sets confidence, not compute | Yes | No | Needs a cap | [Huang et al.](https://arxiv.org/abs/2403.07652), [XMoE](https://arxiv.org/abs/2403.18926) |
| Top-any gate with per-expert thresholds | Sigmoid score above a trainable threshold, 0 to N | None stated | Yes | No | Needs a cap | [DynMoE](https://arxiv.org/abs/2405.14297) |
| Norm-predicting router, threshold tau | Experts whose predicted output norm is at least tau times the largest | tau set after training | Yes | No | Needs a cap | [D2DMoE](https://arxiv.org/abs/2310.04361) |
| Learned allocator (RL) | A small policy picks k in a frozen MoE | Reward term | Yes | No | Yes | [Ada-K](https://arxiv.org/abs/2410.10456) |
| Expert choice | Each expert picks its top tokens in the batch | Capacity | No: depends on later tokens | No | Yes | [Zhou et al.](https://arxiv.org/abs/2202.09368), [Wang et al. 5.2](https://arxiv.org/abs/2408.15664) |
| Mixture-of-Depths | A block runs or is skipped per token | Capacity per sequence | Needs an auxiliary predictor | No | Yes | [Raposo et al.](https://arxiv.org/abs/2404.02258) |
| Changing the expert set | Experts added, split, merged or pruned during or after training | Not a per-token budget | Yes | Yes once the set is final | One recompile per change | [DynMoE](https://arxiv.org/abs/2405.14297), [EvoMoE](https://arxiv.org/abs/2112.14397), [Lifelong-MoE](https://arxiv.org/abs/2305.12281), [Expert Upcycling](https://arxiv.org/abs/2604.19835), [MC-SMoE](https://arxiv.org/abs/2310.01334), [Lu et al.](https://arxiv.org/abs/2402.14800) |

Load balancing is a separate axis:

| Balancing | Effect | Stock Qwen3MoE export | Source |
| --- | --- | --- | --- |
| Auxiliary loss, global batch | Gradient pushes toward even use; global-batch statistics let experts specialise | Yes (training only) | [Switch](https://arxiv.org/abs/2101.03961), [Qiu et al.](https://arxiv.org/abs/2501.11873) |
| Loss-free bias | A per-expert bias on scores before top-k, nudged after each batch | No: the Qwen3MoE router has no bias ([modeling_qwen3_moe.py](https://raw.githubusercontent.com/huggingface/transformers/main/src/transformers/models/qwen3_moe/modeling_qwen3_moe.py)) | [Wang et al.](https://arxiv.org/abs/2408.15664), [DeepSeek-V3](https://arxiv.org/abs/2412.19437) |

Three candidate designs follow. D1 and D2 make compute per token dynamic; D3
makes the expert set dynamic and sits on top of either.

## 3. Candidate designs

The per-expert cost used below, for the tiny models (d = 512, f = 384): one
SwiGLU expert costs 2 · 3 · d · f = 1,179,648 forward FLOPs per token per
layer, 9.44M over 8 layers, about 9.6% of a T-moe top-4 forward pass
(computed; section 5).

### 3.1 D1: null-expert slots with a budget multiplier (first, O18 decided)

Token-choice top-K over N real experts plus M null experts, which output zero
and cost nothing. This is E0's option A with one added term that holds the
average at a target.

```text
s(x)  = softmax(W_r x)                    in R^(N+M), computed in fp32
T(x)  = TopK(s(x), K)                     K slots per token
R(x)  = T(x) ∩ {1..N}                     real experts picked
k(x)  = |R(x)|                            0 <= k(x) <= K
w_i   = s_i(x) / Σ_{j in T(x)} s_j(x)     renormalised over all K picks, nulls included
y     = Σ_{i in R(x)} w_i · E_i(x)

m(x)  = Σ_{i <= N} s_i(x)                 router mass on real experts
L     = L_LM + β·L_bal + γ·L_z + λ_l · mean_t m(x_t)
λ_l  <- λ_l + η · (kbar_l − k_target)     once per optimizer step, per layer l
```

kbar_l is the measured mean of k over the global batch in layer l. λ_l is a
Lagrange multiplier updated by dual ascent: when a layer uses more real
experts than the target, λ_l grows and pushes router mass toward null
experts; when it uses fewer, λ_l falls below zero and pulls mass back. λ_l
starts at 0 and is not a parameter.

- **Compute per token**: 6·d·f·k(x) + 2·d·(N + M) forward FLOPs per layer. With
  N = 16, M = 16, K = 6 the router adds 32,768 FLOPs per layer, under 0.3%
  of the forward pass (computed).
- **Budget**: the multiplier holds kbar_l near k_target in every layer. Without
  it, even balance over N + M gives a null share of M / (N + M) of slots, so
  M = 16, K = 6 already targets 6 · 16 / 32 = 3 real experts. E0 saw that
  this drifts: 4.57 real experts per token against a target of 4 after 30
  CPU steps (verified, `docs/E0.md` section 4). The multiplier is what makes
  "matched active compute" in E1 hold by construction (hypothesis).
  ReMoE adapts a penalty weight the same way, multiplicatively, with
  λ_0 = 1e-8 and α = 1.2 (reported); we use an additive update so λ can
  change sign. η is set on micro models before E1 and fixed in
  `docs/EVAL.md` section 9 (`[CONFIRM 2026-12-09]`).
- **Balance**: Switch auxiliary loss over all N + M experts with global-batch
  counts, and router z-loss, as built in E0 (`dmoe/moe.py`).
- **Gradients**: no estimator is needed. The language-model loss reaches the
  router through w_i of the picked experts; a picked null expert enters the
  denominator, so it also gets gradient. The top-K choice itself is not
  differentiated, as in every top-k MoE. The budget term is differentiable
  in s(x).
- **Static shapes**: K slots per token, so a TPU port sizes one buffer per real
  expert with a capacity factor; null experts need none (`docs/ROADMAP.md`,
  E0b).
- **Export**: λ is training-only, so the exported file is a stock Qwen3MoE file
  with N + M experts, null ones as zero weights (verified in fp32 for the
  M = 8 preset, `docs/E0.md` section 4). Stock code computes the zero
  experts, so the saving needs our own inference path.
- **Failure modes** (hypotheses to watch, each with a health metric in
  `docs/EVAL.md` section 5):
  - Null picks used as an output scale rather than a compute decision: a
    null slot shrinks the weights of the real experts beside it.
  - λ oscillates. ReMoE reports oscillation at α = 1.5 (reported). Log λ_l.
  - A layer collapses to k near 0 or near K. Per-layer multipliers prevent a
    global average from hiding it.
  - fp16 near-ties flip which slots are null. E0 measured 99.61% to 99.88%
    routing agreement against stock code on CPU (verified); the router stays
    in fp32 (O14).
  - k(x) tracks token frequency only (punctuation low, rare words high), which
    a cheaper rule could match. E1's random-k control and E4's token-type
    table test this.

A variant for E3 replaces the multiplier with a selection bias on the null
experts, updated each step, as LongCat-Flash does for its experts (reported:
its bias changes only which experts are selected, not the gate weights). It
does not fit a stock Qwen3MoE file, whose router has no bias (O7), so it is
measured and reported only: the budget stays a training-only loss term (O20,
decided 2026-12-09).

### 3.2 D2: ReLU router with an adaptive sparsity penalty (second)

No null experts and no top-K. Every expert whose gate is positive runs.

```text
g(x)   = ReLU(W_r x)                       in R^N, fp32
R(x)   = { i : g_i(x) > 0 }                capped to the K_max largest on T4 and TPU
y      = Σ_{i in R(x)} g_i(x) · E_i(x)

f_l,i  = (N / (k_target · T)) · Σ_t 1[g_i(x_t) > 0]
L_reg  = (1 / (L · T)) · Σ_l Σ_t Σ_i f_l,i · g_i(x_t)
L      = L_LM + λ · L_reg
λ     <- λ · α^sign(S_target − S),  S = share of zero gates, S_target = 1 − k_target / N
```

This is ReMoE's router and its load-balanced L1 term (verified against the
paper's equations; reported results).

- **Compute per token**: 6·d·f·k(x) + 2·d·N per layer, with k(x) from 0 to
  N, or to K_max with the cap.
- **Budget**: λ adapts toward a target sparsity. ReMoE holds the target only on
  average over the batch (reported); per-token k is unbounded without a cap.
  ReMoE reports a short dense warm-up (about 100 steps, all experts active)
  before sparsity sets in (reported).
- **Balance**: built into L_reg through f_l,i, which ReMoE notes has the form
  of the Switch loss (reported).
- **Gradients**: the gate is differentiable wherever it is positive, so the
  expert weight and the decision share one path. A gate at zero gets no
  gradient from the language-model loss, and the penalty only pushes gates
  down, so an expert whose gate stays at zero can die (hypothesis).
- **Static shapes**: needs the K_max cap and per-expert capacity; the share of
  gates cut by the cap is logged.
- **Export**: not a stock Qwen3MoE file. It needs our own model class.
- **Failure modes**: dead gates; memory spikes from tokens with many experts
  on a T4; the warm-up costing more on loop dispatch than on ReMoE's A100s
  (hypothesis); a cap that binds often, which turns D2 back into top-K_max.
- **Top-p variant**: s = softmax(W_r x), R(x) is the smallest prefix of the
  sorted s whose sum is at least p, so k is at least 1. XMoE uses p = 0.9 with
  a capacity factor (reported). p does not set compute, so a controller
  p <- p − η · (kbar − k_target) would hold the budget (hypothesis). Huang et
  al. add a loss that keeps the router from spreading probability flat
  (reported).

### 3.3 D3: a dynamic expert set (evaluated, not first)

The second meaning of "dynamic" (`docs/VISION.md` 1.1, decision O17, decided
2026-12-09: tested only in E5): change
which experts exist. Rules from the literature, all reported:

| Rule | How | Source |
| --- | --- | --- |
| Grow by copying | Copy expert e r_e times (Σ r_e = m · N), copy its router row, perturb slightly, reset optimizer state; more copies to experts with a larger gradient norm. Expanding at a quarter of training or earlier closed most of the gap to a model trained with all experts | [Expert Upcycling](https://arxiv.org/abs/2604.19835) |
| Add on uncovered tokens, remove unused | Add an expert whose router row is the normalised sum of tokens that got no expert; remove an expert that received no token in the recording window | [DynMoE](https://arxiv.org/abs/2405.14297) |
| Split from one expert | All experts share weights at first, then diverge by random masking, under a dense-to-sparse gate. Its own ablation finds the split stage adds little | [EvoMoE](https://arxiv.org/abs/2112.14397) |
| Add on a data shift | New experts copied from old ones, old experts and gate rows frozen, a distillation term to the old model | [Lifelong-MoE](https://arxiv.org/abs/2305.12281) |
| Merge | Group experts by the similarity of their router logits, merge by usage-weighted averaging after permutation alignment | [MC-SMoE](https://arxiv.org/abs/2310.01334) |
| Prune after training | Keep the subset of experts that best reconstructs the layer's output on calibration data | [Lu et al.](https://arxiv.org/abs/2402.14800) |

Evaluation:

- **It changes the comparison axis.** D-MoE is judged on loss against active
  compute at a fixed total of parameters (`docs/EVAL.md` section 2). Adding or
  removing experts moves total parameters and optimizer memory too, so a
  dynamic-set run needs its own baseline at the same final size.
- **Per-token compute and the expert set are separable.** D3 can sit on top of
  D1 or D2 without changing their budget.
- **Hardware.** Each change of N changes shapes: one XLA recompile per change
  on a TPU (hypothesis: acceptable if changes are rare), and a new optimizer
  state for the new experts.
- **Export.** Once the set stops changing, D1's export path applies.
- **Decision (O17 (a), 2026-12-09).** Keep N fixed in E1 to E3. Test one growth rule (copying,
  8 to 16 experts at a quarter of training) and one pruning rule (drop experts
  under a load share, then measure loss) in E5. Pruning also feeds Phase 2:
  removing experts from a converted Zaki model saves memory as well as
  compute.

### 3.4 Options taken from H-Net (inspiration only, not the default)

H-Net is the inspiration (`docs/VISION.md` section 1), not the design. Three of
its techniques have a counterpart in an MoE layer; each is an option, tested
only where noted.

| H-Net technique (verified in the paper and `goombalab/hnet`) | MoE counterpart | Status |
| --- | --- | --- |
| Ratio loss L = (n / (n − 1)) · ((n − 1)·F·G + (1 − F)·(1 − G)), F the share of positions selected, G the mean boundary probability, n the target ratio; weight 0.03 | Replace D1's multiplier with this form: F = kbar / K (share of slots that are real, not differentiable), G = mean m(x), n = K / k_target. Minimum 1 at F = G = 1 / n; the paper notes it can dip below 1 when F differs from G | One E3 run, against D1's multiplier |
| Straight-through estimator: forward multiplies by 1, backward passes the gradient to the confidence | For hard gates (a DynMoE-style sign gate, or D2 if gates die), multiply an expert's output by STE(c) with c the gate's confidence | Only if E2 shows dead gates |
| Cosine similarity of adjacent states as the boundary score, p_t = (1 − cos(W_q h_t, W_k h_(t−1))) / 2, projections initialised to the identity | An extra router feature: whether a token continues the previous unit, which may need fewer experts (hypothesis) | Not planned |

H-Net's smoothing module and down- and upsampling have no counterpart: an MoE
layer does not change sequence length.

### 3.5 Which to try first

Decided by the owner on 2026-12-09 (`docs/ROADMAP.md`): D1 first (O18), with
a target of 3 real experts of 16 on average, matched against static top-3
(O19), its average held by a training-only loss term so the export stays a
stock Qwen3MoE file (O20). D1 runs on Colab (TRC is not available,
`docs/ROADMAP.md` section 1), because:

- It is E0's harness plus one scalar per layer: the dispatch, balancing,
  fp16 path, checkpoints and export already pass their CPU checks.
- K slots per token give static shapes for the TPU port (E0b).
- It exports to stock code, which keeps open-weight release simple (O1).
- Its budget is held per layer by construction, so E1 can compare it with
  static top-3 at the same measured compute.

D2 is the main competitor (E2): fully differentiable, reported to beat top-k,
but it needs a cap on TPU and its own model class. D3 waits for E5. Expert
choice and Mixture-of-Depths are not planned: the first is not causal, the
second varies depth, not experts.

Choices kept from E0 for every design, each with its reason:

- **Fine-grained experts, no shared expert.** DeepSeekMoE argues for fine
  granularity ([Dai et al.](https://arxiv.org/abs/2401.06066)); OLMoE found a
  shared expert slightly worse ([OLMoE](https://arxiv.org/abs/2409.02060)) and
  Qwen3 dropped it ([Qwen3](https://arxiv.org/abs/2505.09388)) (reported). A
  shared expert would also put a floor under compute that D-MoE is trying to
  remove.
- **Router in fp32.** Switch computes the router in float32 for stability
  ([Switch](https://arxiv.org/abs/2101.03961)); O14 keeps it in fp32 at
  inference. D1 uses softmax then top-K, which NVIDIA found better for
  upcycling ([He et al.](https://arxiv.org/abs/2410.07524)) and Qwen3MoE does.
- **Router z-loss, weight 0.001; balancing loss, global batch.** From
  [ST-MoE](https://arxiv.org/abs/2202.08906), OLMoE's weights and
  [Qiu et al.](https://arxiv.org/abs/2501.11873). The balancing weight (0.01 as
  in OLMoE, or 0.001 as in the Qwen3-30B-A3B config) is tested in E3.
- **Dropless on GPU.** No capacity factor, so no token loses its experts
  because of other tokens in the batch. Routing stays causal.
- **Export of D1.** Null experts are written as experts whose weights are zero.
  SwiGLU gives `down(silu(gate(x)) * up(x)) = 0` when the weights are zero, so
  the file loads in stock `Qwen3MoeForCausalLM` with `num_experts = N + M` and
  `norm_topk_prob = true`, and in llama.cpp's `qwen3moe` architecture.
  Verified in fp32 on CPU (2026-12-09, `dmoe/export.py`): after 30 training
  steps the stock path matches ours to 1.67e-6 with 100% routing agreement for
  T-moe top-4 and T-dmoe M = 8 (`docs/E0.md` section 4). The router stays in
  fp32 at inference, weights and math, with the rest in fp16 (O14): the export
  stores router weights in fp32, and the fp16 check compares with a stock
  router in fp32. That check has not run on a T4. On CPU, agreement was 99.61%
  to 99.76% with the stock router in fp16 and 99.85% to 99.88% with it in fp32
  (`docs/E0.md` section 5).

## 4. Running it on our hardware

- **T4 (Colab).** Compute capability 7.5
  ([NVIDIA](https://developer.nvidia.com/cuda-gpus)); no bf16 in the
  [datasheet](https://www.nvidia.com/content/dam/en-zz/Solutions/Data-Center/tesla-t4/t4-tensor-core-datasheet-951643.pdf),
  so training runs in fp16 with loss scaling and the router in fp32.
  FlashAttention-2 needs Ampere
  ([README](https://github.com/Dao-AILab/flash-attention)); use PyTorch SDPA.
  Triton lists compute capability 8.0 and up
  ([README](https://github.com/triton-lang/triton)), so MegaBlocks and
  `torch.compile` are `[CONFIRM 2026-12-09]` on a T4. The plan assumes the
  loop dispatch above (sort by expert, gather, matmul, `index_add_`), which
  uses only standard kernels. D2's variable k changes per-expert batch sizes
  but not the dispatch code. H-Net's official code runs its smoothing step on
  a Mamba-2 Triton kernel (verified, `hnet/modules/dc.py`); nothing in this
  plan uses it.
- **TPU (TPU Research Cloud, not available; kept for if it ever is).** Data-dependent shapes like `nonzero` force
  XLA to recompile ([PyTorch/XLA notes](https://github.com/pytorch/xla/blob/master/docs/source/notes/source_of_recompilation.md)).
  A TPU port needs fixed-size expert buffers (a capacity factor) and a
  measured drop rate. That reintroduces cross-token effects during training.
  D1 has K slots per token; D2 and top-p need a cap K_max as well. Colab's free
  tier is too small for the long runs (`docs/ROADMAP.md` section 5). A TPU
  port (E0b) would make them practical if TRC ever offers a placement; it
  would be tested against the dropless GPU run before any long run moved to
  TPU. Until then every run is on a T4, and the plan's length is set by
  Colab hours (`docs/ROADMAP.md` O22).
- **One GPU.** Colab's free tier gives one GPU per session, and the tiny
  models fit on one T4. On TPU, data parallel across cores; global-batch
  balancing and D1's kbar need one all-reduce of N + M counts per layer per
  step.
- **No Kaggle.** Saqr Tech's training runs do not use Kaggle (owner decision,
  2026-12-09; `docs/ROADMAP.md` section 1).

## 5. Sizes (estimates)

Formulas: SwiGLU expert parameters = 3 · d · f. Attention parameters per
layer = 2 · d² + 2 · d · (kv_heads · head_dim). Training FLOPs per token ≈
6 · (active non-embedding parameters + tied output head) plus attention over
the context. Counts below include embeddings; all are estimates.

Tiny models ("T"), vocabulary 32,768 tied, context 2,048, d = 512, 8 layers,
8 query heads, 2 KV heads, head_dim 64:

| Model | Experts | Total params | Active params per token | Training GFLOP per token |
| --- | --- | --- | --- | --- |
| T-dense | FFN 1,536 | 40.9M | 40.9M | 0.296 |
| T-moe top-4 | 16 x 384, top-4 | 97.6M | 41.0M | 0.296 |
| T-moe top-3 | 16 x 384, top-3 | 97.6M | 36.2M | 0.268 |
| T-moe top-2 | 16 x 384, top-2 | 97.6M | 31.5M | 0.240 |
| T-dmoe D1, M = 8 | 16 x 384 + 8 null, K = 6 | 97.6M | at most 50.4M; 41.0M at an average of 4 | 0.296 at an average of 4 |
| T-dmoe D1, M = 16 (E1) | 16 x 384 + 16 null, K = 6 | 97.6M | at most 50.5M; 36.3M at an average of 3 | 0.268 at an average of 3 |
| T-moe random-k (E1 control) | 16 x 384, k drawn per token | 97.6M | 36.2M at an average of 3 | 0.268 |
| T-dmoe D2 (E2) | 16 x 384, ReLU router, K_max = 6 | 97.6M | at most 50.4M; 36.2M at an average of 3 | 0.268 at an average of 3 |

- One expert in every layer is about 9.6% of forward FLOPs, so each real
  expert the router drops per token saves about that much.
- The FFN is about 46% of active parameters at this size, so the largest
  possible saving from routing is bounded by that share.
- At an assumed 4 TFLOPS effective on one T4, 1B tokens takes about 20
  hours (13.6 hours at 6 TFLOPS, 33 at 2.5). ZakiPipeline measured about 12.8
  TFLOPS effective for the 500M dense model on a Kaggle T4 x2 pair
  (`docs/RESEARCH.md` section 6.1 there; reference only), about 6.4 per card;
  tiny MoE models with loop dispatch will be less efficient, so 4 is the
  planning figure. E0 measures it on Colab.
- The table is recomputed by `dmoe/flops.py` and checked by
  `tests/test_flops.py` (verified 2026-12-09) for the dense, static and D1
  M = 8 rows. That check corrected T-moe top-3 from 36.3M to 36.2M active
  parameters (36,241,408). T-dmoe at a target of 3 stays 36.3M because its 16
  null router rows add 65,536. The D1 M = 16 and random-k rows are tested
  too (2026-12-10). That test corrected the D1 M = 16 maximum from 50.4M to
  50.5M (50,462,720: its 16 null router rows), and confirmed the random-k
  control has exactly static top-3's active parameters (36,241,408). The D2
  row (at most 50,397,184) is computed with `dmoe/flops.py` but has no test
  yet.
- E0's CPU short run (30 steps of 4 x 256 tokens, fp32) gave 1,595, 935 and
  735 tokens per second for T-dense, T-moe top-4 and T-dmoe M = 8 (verified,
  `docs/E0.md` section 4). CPU speed says nothing about a T4; the 4 TFLOPS
  figure stays an assumption until the T4 run.

Zaki checkpoints that could be converted (from ZakiPipeline `main`):

| Checkpoint | Size | Status |
| --- | --- | --- |
| v0.4 ablation models | about 60M and 150M | Planned; configs not set |
| Zaki 500M alpha (trained on Kaggle; weights stay internal) | 506,511,104 params, 22 layers, d 1024, GQA 16/4, SwiGLU 6,144, vocab 32,768 tied, QK-norm, sliding window 512 with every fourth layer global, logit softcap 30, context 1,024 | Training to step 200,000 (Zaki D3); custom layout, not the Qwen3 layout; its tokenizer is not the v1 tokenizer |

Model states on one GPU (fp16 weights and gradients, fp32 Adam states and
master weights, about 16 bytes per parameter, estimate before activations):
0.5B total parameters about 8 GB, 1B about 16 GB. A T4 has 16 GB, so on
Colab's single T4 the practical limit is well under 1B total parameters. ZeRO-2
across two GPUs halves the optimizer and gradient share, but Colab's free tier
has one GPU.
