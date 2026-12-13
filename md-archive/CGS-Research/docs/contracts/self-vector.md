# Contract: Self-vector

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

A small persistent vector `s` that summarises what the model has been processing
and is fed back into every forward pass: the model's running state of "self"
(CGS_CONTEXT.md §3). It changes slowly between sequences, not by gradient alone.

What would be lost without it is not known. That a vector like this helps a base
model is a hypothesis, and the accepted contract expects the ablation to fail at ablation
size (hypothesis). A failure is a valid result (rule 11). The behavioural claim,
a steadier self-description, can only be tested after SFT
([PHILOSOPHY.md](../PHILOSOPHY.md) §3.3, "Calm").

## 2. Interface

| Name | Shape | Dtype | Notes |
|---|---|---|---|
| `s` | (64,) | fp32 buffer | `d_sv = 64`; initialised N(0, 0.01²); saved in the state dict; no gradient |
| `W_p` | (d_model, 64) | parameter | projects `s` into the model; also used, transposed, by the update (tied) |
| `x` (in) | (B, L, d_model) | activation dtype | token embeddings |
| `x'` (out) | (B, L, d_model) | activation dtype | `x + 0.05 · W_p s`, the same vector added at every position |
| `h_L` (read) | (B, L, d_model) | detached | final hidden state, read for the update |

All sizes and constants accepted 2026-12-09.

**Update**, once per training step after the optimiser step, under `no_grad`:

```text
Δ = mean over batch and positions of tanh(W_pᵀ h_L) / √d_sv
η = 1e-3 · m                    # m from curiosity, ζ = 1; m = 1 when curiosity is off
s ← (1 - η) s + η Δ
```

