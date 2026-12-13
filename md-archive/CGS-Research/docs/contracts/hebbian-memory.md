# Contract: Hebbian memory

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

Give the model a store it writes while it reads: key and value pairs seen earlier
in a sequence can be recalled later by key, without keeping every past token as a
transformer does. A fast trace does this inside one sequence; a slow buffer
averages the fast traces across sequences, the "continual growth" part of CGS
(CGS_CONTEXT.md §3).

What would be lost without it: associative recall beyond what the backbone's
fixed state holds. Recurrent models with small states are reported to trail
attention on multi-query associative recall (MQAR)
([Arora et al. 2023, Zoology](https://arxiv.org/abs/2312.04927), reported), so
recall is where this module must show a gain. Using facts given at inference
without forgetting earlier ones is hypothesis H5 ([ARCHITECTURE.md](../ARCHITECTURE.md)
§6), tested later by the knowledge-injection tests ([EVAL.md](../EVAL.md) §4).

## 2. Interface

Placed once, after block `n_layer / 2` (block 4 of 8 at ablation size; accepted
2026-12-09). Its output is **added** to the residual stream,
never substituted for it ([README.md](README.md) §2).

| Name | Shape | Dtype | Notes |
|---|---|---|---|
| `h` (in) | (B, L, d_model) | activation dtype | residual stream after the block |
| `k = W_k h`, `v = W_v h`, `q = W_q h` | (B, L, 64) each | fp32 | `d_k = d_v = 64`; each L2-normalised to unit length |
| `M_f` (fast trace) | (B, 64, 64) | fp32 | per sequence; starts at zero |
| `M_s` (slow buffer) | (64, 64) | fp32 buffer | shared across sequences; saved in the state dict |
| `g` | scalar | fp32 parameter | slow gate, initialised to 0.1 |
| `o` (out) | (B, L, d_model) | activation dtype | added to `h` |

**Per token t, read before write** (accepted 2026-12-09):

```text
r_f[t] = M_f[t-1]ᵀ q̂[t]                     # read what earlier tokens stored
r_s[t] = M_sᵀ q̂[t]
o[t]   = W_o (r_f[t] + g · r_s[t])
M_f[t] = (1 - γ_f) M_f[t-1] + γ_f k̂[t] v̂[t]ᵀ   # then write this token
```

with `γ_f = 1/128` (accepted 2026-12-09). Reading before writing keeps the read causal: token
t never retrieves its own value. The fast trace is differentiable, so `W_k`,
`W_v`, `W_q` and `W_o` learn what to store through the LM loss. The recurrence is
linear in `M_f`, so it can be computed in parallel with a cumulative sum of
decayed outer products, the same chunking idea as the L0 scan.

**Slow update**, once per training step, after the optimiser step, detached:

```text
M_s ← (1 - γ_s·m) M_s + γ_s·m · mean_b M_f[T]
```

with `γ_s = 1e-3` (accepted 2026-12-09) and `m` the curiosity multiplier
([curiosity.md](curiosity.md) §2; `m = 1` when curiosity is off). The slow buffer
learns no gradient; `g` does, because `r_s` is non-zero during training once
`M_s` has been written (the legacy fault: [§6](#6-known-faults-to-avoid)).

**Persistent state.** `M_f`: reset to zero at the start of every sequence and
every prompt. `M_s`: persists across training steps and checkpoints. In eval and
generation neither `M_s` nor any other weight changes; `M_f` is rebuilt per prompt.

## 3. Invariants

All accepted 2026-12-09.

| ID | Invariant | Bound | Why |
|---|---|---|---|
| HM-I1 | Spectral norm of `M_f` and of `M_s` | ≤ 1 | holds by construction: unit `k̂`, `v̂` give outer products of norm 1, and each update is a convex mix of a matrix of norm ≤ 1 with one of norm ≤ 1. A violation means a bug, not a tuning problem |
| HM-I2 | `M_f`, `M_s` and their updates run in fp32 | always | small decays (`γ_s = 1e-3`) vanish in fp16 |
| HM-I3 | Frobenius norm of `M_f` at the end of a sequence, mean over a held-out batch | ≥ 1e-3 | below it the trace stores nothing: the v5 `hebbian_norm = 0.0` symptom |
| HM-I4 | Frobenius norm of `M_s` after 100 training steps | ≥ 1e-4 | the slow buffer is being written |
| HM-I5 | Effective rank (exp of the entropy of normalised singular values) of `M_s` after 500 steps of L5 | ≥ 4 | guards against the collapse to low rank that the legacy renormalisation risked |
| HM-I6 | Effective rank of `M_f` at the end of a held-out sequence | ≥ 8 | the trace holds several pairs, not one direction |
| HM-I7 | No weight, buffer or `M_s` changes in eval mode or during `generate` | exact | [README.md](README.md) §2 |
| HM-I8 | No row or matrix renormalisation of any memory | never | the v5.5 fault |

## 4. Liveness test

On CPU, at L6 size with the memory after block 1 of 2, trained on MQAR with the
memory on.

- **On/off**: run the trained model on held-out MQAR with the memory output zeroed.
  **Alive if** the mean per-token KL divergence between the two output
  distributions is ≥ **0.01 nats per token** (accepted 2026-12-09).
- **Slow path**: after 500 steps, zero `g · r_s` only. **Alive if** the KL is
  ≥ **1e-3 nats per token** (accepted 2026-12-09). A slow path below this is decoration.
- **Unit test (documents a limit, not a pass mark)**: on a toy set, write key A
  with value 1, then key A with value 2. With decay-only Hebbian writes the read
  returns a mix of 1 and 2, never 2 alone. A delta rule (error-corrected write)
  would overwrite; this contract does not claim that property. Replacing the
  write with a gated delta rule is P1
  ([ROADMAP.md](../ROADMAP.md) §6.1), accepted by decision 28 as a separate
  one-module run after P8 and P9.

**Accepted tightening (owner decisions 26 and 28, 2026-12-09).** Each check below is
recorded without a pass/fail mark in the first run that measures it and is
binding from the following pre-registration. Accepted thresholds above are
unchanged.
Evidence in
[literature.md](../literature.md) §16.1 shows two gaps: the on/off KL measures
dependence, not retrieval (a bias path through `W_o` passes it), and an 8-pair
MQAR task sits far inside the trace's capacity, so it cannot show where the memory
helps. Accepted additions
(P8, and the measured part of P10, in [ROADMAP.md](../ROADMAP.md) §6.1.1).
Order (decision 28): the P8 grid runs first; then the weak-read fix P9 and the
delta rule P1 run as separate one-module arms on that grid:

- **Swap control.** Give each sequence another sequence's `M_f`. Alive as a
  memory if the swap KL is ≥ 0.5 × the on/off KL: the reads depend on what this
  sequence wrote.
- **Rebinding control.** At test, derange the key-value bindings and score the
  original value. A real retriever scores ≤ chance + 0.05 on the original value.
- **Capacity and distance grid** for HM-P1: pairs in {4, 8, 16, 32, 64} × gap in
  {0, 64, 256}, a learning-rate sweep per arm, lock-in rate over 10 seeds.
- **Slow path against a parameter.** Report the slow-path KL beside the same KL
  for a trainable 64 × 64 matrix in place of `M_s`; a slow path that a fixed
  matrix matches is a parameter, not a memory.

## 5. Ablation task and pre-registered pass/fail

Compared with v6.0 without the memory, same size, data, steps and seed (rule 2).

| ID | Test | Pass if (accepted 2026-12-09) | Why |
|---|---|---|---|
| HM-P1 | MQAR at L6 size, 3 seeds each arm | mean held-out accuracy ≥ 5 points above the no-memory arm, and the 95% interval of the difference (t over seeds) excludes 0 | recall is the module's one claim; 5 points is a gain that matters, the interval rules out seed luck |
| HM-P2 | Round 1 language modelling at ablation size, 0.3B tokens | held-out bits per byte not worse than 1% of the no-memory arm | the memory must not cost language modelling for its recall gain |

Fail on HM-P1: the module is dropped from v6.x or replaced by a delta-rule write,
which then gets its own contract. Fail on HM-P2 alone: reported, and the owner
decides.

## 6. Known faults to avoid

Found on 2026-12-09 by reading the archived code in
[archive/legacy-2026/](../../archive/legacy-2026/README.md), not by running it
(label: verified (code)). `CGS.py` line numbers also apply to `CGS_100M.py`. Each
is a v6.0 fix with a check the CPU ladder ([EVAL.md](../EVAL.md) §2) must pass.

| Fault | Where | Check |
|---|---|---|
| Plain Hebbian update `xᵀ·out`, labelled "Delta rule" in a comment. A delta rule uses the error, `xᵀ(target − W·x)`. `SIDRA_V6_DESIGN.md` describes a delta rule; no archived code implements one | `sidra.py:400-403`, `CGS.py:411-417` | The update is the one written in this contract, and a unit test on a toy key-value set shows it can overwrite a stored value (the delta-rule property) if that is what the contract claims |
| `sidra.py` renormalises every row of the weights after every training forward pass (the v5.5 fault). The row norms are then fixed, so `hebb_norm` sits at √896 ≈ 29.93 after one step, and repeated normalise-after-add behaves like power iteration, likely pushing the matrix towards low rank (analysis, not run) | `sidra.py:404` | L5: no forced renormalisation; the effective rank of the memory stays above a bound set in §3 over 500 steps |
| The slow buffer starts at zero and is updated only in eval mode, so during training the slow signal is zero and the learned slow gate gets zero gradient. `CGS.py` also ignores `hebb_lr` and hard-codes 0.001 | `CGS.py:392-394`, `:423-434`; `sidra.py:392`, `:405-411` | L2: the slow gate gets a non-zero gradient in training; the slow buffer decays (the v6.0 fix) and changes during training |
| In v5, `ff_lr = 0.0`, so the Hebbian update did nothing; `hebbian_norm = 0.0` was most likely real (reported, `SIDRA_V6_DESIGN.md`; [lineage.md](../lineage.md) §3.2) | v5 training code, not in hand | L4: the memory norm moves during training and switching the module off changes outputs |
| The layer's output replaces the residual stream rather than adding to it | `sidra.py:413`, `CGS.py:434` | See [README.md](README.md) §2 |

## What this teaches

- **Fast weights.** A matrix built from outer products `k vᵀ` is a key-value store:
  multiplying by a query that matches `k` returns `v`. Writing token by token turns
  a layer into a memory that changes while the model reads.
- **Hebbian against delta.** A Hebbian write only adds; old values fade by decay
  and never get replaced. A delta rule first reads what is stored under the key
  and writes the difference, so it can overwrite. The unit test makes that limit
  visible instead of hiding it behind a comment.
- **Why bounds by construction.** Unit keys and values plus convex updates give a
  norm that cannot exceed 1. That replaces the legacy forced renormalisation,
  which fixed the norm and likely destroyed the rank.
