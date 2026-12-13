# Research: dynamic mixture of experts

Written 2026-12-09. Every source below was opened on that date. The "Read"
column says how much: "abstract" means the arXiv record, "full text" names the
sections read (for the rows added on 2026-12-09 after the owner's
clarification, the LaTeX source from arXiv was read). Numbers we computed are
in `docs/ARCHITECTURE.md` and `docs/ROADMAP.md` and are marked as estimates
there. Anything not checked is in section 9.

Labels, as in `docs/VISION.md`: **verified** means we checked it ourselves (in
the source's text or equations, in released code, or in our own run);
**reported** means it is the source's claim and we have not reproduced it;
**hypothesis** means it is ours. A result number from a paper is always
reported. Section 0 is the inspiration; sections 3, 3a, 3b and 4 are the
literature D-MoE is designed from. Sections 3b and 7a were added on
2026-12-10.

## 0. The inspiration: dynamic chunking (H-Net)

The owner's idea (`docs/VISION.md` section 1): H-Net lets a model decide its
own chunk boundaries instead of a fixed tokenizer; D-MoE lets a model decide
its own expert computation per token instead of a fixed top-k. H-Net is the
inspiration, not the design.

| Source | Read | What it is |
| --- | --- | --- |
| Hwang, Wang and Gu 2025, H-Net, "Dynamic Chunking for End-to-End Hierarchical Sequence Modeling", [arXiv 2507.07955](https://arxiv.org/abs/2507.07955) (v2) | full text from the LaTeX source: sections 1 to 5, the related-work appendix, FLOPs, learning-rate modulation, additional ablations, distillation | A byte-level encoder, a main network on the chunks, and a decoder. Verified in the text: boundary probability p_t = (1 − cos(W_q x_t, W_k x_(t−1))) / 2 with p_1 = 1 and boundary b_t = 1[p_t >= 0.5]; downsampling keeps the boundary vectors; a smoothing step z̄_t = P_t ẑ_t + (1 − P_t) z̄_(t−1) makes the upsampling differentiable; the upsampled vector is multiplied by STE(c_t), c_t = p_t if a boundary else 1 − p_t, which is 1 in the forward pass; a ratio loss L = (N / (N − 1))((N − 1)FG + (1 − F)(1 − G)), F the share selected, G the mean probability, weight α = 0.03, minimum 1 at F = G = 1/N and able to dip below 1 when F differs from G; stability from an RMSNorm at the end of every sub-network, a residual projection initialised near 0, and higher learning rates for outer stages. Reported: a 1-stage byte H-Net matches a BPE Transformer at GPT-3 Large compute (0.755 against 0.756 bits per byte); a 2-stage H-Net at Large compute reaches 0.743 and matches the downstream average of the Transformer at XL compute (55.5); the 2-stage XL model passes the XL Transformer's loss after about 30B training bytes; on Chinese XWinograd 0.663 against 0.599; on DNA about 3.6x data efficiency. Ablations: without smoothing the compression ratio fluctuates severely and quality drops; cosine routing and STE matter less but help. A byte-level MoE at matched FLOPs and similar parameters did much worse than H-Net. Limits stated: training up to about 2x slower than an isotropic model, memory that varies by batch, uneven compute when stepping a batch, largest model FLOP-matched to 1.3B, no 3-stage model, no formal scaling laws, approximate bits per byte. |
| [goombalab/hnet](https://github.com/goombalab/hnet) at `3673fe1` (2025-09-30) | `hnet/modules/dc.py`, `hnet/models/hnet.py`, `hnet/utils/train.py`, `configs/`, README | Verified in the code: W_q and W_k start as identity matrices; the code takes q from the earlier position and k from the later one (the paper writes the reverse; the cosine is the same); `STE` returns ones forward and passes the gradient backward; the residual projection is zero-initialised and runs in fp32; the smoothing step reuses a Mamba-2 Triton kernel; the ratio loss is computed per micro-batch, and a comment says global-batch statistics might have been better. No training loop is released, only the loss and parameter groups. |

How it informs D-MoE: the idea of a learned decision with a budget on its
average, in place of a fixed rule. The design itself comes from sections 3 to
5. H-Net's ratio loss, STE and similarity score appear in
`docs/ARCHITECTURE.md` section 3.4 as labelled options only.

## 1. Sparse MoE foundations

| Source | Read | What it says that we use |
| --- | --- | --- |
| Shazeer et al. 2017, [arXiv 1701.06538](https://arxiv.org/abs/1701.06538) | abstract | The sparsely gated MoE layer: a trainable gate picks a sparse set of experts per example, giving large capacity at modest compute. |
| Lepikhin et al. 2020, GShard, [arXiv 2006.16668](https://arxiv.org/abs/2006.16668) | abstract | Top-2 MoE at 600B parameters for translation across 100 languages, trained with automatic sharding. |
| Fedus et al. 2021, Switch Transformer, [arXiv 2101.03961](https://arxiv.org/abs/2101.03961) | full text: routing, load balancing, precision | Top-1 routing; an auxiliary load-balancing loss scaled by α = 10^-2; a capacity factor that caps tokens per expert; the router computed in float32 even when the rest of the model is in lower precision ("selective precision"). |
| Zoph et al. 2022, ST-MoE, [arXiv 2202.08906](https://arxiv.org/abs/2202.08906) | full text: router z-loss | The router z-loss penalises large router logits and improves stability without hurting quality. |
| Gale et al. 2022, MegaBlocks, [arXiv 2211.15841](https://arxiv.org/abs/2211.15841) | abstract | Block-sparse kernels make MoE "dropless": no token is dropped for capacity and no compute is spent on padding. |
| Jiang et al. 2024, Mixtral, [arXiv 2401.04088](https://arxiv.org/abs/2401.04088) | abstract, full text: architecture | 8 experts, top-2, 47B total and 13B active parameters, Apache 2.0. Config: [Mixtral-8x7B-v0.1 config.json](https://huggingface.co/mistralai/Mixtral-8x7B-v0.1/raw/main/config.json). |
| Dai et al. 2024, DeepSeekMoE, [arXiv 2401.06066](https://arxiv.org/abs/2401.06066) | full text: architecture | Fine-grained experts (each expert split into m smaller ones, mN experts with mK active) and Ks shared experts that every token uses. |
| DeepSeek-AI 2024, DeepSeek-V3, [arXiv 2412.19437](https://arxiv.org/abs/2412.19437) | abstract | 671B total, 37B active; auxiliary-loss-free load balancing at scale. |
| Qwen Team 2025, Qwen3, [arXiv 2505.09388](https://arxiv.org/abs/2505.09388) | full text: architecture | The MoE models use 128 experts with 8 active, no shared experts, and global-batch load balancing; Apache 2.0. Qwen3-30B-A3B: 30.5B total, 3.3B active, 48 layers, `moe_intermediate_size` 768, `norm_topk_prob` true, `router_aux_loss_coef` 0.001 ([model card and config](https://huggingface.co/Qwen/Qwen3-30B-A3B-Base)). |
| Muennighoff et al. 2024, OLMoE, [arXiv 2409.02060](https://arxiv.org/abs/2409.02060) | full text: design ablations, upcycling | See section 2. Config: [OLMoE-1B-7B-0924 config.json](https://huggingface.co/allenai/OLMoE-1B-7B-0924/raw/main/config.json) (64 experts, 8 per token, `norm_topk_prob` false, aux coefficient 0.01). |
| NLLB Team 2022, [arXiv 2207.04672](https://arxiv.org/abs/2207.04672) | abstract | MoE translation across 200 languages, with attention to low-resource languages. |
| Pióro et al. 2024, MoE-Mamba, [arXiv 2401.04081](https://arxiv.org/abs/2401.04081) | abstract | MoE on Mamba blocks; reaches Mamba's performance in 2.35x fewer training steps. Listed so the CGS line is not confused with this one; we do not use it. |

## 2. OLMoE's design ablations

OLMoE is the most complete public record of MoE design choices at small
scale, so we take its defaults unless we test otherwise
([arXiv 2409.02060](https://arxiv.org/abs/2409.02060)):

- 64 experts, top-8, 6.9B total and 1.3B active parameters.
- Dropless token choice beat expert choice in quality; expert choice was about
  20% faster.
- A shared expert did slightly worse than none.
- Load-balancing loss weight 0.01, router z-loss weight 0.001.
- The MoE reached the dense model's performance with about 3x fewer tokens.
- Upcycling OLMo-1B (trained on 2T tokens) helped early, but the model trained
  from scratch caught up after about 500B tokens and passed it around 600B.

## 3. Dynamic experts per token

Mechanisms marked verified were checked against the paper's equations;
results are reported.

| Source | Read | Mechanism | Reported result | How it informs D-MoE |
| --- | --- | --- | --- | --- |
| Huang et al. 2024, top-p routing, [arXiv 2403.07652](https://arxiv.org/abs/2403.07652) | full text: method, analysis | Experts are added in score order until their summed probability passes a threshold p; a "dynamic loss" keeps the router from spreading probability flat. | Fewer than 2 experts per token on average; bottom layers use more experts than top layers. | D2's top-p variant (`docs/ARCHITECTURE.md` 3.2), with a controller on p because p does not set compute; E2. |
| Yang et al. 2024, XMoE, [arXiv 2403.18926](https://arxiv.org/abs/2403.18926) | full text: method, setup, threshold analysis, appendix A | Verified: p = softmax(W h); take the smallest m with sorted cumulative probability >= t, so at least one expert; t = 0.90; static capacity C = (T/N)·γ with over-capacity tokens dropped by priority; Switch loss on the top-1 assignment only. | Over 50% less MoE-layer compute without loss in quality. | A threshold router needs a capacity cap on fixed-shape hardware, as D2 does on TPU. |
| Guo et al. 2024, DynMoE, [arXiv 2405.14297](https://arxiv.org/abs/2405.14297) | full text: method, experiments, appendix A and the algorithm | Verified: cosine scores s = cos(x, W_g); gate g = sign(sigmoid(s) − sigmoid(G)) with trainable thresholds G, trained straight-through; k = Σ g; output is the plain mean of the active experts; a token with k = 0 falls back to top-1 at test time; diversity and simplicity losses on W_g. It adds an expert (router row = normalised sum of tokens that got no expert) and removes experts that got no token. | Up to 15.0% fewer active parameters than MoE-LLaVA at similar scores; no from-scratch language-model pretraining. The paper is inconsistent on its expert cap and on how often experts are added. | Both meanings of "dynamic" in one method; its add and remove rules are D3 options. Straight-through gating is a counterpart of H-Net's STE (`docs/ARCHITECTURE.md` 3.4). |
| Zeng et al. 2024, AdaMoE, [arXiv 2406.13233](https://arxiv.org/abs/2406.13233) | full text: method, results | Adds null experts (zero computation) and raises k; a token that routes to null experts uses fewer real ones. A load-balancing loss covers the null experts too. | Mixtral fine-tune with m = 8 null experts and k = 3: 14.5% fewer FLOPs, +1.69 on ARC-C. | D1's base (built in E0). |
| Jin et al. 2024, MoE++, [arXiv 2410.07348](https://arxiv.org/abs/2410.07348) | full text: method | Zero, copy and constant experts beside normal ones; "gating residuals" pass the previous layer's router scores forward. | 1.1 to 2.1x expert forward throughput against a vanilla MoE of the same size. | Supports D1's zero experts; copy and constant experts are not planned. |
| Meituan 2025, LongCat-Flash, [arXiv 2509.01322](https://arxiv.org/abs/2509.01322) | full text: abstract, introduction, section 2.1, model configuration, appendix A.1 | Verified: 512 FFN experts and 256 zero-computation experts per layer, top-12 over both; a bias b_i changes only which experts are selected; it is updated each step, Δb_i = μ(K_e/K · 1/N − T_i/(K·T_all)) for FFN experts and 0 for zero experts, toward an expected K_e of about 8 FFN experts per token; the paper calls it a PID controller, but the update has one error term and μ is not given. | 18.6B to 31.3B active parameters per token, about 27B on average, of 560B; the average settled after about 20B tokens within 1%; at matched compute a top-12 model with zero experts had lower validation loss than a top-8 baseline; English tokens got more compute than Chinese and math tokens. | The closest large-scale precedent for D1. Its selection bias is D1's E3 variant; D1's default uses a loss multiplier instead so the export stays stock (O7). The language finding motivates E4. |
| Szatkowski et al. 2023, D2DMoE, [arXiv 2310.04361](https://arxiv.org/abs/2310.04361) | full text: sections 2 to 4.4, limitations, router appendix | Verified: dense FFNs are made sparse (Hoyer penalty), split into experts by k-means, and a small router regresses each expert's output norm; experts with predicted norm >= τ times the largest run, with τ chosen after training. | Up to 60% lower inference cost; Gemma-2B kept 98.69% of BoolQ accuracy at 70% compute (relative). | A conversion route for Phase 2 (E6a) whose threshold can be moved after training; not planned for Phase 1. |
| Yue et al. 2024, Ada-K, [arXiv 2410.10456](https://arxiv.org/abs/2410.10456) | full text: method, analysis | A small allocator per layer, trained with PPO, picks k per token in a frozen MoE. | Over 25% fewer FLOPs; harder tasks, middle layers and content words get more experts. | Not planned for Phase 1; its token-type findings shape E4's table. |
| Wang et al. 2024, ReMoE, [arXiv 2412.14711](https://arxiv.org/abs/2412.14711) | full text: sections 3 to 5, conclusion, appendices on λ_0, α, longer training, speed, warm-up | Verified: router ReLU(x W); L1 penalty with a load-balanced form; λ_(i+1) = λ_i · α^sign((1 − k/E) − S_i), λ_0 = 1e-8, α = 1.2; three stages (dense warm-up, sparsifying, stable), the first two about 100 steps. | At matched compute, validation loss 1.921 against 1.936 (182M dense backbone, 8 experts, k = 1, 30B tokens) and 1.689 against 1.716 (469M, 120B tokens); a larger gain with more experts; sparsity holds on average only; α = 1.5 oscillated. | D2 (`docs/ARCHITECTURE.md` 3.2). Its adaptive weight is the model for D1's budget multiplier. |
| Zhou et al. 2022, expert choice, [arXiv 2202.09368](https://arxiv.org/abs/2202.09368) | abstract | Each expert picks its top tokens, so tokens get a variable number of experts and load is balanced by construction. | Over 2x faster training convergence than Switch and GShard top-1/top-2. | Not planned: not causal. |
| 2026, "Improving MoE Compute Efficiency by Composing Weight and Data Sparsity", [arXiv 2601.15370](https://arxiv.org/abs/2601.15370) (v1 21 Jan 2026; opened 2026-12-10) | full text from the LaTeX source: sections 3 to 6, appendix A | Verified: N + 1 router logits, the one null logit copied M times before top-K, null output 0, gate weights renormalised over the selected real experts; target sparsity set by M = N(1 − ρ)/ρ, held only softly by the balance loss over all N + M slots plus z-loss. | Vision-language models upcycled from Qwen3 0.6B and 1.7B: at matched expected FLOPs training loss falls as ρ falls, evals peak at ρ about 0.5 to 0.67; routing polarises (at ρ = 0.17 over 60% of tokens use no real expert), which the authors attribute to the auxiliary losses seeing the full softmax while the forward pass ignores null mass unless the top-K set changes. | D1 at N = M = 16, K = 6 is their ρ = 0.5. Its polarisation matches what D1's mass multiplier did on `micro-d1` (`docs/E0.md` section 5): log the zero-real-expert rate, and a constraint on router mass may not track the hard count (hypothesis). Not from scratch, not text only. |
| 2025, DTop-p MoE, [arXiv 2512.13996](https://arxiv.org/abs/2512.13996) (v1 16 Dec 2025; opened 2026-12-10) | full text from the LaTeX source: sections 3 to 5, appendix on losses and limitations | Verified: top-p routing whose threshold p is set each step by a proportional and integral controller on the measured hard count of active experts; a per-layer learnable temperature on standardised logits; one global threshold by default, a per-layer variant too. | From scratch, 1.3B active of 6.9B, 64 experts, 100B tokens: 13-task average 50.9 against 49.0 for top-k and 49.3 for fixed top-p at matched average FLOPs; the per-layer controller held its budget closely but scored slightly below the global one. | Evidence that a controller acting on the hard count holds a budget in pretraining; option (b) for D1's budget (`docs/ROADMAP.md` E0 status) and support for E3's global-budget variant. |

## 3a. Changing the expert set

| Source | Read | Mechanism (verified in the text) | Reported result | How it informs D-MoE |
| --- | --- | --- | --- | --- |
| Nie et al. 2021, EvoMoE, [arXiv 2112.14397](https://arxiv.org/abs/2112.14397) | full text: method, experiments | All experts share one set of weights at first; after T_S steps each is diversified by random masking; a Gumbel softmax gate with a temperature annealed from 2.0 to 0.3 keeps experts with score above 0.001, then switches to top-1. | GPT perplexity 12.24 against 13.12 for Switch; its ablation finds the split stage adds about 4% of the efficiency gain and the dense-to-sparse gate 17%. | A split rule for D3; its own ablation suggests splitting matters little, so it is not first. |
| Chen et al. 2023, Lifelong-MoE, [arXiv 2305.12281](https://arxiv.org/abs/2305.12281) | full text: sections 3 to 5 | New experts and gate rows are copied from old ones when the data distribution shifts; old experts and gate rows are frozen; a distillation term to the old model's output, weight λ (above 1 was unstable). | Best small schedule grew 4 to 7 to 10 experts; random initialisation of new experts did poorly. | Copy, do not randomly initialise, new experts (D3). Its distillation is from our own earlier model, which the no-third-party rule allows. |
| Li et al. 2023, MC-SMoE, [arXiv 2310.01334](https://arxiv.org/abs/2310.01334) | full text: section 3, sections 4.1 to 4.3, appendix B | Dominant experts chosen by usage frequency; others grouped by cosine similarity of router logits and merged by usage-weighted averaging after permutation alignment; then low-rank plus sparse compression. | switch-base-32 from 2.0B to 733M parameters after merging, matching the full model on several tasks. | A merge rule for D3 and for shrinking a Phase 2 model. |
| Lu et al. 2024, expert pruning and skipping, [arXiv 2402.14800](https://arxiv.org/abs/2402.14800) | full text: sections 3 and 4 | After training: keep the subset of r experts that best reconstructs each layer's output on 128 C4 sequences; skip the second expert when its weight is below β times the first, β the per-layer median ratio. | Mixtral 8x7B 8-task average 64.22 with 6 experts and 59.57 with 4; skipping gives 1.08x to 1.33x speed. Calibrating on math data kept far more GSM8K accuracy than C4 (51.25 against 41.02). | E5's pruning rule. The calibration result means Arabic data must be in the calibration set (hypothesis). |
| Dwivedi et al. 2026, Expert Upcycling, [arXiv 2604.19835](https://arxiv.org/abs/2604.19835) | abstract, section 3, setup, results 5.1 and 5.2.1 | Expand E experts to m·E during continued pretraining with top-K fixed: copy experts (more copies to experts with a larger gradient norm, at most 3), copy router rows with small noise on the copies' biases, reset optimizer state. | At 7B to 13B total and about 1B active, lower validation loss than a fixed 64-expert model at about 32% fewer GPU-hours; expanding at a quarter of training or earlier closed most of the gap. | E5's growth rule (8 to 16 experts at a quarter of training). Peer review status not checked. |

## 3b. Recent work on dynamic experts, 2025 to 2026

Added 2026-12-10. Each paper was opened on its arXiv abstract page (title and
first-version date) and read in its LaTeX source, in the sections named.
Mechanisms were checked in the text; every result is reported. None tests a
model as small as T-dmoe (about 100M total, 1B tokens); the smallest are
DirMoE (185M, about 30B tokens) and the sparse-map study (300M, 10B tokens).

| Source | Read | Mechanism | Reported result | How it informs D-MoE |
| --- | --- | --- | --- | --- |
| 2025, Matryoshka MoE, "Training Matryoshka Mixture-of-Experts for Elastic Inference-Time Expert Utilization", [arXiv 2509.26520](https://arxiv.org/abs/2509.26520) (v1 30 Sep 2025) | section 3, section 4 (setup, main results, from scratch, layer-wise inference), setup appendix | k drawn at random in training, k ~ U[k_min, k_max], per global batch, per micro-batch or independently per layer (best); a variant weights P(k) by k^(1/τ). | 20B total, 96 experts, 56 layers. From scratch on 80B tokens, the layer-random model matched fixed top-k specialists at the same inference k (k = 4: 42.67 against 42.62; k = 2: 42.63 against 42.55). In Table 1 the top-p rows repeat the global-batch rows, apparently a copy error. | E1's random-k control may be strong: random k matched fixed k. H-E1b (D1 beats random-k by δ) is the test that matters, and the control must match D1's mean k in every layer. Its "per layer" draw is what E1's control already does. |
| 2026, "Don't Skip the Baseline: A Controlled Comparison of Dynamic Expert Skipping in MoEs", [arXiv 2610.28369](https://arxiv.org/abs/2610.28369) (v1 20 Oct 2026) | sections 3 to 7 | Four inference-time skipping methods (NAEE, DiEP, MoDES, Ada-K) against a static reduced k at the same measured K_eff, the mean k over tokens and layers. Qwen3-30B-A3B, Gemma4-26B-A4B, Qwen3-VL; no training. | No method beat static k consistently; the best gain, about 2.6 points, came only where quality had already fallen 50% to 65%. Measured K_eff drifted far from the calibrated target (MoDES calibrated to 1.20 measured 7.96 on GSM8K). A per-modality static k was the best simple baseline. | Supports E1's rule of matching on measured, not target, k. Inferred: a per-language static k is the analogous baseline for E4. Inference-only evidence, not about models trained with dynamic k. |
| 2026, "How Sparse Probability Maps Shape Mixture-of-Experts Routing", [arXiv 2610.06677](https://arxiv.org/abs/2610.06677) (v1 5 Oct 2026) | sections 2 to 4, conclusions, limitations | Top-2 routing with softmax replaced by 1.5-entmax, sparsemax or 2-normmax, which give exact zeros, so 1 or 2 experts contribute per token. | From scratch, 300M and 1B (302M active), 10B DCLM tokens: no sparse map improved validation loss (1B: softmax 3.232 against 3.240 to 3.244). Routers shrank their score spread to fit the map. Normmax sent 21% of tokens to one expert, 54% in the first MoE layer and 7% in the last. One seed per setting; compute not measured. | Partly against the plan: a variable expert count from the router alone gave no loss gain near this scale. Expect the router to adapt its logit scale to any budget term (hypothesis). |
| 2026, DirMoE, "Dirichlet-routed Mixture of Experts", [arXiv 2602.09001](https://arxiv.org/abs/2602.09001) (v1 9 Feb 2026) | preliminaries, method, implementation, experiments, zero-shot table | Gumbel-sigmoid gates z_i with an annealed temperature, Dirichlet weights, and a per-token penalty λ_s(Σ z_i − k)^2 toward k experts. | LLaMA-style 185M from scratch on about 30B Pile tokens: zero-shot average 41.13 against 40.03 for ReMoE and 39.47 for Switch; most of the gap is BoolQ (61.52 against 54.16). | A loss-based budget near our scale. Inferred: a per-token penalty pulls every token toward k and removes variation across tokens; D1's budget acts on the layer mean instead. |
| 2025, "How Many Experts Are Enough? Towards Optimal Semantic Specialization for Mixture-of-Experts", [arXiv 2512.19765](https://arxiv.org/abs/2512.19765) (v1 21 Dec 2025) | method (expansion, stopping, top-p routing), real-data results, conclusion | Top-p routing. In the first 10% of training an expert is duplicated when a z-score test on its gradient norm fires; a redundancy penalty pushes the copies apart; a new expert is removed if masking it does not raise the loss. | Synthetic data and BERT-large fine-tuning on GLUE: 9.5 to 12.7 experts with 2.6 to 3.2 active, against 6.5 to 8.0 for DynMoE. No language-model pretraining. | The only growth rule found in this window. Weak evidence; a candidate for E5 (D3), not earlier. |
| 2026, TriRoute, "Unified Learned Routing for Joint Adaptive Attention, Experts, and KV-Cache Allocation", [arXiv 2607.06601](https://arxiv.org/abs/2607.06601) (v1 7 Jul 2026) | abstract, method, setup, results | E experts plus one null expert, softmax top-k with renormalisation; a cost term on selected weights; an online Lagrange multiplier λ ← [λ + ρ(C̄ − C*)]_+ on an EMA of the cost, ρ = 0.05; an entropy floor against collapse. | Not usable as evidence: table captions call the numbers "illustrative of the target protocol" and the setup says they "illustrate the trends" (section 9). The paper reports router collapse under budget pressure without the entropy floor. | The closest recipe to D1 (null expert plus a multiplier on cost). Its EMA and entropy floor are candidate fixes for D1's polarisation (hypothesis); its numbers are not cited. |

## 4. Adaptive computation

| Source | Read | What it says |
| --- | --- | --- |
| Graves 2016, ACT, [arXiv 1603.08983](https://arxiv.org/abs/1603.08983) | abstract | An RNN learns how many steps to take per input with a differentiable halting unit; large gains on synthetic tasks, small gains on character language modelling. |
| Banino et al. 2021, PonderNet, [arXiv 2107.05407](https://arxiv.org/abs/2107.05407) | abstract | Learns the number of steps end to end, balancing accuracy, compute and generalisation. |
| Raposo et al. 2024, Mixture-of-Depths, [arXiv 2404.02258](https://arxiv.org/abs/2404.02258) | full text: section 3, section 4 with MoDE, discussion | A router chooses which tokens a block processes, with a fixed capacity. The expert-choice top-k is non-causal (it looks at future tokens in the sequence); an auxiliary predictor or auxiliary router loss makes autoregressive sampling work. Verified: the block output is multiplied by the router weight, which puts the router on the gradient path with no balancing loss. Reported: 12.5% capacity in every other block worked best, up to 1.5% better than isoFLOP baselines; random routing was much worse; in MoDE, no-op experts among the MLP experts beat lowering MoE capacity. |

These are the ancestors of the idea. D-MoE varies width (experts per token);
ACT and PonderNet vary steps; Mixture-of-Depths varies whether a block runs.
MoDE's no-op experts are another precedent for D1's null experts, and its
finding that random routing is much worse is why E1 has a random-k control.

## 5. Load balancing

| Source | Read | What it says |
| --- | --- | --- |
| Switch, [arXiv 2101.03961](https://arxiv.org/abs/2101.03961) | full text | Auxiliary loss α · N · Σ f_i · P_i, with α = 10^-2. |
| Wang et al. 2024, loss-free balancing, [arXiv 2408.15664](https://arxiv.org/abs/2408.15664) | full text: method, section 5.2 | Adds a per-expert bias to the scores before top-k (not to the gate weights) and nudges it after each batch toward balance. No auxiliary gradient. Section 5.2 shows that expert choice can leak future tokens, and argues the bias method does not. |
| Qiu et al. 2025, global-batch balancing, [arXiv 2501.11873](https://arxiv.org/abs/2501.11873) | abstract | Computing the balancing statistics over the global batch instead of each micro-batch lets experts specialise and improves quality. Qwen3 uses it. |
| DeepSeek-V3, [arXiv 2412.19437](https://arxiv.org/abs/2412.19437) | abstract | Aux-loss-free balancing at scale. |

## 6. Upcycling dense checkpoints into MoE

| Source | Read | What it says |
| --- | --- | --- |
| Komatsuzaki et al. 2022, sparse upcycling, [arXiv 2212.05055](https://arxiv.org/abs/2212.05055) | abstract | Copy a dense FFN into every expert and continue training. Upcycled T5 and ViT models beat their dense parents using about 50% of the original dense pretraining cost. |
| He et al. 2024, NVIDIA upcycling, [arXiv 2410.07524](https://arxiv.org/abs/2410.07524) | full text: method, results | "Virtual group" initialisation for fine-grained experts, weight scaling, and softmax-then-top-k beat top-k-then-softmax. Upcycled Nemotron-4 15B: MMLU 67.6 against 65.3 for continued dense training on the same tokens. |
| Nakamura et al. 2025, Drop-Upcycling, [arXiv 2502.19261](https://arxiv.org/abs/2502.19261) | abstract | Re-initialise part of each copied expert's weights at random so experts diverge. Plain upcycling trains slower than from scratch in the long run; Drop-Upcycling fixes that. A 5.9B-active MoE matched a 13B dense model at about 1/4 of the training FLOPs. |
| Zhang et al. 2021, MoEfication, [arXiv 2110.01786](https://arxiv.org/abs/2110.01786) | abstract | Split a trained dense FFN's neurons into groups that act as experts, then add routers. Using 10 to 30% of FFN parameters kept over 95% of the original performance. |
| OLMoE, [arXiv 2409.02060](https://arxiv.org/abs/2409.02060) | full text | Upcycling's head start disappears with long training (section 2). |

Two routes follow. Upcycling (copies) adds capacity and keeps compute the
same. MoEfication (slices) keeps capacity the same and saves compute. D-MoE on
a Zaki checkpoint wants the second, because the point is compute saved
(`docs/ROADMAP.md`, E6a and E6b).

## 7. Languages and routing

| Source | Read | What it says |
| --- | --- | --- |
| Bandarkar et al. 2025, [arXiv 2510.04694](https://arxiv.org/abs/2510.04694) | abstract | MoE models route language-specifically in early and late layers and align across languages in middle layers; a language's performance correlates with how similar its routing is to English. |
| Chen et al. 2026, [arXiv 2601.14050](https://arxiv.org/abs/2601.14050) | abstract | Middle layers act as language-agnostic hubs; low-resource languages use language-exclusive experts. |
| Bar Joseph et al. 2026, [arXiv 2605.17598](https://arxiv.org/abs/2605.17598) | abstract | Deep-layer routing collapse for Hebrew in Qwen3-30B-A3B; continued pretraining on Hebrew repairs it. |
| 2026, "Watch Your Norms: On Test-Time Expert Reduction in Multilingual MoEs", [arXiv 2612.13386](https://arxiv.org/abs/2612.13386) (v1 8 Dec 2026; added 2026-12-10) | introduction, preliminaries, analysis, part of the intervention section, experimental-details appendix, norm, language-coverage and Qwen3 retention tables | Cuts top-k from 8 to 2 to 6 at inference in Qwen3-30B-A3B, Qwen3.5-35B-A3B and Gemma4-26B-A4B over 100 languages in five resource tiers. The gap between high- and low-resource languages reaches 14.6 points at k = 2. The MoE output's norm relative to the residual stream rises from low- to high-resource tiers; renormalising over fewer experts inflates it, and rescaling lifts retention at k = 2 from 47.0% to 90.2% (Qwen3.5). Arabic is in the lowest tier; Qwen3 at k = 3 keeps 61.0% for Arabic against 73.1% for English. Reported. |
| 2026, "Scaling Multilingual Mixture-of-Experts: How Language Coverage Changes Capacity and Compute Allocation", [arXiv 2610.20247](https://arxiv.org/abs/2610.20247) (v1 14 Oct 2026; added 2026-12-10) | setup, results for its first two questions, language appendix | 64 top-1 MoE configurations (1 to 32 experts, 93M to 590M active, 1 to 200 languages, one 64k tokenizer). Going from 12 to 200 languages costs 0.0796 loss with 1 expert and 0.0135 with 32, an 83% smaller penalty; at about 190M active three seeds gave 83.6%, 82.6% and 66.4%. `arb_Arab` enters at 50 languages, `arz_Arab` at 200. Reported. The nearest multilingual MoE evidence to our scale. |
| 2025, "Group then Scale: Dynamic Mixture-of-Experts Multilingual Language Model", [arXiv 2506.12388](https://arxiv.org/abs/2506.12388) (v1 14 Jun 2025, ACL 2025; added 2026-12-10) | introduction, method 3.1 and 3.2, 18-language results, grouping table, router-distribution appendix | Layers whose weights move most in short per-language fine-tunes become MoE layers with one expert per language group (BLOOM-560M and others). Perplexity 11.4% better than continued pretraining; Arabic groups with Urdu; layers near the input and output move most; language-specific routing appears in the last five MoE layers. Reported. |
| 2026, "Leveraging Routing Dynamics in Mixture-of-Experts Models for Efficient Language Adaptation", [arXiv 2605.29714](https://arxiv.org/abs/2605.29714) (v1 28 May 2026; added 2026-12-10) | background, analysis, part of the adaptation section, vocabulary-overlap appendix | OLMoE (64 experts, top-8): routing entropy is markedly lower for non-English languages, Arabic included; divergence between languages is lowest in layer 1 and highest in the last layers; routing similarity follows token vocabulary overlap. Reported. |
| FineWeb2, Penedo et al. 2025, [arXiv 2506.20920](https://arxiv.org/abs/2506.20920) (v1 26 Jun 2025; added 2026-12-10) | tokenizer table, FineTasks appendix table | Subwords per word: Arabic 2.19 against English 1.31 with Gemma's tokenizer, 2.23 against 1.47 with Qwen2.5's. Lists 15 Arabic "FineTasks" chosen for early signal with 1.46B ablation models (Belebele, ArabicMMLU, X-CSQA, AlGhafa MCQ exams, SOQAL, ARC Easy, Okapi HellaSwag, OALL2024 PIQA, RACE and SciQ, X-CODAH, XStoryCloze, ARCD, MLQA, TyDiQA). |

None of these measure experts per token by language under dynamic routing.
LongCat-Flash (section 3) reports English against Chinese, not Arabic. That is
E4 in `docs/ROADMAP.md`.

What the 2025 and 2026 rows add for E4 (inferred unless marked):

- Report every layer, not an average: Bandarkar et al. and Group then Scale
  find language differences in early and late layers, and arXiv 2605.29714
  finds them growing toward the last layers.
- Log the MoE output's norm relative to the residual stream per language and
  layer next to real experts per token. D1 renormalises over all K slots,
  null ones included (as stock Qwen3MoE does with `norm_topk_prob`), so a
  token that picks fewer real experts gets a smaller MoE output, the reverse
  of renormalising over the real experts only. Whether that hurts Arabic more
  is a hypothesis E4 can test.
- Divide results by token overlap between MSA and Egyptian Arabic as well as
  by language, and normalise loss by bytes as well as tokens, since Arabic
  takes 1.5 to 1.7 times as many subwords per word as English with Gemma's
  and Qwen2.5's tokenizers (FineWeb2, reported).

## 7a. Arabic evaluation and small-model reference points

Added 2026-12-10, for the written budgets and the named leader that
`SAQR_AGENT_INSTRUCTIONS.md` §1.6 asks for. No model under 300M parameters
with published Arabic scores was found. Scores below come from different
harnesses and are not comparable across rows; naming a leader at our size
needs all candidates rerun in one harness (inferred). ArabicMMLU and
MadinahQA are non-commercial: internal only (`docs/EVAL.md` section 6).

| Source | Read | What it says |
| --- | --- | --- |
| Hala, [arXiv 2509.14008](https://arxiv.org/abs/2509.14008) (v1 17 Sep 2025); [Hala-350M card](https://huggingface.co/hammh0a/Hala-350M) | abstract, results table; card | Arabic-centric instruction models of 350M, 700M, 1.2B and 9B; Hala-350M is tuned from LiquidAI/LFM2-350M. On OALL v2 (six tasks, ALRAGE left out) Hala-350M averages 41.9 against 34.3 for LFM2-350M. Card licence: CC BY-NC 4.0, so a reference point only. Reported. |
| RightNow-Arabic-0.5B-Turbo, [arXiv 2605.28827](https://arxiv.org/abs/2605.28827) (v1 10 Apr 2026); [card](https://huggingface.co/RightNowAI/RightNow-Arabic-0.5B-Turbo) | abstract, results; card | 518M, Apache 2.0, Qwen2.5-0.5B with 27,032 Arabic tokens added. COPA-ar 58.4, HellaSwag-ar 26.0, ArabicMMLU 23.2, on 200 examples per task; MSA only. The same table gives Falcon-H1-0.5B-Instruct 44.9, 23.0 and 24.2, and Qwen2.5-0.5B-Instruct 53.9, 22.5 and 26.0. Reported. |
| Jais 2, [arXiv 2608.13580](https://arxiv.org/abs/2608.13580) (v1 7 Jul 2026) | abstract | 8B and 70B; claims leading results among the open models it evaluated on OALL2 and AraGen, under "a commercially permissive license". Card not opened. |
| Nile-Chat, [arXiv 2507.04569](https://arxiv.org/abs/2507.04569) (v1 6 Jul 2025) | abstract | Egyptian Arabic in Arabic and Latin script; 4B, 12B and a 3x4B MoE with 6B active built by merging script-specialised experts. Licence not checked. |
| Arabic-DeepSeek-R1, [arXiv 2604.06421](https://arxiv.org/abs/2604.06421) (v1 7 Apr 2026) | abstract | A sparse MoE base; claims the highest OALL average. Size not in the abstract. |
| [Open Arabic LLM Leaderboard](https://huggingface.co/spaces/OALL/Open-Arabic-LLM-Leaderboard) | Space README | Space licence Apache 2.0. The v2 task list, from the Hala paper: AlGhafa, ArabicMMLU, EXAMS, MadinahQA, AraTrust, ArbMMLU-HT, ALRAGE. |
| QIMMA, [arXiv 2604.03395](https://arxiv.org/abs/2604.03395) (v1 3 Apr 2026) | abstract | An Arabic leaderboard that checks benchmark quality before scoring; over 52k samples; runs on LightEval. |
| BALSAM, [arXiv 2507.22603](https://arxiv.org/abs/2507.22603) (v1 30 Jul 2025) | abstract | 78 Arabic tasks, 52K examples, blind test sets. |

Small open models, from their cards (Arabic training as the card states it):

| Model | Params | Licence | Arabic per the card | Card numbers |
| --- | --- | --- | --- | --- |
| [SmolLM2-135M](https://huggingface.co/HuggingFaceTB/SmolLM2-135M) | 135M | Apache 2.0 | No (English) | HellaSwag 42.1, ARC 43.9, PIQA 68.4, MMLU cloze 31.5 |
| [SmolLM2-360M](https://huggingface.co/HuggingFaceTB/SmolLM2-360M) | 360M | Apache 2.0 | No (English) | HellaSwag 54.5, ARC 53.0, PIQA 71.7, MMLU cloze 35.8 |
| [Gemma 3 270M](https://huggingface.co/google/gemma-3-270m) | 270M | Gemma | "over 140 languages"; Arabic not named | Base: HellaSwag 40.9, PIQA 67.7, ARC-e 57.7; no multilingual scores at 270M |
| [LFM2-350M](https://huggingface.co/LiquidAI/LFM2-350M) | 354M | LFM Open License v1.0 | Yes, listed | MMLU 43.43, MMMLU 37.99, MGSM 29.52 |
| [Qwen3-0.6B-Base](https://huggingface.co/Qwen/Qwen3-0.6B-Base) | 0.6B | Apache 2.0 | 119 languages; Arabic not named | None on the card |
| [Falcon-H1-0.5B-Base](https://huggingface.co/tiiuae/Falcon-H1-0.5B-Base) | 0.5B | Falcon-LLM License | English only | MMLU 55.04, HellaSwag 56.3, GSM8k 60.2 |

None of these cards gives a separate Arabic score. Inferred: the open-licence
reference to beat near Zaki's planned 150M is LFM2-350M (Arabic in its
training, OALL v2 34.3 in the Hala paper), measured again in our harness;
Hala-350M is stronger but non-commercial.

## 8. Hardware and tooling

| Source | Read | What it says |
| --- | --- | --- |
| [NVIDIA T4 datasheet](https://www.nvidia.com/content/dam/en-zz/Solutions/Data-Center/tesla-t4/t4-tensor-core-datasheet-951643.pdf) | full text | 65 TFLOPS mixed FP16/FP32, 8.1 TFLOPS FP32, 16 GB GDDR6 at 300 GB/s, PCIe Gen3 x16 at 32 GB/s. No bf16 listed. |
| [NVIDIA CUDA GPUs](https://developer.nvidia.com/cuda-gpus) | page | T4 is compute capability 7.5 (Turing). |
| [FlashAttention README](https://github.com/Dao-AILab/flash-attention) | page | FlashAttention-2 and bf16 need Ampere or newer; Turing is served by a separate flash-attention-turing repository. |
| [Triton README](https://github.com/triton-lang/triton) | page | Supported NVIDIA GPUs: compute capability 8.0 and up. |
| [MegaBlocks README](https://github.com/databricks/megablocks) | page | Block-sparse MoE on Triton; grouped GEMM recommended for Hopper. |
| [PyTorch/XLA recompilation notes](https://github.com/pytorch/xla/blob/master/docs/source/notes/source_of_recompilation.md) | page | Data-dependent shapes such as `torch.nonzero` force recompilation, so TPU code needs static shapes. |
| [transformers `modeling_qwen3_moe.py`](https://raw.githubusercontent.com/huggingface/transformers/main/src/transformers/models/qwen3_moe/modeling_qwen3_moe.py) | full file | Router: linear (no bias), softmax, top-k, optional renormalisation. No shared expert. Dispatch loops over experts and adds results with `index_add_`. |
| [llama.cpp `src/llama-arch.cpp`](https://github.com/ggml-org/llama.cpp/blob/master/src/llama-arch.cpp) | file | Architectures `qwen3moe`, `olmoe` and `deepseek2` exist. |
| [TPU Research Cloud](https://sites.research.google/trc/about/) | page | Free Cloud TPUs for research; participants are expected to share their work. |
| [TRC FAQ](https://sites.research.google/trc/faq/) | page | TPUs are free for participants; other Google Cloud services are not. Participants use small VMs (n1-standard-2) to drive TPUs and Cloud Storage buckets for data. |
| [Cloud Billing budgets](https://cloud.google.com/billing/docs/how-to/budgets) | page | Spend cap budgets on a project "if supported for your service"; an alerts-only budget "doesn't automatically cap" usage or spending. |
| [Disable billing with notifications](https://cloud.google.com/billing/docs/how-to/disable-billing-with-notifications) | page | A budget can trigger a function that disables billing on the project. Notifications arrive with a delay, and disabling billing stops every service; resources "might be irretrievably deleted". |
| [Colab FAQ](https://research.google.com/colaboratory/faq.html) | page | Resources are not guaranteed and usage limits fluctuate and are not published. Free notebooks run for at most 12 hours; GPU access on the free tier is "heavily restricted"; Colab favours users who are actively programming; using multiple accounts to work around limits is disallowed. |
| [Colab Additional Terms](https://research.google.com/colaboratory/tos_v6.html) | full text | Last modified 2026-08-13. No non-commercial clause. Forbids sharing account access, using someone else's account, and selling, renting or otherwise providing access to Colab to a third party. |
| [Kaggle Terms of Use](https://www.kaggle.com/terms) | quoted by the owner on 2026-12-09; the page did not render outside a browser for us | "You will only use the Services for your own internal, personal, non-commercial use, and not on behalf of or for the benefit of any third party". The reason company runs do not use Kaggle. |
| [ArabicMMLU](https://huggingface.co/datasets/MBZUAI/ArabicMMLU), [MadinahQA](https://huggingface.co/datasets/MBZUAI/MadinahQA) | Hub licence tags | Both CC BY-NC 4.0. Internal evaluation only (`docs/EVAL.md` section 6). |
| Hoffmann et al. 2022, Chinchilla, [arXiv 2203.15556](https://arxiv.org/abs/2203.15556) | abstract | Compute-optimal training scales parameters and tokens equally: double one, double the other. The ratio of about 20 tokens per parameter often quoted from it is not in the abstract. Used to size the tiny runs. |
| [FLORES+](https://huggingface.co/datasets/openlanguagedata/flores_plus) | dataset card | Gated with automatic approval, CC BY-SA 4.0; dev files include `arb_Arab`, `arz_Arab` and `eng_Latn`. |
| [PyTorch 2.15 AMP docs](https://docs.pytorch.org/docs/2.15/amp.html) | page, "Gradient Scaling" | fp16 gradients with small magnitudes "flush to zero" (underflow); gradient scaling multiplies the loss by a scale factor so gradients stay representable, and they are unscaled before the optimizer step. Basis of E0's fp16 training on a T4. Opened 2026-12-09 with E0. |
| [Mistral-7B-v0.3 model card](https://huggingface.co/mistralai/Mistral-7B-v0.3) | card and `tokenizer.json` at `caa1feb0e54d415e2df31207e5f4e273e33509b1` | Apache 2.0; "Extended vocabulary to 32768". Only its tokenizer file is used, as E0's stand-in (O13 in `docs/ROADMAP.md`); we measured 1.49 tokens per English word and 5.14 per Arabic word on E0's sample. Opened 2026-12-09 with E0. |
| [FineWeb-Edu](https://huggingface.co/datasets/HuggingFaceFW/fineweb-edu) | Hub API licence tag; config `sample-10BT` at `87f09149ef4734204d70ed1d046ddc9ca3f2b8f9` | `license:odc-by`. English text for E0's token sample. Opened 2026-12-09 with E0. |
| [FineWeb-2](https://huggingface.co/datasets/HuggingFaceFW/fineweb-2) | dataset card; config `arb_Arab` at `af9c13333eb981300149d5ca60a8e9d659b276b9` | ODC-By. Arabic text for E0's token sample. Opened 2026-12-09 with E0. |
| [Hub storage limits](https://huggingface.co/docs/hub/storage-limits) | page | Private storage: 100 GB for a free user or org; 1 TB plus pay-as-you-go for PRO. Usage counts large files "including previous versions that the history still references". Deleting only the pointers frees nothing; `super_squash_history` removes LFS history, cannot be undone, and the quota reflects it "within 36 hours". Recommendations: under 100k files per repository, under 10k per folder, files under 200 GB (500 GB hard limit), and around 50 to 100 files per commit. Opened 2026-12-09 for decision 21. |
| [Hub rate limits](https://huggingface.co/docs/hub/rate-limits) | page | Per 5-minute window, free user: 1,000 Hub API requests, 5,000 resolver (file download) requests, 200 pages. The table is dated September 2025, and free limits are "subject to change". Limits on repository creation and commits exist but are not published. Pass `HF_TOKEN` to avoid anonymous limits. `huggingface_hub` 1.2.0 and later retries on 429. Downloads also count against a separate egress allowance. Opened 2026-12-09 for decision 21. |
| [Hub download analytics](https://huggingface.co/docs/hub/download-analytics) | page, "Egress overview" | Egress allowance counts bytes downloaded through the Hugging Face CDN over 30 days. The page does not give the free plan's allowance. Opened 2026-12-09. |

## 9. Not verified

- Kaggle quotas (reference only; Kaggle is not used): 30 hours a week of
  T4 x2, 12-hour sessions, 20 hours a week of TPU. Taken from ZakiPipeline
  `docs/RESEARCH.md` section 6.2. `[CONFIRM 2026-12-09]`
- Colab free tier: which GPU a session gets and how many GPU hours a week are
  available. Colab does not publish them; the plan assumes one T4 and 10 to 20
  hours a week. `[CONFIRM 2026-12-09]`
- TRC grant: TPU type, count and length, if a grant arrives (the application
  sent on 2026-05-24 has had no reply). `[CONFIRM 2026-12-09]`
- Whether Compute Engine, Cloud TPU and Cloud Storage support spend cap
  budgets. `[CONFIRM 2026-12-09]`
- Whether MegaBlocks, `torch.compile` (Inductor generates Triton) or any
  Triton kernel runs on a T4. Triton lists 8.0 and up; older versions may
  still work. `[CONFIRM 2026-12-09]`
- The earlier Zaki-Alpha MoE line (481M active, 1.26B total) is named only in
  the `alpha/src/zaki.py` docstring in ZakiPipeline. Its results, code and
  routing are unknown. `[CONFIRM 2026-12-09]`
- The Chinchilla ratio of about 20 tokens per parameter (full text not read).
  `[CONFIRM 2026-12-09]`
- Hugging Face free tier, for decision 21: the commit and repository-creation
  rate limits (not published), the free egress allowance (not stated on the
  egress page), whether uploads are blocked while the quota still counts
  squashed history (up to 36 hours), and whether Zaki's private repositories
  share D-MoE's 100 GB. `[CONFIRM 2026-12-09]`
- Colab upload speed to the Hub for a 1.17 GB checkpoint. Not measured.
  `[CONFIRM 2026-12-09]`
- Abstract-only rows give the paper's own claims. We have not reproduced any
  of them.
- Added 2026-12-09 with the dynamic-experts revision. H-Net's released
  weights (`cartesia-ai` on Hugging Face) were not opened and are not used.
  LongCat-Flash does not give the value of μ in its bias update. DynMoE gives
  two different expert caps and three different add/remove intervals. EvoMoE
  does not give its mask ratio or the shape of its temperature schedule.
  Lifelong-MoE gives 32 and 40 as its largest expert count. Expert Upcycling
  is dated 2026 and its peer review status was not checked.
  `[CONFIRM 2026-12-09]`
- Added 2026-12-10 with sections 3b and 7a. TriRoute's (arXiv 2607.06601)
  result tables are labelled illustrative by its authors; none of its numbers
  is used. The Jais 2 card, Nile-Chat's licence and Arabic-DeepSeek-R1's size
  were not checked. Matryoshka MoE's Table 1 top-p rows look copied from its
  global-batch rows. DirMoE's baseline rows other than Switch appear to come
  from earlier papers (inferred). Peer review status of the 2026 preprints
  was not checked. `[CONFIRM 2026-12-10]`
