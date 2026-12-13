# CGS: modules, evidence and hypotheses

Status: plan, rewritten 2026-12-09 to follow [CGS_CONTEXT.md](../CGS_CONTEXT.md),
the owner's source of truth. v6.0 code now exists (`src/cgs_v6/`, built to the
accepted contracts) and has run the CPU ladder at tiny size; its results are in
[V6.md](V6.md) §3, not here. Labels follow CGS_CONTEXT.md
rule 5: **verified** (with source or run id), **reported** (in an owner document,
not checked), **hypothesis** (proposed, never run). The hypotheses below are
untested at the sizes they name.

## 1. Sources and precedence

1. The owner's decisions made in this project's sessions
   ([ROADMAP.md](ROADMAP.md) §11). They are newer than CGS_CONTEXT.md and win
   where it is older (compute, data, weights, evaluation).
2. `CGS_CONTEXT.md` (owner, 2026-12-09). Never edited by agents.
3. The published report,
   [Sidra CGS: Architecture Overview, 2026-05-01](https://saqrtech.sqr.workers.dev/en/research/sidra-cgs-report/),
   and the [Sidra product page](https://saqrtech.sqr.workers.dev/en/products/sidra/).
4. Earlier plans in this repository, including the version merged in PR #1.
5. The legacy files in [archive/legacy-2026/](../archive/legacy-2026/README.md),
   as history only.

Where they disagree, the higher one wins and the conflict is recorded in
[ROADMAP.md](ROADMAP.md) §11 or [lineage.md](lineage.md) §2; conflicts among the
lower sources need no owner answer. Every version label (v1 to v5.5, the v6
documents, the prototypes) names an internal experiment, failed or unfinished,
never a release. v6.0 and v6.x are planned internal experiments.

## 2. Modules

CGS_CONTEXT.md §3 lists what each module is meant to do. v6.0 keeps the v5 core
with the v5.5 bugs fixed (§4). Each module needs a contract in
[contracts/](contracts/README.md) before any code is written (CGS_CONTEXT.md
rule 1).

| Module | Meant to do (CGS_CONTEXT.md §3) | v5 form (reported) | Known evidence (§3 below) | v6.0 | Contract |
|---|---|---|---|---|---|
| Mamba SSM backbone | Linear-time sequence mixing; its selectivity (dt) acts as built-in surprise gating | Mamba blocks with the `mamba-ssm` CUDA kernels | Ran at about 4,658 tokens per second (note), loss near untrained; the archived fallback scan has faults (contract §6) | In | [mamba-backbone.md](contracts/mamba-backbone.md) |
| Hebbian memory | Outer-product associative memory with fast and slow traces, updated at inference | `M_fast ← (1−γf)·M_fast + γf·(K⊗V)`; `M_slow ← (1−γs)·M_slow + γs·(K⊗V)`; not differentiable | `hebbian_norm = 0.0` throughout v5, and `ff_lr = 0.0` in v5 (design doc), so it never updated; slow buffer accumulation in v5.5 | In, with the slow-buffer decay fixed | [hebbian-memory.md](contracts/hebbian-memory.md) |
| Self-vector (SV) | A persistent global identity vector injected on every forward pass | `v ← (1−η)·v + η·Δ`, with `η = η_base·(1 + min(max(S−1, 0), ζ_boost))` scaled by the curiosity score S | Norm 0.29996 to 0.30177 (note); the self-updater sat inside `if False` in v5 (design doc), so the change came from ordinary gradients; drift in v5.5 | In, without forced normalisation | [self-vector.md](contracts/self-vector.md) |
| Curiosity | A predictor Ψ of the next hidden state; SmoothL1 error against an EMA baseline gives relative surprise S, which gates SV and Hebbian update strength | As described | S mean 0.744 (note); its loss was commented out of the v5 total (design doc) | In | [curiosity.md](contracts/curiosity.md) |
| Fitra | A constitutional, ethical prior | A context-pooled latent (D_fitra 96) with a learnable anchor vector, gated, α 0.10, injected as a residual | v5.5: frozen buffer | In, trainable | [fitra.md](contracts/fitra.md) |
| Coherence loss | A repetition and coherence penalty | λ_coh 0.05 | About 2.5e-4; its handling was a v5.5 fault | In, restored | [coherence-loss.md](contracts/coherence-loss.md) |

Also in v5, not in v6.0: thinking passes (draft, reflect, refine). The v5
training stack (reported): PyTorch, `mamba-ssm` CUDA kernels, fp16 autocast,
bitsandbytes AdamW8bit, `PYTORCH_CUDA_ALLOC_CONF=expandable_segments:True`.

Two notes on the backbone, from prior work:

- `mamba-ssm` needs CUDA. CPU validation needs a pure-PyTorch reference scan, and
  fast kernels are checked against it (CGS_CONTEXT.md rules 9 and §7).
- v5's Hebbian memory is decay-only gated linear attention. Gated DeltaNet reports
  that gating and the delta rule are complementary: gating erases quickly, the
  delta rule makes targeted updates
  ([Yang et al. 2024](https://arxiv.org/abs/2412.06464)). That is the hypothesis
  behind ablation 2 in [ROADMAP.md](ROADMAP.md) §6.

## 3. Evidence and red flags

### 3.1 v5 telemetry (reported)

From the owner's v5 research note (archived in
[archive/legacy-2026/](../archive/legacy-2026/README.md)), run `0pqeyiqn`, about
0.32B parameters by count: 78 logged rows, steps 3420 to 4960; loss mean 7.691,
last 7.652; about 4,658 tokens per second; VRAM 5.23 GB; `hebbian_norm` 0.0; SV
norm 0.29996 to 0.30177; curiosity mean 0.744 (0.473 to 0.879); coherence about
2.6e-4. CGS_CONTEXT.md quotes the earlier range (steps 3420 to 4620). Full table
in [lineage.md](lineage.md) §3.1.

### 3.2 How to read it

- The v5 report called this "stable optimisation". With a 32k vocabulary, a
  uniform guess scores ln 32000 ≈ 10.4. A loss of about 7.7 is close to
  untrained. **Bounded is not learning.**
- An earlier best checkpoint around 6.87 is unverified.
- LM loss alone can hide dead modules. In a hybrid study cited in CGS_CONTEXT.md
  §7, loss stayed stable across layer ratios while recall varied. Every module
  needs liveness and task tests (rule 3).

### 3.3 Red flags never resolved

1. `hebbian_norm = 0.0` throughout v5. The report blamed fp16 L2 underflow (a
   "logging artifact"). The owner's own `SIDRA_V6_DESIGN.md` says otherwise:
   v5 ran with `ff_lr = 0.0` (no Hebbian update), the curiosity loss commented
   out of the total, and the SV updater inside `if False` (reported, quoted in
   [lineage.md](lineage.md) §3.2). The report's claims that these modules were
   active are contradicted by the owner's design notes. The modules are treated
   as dead in v5 until a run shows otherwise.
2. A slowly rising SV norm is not evidence that the SV is useful.
3. The v5.5 diagnosis (§4) found several faults at once, stacking confounds.
4. The Manus "validation" simulation (`sidra_simulation_results.png`) is a toy,
   and its "stable" case was tuned to look stable. **It is not evidence that any
   module works.**

## 4. v5.5 diagnosis and the v6.0 fixes

| v5.5 finding (reported) | v6.0 fix (CGS_CONTEXT.md §6) |
|---|---|
| Slow Hebbian buffer accumulates, giving a U-shaped loss | Decay on the slow buffer |
| SV drift; normalisation issues | No forced SV normalisation |
| Fitra is a frozen buffer | Trainable Fitra |
| Coherence-loss handling | Coherence loss restored |

v6.0 passes when the loss curve is healthy and every module passes its liveness
test. The thresholds for "healthy" and for each liveness test are written in the
contracts before the run.

## 5. The v6 proposal: hypotheses, not facts

From the June 2026 documents (CGS_CONTEXT.md §5). Proposing about ten changes at
once repeats the v5.5 confound, so each is placed in the staged plan or left out.

| Proposal | Where it goes |
|---|---|
| SV "Gated Friction" update, optional low-rank bottleneck, soft constraint, slower update, drift tracking | Ablation 1 |
| Gated Hebbian (learned injection gate), no immediate renormalisation, higher decay; or a delta-rule update | Ablation 2 |
| Curiosity-adaptive LM loss scaling and a Contextual Curiosity Filter (against the "noisy TV" problem) | Ablation 3 (the filter) |
| ASIDE: a zero-parameter orthogonal rotation of data-token embeddings to separate instructions from data ([Zverev et al. 2025](https://arxiv.org/abs/2503.10566)); needs instruction and data tags in the pipeline | Ablation 4 |
| Hybrid backbone: Mamba plus sliding-window attention every sixth layer, or a parallel hybrid block with a learned gate; or Gated DeltaNet | Ablation 5, run separately because it changes everything |
| Verification module, reflection loop | Deferred |
| Mixture of experts, multi-token prediction | Deferred (MoE work is in SaqrCorp/D-MoE-Research). A D-MoE model built on Sidra or CGS is always closed |
| Meta tokens, learnable hierarchical Fitra (immutable core plus adaptable part), tool-calling tokens | Out of scope for v6.0: CGS_CONTEXT.md §6 does not plan them |
| The August 2026 preplan (`SIDRA_CGS_V6_PREPLAN_FINAL.md`, marked "Locked"): Gated DeltaNet-2 in parallel with sliding-window attention, a Mamba-3 fallback, latent MoE, multi-token prediction, ASIDE, 8 meta tokens, verification, reflection, working-memory and conversation-awareness modules, two-tier Fitra, about 310M | Superseded by CGS_CONTEXT.md §6 (v6.0 is the v5 core with fixes). Its parts map to the rows above; WorkingMemory and ConversationAwareness are out of scope for v6.0; its public GGUF preview is overridden (weights are never open); its 10M experiments Exp 001 to 008 feed the ladder and ablations ([lineage.md](lineage.md) §4). Its GatedDeltaNet-2 and Mamba-3 are real papers, now cited in [literature.md](literature.md) §1; GatedDeltaNet-2's official code is non-commercial and an instability is reported, so ablation 5 uses Gated DeltaNet or Mamba-3 ([ROADMAP.md](ROADMAP.md) §6.1 P4) |
| The May 2026 design (`SIDRA_V6_DESIGN.md`): 28 Mamba plus 4 sliding-window attention, dim 1024, about 274M, delta-rule Hebbian | Its fixes map to the v6.0 fixes and ablations 2 and 5 ([lineage.md](lineage.md) §4) |
| Monitoring: `sv_norm`, `sv_drift`, `fitra_gate`, `fitra_drift`, `hebb_fast_norm`, `hebb_slow_norm`, `curiosity_score`, `verify_score`, `lm_scale` | Optional metric columns in [results/README.md](../results/README.md) |
| Ablation-first, module-specific datasets, human-curated data, the "Sidra Axiom" | Run rules in [ROADMAP.md](ROADMAP.md) §9 |

## 6. Hypotheses

| ID | Hypothesis | Tested by | Label |
|---|---|---|---|
| H1 | Each v6.0 module is alive: switching it off changes outputs and its own task score beyond seed noise. | Ladder rung L4 and the module's liveness test | hypothesis |
| H2 | v6.0 with the v5.5 fixes trains to a healthy loss curve where v5 did not. | v6.0 baseline run | hypothesis |
| H3 | Each ablation in §5 beats v6.0 on its pre-registered task at the same size, data, steps and seed. | Ablations 1 to 5 | hypothesis |
| H4 | The efficiency vision: CGS matches a tuned transformer's quality at a fraction of the resources, in the model, the training pipeline and the tokeniser. Compared at equal tokens, equal wall-clock and equal memory. | Baseline race, [ROADMAP.md](ROADMAP.md) §4 and §8 | hypothesis (CGS_CONTEXT.md §1 calls it "a hypothesis to measure, not a result") |
| H5 | The Hebbian memory lets the model use facts given at inference without forgetting earlier ones. | Knowledge-injection tests in [EVAL.md](EVAL.md) §4 | hypothesis |
| H6 | A normalised Arabic tokeniser, and later a byte-level dynamic chunker, lowers bits per byte at equal compute. | Tokeniser axis, [ROADMAP.md](ROADMAP.md) §7 | hypothesis |

## 7. The published claims and the modules

The public report and product page describe three directions. They map to the
modules as follows; public text keeps the report's wording and no version names.

| Published claim | Modules |
|---|---|
| "State-space models paired with a persistent memory layer that holds changing context outside the core weights" | Mamba backbone, Hebbian memory |
| "Test-time adaptation that records new facts without rewriting the model's general reasoning" | Hebbian updates at inference; SV updates |
| "Calibration measures that flag queries outside what the model has learned" | No planned module carries this; CGS_CONTEXT.md assigns none. [EVAL.md](EVAL.md) §5 measures calibration on any trained model, and the identity in CGS_CONTEXT.md §11 says the model "says 'I don't know'". |

## 8. Not CGS

Sidra and CGS are separate from QZaki (a Qwen2.5-1.5B QLoRA fine-tune with an
Observer model), Zaki Alpha (a from-scratch pretraining family), TWLM and TWLM
Playground, Wasl and Formatix (CGS_CONTEXT.md §1). Results, data and compute from
those projects are never reported as CGS results.
