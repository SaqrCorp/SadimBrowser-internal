# CGS: literature survey, 2024 to 2026-12-09

Status: written 2026-12-09; §16 added the same day by a second pass on the
evidence for and against each v6.0 module, after the first v6.0 CPU ladder
([V6.md](V6.md) §3); §17 added 2026-12-10 by a third pass and §18 added
2026-12-15 by a fourth pass (recall in SSMs, Hebbian memory, seed noise and
training on free GPUs). Extends [RESEARCH.md](RESEARCH.md) (the reading list
behind the questions in [VISION.md](VISION.md)) with recent architecture and
training work that could change what CGS tests. Every arXiv entry, blog, model
card and repository below was opened on 2026-12-09; code licences come from the
repository's LICENSE file or the GitHub licence API. OpenReview pages showed a
browser check and were not read. Claims are the authors' own unless the
"Reproduced?" column says otherwise; nothing here has been reproduced by Saqr
Tech.

**How to read the "Ablation" column.** The plan's rules
([ROADMAP.md](ROADMAP.md) §6): one module changed per run against v6.0, 10M to
50M parameters first, no third-party synthetic data (decision 6), and no code
under a non-commercial licence in company work. "Yes" means it fits those rules
as one run; "Later" means it fits only at 100M or after another result; "No"
means it does not fit at this scale or under these rules. Proposed runs are in
[ROADMAP.md](ROADMAP.md) §6.1 and §6.1.1. Decisions 25 to 29 accepted P1, P7 to
P9, P11, P12 stage 1 and P16 (and the liveness and protocol checks of P8, P10,
P11, P12, P14, P15 and P16); the rest remain proposals.

**Modules and contracts.** Backbone: [mamba-backbone.md](contracts/mamba-backbone.md).
Memory: [hebbian-memory.md](contracts/hebbian-memory.md). Self-vector (SV):
[self-vector.md](contracts/self-vector.md). Curiosity:
[curiosity.md](contracts/curiosity.md). Fitra: [fitra.md](contracts/fitra.md).
Coherence: [coherence-loss.md](contracts/coherence-loss.md).

## 1. Citation checks (closed the 2026-12-09 §11.3 item on citation checks)

