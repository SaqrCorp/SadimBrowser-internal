# CGS (Continually Growing Self-aware) — Full Context for AI Agents
Owner: Karim, Saqr Corp (solo researcher, Giza, Egypt, self-taught). Doc date: 2026-12-09. Status: **research revived after months paused; planning v6; no new code yet.**
Read this fully before touching anything. Rules for agents are in section 12.

---
## 1. What CGS / Sidra is
- **Sidra (سدرة)** = the model. **CGS** = the architecture family. Built from scratch (not a fine-tune). Arabic-primary (Egyptian dialect + MSA), English secondary. Name: Sidrat al-Muntaha (boundary of knowledge).
- Core thesis: a model that lives in time — weights/state that adapt during inference, a persistent identity vector, internal curiosity signal, constitutional ethical prior (Fitra). Not a prompted persona.
- **Efficiency vision (added Nov 2026):** significantly faster and less demanding than transformers / optimized transformers / other architectures — in the model, the training pipeline, and the tokenizer — matching transformer quality at a fraction of the resources. **This is a hypothesis to measure, not a result.**
- Long-term: Saqr Corp becomes a MENA deep-tech research institution; Sidra is flagship Arabic-native LLM.

### NOT the same project (do not conflate)
- **QZaki / Zaki (v1)**: Qwen2.5-1.5B QLoRA fine-tune + Observer model. Separate.
- **Zaki Alpha**: from-scratch pretrain family (Instruct/Coder/Business), currently ~56% pretrain progress. Separate; may compete for Kaggle quota.
- **TWLM (TinyWorkLM)** + TWLM Playground: tool-calling model/app, nearly done. Separate.
- **Wasl**: chat app. **Formatix**: file converter. Separate.

---
## 2. Version lineage (SOURCES CONFLICT — verify against code)
| Version | Size/config as documented | Notes |
|---|---|---|
| CGS v1 | GRU core + standard Hebbian | superseded |
| CGS v2 (sidra_info.md) | ~15–20M, 6 Mamba layers, d=256, state 16, vocab 8k, self-vec dim 64, 50% sparse linear, FF-Hebbian, contrastive loss | CPU-inference oriented, Colab-trained |
| CGS-2 (RESEARCH.md) | "CGS-2-α" 406M: 52 Mamba blocks + 4 TTT layers (every 13) + Hebbian + curiosity + Fitra + self-vector; vocab 32k | **Different lineage**: TTT+Mamba bet, three timescales (TTT fast / Hebbian medium / SGD slow). Planned ablation: replace TTT with Mamba. Unclear if it was ever run |
| v5 (tech report, May 20 2026, run 0pqeyiqn) | ~300M, 28 Mamba layers, D=896, N_state=32, seq 512, batch 2, Kaggle 2×T4 | see section 4 |
| v5 (memory notes) | 1.09B, dim 1280, 52 layers, expand 4, state 32, vocab 32k, self-vec dim 128, seq 256, bs2×accum16, AdamW8bit, fp32 weights + fp16 autocast, per-block grad checkpointing | 1B runs hit OOM / early failures per notes |
| v5.5 | prototype used for "forensic" module diagnosis | size reportedly ~300M range; exact config not in hand |
| v6 (June 16 2026 vision + Manus validation report) | proposed, not implemented | see section 6 |

**Action for agent:** do not assume any number above. Reconcile against actual code/checkpoints when available; record the truth in `docs/lineage.md`.

---
## 3. Module inventory (what each is meant to do)
- **Mamba SSM backbone**: linear-time sequence mixing; selectivity (dt) = built-in "surprise" gating.
- **Hebbian memory**: outer-product associative memory. v5 form: `M_fast ← (1−γf)M_fast + γf(K⊗V)`, `M_slow ← (1−γs)M_slow + γs(K⊗V)`; non-differentiable, updates at inference. Fast/slow traces.
- **Self-vector (SV)**: persistent global identity vector, injected every forward pass; updated `v ← (1−η)v + ηΔ`, η scaled by curiosity score S (v5: η = η_base·(1+min(max(S−1,0),ζ_boost))).
- **Curiosity module**: predictor Ψ of next hidden state; SmoothL1 error vs EMA baseline → relative surprise S; gates SV/Hebbian update strength.
- **Fitra layer**: constitutional/ethical prior. v5: context-pooled latent (D_fitra=96) with learnable anchor vector, gated, α=0.10, residual injection. v6 proposal: learnable `nn.Parameter` shaped by curated ethics data.
- **Coherence loss**: λ_coh=0.05 repetition/coherence penalty (v5).
- **Thinking passes**: Draft→Reflect→Refine (v5 notes).
- **Training stack (v5)**: PyTorch, mamba-ssm CUDA kernels, fp16 autocast, bitsandbytes AdamW8bit, `PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True`.

