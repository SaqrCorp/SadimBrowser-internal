# Contract: Mamba SSM backbone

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

Mix information along the sequence in linear time with a fixed-size state per
layer, so memory per generated token does not grow with context, unlike a
transformer's key-value cache. Its input-dependent step size Δ decides, per token
and channel, how much of the state to keep and how much of the token to write.
CGS_CONTEXT.md §3 reads Δ as built-in "surprise" gating; that reading is a
hypothesis, measured in §4 but not required.

Without it there is no model. So this contract does not ask whether to keep the
backbone; it asks whether this implementation is correct, alive and competitive
with a transformer of the same size. The v6.0 backbone is a plain Mamba-1 stack
with no attention layers: attention hybrids and other backbones are ablation 5,
run separately ([ROADMAP.md](../ROADMAP.md) §6).

## 2. Interface

**Size at ablation scale** (accepted 2026-12-09): `d_model` 512,
8 blocks, `d_state` 16, expand 2 (`d_inner` 1024), causal convolution width 4, Δ
rank `ceil(d_model / 16)` = 32, Δ initialised log-uniform in [1e-3, 1e-1], A
initialised S4D-real (`A[n] = -(n + 1)`), RMSNorm before each block, tied input
and output embeddings, GPT-2 tokeniser (vocabulary 50,257) for round 1. By count
(not run): about 1.69M parameters per block, 13.5M in the blocks, 25.7M in the
embedding, about 39M in total, inside the settled 10M to 50M range.

**Model.**

| Name | Shape | Dtype |
|---|---|---|
| `tokens` (in) | (B, L) | int64 |
| `logits` (out) | (B, L, V) | fp32 for the loss; activations may run under fp16 or bf16 autocast on GPU |

**One block**, called as `x = x + block(norm(x))`:

| Step | Shape | Notes |
|---|---|---|
| input `x` | (B, L, d_model) | residual stream |
| `in_proj` gives `u`, `z` | (B, L, d_inner) each | |
| causal depthwise conv, SiLU on `u` | (B, d_inner, L) | width 4; never reads a later position |
| `x_proj` gives `Δ_raw`, `B`, `C` | (B, L, 32), (B, d_state, L), (B, d_state, L) | input-dependent: the "selective" part |
| `Δ = softplus(dt_proj(Δ_raw) + dt_bias)` | (B, d_inner, L) | always > 0 |
| `A = -exp(A_log)` | (d_inner, d_state) | fp32 parameter, always < 0 |
| scan, as in the L0 reference | (B, d_inner, L) | `src/cgs_l0_reference/selective_scan.py`; includes `D · u` and the `SiLU(z)` gate |
| `out_proj` | (B, L, d_model) | added to the residual by the caller |

**Persistent state.** In training: none; every sequence starts from a zero state.
In generation: per block, `conv_state` (B, d_inner, 3) and `ssm_state`
(B, d_inner, d_state), both fp32, carried from token to token and reset at the
start of each prompt. Nothing persists between prompts.

## 3. Invariants

All accepted 2026-12-09.

| ID | Invariant | Bound | Why |
|---|---|---|---|
| MB-I1 | Δ > 0 and A < 0, so every decay factor `exp(Δ·A)` is in (0, 1) | strict | the state shrinks without input; this is what makes the scan stable |
| MB-I2 | The scan state and the cumulative log-decay are fp32, whatever the autocast dtype | always | fast kernels keep them in fp32; the L0 runs measured the low-precision cost (§6) |
| MB-I3 | Any fast kernel (`mamba-ssm` on GPU) matches the L0 reference | ≤ 1e-5 relative in fp32; ≤ 1e-2 against fp32 under fp16 autocast | the L0 thresholds, already pre-registered |
| MB-I4 | Generating token by token with cached state gives the same logits as one forward pass over the prefix | max abs difference ≤ 1e-4 in fp32 | the legacy `generate` restarted the state every token ([README.md](README.md) §2) |
| MB-I5 | Every parameter, `D`, the convolution weights and bias, `dt_proj` and `A_log` included, gets a non-zero, finite gradient at L2 | all | the legacy fallback never read `D` (§6) |
| MB-I6 | Over the 500 steps of L5, the RMS of the final residual stream stays within [0.1, 100] times its step-0 value | factor 100 either way | a hundredfold change in 500 steps is the explosion or collapse that a healthy run does not show |
| MB-I7 | No NaN or Inf in any activation, gradient or state | never | |

