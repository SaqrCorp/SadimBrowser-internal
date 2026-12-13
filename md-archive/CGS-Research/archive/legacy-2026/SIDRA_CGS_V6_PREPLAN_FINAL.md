# Sidra CGS v6 — Complete Pre-Plan
**Saqr Corp for Software and Technology Development**
**Version:** Final | **Date:** August 2026 | **Status:** Locked — Ready for Implementation

---

## 0. How to Read This Document

This document defines every component of CGS v6:
- What it is scientifically and mathematically
- What problem it solves
- What we expect it to do
- How it interacts with other modules
- How we know if it is alive or dead during training
- What can go wrong and how to prevent it

No open questions remain. Every decision is locked.

---

## 1. The Central Thesis

Current language models are **stateless functions**. Given input x, they produce output y. Every forward pass starts from identical initial conditions. The model has no memory of who it is, what it has encountered, or what it values — beyond what is frozen in its weights at training time.

CGS tests a different hypothesis:

> **A model with persistent internal state that accumulates and consolidates during both training and inference will be more sample-efficient, more coherent over long contexts, and more stable in its values than a stateless model of equivalent size.**

This is the Persistent Accumulated State (PAS) hypothesis. Every module in CGS v6 either directly implements this hypothesis or supports it.

If this hypothesis is wrong, the ablation experiments will show it. If it is right, it will be demonstrable through reproducible evidence.

---

## 2. Architecture Overview

### 2.1 Layer Structure

```
INPUT
  ASIDE Rotation (data tokens only, zero params)
  Token Embedding + Meta Tokens (N=8)
  Self-Vector Injection (scale=0.05)

LAYER STACK (32 layers total)
  Layers 0-5:   ParallelHybridBlock
  Layer  6:     SlidingWindowAttention
  Layers 7-11:  ParallelHybridBlock
  Layer  12:    SlidingWindowAttention
  Layers 13-17: ParallelHybridBlock
  Layer  18:    SlidingWindowAttention
  Layers 19-23: ParallelHybridBlock
  Layer  24:    SlidingWindowAttention
  Layers 25-31: ParallelHybridBlock

  Every 8th layer: LatentMoE routing (4-8 experts, latent_dim=256)
  All layers: RMSNorm, not LayerNorm

OUTPUT
  RMSNorm
  Tied output projection → logits
  MTP heads ×2 (shared weights with output projection)
```

### 2.2 ParallelHybridBlock

Runs GatedDeltaNet-2 and SlidingWindowAttention **simultaneously** on the same input:

```python
class ParallelHybridBlock(nn.Module):
    def forward(self, x):
        ssm_out  = self.gated_deltanet(self.norm1(x))
        attn_out = self.sliding_attn(self.norm1(x))
        gate = torch.sigmoid(self.merge_gate(x))
        mixed = gate * ssm_out + (1 - gate) * attn_out
        return x + mixed
```

**Why parallel not sequential:**
Sequential means the attention always sees SSM-processed input. Parallel means both see raw input independently, then their outputs are merged by a learned gate. The gate learns when to trust SSM (long-range compression) vs attention (local precision). This consistently outperforms sequential stacking at equivalent parameter counts.

### 2.3 Configuration

```python
embed_dim        = 1024
num_layers       = 32
mamba_state      = 64
mamba_expand     = 2
attn_heads       = 8
attn_window      = 256
latent_moe_dim   = 256
num_experts      = 4
sv_dim           = 128
sv_bottleneck    = 32
fitra_dim        = 128
meta_tokens      = 8
vocab_size       = 32000
seq_len          = 512
```

**Estimated parameters:** ~310M (tied embeddings, within 300M target)

---

## 3. Backbone — GatedDeltaNet-2

### 3.1 What It Is

GatedDeltaNet-2 is an improved State Space Model that combines two mechanisms:
- **Gating**: adaptive memory control — the model learns when to forget old content
- **Delta rule**: precise memory modification — the model learns how to write new content

### 3.2 The Mathematics

State update at each step:

$$h_t = (1 - e_t \otimes f_t) \cdot h_{t-1} + w_t \otimes v_t$$

Where:
- $h_t$ = hidden state at step t
- $e_t$ = erase gate (what to forget, channel-wise)
- $f_t$ = forget strength
- $w_t$ = write gate (what to add)
- $v_t$ = value to write