`W_p` is tied between injection and update, so there is no separate updater
network to leave untrained (the legacy fault, [§6](#6-known-faults-to-avoid)).
`W_p` learns by gradient through the injection; `s` is a buffer and changes only
through this rule.

**Drift**: `sv_drift = 1 - cos(s, s_ref)`, where `s_ref = s.detach().clone()` at
the step drift starts.

**Persistent state.** `s` persists across steps and checkpoints. It is frozen in
eval mode and during generation.

## 3. Invariants

All accepted 2026-12-09.

| ID | Invariant | Bound | Why |
|---|---|---|---|
| SV-I1 | `‖Δ‖` and `‖s‖` | ≤ 1 | each component of `tanh(·)/√64` is below 1/8 in size, so `‖Δ‖ < 1`; the update is a convex mix, so `‖s‖` stays ≤ 1 once it starts there. No normalisation is needed or allowed |
| SV-I2 | `sv_drift` at the step the reference is taken | exactly 0 | the legacy reference was an unrelated random draw |
| SV-I3 | One update with rate η moves `s` exactly η of the way to `Δ` | to fp32 tolerance | unit test; the legacy rate 1.0 replaced `s` every step |
| SV-I4 | `s` unchanged by eval and `generate` | exact | [README.md](README.md) §2 |
| SV-I5 | `W_p` gets a non-zero gradient at L2 | always | |

## 4. Liveness test

On CPU at L6 size, after 500 steps of L5 language modelling:

- **Injection**: run held-out text with `s` set to zero. **Alive if** the mean
  per-token KL against the normal model is ≥ **1e-3 nats per token** (accepted
  2026-12-09).
- **Movement**: `sv_drift` measured from step 0 to step 500 is in
  **[0.01, 0.5]** (accepted 2026-12-09). Below 0.01 the update does nothing; above 0.5 the
  vector is mostly replaced and "self" means "last batch".

**Accepted tightening (owner decisions 26 and 29, 2026-12-09).** Each check below is
recorded without a pass/fail mark in the first run that measures it and is
binding from the following pre-registration. Accepted thresholds above are
unchanged.
With `s`
frozen at inference, the injection is one constant vector at every position, so
the SV equals a learned input bias exactly ([literature.md](../literature.md)
§16.2, verified (derivation)). An inference-time test can show the SV is used; it
can never show the SV is more than a bias. Accepted additions (P11 in
[ROADMAP.md](../ROADMAP.md) §6.1.1):

- **Liveness, measured beside the accepted KL:** KL with `s` replaced by its mean
  over the last 100 steps (zero is outside what the model saw, so zeroing
  overstates the effect); KL with `s` replaced by a random vector of equal norm;
  the KL left after fitting one temperature to the zeroed model's outputs (a
  confidence-only effect).
- **SV-P1 controls:** binding now, not measured first (decision 29): the
  learned-bias arm and the frozen-`s` arm are part of SV-P1 in §5.

## 5. Ablation task and pre-registered pass/fail

Compared with v6.0 without the self-vector (no injection, no update), same size,
data, steps and seed (rule 2).

| ID | Test | Pass if (accepted 2026-12-09) | Why |
|---|---|---|---|
| SV-P1 | Round 1 language modelling at ablation size, 0.3B tokens, against three arms: v6.0 without the SV, a trainable input bias of size `d_model` in its place, and `s` frozen at its final value from step 0 | held-out bits per byte lower than **each** arm by ≥ max(0.5%, 2σ), σ from the 3 baseline seeds, same sign on every paired seed (decisions 25 and 29, 2026-12-09) | a single vector added to every position is a learned bias; it must beat what the embedding bias already gives |
| SV-P2 | After SFT at 100M ([ROADMAP.md](../ROADMAP.md) §8): the PHILOSOPHY §3.3 "Calm" self-description consistency check, with the controls of P5 ([ROADMAP.md](../ROADMAP.md) §6.1), a proposal: SV-P2 is not runnable until the owner accepts P5 or replaces its controls | threshold set before the SFT run, in a separate pre-registration | the behavioural claim cannot be measured on a base model |

The 0.5% mark is accepted (decision 23); the controls and the noise gate were
added by decisions 25 and 29 and do not move it. Expected: SV-P1 fails
(hypothesis). Then the module is reported as a negative
result and leaves v6.x unless the owner keeps it for SV-P2.

## 6. Known faults to avoid

Found on 2026-12-09 by reading the archived code in
[archive/legacy-2026/](../../archive/legacy-2026/README.md), not by running it
(label: verified (code)). `CGS.py` line numbers also apply to `CGS_100M.py`. Each
is a v6.0 fix with a check the CPU ladder ([EVAL.md](../EVAL.md) §2) must pass.

| Fault | Where | Check |
|---|---|---|
| `sv_ref`, the "frozen reference copy" used for `sv_drift`, is a fresh random draw, not a copy of the self-vector. `sv_drift` is the cosine between two unrelated random 128-dimensional vectors and means nothing | `sidra.py:587-592`, `CGS.py:614-619`; drift at `sidra.py:634`, `CGS.py:661` | The reference is `self_vector.detach().clone()` at the step drift starts; at that step drift is exactly 0 |
| `self_update_rate = 1.0`, commented "set to 1.0 = no drift for stability". The update is `(1 − rate)·sv + rate·delta`, so 1.0 replaces the self-vector completely on every update, the opposite of the comment, and overwrites what the optimiser learned. `sidra.py` uses 0.001 | `CGS.py:140` (and `CGS_100M.py:140`), update at `:716-725` | Unit test: one update with rate r moves the vector by exactly r of the way to the target; rate and comment agree |
| `self_updater`'s output enters only through `.detach()` and never reaches the loss, so it never trains, and in v5 the whole self-updater sat inside `if False` (reported, `SIDRA_V6_DESIGN.md`). The v5 norm drift came from ordinary gradients only | `sidra.py:685`, `CGS.py:712` | L2: every self-vector parameter either gets a gradient or is a documented buffer; L4: switching the update off changes the logged trajectory |

## What this teaches

- **Buffer against parameter.** A parameter changes only by gradient. A buffer is
  saved with the model but changed by a rule you write. The self-vector is a
  buffer because CGS wants it to drift by experience, not only by the loss.
- **Bounded by convexity.** `(1 - η) s + η Δ` with `‖Δ‖ ≤ 1` cannot leave the unit
  ball. No clamp or renormalisation is needed, and a renormalisation would hide
  bugs.
- **Measuring drift needs a real reference.** Drift is only meaningful against a
  copy of the same vector taken at a known step; the legacy code compared two
  unrelated random vectors.