---
## 4. Known evidence & failures (be skeptical)
**v5 telemetry (steps 3420→4620):** total loss ≈7.66–7.75, LM loss ≈7.65–7.74, σ≈0.043, SV norm 0.2999→0.3052, VRAM flat 5.23 GB, ~4,669 tok/s, coherence ≈2.5e-4, curiosity S≈0.69–0.77.
**Report claimed "stable optimization". Correct reading:** loss ~7.7 with a 32k vocab is near-untrained (uniform = ln 32000 ≈ 10.4). *Bounded ≠ learning.* Earlier notes mention a best checkpoint around 6.87 (unverified).
**Red flags never resolved:**
1. `hebbian_norm = 0.0` throughout; report blamed fp16 L2 underflow ("logging artifact"). Untested → treat as "module possibly dead".
2. Slowly rising SV norm is not evidence the SV is useful.
3. v5.5 diagnosed: slow Hebbian buffer accumulation → "U-shape" loss; SV drift; normalization issues; Fitra frozen buffer; coherence-loss handling. Cascade of failures stacked multiple confounds.
4. The Manus "validation" simulation (sidra_simulation_results.png) is a toy; its "stable" case was tuned to look stable. **Not evidence any module works.**

---
## 5. v6 proposal (from June 2026 docs) — hypotheses, not facts
- Hybrid backbone: Mamba + sliding-window attention (every 6th layer; or parallel hybrid block with learned gate).
- **ASIDE rotation**: zero-parameter orthogonal rotation of data-token embeddings to separate instruction vs data (prompt-injection defense). Needs instruction/data tagging in data pipeline.
- Meta tokens for segment signaling.
- Gated Hebbian (learned injection gate), no immediate renormalization, higher decay.
- Learnable Fitra; optional hierarchical (immutable core + adaptable contextual).
- SV: Gated Friction update, optional low-rank bottleneck, soft constraint, reduced update rate, drift tracking.
- Curiosity-adaptive LM loss scaling + Contextual Curiosity Filter (anti "noisy TV").
- New: Verification module, Reflection loop, tool-calling tokens.
- Proposed monitoring: sv_norm, sv_drift, fitra_gate, fitra_drift, hebb_fast_norm, hebb_slow_norm, curiosity_score, verify_score, lm_scale.
- Philosophy: "ablation-first", module-specific datasets, human-curated data, "Sidra Axiom".

**Problem:** ~10 simultaneous changes repeats the v5.5 confound. Agreed plan below.

---
## 6. Agreed v6 development plan (staged)
- **v6.0 baseline:** v5 core (Mamba, Hebbian, SV, Fitra, curiosity) with v5.5 bugs fixed (slow-buffer decay, no forced SV normalization, trainable Fitra, restored coherence loss). Goal: healthy loss curve + every module passes liveness.
- **v6.x ablations, one module per run, vs v6.0 at same size/data/steps/seed:** (1) SV Gated Friction (2) learned Hebbian gate / delta-rule update (3) Contextual Curiosity Filter (4) ASIDE (5) backbone swap (GatedDeltaNet / SWA hybrid) — separately, since it changes everything.
- **Deferred:** Verification, Reflection, MoE, multi-token prediction.
- **Module contract (write BEFORE code) for every module:** purpose; interface (I/O, persistent state); invariants (norm bounds, reset rules); liveness test; ablation task + pre-registered pass/fail rule. No contract answers #1 and #5 → not in v6.0.
- Candidate Hebbian fix (hypothesis): Gated DeltaNet literature says uniform decay-only gating can't selectively overwrite; delta rule does targeted replacement; gating + delta rule are complementary. v5 Hebbian = decay-only gated linear attention.