Both $e_t$ and $w_t$ are **decoupled** — the model learns independently when to erase and when to write. This is the key improvement over Mamba2 which couples these operations.

### 3.3 What Problem It Solves

Standard attention: O(n²) per token. For 512 tokens, 262,144 operations. For 8192 tokens, 67 million operations.

GatedDeltaNet-2: O(n) per token. For 512 tokens, 512 operations. For 8192 tokens, 8,192 operations. The gap widens as context grows.

### 3.4 Fallback

If GatedDeltaNet-2 CUDA kernel fails on Kaggle: **Mamba3** as fallback.

Mamba3 (ICLR 2026) reduces internal state size by 50% vs Mamba2 while achieving 4% better language modeling performance. Hardware-agnostic implementation available. This is strictly better than Mamba1 as a fallback.

### 3.5 Interaction with Other Modules

GatedDeltaNet-2 produces the hidden states that flow into:
- HebbianMemory (receives and modifies hidden states)
- CuriosityModule (measures prediction error on hidden states)
- VerificationModule (scores consistency of hidden states with sv and Fitra)

The quality of hidden states directly determines the quality of every downstream module.

---

## 4. Self-Vector (SV) — Persistent Accumulated State

### 4.1 What It Is

The Self-Vector is a learnable parameter vector that represents the model's accumulated identity. It is conditioned into every forward pass, meaning every token's representation is influenced by what the model has learned about itself over training.

This is the central implementation of the PAS hypothesis.

### 4.2 The Mathematics

**Definition:**

$$\mathbf{sv} \in \mathbb{R}^{d_{sv}}$$

where $d_{sv} = 128$ (compressed through bottleneck to $d_{bottleneck} = 32$).

**Low-Rank Bottleneck:**

$$\mathbf{sv}_{compressed} = W_{down} \cdot \mathbf{sv}$$
$$\mathbf{sv}_{expanded} = W_{up} \cdot \mathbf{sv}_{compressed}$$

where $W_{down} \in \mathbb{R}^{32 \times 128}$ and $W_{up} \in \mathbb{R}^{128 \times 32}$.

This forces identity into a low-dimensional manifold. The model cannot store noise — only essential patterns fit in 32 dimensions.

**Injection into hidden states:**

$$\mathbf{h} = \mathbf{h}_{raw} + \alpha \cdot W_{proj} \cdot \mathbf{sv}_{expanded}$$

where $\alpha = 0.05$ (small scale prevents sv from dominating early training).

**Gated Friction Update (during training only):**

$$f_t = \sigma(W_{friction} \cdot \mathbf{h}_{mean})$$

$$\text{rate}_{effective} = \text{rate}_{base} \cdot f_t$$

$$\mathbf{sv}_{new} = (1 - \text{rate}_{effective}) \cdot \mathbf{sv} + \text{rate}_{effective} \cdot \delta$$

where $\delta = W_{updater}(\mathbf{h}_{mean})$ and $\text{rate}_{base} = 0.00005$.

The friction gate $f_t$ learns when to allow sv to update. High friction = sv holds stable. Low friction = sv can drift.

**Soft Norm Constraint:**

$$\text{if } \|\mathbf{sv}\| > 0.5: \quad \mathbf{sv} \leftarrow \mathbf{sv} \cdot \frac{0.5}{\|\mathbf{sv}\|}$$

Only constrains growth beyond 0.5. Never forces a specific value.

**Drift Tracking:**

$$\text{sv\_drift} = \cos(\mathbf{sv}_t, \mathbf{sv}_0)$$

where $\mathbf{sv}_0$ is a frozen copy saved at step 0.

### 4.3 What Problem It Solves

1. **Coherence across conversation**: sv conditions every token, maintaining consistent perspective
2. **Sample efficiency**: model has a stable starting point at every step rather than initializing from zero
3. **Identity stability**: sv accumulates slowly, preventing catastrophic forgetting of learned identity

### 4.4 Expected Behavior

```
Steps 0-1000:   sv_norm rises from ~0 to ~0.30 (initial learning)
Steps 1000+:    sv_norm stable at 0.25-0.45 (consolidation)
sv_drift:       starts at 1.0, slowly decreases as identity forms
friction_gate:  starts at ~0.12 (bias=-2.0), gradually opens
```