| Name in the legacy files | Real source | Finding |
|---|---|---|
| "GatedDeltaNet-2" (preplan) | [Hatamizadeh et al., Gated DeltaNet-2, arXiv 2605.22791](https://arxiv.org/abs/2605.22791), May 2026, accepted at NeurIPS 2026 | Exists. Replaces the delta rule's single write strength with separate channel-wise erase and write gates; reduces to Kimi Delta Attention and then Gated DeltaNet as the gates collapse. Best of the tested layers at 1.3B and 100B tokens (authors). Official code [NVlabs/GatedDeltaNet-2](https://github.com/NVlabs/GatedDeltaNet-2) is under the NVIDIA Source Code License-NC (research only, so not usable for company work); an MIT layer exists in [flash-linear-attention](https://github.com/fla-org/flash-linear-attention). An independent paper reports training instability in long-context runs ([Zhang et al., arXiv 2611.34051](https://arxiv.org/abs/2611.34051)) |
| "Mamba3" (preplan) | [Lahoti et al., Mamba-3, arXiv 2603.15569](https://arxiv.org/abs/2603.15569), ICLR 2026 (oral) | Exists. Exponential-trapezoidal discretisation, a complex-valued state (equivalent to a data-dependent rotary embedding) that solves state-tracking tasks Mamba-2 cannot, and a MIMO variant. Reports Mamba-2 perplexity with half the state size, and +0.6 points over Gated DeltaNet at 1.5B (+1.8 for MIMO). Code in [state-spaces/mamba](https://github.com/state-spaces/mamba) (Apache-2.0) |
| "NeurIPS 2025 best paper" gated attention (`sidra.py`, `CGS.py`) | [Qiu et al., Gated Attention for Large Language Models, arXiv 2505.06708](https://arxiv.org/abs/2505.06708) | Confirmed as one of four NeurIPS 2025 Best Papers ([NeurIPS blog, 2025-11-26](https://blog.neurips.cc/2025/11/26/announcing-the-neurips-2025-best-paper-awards/)). The gate is a sigmoid applied to each head's attention output before the output projection, computed from the current token's hidden state, with separate parameters per head. The legacy code's gate is one learned constant per head on the softmax weights, which is a different mechanism ([contracts/mamba-backbone.md](contracts/mamba-backbone.md) §6). Tested on 1.7B dense and 15B MoE models. Code [qiuzh20/gated_attention](https://github.com/qiuzh20/gated_attention) (MIT) |

## 2. Linear attention and state-space layers

| Work | Date, venue | Claim | Scale | Code (licence) | Reproduced? | Touches | Ablation |
|---|---|---|---|---|---|---|---|
| [DeltaNet, parallel form, Yang et al.](https://arxiv.org/abs/2406.06484) | 2024-06, NeurIPS 2024 | Chunkwise-parallel training of the delta rule; beats Mamba and GLA | 1.3B, 100B tokens | fla (MIT) | Yes, a standard baseline | Memory | Yes: this is the delta-rule half of ablation 2 |
| [Gated DeltaNet, Yang et al.](https://arxiv.org/abs/2412.06464) | 2024-12, ICLR 2025 | A decay gate for fast erasure plus the delta rule for targeted writes beats Mamba-2 and DeltaNet | 0.4B to 1.3B | NVlabs (NC); fla (MIT) | Yes: used in Qwen3-Next | Memory, backbone | Yes (ablation 2 and 5) |
| [Gated DeltaNet-2](https://arxiv.org/abs/2605.22791) | 2026-05, NeurIPS 2026 | §1 | 1.3B | NC; fla (MIT) | Instability reported by others | Memory | Later |
| [KDA+, Zhang et al.](https://arxiv.org/abs/2611.34051) | 2026-11, preprint | Bounds state growth in GDN-2-style erase gates | 1.6B | None found | No | Memory | No (too new) |
| [DeltaProduct, Siems et al.](https://arxiv.org/abs/2502.10297) | 2025-02, NeurIPS 2025 | Several Householder steps per token improve state tracking | 0.2B to 0.8B | [automl/DeltaProduct](https://github.com/automl/DeltaProduct) (MIT) | No | Memory | Later (cost grows with steps) |
| [Mamba-2, Dao and Gu](https://arxiv.org/abs/2405.21060) | 2024-05, ICML 2024 | Structured state-space duality; 2 to 8 times faster than Mamba | to 2.7B | Apache-2.0 | Yes (Nemotron-H, Falcon-H1) | Backbone | Baseline |
| [Mamba-3](https://arxiv.org/abs/2603.15569) | 2026-03, ICLR 2026 | §1 | to 1.5B | Apache-2.0 | Partly: beaten by GDN-2 in NVIDIA's own comparison | Backbone | Yes, as a variant of ablation 5, if its kernels run on a T4 (not checked) |
| [Kimi Linear (KDA), Kimi Team](https://arxiv.org/abs/2510.26692) | 2025-10, report | Channel-wise gated delta rule; a 3:1 KDA to attention hybrid beats full attention | 48B total, 3B active | [MoonshotAI/Kimi-Linear](https://github.com/MoonshotAI/Kimi-Linear) (MIT) | Used as a baseline by others; the full-attention claim is the authors' | Memory | Yes, as a variant of ablation 2 |
| [RWKV-7 "Goose", Peng et al.](https://arxiv.org/abs/2503.14456) | 2025-03 | Generalised delta rule with vector gates | 0.19B to 2.9B | Apache-2.0 | Community models; benchmarks are the authors' | Backbone, memory | Later |
| [Log-linear attention, Guo et al.](https://arxiv.org/abs/2506.04761) | 2025-06, ICLR 2026 | A logarithmically growing set of states on top of Mamba-2 or GDN | 0.8B | Repository has no licence; fla layer (MIT) | No | Backbone | No |
| [PaTH, Yang et al.](https://arxiv.org/abs/2505.16381) | 2025-05, NeurIPS 2025 | Data-dependent Householder position encoding beats rotary embeddings | 0.76B | fla (MIT) | No | Attention layers in a hybrid | Later |
| [MesaNet, von Oswald et al.](https://arxiv.org/abs/2506.05233) | 2025-06, ICLR 2026 | Memory that solves an in-context regression exactly at each step | ~1B | fla (MIT) | No | Memory | Later (extra compute) |

## 3. Hybrids

| Work | Date | Claim | Scale | Code or weights (licence) | Reproduced? | Touches | Ablation |
|---|---|---|---|---|---|---|---|
| [Qwen3-Next](https://huggingface.co/Qwen/Qwen3-Next-80B-A3B-Instruct) (model card) | 2025-09 | 48 layers as 12 blocks of 3 Gated DeltaNet and 1 gated attention | 80B, 3B active | Weights Apache-2.0 | Production | Backbone | Pattern for the 100M hybrid |
| [Nemotron-H](https://arxiv.org/abs/2504.03624) | 2025-04 | Mostly Mamba layers with a few attention layers; up to 3 times faster inference | 8B, 56B | Custom NVIDIA licences | Authors' | Backbone | Pattern only |
| [Falcon-H1](https://arxiv.org/abs/2507.22448) | 2025-07 | Attention and SSM heads in parallel inside each layer | 0.5B to 34B | Weights under TII's licence | Authors' | Backbone | Pattern only |
| [Jamba](https://arxiv.org/abs/2403.19887) | 2024-03 | Transformer, Mamba and MoE interleaved | 52B, 12B active | v0.1 weights Apache-2.0 | Authors' | Backbone | Pattern only |
| [MiniMax-01](https://arxiv.org/abs/2501.08313) | 2025-01 | Linear and softmax attention hybrid at scale | 456B | Code MIT | Reversed by its own makers (next row) | Backbone | No |
| [MiniMax-M2: why full attention](https://huggingface.co/blog/MiniMax-AI/why-did-m2-end-up-as-a-full-attention-model) | 2025-10 | The hybrid matched on common benchmarks but fell short on multi-hop reasoning at scale; low-precision state and tooling problems too | Production | n/a | n/a | Evaluation | Lesson: test recall and multi-hop, not perplexity alone |
| [Wang et al., hybrid layer ratios](https://arxiv.org/abs/2507.06457) | 2025-07 | Across 72 models, recall rises sharply once there is more than one full-attention layer per 3 linear layers; recommends gated linear layers at 3:1 to 6:1 | 340M, 1.3B | Checkpoints on HF | Is an independent study | Backbone | Guides the 100M hybrid |

## 4. Test-time memory

| Work | Date | Claim | Scale | Code (licence) | Reproduced? | Touches | Ablation |
|---|---|---|---|---|---|---|---|
| [TTT layers, Sun et al.](https://arxiv.org/abs/2407.04620) | 2024-07 | The hidden state is a small model trained online | 125M to 1.3B | ttt-lm-pytorch (MIT) | Built on by others; TTT-MLP is slow | Memory | Later |
| [Titans, Behrouz et al.](https://arxiv.org/abs/2501.00663) | 2024-12, preprint | Memory written by gradient "surprise", with momentum and forgetting | 340M to 760M | No official code | Mixed: [Titans Revisited](https://arxiv.org/abs/2510.09551) finds it does not always beat baselines | Memory, curiosity | Borrow the surprise-gated write only |
| [Miras](https://arxiv.org/abs/2504.13173) | 2025-04, preprint | A framework of memory objectives and retention rules | to 1.3B | None | No | Memory | Reading only |
| [ATLAS](https://arxiv.org/abs/2505.23735) | 2025-05, preprint | Optimises memory over a window of past tokens | to 1.3B | None | No; no code | Memory | No |
| [LaCT, Zhang et al.](https://arxiv.org/abs/2505.23884) | 2025-05, ICLR 2026 | Test-time training on very large chunks for hardware efficiency | to ~3B | MIT | No | Memory | No (long context) |
| [Nested Learning / Hope, Behrouz et al.](https://arxiv.org/abs/2512.24695) | 2025-12, NeurIPS 2025 poster | Treats optimisers as memories; a self-modifying model with a range of update speeds | to 1.3B | No official code | No. Presented by its company's blog as a new paradigm before any reproduction | Fast and slow memory | No |
| [Surprise as a signal, Mouchon](https://arxiv.org/abs/2606.31495) | 2026-06, single author | Prediction error from a small predictor gates memory writes | Vision, one seed | Not checked | No | Curiosity | Supporting idea only |

## 5. Gated attention, attention sinks and sparse attention

| Work | Date, venue | Claim | Scale | Code (licence) | Reproduced? | Touches | Ablation |
|---|---|---|---|---|---|---|---|
| [StreamingLLM, Xiao et al.](https://arxiv.org/abs/2309.17453) | 2023-09, ICLR 2024 | Keeping the first token's cache (the sink) fixes window attention | Llama-2 class | MIT | Yes | SV, if it acts as a persistent token | Diagnostic |
| [When attention sinks emerge, Gu et al.](https://arxiv.org/abs/2410.10781) | 2024-10, ICLR 2025 | Sinks appear in small models after enough training and come from softmax normalisation | Small to mid | MIT | Consistent with gated attention | SV, attention | Yes: measure sinks at 10M to 50M |
| [Gated attention, Qiu et al.](https://arxiv.org/abs/2505.06708) | 2025-05, NeurIPS 2025 Best Paper | §1. Removes sinks and massive activations; more stable training; better length extrapolation | 1.7B, 15B MoE | MIT | In Qwen production (same team); no small-scale replication found | Memory read, SV injection, attention | Yes: a few lines |
| [Softpick, Zuhri et al.](https://arxiv.org/abs/2504.20966) | 2025-04 | A rectified softmax that need not sum to one; no sinks | 340M, 1.8B | No licence | No | Attention | Later |
| [NSA, Yuan et al.](https://arxiv.org/abs/2502.11089) | 2025-02, ACL 2025 Best Paper | Trainable sparse attention (compress, select, window) | 27B | No official code; fla port (MIT) | Led to DSA | Attention | No (long context) |
| [DeepSeek-V3.2 (DSA)](https://arxiv.org/abs/2512.02556) | 2025-12 | Fine-grained sparse attention added to a trained model | 671B class | MIT | Production | Attention | No |
| [MoBA, Lu et al.](https://arxiv.org/abs/2502.13189) | 2025-02 | Block selection for attention, MoE style | Production | MIT | Production | Attention | No |

## 6. Mixture of experts (deferred by CGS_CONTEXT.md §6)

| Work | Date | Claim | Scale | Code (licence) | Touches | Ablation |
|---|---|---|---|---|---|---|
| [OLMoE](https://arxiv.org/abs/2409.02060) | 2024-09 | Fully open 1B-active, 7B-total MoE | 7B | Apache-2.0 | Backbone FFN | No (deferred) |
| [DeepSeekMoE](https://arxiv.org/abs/2401.06066) | 2024-01 | Fine-grained and shared experts | 2B to 145B | MIT | Backbone FFN | No |
| [Loss-free balancing, Wang et al.](https://arxiv.org/abs/2408.15664) | 2024-08 | A per-expert router bias replaces the balancing loss | to 3B | Not checked | Router | No |
| [Krajewski et al.](https://arxiv.org/abs/2402.07871) | 2024-02 | The advantage of MoE over dense grows with scale, so it is smallest at small budgets | Small to mid | Not checked | Planning | No: supports deferring MoE |

## 7. Multi-token prediction (deferred by CGS_CONTEXT.md §6)

| Work | Date | Claim | Scale | Code (licence) | Reproduced? | Touches | Ablation |
|---|---|---|---|---|---|---|---|
| [Gloeckle et al.](https://arxiv.org/abs/2404.19737) | 2024-04 | Gains grow with size; worse than the baseline for small models on code tasks, but helps induction heads form below about 100M non-embedding parameters | 0.3B to 13B; induction tests from 1M | Not checked | Used in modded-nanogpt | Objective | Later |
| [DeepSeek-V3](https://arxiv.org/abs/2412.19437) | 2024-12 | Sequential MTP modules | 671B | MIT | Industrial only | Objective | No |
| [MTP curriculum, Aynetdinov et al.](https://arxiv.org/abs/2505.22757) | ACL 2025 | Small models struggle with MTP; next-token first, then MTP, fixes it | Small | Not checked | Authors' | Objective | Yes, if MTP is revived |
| [Token Order Prediction, Zuhri et al.](https://arxiv.org/abs/2508.19228) | 2025-08 | Rank upcoming tokens instead of predicting them exactly; one extra output layer; beats NTP and MTP | 340M to 7B | Repository has no licence (write our own) | Authors' | Objective | Yes, if MTP is revived |
| [Future Summary Prediction, Mahajan et al.](https://arxiv.org/abs/2510.14751) | ICLR 2026 | A head predicts a summary of the long-range future | 3B, 8B | Not checked | Authors' | Objective, coherence loss | Later |

## 8. Byte-level models

| Work | Date | Claim | Scale | Code (licence) | Reproduced? | Touches | Ablation |
|---|---|---|---|---|---|---|---|
| [H-Net, Hwang et al.](https://arxiv.org/abs/2507.07955) | 2025-07 | Learned dynamic chunking; a one-stage byte H-Net beats a BPE transformer at matched compute | to ~1.3B equivalent | MIT; weights Apache-2.0 | Authors' | Tokeniser axis | Later (round 2, about 100M) |
| [Cartesia, From Tokens to Bytes I](https://www.cartesia.ai/blog/from-tokens-to-bytes-part-1) | 2026-10-28 | Claims more than 10 times compute and data efficiency against SmolLM3-3B for a two-stage byte H-Net; 3 to 5 times in controlled ladders | 3B class | Not checked | **No. Company blog; the baseline is their own re-run** | Tokeniser | No |
| [BLT, Pagnoni et al.](https://arxiv.org/abs/2412.09871) | 2024-12 | Entropy-based byte patches match token models at 8B | 8B | **CC BY-NC 4.0**; weights non-commercial | Authors' | Tokeniser | No (licence) |
| [MambaByte, Wang et al.](https://arxiv.org/abs/2401.13660) | COLM 2024 | Byte-level Mamba competes with subword transformers | ~1B | No official code | Authors' | Backbone, tokeniser | Later |

## 9. Optimisers and schedules

| Work | Date | Claim | Scale | Code (licence) | Reproduced? | Touches | Ablation |
|---|---|---|---|---|---|---|---|
| [Muon, K. Jordan](https://kellerjordan.github.io/posts/muon/) | 2024-12-08 | Orthogonalised updates for 2D weights; AdamW for embeddings, head and scalars | 124M to 1.5B | MIT | Yes | Recipe | Optimiser axis |
| [Muon is Scalable, Liu et al.](https://arxiv.org/abs/2502.16982) | 2025-02 | About 2 times AdamW's compute efficiency | 3B, 16B MoE | MIT | Partly: next row finds less | Recipe | Optimiser axis |
| [Fantastic Pretraining Optimizers, Wen et al.](https://arxiv.org/abs/2509.02046) | 2025-09, v3 2026-10 | Against tuned AdamW: matrix optimisers 1.4 times at 0.1B (the body gives about 1.3), 1.1 times at 1.2B; tuned scalar optimisers under 1.2 times; rankings can flip before the learning rate decays | 0.13B to 1.2B | marin (Apache-2.0) | Is the independent check | Method for every comparison | Method |
| [NorMuon, Li et al.](https://arxiv.org/abs/2510.05491) | 2025-10 | Per-neuron normalisation after orthogonalisation; +11% over Muon at 1.1B | 1.1B | MIT | Used in modded-nanogpt records | Recipe | Optimiser axis |
| [SF-NorMuon, Apte et al.](https://arxiv.org/abs/2605.23061) | 2026-05 | Schedule-free NorMuon; usable checkpoint at any step | 125M, 772M | Not checked | Authors' | Recipe, Colab preemption | Later |
| [SOAP, Vyas et al.](https://arxiv.org/abs/2409.11321) | 2024-09 | Adam in Shampoo's eigenbasis | 360M to 660M | MIT | Yes (about 1.3 times at 0.1B) | Recipe | Later (memory on a T4) |
| [AdaMuon](https://arxiv.org/abs/2507.11005), [MARS](https://arxiv.org/abs/2411.10438), [Dion](https://arxiv.org/abs/2504.05295), [Scion](https://arxiv.org/abs/2502.07529) | 2024 to 2025 | Muon and variance-reduction variants | Various | Apache-2.0 or MIT | **AdaMuon's "over 40%" and MARS's "large margin" are not borne out by Wen et al.** | Recipe | No |
| [MiniCPM (WSD schedule), Hu et al.](https://arxiv.org/abs/2404.06395) | 2024-04 | Warmup, stable, decay; cooldowns branched from one stable run give several budgets cheaply | 1.2B, 2.4B | Apache-2.0 | Widely reused | Recipe | Recipe for v6.0 (proposal P3) |
| [u-μP, Blake et al.](https://arxiv.org/abs/2407.17465) | 2024-07 | Hyperparameters transfer across sizes with unit scaling | Small to mid | Apache-2.0 | μP widely used | Recipe | Later (μP for SSM plus Hebbian state is not standard) |
| [modded-nanogpt](https://github.com/KellerJordan/modded-nanogpt) | Record 92, 2026-08-30 | 3.28 FineWeb loss in 0.665 minutes on 8×H100 | n/a | MIT | Community logs | Baseline | See note |

**Note for the GPT-2 race.** The current modded-nanogpt record is no longer a
124M model: it adds a hashed n-gram table of about 65B parameters, sampled
softmax and fp8. The "tuned GPT-2 124M" baseline must pin an older record commit
with a parameter count near 124M (proposal in [ROADMAP.md](ROADMAP.md) §4).

## 10. Residual variants

| Work | Date | Claim | Scale | Code (licence) | Reproduced? | Touches | Ablation |
|---|---|---|---|---|---|---|---|
| [DenseFormer, Pagliardini et al.](https://arxiv.org/abs/2402.02622) | 2024-02 | A learned weighted average of all earlier block outputs, a few thousand parameters | Small to mid | Apache-2.0 | Authors' | Backbone | Yes, cheapest residual test |
| [Hyper-Connections, Zhu et al.](https://arxiv.org/abs/2409.19606) | 2024-09 | Several learnable residual streams | OLMo 1B, 7B | Not checked | Partly; unstable at 27B per DeepSeek | Backbone | Later |
| [mHC, Xie et al.](https://arxiv.org/abs/2512.24880) | 2025-12 | Constrains hyper-connection mixing to keep an identity path; stable to 27B | 3B to 27B | No official code | Authors' | Backbone | No (benefit is large-scale stability) |
| [Value residual, Zhou et al.](https://arxiv.org/abs/2410.17897) | 2024-10 | Residual on attention values; same loss with fewer parameters | 82M to 468M | MIT | A variant is in modded-nanogpt | Attention only | No for a pure Mamba stack |
| [nGPT, Loshchilov et al.](https://arxiv.org/abs/2410.01131) | 2024-10 | Everything on the unit sphere; claims 4 to 20 times fewer steps | 0.5B, 1B | MIT | **No reproduction found; a large, unverified claim** | Backbone | No |

## 11. Small-model data efficiency

| Work | Date | Claim | Code (licence) | Touches | Ablation |
|---|---|---|---|---|---|
| [SmolLM2](https://arxiv.org/abs/2502.02737) | 2025-02 | Heavy overtraining with staged data mixes | Apache-2.0 | Recipe | Comparator only |
| [DCLM, Li et al.](https://arxiv.org/abs/2406.11794) | 2024-06 | Model-based quality filtering matters most | MIT | Data | Data axis |
| [FineWeb, Penedo et al.](https://arxiv.org/abs/2406.17557) | 2024-06 | Ablated filters; the Edu subset is much better on knowledge tests | Apache-2.0 (datatrove) | Data | Round 1 data |
| [BabyLM 2024 findings, Hu et al.](https://arxiv.org/abs/2412.05149) | 2024-12 | A hybrid causal and masked model won; compute predicts score | n/a | Data efficiency | Lessons only |
| [BabyLM findings, Warstadt et al.](https://arxiv.org/abs/2504.08165) | 2025-04 | Curriculum learning was largely unsuccessful | n/a | Curiosity | A warning for curiosity as a curriculum |

Filtering by a classifier selects human-written text; it does not add
model-generated text, so decision 6 does not cover it (our reading).

## 12. Arabic tokenisation and Arabic-first models

| Work | Date | Claim | Size | Weights (licence) | Touches |
|---|---|---|---|---|---|
| [AraToken, Kashirskiy et al.](https://arxiv.org/abs/2512.18399) | 2025-12 | Normalisation plus SentencePiece Unigram: fertility 1.199 against 1.35 | Tokeniser | Released per abstract, licence not checked | Round 2 tokeniser |
| [Tahakom recipes, AlOtaibi et al.](https://arxiv.org/abs/2510.13481) | 2025-10 | Arabic data curation, tokeniser design, evaluation fixes | n/a | Not checked | Tokeniser, data |
| [Jais](https://arxiv.org/abs/2308.16149) | 2023-08 | Arabic-centric 13B; family includes 590M | 13B; 590M | jais-family-590m Apache-2.0 | Nearest-size open Arabic reference for round 2 (proposal) |
| [Jais 2, Anwar et al.](https://arxiv.org/abs/2608.13580) | 2026-07 | From scratch with an Arabic vocabulary; leads open models on OALL v2 | 8B, 70B | Apache-2.0, gated | Reference |
| [ALLaM, Bari et al.](https://arxiv.org/abs/2407.15390) | 2024-07 | Vocabulary expansion and mixed Arabic and English pretraining without English loss | 7B | Apache-2.0 | Reference |
| [Fanar](https://arxiv.org/abs/2501.13944) | 2025-01 | Star 7B from scratch; Prime 9B from Gemma-2 | 7B, 9B; Fanar-2 27B | Apache-2.0 | Reference |
| [SILMA](https://huggingface.co/silma-ai/SILMA-9B-Instruct-v1.0) | 2024-08 | Gemma-based Arabic instruct model | 9B | Gemma terms | Reference |
| [Nile-Chat, Shang et al.](https://arxiv.org/abs/2507.04569) | 2025-07 | Egyptian Arabic in Arabic and Latin script | 4B to 12B | Gemma terms | Egyptian evaluation ideas |
| [NileChat, El Mekki et al.](https://arxiv.org/abs/2505.18383) | EMNLP 2025 | Egyptian and Moroccan 3B | 3B | Qwen research licence | Its data is partly synthetic (not usable) |
| [AceGPT](https://arxiv.org/abs/2309.12053), [Atlas-Chat](https://arxiv.org/abs/2409.17912) | 2023, 2024 | Arabic and Darija instruct models | 2B to 70B | Various | SFT data includes GPT output (not usable) |
| [101 Billion Arabic Words, Aloui et al.](https://arxiv.org/abs/2405.01590) | 2024-04 | Cleaned Arabic Common Crawl | n/a | Licence not checked | Round 2 data candidate |

## 13. Self-models, identity and calibration

| Work | Date | Claim | Scale | Code (licence) | Touches | Use |
|---|---|---|---|---|---|---|
| [Kadavath et al.](https://arxiv.org/abs/2207.05221) | 2022 | Larger models are calibrated; a P(IK) head can be trained | to 52B | n/a | SV, calibration | P(IK) probe as the SV's control (P5) |
| [R-Tuning, Zhang et al.](https://arxiv.org/abs/2311.09677) | NAACL 2024 | Refusal data from the model's own knowledge gaps teaches abstention | 3B to 13B | No licence | "I don't know" | SFT stage; uses no third-party model ([PHILOSOPHY.md](PHILOSOPHY.md) §3.2) |
| [Semantic entropy, Farquhar et al.](https://www.nature.com/articles/s41586-024-07421-0) | Nature 2024 | Entropy over meaning clusters detects confabulation | Large | BSD-3-Clause-Clear | Calibration | Later (needs an entailment model) |
| [Conformal abstention, Yadkori et al.](https://arxiv.org/abs/2405.01563) | 2024 | Bounds the hallucination rate post hoc | Large | Not checked | Calibration | Later |
| [Looking Inward, Binder et al.](https://arxiv.org/abs/2410.13787) | 2024-10 | A model predicts its own behaviour better than another model trained on its outputs | GPT-4 class, Llama-3 | No licence | SV | An evaluation protocol for the SV (P5) |
| [Emergent introspective awareness, Lindsey](https://arxiv.org/abs/2601.01828) | 2026-01 | Concept-injection tests; introspection is unreliable and strongest in the most capable models | Claude Opus 4 | n/a | SV | No evidence at small scale |
| [The Missing "I Don't Know", Ravikumar](https://arxiv.org/abs/2609.17686) | AACL 2026 | Benchmarks give no credit for declining; report abstention beside accuracy | n/a | n/a | Evaluation | Adopt the reporting |

No work opened here shows a self-model, introspection or a persistent identity
vector helping at 10M to 50M parameters. A CGS claim of that kind would be new
and needs its own controls (P5).

## 14. Flags: claims not to rely on

- Cartesia's "more than 10 times" H-Net efficiency: company blog, own baseline,
  no reproduction.
- nGPT's 4 to 20 times fewer steps: no reproduction found.
- Nested Learning / Hope: no official code, no reproduction; promoted as a new
  paradigm before either.
- ATLAS and Miras: no code, not reproduced. Titans: reproduction mixed.
- AdaMuon (over 40%) and MARS (large margin): contradicted by the equal-tuning
  study of Wen et al.
- Gated DeltaNet-2: an independent report of instability; official code is
  non-commercial.
- Gated attention: strong evidence, but only at 1.7B and above; no small-scale
  replication found.
- Kimi Linear's "beats full attention": the authors' own comparison.
- The Dragon Hatchling's "rivals GPT2-architecture Transformer performance" at
  10M to 1B: the authors' own comparison, with very wide sparse positive keys,
  not CGS's dense 64-dimensional ones (§16.1).
- Steering state-space models by scaling bottleneck activations
  ([Mohan, arXiv 2602.22719](https://arxiv.org/abs/2602.22719)) reports +8.27%
  on Mamba-130M; not replicated, and some reported cells read 100.00%. Not used.
- Single-author, single-setting seed-variance numbers
  ([Dwyer, arXiv 2606.13370](https://arxiv.org/abs/2606.13370)) are used in
  §16.5 only as a weak upper reference, never as a pass mark.

## 15. Not checked

OpenReview pages; GitHub licences marked "Not checked"; whether Mamba-3, fla or
Triton kernels run on a T4 (no bf16, limited Triton support), which the
throughput benchmark ([ROADMAP.md](ROADMAP.md) §3) answers. None of the Triton
or CUDA kernels runs on TPU; TRC runs need pure-PyTorch references.

## 16. Evidence for and against each v6.0 module (second pass, 2026-12-09)

Why this pass: the first v6.0 CPU ladder ([V6.md](V6.md) §3) passed some liveness
tests and failed others (SV-L, FI-L, MB-L, CU-I2, HM-P1). This section asks, per
module, what 2024 to 2026 work says for and against the module, and what it says
about how the module is tested. Every paper below was opened on 2026-12-09 (arXiv
abstract page and the HTML full text; existence and title re-checked against the
abstract page). Quoted numbers are the authors' (**reported**); our own run
numbers carry their run id (**verified**); exact algebra is **verified
(derivation)**; estimates and readings are **hypothesis**. The arXiv export API
rate-limited the searches (HTTP 429), so discovery also used the arxiv.org search
pages. Code licences in this section were not checked unless stated.

The tests these findings imply are P7 to P16 in [ROADMAP.md](ROADMAP.md) §6.1.1
and the "Accepted tightening" block in each contract's §4. The owner accepted the
recommendations on 2026-12-09 (decisions 25 to 29, ROADMAP §11.4.2); P10's arms,
P12 stage 2 and P13 remain proposals. Accepted thresholds do not move (rule 4).

### 16.1 Hebbian memory ([hebbian-memory.md](contracts/hebbian-memory.md))

| Work | Date | What it shows (reported) | Scale | For or against | Test it implies |
|---|---|---|---|---|---|
| [Zoology, Arora et al., 2312.04927](https://arxiv.org/abs/2312.04927) | 2023-12 (ICLR 2024) | Associative-recall tokens "account for 82%" of the perplexity gap between gated convolutions and attention, though they are 6.4% of Pile tokens. MQAR protocol: learning rates swept over `logspace(-4,-2,4)`, maximum test accuracy reported | Synthetic, 2 layers; up to 360M | Sharpens | Report MQAR as a grid over pairs and gap, with a learning-rate sweep, not one point (P8) |
| [Based, Arora et al., 2402.18668](https://arxiv.org/abs/2402.18668) | 2024-02 | "the larger the recurrent state size, the better recall"; recall needs state that grows with the number of pairs | to 1.3B | Against, at load | The 64×64 trace has a ceiling; test where it binds (P8) |
| [DeltaNet, parallel form, Yang et al., 2406.06484](https://arxiv.org/abs/2406.06484) | 2024-06 | The Hebbian-like rule "has limited memory capacity"; DeltaNet "performs perfectly" on MQAR at length 512 with 64 pairs; L2-normalised keys beat L1 (SWDE 23.8 against 14.5 at 340M) | 340M to 3B | Against the Hebbian write; for unit keys | A delta-rule arm (P1) on the P8 grid |
| [Gated DeltaNet, 2412.06464](https://arxiv.org/abs/2412.06464) | 2024-12 | Decay "uniformly decays all key-value associations"; pass-key retrieval at 8K: Mamba2 30.4, Gated DeltaNet 91.8 | 1.3B | Against decay-only writes | Long-gap cells in P8 |
| [Longhorn, Liu et al., 2407.14207](https://arxiv.org/abs/2407.14207) | 2024-07 | Updates derived from an online-regression objective; "1.8x improvement in sample efficiency compared to Mamba" | 120M to 1.3B | Against ad hoc decay | Background for P1 |
| [Test-time regression, Wang et al., 2501.12352](https://arxiv.org/abs/2501.12352) | 2025-01 | "linear attention solves MQAR perfectly" when the model dimension equals the number of pairs (64) and "can no longer" at 128; the task needs "no forgetting mechanism"; the key is built from the previous token by a short convolution | Synthetic, d 64 | Mixed: for the Hebbian read up to about d_k pairs, against the decay | P8; the key must carry token t−1 |
| [TTT layers, Sun et al., 2407.04620](https://arxiv.org/abs/2407.04620) | 2024-07 | At 125M, perplexity 15.91 for linear attention against 11.09 for TTT-Linear | 125M to 1.3B | Against plain Hebbian | Later |
| [Titans, 2501.00663](https://arxiv.org/abs/2501.00663) | 2024-12 | Ablation: linear memory perplexity 28.49 against 27.01 for the full memory; without persistent memory 27.63 | 340M to 760M | Against the linear form; small gain from persistent memory | P10 |
| [Titans Revisited, Di Nepi et al., 2510.09551](https://arxiv.org/abs/2510.09551) | 2025-10 | "persistent tokens alone have negligible or even negative effects"; memory updates alone "insufficient" with a frozen backbone | Small | Against the slow buffer's premise | P10 |
| [Revisiting associative recall, Okpekpe and Orvieto, 2508.19029](https://arxiv.org/abs/2508.19029) | 2025-08 | For recurrent models, recall success is "confined to an extremely narrow window of learning rates"; the Zoology grid can miss it | Synthetic, more than 3,000 runs | Sharpens | One learning rate is not evidence; sweep per arm (P8, P16) |
| [Anatomy of associative recall, Boesch and Wee, 2609.16183](https://arxiv.org/abs/2609.16183) | 2026-09 | Training is a "lock-in lottery": 1/10 seeds lock in without a distance curriculum, 7/10 with one; decay's apparent recall cost "dissolves at 20 seeds (p = 0.86)"; a rebinding control (deranged key-value bindings, scored on the original value) separates a real retriever from a heuristic | About 29k parameters | Sharpens (the strongest methods paper found) | Rebinding control and lock-in rate over 10 seeds (P8) |
| [Eliciting recall capacity, Lindqvist and Orvieto, 2611.32969](https://arxiv.org/abs/2611.32969) | 2026-11 | Linear attention and DeltaNet retrieve about S/32 pairs (S = state size) at vocabulary 8,192; gated variants "converge more slowly"; recall hits are "about 1.7% of tokens" in FineWeb-Edu, so LM training gives recall little signal | Synthetic and LM | Sharpens | Expect about 128 pairs for a 64×64 trace without decay (hypothesis); test recall on synthetic tasks, not only bits per byte |
| [Hebbian and gradient plasticity, Chaudhary, 2510.21908](https://arxiv.org/abs/2510.21908) | 2025-10 | The same decayed outer-product form with a learned, input-dependent rate: copy recall 0.727 ± 0.007 against 0.721 ± 0.025 without plasticity, 3 seeds | 2 layers, d 128 | Weak for: the gain is inside noise | Supports a learned write rate as a later arm |
| [The Dragon Hatchling, Kosowski et al., 2509.26507](https://arxiv.org/abs/2509.26507) | 2025-09 | Hebbian working memory in a model that "rivals GPT2-architecture Transformer performance" at 10M to 1B | 10M to 1B | For Hebbian state, but with very wide, sparse, positive keys | Not CGS's regime; flagged in §14 |
| [Sequence composition, Zhao et al., 2402.13991](https://arxiv.org/abs/2402.13991) | 2024-02 | Context from earlier unrelated documents is "distracting"; masking within documents raises knowledge memorisation exact match by 12.3% (2K) and 37.5% (8K) | 1.3B | Against carrying state across documents | P10: the slow buffer averages unrelated sequences |

**Analysis (hypothesis, from first principles and a Monte Carlo run by
[code]smith in its sandbox on 2026-12-09, not a model run).** With `γ_f = 1/128`, a
pair written n tokens ago keeps `(1 − γ)^n` of a fresh write: 0.88 at 16, 0.61 at
64, 0.37 at 128, 0.13 at 256, 0.02 at 512; the half-life is 88 tokens (verified
(derivation)). With every token writing, the trace's crosstalk noise settles at
about the size of one fresh write, so the signal-to-noise of a pair read n tokens
later is about `(1 − γ)^n`. An ideal memory of this form (perfect unit keys in 64
dimensions, decode by nearest stored value) recalls 8 pairs read at once with
accuracy 1.00, 32 pairs with 0.997, 64 with 0.90; after a further 256 filler
writes, 8 pairs fall to 0.37. **Reading:** the HM-P1 task (8 pairs, sequence 31)
is well inside the memory's capacity, so the failed run (verified,
`v6-l6-hm-p1-summary-20261209T182546Z`: difference −0.005, interval
[−0.0126, 0.0025]) is a learning failure, not a capacity limit. Candidate causes:
the read is scaled by `γ ≈ 0.008`, so gradients reaching `W_q`, `W_k`, `W_v` start
about 100 times smaller than the residual's; the key must come from token t−1
while the value comes from token t; a single learning rate; three seeds against a
lock-in lottery. The on/off KL of 1.21 (verified, `v6-l4-hebbian-20261209T180442Z`)
shows dependence, not retrieval: a bias path through `W_o` passes it too.

**Slow buffer (hypothesis).** `M_s` averages the end-of-sequence fast traces of
unrelated sequences, so it tends to a fixed map close to the average outer
product `E[k vᵀ]`, which holds no fact from any one sequence. Its slow-path KL of
0.427 on MQAR (verified, same run) is then a learned constant, which a trainable
matrix would supply as well. No 2024 to 2026 paper found tests cross-sequence
consolidation of a fast trace during pretraining; the nearest evidence is neutral
or negative (Titans, Titans Revisited, Zhao et al.).

### 16.2 Self-vector ([self-vector.md](contracts/self-vector.md))

| Work | Date | What it shows (reported) | Scale | For or against | Test it implies |
|---|---|---|---|---|---|
| [Massive activations, Sun et al., 2402.17762](https://arxiv.org/abs/2402.17762) | 2024-02 (COLM 2024) | A few activations "function as indispensable bias terms"; "setting them to their mean values does not hurt the model, suggesting their role is equivalent to simple constant biases"; zeroing them collapses LLaMA2-7B (perplexity 5.47 to inf), mean replacement keeps 5.47 | 7B, 13B | Against SV as a state: a constant at every position is a bias | Mean replacement beside zeroing in SV-L (P11) |
| [Optimal ablation, Li and Janson, 2409.09951](https://arxiv.org/abs/2409.09951) | 2024-09 | Component importance should be measured against the best constant replacement, not zero | Method | Sharpens | At inference `s` is frozen, so its best constant replacement is itself; inference-time liveness can show the SV is used, never that it is more than a bias (P11) |
| [When attention sinks emerge, Gu et al., 2410.10781](https://arxiv.org/abs/2410.10781) | 2024-10 | Sinks act "more like key biases"; at about 60M parameters on 5B tokens, validation loss 3.73 baseline, 3.72 with a learnable sink token or key and value biases | 14M to 1B | Sharpens SV-P1 | A well-motivated bias moved loss by 0.01 nats (0.13% to 0.40% given rounding); an SV-P1 pass at 0.5% would be surprising (hypothesis) |
| [Mamba®, Wang et al., 2405.14858](https://arxiv.org/abs/2405.14858) | 2024-05 | Vision Mamba also has high-norm artifact tokens; "evenly inserting registers" helps: 83.0% against 81.8% ImageNet | Vision, to 341M | Weak for: SSMs want input-independent slots, as tokens | A register or learned-initial-state arm (later) |
| [Hymba, Dong et al., 2411.13676](https://arxiv.org/abs/2411.13676) | 2024-11 | 128 learned meta tokens: commonsense 45.16 to 45.59, recall 48.04 to 51.79 at 300M and 100B tokens | 300M to 1.5B | For learned persistent memory, but as prefix tokens | In a pure Mamba a learned prefix is a learned initial state; a later control for the SV |
| [Bias-only adaptation, Sinii et al., 2505.18706](https://arxiv.org/abs/2505.18706) | 2025-05 | One trained vector per layer "matches the accuracy of fully RL-tuned reasoning models" (Qwen2.5-1.5B 23.2 against 22.7) | 1.5B to 8B | For vectors carrying behaviour; names the control | A plain learned bias arm for SV-P1 (P11) |
| [Confidence regulation neurons, Stolfo et al., 2406.16254](https://arxiv.org/abs/2406.16254) | 2024-06 | Entropy neurons write to "an effective null space of the unembedding" and change confidence, not ranking | GPT-2 small to 7B | Sharpens | Report how much of an ablation's KL a single fitted temperature removes (P11) |
| [Tell me about yourself, Betley et al., 2501.11120](https://arxiv.org/abs/2501.11120) | 2025-01 | Models fine-tuned on implicit behaviours describe them; self-knowledge comes from the weights | 70B, GPT-4o | Against needing a self-vector for self-description | SV-P2 needs a no-SV control |
| [Emergent introspective awareness, Lindsey, 2601.01828](https://arxiv.org/abs/2601.01828) | 2026-01 | Injected concepts detected "about 20% of the time" at best; "highly unreliable" | Frontier | Against self-report as evidence at small scale | SV tests stay statistical, never self-report |
| [Entropy calibration, Cao et al., 2511.11966](https://arxiv.org/abs/2511.11966) | 2025-11 | Across 0.5B to 70B, "larger models are similarly miscalibrated as smaller ones" (scaling exponent about −0.05) | 0.5B to 70B | Neutral | Calibration gains, if any, are read against the no-SV arm, never assumed |

**Analysis (verified (derivation)).** With `s` frozen, the injection
`c = 0.05 · W_p s` is the same vector at every position, so the model equals one
whose input embedding table is `E + 1 cᵀ`. The head is tied to `E`, so the SV is
a rank-1 untying of the input embedding: a learned input bias. `W_p` trains by
gradient, so any `c` the update rule reaches is reachable by gradient too. Two
consequences: (1) at inference no liveness test can show the SV does more than a
bias; (2) SV-P1 can beat "no SV" only by supplying a bias the baseline lacks
(tested by a learned-bias arm) or through the moving `s` changing training
(tested by an arm with `s` frozen at its final value from step 0). The update's
fixed point is a statistic of the whole training set, so `s` holds nothing about
the current sequence. **Scale check (hypothesis):** if the model is roughly
calibrated, the KL from zeroing approximates the held-out loss increase. The tiny
L5 model reads bytes (one token per byte) at a held-out loss of 2.368 nats per
byte (verified, `v6-l5-20261209T180020Z`), so 0.5% of it is about 0.012 nats per
token; the observed 4.9e-4 (verified, `v6-l4-sv-20261209T180021Z`) is about 24
times smaller. At tiny size the SV at inference cannot carry an SV-P1-sized gain;
the 0.3B-token run should log the ablation's held-out loss change beside the KL.

### 16.3 Curiosity ([curiosity.md](contracts/curiosity.md))

| Work | Date | What it shows (reported) | Scale, stage | For or against | Test it implies |
|---|---|---|---|---|---|
| [Rho-1, Lin et al., 2404.07965](https://arxiv.org/abs/2404.07965) | 2024-04 | Only 26% of tokens show a notable loss drop during training; 11% stay hard, "likely due to high aleatoric uncertainty"; selecting tokens by excess loss against a reference model gives "up to 30%" few-shot gain on math | 1B, 7B; continued pretraining | For a reference-normalised surprise, against raw loss | Surprise should be measured against a reference, so noise does not score as novelty (P12 stage 2) |
| [ssToken, Qin et al., 2510.18250](https://arxiv.org/abs/2510.18250) | 2025-10 | "Retrospective excess loss" against an EMA copy of the model replaces a separate reference model; up to 4.3% over full-data fine-tuning | 3B to 14B; SFT | Sharpens | A reference without a second model: an EMA copy of Ψ (P12 stage 2) |
| [LLM-JEPA, Huang et al., 2509.14252](https://arxiv.org/abs/2509.14252) | 2025-09 | A latent-prediction term helps (54.38 ± 1.70 to 60.59 ± 1.01 on NL-RX-SYNTH from random init); "minimizing L_LLM does not implicitly minimize L_pred" | 1B to 2B | For latent prediction, but its gradient shapes the encoder; CGS detaches Ψ (CU-I1) | Does not transfer to the detached design |
| [Next-latent prediction, Teoh et al., 2511.05963](https://arxiv.org/abs/2511.05963) | 2025-11 (NeurIPS 2026) | Smooth L1 next-latent loss with stop-gradient on the target; at 1.3B and 100B tokens, average 59.21 against 58.82, "modest and not consistent"; the latent loss rises during the learning-rate cooldown | 1.3B; pretraining | Weak for; sharpens | Log S̄ through the cooldown; a rise there is the schedule, not novelty (P12) |
| [One-step next-latent prediction, Wang, 2609.36227](https://arxiv.org/abs/2609.36227) | 2026-09 | A memoryless one-step predictor hits a floor set by what cannot be predicted from the current observation; a short window lowers it (16-step error 0.056 against 0.778 on a hidden rotation) | Theory, synthetic | Against a memoryless h[t] to h[t+1] error as clean surprise | Ψ with a short window of past states as a later arm |
| [Titans, 2501.00663](https://arxiv.org/abs/2501.00663) | 2024-12 | Surprise is the memory's own gradient with momentum, gated per token by learned rates; without momentum perplexity 28.98 against 27.01 | 340M to 760M | For surprise-gated writes, per token | Per-token gating of the Hebbian write (P13), not a batch scalar |
| [EM-LLM, Fountas et al., 2407.09450](https://arxiv.org/abs/2407.09450) | 2024-07 (ICLR 2025) | Event boundaries where surprise exceeds a local window mean plus γ standard deviations; better than InfLLM on 80% of LongBench task groups | Inference only | For surprise with a short, stationary baseline | Windowed baseline as an alternative to the 0.99 EMA (P12) |
| [CDE, Dai et al., 2509.09675](https://arxiv.org/abs/2509.09675) | 2025-09 | A bounded perplexity bonus helps RL (+2.4 points average on Qwen3-4B-Base); "all decay schedules outperform the no-decay baseline" | 4B; post-training | For bounded curiosity, post-training only | Log how often `m` actually exceeds 1 (P12) |
| [Entropy mechanism, Cui et al., 2505.22617](https://arxiv.org/abs/2505.22617) | 2025-05 | "73% of the entropy consumption and 76% of the performance gain occurred in just the first 200 gradient steps" | 7B, 32B; post-training | Sharpens | Training signals are front-loaded, so a lagging baseline is most biased early |
| [BabyLM findings, Warstadt et al., 2504.08165](https://arxiv.org/abs/2504.08165) | 2025-04 (2023 challenge) | Most of the 13 curriculum attempts, surprisal ranking included, "did not produce consistent improvements" | 10M to 100M words | Against curiosity as a curriculum | Keep the expected null for CU-P1 |
| [RND, Burda et al., 1810.12894](https://arxiv.org/abs/1810.12894) | 2018 (mechanism only) | Forward-dynamics error is drawn to "local sources of entropy" (the noisy-TV problem); the bonus is "non-stationary" and is normalised by a running standard deviation | RL | Against raw dynamics error | Random-token probe (P12) |
| [SimSiam, Chen and He, 2011.10566](https://arxiv.org/abs/2011.10566) | 2020 (mechanism only) | 67.7 ± 0.1 linear accuracy with stop-gradient, 0.1 without (collapse) | Vision | For CU-I1's detach | Log the per-channel standard deviation of h/‖h‖ beside `e` |

**Analysis.** (1) In eval `μ` is a frozen scalar, so Spearman(S, loss) equals
Spearman(e, loss): dividing by a constant never changes ranks (verified
(derivation)). CU-L therefore never tests the baseline or `m`, the number the
module acts through; the 0.464 pass and the CU-I2 fail do not conflict. (2) The
CU-I2 value 0.136 is the minimum single-step S̄ over steps 50 to 500 (verified,
`v6-l5-20261209T180020Z`, `metric_curiosity_min_after50`); the maximum was 1.078.
(3) An EMA with decay 0.99 averages errors about 99 steps old. If the error falls
at a steady relative rate r per step, `S̄ = (1 − 0.99 e^r) / 0.01 ≈ 1 − 99 r`
(verified (derivation)): 0.90 at r = 0.001, 0.50 at 0.005, 0.25 at 0.0076, and 0
at 0.010 (half-life 69 steps). The L5 LM loss fell at an average of 0.0018 per step
(4.91 to 2.02 over 500 steps), giving a steady S̄ near 0.82, and lower while Ψ
itself is learning (hypothesis). Lag plus single-batch noise plausibly explains
the 0.136 minimum. (4) With S̄ below 1, `m = 1` on most steps, which is the
curiosity-off arm, so CU-P1 is null by construction. Even with a baseline that
centres S̄ on 1, `m − 1 = clip(S̄ − 1, 0, 1)` averages about σ/√(2π) for batch noise
σ, likely a few hundredths (hypothesis): curiosity can at most nudge the slow
rates.

### 16.4 Fitra ([fitra.md](contracts/fitra.md))

| Work | Date | What it shows (reported) | Scale | For or against | Test it implies |
|---|---|---|---|---|---|
| [Contrastive activation addition, Rimsky et al., 2312.06681](https://arxiv.org/abs/2312.06681) | 2023-12 (background) | A vector added at all positions moves refusal (0.56, 0.78, 0.86 at multipliers −1, 0, +1) but barely moves sycophancy (0.56, 0.63, 0.60) | 7B | For Fitra's form; some traits barely respond | FI-P3 as a dose-response sweep (P14) |
| [Refusal is one direction, Arditi et al., 2406.11717](https://arxiv.org/abs/2406.11717) | 2024-06 | In 13 chat models up to 72B, removing one direction stops refusal; adding it induces refusal | 1.8B to 72B | For the idea, against needing a module: ordinary training already puts the behaviour in one direction | FI-P2 against a direction extracted after the fact from the no-Fitra model (P14) |
| [Persona vectors, Chen et al., 2507.21509](https://arxiv.org/abs/2507.21509) | 2025-07 | Fine-tuning shifts along a persona vector correlate with the trait at r = 0.76 to 0.97, but cross-trait baselines reach 0.34 to 0.86; adding the vector during fine-tuning limits how much the weights learn the trait | 7B, 8B | Sharpens: a Fitra that carries the trait during SFT may leave the weights with less of it (hypothesis) | Specificity: zeroing `p` must change the target behaviour more than an equal-norm random direction (P14) |
| [Fine-tuning compromises safety, Qi et al., 2310.03693](https://arxiv.org/abs/2310.03693) | 2023-10 (background) | Harmfulness of Llama-2-7b-Chat 0.3% before, 50.0% after 10 harmful examples, 80.3% after 50; benign Alpaca fine-tuning 16.1%; 10 identity-shifting examples up to 87.3% (GPT-3.5) | 7B | Against durability | FI-P4 with 10- and 100-example contradicting sets and an identity-shift set (P14) |
| [Alignment a few tokens deep, Qi et al., 2406.05946](https://arxiv.org/abs/2406.05946) | 2024-06 | Attack success 1.5% to 22.4% after 2 gradient steps, 87.9% after 6; aligned and unaligned models differ mostly in the first few tokens | 7B | Sharpens | Retention as a curve over steps, and per-position KL (P14) |
| [TAR, Tamirisa et al., 2408.00761](https://arxiv.org/abs/2408.00761), critiqued by [Qi et al., 2412.07097](https://arxiv.org/abs/2412.07097) | 2024-08, 2024-12 | TAR reports durable removal (35.2 against 70.5 forget accuracy, chance 25.0); the critique finds that shuffling seeds and prompt templates alone recover about 45%, and 100 benign examples undo another defence | 8B | Against durability claims judged on one setting | FI-P4 over at least 3 seeds, 3 learning rates and 2 templates, worst case judged (P14) |
| [Emergent misalignment, Betley et al., 2502.17424](https://arxiv.org/abs/2502.17424) | 2025-02 | Narrow fine-tuning on 6,000 insecure-code examples gives misaligned answers 20% of the time; the same answers framed as teaching do not | GPT-4o, 32B | Sharpens | The 1,000 "neutral" FI-P4 examples are audited and pre-registered |
| [Anchoring the refusal direction, Du et al., 2509.06795](https://arxiv.org/abs/2509.06795) | 2025-09 | The refusal direction drifts gradually during benign instruction tuning | 7B, 8B | Sharpens | Log the cosine of `W_f p` before and after FI-P4 fine-tuning |

**Analysis (verified (derivation)).** Fitra's input is the embedding plus the
SV's constant, so its gate `σ(w_g · x + b)` depends only on the token id. Fitra is
therefore exactly a per-token table edit `E''[v] = E'[v] + 0.10 · σ(w_g · E'[v] + b) · W_f p`:
a rank-1, per-token-scaled untying of the input embedding. FI-P1 measures whether
that edit costs bits per byte; FI-P2 asks whether this restricted edit carries a
disposition better than SFT changing the weights directly. Nearly all behaviour
evidence above is at 1.5B and larger; at 100M a behaviour the model can show at
all (for example a fixed "I don't know" pattern) has to be chosen first
(hypothesis).

### 16.5 Thresholds, seeds and liveness methodology (all contracts)

| Work | Date | What it shows (reported) | Scale | Test it implies |
|---|---|---|---|---|
| [Compute-optimal discrepancies, Porian et al., 2406.19146](https://arxiv.org/abs/2406.19146) | 2024-06 | 7 seeds per size on a 5M to 221M grid. RefinedWeb seed standard deviation: 0.002 nats below loss 3, 0.05 above loss 7, log-interpolated between. OpenWebText2: 0.1 at loss 6 to 0.01 at loss 3. Finite validation set alone: 0.001 to 0.002. Smaller models are more sensitive to learning rate | 5M to 221M | At loss 3.5 to 4.5 a seed standard deviation of about 0.1% to 0.5% is plausible (hypothesis, corpus-dependent); SV-P1 (0.5%) and CU-P1 (0.3%) on one seed sit near noise. Noise gate (P7) |
| [Signal and Noise, Heineman et al., 2508.13144](https://arxiv.org/abs/2508.13144) | 2025-08 | The spread over the last n checkpoints of one run tracks seed noise (R² 0.82 to 0.95); averaging final checkpoints improves decisions; bits per byte has a better signal-to-noise ratio than accuracy | 60M to 32B | Report bits per byte as the mean of the last 5 evaluations; estimate σ from the last 10 or more (P7) |
| [Quantifying variance, Madaan et al., 2406.10229](https://arxiv.org/abs/2406.10229) | 2024-06 | "we would want the performance increase to be larger than that due to random seed variance"; continuous metrics are steadier | 7B, 10 seeds | Supports P7 |
| [PolyPythias, van der Wal et al., 2503.09543](https://arxiv.org/abs/2503.09543) | 2025-03 | 9 extra seeds at 14M to 410M; outliers only at 410M (seeds 3 and 4); no loss standard deviation given in the text | 14M to 410M | Their 14M, 31M and 70M seeds can measure bits-per-byte seed noise on our held-out set before any CGS run (P7, evaluation only) |
| [DataDecide, Magnusson et al., 2504.11393](https://arxiv.org/abs/2504.11393) | 2025-04 | Rankings at 150M were right in about 80% of comparisons at 1B; seed standard deviation up to 2 accuracy points at 1B | 4M to 1B | A pass at 10M to 50M is provisional until the 100M stage |
| [MAD, Poli et al., 2403.17844](https://arxiv.org/abs/2403.17844) | 2024-03 | 200 epochs at batch 128, a 3 × 2 learning-rate and weight-decay sweep, best run kept, scores averaged over a difficulty grid | Synthetic | MB-L's 3,000 steps are about 7 times below MAD's selective-copy budget (hypothesis, derived); P16 |
| [Repeat after me, Jelassi et al., 2402.01032](https://arxiv.org/abs/2402.01032) | 2024-02 | Transformers need "100x less samples than the best GSSMs" to copy length-300 strings; string accuracy jumps sharply | Small | Judge MB-L at a fixed accuracy of the selective arm, not at fixed steps (P16) |
| [Induction-head emergence, Aoyama et al., 2511.16893](https://arxiv.org/abs/2511.16893) | 2025-11 | Induction heads appear abruptly; timing follows batch and context size, "agnostic to model size" | Transformers, 1B tokens | A fixed-step comparison can mistake timing for capability (P16) |
| [Repetition in, repetition out, Li et al., 2310.10226](https://arxiv.org/abs/2310.10226) | 2023-10 (ACL 2024) | GPT-2 on Wikitext-103, greedy: rep-4 32.64 (MLE) against 22.88 with unlikelihood, perplexity 21.98 against 21.93; human text 0.28 | Small | CO-P1's 20% is reachable (a 30% drop reported) with little margin; report absolute seq-rep-4 and a human reference (P15) |
| [From loops to oops, Ivgi et al., 2407.06071](https://arxiv.org/abs/2407.06071) | 2024-07 | Repetition falls with parameters and training tokens and is replaced by hallucination | Pythia, OLMo, Llama | Any arm that lowers bits per byte also lowers seq-rep-4; measure it on every arm (P15) |
| [Repetitions are not all alike, Mahaut et al., 2504.01100](https://arxiv.org/abs/2504.01100) | 2025-04 | Repetition in copy-style prompts uses dedicated late-forming heads; repetition in natural text appears early with no such circuit | 1.4B | Unlikelihood on a 16-token window may hurt copying (hypothesis): induction and MQAR non-inferiority for the coherence arm (P15) |
| [Hybrid linear attention, Wang et al., 2507.06457](https://arxiv.org/abs/2507.06457) | 2025-07 | "Language-model accuracy varies by less than one percent across ratios" while recall moves from about 0.1 to 0.42 | 340M, 1.3B | A 1% bits-per-byte check cannot show a memory works; add recall measures (P8) |
| [Just read twice, Arora et al., 2407.05483](https://arxiv.org/abs/2407.05483) | 2024-07 | "Despite matching in perplexity", a 2.8B Mamba trails a 1.3B transformer by 5 points on recall-heavy tasks; perplexity sliced on repeated-bigram tokens | to 2.8B | Bits per byte on repeated-bigram tokens as a memory measure (P8) |
| [A small Llama-style model, Dwyer, 2606.13370](https://arxiv.org/abs/2606.13370) | 2026-06 | Between-seed standard deviation 0.59% at the best checkpoint, 0.91% at the end | 4.26M, CPU, single author | Weak upper reference only (§14) |

**What this changes (hypothesis).** The accepted 1% non-inferiority marks
(HM-P2, CO-P2) sit above the noise these papers report. The gain marks of 0.5%
(SV-P1) and 0.3% (CU-P1) on a single seed may not. Synthetic and liveness tests
are more sensitive to learning rate and step budget than to the module, so a
single-learning-rate, fixed-step result is weak evidence either way.

## 17. Arabic, evaluation, small-model bars and SSM practice (third pass, 2026-12-10)

Why this pass: §1 to §16 cover architecture and module evidence. This pass looks
at what the plan measures against: Arabic data and evaluation, the bar a small
model has to clear to lead at its size (SAQR_AGENT_INSTRUCTIONS.md §1.6, measured
against the international leader), practical limits of Mamba-style scans, and
the knowledge-injection and calibration tests in [EVAL.md](EVAL.md) §4 and §5.
Every paper below was opened on 2026-12-10: arXiv abstract page (title, first
author and date re-checked) and the HTML full text, or the PDF where the HTML was
missing. Numbers are the authors' (**reported**); readings for CGS are
**hypothesis**. None of these sources was cited in §1 to §16. "Licence" is what
the paper states for its models or data, not the arXiv page licence; "not
stated" means the parts read did not say. "Ablation" says whether the finding
fits a one-module run at 10M to 50M (Yes), only later (Later), or is evaluation
or method only (n/a).

### 17.1 Where the findings conflict with the plan (read first)

1. **Knowledge benchmarks carry no signal below about 150M to 400M parameters.**
   MobileLLM-R1 does not report MMLU under 150M: "Models with fewer than 150M
   parameters do not yield reliable MMLU scores". In its table Gemma-3-270M
   scores 26.5 and SmolLM2-360M 24.7 on 5-shot MMLU (chance 25), and
   SmolLM2-135M 1.8 on GSM8K. A Mamba-2 130M trained on 50B tokens scores 26.1 on
   ARC-Challenge. This turns [EVAL.md](EVAL.md) §1's "near chance (hypothesis)"
   into a reported result. At 10M to 100M only bits per byte, ARC-Easy and
   cloze-format tasks can separate arms (hypothesis).
2. **Letter-answer MMLU is biased against recurrent models.** Bick et al. trace
   the gap to a few gather-and-aggregate heads; disabling one moves MMLU "from 66%
   to 25%", and SSMs "underperform on MMLU unless trained substantially longer"
   in that format. A Mamba-against-GPT-2 comparison scored by answer letter
   measures the format as much as the model. Score multiple choice by the
   likelihood of the full answer (cloze) in the race (proposal P18).
3. **The OALL v2 task copies have defects.** QIMMA discards 436 of 14,163
   ArabicMMLU items (3.08%) and rates OALL v2 "Mostly" native with no quality
   validation; the Jais 3 audit removes 765 of 14,455 ArabicMMLU items and 3,634
   of 69,168 items overall (5.3%). Training on Arabic translations of MMLU items
   raises English MMLU while an English-only contamination probe (Min-K%++) stays
   below chance. Our contamination check ([EVAL.md](EVAL.md) §8) has to look for
   translated items too (proposal P19).
4. **A 16-bit recurrent state drifts (inference evidence only).** With a bf16
   state, five of six hybrid models produce outputs ×1.07 to ×1.27 longer, and
   Qwen3.5-9B falls from 85.6% to 70.8%; stochastic rounding restores 87.6%, so
   the failure is "mostly rounding bias". A pure-JAX Mamba-2 port reports a 0.013
   maximum logit error at 130M when only the decay exponential is computed in
   bf16. No paper read shows Mamba training failing in fp16, so the L0 GPU rerun
   remains the test. The rule that follows (proposal P17): keep the scan state,
   the decay, residuals and norm statistics in fp32 inside fp16 autocast.
5. **New fast kernels skip the T4.** NVIDIA's cuDNN linear-attention kernels
   (Mamba-2, GatedDeltaNet and others) run only on Blackwell (SM100, SM103), and
   the low-cost FP8 pretraining recipe (Puro-2B) needs RTX 5090-class cards.
   This supports the pure-PyTorch reference path on Colab's sm_75 (rule 9).
6. **Some published comparisons mix protocols.** Fanar 2.0 reports OALL v1, not
   v2; AQL-Lite places its own OALL v2 scores beside HELM Arabic numbers from a
   different protocol; MobileLLM-R1's mid-training data includes ARC, GSM8K and
   OBQA-style training sets, so its ARC scores are not a clean bar. None of these
   numbers goes into a table beside ours ([EVAL.md](EVAL.md) §9).
7. **Data rules.** AQL-Lite's instruction data comes from user logs of a
   production assistant (excluded by our data rule); Kuwain's weights were not
   released, so it cannot be run as a reference.

### 17.2 Arabic models and pretraining data

| Work | Date | What it shows (reported) | Scale | Licence | Touches | Ablation |
|---|---|---|---|---|---|---|
| [Fanar 2.0, Fanar Team, 2603.16397](https://arxiv.org/abs/2603.16397) | 2026-03 | Continual pretraining of Gemma-3-27B on "≈120 billion high-quality tokens", about 8 times fewer than Fanar 1.0; an 8B-token anneal adds 1.81 to 8.26 OALL points by recipe; merged model 66.62% Arabic average against 63.32% for the base, English within 0.11 points | 27B | Base open weight; Fanar-27B licence not stated | ROADMAP §4 recipe (quality data, anneal at the end) | n/a; reports OALL v1 |
| [Jais 3, IFM Team, 2611.10224](https://arxiv.org/abs/2611.10224) | 2026-11 | Six models, 0.9B to 375B, continual pretraining of K2 Horizon; the 0.9B (64,256-token vocabulary, 5.0T tokens) leads all seven dialect benchmarks at the 1B scale, by 4 to 37 points; natural Arabic is about 19% of the mix with 25% replay; benchmark audit removes 5.3% of items | 0.9B to 375B | Models, checkpoints and audited benchmarks Apache 2.0; data sample ODC-BY and CC BY 4.0 | The Arabic leader at about 1B for §1.6; EVAL §7 (audited sets) | n/a |
| [Kuwain 1.5B, Hennara et al., 2504.15120](https://arxiv.org/abs/2504.15120) | 2025-04 | Adds 8 layers and 26K Arabic tokens to a frozen TinyLlama 1.1B; 110B tokens (90B Arabic, 20B English); keeping 20% of the original English data holds English (below it, the average falls from 52.99 to 49.56); Arabic average 36.95 to 44.49 | 1.5B | Weights not released | EVAL §4 retention; a replay ratio to try in round 2 | Later |
| [RightNow-Arabic-0.5B, Jaber, 2605.28827](https://arxiv.org/abs/2605.28827) | 2026-04 | Adds 27,032 Arabic tokens to Qwen2.5-0.5B (2.18 to 1.80 tokens per word); 10.5B tokens; ArabicMMLU 23.2 against 26.0 for Qwen2.5-0.5B-Instruct and 24.2 for Falcon-H1-0.5B-Instruct, on 200 items per task | 0.5B | Weights on Hugging Face, licence not stated | Sub-1B ArabicMMLU sits near chance; round-2 tokeniser fertility | n/a |
| [AQL-Lite, Boukhalfa et al., 2610.30344](https://arxiv.org/abs/2610.30344) | 2026-10 | 885B raw Arabic tokens filtered to 215B MSA; at a matched 1B tokens raw crawl gives no gain (66.80 against 66.91 base) and curated data +3.51 | 12B | Not stated | §11.5 data curation (quality over volume) | n/a; protocol mixing and user-log data (§17.1) |
| [Mix, MinHash, and Match, Alrashed et al., 2512.18834](https://arxiv.org/abs/2512.18834) | 2025-12 | "over 40% of tokens across major Arabic web corpora are duplicated between sources"; FineWeb-2 Arabic keeps 56% after cross-source dedup; at 1.46B and 29.36B tokens the agreement subset scores 0.161 against 0.154 for ArabicWeb24; AraMix-MinHash gives 178B tokens at similar quality | 1.46B | Datasets on Hugging Face, licence not stated | Round-2 data and the held-out dedup rule ([ROADMAP.md](ROADMAP.md) §11.5) | n/a |

### 17.3 Arabic evaluation

| Work | Date | What it shows (reported) | Scale | Licence | Touches | Ablation |
|---|---|---|---|---|---|---|
| [QIMMA, AlQadi et al., 2604.03395](https://arxiv.org/abs/2604.03395) | 2026-04 | Over 52k items, "Over 99%" native Arabic; OALL v2 rated "Mostly" native without quality validation; ArabicMMLU 13,727 kept, 436 discarded; code prompts needed rewriting in 88% (HumanEval+) and 81% (MBPP+) of cases | Benchmark | Not stated | EVAL §7: a cleaned ArabicMMLU row beside the original (internal, decision 3) | n/a |
| [Contamination through translation, Abbas et al., 2601.14994](https://arxiv.org/abs/2601.14994) | 2026-01 | Training on Arabic translations of MMLU items lifts English MMLU (Llama-3.2-1B 0.332 to 0.431 at full exposure); Min-K%++ AUROC "remains below" chance at every level | 1B | n/a | EVAL §8 contamination: check translated items | n/a |
| [AraLingBench, Zbeeb et al., 2511.14295](https://arxiv.org/abs/2511.14295) | 2025-11 | 150 expert-written questions on spelling, syntax, morphology, grammar and reading, zero-shot; Hala-350M 38.7, Hala-1.2B 38.7, best 74.0; ranking does not follow ArabicMMLU | 350M up | Not stated | EVAL §7: a small linguistic probe with a sub-1B reference | n/a |
| [DialectalArabicMMLU, Altakrori et al., 2510.27543](https://arxiv.org/abs/2510.27543) | 2025-10 | 3K MMLU-Redux questions hand-translated into 5 dialects including Egyptian; average over models: Egyptian 48.9, MSA 51.9; ar-stablelm-2-chat 1.6B 36.4 / 37.3 / 38.3 (Egyptian / MSA / English) | 1.6B up | Not stated | EVAL §7: the Egyptian-against-MSA gap (CGS_CONTEXT.md §1) | n/a |
| [BALSAM, Al-Matham et al., 2507.22603](https://arxiv.org/abs/2507.22603) | 2025-07 | 78 tasks, 37K test and 15K dev examples, blind test sets "to minimize the risk of contamination"; 10 to 100 test items per dataset; 483 datasets translated from English | Benchmark | Restricted test access | Reference only: we cannot run it ourselves | n/a |

### 17.4 The bar at small size ("leader at its size")

| Work | Date | What it shows (reported) | Scale | Licence | Touches | Ablation |
|---|---|---|---|---|---|---|
| [MobileLLM-R1, Zhao et al., 2509.24945](https://arxiv.org/abs/2509.24945) | 2025-09 | 4.2T tokens; base-model 0-shot common-sense average (8 tasks): SmolLM2-135M 50.7, MobileLLM-R1-140M 44.3, Gemma-3-270M 48.4, SmolLM2-360M 56.6, Qwen2.5-0.5B 52.3; MMLU not reported under 150M | 135M to 1B | Not stated | The English bar at 100M to 140M for §1.6 and ROADMAP §4 | n/a; mid-training includes benchmark training sets (§17.1) |
| [MobileLLM-Pro, Huber et al., 2511.06719](https://arxiv.org/abs/2511.06719) | 2025-11 | Distilled from Llama 4-Scout logits on 1.4T tokens; ARC-C 52.62, ARC-E 76.28 against 38.40 and 73.00 for Gemma 3-1B; 4-bit costs 0.7 to 1.4 average points | 1B | Not stated | Bar at 1B | n/a |
| [Gemma 3, Gemma Team, 2503.19786](https://arxiv.org/abs/2503.19786) | 2025-03 | The 1B model saw 2T tokens; pretrained ARC-C 38.4 (25-shot), ARC-E 73.0 (0-shot), HellaSwag 62.3 (10-shot); no 270M model in the report | 1B | Not stated in the parts read | Exact shot settings to copy for an English row | n/a |
| [Puro-2B, Luo et al., 2608.27370](https://arxiv.org/abs/2608.27370) | 2026-08 | 1.4T tokens on 22,514 GPU-hours, "about $6.9K", blockwise FP8 on RTX 5090; "approaches Qwen2.5-1.5B" | 2B | Artifacts Apache 2.0 | ROADMAP §8 (the later 2B stage): cost scale | n/a; FP8 not on a T4 |

### 17.5 SSM and Mamba practice

| Work | Date | What it shows (reported) | Scale | Licence | Touches | Ablation |
|---|---|---|---|---|---|---|
| [Lost in Rounding, Weng et al., 2611.12127](https://arxiv.org/abs/2611.12127) | 2026-11 | A bf16 recurrent state makes five of six hybrid models think ×1.07 to ×1.27 longer; Qwen3.5-9B 85.6% to 70.8%, cap hits 118 to 223; stochastic rounding restores 87.6% | 9B, inference | n/a | [mamba-backbone](contracts/mamba-backbone.md); L0 precision checks (P17) | n/a |
| [Compiler-first SSD, Santoni, 2603.09555](https://arxiv.org/abs/2603.09555) | 2026-03 | Pure-JAX Mamba-2 without custom kernels matches the Triton reference within ±0.0005 perplexity, 130M to 2.7B, on TPU v6e and L40S; residuals, log-space decay and norm statistics kept in fp32; bf16 decay alone gives a 0.013 maximum logit error at 130M | 130M to 2.7B | Not stated | Rule 9 (reference first); a TPU path if TRC ever comes (P17) | n/a |
| [Muon meets Mamba, Battalov et al., 2608.03941](https://arxiv.org/abs/2608.03941) | 2026-08 | Mamba-2 130M; Muon on the output projection reaches AdamW's 1B-token loss in about 0.58B tokens; at 50B FineWeb-Edu tokens with AdamW: ARC-E 56.2, ARC-C 26.1, HellaSwag 35.7, PIQA 66.2 | 130M | Not stated | ROADMAP §6.1 P3 (optimiser axis); a 130M SSM reference point | Later |
| [Gather-and-aggregate, Bick et al., 2504.18574](https://arxiv.org/abs/2504.18574) | 2025-04 | Disabling one gather or aggregate head takes MMLU "from 66% to 25%"; SSMs trail on letter-answer MMLU unless trained much longer | Up to 8B | n/a | EVAL §9 scoring (P18) | n/a |
| [cuDNN linear attention, Park et al., 2611.36424](https://arxiv.org/abs/2611.36424) | 2026-11 | Kernels "on Blackwell (SM100, SM103)" only, recurrent state kept "in tensor memory in fp32" | Kernels | n/a | ROADMAP §3: no fast path for sm_75 | n/a |

### 17.6 Knowledge injection and continual learning

| Work | Date | What it shows (reported) | Scale | Licence | Touches | Ablation |
|---|---|---|---|---|---|---|
| [Sparse memory finetuning, Lin et al., 2510.15103](https://arxiv.org/abs/2510.15103) | 2025-10 | Memory-layer model fed TriviaQA facts: NaturalQuestions F1 "drops by 89% after full finetuning", 71% with LoRA and "only an 11% drop" with sparse memory finetuning | 1.3B | Not stated | EVAL §4; the closest published analogue to the [Hebbian memory](contracts/hebbian-memory.md) as a fact store | Later (100M) |
| [Sparse memory finetuning replication, Gupta et al., 2605.03229](https://arxiv.org/abs/2605.03229) | 2026-05 | Re-implementation on Qwen-2.5-0.5B with MedMCQA: additive sparse updates 0.369 MedMCQA, TriviaQA 0.252 against 0.256 base; replacement updates drop TriviaQA to 0.179 | 0.5B | Not stated | EVAL §4: an independent small-scale check | n/a |
| [Time-incremental continued pretraining, Öncel et al., 2609.23916](https://arxiv.org/abs/2609.23916) | 2026-09 | Six models 1B to 8B; the 13-task average "stays within 0.01 of the base for every model"; a curated 6B-token slice matches a broader 40B; for Gemma-3-1B new-fact recall peaks near learning rate 3e-5, general accuracy about ten times higher | 1B to 8B | Not stated | EVAL §4: pre-register the learning rate separately for injection and for retention (P20) | n/a |
| [Writability and the pathway, Gao et al., 2610.21553](https://arxiv.org/abs/2610.21553) | 2026-10 | Frozen GPT-2 with added memory: every variant reproduces the 50 trained completions, but natural-question hits are 5.3% (row updates) and 28.7% (projection updates), strict answer scores zero | GPT-2 | Not stated | EVAL §4: score injected facts on paraphrased questions, never on the training text (P20) | Later |

### 17.7 Calibration and abstention

| Work | Date | What it shows (reported) | Scale | Licence | Touches | Ablation |
|---|---|---|---|---|---|---|
| [BaseCal, Tan et al., 2601.03042](https://arxiv.org/abs/2601.03042) | 2026-01 | Post-trained models "are consistently more miscalibrated than their base counterparts"; base-model signals cut ECE by 42.90% on average | 7B class | Not stated | EVAL §5: measure calibration on the base model before SFT (P21) | n/a |
| [Intermediate layers for multilingual calibration, Zhou et al., 2510.03136](https://arxiv.org/abs/2510.03136) | 2025-10 | 8-shot MMMLU, eight families 7B to 14B; LLaMA3 ECE 23.1% non-English against 4.6% English; Arabic ECE 33.06; late-intermediate layers calibrate better than the last | 7B to 14B | Not stated | EVAL §5: Arabic and English ECE reported separately (P21) | n/a |
| [Instruction tuning and multilingual calibration, Huang et al., 2601.01362](https://arxiv.org/abs/2601.01362) | 2026-01 | Gemma2-2B on GlobalMMLU: base ECE 0.051, 0.317 after SFT, 0.044 with label smoothing 0.1 at the same accuracy | 2B | Not stated | Later SFT: label smoothing as a cheap guard | Later |
| [Calibration in African languages, Grimbly et al., 2611.39022](https://arxiv.org/abs/2611.39022) | 2026-11 | AfriMMLU confidence AUROC 0.60 against 0.82 in English; held to its English error rate a model answers 7.6% of African-language questions; verbalised confidence is worse than token probability | 1.5B to 32B | Not stated | EVAL §5: a difficulty-matched Arabic-against-English gap | n/a |
| [Arabic and English medical QA calibration, Mariya et al., 2611.16821](https://arxiv.org/abs/2611.16821) | 2026-11 | Raw ECE 0.242 to 0.486; "a single temperature parameter removed 82% to 93% of that error"; one Arabic-adapted 7B picked option C in 60% of Arabic predictions | 7B class | Not stated | EVAL §5 and §7: report the answer-position distribution for Arabic multiple choice | n/a |
| [Scale, quantisation, bias and abstention, Paxton et al., 2610.29657](https://arxiv.org/abs/2610.29657) | 2026-10 | SmolLM2 BBQ accuracy 32.33% at 135M to 43.31% at 1.7B; 20 of 26 configurations with fewer biased answers also abstain more than they should | 135M to 1.7B | Not stated | EVAL §5 and [PHILOSOPHY.md](PHILOSOPHY.md) ("I don't know"): report over-abstention beside abstention | n/a |

Jais 3 (§17.2) also reports a SimpleQA-Verified non-hallucination rate "above
68% in Arabic and above 80% in English at every size", against "below 19% for
most open baselines" (reported).

### 17.8 Proposed follow-ups (proposals, not decisions)

None of these changes an accepted threshold. Each is evaluation or method, not
a module change; none runs until the owner accepts it.

| ID | Proposal | Evidence | Where it would go |
|---|---|---|---|
| P17 | **Precision rule for the scan.** Inside fp16 autocast keep the recurrent state, the decay `exp(Δ·A)`, residuals and norm statistics in fp32; the L0 GPU rerun adds a measured (unjudged, decision 26 style) comparison of the final state after a long sequence in fp32 against 16-bit storage | §17.1 item 4; Weng 2026; Santoni 2026 | [mamba-backbone](contracts/mamba-backbone.md), `notebooks/throughput_benchmark_colab.ipynb` |
| P18 | **Cloze scoring and size floors for knowledge tests.** Score ARC and MMLU by full-answer likelihood, normalised per byte, for every model in the race; report MMLU only at 150M and above; at 10M to 100M use bits per byte, ARC-Easy and cloze tasks | §17.1 items 1 and 2; Zhao 2025; Bick 2025 | [EVAL.md](EVAL.md) §7.2 and §9 |
| P19 | **Arabic set hygiene.** Beside each OALL v2 task, an internal row on the audited Jais 3 copy (Apache 2.0, licence to be checked on its card before use) or the QIMMA-cleaned items; the contamination check also searches for Arabic translations of English benchmark items | §17.1 item 3; QIMMA; Jais 3; Abbas 2026 | [EVAL.md](EVAL.md) §7 and §8 |
| P20 | **Knowledge-injection protocol.** Injected facts scored on paraphrased questions only; separate pre-registered learning rates for the injection metric and the retention metric; sparse memory finetuning as an external reference at 100M | Gao 2026; Öncel 2026; Lin 2025 | [EVAL.md](EVAL.md) §4 |
| P21 | **Calibration reporting.** On the base model before any SFT: Arabic and English ECE separately, a difficulty-matched gap, the answer-position distribution, and over-abstention beside abstention | BaseCal; Zhou 2025; Grimbly 2026; Mariya 2026; Paxton 2026 | [EVAL.md](EVAL.md) §5 |

**What this changes (hypothesis).** The international leader at the race size
is a dense transformer trained on trillions of tokens (MobileLLM-R1-140M on
4.2T), so CGS at 0.3B to 2B tokens is compared with the GPT-2 124M baseline at
equal tokens, as planned, and the leaders' scores are context, never a row in our
table. In Arabic no open model below 0.9B has a useful knowledge score
(RightNow-0.5B and Falcon-H1-0.5B near chance on ArabicMMLU), so the Arabic bar
at our size is bits per byte and linguistic probes such as AraLingBench, not
ArabicMMLU.

## 18. Recall in SSMs, Hebbian memory, seed noise and free-GPU training (fourth pass, 2026-12-15)

Why this pass: decision 30 (2026-12-15) moves CGS research onto Kaggle's GPU T4
x2 and free Colab, with sessions that stop and resume. This pass looks for
2025 to 2026 work on four questions that decide what the first GPU runs should
measure: whether a Mamba-style backbone can do associative recall on its own,
what recent work says about Hebbian or fast-weight memory in language models,
how large seed noise is at small size, and what changes when training moves
between GPUs or resumes. Every arXiv entry below was checked against the arXiv
API and its abstract page on 2026-12-15; the full PDFs were not read, so every
figure comes from the abstract or, for nanochat, the repository README.
Numbers are the authors' (**reported**); readings for CGS are **hypothesis**.
None of these sources was cited in §1 to §17. "Code" is the licence from the
repository's LICENSE file where it was opened, otherwise "not checked".
"Ablation" uses the same scale as §17: Yes, Later, or n/a for evaluation and
method.

### 18.1 Sources

| Work | Date | What it shows (reported) | Scale | Code | Touches | Ablation |
|---|---|---|---|---|---|---|
| [Direct access attention, Dennis, 2611.38402](https://arxiv.org/abs/2611.38402) | 2026-11 | One-layer models at matched parameter counts: softmax and direct access are perfect from 8 to 512 pairs; at 512 pairs linear attention scores 0.340; "A selective state-space model with the same state size performs at chance beyond 32 pairs" | One layer, synthetic | not checked | [hebbian-memory](contracts/hebbian-memory.md), MQAR in [EVAL.md](EVAL.md) §2 | Yes |
| [Echo, Sridhar, 2605.06997](https://arxiv.org/abs/2605.06997) | 2026-05 | On MQAR pure Mamba-2 stays at chance (about 3%) at every gap length and pair count; the 50M models with its spectral Koopman associative memory reach 100% on every tested setting, including 4,096-token gaps with 32 pairs | 50M | not checked | [mamba-backbone](contracts/mamba-backbone.md) | Later |
| [Mechanistic evaluation of Transformers and SSMs, Arora, 2505.15105](https://arxiv.org/abs/2505.15105) | 2025-05 | Only Transformers and Based fully solve associative recall, with Mamba and DeltaNet close behind; Mamba implements induction through its short convolutions, not through the SSM | Synthetic | not checked | [mamba-backbone](contracts/mamba-backbone.md) | Yes |
| [Naju, Lim, 2607.21000](https://arxiv.org/abs/2607.21000) | 2026-07 | One coupled gate forces retention plus write gain to be at most 1; decoupling them beats the Mamba baselines on WikiText-103, LRA and MQAR; no numbers in the abstract | Not in abstract | not checked | [mamba-backbone](contracts/mamba-backbone.md), [hebbian-memory](contracts/hebbian-memory.md) (fast and slow rates) | Later |
| [Expressivity-efficiency tradeoffs for hybrids, Cooper, 2603.08859](https://arxiv.org/abs/2603.08859) | 2026-03 | On selective copying and associative recall, learned hybrids beat non-hybrid models with up to 6 times as many parameters | Synthetic | not checked | [mamba-backbone](contracts/mamba-backbone.md) | Later |
| [Joint KV-cache and recurrent-state quantization, Shin, 2611.38968](https://arxiv.org/abs/2611.38968) | 2026-11 | In Gated DeltaNet hybrids a 4-bit state costs about one nat, while in a Mamba-2 hybrid it "costs nothing, pointing to the delta rule"; an 8-bit state cuts GSM8K from 0.600 to 0.345 unless error feedback is used | 0.8B to 9B, inference only | not checked | [hebbian-memory](contracts/hebbian-memory.md) precision (P23) | Yes |
| [EMA is not all you need, Singh, 2604.08556](https://arxiv.org/abs/2604.08556) | 2026-03 | Hebbian multi-timescale traces reach 96% of a supervised BiGRU on grammatical roles, but a 130M EMA-only language model reaches C4 perplexity 260 (8 times GPT-2), and swapping in softmax attention as the predictor gives identical loss | 130M | not checked | [hebbian-memory](contracts/hebbian-memory.md) | Yes |
| [Trained persistent memory for frozen decoders, Jeong, 2603.22329](https://arxiv.org/abs/2603.22329) | 2026-03 | Six memory adapters on a frozen GPT-2, tested on LoCoMo: at 1 times capacity Hebbian, cross-attention and slot write retain 7% to 18% and the other three under 0.4%; at 10 times capacity all six converge | GPT-2, frozen | not checked | [hebbian-memory](contracts/hebbian-memory.md), [EVAL.md](EVAL.md) §4 | Later |
| [Engram neurons, Szelogowski, 2507.21474](https://arxiv.org/abs/2507.21474) | 2025-07 | A Hebbian memory-matrix RNN is "broadly comparable" to RNN, GRU and LSTM; all reach similar perplexity on WikiText-103, so no language-modelling gain | Not in abstract | not checked | [hebbian-memory](contracts/hebbian-memory.md) | n/a |
| [nanochat, Karpathy](https://github.com/karpathy/nanochat) | 2025-10 | Time to GPT-2 on 8xH100 fell from 3.04 h (val_bpb 0.74833, 2026-01-29) to 1.65 h (val_bpb 0.71800, CORE 0.2626, 2026-03-14); below SM 80, such as the T4, it defaults to float32; fp16 is opt-in (`NANOCHAT_DTYPE=float16`) with a GradScaler | d12 to d26 | MIT (LICENSE opened) | The tuned baseline in [ROADMAP.md](ROADMAP.md) §4 | n/a |
| [Terminal shrinkage averaging, Ousherovitch, 2609.25482](https://arxiv.org/abs/2609.25482) | 2026-09 | Blending the final weights with an average of recent checkpoints improves validation quality on depth-22 nanochat; one time-to-GPT-2 run finished faster than the public baseline (no number given) | nanochat d22 | not checked | Both GPT-2 arms (P25) | Yes |
| [Newton-Muon, Du, 2604.01472](https://arxiv.org/abs/2604.01472) | 2026-04 | On a reproduction of the earliest modded-nanogpt Muon setup it reaches the target loss in 6% fewer steps and about 4% less wall-clock time | GPT-2 124M | not checked | [ROADMAP.md](ROADMAP.md) §4 and §6.1 P3 | Later |
| [ufakzeka-1, Teke, 2609.25081](https://arxiv.org/abs/2609.25081) | 2026-09 | A 151M Turkish model on 13.5B tokens for about $286; "Training-seed variance was as large as the spread across every recipe we tried, so single-seed comparisons at this scale are uninformative" | 151M | not checked | P7 noise gate (decision 25), owner item d (3 seeds) | n/a |
| [Linger and lose, Paudel, 2609.32902](https://arxiv.org/abs/2609.32902) | 2026-09 | GPT-2-style models at 2.5M to 50M and five precisions: under a cosine schedule ternary models keep as little as 6% of an fp16 model's knowledge capacity while perplexity rises only 1.4 to 1.6 times; a WSD schedule with a 10% cooldown raises capacity 2.7 times at 25M and 4.3 times at 50M | 2.5M to 50M | not checked | Schedules in both arms (P25); loss alone hides capacity (rule 3) | Yes |
| [Parallelism layout changes the model, Xin, 2611.15271](https://arxiv.org/abs/2611.15271) | 2026-11 | Changing only the parallelism layout moves a dense model 0.12 times as much as a new seed in fp32, and 0.58 times in fp16 on GPU; resuming on a new layout at 84% of training barely changes the final model, resuming at 10% changes it substantially | 25M to 117M, 80 runs | not checked | Resumable stages (`stage.py`), owner item h | n/a |

For resuming on preemptible GPUs, Xin is the only solid source found; the
others the searches returned were systems papers about large clusters. No 2025
to 2026 paper on chunked or `torch.compile` scans in plain PyTorch on a T4 was
found.

### 18.2 Where the findings touch the plan (hypothesis)

1. **The backbone alone probably fails recall.** A selective SSM was at chance
   beyond 32 pairs (Dennis) and pure Mamba-2 scored about 3% on MQAR (Echo).
   That leaves room for the Hebbian memory to show a gain on MQAR that bits per
   byte alone could miss.
2. **The short convolution is a confound.** Mamba's induction runs through its
   short convolution (Arora). A memory-module gain on recall should be checked
   against a run without the convolution.
3. **The outer-product state may suffer in fp16 on a T4.** Delta-rule states
   were far more precision-sensitive than Mamba-2's (Shin). That was
   inference-time quantization at 0.8B and up; whether it applies to training
   is untested. It extends P17 (§17.8) from the scan to the Hebbian state.
4. **Fixed-rate Hebbian traces may lose token identity.** Singh's EMA-only
   model and the Engram network's null result on WikiText-103 point that way;
   Naju's limit on coupled retention and writing suggests the fast and slow
   memories need separate, input-dependent write gains. This is evidence for
   the questions the Hebbian grid P8 (decision 28) already asks, not a change
   to the accepted contract.
5. **Single-seed runs may settle nothing.** Seed noise matched the spread
   across recipes at 151M (Teke), and in fp16 a layout change alone moved a
   dense model 0.58 times as much as a new seed (Xin). Moving between Kaggle's
   two T4s and Colab's one T4 counts as a layout change, so the GPU count and
   resume step belong in every row. This supports owner item d (3 seeds per
   arm, `[CONFIRM 2026-12-10]`) and item h (the resume-equivalence rule,
   `[CONFIRM 2026-12-15]`).
6. **The tuned GPT-2 bar keeps moving.** The nanochat record changed four times
   in 2026. The tuned arm is modded-nanogpt, pinned to one commit (§11.4.1,
   decision 23); the same pin rule would apply if nanochat were ever used.
   nanochat does not run fp16 on a T4 by default, so each baseline arm must
   state its dtype in its row.

### 18.3 Proposed follow-ups (proposals, not decisions)

None of these changes an accepted threshold; none runs until the owner accepts
it and it has a pre-registration in `results/prereg/`.

| ID | Proposal | Evidence | Where it would go |
|---|---|---|---|
| P22 | **MQAR probe with three arms.** At 10M to 50M, 8 to 64 pairs: Mamba-1 alone, Mamba-1 plus the Hebbian memory, and Mamba-1 without its short convolution; three seeds per arm | Dennis 2026; Sridhar 2026; Arora 2025 | [EVAL.md](EVAL.md) §2, [hebbian-memory](contracts/hebbian-memory.md) ablation |
| P23 | **Hebbian state in fp32.** One pre-registered run that keeps the Hebbian fast-weight state in fp32 while everything else stays fp16, against an all-fp16 run with the same seed, data and tokens | Shin 2026; P17 | [hebbian-memory](contracts/hebbian-memory.md), the throughput arms |
| P24 | **Seeds and layout in every row.** At least three seeds per arm, the seed spread reported beside every bits-per-byte difference, and the GPU count and resume step logged in each results row | Teke 2026; Xin 2026 | [results/README.md](../results/README.md), P7, owner items d and h |
| P25 | **WSD schedule and terminal averaging.** In both GPT-2 arms, each as one pre-registered change against the cosine schedule | Paudel 2026; Ousherovitch 2026 | [ROADMAP.md](ROADMAP.md) §4 |

### 18.4 URLs opened on 2026-12-15

- arXiv API searches: `abs:"associative recall" AND abs:"state space"`;
  `abs:"delta rule" AND abs:"linear attention"`; `abs:Hebbian AND abs:"language
  model"`; `abs:nanochat`; `abs:speedrun AND abs:GPT-2`; seed variance in small
  language models; Mamba or state space with fp16 or half precision;
  warmup-stable-decay or WSD schedule; preemptible, spot instances, bitwise
  reproducibility or deterministic training with checkpoints; random seed or
  seed variance in pretraining; Mamba, linear attention or selective scan with
  `torch.compile`, pure PyTorch, consumer GPU or T4 (all at
  `https://export.arxiv.org/api/query`, newest first).
- The arXiv API `id_list` query for the fourteen ids above, and each abstract
  page: 2611.38402, 2605.06997, 2505.15105, 2607.21000, 2611.38968, 2603.08859,
  2604.08556, 2603.22329, 2507.21474, 2609.25482, 2604.01472, 2609.25081,
  2609.32902, 2611.15271.
- https://github.com/karpathy/nanochat and
  https://raw.githubusercontent.com/karpathy/nanochat/master/LICENSE
