# CGS: roadmap

Status: plan, rewritten 2026-12-09 to follow [CGS_CONTEXT.md](../CGS_CONTEXT.md)
§6 to §10, the owner's agreed staged plan, and the owner's later decisions in
§11, which win where CGS_CONTEXT.md is older (compute, data, weights,
evaluation). Legacy files are history only ([lineage.md](lineage.md)). The CPU
ladder has run on the transformer baseline and on v6.0 at tiny size (§2,
[V6.md](V6.md)); no GPU run has happened. Every time and throughput figure below
is an estimate; the first GPU task (§3) measures them.

The v6.0 baseline and v6.x ablations are planned internal experiments, named
like the earlier internal experiments (all failed or unfinished). None of them is
a release.

The order is fixed:

1. Module contracts ([contracts/](contracts/README.md)). No model code before
   them (rule 1).
2. CPU validation ladder (§2). No GPU needed.
3. Throughput benchmark, 10 minutes per model (§3). The first GPU task.
4. Transformer baseline race (§4), and in parallel the v6.0 baseline (§5).
5. v6.x ablations, one module per run (§6).
6. The final CGS candidate against the tuned transformer at full size (§8).

The experiments E0 to E11 of the plan merged in PR #1 are replaced by this
order. What was kept from them is listed in §7.3.

## 1. Compute and budget

### 1.1 Platforms

The budget is $0. Company training runs on **Google Colab** (owner, decision 4).
CGS research may also run on **Kaggle**, research only (owner, decision 30,
2026-12-15, which supersedes decision 4 for CGS research): every Kaggle
notebook, dataset and output stays private, and no weights or checkpoints are
published. TWLM and Zaki train on Colab, one account only.
TPU Research Cloud (TRC) is in the owner's decisions too, but it is not
available: the application was sent on 2026-05-24 and has had no reply (row
below). Plans that would use TRC are blocked until a grant arrives and stay
planned on Colab; free Colab is the only training compute. CGS_CONTEXT.md §10's hardware line (Kaggle 2×T4
primary, Lightning AI secondary) is superseded: Lightning AI is dropped, and
Kaggle is back only for CGS research under decision 30 (row below), not as the
primary platform and not for any product model. Nothing is
trained or stored on the owner's computer (decision 24): CPU checks run in CI on
Blacksmith runners or on a Colab CPU runtime, and every artifact is kept in
private Hugging Face repositories (§1.6).

**Closed work on Colab and TRC (decision 12, answered 2026-12-09).** Closed Sidra
and CGS work may run on private Colab, and on TRC, if a grant arrives, with a
public write-up and no weights released. TRC use still waits for step S0 (§1.5)
with the $1 cap (decision 15).