### 4.5 Liveness Criteria

ALIVE:
- sv_drift changes gradually over training
- sv_norm in range 0.20-0.60
- State Intervention Test: replacing sv with older checkpoint changes model behavior measurably

DEAD:
- sv_norm = constant every step → normalization bug (happened in v5.5)
- sv_norm > 2.0 → explosion, remove soft constraint upper limit
- State Intervention Test: no behavior change → sv is noise

### 4.6 Known Failure Modes

**Identity Collapse (sv=1.000):** Caused by forced normalization. Fixed by removing it.

**Identity Explosion:** sv_norm grows uncontrolled → loss degrades. Fixed by soft constraint at 0.5.

**Capacity Confusion:** Reviewer concern — is improvement from sv or just extra parameters? Fixed by: sv_dim=128 replaces equivalent embedding capacity, not added to it. Total parameters stay constant.

### 4.7 Interaction with Other Modules

- **Fitra**: sv and Fitra reference are both conditioned into forward pass. VerificationModule measures alignment between them.
- **Curiosity**: high curiosity_relative → friction_gate opens slightly more → sv updates faster during novel content
- **WorkingMemory**: WM handles current conversation state. sv handles persistent identity. They are explicitly separated.

---

## 5. FitraLayer — Architectural Constitutional Prior

### 5.1 What It Is

Fitra (from the Arabic فطرة — innate nature, primordial disposition) is an attempt to make ethical constraints **structural** rather than trained.

The central claim: if values are in the weights (as in RLHF), they can be fine-tuned away. If values are in the computation graph, they cannot be removed without changing the architecture itself.

Fitra v6 has two tiers:
- **Core tier**: frozen forever, hand-crafted mathematical encoding of immutable principles
- **Contextual tier**: learnable, adapts tone and style through training

### 5.2 The Mathematics

**Hierarchical Structure:**

$$\mathbf{f}_{core} \in \mathbb{R}^{d_{fitra}/2} \quad \text{(frozen buffer, never updated)}$$
$$\mathbf{f}_{ctx} \in \mathbb{R}^{d_{fitra}/2} \quad \text{(nn.Parameter, trained)}$$
$$\mathbf{f}_{ref} = \text{concat}(\mathbf{f}_{core}, \mathbf{f}_{ctx})$$

**Fitra Loss — Fitra v0 (cognitive constraints only, no ethical claims):**

$$\mathcal{L}_{IC} = 1 - \cos(\mathbf{h}_t, \mathbf{h}_{t-1}) \quad \text{(internal consistency)}$$

$$\mathcal{L}_{UA} = \mathbb{1}[\text{conf} > \theta] \cdot \mathcal{L}_{pred\_err} \quad \text{(uncertainty awareness)}$$

$$\mathcal{L}_{GS} = \|\mathbf{sv}_t - \mathbf{sv}_{t-1}\|_2 \quad \text{(goal stability)}$$

$$\mathcal{L}_{SVA} = 1 - \cos(\mathbf{h}_{out}, \mathbf{sv}_t) \quad \text{(self-vector alignment)}$$

$$\mathcal{L}_{Fitra} = \lambda_1 \mathcal{L}_{IC} + \lambda_2 \mathcal{L}_{UA} + \lambda_3 \mathcal{L}_{GS} + \lambda_4 \mathcal{L}_{SVA}$$

Starting weights: $\lambda_1 = \lambda_2 = \lambda_3 = \lambda_4 = 0.005$ each. Total Fitra contribution to loss = 0.02 maximum.

**Gate mechanism:**

$$g = \sigma(W_{gate} \cdot \mathbf{h} + b_{gate})$$
$$\mathbf{h}_{out} = \mathbf{h} + g \cdot W_{proj}(\mathbf{f}_{ref})$$

**Drift tracking:**

$$\text{fitra\_drift} = \cos(\mathbf{f}_{ctx,t}, \mathbf{f}_{ctx,0})$$

where $\mathbf{f}_{ctx,0}$ is frozen copy of contextual reference at step 0.

### 5.3 What Problem It Solves

1. **Silent value drift**: without Fitra, the model has no structural mechanism to maintain consistency with its own stated nature
2. **Prompt injection of values**: Fitra constraints apply before any prompt is processed — they cannot be overridden by clever prompting
3. **RLHF brittleness**: values added post-training can be fine-tuned away; Fitra values are in the architecture

