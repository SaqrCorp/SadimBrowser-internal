# CGS version lineage

Status: written 2026-12-09 from [CGS_CONTEXT.md](../CGS_CONTEXT.md) §2, then
checked the same day against the legacy files the owner uploaded, archived in
[archive/legacy-2026/](../archive/legacy-2026/README.md). Internal document.

**Which source decides.** The owner's files were scattered over months, so they
conflict with each other. The order is:

1. The owner's decisions made in this project's sessions, recorded in
   [ROADMAP.md](ROADMAP.md) §11. They are newer than CGS_CONTEXT.md and win where
   it is older (compute, data, weights, evaluation).
2. [CGS_CONTEXT.md](../CGS_CONTEXT.md) (2026-12-09) for everything else.
3. The legacy files and earlier notes, as history only.

Where a legacy file disagrees with 1 or 2, or with another legacy file, the
higher source wins and the conflict needs no owner answer. This document records
such conflicts so nobody re-litigates them.

**What the labels are.** v1, v2, CGS-2, sidra-3m, CGS-0.0.1, v4, v5, v5.5, the
10M prototype and the v6 documents are internal experiment labels, not
releases. Every one of them is a failed or unfinished experiment from months of
work. None was released, shipped or deployed, and none is a working model. The
v6.0 baseline and the v6.x ablations in [ROADMAP.md](ROADMAP.md) are planned
internal experiments under the same naming.

Every row is labelled under `CGS_CONTEXT.md` rule 5:

- **verified**: checked against code, a checkpoint or a run log, with the source
  named. "Verified (code)" means read and counted by hand from the archived
  `.py` files; none of them was run.
- **reported**: written in an owner document or note. Where the document is now
  archived here, it is named; the W&B run log itself is still not in hand.
- **hypothesis**: proposed, never run.

