# Sidra v6 — Architecture Design Document
**Saqr Corp for Software and Technology Development**
**Version:** 6.0-alpha | **Date:** May 2026 | **Status:** Pre-implementation

---

## 1. Overview

Sidra v6 is a 300M-parameter hybrid language model designed for efficient training on constrained hardware (2×T4 GPU, 15.6GB VRAM each) while incorporating novel architectural components not found in any single existing system. The architecture combines proven recent advances from the research literature with original contributions developed at Saqr Corp.

The core thesis: **small models can exhibit rich, measurable internal dynamics that large models obscure.** Every component in Sidra v6 produces a loggable signal during training. The training log is itself a research artifact.

---

## 2. Design Goals

| Goal | Metric | Target |
|---|---|---|
| Parameter efficiency | Loss per token vs model size | Beat GPT-2 124M at same token count |
| Training speed | Tokens/second on 2×T4 | ≥ 15,000 tok/s |
| Memory efficiency | VRAM per GPU | ≤ 8GB active |
| Novel observability | Logged internal signals | 7 distinct metrics per step |
| DDP compatibility | Multi-GPU stability | Zero unused-parameter errors |
| Deployment target | GGUF quantization | 4-bit, runs on CPU/phone |

---

## 3. Architecture Summary

```
Input tokens
    │
    ▼
Embedding (vocab=32k, dim=1024) + RMSNorm
    │
    ├── Self-Vector Injection (dim=128 → 1024, scale=0.05)
    │
    ▼
┌─────────────────────────────────────────┐
│  Layer Stack (32 layers total)          │
│                                         │
│  Layers 0,1,2,3,4,5  → MambaBlock      │
│  Layer 6              → SlidingAttn     │  ← every 6th
│  Layers 7,8,9,10,11  → MambaBlock      │
│  Layer 12             → SlidingAttn     │
│  ...                                    │
│  (28 Mamba + 4 SlidingAttn)            │
└─────────────────────────────────────────┘
    │
    ▼
CuriosityModule (prediction error signal)
    │
    ▼
HebbianMemory (delta-rule associative layer)
    │
    ▼
FitraLayer (constitutional gated prior)
    │
    ▼
Self-Vector Update (curiosity-gated drift)
    │
    ▼
RMSNorm → Tied output projection → logits
```

---

## 4. Component Specifications

### 4.1 Configuration

```python
embed_dim        = 1024       # up from 768
mamba_dim        = 1024
num_layers       = 32         # 28 Mamba + 4 SlidingAttn
mamba_state      = 64         # up from 32 — richer state
mamba_expand     = 2
attn_heads       = 8
attn_window      = 256        # sliding window size
self_dim         = 128
fitra_dim        = 128        # up from 64
vocab_size       = 32000
seq_len          = 512
batch_size       = 2
grad_accum       = 8          # eff_bs = 2×8×2GPUs = 32
learning_rate    = 2e-4
warmup_steps     = 1000
```

**Parameter count breakdown:**
- Embedding: 32000 × 1024 = 32.8M (shared with output, counted once)
- 28 Mamba blocks × ~7.3M = 204M
- 4 Sliding attention blocks × ~8.4M = 33.6M
- Auxiliary modules (curiosity, hebbian, fitra, self-vector): ~4M
- **Total: ~274M** (within 300M target, tied embeddings save ~32M)

### 4.2 MambaBlock

Unchanged from v5 — Mamba SSM with CUDA kernel (mamba-ssm) and Python fallback. RMSNorm replaces LayerNorm for ~5% speed improvement. Gradient checkpointing enabled during training.

```
Input x (B, T, D)
  → RMSNorm
  → Mamba SSM (selective state space scan)
  → residual add
Output (B, T, D)
```

**Change from v5:** RMSNorm instead of LayerNorm.

### 4.3 SlidingWindowAttention (NEW)

Placed every 6th layer (layers 6, 12, 18, 24). Fixes Mamba's known weakness on retrieval tasks — SSMs compress history into a fixed state, losing precise token recall. Sliding attention provides exact lookup within a local window.

```
Input x (B, T, D)
  → RMSNorm
  → Q, K, V projections (heads=8, head_dim=128)
  → Causal mask restricted to window=256
  → Scaled dot-product attention (F.scaled_dot_product_attention)
  → Output projection
  → residual add
Output (B, T, D)
```

**Why window=256:** At seq_len=512, this gives each attention layer access to half the sequence. Enough for local coherence, cheap enough to not dominate VRAM.

**DDP note:** No special parameters here. All parameters participate in every forward pass. No `find_unused_parameters` needed for this module.

### 4.4 HebbianMemory (UPGRADED from v5)

In v5, `ff_lr=0.0` made the Hebbian updates do nothing. In v6, the delta rule is fully enabled with a small learning rate that creates genuine associative updates during both training and inference.

The delta rule update: given input `x` and output `o`, update weights by `Δ = (x - o·W) ⊗ o` — this corrects the weight in the direction that would have predicted the output better. This is biologically inspired and produces measurable weight norm growth logged as `hebb_norm`.

```python
ff_lr   = 0.0005    # was 0.0 in v5 — now real
hebb_lr = 0.002     # inference-time slow update
```

**Logged metric:** `hebb_norm` — L2 norm of Hebbian weight matrix. Expected to grow then stabilize.

### 4.5 CuriosityModule (UPGRADED from v5)

In v5, curiosity loss was computed but not added to the total training loss (commented out in `training_loss`). In v6, it is:

1. **Added to total loss** with weight `curiosity_weight=0.01`
2. **Used as a dynamic LM loss scaler** — when curiosity is high (model surprised), LM loss weight increases by up to 20%. When low, decreases by 10%. This is a novel adaptive loss mechanism.