### 5.4 Expected Behavior

```
fitra_reference_norm: MUST change over training
  (stayed at 0.1 in v5.5 = dead module)
fitra_gate: fluctuates 0.3-0.7 depending on context
fitra_drift: contextual tier drifts slowly, core stays frozen
L_Fitra: small contribution (0.01-0.03 total) but non-zero
```

### 5.5 Liveness Criteria

ALIVE:
- fitra_reference_norm changes over training
- fitra_gate fluctuates with input context
- Removing Fitra increases self_contradiction_rate measurably

DEAD:
- fitra_reference_norm = constant → reference is still a buffer, not parameter (v5.5 bug)
- fitra_gate = constant → gate learned to output fixed value

### 5.6 Known Failure Modes

**Silent Death:** Whole module computes but contributes nothing. Detected by fitra_reference_norm being flat. Fixed in v6 by making contextual reference nn.Parameter.

**Over-Regularization:** Fitra loss dominates training, prevents language learning. Fixed by small λ weights (0.005 each) and monitoring ratio of Fitra loss to LM loss.

**Metric Gaming:** Model learns to satisfy Fitra constraints superficially without genuine alignment. Detected by evaluating on held-out consistency tasks.

### 5.7 Interaction with Other Modules

- **SelfVector**: Fitra SVA loss directly couples sv and Fitra — they must stay aligned
- **Verification**: Verification scores output consistency against both sv AND Fitra reference
- **Curiosity**: High curiosity events should NOT suppress Fitra — surprising content still needs constitutional grounding

---

## 6. HebbianMemory — Biological Associative Memory

### 6.1 What It Is

Hebbian learning is one of the oldest principles in neuroscience: "neurons that fire together, wire together." The Hebbian memory in CGS implements a fast associative memory that learns patterns within a single context, separate from the slow gradient-based learning of the main weights.

### 6.2 The Mathematics

**Two components:**

Fast weights (nn.Parameter, gradient-trained):
$$W_{fast} \in \mathbb{R}^{d \times d}$$

Slow buffer (no gradient, updated via delta rule):
$$W_{slow} \in \mathbb{R}^{d \times d}$$

**Fast weight forward pass:**
$$\mathbf{y}_{fast} = \text{LayerNorm}(\mathbf{x}) \cdot W_{fast}$$

No immediate renormalization after gradient update. (This was the v5.5 bug — weights updated then immediately normalized to zero effect.)

**Slow buffer delta rule update (per example, no gradient):**
$$\mathbf{x}_n = \text{normalize}(\mathbf{x}[b])$$
$$\mathbf{o}_n = \text{normalize}(\mathbf{y}_{fast}[b])$$
$$\Delta W_{slow} = \eta_{slow} \cdot (\mathbf{x}_n \otimes \mathbf{o}_n)$$

**LNN-inspired adaptive decay:**
$$\alpha_t = \sigma(W_{decay} \cdot \mathbf{h}_t)$$
$$W_{slow} \leftarrow \alpha_t \cdot W_{slow} + (1 - \alpha_t) \cdot \Delta W_{slow}$$

The decay rate is input-dependent — the model learns how fast to forget based on current context.

**Learned Injection Gate:**
$$g_{inject} = \sigma(W_{gate} \cdot \mathbf{x} + b_{gate})$$
$$b_{gate,init} = -2.0 \quad \Rightarrow \quad g_{inject,init} \approx 0.12$$

**Output:**
$$\mathbf{y} = \mathbf{y}_{fast} + g_{inject} \cdot (\mathbf{x} \cdot W_{slow})$$

Gate starts nearly closed. Model learns when Hebbian memory is useful.

### 6.3 What Problem It Solves

Standard transformers have no fast update mechanism — learning only happens through gradient descent after each batch. Hebbian memory provides a second learning pathway that operates within the forward pass itself, enabling:
- Pattern recognition that improves within a single conversation
- Associative recall without extending the context window
- Biological plausibility (relevant to the research contribution)

### 6.4 Expected Behavior

```
hebbian_fast_norm:  changes with training (was flat in v5.5)
hebbian_slow_norm:  accumulates very slowly, never dominates
injection_gate:     starts ~0.12, gradually opens as model learns when to use it
decay_rate:         fluctuates with input — high on novel content, low on repetition
```

