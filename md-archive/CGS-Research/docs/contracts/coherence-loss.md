# Contract: Coherence loss

Status: accepted 2026-12-09 by the owner (decision 23,
[ROADMAP.md](../ROADMAP.md) §11.4.1), tightened by decisions 25 to 29 the same day (§11.4.2 there); drafted the same day by [code]smith on the
owner's instruction. Every number marked "accepted 2026-12-09" is pre-registered:
none moves after a run that uses it (rule 4), and a change needs a new owner
decision first. Rule 1 is met: code for this module may be written to this
contract. What the module is meant to do is in
[CGS_CONTEXT.md](../../CGS_CONTEXT.md) §3; known evidence is in
[ARCHITECTURE.md](../ARCHITECTURE.md) §2 to §4. Labels: verified (with run id),
reported, hypothesis (rule 5).

## 1. Purpose

Discourage the model from repeating itself: degenerate loops are the most common
failure of small language models when they generate greedily (CGS_CONTEXT.md §3).
v6.0 uses token-level unlikelihood training
([Welleck et al. 2019](https://arxiv.org/abs/1908.04319), reported): lower the
probability of tokens that already appeared in a recent window, unless the token
is the correct next one.

What would be lost without it: nothing, if plain cross-entropy at this size does
not loop more than this loss prevents. The ablation decides; on failure the
module is dropped.

## 2. Interface

| Name | Shape | Dtype | Notes |
|---|---|---|---|
| `logits` (in) | (B, L, V) | fp32 | from the LM head |
| `targets` (in) | (B, L) | int64 | the LM targets |
| `C[t]` | set | | the targets at positions t-16 to t-1 (window `w = 16`), **excluding** `targets[t]` and pad tokens |
| `L_coh` (out) | scalar | fp32 | mean over positions with a non-empty `C[t]` of `-Σ_{c ∈ C[t]} log(1 - p_t(c))` |

Total loss: `L_LM + λ · L_coh`, `λ = 0.5`. Window and λ accepted 2026-12-09; λ 0.5 is lower than Welleck et al.'s 1.0 because their models
were larger and fine-tuned, not trained from scratch (hypothesis).

`1 - p` is computed as `-expm1(log p)` and clamped at 1e-5 so the log is finite.
**Persistent state**: none.

## 3. Invariants

All accepted 2026-12-09.

| ID | Invariant | Bound | Why |
|---|---|---|---|
| CO-I1 | A sequence that repeats a token at any lag 1 to 16 raises `L_coh`; repeats at lag 17 or more do not | unit test | the legacy loss looked at lag 17 only |
| CO-I2 | Pad positions and the current target never enter `C[t]` | unit test | the legacy loss counted pads; penalising the correct token would fight the LM loss |
| CO-I3 | `λ · L_coh / L_LM` over training after warmup | in [1e-3, 0.2] | v5's ratio was about 2.5e-4 (reported), too small to matter; above 0.2 it starts to dominate the LM loss |
| CO-I4 | `L_coh` finite | always | |

## 4. Liveness test

On CPU at L6 size: train two models for 500 steps of L5, with and without the
loss, then generate 64 greedy continuations of 128 tokens from held-out prompts.
**Alive if** the share of repeated 4-grams (seq-rep-4, Welleck et al.) is lower
with the loss than without it (accepted 2026-12-09; direction
only at this size).

**Accepted tightening (owner decision 26, 2026-12-09).** Each check below is
recorded without a pass/fail mark in the first run that measures it and is
binding from the following pre-registration. Accepted thresholds above are
unchanged.
Repetition in small models falls as they get stronger
([Ivgi et al. 2024](https://arxiv.org/abs/2407.06071), reported), so a drop in
seq-rep-4 can come from better modelling rather than from this loss, and
repetition in copy-style text uses separate machinery that a 16-token
unlikelihood window might suppress
([Mahaut et al. 2025](https://arxiv.org/abs/2504.01100); the effect on copying is
a hypothesis). Accepted additions (P15 in
[ROADMAP.md](../ROADMAP.md) §6.1.1, evidence in
[literature.md](../literature.md) §16.5):

- seq-rep-4 reported on every arm, as an absolute value beside a human reference
  from the same held-out text, for greedy and sampled decoding;
- for the coherence arm, induction and MQAR accuracy at L6 not lower than
  without the loss by more than 0.02.

## 5. Ablation task and pre-registered pass/fail

Compared with v6.0 without the loss, same size, data, steps and seed (rule 2).

| ID | Test | Pass if (accepted 2026-12-09) | Why |
|---|---|---|---|
| CO-P1 | Round 1 at ablation size, 0.3B tokens, 3 seeds; seq-rep-4 on 512 greedy continuations of 256 tokens from held-out prompts | mean seq-rep-4 reduced by ≥ 20% relative | a smaller cut is not worth a second loss term |
| CO-P2 | Same runs | held-out bits per byte not worse than 1% | the loss must not buy less repetition with worse modelling |

Fail on either: the module is dropped from v6.x.

## 6. Known faults to avoid

Found on 2026-12-09 by reading the archived code in
[archive/legacy-2026/](../../archive/legacy-2026/README.md), not by running it
(label: verified (code)). `CGS.py` line numbers also apply to `CGS_100M.py`. Each
is a v6.0 fix with a check the CPU ladder ([EVAL.md](../EVAL.md) §2) must pass.

| Fault | Where | Check |
|---|---|---|
| The "anti-repetition" loss takes the probability of the token exactly 17 positions back (`repetition_window = 16`), not any token in a window, and includes pad tokens | `sidra.py:740-749`, config `:164-165` | Unit test: a sequence that repeats a token at lags 1 to 16 raises the loss; pad positions are masked |
| Its weight against the LM loss was about 2.5e-4 in v5 (reported), too small to matter | v5 telemetry, [lineage.md](../lineage.md) §3.1 | L4: switching it off changes a repetition metric on generated text, or the contract drops the module |

## What this teaches

- **Likelihood against unlikelihood.** Cross-entropy only pushes the right token
  up. Unlikelihood also pushes chosen wrong tokens down, here the ones the model
  has just produced, which is the shape of a repetition loop.
- **Ratios matter more than weights.** A loss term is only meaningful relative to
  the main loss. Logging `λ · L_coh / L_LM` shows at once whether the term is
  noise (v5) or in charge.
- **Evaluate the behaviour, not the loss.** A lower coherence loss does not mean
  less repetitive text. seq-rep-4 on generated text measures the thing itself.
