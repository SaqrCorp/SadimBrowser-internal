# Contract: Curiosity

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

Measure how surprising the current input is to the model, as a prediction error
relative to its own running average, and use that number to set how fast the
slow parts of CGS learn: the self-vector rate and the Hebbian slow-buffer rate
(CGS_CONTEXT.md §3). Surprising data writes more into slow memory; familiar data
writes less.

What would be lost without it: the slow updates would run at a fixed rate. Whether
that matters is a hypothesis; the accepted contract expects a null result at ablation size
(hypothesis), because the rates it scales are already small.

## 2. Interface

| Name | Shape | Dtype | Notes |
|---|---|---|---|
| `h_L` (in) | (B, L, d_model) | detached, RMS-normalised | final hidden state; **detached** so curiosity never trains the backbone |
| `Ψ` | MLP d_model → d_model → d_model, GELU | parameters | predicts `ĥ[t+1]` from `h[t]` |
| `e` | (B, L-1) | fp32 | SmoothL1 between `ĥ[t+1]` and normalised `h[t+1]`, mean over channels |
| `μ` | scalar | fp32 buffer | EMA of the batch mean of `e`, decay 0.99, set to the first step's value at step 0 |
| `S` | (B, L-1) | fp32 | `e / μ`: surprise relative to the running baseline; `S̄` is its batch mean |
| `m` (out) | scalar | fp32 | `1 + min(max(S̄ - 1, 0), 1)`, in [1, 2] |
| `L_cur` (out) | scalar | fp32 | mean `e`, added to the total loss with weight λ = 0.01; reaches only Ψ |

All constants accepted 2026-12-09.

**Who reads `m`**: the self-vector rate `η = 1e-3 · m` ([self-vector.md](self-vector.md)
§2) and the Hebbian slow rate `γ_s · m` ([hebbian-memory.md](hebbian-memory.md)
§2). In v6.0 `lm_scale = 1`: curiosity does not reweight the LM loss. It gates
both modules (decided, CU-D, [ROADMAP.md](../ROADMAP.md) §11.4.1).

**Persistent state.** `μ` persists across steps and checkpoints. In eval, `μ` is
frozen and `m` is computed but nothing it gates is updated.

## 3. Invariants

All accepted 2026-12-09.

| ID | Invariant | Bound | Why |
|---|---|---|---|
| CU-I1 | No gradient from `L_cur` reaches any backbone parameter | exact (checked at L2) | the legacy fault: a predictor trained on undetached input pushes the backbone towards easy-to-predict, collapsing states |
| CU-I2 | `S̄` over the steps of L5 after the first 50 | in [0.25, 4] | `S` is relative, so it centres on 1; leaving this band means `μ` is lagging badly or `e` is exploding |
| CU-I3 | `m` | in [1, 2] | by construction; it can at most double a slow rate |
| CU-I4 | Ψ's parameters get a non-zero gradient | at L2 | v5 left the loss out of the total |
| CU-I5 | No NaN or Inf in `e`, `μ`, `S` | never | |

## 4. Liveness test

On CPU at L6 size after 500 steps of L5: compute `S` per token and the per-token
LM loss on held-out text. **Alive if** their Spearman correlation is ≥ **0.2**
(accepted 2026-12-09). Tokens the LM finds hard should also be
hard for Ψ; a weaker link means `S` measures hidden-state scale, not novelty.

Also measured, not judged: mean `S` on held-out sequences that repeat a training
sequence against fresh ones. Repeated ones should score lower.

**Accepted tightening (owner decisions 26 and 27, 2026-12-09).** Each check below
is recorded without a pass/fail mark in the first run that measures it and is
binding from the following pre-registration. Accepted thresholds above are
unchanged. In eval `μ` is a frozen scalar, so Spearman(S, loss) equals Spearman(e, loss): the
accepted test never sees the baseline or `m`, the number the module acts through
([literature.md](../literature.md) §16.3, verified (derivation)). The CU-I2
failure (minimum S̄ 0.136, `v6-l5-20261209T180020Z`) fits the lag of a 0.99 EMA
while the error falls (hypothesis). Accepted additions (P12 stage 1 in
[ROADMAP.md](../ROADMAP.md) §6.1.1). The first CPU rerun (decision 27) adds one
arm that changes only the baseline, a 0.9 EMA with bias correction, judged on a
20-step rolling median of S̄ in [0.8, 1.25] from step 50 once binding; CU-I2
stays in force for the accepted 0.99 design:

- Ψ's Spearman must beat a copy predictor (`ĥ[t+1] = h[t]`) by ≥ 0.05, judged on
  the lower end of a sequence-level bootstrap 95% interval.
- The repeated-against-fresh probe becomes judged, at the batch level that `m`
  reads: S̄ on fresh text ≥ 1.2 × S̄ on repeated text.
- The actuator moves: the share of training steps with `m > 1.01` is in
  [0.1, 0.9]. Below 0.1, CU-P1 cannot pass except by noise and is reported as
  untestable rather than run.
- `ē` and `μ` are logged every step, and S̄ is also logged through the learning-rate
  cooldown.

Code: `Curiosity(ema, bias_correct)` in `src/cgs_v6/modules.py`, the arm and the
measurements in `cgs_v6.ladder p12`; settings in
`results/prereg/v6.0-cpu-rerun-p12-p16.md`. "Repeated text" there is a fixed
set of evenly spaced windows of the training stream.

## 5. Ablation task and pre-registered pass/fail

Compared with v6.0 with curiosity off (`m = 1` fixed, Ψ not trained), same size,
data, steps and seed (rule 2).

| ID | Test | Pass if (accepted 2026-12-09) | Why |
|---|---|---|---|
| CU-P1 | Round 1 language modelling at ablation size, 0.3B tokens, plus MQAR at L6 | held-out bits per byte lower by ≥ max(0.3%, 2σ), σ from the 3 baseline seeds, same sign on every paired seed (noise gate, decision 25), **or** MQAR accuracy higher by ≥ 2 points (3 seeds) | curiosity acts only through the slow rates, so its effect appears where those modules act |

Expected: a null result (hypothesis). Fail: curiosity leaves v6.x and the slow
rates stay fixed.

## 6. Known faults to avoid

Found on 2026-12-09 by reading the archived code in
[archive/legacy-2026/](../../archive/legacy-2026/README.md), not by running it
(label: verified (code)). `CGS.py` line numbers also apply to `CGS_100M.py`. Each
is a v6.0 fix with a check the CPU ladder ([EVAL.md](../EVAL.md) §2) must pass.

| Fault | Where | Check |
|---|---|---|
| The predictor's target is detached but its input, `h[:, :-1]`, is not. The curiosity loss therefore trains the backbone to make its own states easier to predict, a push towards small or smooth hidden states (collapse risk). Above a loss of 5 the clamp zeroes the gradient | `sidra.py:443`, `CGS.py:464`, clamp `CGS.py:472` | The predictor reads `h.detach()` (stop-gradient into the backbone) unless the contract says otherwise; L5: hidden-state variance stays above a bound |
| `lm_scale = 1.0 + 0.2·clip(score, 0, 1)` uses the raw per-batch MSE, not the EMA the docstring describes. The MSE size is set mostly by the hidden-state scale, not novelty. At v5's logged curiosity (mean 0.744, range 0.47 to 0.88) it gives about 1.15 (1.09 to 1.18), close to a constant that AdamW largely cancels. `SIDRA_V6_DESIGN.md` logs `lm_scale=1.142` beside `curiosity=0.341`, which the formula would make 1.068 | `sidra.py:448`, `:731`; `CGS.py:766` | The score is relative (error against its EMA baseline, as CGS_CONTEXT.md §3 describes); L4: the score separates novel from repeated synthetic sequences |
| In v5 the curiosity loss was computed but commented out of the total loss (reported, `SIDRA_V6_DESIGN.md`) | v5 training code, not in hand | L2: the predictor's parameters get a gradient |

## What this teaches

- **Absolute against relative error.** A raw prediction error is mostly a measure
  of how big the hidden states are. Dividing by its own running average turns it
  into "more or less surprising than usual", which is what curiosity means.
- **Stop-gradient.** A side loss whose input is not detached trains the main
  network to make the side task easy. Here that would push the backbone towards
  smooth, predictable, useless states. `h.detach()` keeps the side loss on its
  own side.
- **Gating a rate, not a loss.** Scaling the LM loss by a near-constant does
  little, because Adam normalises gradient size away. Scaling how fast a buffer
  moves has a direct effect.