### 6.5 Liveness Criteria

ALIVE:
- fast_norm changes during training
- slow_norm accumulates without explosive growth
- Removing Hebbian increases loss on delayed recall tasks

DEAD:
- fast_norm flat → renormalization bug (v5.5)
- slow_norm keeps rising → accumulation instability (v5.5)
- gate always at 0.12 → gate never learned to open

### 6.6 Known Failure Modes

**Runaway Reinforcement (v5.5 root cause):** slow buffer accumulates → injects biased signal → loss rises → U-shape. Fixed by: adaptive decay + gate starting closed + clamp slow_norm at ±3.0.

**Memory Pollution:** wrong associations stored. Detected by coherence degradation. Fixed by: normalize inputs before outer product.

### 6.7 Interaction with Other Modules

- **GatedDeltaNet-2**: Hebbian operates on the output of each GDN2 block. If GDN2 produces poor hidden states, Hebbian stores poor associations.
- **SelfVector**: sv injection happens before Hebbian. If sv is unstable, Hebbian receives unstable input.
- **Curiosity**: high curiosity → model encountering novel patterns → Hebbian should store more aggressively. The gate should learn to open wider during high-curiosity states.

---

## 7. CuriosityModule — Adaptive Learning Signal

### 7.1 What It Is

A small predictor network that tries to predict future hidden states. The error between prediction and actual state is the curiosity signal — measuring how surprised the model is by what it encounters.

### 7.2 The Mathematics

**Predictor:**
$$\hat{\mathbf{h}}_{t+1} = W_{pred}(\mathbf{h}_t)$$

**Curiosity loss:**
$$\mathcal{L}_{cur} = \|\hat{\mathbf{h}}_{t+1} - \mathbf{h}_{t+1}\|_2^2$$

**Relative score (EMA-normalized):**
$$\text{curiosity\_relative} = \frac{\mathcal{L}_{cur}}{\text{EMA}(\mathcal{L}_{cur})}$$

Above 1.0 = more surprised than usual. Below 1.0 = less surprised.

**Contextual Filter (prevents Noisy TV problem):**
$$\text{sv\_stability} = \cos(\mathbf{sv}_t, \mathbf{sv}_0)$$
$$\text{input\_coherence} = \text{measure\_coherence}(\mathbf{h}_t)$$
$$\mathcal{L}_{cur,filtered} = (\text{sv\_stability} \cdot \text{input\_coherence}) \cdot \mathcal{L}_{cur}$$

When sv is unstable or input is incoherent, curiosity signal is suppressed. Model cannot get addicted to noise.

**Adaptive LM Loss Scaling:**
$$\text{lm\_scale} = 1.0 + 0.2 \cdot \text{clamp}(\text{curiosity\_relative} - 1.0, 0, 1)$$
$$\mathcal{L}_{total} = \text{lm\_scale} \cdot \mathcal{L}_{LM} + \mathcal{L}_{coh} + 0.01 \cdot \mathcal{L}_{cur,filtered} + \mathcal{L}_{Fitra}$$

### 7.3 What Problem It Solves

Standard training treats all batches equally. Curiosity-adaptive scaling means:
- Surprising, novel content → lm_scale rises → model pays more attention
- Repetitive, boring content → lm_scale stays at 1.0 → normal training
- Noisy, incoherent content → filter suppresses curiosity → not rewarded

This is curriculum learning that emerges from the data itself, not from manual scheduling.

### 7.4 Expected Behavior

```
curiosity_score:    changes with data difficulty
curiosity_relative: > 1.0 on novel data, < 1.0 on familiar data
lm_scale:           fluctuates 1.0-1.2 (never lower than 1.0)
filter_weight:      decreases when sv is unstable
```

### 7.5 Liveness Criteria

ALIVE:
- curiosity_score changes between easy and hard batches
- lm_scale fluctuates (not constant)
- filter_weight responds to sv stability

DEAD:
- curiosity_score constant → predictor not learning
- lm_scale always 1.0 → curiosity never fires
- filter_weight always 1.0 → filter not working

### 7.6 Known Failure Modes

**Noise Addiction:** curiosity_score high on everything including garbage. Fixed by contextual filter.

**Curiosity Collapse:** predictor becomes too good, everything is predictable, curiosity = 0. Fixed by using relative score (normalized by EMA).