---
## 7. Validation methodology (from research)
Ladder used by real papers: (1) tiny synthetic unit tests (MAD framework: recall, memorization, compression; minutes of training; reportedly predictive of scaling) — Mamba itself justified on selective copying + induction heads; (2) small-scale LM vs strong baseline, same compute (Mamba used Chinchilla-style ladder 125M–1.3B vs Transformer++); (3) downstream/recall evals.
**Rules:** LM loss alone can hide dead modules (hybrid study: loss stable across ratios while recall varied; a better standalone linear model isn't necessarily better inside a hybrid). Change one thing per ablation. Pre-register pass marks. Baselines must be tuned (Stanford optimizer study: under-tuned AdamW baselines inflate speedups).
**CPU-only validation (no GPU needed before Kaggle):** shape/smoke → gradient flow → overfit-one-batch → on/off liveness → 500-step stability bounds → synthetic tasks (copy, selective copy, associative recall/MQAR, induction). Needs a pure-PyTorch reference scan (mamba-ssm requires CUDA). CPU cannot test throughput, VRAM, or fp16 behavior (the `hebbian_norm=0` fp16 hypothesis must be tested on T4 or via bf16/fp16 simulation).

---
## 8. Efficiency research notes
**Tokenization / alternatives**
- **H-Net** (Hwang, Wang, Gu; arXiv 2507.07955, July 2025): learned dynamic chunking, byte-level, tokenizer-free; 1-stage byte H-Net reported matching a BPE Transformer at >1B, ~4.5–5 bytes/chunk; SSMs (Mamba-2) in encoder/decoder.
- **Cartesia follow-up "From Tokens to Bytes I" (Oct 28 2026):** controlled 1-stage ladder: 1.28× compute multiplier on validation bpb, ~1.83× Paloma, ~2.06× OLMES; code median ~2×, OOD code up to 5.37×. 2-stage ~3.67B H-Net vs SmolLM3-3B: reaches SmolLM3's final six-task average at ~1T vs ~11T tokens (FLOPs/byte matched within 2%). **Caveats:** authors admit data+compute matching is impossible to do cleanly; data mix was best-effort reproduction; params differ (3.67B vs 3.08B); baseline heavily overtrained (flat curve exaggerates token multiplier — agent inference); not independently reproduced; new architecture not yet released. In their data, **Arabic compresses less than BPE under H-Net (ratio ≈0.64)** → more compute on Arabic; their BPE saw only 0.33% Arabic.
- **Arabic BPE/Unigram:** AraToken — normalizing Alif variants/diacritics/numerals gave ~18% lower fertility (1.199 vs 1.35 tokens/word). MorphBPE-style morphology-aware tokenizers exist; one analysis found morphological alignment explains little downstream variance.
- **Plan:** tokenizer = an ablation axis. Baseline: normalized Arabic SentencePiece. Later: H-Net-style chunker vs BPE at ~100M, compared in **bits-per-byte** (never raw loss across tokenizers).
**Optimizer:** Muon reported ~2× compute efficiency vs AdamW (Moonlight paper, compute-optimal), but Stanford benchmark: ~1.3× at 0.1B shrinking to ~1.1× at 1.2B; only 2D matrices (rest stay AdamW). Test only after fairly tuning AdamW.
**Other candidates (unresearched in depth):** WSD LR schedule, fp8 (not on T4), data quality (Cosmopedia/FineWeb-Edu), muP-style hyperparameter transfer.

---
## 9. Baseline plan (transformer to beat)
- Cannot match SmolLM-class budgets (SmolLM2-135M: 2T tokens, 64 H100s). Must train **own** baseline on same hardware/data/tokens.
- **Reference recipe:** GPT-2 124M on FineWeb via Karpathy llm.c / KellerJordan modded-nanogpt. llm.c: 10B tokens → FineWeb val loss ≈3.28, HellaSwag 29.9 (GPT-2 original 29.4). modded-nanogpt: same loss in far fewer tokens (rotary, QK-norm, ReLU², Muon). Reported plain-AdamW val loss ≈3.6143 at ~1.3B tokens (verify before using as a pass mark).
- Use **two baselines**: plain and tuned. Claim of record = beat the tuned one.
- Round 1: same GPT-2 tokenizer (removes tokenizer confound). Round 2: Arabic dataset + own Arabic transformer baseline (English FineWeb result says nothing about Arabic ability).
- Compare at equal tokens, equal wall-clock, equal memory; report val loss, HellaSwag, tok/s, VRAM. Pass marks fixed before training.
- Published numbers = sanity checks only (T4 fp16 ≠ H100 bf16).

---
## 10. Compute & schedule (ESTIMATES — measure first)
- Hardware: Kaggle 2×T4 (primary, weekly quota), Lightning AI (secondary). Local dev machine has **no GPU**. v5 measured ~4,669 tok/s at ~300M.
- Est. 100M transformer on 2×T4: ~15–30k tok/s → 0.5B tok ≈ 5–9 h; 1B ≈ 10–18 h; 2B ≈ 20–37 h. CGS at 100M est. 1.5–3× slower. Baseline calendar ~3–4 weeks; full race ~2.5–3 months quota-bound. **First task: 10-minute throughput benchmark of both models.**
- Ablations at 0.3–0.5B tokens; full 2B run only for the final CGS candidate. SFT afterward on a small instruction set for both.
- Quota contention with Zaki Alpha pretrain.

---
## 11. Data notes
Quality-over-quantity: Cosmopedia-v2, FineWeb-Edu (score≥4), ArabicWeb24, Hindawi Arabic books, StarCoder Python, OpenHermes, math, synthetic identity/ethics examples. Ethical grounding data: Pro-Human AI Declaration (March 2026, humanstatement.org) principles. Identity philosophy shared with Zaki: honest, calm, grounded, non-sycophantic, non-manipulative, says "I don't know", knows it's an AI.

---
## 12. Rules for any agent working on CGS
1. Plan-first: no model code until module contracts (sec 6) exist. User is still planning `cgs.py`.
2. One module change per experiment; fixed seed; same data/steps as baseline.
3. Never treat loss alone as proof a module works; require liveness + task-specific tests.
4. Pre-register pass/fail before running; never move thresholds after seeing results.
5. Mark every claim: verified (with source/run id) / reported / hypothesis. Do not state unverified numbers as fact.
6. Don't conflate Sidra/CGS with QZaki, Zaki Alpha, TWLM.
7. Compare across tokenizers in bits-per-byte only.
8. Log every run to a CSV (config hash, seed, tokens, loss, metrics, wall-clock, VRAM). Keep one source of truth in the repo (`docs/lineage.md`, `docs/contracts/*.md`, `results/*.csv`).
9. Prefer pure-PyTorch reference implementations for correctness; fast kernels compared against them.
10. Teaching mode: the owner wants ML-engineering concepts explained step by step as work proceeds. Explain why, not just what. Be concise.
11. Be honest about negative results; failing validation is a valid outcome.

---
## 13. Open questions / missing inputs
- v4 report, SIDRA_V5_FINDINGS, MODULE_LIVENESS_CRITERIA, current `cgs.py` (scattered across chats/agents; not yet unified).
- Exact v5.5 Hebbian update/read pseudocode (requested from owner).
- Truth table of which sizes/configs were actually run.
- Target model size for first validated v6 (plan: 10–50M ablations, then 100M head-to-head).
- Whether Arabic or English is round 1 for the head-to-head (plan: English/FineWeb first for architecture signal).

## 14. Source documents (in project)
Wasl_Project_Document.md; QZaki_Training.md; Formatix_Requirements*.md; RESEARCH.md (CGS-2); sidra_info.md/pdf (v2); Sidra_CGS_v5_Technical_Report.pdf; Sidra_CGS_v6_Vision_Math_Soul.pdf; Technical_Validation_Report_Sidra_CGS_v6_Core_Modules.pdf (Manus; toy simulation); egypt-ai-policy-paper-2025.pdf (unrelated policy paper).
External: Mamba (2312.00752), MAD (2403.17844), Gated DeltaNet (2412.06464), H-Net (2507.07955), Cartesia "From Tokens to Bytes I" (Oct 2026), SmolLM2 (2502.02737), Muon is Scalable (2502.16982), Fantastic Pretraining Optimizers (2509.02046), AraToken (2512.18399), llm.c discussion #481, modded-nanogpt.