```python
total_loss = (1.0 + 0.2 * curiosity_signal) * lm_loss
           + coherence_loss
           + 0.01 * curiosity_loss
```

**Logged metric:** `curiosity` — EMA prediction error. High = model encountering novel patterns. Low = model in repetitive territory.

**Logged metric:** `lm_scale` — the dynamic LM loss weight. Tracks whether the model is in a high-surprise or low-surprise training regime.

### 4.6 FitraLayer (UPGRADED from v5)

In v5, Fitra was a fixed buffer with a frozen reference. In v6:

- The reference vector is **learnable** (not frozen) — it drifts during training toward the distribution of activations that pass through it
- The gate activation norm is logged — if the model learns to rely on Fitra more over time, that is a finding
- A **cosine similarity** between the current reference and its initialization is logged as `fitra_drift`

```python
fitra_weight = 0.1      # same as v5
fitra_dim    = 128      # doubled from 64
```

**Logged metric:** `fitra_gate` — mean gate activation (0→1). How much the constitutional prior is contributing.
**Logged metric:** `fitra_drift` — cosine similarity to initialization. Does training move the ethical prior?

### 4.7 Self-Vector (UPGRADED from v5)

In v5, the self-updater was wrapped in `if False`. In v6 it is always active, gated by curiosity:

```python
# Always runs — no if False
if curiosity_score > curiosity_threshold:
    delta = self_updater(x.mean(1))
    self_vector = (1 - update_rate) * self_vector + update_rate * delta.mean(0)
```

Additionally, a **frozen reference copy** of the self-vector is saved at step 0. Every logging step, cosine similarity between current and reference is computed and logged as `sv_drift`. This measures identity stability over training — a novel research observable.

**Logged metric:** `sv_norm` — L2 norm of self-vector (already in v5).
**Logged metric:** `sv_drift` — cosine similarity to step-0 initialization. Bounded consolidation is the expected behavior from v5 results.

---

## 5. Training Loss Function

```python
# Adaptive LM loss (curiosity-scaled)
lm_scale = 1.0 + 0.2 * clamp(curiosity_signal, 0, 1)
lm_loss  = cross_entropy(logits, targets) * lm_scale

# Coherence loss (anti-repetition)
coh_loss = coherence_weight * repetition_probability

# Curiosity loss (prediction error signal)
cur_loss = curiosity_weight * curiosity_mse

# Total
total = lm_loss + coh_loss + cur_loss
```

All three components contribute real gradients. No component is disabled.

---

## 6. Training Log Format

Every `LOG_EVERY=20` steps, one line:

```
step   1,000 | loss=6.2341 lm=6.1820 coh=0.0412 cur=0.0109 |
              lm_scale=1.142 curiosity=0.341 |
              sv_norm=0.224 sv_drift=0.991 |
              fitra_gate=0.387 fitra_drift=0.998 |
              hebb_norm=1.243 |
              lr=2.0e-04 | 16,240 tok/s | VRAM=6.1/7.8GB
```

**Seven research-observable metrics per step:**
1. `lm` — language modeling loss (primary)
2. `coh` — coherence/anti-repetition loss
3. `cur` — curiosity prediction error
4. `lm_scale` — dynamic LM loss weight (novel)
5. `sv_drift` — identity stability (novel)
6. `fitra_gate` — constitutional prior activation (novel)
7. `hebb_norm` — associative memory growth (novel)

---

## 7. DDP Strategy

All architectural changes are designed for clean DDP compatibility:

- `find_unused_parameters=False` — every parameter participates in every forward pass
- No `if False` blocks
- No conditional parameter usage
- Self-vector update uses `torch.no_grad()` — not a DDP parameter update, just a buffer update
- Hebbian slow buffer updated with `no_grad()` — same

The DDP error from v5 (parameter indices 271-274, 279) was caused by the `if False` wrapped self-updater and train_steps counter. Both are removed.

---

## 8. Hardware Budget

| Component | VRAM estimate |
|---|---|
| Model weights (bf16) | ~0.6GB |
| Optimizer states (8-bit Adam) | ~0.6GB |
| Activations (grad ckpt, bs=2, seq=512) | ~3.5GB |
| Mamba SSM states | ~0.8GB |
| Sliding attention KV (window=256) | ~0.4GB |
| **Total per GPU** | **~6GB** |
| **Available per T4** | **15.6GB** |
| **Headroom** | **~9GB** |

This is conservative. Actual usage closer to 5-7GB based on v5 results (0.7GB with smaller model).

---

## 9. Files

| File | Purpose |
|---|---|
| `sidra.py` | Model definition, config, tokenizer, generator |
| `train_sidra.py` | Training loop, DDP, checkpointing, HF sync |
| `resume_sidra.ipynb` | Kaggle notebook — install, download, patch, train, upload |

---

## 10. What Makes This Novel

No existing published system combines all of:

1. Mamba SSM + sliding window attention hybrid at 300M scale
2. Active Hebbian delta-rule memory running in parallel with SSM
3. Curiosity-adaptive LM loss scaling
4. Learnable constitutional prior (Fitra) with drift tracking
5. Drifting identity self-vector with stability logging
6. All components simultaneously active, all producing gradient signal
7. Seven interpretable training metrics beyond loss

Each of these exists somewhere in the literature in isolation. The combination, at this scale, with this observability, does not.

---

## 11. Implementation Order

1. `sidra.py` — new architecture
2. `train_sidra.py` — updated training loop with new metrics
3. `resume_sidra.ipynb` — updated Kaggle notebook
4. Push all three to `KarimSaqr/Sidra-300m`
5. Run training, collect logs
6. Update research paper with actual results

---

*Saqr Corp — Sidra Project — v6.0-alpha*