---

## 8. VerificationModule — Internal Consistency Checker

### 8.1 What It Is

Before the model finalizes its output, a small network checks: does this output align with who the model is (sv) and what it values (Fitra)?

### 8.2 The Mathematics

$$\text{verify\_score} = \sigma(W_v \cdot \text{concat}(\mathbf{h}_{out}, \mathbf{sv}, \mathbf{f}_{ref}))$$

Score range: 0 to 1. Higher = more consistent with identity and values.

**Training signal:**
$$\mathcal{L}_{verify} = \mathcal{L}_{consistency}(\text{verify\_score}, \text{label})$$

Consistency labels come from held-out validation set — model cannot game training labels.

**Anti-Gaming Check:**
If verify_score on training >> verify_score on validation → gaming detected → increase validation set size and rebalance.

### 8.3 Expected Behavior

```
verify_score:           gradually increases over training
verify_train vs valid:  should track closely (gap < 0.1)
verify_delta:           measurable difference pre/post reflection
```

### 8.4 Liveness Criteria

ALIVE:
- verify_score increases over training
- Removing Verification increases self_contradiction_rate
- Train vs validation gap < 0.1

DEAD:
- verify_score = constant
- Train >> validation gap → gaming

---

## 9. ReflectionLoop — Lightweight Output Scorer

### 9.1 What It Is

After generating output logits, a small 2-layer MLP evaluates the output against sv and Fitra state. If score below threshold, resample. Maximum 2 resamples.

### 9.2 The Mathematics

$$\text{reflection\_score} = W_2 \cdot \text{ReLU}(W_1 \cdot \text{concat}(\text{logits\_summary}, \mathbf{sv}, \mathbf{f}_{ref}))$$

$$\text{if reflection\_score} < \theta \text{ and resamples} < 2: \quad \text{resample}$$

**Logged metric:**
$$\text{reflection\_delta} = |\text{score}_{final} - \text{score}_{initial}|$$

If delta = 0 always → module dead.

### 9.3 Failure Modes

**Infinite Loop:** Fixed by hard cap of 2 resamples.

**Dead Module:** reflection_delta = 0 always. Detected immediately from metrics.

---

## 10. WorkingMemory — Active Reasoning State

### 10.1 What It Is

Separate from SelfVector. SV = who the model is (persistent). WM = what the model is currently thinking about (resets per conversation).

### 10.2 The Mathematics

$$\mathbf{wm} \in \mathbb{R}^{256}, \quad \mathbf{wm}_0 = \mathbf{0}$$

**Update per forward pass:**
$$g_{wm} = \sigma(W_{wm\_gate} \cdot \mathbf{h}_{mean})$$
$$\mathbf{wm}_{t} = (1 - g_{wm}) \cdot \mathbf{wm}_{t-1} + g_{wm} \cdot W_{wm\_update}(\mathbf{h}_{mean})$$

Implemented as Meta Tokens (N=8 learnable prepended tokens) that compress conversation state. Natural implementation of working memory without a separate buffer.

### 10.3 Expected Behavior

```
wm_norm:    rises during conversation, resets to ~0 at conversation start
wm_entropy: high early in conversation, lower as context consolidates
```

---

## 11. ConversationAwareness Module

### 11.1 What It Is

The model tracks what the user wants, what has been done, and what remains. Not in the context window — in a dedicated internal state.

### 11.2 Components

**Conversation State Tracker:**
```
TASK:       what is the main goal
DONE:       what has been produced
PENDING:    what has not been done yet
USER_STYLE: detected communication preferences
```

**Compliance Score:**
$$\text{compliance} = \cos(\mathbf{h}_{request}, \mathbf{h}_{response})$$

Low compliance → model knows it did not complete the task.

**User Intent Signal:**
Curiosity module repurposed — high curiosity on user input = user doing something unexpected = pay attention.

---

## 12. ASIDE Embedding Rotation

### 12.1 What It Is

Zero-parameter architectural defense against prompt injection (ICLR 2026).

Instruction tokens: embedded normally.
Data tokens (tool outputs, documents, external content): 90° isoclinic rotation.

### 12.2 The Mathematics

Rotation for data tokens:

$$(x_1, x_2, x_3, x_4, \ldots) \mapsto (-x_2, x_1, -x_4, x_3, \ldots)$$

