# Module contracts

Every CGS module gets a contract here **before** any of its code is written
([CGS_CONTEXT.md](../../CGS_CONTEXT.md) §6 and rule 1). A module whose contract
does not answer field 1 (purpose) and field 5 (ablation task and pass/fail rule)
is not in v6.0.

The contents are the owner's to decide. On 2026-12-09 the owner asked an agent
([code]smith) to draft all six so the work could move, and the same day accepted
every threshold and design choice as recommended (decision 23,
[ROADMAP.md](../ROADMAP.md) §11.4.1). Accepted thresholds are pre-registered:
none moves after a run that uses it (rule 4); a change needs a new owner decision
before the next run. Facts copied from CGS_CONTEXT.md or a run are labelled under
rule 5 (verified, reported, hypothesis).

## 1. Template

```md
# Contract: <module>

Status: TODO | drafted (date), awaiting owner | accepted (date) | changed (date, decision N, why)

## 1. Purpose
What the module is for, in one or two sentences, and what would be lost without it.

## 2. Interface
- Inputs (names, shapes, dtypes)
- Outputs (names, shapes, dtypes)
- Persistent state (what survives between steps, sequences or sessions; who updates it)

## 3. Invariants
- Norm bounds
- Reset rules (when state is cleared)
- What must never happen (for example: NaN, unbounded growth, a frozen parameter that should train)

## 4. Liveness test
How to show the module is alive: what changes when it is switched off, measured
how, and the threshold that counts as alive. Runs on CPU unless stated. The test
has an ID, `<MOD>-L`; invariants are `<MOD>-I<n>`, ablation marks `<MOD>-P<n>`
and design choices `<MOD>-D`.

**Accepted tightening (decision N).** Extra checks recorded without a pass/fail
mark in the first run that measures them, binding from the following
pre-registration (decision 26).

## 5. Ablation task and pre-registered pass/fail
- Task the module should help on
- Baseline it is compared with (v6.0 without it, same size, data, steps and seed)
- Metric and pass/fail rule, written before the run and never moved after it

## 6. Known faults to avoid
Faults found in earlier code for this module, each with the check v6.0 must pass.

## What this teaches
The ML-engineering idea behind the module, explained step by step (rule 10).
```

## 2. Faults in the legacy code

The archived model files in [archive/legacy-2026/](../../archive/legacy-2026/README.md)
(`sidra.py`, `CGS.py`, `CGS_100M.py`) were read on 2026-12-09, not run. Their
module faults are listed in each contract's §6, with a check that v6.0 must pass.
`CGS_100M.py` is a copy of `CGS.py` with a smaller config, so `CGS.py` line numbers
apply to both. Faults that belong to the model as a whole are here.

| Fault | Where | Check v6.0 must pass |
|---|---|---|
| `CGS.py` annotates with `SidraConfig` and `SidraModel`, which it never defines (it defines `CGSConfig` and `CGSModel`). On Python 3.12 and 3.13 the import fails with `NameError` at the first annotation; Python 3.14 evaluates annotations lazily (PEP 649) and imports it | `CGS.py:244` (also :316, :385, :449, :504, :544, :756, :802) | The module imports on every Python version the project supports; a CI step imports it |
| `generate` feeds only the newest token after the first step, and `forward` has no state cache: the scan state restarts at zero and attention sees one token. Each new token is predicted from the previous token alone | `sidra.py:805-817`, `CGS.py:840-852` | Generating token by token gives the same logits as one forward pass over the whole prefix (to fp32 tolerance) |
| Generation changes the model: the Hebbian slow buffer and the semantic-drift anchor update in eval mode | `sidra.py:405-411`, `:538-540` | Two identical `generate` calls give identical outputs, and the state dict is unchanged after generation unless an update is asked for |
| The Hebbian layer's output replaces the residual stream instead of adding to it, so the LM head reads the backbone only through an untrained matrix | `sidra.py:413`, `CGS.py:434` | Ladder L2: gradient reaches every backbone block; L4: switching Hebbian off leaves a working model, not a broken one |
| `self_updater` runs with gradients on (the comment says this keeps DDP safe), but its output reaches the self-vector only through `.detach()` and never reaches the loss, so it gets no gradient and DDP still reports an unused parameter; and `dist.broadcast` runs only on ranks whose local curiosity passes the threshold, which can hang DDP | `sidra.py:685-696`, `CGS.py:712-731` | Every parameter gets a gradient or is a buffer; collective calls run on every rank or none |
| `sidra.py` cannot train as written: `self.weights` is used in a matmul whose backward needs it, then changed in place, which fails at backward. `CGS.py` fixed it with `.clone()` | `sidra.py:397`, `:403-404` | Ladder L1: one forward and backward pass with every module on |
| The "anti-repetition" coherence loss pairs logits with targets at one fixed lag of 17, not a window, and counts pad tokens | `sidra.py:746-749` | See [coherence-loss.md](coherence-loss.md) §6 |
| `sem_drift` keeps its "initialised" flag as a plain attribute, not in the state dict, so it resets to 1.0 on every reload | `sidra.py:527`, `:538-540` | A saved and reloaded model logs the same drift values |

## 3. v6.0 contracts

| Module | File | Status |
|---|---|---|
| Mamba SSM backbone | [mamba-backbone.md](mamba-backbone.md) | Accepted 2026-12-09 |
| Hebbian memory | [hebbian-memory.md](hebbian-memory.md) | Accepted 2026-12-09 |
| Self-vector | [self-vector.md](self-vector.md) | Accepted 2026-12-09 |
| Curiosity | [curiosity.md](curiosity.md) | Accepted 2026-12-09 |
| Fitra | [fitra.md](fitra.md) | Accepted 2026-12-09 |
| Coherence loss | [coherence-loss.md](coherence-loss.md) | Accepted 2026-12-09 |

Every contract also ends with a "What this teaches" section (rule 10).

Since the second literature pass (2026-12-09, [literature.md](../literature.md)
§16), each contract's §4 also has an **"Accepted tightening"** block, accepted by
the owner on 2026-12-09 (decision 26): each check in it is recorded without a
pass/fail mark in the first run that measures it, then becomes binding in the
following pre-registration. The blocks add controls or change a test's protocol
and never move an accepted threshold. Model-wide rule, decision 25 (P7): a
bits-per-byte gain mark passes only if the gain is at least twice the
seed-to-seed standard deviation measured on 3 baseline seeds, and at least its
accepted mark ([ROADMAP.md](../ROADMAP.md) §11.4.2).

## 4. Model-level rule: a healthy v6.0

Accepted 2026-12-09 ([ROADMAP.md](../ROADMAP.md) §11.4.1, id V6-H). The v6.0 baseline ([ROADMAP.md](../ROADMAP.md) §5) counts as healthy, the
test of hypothesis H2 ([ARCHITECTURE.md](../ARCHITECTURE.md) §6), only if all
three hold:

1. held-out bits per byte ≤ 1.10 × the same-size plain transformer's, same data,
   tokens and seed;
2. after warmup, the training-loss EMA (decay 0.99) never rises more than 10%
   above its running minimum (no divergence or long plateau-and-climb);
3. every module's liveness test (§4 of each contract) passes on the trained
   checkpoint.

The 1.10 mark is looser than the backbone's own 1.05 (MB-P2) because the other
five modules add parameters and losses that are not expected to help language
modelling at this size (hypothesis).