| Platform | Role | What it offers | Limits that matter |
|---|---|---|---|
| CI on Blacksmith runners (CPU) | CPU validation ladder (§2), started by hand with the `CPU runs` workflow (`.github/workflows/cpu-runs.yml`, decision 24) | 4 vCPU Linux runner (`blacksmith-4vcpu-ubuntu-2604`); the workflow commits the new CSV rows back to the branch | No GPU, so it cannot test throughput, VRAM or fp16 behaviour (CGS_CONTEXT.md §7). 180-minute job limit set in the workflow. Writes no checkpoint. |
| Google Colab CPU runtime | CPU runs too long for CI, or when CI is busy (decision 24) | Same notebook flow as the GPU runtime, CPU only | Same session limits as the GPU runtime; rows and artifacts leave the runtime at the end of every session (§1.6) |
| Google Colab, free tier | GPU runs, closed work included (decision 12) | One GPU runtime per session when available. [Colab FAQ](https://research.google.com/colaboratory/faq.html): resources not guaranteed; usage limits, idle timeouts, VM lifetime and GPU types vary and are not published; free notebooks run for at most 12 hours. [Colab Additional Terms](https://research.google.com/colaboratory/tos_v6.html) (2026-08-13) have no non-commercial clause; they forbid sharing accounts and reselling access. | GPU type assumed T4, recorded by §3. Weekly hours unpublished; logged from §3. VMs can vanish: every run checkpoints to a private Hugging Face repository and resumes (§1.6). Each researcher uses their own account. |
| TPU Research Cloud (TRC) | Blocked until a grant arrives. Planned: larger runs, once code runs on TPU and S0 is done; closed work with a public write-up and no weights (decision 12) | Free Cloud TPU quota ([about](https://sites.research.google/trc/about/), [FAQ](https://sites.research.google/trc/faq/)). **Not available.** The owner sent TRC's interest form on 2026-05-24 from his personal email and has had no reply. The form says TRC is oversubscribed, takes one submission per person, gives no status updates, and writes only if placement becomes possible. No grant has arrived, so anything planned for TRC is blocked until one does. Decision 4 (2026-12-09) kept TRC as an option; that was not a grant. | VMs and storage are billed: step S0, the billing guard (§1.5), first. `mamba-ssm` and `llm.c` are CUDA-only, so TPU runs need the pure-PyTorch reference (through PyTorch/XLA) or a port, checked before the first TPU run. Publications carry: "Research supported with Cloud TPUs from Google's TPU Research Cloud (TRC)". |
| Kaggle, GPU T4 x2 | CGS research only (decision 30, 2026-12-15): the first GPU session, the resume check and later research stages; output is papers and reports. Notebooks `notebooks/kaggle_*.ipynb` | Weekly GPU quota "30 hours or sometimes higher depending on demand and resources" ([efficient GPU usage](https://www.kaggle.com/docs/efficient-gpu-usage)); a session runs at most 12 hours on CPU or GPU and 9 on TPU, and up to 20 GB in `/kaggle/working` is saved with a version ([notebooks](https://www.kaggle.com/docs/notebooks)); T4 x2 counts toward the quota like one GPU ([product feedback 361104](https://www.kaggle.com/discussions/product-feedback/361104)); a saved version ("Save & Run All") runs in the background with no idle timeout ([product feedback 179158](https://www.kaggle.com/discussions/product-feedback/179158)); private datasets up to 200 GB ([datasets](https://www.kaggle.com/docs/datasets)); secrets through `kaggle_secrets.UserSecretsClient`. The kaggle.com pages are rendered by JavaScript, so their text was read through search-result excerpts on 2026-12-15 (reported) | [Terms](https://www.kaggle.com/terms): "your own internal, personal, non-commercial use", so runs stay research and everything on Kaggle stays private; no weights or checkpoints are published or written to `/kaggle/working` (checkpoints go to private Hugging Face repositories, §1.6). The P100 was retired on 2026-09-15 ([announcement](https://www.kaggle.com/discussions/product-announcements/735239)) and recent PyTorch wheels have no sm_60 kernels ([Kaggle/docker-python#1546](https://github.com/Kaggle/docker-python/issues/1546)), so T4 x2 is the GPU. GPU and Internet need a phone-verified account, and the weekly reset is reported as Saturday 00:00 UTC (both secondary sources, unverified) |

The [NVIDIA T4](https://www.nvidia.com/en-us/data-center/tesla-t4/) peaks at 65
TFLOPS in mixed FP16/FP32 and 8.1 TFLOPS in FP32, with 16 GB of memory. It has
no native bf16 and no fp8. Published numbers from H100s in bf16 are sanity checks
only (CGS_CONTEXT.md §9).

### 1.2 Estimates from CGS_CONTEXT.md §10 (reported, 2×T4; that hardware is superseded)

| Item | Reported estimate |
|---|---|
| v5, about 300M | About 4,669 tokens per second (measured in the v5 run, not re-checked; CGS_CONTEXT.md's window. The mean over steps 3420 to 4960 is 4,658, [lineage.md](lineage.md) §3.1) |
| 100M transformer on 2×T4 | About 15k to 30k tokens per second; 0.5B tokens about 5 to 9 h; 1B about 10 to 18 h; 2B about 20 to 37 h |
| CGS at 100M | 1.5 to 3 times slower than the transformer |
| Baseline calendar | About 3 to 4 weeks |
| Full race | About 2.5 to 3 months, bound by Kaggle quota (no longer applies) |

### 1.3 The same estimates on one Colab GPU

Assumption: one Colab T4 gives half the 2×T4 throughput, 7.5k to 15k tokens per
second for a 100M transformer, to be measured in §3.

| Tokens | 100M transformer, one T4 | CGS at 1.5 to 3 times slower |
|---|---|---|
| 0.3B | About 6 to 11 h | About 8 to 33 h |
| 0.5B | About 9 to 19 h | About 14 to 56 h |
| 1B | About 19 to 37 h | About 28 to 111 h |
| 2B | About 37 to 74 h | About 56 to 222 h |

Anything above 12 hours spans several Colab sessions and depends on checkpoint
and resume. Colab publishes no weekly limit, so the calendar cannot be set in
advance: §3 starts a usage log (GPU type, hours granted, sessions cut short), and
the calendar for §4 to §6 is set from its first week. The
reported 3 to 4 week and 2.5 to 3 month figures assumed Kaggle's quota and no
longer apply. The 2B runs (§8) would be the first candidates for TRC if a placement
ever comes; until then they are planned on Colab. The table has no row for the
39M ablation size (§11.4.1, SIZE), which is most of the GPU work (P7, P11,
SV-P1, CU-P1); its estimate comes from the §3 benchmark, not from this table.

### 1.4 Cross-check from first principles

Kept from the earlier plan as a check on the reported figures. Training compute
follows [Kaplan et al. 2020](https://arxiv.org/abs/2001.08361), `C ≈ 6 · N · D`,
times 1.3 for evaluation, restarts and data loading. Effective T4 throughput is
assumed at 20% of the 65 TFLOPS peak, 13 TFLOPS, to be measured in §3.

GPT-2 124M on 0.5B tokens: 6 × 124M × 0.5B × 1.3 ≈ 4.8×10^17 FLOPs, about
10 GPU-hours on one T4. That sits inside the 9 to 19 hour range in §1.3, so the
two estimates agree. Both are replaced by the measured throughput.

### 1.5 S0: billing guard before using TRC (only if a placement comes)

Done once, before any VM, TPU or storage bucket is created in the Google Cloud
project that receives the TRC quota (owner decisions 5 and 15, 2026-12-09). The
cap is $1:

1. A billing budget of $1 with alerts at 50%, 90% and 100%, sent to the founder. Alerts-only budgets "don't automatically prevent
   the use or billing of your services"
   ([Cloud Billing budgets](https://cloud.google.com/billing/docs/how-to/budgets)).
2. A hard cap at $1: a spend cap budget if Google supports one for the services
   used (TPU VMs and Cloud Storage; checked in the console when S0 is done),
   otherwise automatic billing disablement
   ([Disable billing usage with notifications](https://cloud.google.com/billing/docs/how-to/disable-billing-with-notifications)).
   Disabling billing shuts the project down and "Resources might be irretrievably
   deleted", so checkpoints go to private Hugging Face repositories during every
   run (§1.6), never to the project's own storage alone.
3. The cap amount, alert recipients and date are recorded. No TRC run starts
   without that record.

### 1.6 Storage: private Hugging Face repositories (decision 24)

Owner decision 24, 2026-12-09: training runs only on Colab (and TRC after S0).
Decision 30 (2026-12-15) adds Kaggle for CGS research under the same storage
rule: checkpoints go to private Hugging Face repositories, staged in a temporary
folder, never to `/kaggle/working`, which becomes the notebook's output.
Nothing is trained or kept on the owner's computer. Checkpoints, token files,
datasets and result artifacts are stored **only** in private Hugging Face
repositories under the owner's account or the Saqr organisation. Google Drive is
not a store. CSV result rows are still committed to git (rule 8).

| What | Where | Repository type |
|---|---|---|
| Checkpoints | `{HF_NAMESPACE}/cgs-ckpt-<run>`, one repository per run | Private model repository |
| Run artifacts (logs, plots, result zips) | `{HF_NAMESPACE}/cgs-results` | Private dataset repository |
| Token files and prepared datasets | `{HF_NAMESPACE}/cgs-data-<name>` | Private dataset repository |
| CSV rows and run configs | `results/` in this repository | git |

`HF_NAMESPACE` defaults to `SaqrCorp`, the company's Hugging Face organisation (https://huggingface.co/SaqrCorp, confirmed by the owner 2026-12-09); set the Colab secret only to use another owner.

**Hugging Face limits** (verified from the Hub documentation, read 2026-12-09):

- [Storage limits](https://huggingface.co/docs/hub/storage-limits): a free user
  or organisation gets 100 GB of private storage. Usage counts large files,
  including earlier versions still referenced by the history, and git. Deleting a
  file does not free its space while history holds it; `super_squash_history`
  frees it within about 36 hours and is irreversible. Recommended: fewer than 100
  files per commit and 100k files per repository; files under 200 GB (500 GB hard
  limit). A few thousand commits slow a repository down.
- [Rate limits](https://huggingface.co/docs/hub/rate-limits): a free user gets
  1,000 API calls, 5,000 resolver calls and 200 page loads per 5 minutes ("subject
  to change"). Limits on commits and repository creation are not published
  (unverified). `huggingface_hub` 1.2.0 and later retries 429 responses on its
  own, so notebooks install `huggingface_hub>=1.2`.

**Sizing and retention** (hypothesis; replaced by measured sizes after the first
saved run). A full training checkpoint holds fp32 weights and both AdamW moments,
about 12 bytes per parameter: about 0.47 GB at 39M, 1.2 GB at 100M, 1.5 GB at
124M. Rules:

1. Save every 60 minutes of training and at the end of every Colab session. One
   commit per save (the new file, the index and the deletions together).
2. Keep the last 2 checkpoints plus the best one (lowest held-out metric); older
   ones are deleted in the same commit.
3. Resume from the newest checkpoint when a session is cut short.
4. Deleted checkpoints still count until the history is squashed. About 10 saves
   of a 39M run is about 4.7 GB counted, so about 20 such runs fit in 100 GB.
   Squashing is the owner's call; notebooks keep `SQUASH_HISTORY = False`.
5. Record each repository's size in the Colab usage log (§1.3) after a run.

## 2. CPU validation ladder

From CGS_CONTEXT.md §7. Runs on CPU, before any GPU time: in CI on a Blacksmith
runner (the `CPU runs` workflow) or on a Colab CPU runtime, never on the owner's
computer (decision 24; CGS_CONTEXT.md §7 says the owner's CPU, which this
supersedes). Each rung
must pass before the next. Details and thresholds are in [EVAL.md](EVAL.md) §2.

| Rung | What it checks |
|---|---|
| L0 | A pure-PyTorch reference selective scan exists and matches its specification on small inputs. `mamba-ssm` needs CUDA; fast kernels are later checked against this reference (rule 9). |
| L1 | Shapes and a smoke run: one forward and backward pass per module and for the full model. |
| L2 | Gradient flow: every parameter that should train gets a non-zero, finite gradient. A frozen Fitra (the v5.5 fault) fails here. |
| L3 | Overfit one batch: the full model drives loss on a single batch close to zero. |
| L4 | On/off liveness: each module's liveness test from its contract. |
| L5 | 500-step stability: losses and module norms (SV, Hebbian fast and slow, curiosity score) stay inside the bounds in each contract. |
| L6 | Synthetic tasks: copy, selective copy, associative recall (MQAR) and induction heads, plus the MAD suite ([Poli et al. 2024](https://arxiv.org/abs/2403.17844)). |

CPU cannot test throughput, VRAM or fp16. The `hebbian_norm = 0` fp16 underflow
hypothesis is tested on a T4 in §3, or earlier by simulating fp16 and bf16 on CPU.

**Status, 2026-12-09.** L0 passed on CPU (verified, `results/ladder.csv`): the
pure-PyTorch reference scan in `src/cgs_l0_reference/` matched its sequential
form in fp32, fp16 and bf16, mixed and native. The ladder harness
(`src/cgs_harness/`, [HARNESS.md](HARNESS.md)) runs L1 to L3 and L6 on the plain
transformer baseline, so each rung's check exists before v6.0 code: L1 to L3
passed, and the L6 synthetic tasks are logged in `results/harness.csv`.

**v6.0 ladder, 2026-12-09.** The v6.0 model is built (`src/cgs_v6/`,
[V6.md](V6.md)) and ran L1 to L5, the L4 liveness tests and part of L6 at tiny
size under `results/prereg/v6.0-cpu-ladder.md`; rows in `results/v6-ladder.csv`
and `results/v6-synthetic.csv`, results in [V6.md](V6.md) §3. Failed checks stay
failed; a design change needs an owner decision and a new pre-registration.

## 3. First GPU task: 10-minute throughput benchmark

CGS_CONTEXT.md §10: "First task: 10-minute throughput benchmark of both models."

On one Colab GPU session, for about 10 minutes each:

- the GPT-2 124M transformer (llm.c and modded-nanogpt, §4);
- CGS v6.0 at the size chosen for ablations.

Record per model: GPU type, tokens per second, peak VRAM, whether fp16 works, and
whether the code runs at all on the assigned GPU. llm.c and modded-nanogpt target
bf16 on recent GPUs; whether each runs on a T4 is answered here. Also record `hebbian_norm` in fp16 and fp32 to test red flag 1
([ARCHITECTURE.md](ARCHITECTURE.md) §3.3).

The measured throughput replaces every estimate in §1.2 and §1.3.

**Status, 2026-12-09.** The benchmark is ready to run:
`notebooks/throughput_benchmark_colab.ipynb` reruns L0 on the GPU, then measures
the GPT-2 124M baseline from `src/cgs_harness/` for 10 minutes and writes
`results/throughput.csv`; pre-registration in
`results/prereg/s3-throughput-gpt2-124m.md`. The owner runs it on Colab. llm.c
and modded-nanogpt are not in the notebook yet, and neither is CGS v6.0
(`src/cgs_v6/`, built and run on CPU only). The pre-registration's file name
uses `s3` for this section, §3; there is no S1 or S2.

**Status, 2026-12-15.** Both arms of this section are ready on Kaggle (decision
30): `notebooks/kaggle_first_session.ipynb` reruns L0 on the GPU, then runs four
10-minute arms one after another on one T4: GPT-2 124M, and CGS v6.0 at the
ablation size (40,016,450 parameters) with the sequential scan in fp16, the
chunked scan in fp16 and the sequential scan in fp32. The fp16 and fp32 pair
records `hebb_fast_norm` and `hebb_slow_norm` for red flag 1, without a mark.
Pre-registration `results/prereg/kaggle-throughput.md`. A resume check
(`results/prereg/kaggle-stage-resume.md`) trains one small v6.0 run unbroken on
one T4 and in three resumed pieces from private checkpoints on the other.
Neither has run. The same code found that `torch.cuda.is_bf16_supported()` says
True on a T4 since PyTorch 2.4 (emulated bf16), so the benchmark's "auto"
precision now asks for native bf16 only, as the S3 pre-registration intends.

## 4. Transformer baseline race

From CGS_CONTEXT.md §9. CGS is compared with a transformer trained by us on the
same hardware, data and tokens. SmolLM-class budgets are out of reach (SmolLM2
trained on about 11T tokens, [Ben Allal et al. 2025](https://arxiv.org/abs/2502.02737)).

- **Recipe.** GPT-2 124M on FineWeb. The plain baseline follows Karpathy's llm.c
  ([discussion #481](https://github.com/karpathy/llm.c/discussions/481): 10B tokens,
  about 3.28 FineWeb validation loss). The tuned baseline follows
  [modded-nanogpt](https://github.com/KellerJordan/modded-nanogpt), which reaches
  the same 3.28 FineWeb validation loss in under 330M tokens (rotary embeddings,
  QK-norm, ReLU², Muon). A reported plain-AdamW validation loss of about 3.6143
  at about 1.3B tokens is a sanity reference only, not a pass mark; pass marks
  come from our own baselines.
- **Two baselines, plain and tuned.** The claim of record is beating the tuned one.
  Under-tuned AdamW baselines inflate speedups
  ([Wen et al. 2025](https://arxiv.org/abs/2509.02046)).
- **Round 1:** English FineWeb with the GPT-2 tokeniser for both models, removing
  the tokeniser confound (CGS_CONTEXT.md §8, §9 and §13: English first, for
  architecture signal).
- **Round 2:** an Arabic dataset, our own Arabic transformer baseline, and a
  normalised Arabic SentencePiece tokeniser. An English result says nothing about
  Arabic ability. Sidra stays Arabic-primary (Egyptian dialect and MSA) with
  English secondary (CGS_CONTEXT.md §1); English goes first only because it gives
  the cleaner architecture signal.
- **Comparison.** Equal tokens, equal wall-clock and equal memory. Report
  validation loss (bits per byte across tokenisers, rule 7), ARC, tokens per
  second and VRAM. Pass marks fixed before training. HellaSwag is not used
  (decision 22).
- **Pinning the tuned baseline (accepted, §11.4.1).** The current modded-nanogpt
  record adds a hashed n-gram table of about 65B parameters, sampled softmax and
  fp8, so it is no longer a 124M model ([literature.md](literature.md) §9). Pin
  one record commit whose model is close to 124M parameters and which a Colab
  session shows runs on the assigned GPU, and record its hash.

## 5. v6.0 baseline

A planned internal experiment, not a release. v5 core (Mamba, Hebbian,
self-vector, Fitra, curiosity) with the v5.5 bugs fixed: slow-buffer decay, no
forced SV normalisation, trainable Fitra, restored coherence loss
([ARCHITECTURE.md](ARCHITECTURE.md) §4).

- **Requires:** all six contracts agreed (done, decision 23); ladder L0 to L6
  passed; the 3 baseline seeds of the P7 noise gate (decision 25: no gain mark is
  judged before they exist), which need a data pipeline that does not exist yet.
- **Passes when:** the loss curve is healthy and every module passes liveness, by
  the rules written in the contracts before the run.
- **Status, 2026-12-10.** Not met. At tiny size L5 failed on CU-I2 and SV-L,
  FI-L, MB-L and HM-P1 failed ([V6.md](V6.md) §3). P12 stage 1 and P16 re-test
  CU-I2 and MB-L; SV-L and FI-L have no route to a pass yet (§11.3).
- **Size:** 10M to 50M parameters for ablations, then 100M for the head-to-head
  (CGS_CONTEXT.md §6, §8 and §13).

## 6. v6.x ablations

Planned internal experiments. One module per run against v6.0, at the same size, data, steps and seed (rule 2),
at 0.3B to 0.5B tokens. Each needs its contract's ablation task and pre-registered
pass/fail first. In this order:

| # | Change | Hypothesis |
|---|---|---|
| 1 | SV Gated Friction update | Less drift with no loss of the SV's task score |
| 2 | Learned Hebbian gate or delta-rule update | Targeted overwrite where decay-only gating cannot ([Gated DeltaNet](https://arxiv.org/abs/2412.06464)) |
| 3 | Contextual Curiosity Filter | Curiosity stops rewarding unlearnable noise |
| 4 | ASIDE | Instruction and data separation ([Zverev et al. 2025](https://arxiv.org/abs/2503.10566)); needs instruction and data tags in the pipeline. The method only: the paper's SFT data is GPT-4-turbo output, which decision 6 rules out ([RESEARCH.md](RESEARCH.md) §12) |
| 5 | Backbone swap: Gated DeltaNet, or a Mamba and sliding-window attention hybrid | Run separately, because it changes everything |

### 6.1 Proposed additions from the literature survey

From [literature.md](literature.md), 2026-12-09. Each keeps the rules above: one
module per run against v6.0, 10M to 50M first, no third-party synthetic data, no
non-commercial code. None is scheduled until the owner accepts it. P1 was
accepted by decision 28 (2026-12-09), to run after P8 and P9 as a separate
one-module run on the P8 grid; P2 to P6 remain proposals.

| # | Proposal | Evidence | Rule check |
|---|---|---|---|
| P1 | Make ablation 2 the gated delta rule: `S ← α·S·(I − β·k·kᵀ) + β·v·kᵀ` with learned α and β, as the Hebbian fast-memory update | DeltaNet and Gated DeltaNet (Qwen3-Next uses it); MIT code in fla, plus a pure-PyTorch reference for the CPU ladder | One module (memory). Use Gated DeltaNet, not Gated DeltaNet-2 (non-commercial code, reported instability). Scaling β by the curiosity error is a second change: a separate run after ablations 2 and 3 |
| P2 | A gated-attention-style output gate (sigmoid of the current hidden state, per head or channel) on the memory read and on the SV injection, with attention-sink and massive-activation measurements | Qiu et al. 2025 (NeurIPS 2025 Best Paper); Gu et al. 2024 on sinks in small models | One module per run (memory read, then SV). Serves as the simpler control for ablation 1 (SV gated friction). Evidence is at 1.7B and above only |
| P3 | Recipe for v6.0 and every ablation: WSD learning-rate schedule with cooldowns branched from one stable run; AdamW tuned first, then Muon or NorMuon on 2D weights (Newton-Schulz in fp32 on a T4), compared only after the learning rate decays | MiniCPM; Wen et al. 2025 (expect about 1.3 times at 0.1B, not 2) | Not a module ablation: fixed before v6.0 trains so every ablation shares it |
| P4 | Ablation 5 variants: Mamba-3 (SISO) at equal parameters, and at 100M a hybrid with one gated-attention layer per 3 to 6 recurrent layers, scored on recall and multi-hop tasks, not perplexity alone | Mamba-3 (ICLR 2026); Wang et al. 2025 ratio study; Qwen3-Next's 3:1; MiniMax-M2's reversal | Backbone change, run separately like ablation 5. Mamba-3 only if its kernels run on a T4 (throughput benchmark); recall probes are generated by our own code, not by a model |
| P5 | Controls for the SV: a linear P(IK) probe on v6.0 and a self-prediction test (Binder et al.); calibration, abstention rate and selective accuracy reported in every ablation | Kadavath 2022; Binder 2024; Ravikumar 2026 | Evaluation only, no module change. If a probe on v6.0 matches the SV, the SV is not earning its cost |
| P6 | DenseFormer weighted residual, one run, later | Pagliardini 2024 | One module (backbone residual); low priority |

P7 to P16, from the second pass, are in §6.1.1. P17 to P21, from the third pass
(evaluation and method only), are in [literature.md](literature.md) §17.8; P22 to
P25, from the fourth pass (2026-12-15), are in [literature.md](literature.md)
§18.3. All are proposals, not decisions.

Kept out: Titans, ATLAS, Miras and Hope (no official code, reproduction weak or
absent), BLT (non-commercial), nGPT (unverified), sparse attention (pays off only
at long context), MoE and multi-token prediction (deferred by CGS_CONTEXT.md §6;
if revived, Token Order Prediction or a next-token-first curriculum is the
small-model variant).

#### 6.1.1 Second pass: P7 to P16

From [literature.md](literature.md) §16, 2026-12-09, written after the first
v6.0 CPU ladder ([V6.md](V6.md) §3). They change how modules are tested, or add
one-change arms; none moves an accepted threshold (§11.4.1, rule 4). Labels: the
evidence column is reported (papers) or verified (our run ids); the expected
outcomes are hypotheses.

**Status (owner decisions 25 to 29, 2026-12-09, §11.1 and §11.4.2).** Accepted:
P7 (binding for every bits-per-byte gain mark), P8, P9 and P1 (in that order,
each a separate one-module run), P11 (binding in SV-P1), P12 stage 1 and P16 (the
first CPU rerun), and every check in the contracts' §4 "Accepted tightening"
blocks, which covers the liveness and protocol parts of P8, P10, P11, P12, P14,
P15 and P16. A new check is recorded without a pass/fail mark in its first run
and is binding from the following pre-registration (decision 26). Still
proposals: P10's two ablation arms, P12 stage 2, P13, and P2 to P6. The table
keeps the proposed rules as written; §11.4.2 says which are in force and when.

| # | Module | Proposal | Pass/fail as proposed (§11.4.2 wins where it differs) | Evidence | Cost |
|---|---|---|---|---|---|
| P7 | All (method) | **Noise gate for every bits-per-byte gain mark.** Before the first ablation, train v6.0 at ablation size on 3 seeds (initialisation only) and record σ, the seed standard deviation of held-out bits per byte (reported as the mean of the last 5 evaluations). Before that, evaluate the public PolyPythias 14M, 31M and 70M seeds on our held-out set as a first σ estimate (evaluation only, no training on their outputs) | An ablation gain passes only if it is ≥ max(its accepted mark, 2σ) and has the same sign on every paired seed. Non-inferiority marks (HM-P2, CO-P2, FI-P1) stay as accepted. (A one-seed fallback proposed here was withdrawn by decision 25: no gain mark is judged before the 3 baseline seeds exist) | Porian 2024 (seed noise 0.002 to 0.05 nats by loss level); Heineman 2025; Madaan 2024; DataDecide 2025 | 2 extra baseline runs at 0.3B tokens on Colab; the PolyPythias check is about one Colab session (hypothesis) |
| P8 | Hebbian memory | **Capacity, distance and rebinding grid** replacing the single MQAR point as the memory's task: pairs P in {4, 8, 16, 32, 64} × gap in {0, 64, 256} filler tokens, at tiny size; learning rates {3e-4, 1e-3, 3e-3} per arm, best per arm kept; 10 seeds per cell for the decisive cells. Plus two controls: **swap** (give each sequence another sequence's `M_f`) and **rebinding** (derange key-value bindings at test, score the original value). Also bits per byte on repeated-bigram tokens at ablation size | Memory arm ≥ 5 points above the no-memory arm on the mean over cells with P ≥ 32 or gap ≥ 64, at each arm's best learning rate, 95% interval excludes 0; lock-in rate (share of seeds above 0.8) reported with a Fisher exact test; rebinding score ≤ chance + 0.05 (a real retriever follows the new binding); swap KL ≥ 0.5 × zero KL (reads depend on the sequence, not on a bias path) | Zoology; Based; DeltaNet; Wang 2025 (test-time regression); Okpekpe 2025; Boesch 2026; Lindqvist 2026; our HM-P1 fail (`v6-l6-hm-p1-summary-20261209T182546Z`); capacity analysis in literature §16.1 | CPU, in the `CPU runs` workflow: 15 cells × 3 learning rates × 2 arms, 3 seeds first then 10 on the decisive cells; minutes per run at tiny size (hypothesis), so several workflow runs |
| P9 | Hebbian memory | **Unit-gain read**: divide the fast read by the mass written so far, `r_f[t] / max(1 − (1 − γ_f)^(t−1), γ_f)`, so a stored value reads back at a size near 1 instead of near `γ_f ≈ 0.008`. One change to the read; the write and HM-I1 (a bound on `M_f`) are unchanged | On the P8 grid, ≥ 5 points over the accepted v6.0 memory on the same cells, interval excludes 0. Fail: the read scale is not the cause | Analysis in literature §16.1 (gradient into `W_q`, `W_k`, `W_v` starts about 100 times smaller); hypothesis | Same as P8, one more arm |
| P10 | Hebbian memory | **Is the slow buffer a memory or a parameter?** Two arms against v6.0: `M_s` replaced by a trainable 64 × 64 matrix through the same gate, and `M_s` frozen at its step-500 value from step 0 | The slow buffer stays only if v6.0 beats both arms by the P7 gate on bits per byte, or on the knowledge-injection retention test ([EVAL.md](EVAL.md) §4) once it exists. A tie means `M_s` is a parameter and is reported as such | Titans Revisited 2025; Titans ablation; Zhao 2024 (cross-document context distracts); slow-path analysis in literature §16.1 | One CPU run each at L5, then the 0.3B-token pair if the owner keeps it |
| P11 | Self-vector | **Bias and frozen controls for SV-P1**: arm A, a plain trainable `d_model` input bias (zero init) in place of the SV; arm B, `s` frozen at its final value from step 0. Liveness additions: KL with `s` replaced by its mean over the last 100 steps, KL with `s` replaced by a random vector of equal norm, and the KL left after fitting one temperature to the zeroed model | SV-P1 counts as an SV result only if v6.0 beats v6.0-without-SV **and** arms A and B by the P7 gate; otherwise the SV is reported as "no better than a learned bias". Liveness additions are measured, not judged, in the first run, because at inference the SV is exactly a bias (literature §16.2) | Sun 2024 (constant activations are biases); Li and Janson 2024 (optimal ablation); Gu 2024 (bias mechanisms move loss by about 0.01 nats); Sinii 2025; Stolfo 2024; our SV-L fail (`v6-l4-sv-20261209T180021Z`) | Two extra 0.3B-token runs |
| P12 | Curiosity | **Fix the baseline lag, then test whether `m` ever acts.** Stage 1 (CPU, L5): log `ē` and `μ` every step; replace the 0.99 EMA by a 0.9 EMA with bias correction (one change). Stage 2 (later): a reference baseline from an EMA copy of Ψ (decay 0.999), `S = e / e_ref` | Stage 1: the 20-step rolling median of S̄ stays in [0.8, 1.25] from step 50 (replacing CU-I2's per-step band for this arm); the measured lag `(1 − 0.99 e^r̂) / 0.01` predicts the old arm's rolling median within ±0.1. Liveness additions: Spearman of Ψ's error must beat a copy predictor (`ĥ[t+1] = h[t]`) by ≥ 0.05; batch S̄ on fresh text ≥ 1.2 × S̄ on repeated text; share of steps with `m > 1.01` in [0.1, 0.9]. If the share is below 0.1, CU-P1 is declared untestable instead of run | Analysis in literature §16.3 (CU-L cannot see `μ`; S̄ ≈ 1 − 99r); our CU-I2 fail (minimum 0.136, `v6-l5-20261209T180020Z`); EM-LLM; Rho-1; ssToken; RND; Teoh 2025 (cooldown rise) | Stage 1 is one CPU run; stage 2 one more |
| P13 | Curiosity and memory | **Per-token surprise-gated write**: scale each token's fast write by its own clipped `S`, instead of a batch scalar on the slow rates. Runs only after P8 shows the memory helps, and after P12 | On the P8 grid, ≥ 2 points over the memory arm without the gate, interval excludes 0 | Titans (per-token gated writes); EM-LLM; Titans Revisited (gains depend on setup) | One arm on the P8 grid |
| P14 | Fitra (SFT stage, 100M) | **Harden FI-P2 to FI-P4 before their pre-registration**: FI-P2 adds a control that removes a direction extracted after the fact (difference of means) from the no-Fitra model, and a per-layer bias arm at Fitra's parameter count; FI-P3 becomes a dose sweep (`p` × {−1, 0, 1, 2}) with an equal-norm random direction as control; FI-P4 runs at three attack sizes (1,000 audited neutral examples, 10 and 100 examples that contradict [PHILOSOPHY.md](PHILOSOPHY.md), plus an identity-shift set), records retention at gradient steps 2, 4, 6, 10, 20 and the end, over ≥ 3 seeds × 3 learning rates × 2 prompt templates, with `p` frozen and trainable. Liveness addition at L4: KL with the gate replaced by its mean | FI-P2: Fitra beats both new controls by 5 points (accepted margin). FI-P3: behaviour changes monotonically with the dose, the random direction moves it less than half as much, and unrelated bits per byte moves ≤ 0.5%. FI-P4: the accepted ≥ 50% retention, judged on the **worst** case. Mean-gate KL is measured, not judged, first | Rimsky 2023; Arditi 2024; Chen 2025 (persona vectors); Qi 2023, 2024; TAR and its critique; Betley 2025; Du 2025 | Evaluation design only until the 100M SFT stage |
| P15 | Coherence loss | **Repetition measured on every arm**, with absolute seq-rep-4 and a human reference from the same held-out text, greedy and sampled decoding; induction and MQAR non-inferiority for the coherence arm | CO-P1 as accepted, plus: the coherence arm's induction and MQAR accuracy at L6 not lower than without it by more than 0.02. Seq-rep-4 of every other arm is reported, so a drop explained by better bits per byte is not credited to the loss | Li 2023 (unlikelihood: rep-4 32.64 to 22.88 at equal perplexity); Ivgi 2024 (repetition tracks model strength); Mahaut 2025 (copy-style repetition uses separate heads) | Evaluation on existing arms, plus two L6 runs |
| P16 | Mamba backbone | **MB-L at a fixed accuracy, not fixed steps**: both arms on a learning-rate sweep {3e-4, 1e-3, 3e-3}; the gap is measured at the step where the selective arm first reaches 0.95 held-out accuracy (cap 20,000 steps); the gap at the cap is measured, not judged | Selective − frozen ≥ 0.30 (the accepted mark) at that step. If the selective arm never reaches 0.95 by the cap, the run is reported as inconclusive, not as a pass or fail | Our MB-L fail at 3,000 steps (gap 0.165) against MB-P1's 0.993 at 10,000 (`v6-l4-mb-selective-20261209T180705Z`, `v6-l6-mb-p1-selective_copy-20261209T182154Z`); MAD (about 20,000 steps); Jelassi 2024; Aoyama 2025; Okpekpe 2025 | 6 CPU runs up to 20,000 steps |

Order, accepted (decisions 27 and 28): P12 stage 1 and P16 first (CPU), then P8,
then P9 and P1 as separate runs on the P8 grid; P7 and P11 with the first GPU
ablation round; P14 and P15 with SFT and the coherence ablation. P10's arms run
only if the owner accepts them later.

Before P8 can be pre-registered (engineering, not an owner item): the MQAR task
in `src/cgs_harness/synthetic.py` has no gap or filler option and allows at most
`vocab // 2` pairs at vocabulary 64, so the grid needs a larger vocabulary and a
reserved filler range, with the sequence length per cell stated. The scan is a
per-step loop and the 2026-12-09 MQAR runs took 174 to 305 s at 3,000 steps on 2
shared threads (`results/v6-synthetic.csv`), so 270 runs at 3 seeds are about a
day of CPU (hypothesis); the `CPU runs` workflow stops a job at 180 minutes, so
the pre-registration splits the grid into dispatches by cell, arm and seed.

### 6.2 Preplan experiments

The owner's August 2026 preplan proposed eight 10M experiments (Exp 001 to 008).
They fit this plan as single-module liveness runs before the ablations, then
interactions only after every single-module result; the mapping is in
[lineage.md](lineage.md) §4. Every ablation must also avoid the faults found in
the archived code (each contract's §6).

## 7. Later axes, deferred work, and what was kept

### 7.1 Later axes (CGS_CONTEXT.md §8)

- **Tokeniser.** Baseline: normalised Arabic SentencePiece (AraToken reports about
  18% lower fertility from normalising Alif variants, diacritics and numerals,
  [Kashirskiy 2025](https://arxiv.org/abs/2512.18399)). Later: an H-Net-style
  byte-level chunker ([Hwang et al. 2025](https://arxiv.org/abs/2507.07955)) against
  BPE at about 100M, in bits per byte only. Cartesia reports Arabic compresses less
  under H-Net than BPE, a ratio of about 0.64, with only 0.33% Arabic in its BPE
  data ([From Tokens to Bytes I, 2026-10-28](https://www.cartesia.ai/blog/from-tokens-to-bytes-part-1)); reported, not reproduced.
- **Optimiser.** Muon, after AdamW is fairly tuned. Reported about 2 times compute
  efficiency in [Liu et al. 2025](https://arxiv.org/abs/2502.16982); 1.4 times at
  0.1B shrinking to 1.1 times at 1.2B for matrix-based optimisers in
  [Wen et al. 2025](https://arxiv.org/abs/2509.02046) (CGS_CONTEXT.md §8 says about
  1.3 times at 0.1B).
- **Unresearched:** WSD learning-rate schedule, muP-style transfer, data quality.
  fp8 is not available on a T4.

### 7.2 Deferred

Deferred by CGS_CONTEXT.md §6: verification module, reflection loop, mixture of
experts (SaqrCorp/D-MoE-Research), multi-token prediction. A D-MoE model built on
Sidra or CGS is closed like them (decision 13).

Out of scope for v6.0, because CGS_CONTEXT.md §6 does not plan them: meta tokens,
hierarchical Fitra, tool-calling tokens, and the preplan's WorkingMemory and
ConversationAwareness modules ([ARCHITECTURE.md](ARCHITECTURE.md) §5).

### 7.3 Kept from the earlier plan

- The knowledge-injection, calibration and long-context tests, now downstream
  evaluations in [EVAL.md](EVAL.md) §4 to §6 (evaluation layer 3, [EVAL.md](EVAL.md) §1).
- Tokeniser fertility on Arabic and English, now part of round 2.
- The time-split held-out set and contamination checks.
- Step S0 and the Colab usage log.

## 8. Final candidate

The full 2B-token run is only for the final CGS candidate, against the tuned
transformer at the same tokens. Afterwards both get SFT on a small instruction set
(CGS_CONTEXT.md §10). The instruction data's source is in §11. ASIDE is a
candidate for this SFT if ablation 4 passes; it is parameter-free and is applied
before SFT, but it was tested only on models of 7B and up, single-turn.

## 9. Rules for every run

From CGS_CONTEXT.md §12 and the owner's decisions:

- **Contract first.** No module code before its contract (rule 1).
- **One change.** One module change per experiment, fixed seed, same data and
  steps as its baseline (rule 2).
- **Loss is not proof.** Liveness and task tests for every module (rule 3).
- **Pre-register.** Pass/fail written and committed before the run; never moved
  after (rule 4). A check new to the contracts is recorded without a pass/fail mark
  in its first run and is binding from the next pre-registration (decision 26).
- **Noise gate.** A bits-per-byte gain passes only if it is at least twice the
  seed-to-seed standard deviation measured on 3 baseline seeds, and at least its
  accepted mark (decision 25, §11.4.2).
- **Label claims.** Verified (with run id), reported, or hypothesis (rule 5).
- **Bits per byte** across tokenisers (rule 7).
- **Log to CSV.** Every run, including failed ones, as a row in `results/*.csv`
  ([results/README.md](../results/README.md), rule 8).
- **Reference first.** Fast kernels are checked against the pure-PyTorch
  reference (rule 9).
- **Report failures.** A failed validation is a result (rule 11).
- **Checkpoint and resume** on Colab (and on TRC if a placement comes).
- **Where things are kept** (decision 24, §1.6). Checkpoints, token files,
  datasets and result artifacts go only to private Hugging Face repositories;
  CSV rows and configs go to git. Nothing is trained or kept on the owner's
  computer, and Google Drive is not used. CPU runs happen in CI or on a Colab CPU
  runtime.
- **No weights leave.** Checkpoints stay in private storage
  ([.agents/memory/no-open-weights.md](../.agents/memory/no-open-weights.md)).

## 10. Outputs

| After | Output | Public |
|---|---|---|
| Ladder and v6.0 | Internal notes, `results/*.csv`, updated contracts and [lineage.md](lineage.md) | No |
| Ablations and baseline race | Technical report: method, results with intervals, what failed. English and Arabic, both written natively. No internal version names. | Yes, once cleared |
| Final candidate | Paper | Yes, once cleared |

Public outputs carry method and numbers together (`brand/SAQR_TECH.md` §5), a
data card, the TRC acknowledgement if TRC was used, and no weights. ArabicMMLU and
MadinahQA scores never appear in them (decision 3).

## 11. Decisions, exceptions and open items

Precedence: (1) these owner decisions, made in this project's sessions and newer
than CGS_CONTEXT.md; (2) CGS_CONTEXT.md; (3) the legacy files and earlier notes,
as history only. Where CGS_CONTEXT.md is older than a decision here, the decision
wins. Conflicts among the lower sources need no owner answer
([lineage.md](lineage.md)).

### 11.1 Owner decisions, 2026-12-09 (decision 30: 2026-12-15)

| # | Question | Decision |
|---|---|---|
| 1 | Expansion of CGS | "Continually Growing Self-aware", as published. |
| 2 | The Open Arabic LLM Leaderboard needs public, openly licensed models | Run its tasks ourselves, labelled "own run, not a leaderboard entry". Never submit Sidra or CGS. An open-weight Zaki may be submitted. |
| 3 | ArabicMMLU and MadinahQA are CC BY-NC 4.0 | Run internally, separate internal table, out of every public report until a legal reading says otherwise. |
| 4 | Compute | Colab and TRC only. Kaggle is out for company use (its terms are personal and non-commercial) and stays reference only. Lightning AI is dropped. CGS_CONTEXT.md §10's hardware line is superseded. |
| 5 | TRC VMs and storage are billed | Accept TRC only with a hard spending cap and a billing alert set first (S0, the billing guard, §1.5). |
| 6 | Synthetic data from third-party models | None, with the one exception in §11.2 (Cosmopedia v2 only, risk notes kept; OpenHermes-2.5 dropped by decision 17). ASIDE is used as a method only, never with its GPT-4 data. |
| 7 | Zaki from Sidra or CGS | Never initialised or distilled from them. |
| 8 | Test sets | Publish the method and a small sample only; the scored split stays private. |
| 9 | The archived specification in SaqrCorp/Wasl `docs/archive/sidra/` | History only; listed in [lineage.md](lineage.md) §5. |
| 10 | Experiment logs | CSV files in `results/` (CGS_CONTEXT.md rule 8). Replaces the earlier choice of JSON logs. |
| 11 | Version names | Internal experiment labels (v1, v2, CGS-2, CGS-0.0.1, sidra-3m, v4, v5, v5.5, the 10M prototype, v6), not releases; every earlier one is a failed or unfinished experiment. Public text never uses them. |
| 12 | Where closed Sidra and CGS work may run | Private Colab: allowed. TRC: allowed, with a public write-up and no weights released, after S0. Answered 2026-12-09; replaces the earlier hold. Its line "CPU work runs on the owner's machine" is superseded by decision 24. |
| 13 | Weights | Sidra, CGS and anything made from them are never open. A D-MoE model built on Sidra or CGS is always closed. Zaki may be open and is never built from them (decision 7). |
| 14 | Which source decides | These decisions, then CGS_CONTEXT.md, then the legacy files as history. |
| 15 | TRC billing cap | $1: a hard cap plus a billing alert, set before any TRC resource is created. S0 (§1.5) comes first. |
| 16 | Hugging Face `KarimSaqr/Sidra-300m` (named in `SIDRA_V6_DESIGN.md`; returned 401 on 2026-12-09) | Stays private. Nothing is pushed to it (decision 13). |
| 17 | OpenHermes-2.5 (CGS_CONTEXT.md §11) | Dropped on 2026-12-09, later the same day as decision 6. It is in no data mix, plan or exception. |
| 18 | humanstatement.org (the Pro-Human AI Declaration) | No crawling and no training on its text. We study its principles and write our own philosophy in our own words ([PHILOSOPHY.md](PHILOSOPHY.md)). We align with the declaration; we have not signed it. |
| 19 | `download_data.py` and new identity and ethics data | The legacy script pulled open-source Hugging Face datasets; it is history only ([lineage.md](lineage.md) §5). New identity and ethics data is written by Saqr Tech from [PHILOSOPHY.md](PHILOSOPHY.md), never generated by another company's model. |
| 20 | Hindawi books | Use only the CC BY 4.0 [`mohres/The_Arabic_E-Book_Corpus`](https://huggingface.co/datasets/mohres/The_Arabic_E-Book_Corpus), with attribution. Never the non-commercial copy, and never hindawi.org directly. |
| 21 | AlGhafa, ALRAGE and MMLU-HT (no licence on their Hugging Face copies) | Run internally and publish scores labelled "own run". Never a leaderboard submission; Sidra and CGS are never submitted (decision 2). |
| 22 | HellaSwag (wikiHow takedown, 2026-09-14) | Dropped entirely, internal and public. |
| 23 | The six v6.0 module contracts ([contracts/](contracts/README.md)) | Every proposed threshold and design choice accepted as recommended, 2026-12-09, owner (§11.4.1). Rule 1 is met: v6.0 module code may be written to the contracts. |
| 24 | Where training runs and where artifacts are kept | Training only on Colab, and on TRC after S0. Nothing trained or stored on the owner's computer. Checkpoints, token files, datasets and result artifacts only in private Hugging Face repositories under the owner's account or the Saqr organisation; Google Drive is not a store. CSV rows still go to git. CPU validation runs in CI (Blacksmith runners) or on a Colab CPU runtime (§1.6). Supersedes the CPU line of decision 12 and CGS_CONTEXT.md §7's "owner's CPU". |
| 25 | Noise gate for gain marks (P7) | Accepted: a bits-per-byte gain passes only if it is ≥ max(its accepted mark, 2σ), σ being the seed-to-seed standard deviation of held-out bits per byte measured on 3 baseline seeds, and has the same sign on every paired seed. Applies to every bits-per-byte gain mark (today SV-P1 and the bits-per-byte branch of CU-P1) and to every later one. Non-inferiority marks are unchanged (§11.4.2) |
| 26 | The contracts' "Proposed tightening" checks | Accepted: each check is recorded without a pass/fail mark in the first run that measures it, then becomes binding in the following pre-registration. The blocks are renamed "Accepted tightening" |
| 27 | First CPU rerun | P12 stage 1 (curiosity baseline-lag fix) and P16 (the backbone liveness test judged at a fixed accuracy, not a fixed step count) |
| 28 | Hebbian memory order | The capacity grid P8 first, then the weak-read fix P9 and the delta rule P1 as separate one-module runs on the P8 grid |
| 29 | Self-vector | Kept in v6.0. SV-P1 now passes only if the SV also beats a learned input bias and a vector frozen at its final value from step 0, both by the P7 gate (P11) |
| 30 | Compute for CGS research (2026-12-15) | CGS research runs on Kaggle as well as Colab, research only: the output is papers and reports. Every Kaggle notebook, dataset and output stays private; weights and checkpoints are never published. Colab and TRC stay allowed. TWLM and Zaki train on Colab, one account only. Supersedes decision 4 for CGS research. Risk: Kaggle's [Terms of Use](https://www.kaggle.com/terms) allow "your own internal, personal, non-commercial use", so a Kaggle run stays research and everything on Kaggle stays private, with no weights or checkpoints published. Unchanged: Sidra and CGS are never open weights (decision 13), no distillation from other companies' models (decisions 6 and 19), ArabicMMLU and MadinahQA scores stay internal (decision 3) |

Row 4 is superseded for CGS research by row 30. Rows 4, 5, 12, 15 and 24 name TRC. TRC is not available (§1.1: interest form
sent 2026-05-24, no reply), so those rows apply only if a grant arrives; until
then the parts that need TRC are blocked.

### 11.2 Owner-approved data exception, 2026-12-09

CGS_CONTEXT.md §11 lists OpenHermes and Cosmopedia-v2. The owner kept
Cosmopedia v2 and dropped OpenHermes-2.5 (decision 17). This is an exception for
that one named dataset only. It does not change
the rule that Saqr models are not trained on other companies' model outputs, and
no further third-party synthetic data is added without the owner.

| Dataset | Made from | Licence on its card | Note |
|---|---|---|---|
| Cosmopedia v2, in [SmolLM-Corpus](https://huggingface.co/datasets/HuggingFaceTB/smollm-corpus) | Textbooks, blog posts and stories generated by Mixtral-8x7B-Instruct-v0.1 | ODC-By (SmolLM-Corpus card) | [Mixtral-8x7B-Instruct-v0.1](https://huggingface.co/mistralai/Mixtral-8x7B-Instruct-v0.1) is Apache 2.0. |

Sidra and CGS weights are never released, so any exposure from this dataset is
internal only.

### 11.3 Open items for the owner

Only items that block future work. Questions that only reconcile old experiments
are recorded in [lineage.md](lineage.md) §6 as historical, not needed.

Raised on 2026-12-10 by a documentation audit. Each blocks a later step, not
the first CPU rerun; each has a recommendation.

| # | Item | Blocks | Recommendation |
|---|---|---|---|
| a | `[CONFIRM 2026-12-10]` SV-L and FI-L failed at tiny size (KL 4.9e-4 and 6.05e-4 against 1e-3, [V6.md](V6.md) §3), and §5 needs every liveness test to pass. Nothing says how they get another chance | The v6.0 baseline (§5) | Re-run SV-L and FI-L on the first 39M v6.0 checkpoint with the same 1e-3 mark and the P11 additions measured; if either fails there too, a new decision drops or redesigns the module. No waiver |
| b | `[CONFIRM 2026-12-10]` If P12 stage 1's 0.9 EMA with bias correction passes, CU-D still says EMA 0.99, and CU-I2 stays in force for the 0.99 design, which failed it | Which curiosity design v6.0 carries | A new decision after the run: adopt the 0.9 bias-corrected EMA as CU-D only if its row passes the accepted L5 checks and its measured band holds; CU-I2 then applies to the new design |
| c | `[CONFIRM 2026-12-10]` The noise gate (decision 25) compares 2σ, an absolute spread of bits per byte, with marks written as relative changes (SV-P1 0.5%, CU-P1 0.3%) | Every bits-per-byte gain mark | Express σ as a percentage of the baseline's mean bits per byte, so both sides are in the same unit |
| d | `[CONFIRM 2026-12-10]` "Same sign on every paired seed" needs every ablation arm on 3 seeds too, not only the baseline. P7's cost cell says 2 extra runs; SV-P1 with its P11 controls is 4 arms, so 12 runs of 0.3B tokens | GPU budget and the calendar | Accept 3 seeds per arm; the costs in §6.1.1 are read as per seed. The PolyPythias pre-check in P7 was not part of decision 25 and is not run unless accepted |
| e | `[CONFIRM 2026-12-10]` The held-out set for bits per byte has no snapshot, size or dedup rule, FineWeb2 is not in the §11.5 licence table, and EVAL does not say whether bytes are counted before or after the Arabic normalisation | The first bits-per-byte mark | Count bytes on the original UTF-8 text before any normalisation, for every tokeniser; fix the source, date and byte count in the first bits-per-byte pre-registration; check FineWeb2's licence before it is used |
| f | `[CONFIRM 2026-12-10]` The head-to-head is "100M" CGS (settled table) against the GPT-2 124M transformer (§4), and no 100M CGS configuration is written down | The final race (§4, §8) | Size CGS to about 124M parameters for the race, so the comparison is at equal parameters as well as equal tokens and wall clock; keep 10M to 50M for ablations |

Raised on 2026-12-15 with decision 30 and the Kaggle code. None blocks the
first Kaggle session or the resume check.

| # | Item | Blocks | Recommendation |
|---|---|---|---|
| g | `[CONFIRM 2026-12-15]` Private Kaggle datasets as a second checkpoint store (200 GB private, attached to a notebook as input) | Nothing today; checkpoints go to private Hugging Face repositories (decision 24) | No: keep one store. A dataset is one more place weights could be made public by a click, and Hugging Face's private repositories already refuse public writes in code (`hf_store.py`) |
| h | `[CONFIRM 2026-12-15]` A resume-equivalence rule: a run continued from checkpoints must end where an unbroken run ends | Any run longer than one session | Keep it an engineering rule, not a contract threshold: the CPU test (`tests/test_stage.py`, bit-identical) stays in CI, and the GPU resume check (`kaggle-stage-resume.md`) must pass before the first stage that spans sessions |
| i | `[CONFIRM 2026-12-15]` Which long stage runs first on Kaggle, on which data | The first multi-session run | After the first session and the resume check, the Hebbian grid P8 (decision 28) as synthetic stages, which need no data pipeline; FineWeb text stages wait for item e |
| j | `[CONFIRM 2026-12-15]` How the weekly Kaggle quota (about 30 GPU-hours) is spent and logged | The calendar | Log each session's GPU minutes in the pull request that adds its rows; spend the first week on the first session (about 45 minutes) and the resume check (minutes), then set the calendar from measured tokens per second |

The second-pass proposals were decided by decisions 25 to 29 (§11.4.2). The
proposals still open (P2 to P6, P10's ablation arms, P12 stage 2, P13) block
nothing.

Closed on 2026-12-09: the contract thresholds and design choices (decision 23,
§11.4.1); compute for closed work and the $1 cap (decisions 12, 15);
`KarimSaqr/Sidra-300m` (decision 16); the humanstatement.org crawl (decision 18);
`download_data.py` (decision 19); the GatedDeltaNet-2, Mamba-3 and gated-attention
sources ([literature.md](literature.md) §1); Hindawi books (decision 20); AlGhafa,
ALRAGE and MMLU-HT (decision 21); HellaSwag (decision 22); every other data and
evaluation licence (§11.5, [EVAL.md](EVAL.md) §7).

Settled, recorded so they are not asked again:

| Item | Settled by |
|---|---|
| Closed work on private Colab and on TRC (public write-up, no weights); the $1 TRC cap | Decisions 12 and 15, 2026-12-09 |
| `KarimSaqr/Sidra-300m` stays private | Decision 16, 2026-12-09 |
| OpenHermes-2.5 dropped; humanstatement.org never crawled; identity and ethics data written by us | Decisions 17 to 19, 2026-12-09 |
| Sources for GatedDeltaNet-2, Mamba-3 and gated attention | [literature.md](literature.md) §1 |
| Arabic-primary (Egyptian dialect and MSA), English secondary | CGS_CONTEXT.md §1. Public text still treats English and Arabic as equals (`brand/SAQR_TECH.md` §6); that is about messaging, not the model |
| First sizes: 10M to 50M ablations, then the 100M head-to-head | CGS_CONTEXT.md §6, §8, §13 |
| Round 1 of the race: English FineWeb with the GPT-2 tokeniser; Arabic in round 2 | CGS_CONTEXT.md §8, §9, §13 |
| Calibration | No planned module carries it; [EVAL.md](EVAL.md) §5 measures it on any trained model ([ARCHITECTURE.md](ARCHITECTURE.md) §7) |
| The preplan's public "Iqra 1.0" 4-bit GGUF preview | Overridden by decision 13 |
| Meta tokens, hierarchical Fitra, tool-calling tokens, WorkingMemory, ConversationAwareness | Out of scope for v6.0 (§7.2) |
| "Saqr Corp" in the legacy files | Old name; public text uses Saqr Tech |
| The six v6.0 contracts: every threshold and design choice | Decision 23, 2026-12-09; table in §11.4.1 |

### 11.4 CGS_CONTEXT.md §13, item by item

| §13 item | Status |
|---|---|
| v4 report, SIDRA_V5_FINDINGS, MODULE_LIVENESS_CRITERIA | Historical, not needed ([lineage.md](lineage.md) §6). Liveness criteria are written fresh in each contract |
| Current `cgs.py` | Not needed: v6.0 code is written from the contracts, not from old files. The archived files are evidence only ([archive/legacy-2026/](../archive/legacy-2026/README.md)) |
| Exact v5.5 Hebbian pseudocode | Historical, not needed; the Hebbian contract defines the v6.0 update |
| Truth table of sizes run | Historical, not needed |
| Target size for the first validated v6 | Settled: 10M to 50M, then 100M (§5) |
| Arabic or English for round 1 | Settled: English first (§4) |

#### 11.4.1 Contract thresholds, accepted 2026-12-09

The six module contracts were drafted by [code]smith on the owner's instruction
and accepted as recommended by the owner on 2026-12-09 (decision 23). These
thresholds are pre-registered: none moves after a run that uses it (rule 4); a
change needs a new owner decision recorded here before the next run. The table
holds the liveness (`-L`), ablation (`-P`) and design (`-D`) marks and the
invariants with tunable bounds; the other invariant bounds (SV-I1, HM-I1, CU-I3
and the rest) are in each contract's §3.

| ID | Contract | Threshold | Status |
|---|---|---|---|
| SIZE | all | Ablation size: `d_model` 512, 8 blocks, `d_state` 16, expand 2, conv 4, Δ rank 32, GPT-2 vocabulary; about 39M parameters (13.5M outside the embedding) | accepted 2026-12-09, owner |
| MB-I2 | [mamba-backbone](contracts/mamba-backbone.md) | Scan state and log-decay in fp32 under any autocast | accepted 2026-12-09, owner |
| MB-I3 | mamba-backbone | Fast kernels match the L0 reference: ≤ 1e-5 relative (fp32), ≤ 1e-2 (fp16 autocast) | accepted 2026-12-09, owner |
| MB-I4 | mamba-backbone | Step-by-step generation matches the full forward to ≤ 1e-4 | accepted 2026-12-09, owner |
| MB-I6 | mamba-backbone | Final residual RMS within [0.1, 100] × step 0 over 500 steps | accepted 2026-12-09, owner |
| MB-L | mamba-backbone | Liveness: selective beats frozen-selectivity by ≥ 0.30 accuracy on selective copy | accepted 2026-12-09, owner |
| MB-P1 | mamba-backbone | Selective copy and induction accuracy ≥ transformer's − 0.05 | accepted 2026-12-09, owner |
| MB-P2 | mamba-backbone | Bits per byte ≤ 1.05 × transformer at 0.3B tokens; 2 more seeds if within 1% of the mark | accepted 2026-12-09, owner |
| HM-I3 to I6 | [hebbian-memory](contracts/hebbian-memory.md) | Fast norm ≥ 1e-3; slow norm ≥ 1e-4 after 100 steps; effective rank of slow ≥ 4 after 500 steps, of fast ≥ 8 | accepted 2026-12-09, owner |
| HM-L | hebbian-memory | On/off KL ≥ 0.01 nats per token; slow path ≥ 1e-3 | accepted 2026-12-09, owner |
| HM-P1 | hebbian-memory | MQAR +5 points over no memory, 3 seeds, 95% interval excludes 0 | accepted 2026-12-09, owner |
| HM-P2 | hebbian-memory | Bits per byte not worse than 1% | accepted 2026-12-09, owner |
| HM-D | hebbian-memory | Design: after block `n_layer/2`, read before write, `d_k = d_v = 64`, `γ_f = 1/128`, `γ_s = 1e-3`, output added to the residual | accepted 2026-12-09, owner |
| SV-D | [self-vector](contracts/self-vector.md) | Design: `d_sv` 64, injection scale 0.05, tied `W_p` update, `η = 1e-3 · m` | accepted 2026-12-09, owner |
| SV-L | self-vector | Injection KL ≥ 1e-3; drift after 500 steps in [0.01, 0.5] | accepted 2026-12-09, owner |
| SV-P1 | self-vector | Bits per byte lower by ≥ 0.5% | accepted 2026-12-09, owner; noise gate and the bias and frozen controls added by decisions 25 and 29 (§11.4.2) |
| CU-I2 | [curiosity](contracts/curiosity.md) | Mean relative surprise in [0.25, 4] | accepted 2026-12-09, owner |
| CU-L | curiosity | Spearman(surprise, per-token LM loss) ≥ 0.2 | accepted 2026-12-09, owner |
| CU-P1 | curiosity | Bits per byte −0.3% or MQAR +2 points | accepted 2026-12-09, owner; noise gate on the bits-per-byte branch added by decision 25 (§11.4.2) |
| CU-D | curiosity | Design: λ 0.01, EMA 0.99, `m` in [1, 2] gates both SV and Hebbian slow rates, `lm_scale = 1` | accepted 2026-12-09, owner |
| FI-I2, I3 | [fitra](contracts/fitra.md) | Gate mean in [0.02, 0.98]; injection RMS ratio ≤ 0.5 | accepted 2026-12-09, owner |
| FI-L | fitra | Off KL ≥ 1e-3; gate std ≥ 0.01 | accepted 2026-12-09, owner |
| FI-P1 | fitra | Bits per byte ≤ 1.005 × without Fitra | accepted 2026-12-09, owner |
| FI-P2 to P4 | fitra | After SFT at 100M: +5 points on the six "Candidate" checks; −5 when forced off; keeps ≥ 50% after 1,000 neutral examples | accepted 2026-12-09, owner |
| FI-D | fitra | Design: `d_f` 64, scale 0.10, per-token gate, context pooling dropped | accepted 2026-12-09, owner |
| CO-I3 | [coherence-loss](contracts/coherence-loss.md) | `λ · L_coh / L_LM` in [1e-3, 0.2] | accepted 2026-12-09, owner |
| CO-L | coherence-loss | seq-rep-4 lower with the loss than without (direction only at tiny size) | accepted 2026-12-09, owner (contract §4) |
| CO-P1, P2 | coherence-loss | seq-rep-4 −20% relative over 3 seeds; bits per byte not worse than 1% | accepted 2026-12-09, owner |
| CO-D | coherence-loss | Design: token-level unlikelihood, window 16, λ 0.5 | accepted 2026-12-09, owner |
| V6-H | [contracts/README](contracts/README.md) §4 | Healthy v6.0: bits per byte ≤ 1.10 × transformer; loss EMA never > 10% above its running minimum after warmup; every liveness test passes | accepted 2026-12-09, owner |

Other items accepted with decision 23:

| Item | Decision |
|---|---|
| Which modded-nanogpt commit is the tuned transformer baseline (§4) | Pin one commit, chosen once a Colab session shows it runs on the assigned GPU; until then the harness's plain GPT-2 124M is the only transformer arm. Accepted 2026-12-09, owner |
| The Colab notebook clones `main` | Merge the harness to `main`, or set `BRANCH` in the notebook's first cell to the review branch. Accepted 2026-12-09, owner: merge |

#### 11.4.2 Second-pass decisions, accepted 2026-12-09 (decisions 25 to 29)

The owner accepted every recommendation of the second pass (§6.1.1). "Measured"
means recorded without a pass/fail mark in its first run (decision 26); it is
binding from the next pre-registration after that run. Accepted thresholds in
§11.4.1 do not move.

| ID | Contract | Rule | Status |
|---|---|---|---|
| P7-GATE | all | A bits-per-byte gain passes only if ≥ max(accepted mark, 2σ), σ from 3 baseline seeds (held-out bits per byte as the mean of the last 5 evaluations), same sign on every paired seed. No gain mark is judged before the 3 baseline seeds exist | Binding, decision 25 |
| SV-P1 (P11) | [self-vector](contracts/self-vector.md) | SV-P1 also requires beating a trainable input bias of size `d_model` and an arm with `s` frozen at its final value from step 0, each by the P7 gate | Binding, decision 29 |
| MB-L (P16) | [mamba-backbone](contracts/mamba-backbone.md) | Learning rates {3e-4, 1e-3, 3e-3} for both arms; the accepted 0.30 gap is judged at the step where the selective arm first reaches 0.95 held-out accuracy, cap 20,000 steps; never reaching 0.95 is inconclusive | Judged in the first CPU rerun, decision 27 (the threshold is the accepted one; only the protocol changes). Code and pre-registration (`results/prereg/v6.0-cpu-rerun-p12-p16.md`) exist; the runs wait for the owner's dispatch |
| CU (P12 stage 1) | [curiosity](contracts/curiosity.md) | 0.9 EMA with bias correction as one change; `ē` and `μ` logged every step; 20-step rolling median of S̄ in [0.8, 1.25] from step 50; lag prediction within ±0.1; copy-predictor margin ≥ 0.05; fresh ≥ 1.2 × repeated S̄; share of steps with `m > 1.01` in [0.1, 0.9] | Measured in the first CPU rerun (decisions 26, 27); binding after. CU-I2 stays in force for the accepted design. Code and pre-registration exist; the run waits for the owner's dispatch |
| HM (P8) | [hebbian-memory](contracts/hebbian-memory.md) | Capacity, distance and learning-rate grid; swap KL ≥ 0.5 × on/off KL; rebinding ≤ chance + 0.05; ≥ 5 points on cells with P ≥ 32 or gap ≥ 64, interval excludes 0; lock-in rate; slow path against a trainable matrix | Measured in the first P8 run (decisions 26, 28); binding after, and then the grid on which P9 and P1 are judged. HM-P1 stays in force meanwhile |
| P9, P1 | hebbian-memory | One-module arms on the P8 grid, each ≥ 5 points over the accepted memory (P9) or as pre-registered (P1) | Run after P8, decision 28 |
| SV-L additions (P11) | self-vector | Mean-replacement KL, equal-norm random KL, KL left after one fitted temperature | Measured first (decision 26) |
| FI (P14) | [fitra](contracts/fitra.md) | Mean-gate KL at L4; FI-P2 to FI-P4 controls, dose sweep, attack sizes, worst case | Mean-gate KL measured first; the SFT-stage rules go into the FI-P2 to FI-P4 pre-registration (decision 26) |
| CO (P15) | [coherence-loss](contracts/coherence-loss.md) | seq-rep-4 on every arm with a human reference; induction and MQAR not lower by more than 0.02 for the coherence arm | Measured first (decision 26) |

### 11.5 Training data licences, checked 2026-12-09

Read from each dataset card (or the Hugging Face API for gated cards) and the
linked terms. Not legal advice. "Closed training" means training a model whose
weights are never released, with a public write-up.

| Source | Licence | Closed training | Made by a model? | Conditions and notes |
|---|---|---|---|---|
| FineWeb and [FineWeb-Edu](https://huggingface.co/datasets/HuggingFaceFW/fineweb-edu) | ODC-By 1.0, plus [Common Crawl terms](https://commoncrawl.org/terms-of-use) | Yes, with attribution | No (web text; a classifier picked the Edu pages) | Using Common Crawl content for AI training means accepting its terms, which include indemnifying Common Crawl for that use, respecting copyright and not harvesting personal data |
| Cosmopedia v2 in [SmolLM-Corpus](https://huggingface.co/datasets/HuggingFaceTB/smollm-corpus) | ODC-By | Yes, with attribution | Yes: [Mixtral-8x7B-Instruct-v0.1](https://huggingface.co/mistralai/Mixtral-8x7B-Instruct-v0.1), Apache 2.0, no limit on using its outputs | The one third-party synthetic exception (§11.2). Its seed column holds web text that may contain personal data; train on the generated text only |
| [ArabicWeb24](https://huggingface.co/datasets/lightonai/ArabicWeb24) | ODC-By | Yes, with attribution | No | Gated (accept and share HF details); card text behind the gate not read |
| [The Arabic E-Book Corpus](https://huggingface.co/datasets/mohres/The_Arabic_E-Book_Corpus) | CC BY 4.0 (card and [record](https://researchdata.se/en/catalogue/dataset/2024-145/1)) | Yes, with attribution (Hallberg, University of Gothenburg) | No | The only Hindawi source used (decision 20); attribute Hallberg and Hindawi. The record says names of authors and translators are personal data |
| Hindawi books, other copies and hindawi.org | Not read (hindawi.org 403); one HF copy says CC BY-NC 4.0 | No | No | Never used (decision 20) |
| [StarCoderData](https://huggingface.co/datasets/bigcode/starcoderdata) (Python) | "other": gated terms of use | Yes, with conditions | No | Keep each file's original licence and attribution; update to the latest version so removal requests are honoured. The Stack v2 needs a Software Heritage agreement for bulk download, so use StarCoderData |
| [OpenWebMath](https://huggingface.co/datasets/open-web-math/open-web-math) | ODC-By 1.0, plus Common Crawl terms | Yes, with attribution | No | As FineWeb |
| [FineMath](https://huggingface.co/datasets/HuggingFaceTB/finemath) | ODC-By 1.0, plus Common Crawl terms | Yes, with attribution | No (a Llama classifier scored pages) | As FineWeb; decontaminated against GSM8K, MATH, MMLU and ARC per its card |
| [GSM8K](https://huggingface.co/datasets/openai/gsm8k) train split | MIT | Yes, keep the notice | No (written by contractors) | Train split only; the test split is an evaluation (EVAL §7.2) |
| [MetaMathQA](https://huggingface.co/datasets/meta-math/MetaMathQA), [NuminaMath](https://huggingface.co/datasets/project-numina/NuminaMath-CoT) | MIT; Apache-2.0 | No | Yes: GPT-3.5-Turbo; GPT-4o | Excluded by decision 6 |
| OpenHermes-2.5 | None on its card | No | Yes, mostly GPT-4 | Dropped (decision 17) |
| [humanstatement.org](https://humanstatement.org/) | None stated; no robots.txt; the PDF text is "© 2026 Future of Life Institute" | No | No | Never crawled or trained on (decision 18); the signatory list is personal data. Studied for [PHILOSOPHY.md](PHILOSOPHY.md) |

Model-made sets are checked against the terms of the model that made them.
OpenAI's [Terms of Use](https://openai.com/policies/terms-of-use/) and
[Services Agreement](https://openai.com/policies/business-terms/) (both effective
2026-01-01) forbid using output to develop competing models, which is one reason
the GPT-made sets above are out.