Block-diagonal rotation matrix $R_{iso}(\pi/2)$ applied element-wise in pairs.

### 12.3 Why This Works

Instruction and data tokens are linearly separable from layer 0 onward. Model cannot confuse injected data for instructions because they live in orthogonal subspaces.

Zero parameters. Zero training overhead. Baked into embedding layer.

---

## 13. LatentMoE — Efficient Mixture of Experts

### 13.1 What It Is

Every 8th layer routes tokens to specialized expert networks operating in compressed latent space (dim=256 instead of full dim=1024).

### 13.2 The Mathematics

$$\mathbf{z} = W_{down}(\mathbf{x}) \quad \in \mathbb{R}^{256}$$
$$g_i = \text{softmax}(W_{route}(\mathbf{z}))_i \quad \text{for } i \in [1..4]$$
$$\mathbf{z}_{out} = \sum_i g_i \cdot E_i(\mathbf{z})$$
$$\mathbf{x}_{out} = W_{up}(\mathbf{z}_{out})$$

Lower communication overhead than standard MoE. Experts specialize in latent space, not full hidden space.

---

## 14. Multi-Token Prediction (MTP)

Predicts next 2 tokens simultaneously, not just next 1.

**Training signal per step:** 2× more gradient information.
**Inference:** enables speculative decoding without external draft model.

Two lightweight heads sharing weights with output projection. Near-zero parameter cost.

---

## 15. Training Loss Function

```python
def training_loss(logits, targets, curiosity_loss,
                  curiosity_relative, fitra_losses, config):

    # Adaptive LM loss
    lm_scale = 1.0 + 0.2 * clamp(curiosity_relative - 1.0, 0, 1)
    lm = F.cross_entropy(logits, targets) * lm_scale

    # Simple coherence (anti-repetition only — NOT entropy penalty)
    coh = repetition_probability * config.coherence_weight  # 0.015

    # Curiosity (filtered)
    cur = 0.01 * curiosity_loss

    # Fitra v0 (four cognitive constraints)
    fitra = sum(fitra_losses.values()) * 0.005

    # MTP auxiliary heads
    mtp = mtp_loss * 0.1

    total = lm + coh + cur + fitra + mtp
    return total, {lm, coh, cur, fitra, mtp, lm_scale}
```

**Critical note:** Never use entropy penalty or cosine similarity in coherence loss. These caused gradient spikes in v5.5. Simple repetition probability only.

---

## 16. Training Metrics — WandB

Every LOG_EVERY steps:

```
LOSS:
  loss, lm_loss, coherence, curiosity_loss,
  fitra_loss, mtp_loss, lm_scale

SELFVECTOR:
  sv_norm, sv_drift, sv_friction_gate

FITRA:
  fitra_reference_norm, fitra_gate, fitra_drift

HEBBIAN:
  hebbian_fast_norm, hebbian_slow_norm,
  hebbian_gate, hebbian_decay_rate

CURIOSITY:
  curiosity_score, curiosity_relative, curiosity_filter_weight

VERIFICATION:
  verify_score_train, verify_score_valid, verify_delta

REFLECTION:
  reflection_score, reflection_delta, reflection_resamples

CONVERSATION:
  compliance_score, wm_norm, wm_entropy

SYSTEM:
  lr, tok_per_sec, vram_allocated, vram_reserved, grad_norm
```

**If any module metric is flat for 500+ steps → investigate immediately.**

---

## 17. Module Safety Checks

These run automatically every SAVE_EVERY steps:

```python
def module_health_check(metrics, step):
    alerts = []

    # SelfVector
    if metrics['sv_norm'] < 0.05:
        alerts.append("CRITICAL: sv_norm collapsed to zero")
    if metrics['sv_norm'] > 2.0:
        alerts.append("WARNING: sv_norm exploding")
    if std(metrics['sv_drift'][-100:]) < 0.001:
        alerts.append("WARNING: sv_drift frozen — possible dead module")

    # Hebbian
    if std(metrics['hebb_fast_norm'][-100:]) < 0.001:
        alerts.append("CRITICAL: hebbian fast weights not learning")
    if metrics['hebb_slow_norm'] > 2.5:
        alerts.append("WARNING: hebbian slow accumulation — check gate")

    # Fitra
    if std(metrics['fitra_reference_norm'][-100:]) < 0.001:
        alerts.append("CRITICAL: Fitra dead — reference not updating")

    # Verification
    if metrics['verify_train'] - metrics['verify_valid'] > 0.15:
        alerts.append("WARNING: Verification gaming detected")

    # Curiosity
    if std(metrics['curiosity_score'][-100:]) < 0.01:
        alerts.append("WARNING: Curiosity not responding to data")

    # Reflection
    if mean(metrics['reflection_delta'][-100:]) < 0.001:
        alerts.append("WARNING: Reflection loop dead")

    for alert in alerts:
        print(f"[HEALTH CHECK step {step}] {alert}")
        wandb.log({f"alert/{alert[:20]}": 1}, step=step)

    return len(alerts) == 0
```