The labels are used freely in internal documents. Public text (website, reports, papers) never uses them: the published report says
iteration numbers in internal notes are not public versions
([report, 2026-05-01](https://saqrtech.sqr.workers.dev/en/research/sidra-cgs-report/)).

## 1. Experiment labels as documented

Each row is an internal experiment; the Notes column says how it ended, where
known.

| Experiment | Source | Size and configuration | Notes | Label |
|---|---|---|---|---|
| CGS v1 | CGS_CONTEXT.md §2 | GRU core plus standard Hebbian | Early experiment, superseded | reported |
| CGS v2 | `sidra_info.md` (not in hand) | About 15 to 20M; 6 Mamba layers; d 256; state 16; vocabulary 8k; self-vector dim 64; 50% sparse linear layers; FF-Hebbian; contrastive loss | Unfinished experiment aimed at CPU inference; trained on Colab | reported |
| sidra-3m | `RESEARCH_GUIDE.md` (archived), "Version: 5.0 Research Edition", May 2026 | Vocabulary 8,000; embedding 96; 4 Mamba blocks | A small unfinished experiment under the v5 label; its data plan is in §5 | reported |
| CGS-2 | `RESEARCH.md` (a project document, not in hand) | "CGS-2-α", 406M: 52 Mamba blocks plus 4 TTT layers; vocabulary 32k | A planned TTT plus Mamba experiment with three timescales; it may never have run (historical, not needed) | reported |
| v5, run `0pqeyiqn` | Research note (archived), Appendix A config snapshot, 2026-05-20 | Vocabulary 32,000; embed and Mamba dim 896; state 32; expand 4; 28 layers; batch 2; 16 accumulation steps; lr 6e-5; weight decay 0.01; clip 1; warmup 400; coherence weight 0.05; sequence 512; dual T4 | Trained on Kaggle (December 2026 audit, decision 13); its weights stay internal (Kaggle's terms: internal, personal, non-commercial use). About 0.32B by count (below). Stopped at a near-untrained loss with its Hebbian, curiosity and self-update paths off (§3). Telemetry in §3 | reported (config snapshot) |
| v5, 1B attempt | Memory notes (CGS_CONTEXT.md §2) | 1.09B; dim 1280; 52 layers; sequence 256 | Failed: the notes say these runs hit out-of-memory errors or failed early. Not the `0pqeyiqn` run | reported |
| v5.5 | CGS_CONTEXT.md §2 | Reportedly in the 300M range | A diagnostic experiment that found a cascade of faults ([ARCHITECTURE.md](ARCHITECTURE.md) §4) | reported |
| `sidra.py` | Archived code, no date | Dim 896; expand 4; **state 64**; 28 Mamba blocks with an attention layer after every 7th (32 layers); 8 heads; vocabulary 32,000; 334.6M by count (346.2M with `mamba-ssm` kernels) | Not the `0pqeyiqn` config: state 64 against 32, and v5 lists no attention. Experiment code; it cannot train as written (an in-place change breaks backward, [contracts/README.md](contracts/README.md) §2) | verified (code) |
| `CGS.py` | Archived code, no date | Dim 512; expand 2; state 64; 16 Mamba plus 4 attention; vocabulary 8,192 | Header says "~100M"; it counts to **38.1M** (39.2M with kernels). It cannot be imported on Python 3.12 or 3.13 ([contracts/README.md](contracts/README.md) §2) | verified (code) |
| `CGS_100M.py` | Archived code; `current-state.md`, 2026-08-02 | Dim 256; expand 2; state 32; 10 Mamba plus 2 attention; vocabulary 8,192 | Header says "~300M" and the file name says 100M; it counts to **7,464,203**, the figure `current-state.md` records. The "10M-class prototype", an unfinished CPU experiment | verified (code) |
| v6 | `SIDRA_V6_DESIGN.md`, `SIDRA_CGS_V6_PREPLAN_FINAL.md` (archived), June 2026 vision (not in hand) | Proposals, never built; the specs disagree (§4), and CGS_CONTEXT.md §6 decides | [ARCHITECTURE.md](ARCHITECTURE.md) §5; staged plan in [ROADMAP.md](ROADMAP.md) | hypothesis |

**v5 size, by count.** One Mamba block at dim 896, expand 4 (inner 3,584), state
32, with the `mamba-ssm` defaults conv width 4 and dt rank 56: in-projection
6.42M, conv 0.02M, x-projection 0.43M, dt-projection 0.20M, A 0.11M, D and norm
under 0.01M, out-projection 3.21M, about **10.4M**. Times 28 is 291M; the 32,000 ×
896 embedding adds 28.7M (tied). Total about **0.32B** before the self-vector,
Fitra, curiosity and Hebbian parts, which are small at this width. The conv width
and dt rank are assumptions; the rest is from the note's config. This settles the
size of run `0pqeyiqn` at about 300M, not 1.09B.

## 2. Conflicts, side by side

"Historical, not needed" means the question only reconciles old experiments. It
blocks nothing: v6.0 is built from the module contracts, not from old code or
old runs.

| Topic | Source A | Source B | Status |
|---|---|---|---|
| v5 size | Research note config: about 0.32B | Memory notes: 1.09B | Resolved for run `0pqeyiqn`: about 0.32B. The 1.09B config was a separate attempt that failed early (reported). |
| v5 loss | Research note, steps 3420 to 4960: mean 7.691, last 7.652 | Earlier notes: a best checkpoint around 6.87 | No archived file mentions 6.87. Historical, not needed |
| Code behind run `0pqeyiqn` | Note: 28 Mamba layers, state 32, no attention | `sidra.py`: state 64, 4 attention layers | None of the archived `.py` files matches the run's config. Historical, not needed |
| TTT | CGS-2: 4 TTT layers | v2, v5: none | Whether CGS-2 ran at all. Historical, not needed |
| Self-vector dim | v2: 64 | v5 notes and code: 128 | Changes between versions; record per run. |
| Vocabulary | v2, sidra-3m, `CGS.py`: 8k | v5, CGS-2, `sidra.py`: 32k | As above. |

## 3. v5: what the documents say, and what was actually running

### 3.1 Telemetry (research note, run `0pqeyiqn`)

W&B run `sidra_1779251813`, 2026-05-20, steps 3420 to 4960, 78 telemetry rows.
CGS_CONTEXT.md §4 quoted a shorter window (steps 3420 to 4620); the numbers below
cover the full logged window.

| Quantity | First | Last | Mean | Min | Max | Label |
|---|---|---|---|---|---|---|
| Total loss (nats) | 7.677 | 7.652 | 7.691 | 7.580 | 7.817 | reported |
| LM loss (nats) | 7.662 | 7.637 | 7.676 | 7.565 | 7.801 | reported |
| Self-vector norm | 0.29996 | 0.30177 | 0.30315 | 0.29957 | 0.30608 | reported |
| Curiosity score | 0.771 | 0.710 | 0.744 | 0.473 | 0.879 | reported |
| Coherence | 2.56e-4 | 2.50e-4 | 2.57e-4 | 2.29e-4 | 2.91e-4 | reported |
| Tokens per second (dual T4) | 4,899 | 4,369 | 4,658 | 4,158 | 4,899 | reported |
| VRAM allocated (GB) | 5.232 | 5.232 | 5.232 | 5.232 | 5.232 | reported |
| `hebbian_norm` | 0.0 | 0.0 | 0.0 | | | reported |

How to read it is in [ARCHITECTURE.md](ARCHITECTURE.md) §3.

### 3.2 Three accounts of the same run

| Claim | Report (archived PDF) | Research note (archived PDF) | `SIDRA_V6_DESIGN.md` (archived) |
|---|---|---|---|
| Hebbian zeros | "traced to FP16 underflow and averaging artifacts rather than absence of learning activity" | "Measurement unresolved. Current zero readings are not yet trustworthy" | "In v5, `ff_lr=0.0` made the Hebbian updates do nothing" |
| Curiosity | "Curiosity-driven dynamics remain active throughout training" | "Working. Surprise scores are bounded and informative" | "curiosity loss was computed but not added to the total training loss (commented out in `training_loss`)" |
| Self-vector | "Persistent internal state can evolve gradually" through "curiosity-conditioned updates" | "Working. The norm drifts smoothly" | "In v5, the self-updater was wrapped in `if False`" |
| DDP | not mentioned | not mentioned | "The DDP error from v5 (parameter indices 271-274, 279) was caused by the `if False` wrapped self-updater and train_steps counter" |

Reading (reported, from the design document; the v5 training code is not in
hand): the report's claims that curiosity and self-vector dynamics were active
are contradicted. The curiosity loss trained nothing, the self-updater never ran,
and the Hebbian learning rate was zero, so `hebbian_norm = 0.0` was most likely
true rather than a logging artifact. The self-vector norm moved only through
ordinary gradients. The fp16-underflow explanation is not needed to explain the
zeros; it stays a separate hypothesis for v6 telemetry.

### 3.3 The 10M-class CPU prototype (`current-state.md`, 2026-08-02)

- CPU-only Windows machine with `torch 2.13.0+cpu`; `mamba-ssm` "failed to build
  because `nvcc` is unavailable", so the Python fallback scan was used.
- Model: `CGS_100M.py`, 7,464,203 parameters, called "the 10M-class CGS prototype,
  not a 100M model".
- Last saved state: step 7542, current loss 19.515, best loss 9.453. A loss that
  far above the best, and above a uniform guess over 8,192 tokens (ln 8192 ≈ 9.0),
  means that run was diverging when it stopped. The same file says the stored
  metadata "still points to older `F:\karim\sidra-3m` paths", so that state may
  belong to an older model rather than this prototype. Historical, not needed.

## 4. v6 specifications in conflict

None of these is the v6.0 baseline. CGS_CONTEXT.md §6 decides: v6.0 is the v5
core with the v5.5 faults fixed ([ROADMAP.md](ROADMAP.md) §5). The documents
below are unfinished proposals; their conflicts need no answer, and their items
are placed in [ARCHITECTURE.md](ARCHITECTURE.md) §5.

| Source | Date | Backbone | Size | Other content | Label |
|---|---|---|---|---|---|
| `SIDRA_V6_DESIGN.md` | May 2026 ("6.0-alpha", pre-implementation) | 28 Mamba plus 4 sliding-window attention; dim 1024; expand 2 | "~274M" (also called "a 300M-parameter hybrid") | Delta-rule Hebbian. Goals: beat GPT-2 124M at the same token count, at least 15,000 tok/s, at most 8 GB. Trains on Kaggle and pushes to Hugging Face `KarimSaqr/Sidra-300m`; both are overridden (Colab and TRC only; never open weights; the repo stays private, decision 16) | hypothesis |
| `sidra.py` | none | 28 Mamba plus attention after every 7th block; dim 896; expand 4; state 64 | 334.6M by count | Plain Hebbian, not delta rule | verified (code) |
| `SIDRA_CGS_V6_PREPLAN_FINAL.md` | August 2026 ("Locked") | GatedDeltaNet-2 and sliding-window attention in parallel; Mamba3 as fallback | "~310M", which it calls "within 300M target" | LatentMoE, multi-token prediction, ASIDE, 8 meta tokens, Verification, Reflection, WorkingMemory and ConversationAwareness modules, two-tier Fitra. Ablations Exp 001 to 008 at 10M parameters, 100M tokens and 5,000 steps. A public "Iqra 1.0" 4-bit GGUF preview (L826 to L833), overridden by the never-open rule | hypothesis |
| `CGS.py` | none | 16 Mamba plus 4 attention; dim 512 | Claims "~100M"; 38.1M by count | Same module set as `sidra.py` | verified (code) |
| `CGS_100M.py` | 2026-08-02 (via `current-state.md`) | 10 Mamba plus 2 attention; dim 256 | 7.46M by count | Copy of `CGS.py` with a smaller config | verified (code) |

The preplan's extra modules are not in v6.0. Verification, Reflection, mixture of
experts and multi-token prediction are deferred by CGS_CONTEXT.md §6. Meta
tokens, two-tier (hierarchical) Fitra, tool-calling tokens, WorkingMemory and
ConversationAwareness are out of scope for v6.0. Its public GGUF preview is
overridden: Sidra and CGS weights are never open. Its one-module-at-a-time
ablations fit the ablation step:

| Preplan | Test | Place in [ROADMAP.md](ROADMAP.md) |
|---|---|---|
| Exp 001 | Baseline backbone at 10M, no CGS modules | Backbone-only arm of the CPU ladder and v6.0 liveness |
| Exp 002 | Plus self-vector only | Self-vector liveness; ablation 1 |
| Exp 003 | Plus Hebbian only | Hebbian liveness; ablation 2 |
| Exp 004 | Plus curiosity only | Curiosity liveness; ablation 3 |
| Exp 005 | Plus Fitra only | Fitra liveness |
| Exp 006 | Plus Verification only | Deferred with the module |
| Exp 007 | Full CGS at 10M | v6.0 baseline at ablation size |
| Exp 008 | Interaction effects (pairs and triples) | After single-module results only |

The preplan's metric (tokens to reach the baseline's loss) is usable at that
size; its backbone is not the v6.0 backbone, so its baseline is re-run on v6.0.

## 5. Other CGS documents

| Document | Where | What it says | Label |
|---|---|---|---|
| Architecture specification, `CGS-0.0.1_Project.md`, May 2026 | SaqrCorp/Wasl `docs/archive/sidra/` | About 500M; 32 Mamba blocks with 50% sparsity; 3 TTT layers; scratchpad; critic; FF-Hebbian fast and slow paths; self-vector dim 256; curiosity; uncertainty head; tool ports; predictive-coding loss. Arabic-primary. Plans synthetic data from Llama 3 70B (overridden: no third-party synthetic data beyond the one exception) | reported; its place relative to the other labels is historical, not needed |
| `basic-how-to-sidra.txt` | SaqrCorp/Wasl `docs/archive/sidra/` | wandb, lm-evaluation-harness, a baseline before CGS, five papers, weights on Hugging Face (overridden by the no-open-weights rule) | reported |
| `RESEARCH_GUIDE.md`, May 2026 | [archive/legacy-2026/](../archive/legacy-2026/README.md) | Data for sidra-3m: Cosmopedia v2, FineWeb-Edu, an Arabic e-book corpus, a HumanStatement.org crawl, and "Synthetic" sets (Sidra Identity and Fitra Ethics, each repeated 50 times; reasoning, bilingual chat, logic stability) built by `download_data.py` (not in hand), which the owner says pulled open-source Hugging Face datasets. No licence is stated for any source | reported |
| Sidra CGS: Architecture Overview, 2026-05-01 | [Website](https://saqrtech.sqr.workers.dev/en/research/sidra-cgs-report/) | Public design direction; no results; no released model | verified (published page) |
| Sidra CGS research notes, 2026-05-20 | [Website journal](https://saqrtech.sqr.workers.dev/en/journal/sidra-cgs-research-notes/) | Public note on continual learning without catastrophic forgetting. Same date as the internal research note | verified (published page) |

**`download_data.py` (closed, owner 2026-12-09).** The owner says the script
pulled open-source Hugging Face datasets, not templates or our own writing. It is
history only: nothing it produced is reused, and new identity and ethics data is
written by Saqr Tech from [PHILOSOPHY.md](PHILOSOPHY.md) (decision 19). What
`RESEARCH_GUIDE.md` names:

| Set in the guide | Source it names | Made by a model? | Status now |
|---|---|---|---|
| Cosmopedia | `HuggingFaceTB/cosmopedia-v2` | Yes, Mixtral-8x7B-Instruct | Legacy use is history. Cosmopedia v2 is fetched fresh under the one exception (ROADMAP §11.2) |
| FineWeb EDU | `HuggingFaceFW/fineweb-edu` | No, filtered web text | Legacy use is history; FineWeb-Edu stays a candidate source (ROADMAP §11.5) |
| Arabic Books | `mohres/The_Arabic_E-Book_Corpus` | No | Legacy use is history; licence in ROADMAP §11.5 |
| HumanStatement.org | a crawl of `https://humanstatement.org/` | No | Never crawled or trained on (decision 18) |
| Reasoning, Bilingual Chat, Logic Stability, Ethics and Fairness, Sidra Identity, Fitra Ethics | Labelled "Synthetic"; the Hugging Face datasets behind them are not named in the guide | Unknown, treated as model-made | Historical only, not reused |

**HumanStatement.org (closed, owner 2026-12-09).** Never crawled or trained on
(decision 18). The site states no licence and has no robots.txt; the
declaration's PDF is "© 2026 Future of Life Institute". Its principles are studied
and Saqr Tech's own philosophy is written in [PHILOSOPHY.md](PHILOSOPHY.md).

## 6. Historical, not needed

These questions only reconcile old experiments. v6.0 is built from the module
contracts in [contracts/](contracts/README.md), not from old code, so none of
them is asked of the owner:

- the source of the 6.87 loss;
- the code and W&B export that trained run `0pqeyiqn`;
- whether CGS-2 ever ran;
- whether the 2026-08-02 CPU state belonged to sidra-3m or the 10M prototype;
- where `CGS-0.0.1_Project.md` fits among the labels;
- the v4 report, SIDRA_V5_FINDINGS and MODULE_LIVENESS_CRITERIA;
- the exact v5.5 Hebbian update and read pseudocode (the v6.0 Hebbian contract
  defines its own);
- a truth table of which sizes were run.

- `download_data.py` and the datasets behind its "Synthetic" files (§5; new
  identity and ethics data is written by us).