Reset rule: the state is zero at the start of every training sequence and every
prompt. Documents packed into one training sequence are separated by an
end-of-text token and the state is not reset inside the sequence (the usual
practice; it lets the model learn to reset itself at the separator).

## 4. Liveness test

On CPU, at L6 size (2 blocks, `d_model` 64, `d_state` 8), two models trained on
selective copy (8 marked tokens in 64 positions, `src/cgs_harness/synthetic.py`)
with the same seed, data and steps:

- **selective**: Δ, B and C computed from the input, as specified;
- **frozen selectivity**: Δ, B and C replaced by learned constants per channel, so
  the layer is time-invariant (a linear convolution).

**Alive if** the selective model's held-out token accuracy is at least **0.30**
higher than the frozen one's (accepted 2026-12-09). Why: a
time-invariant layer applies the same filter wherever the marked tokens fall, so
it cannot pick them out by content; the Mamba paper motivates selectivity with
exactly this task ([Gu and Dao 2023](https://arxiv.org/abs/2312.00752), reported).
A gap under 0.30 means the selection path is not doing its job.

Measured, not judged: the Spearman correlation between each token's mean Δ in the
last block and that token's LM loss on held-out text. A positive value would
support the "surprise gating" reading; no threshold, because CGS_CONTEXT.md states
the reading as a description, not a requirement.

**Accepted tightening (owner decisions 26 and 27, 2026-12-09).** This one is a
change of protocol for an accepted threshold, not a new check, so it is judged in
the first CPU rerun (decision 27). The
original test was judged after a fixed 3,000 steps at one learning rate. MB-L
failed there with a gap of 0.165 (`v6-l4-mb-selective-20261209T180705Z`), while
the selective arm reached 0.993 on the same task after 10,000 steps in MB-P1
(`v6-l6-mb-p1-selective_copy-20261209T182154Z`). Recurrent models are reported to
learn copying and recall slowly and only in a narrow learning-rate window, and
MAD trains selective copy for about 20,000 steps
([literature.md](../literature.md) §16.5). Accepted change of protocol, threshold
unchanged (P16 in [ROADMAP.md](../ROADMAP.md) §6.1.1): sweep learning
rates {3e-4, 1e-3, 3e-3} for both arms and measure the gap at the step where the
selective arm first reaches 0.95 held-out accuracy, capped at 20,000 steps. If it
never reaches 0.95, the run is inconclusive, not a pass or a fail. The 3,000-step
result above stays logged as it ran. Code: `cgs_v6.ladder p16-lr…` and
`p16-judge`, settings in `results/prereg/v6.0-cpu-rerun-p12-p16.md`.

## 5. Ablation task and pre-registered pass/fail

The backbone has no "v6.0 without it". Its comparison is with the plain
transformer baseline (`src/cgs_harness/gpt.py`), same data, tokens, steps and seed
(rule 2), at a matched parameter count.

| ID | Test | Pass if (accepted 2026-12-09) | Why |
|---|---|---|---|
| MB-P1 | L6 synthetic tasks, backbone only (preplan Exp 001), same budget as the transformer's passing run | selective copy and induction held-out token accuracy each ≥ the transformer's minus 0.05 | marks relative to the transformer, because the harness runs showed the absolute budget a task needs is not known in advance (`results/harness.csv`) |
| MB-P2 | Round 1 language modelling: FineWeb, GPT-2 tokeniser, 0.3B tokens, ablation size, 1 seed | held-out bits per byte ≤ 1.05 × the transformer's | Mamba reports parity with transformers from 125M up (reported). A gap above 5% at equal tokens points to an implementation or recipe fault before it says anything about the architecture |

MQAR is measured for the backbone and not judged: recurrent models are reported
to trail attention on associative recall at small state sizes
([Arora et al. 2023, Zoology](https://arxiv.org/abs/2312.04927), reported), and
recall is the Hebbian memory's claim ([hebbian-memory.md](hebbian-memory.md) §5).

One seed for MB-P2: at 0.3B tokens a held-out set of a few million bytes gives a
bits-per-byte figure whose seed-to-seed spread is expected to be well under 5%
(hypothesis); if the first run lands within 1% of the 1.05 mark, two more seeds
are run before calling it, and that rule is part of this pre-registration.

## 6. Known faults to avoid

Found on 2026-12-09 by reading the archived code in
[archive/legacy-2026/](../../archive/legacy-2026/README.md), not by running it
(label: verified (code)). `CGS.py` line numbers also apply to `CGS_100M.py`. Each
is a v6.0 fix with a check the CPU ladder ([EVAL.md](../EVAL.md) §2) must pass.

| Fault | Where | Check |
|---|---|---|
| The pure-Python fallback scan never reads `self.D` (the skip term) and has no causal conv. `D` gets no gradient, which raises the DDP unused-parameter error when `mamba-ssm` is missing. Its dt has rank 1 (`dt_proj = nn.Linear(1, inner)`), unlike Mamba's | `sidra.py:261-295`, `CGS.py:261-295` | L0: the reference scan matches a naive per-step loop that includes D and the conv; L2: `D` and the conv weights get non-zero gradients |
| The attention "gated heads" are one learned constant per head (`sigmoid(head_gate)`, starting at 0.5) multiplied into the softmax weights. That only rescales each head and cannot remove attention sinks. The comment cites a "NeurIPS 2025 best paper": that is [Qiu et al., Gated Attention for Large Language Models](https://arxiv.org/abs/2505.06708) (confirmed, [literature.md](../literature.md) §1), whose gate is a sigmoid of the current hidden state applied to each head's attention output, with separate parameters per head. The legacy code implements a different mechanism | `sidra.py:326-328`, `:362-364` (same in `CGS.py`) | If attention is used (ablation 5), the gate is a function of the input, and L4 shows outputs change when it is forced open |
| The sliding-window mask is built with a Python loop over positions on every call | `sidra.py:349-354` | Not a correctness fault; the throughput benchmark ([ROADMAP.md](../ROADMAP.md) §3) measures it |

**L0 status (verified, CPU, torch 2.15.0+cpu).** The reference scan with `D` and
the causal convolution passed every pre-registered L0 check on 2026-12-09
(`results/ladder.csv`, runs `l0-scan-*-20261209T*`): chunked against sequential
4.4e-7 in fp32 (mark 1e-5), gradients 1.2e-6 (mark 1e-4), convolution 1.0e-7
(mark 1e-6); fp16 and bf16 passed in both mixed and native modes. The native
low-precision failure the pre-registration allowed for did not appear on CPU at
length 256; the Colab notebook reruns L0 on a GPU, where fp16 is the hardware's
own arithmetic. MB-I2 keeps the state in fp32 regardless: one CPU result at one
length is not enough to drop the rule fast kernels follow.

## What this teaches

- **Selectivity is the whole point of Mamba.** A time-invariant state-space layer
  is a long convolution: the same filter everywhere. Making Δ, B and C depend on
  the token lets the layer decide what to remember. The liveness test freezes
  exactly that and checks the model gets worse on a task that needs it.
- **Why a slow reference first.** A per-step loop is too slow to train with, but
  anyone can check it against the equations by eye. Every faster version (chunked,
  CUDA, TPU) is then tested against it, so a speed-up can never silently change
  the maths.
- **Why the generation-parity check.** Training sees whole sequences; generation
  feeds one token at a time with a cached state. If the two disagree, every
  training metric looks fine while the model generates from the wrong state, which
  is what the legacy `generate` did.