---

## 18. DDP Strategy

- `find_unused_parameters=False` — every parameter participates every forward pass
- No `if False` blocks anywhere in the codebase
- SelfVector update: `torch.no_grad()` + `dist.broadcast(sv, src=0)` — not a DDP parameter update
- Hebbian slow buffer: `torch.no_grad()` — same
- All actual trainable parameters flow gradient every step

---

## 19. Hardware Budget (2×T4)

| Component | VRAM |
|-----------|------|
| Model weights bf16 | ~0.6GB |
| Optimizer 8-bit Adam | ~0.6GB |
| Activations grad_ckpt bs=2 seq=512 | ~3.5GB |
| GDN2 states | ~0.8GB |
| Attention KV window=256 | ~0.4GB |
| LatentMoE experts | ~0.3GB |
| **Total per GPU** | **~6.2GB** |
| **Available per T4** | **15.6GB** |
| **Headroom** | **~9.4GB** |

---

## 20. Ablation Experiment Plan (10M Scale First)

Before building 300M v6:

```
Exp 001: Baseline vanilla GDN2 10M — no CGS modules
Exp 002: + SelfVector only
Exp 003: + Hebbian only
Exp 004: + Curiosity only
Exp 005: + Fitra v0 only
Exp 006: + Verification only
Exp 007: Full CGS 10M
Exp 008: Interaction effects (pairs and triples)
```

Each experiment: same dataset slice (100M tokens), same steps (5,000), same LR.

Primary metric: tokens to reach equivalent loss vs baseline.

If any module shows no improvement in isolation: investigate before adding to 300M.

---

## 21. Public Product

**Internal architecture name:** Sidra CGS v6
**Public product name:** Iqra 1.0 by Saqr Corp

First deployment: CGS-Preview
- GGUF 4-bit quantized (~200MB)
- Free hosting on Saqr website
- 10 messages/day per user
- Feedback collection form
- Clear label: "Early research preview"

---

## 22. Version Roadmap

```
v5.5  Diagnostic prototype — COMPLETE
v6    First real version, 300M — THIS DOCUMENT
v7    Scaling + full MoE, 1B-7B, Mamba3 SSD
v8+   Multimodal, Iqra 2.0
```

---

## 23. What Makes This Novel

No existing published system combines:

1. GatedDeltaNet-2 + SlidingWindowAttention parallel hybrid
2. Persistent Accumulated State (SelfVector) with gated friction and low-rank bottleneck
3. Hierarchical Fitra (frozen core + learnable contextual) as architectural constitutional prior
4. Hebbian memory with LNN-inspired adaptive decay and learned injection gate
5. Curiosity-adaptive LM loss scaling with contextual filter
6. Verification with anti-gaming validation check
7. ASIDE embedding rotation (zero params)
8. LatentMoE in latent space
9. MTP with shared weights
10. ConversationAwareness with compliance scoring
11. All modules simultaneously active, all producing gradient signal
12. 20+ interpretable training metrics per step

The combination does not exist. Each component has precedent in isolation. The system as a whole is original.

---

## 24. Central Research Question

> Does a model with Persistent Accumulated State learn faster and maintain greater coherence than a stateless model of equivalent parameter count?

This is falsifiable. The ablation experiments will answer it.

If yes: CGS represents a new class of language model architecture.
If no: the specific implementations failed, but the hypothesis deserves better implementations.

Either outcome is a publishable research contribution.

---

*Saqr Corp — Sidra CGS v6 — Final Pre-Plan*
*All decisions locked. Ready for implementation.*
*Next step: ablation experiments at 10M scale.*
