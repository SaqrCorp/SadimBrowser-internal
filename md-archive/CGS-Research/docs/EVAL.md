# CGS: evaluation

Status: plan, rewritten 2026-12-09 to add the validation ladder from
[CGS_CONTEXT.md](../CGS_CONTEXT.md) §7. Only the CPU ladder and the synthetic tasks
have run (§2 status); no language-model evaluation has run. This file fixes what
is measured, how, and how it is reported, before the runs, so results cannot
shape the method.

`brand/SAQR_TECH.md` §5: benchmarks and comparisons are published only with their
method and numbers together. Every table below is designed to meet that.

Evaluation has three layers, in the order papers use them (CGS_CONTEXT.md §7):

1. Synthetic unit tests and the CPU ladder (§2): minutes each, before any GPU.
2. Language modelling against a tuned baseline at the same compute (§3, and the
   baseline race in [ROADMAP.md](ROADMAP.md) §4).
3. Downstream and recall tests (§4 to §7).

## 1. Principles

- **Same settings for every model.** A comparison is valid only when every model
  ran with the same harness version, prompts, few-shot count, normalisation,
  dtype and seeds (§9). Numbers copied from a paper or a leaderboard are never
  placed in the same table as our own.
- **Both languages, equally.** Every user-facing test exists in Arabic and
  English. Two limits: the synthetic tasks are token-level and language-neutral,
  and round 1 of the ablations and the race is English only (FineWeb, GPT-2
  tokeniser, [ROADMAP.md](ROADMAP.md) §4). Round-1 marks are architecture
  signal only and support no claim about Arabic; Arabic rows (§3, §7) are
  required from round 2, before any public statement about Arabic. Arabic
  items are written natively, not machine-translated
  ([OALL v2](https://huggingface.co/blog/leaderboard-arabic-v2) removed
  machine-translated tasks for the same reason).
- **Uncertainty with every number.** 95% bootstrap intervals over items; 3 or more
  seeds where the budget allows, and the seed count stated where it does not.
- **Small models score near chance on knowledge tests.** At 10M to 100M parameters,
  MMLU-style scores are expected near chance (reported at 135M to 360M,
  [literature.md](literature.md) §17.1). They are sanity checks, not evidence
  for or against CGS.
- **Loss is not proof.** LM loss can stay flat while a module is dead or recall
  changes (CGS_CONTEXT.md §7, reported). Every module also needs its liveness and
  task tests (rule 3).
- **Bits per byte across tokenisers.** Models with different tokenisers are
  compared in bits per byte only, never perplexity or per-token loss (rule 7).
- **Pass marks before results.** Every threshold is written and committed before
  the run and never moved after (rule 4). A check new to a contract is recorded
  without a pass/fail mark in the first run that measures it and is binding from
  the following pre-registration (owner decision 26, 2026-12-09).
- **Noise gate for gain marks (decision 25, 2026-12-09).** Before the first
  ablation, v6.0 is trained at ablation size on 3 seeds that differ only in
  initialisation; σ is the seed-to-seed standard deviation of held-out bits per
  byte, each run reported as the mean of its last 5 evaluations. A bits-per-byte
  gain mark passes only if the gain is ≥ max(its accepted mark, 2σ) and has the
  same sign on every paired seed. No gain mark is judged before σ exists.
  Non-inferiority marks ("not worse than 1%") are unchanged
  ([ROADMAP.md](ROADMAP.md) §11.4.2).

## 2. Validation ladder (CPU first)

From CGS_CONTEXT.md §7. Runs on CPU (in CI on a Blacksmith runner or on a Colab
CPU runtime, decision 24, [ROADMAP.md](ROADMAP.md) §1.6) with a pure-PyTorch
reference selective scan, because `mamba-ssm` needs CUDA. Each rung passes before the next.
The thresholds below are the generic ones; each module's accepted marks are in
its contract in [contracts/](contracts/README.md) and in
[ROADMAP.md](ROADMAP.md) §11.4.1.

| Rung | Test | Pass |
|---|---|---|
| L0 | Reference scan against a naive loop over time steps, on random inputs | Outputs match to fp32 tolerance |
| L1 | Smoke: one forward and backward pass, each module alone and the full model | Expected shapes; no NaN or Inf |
| L2 | Gradient flow: gradient norm per parameter group after one step | Every trainable group non-zero and finite; Fitra included |
| L3 | Overfit one batch of a few sequences | Loss falls near zero within a fixed step budget |
| L4 | On/off liveness: the module on, then off or zeroed, same batch and seed | The difference named in the module's contract appears |
| L5 | 500 steps on a small text sample | Loss trends down; SV norm, Hebbian fast and slow norms and curiosity score stay inside contract bounds; `hebbian_norm` never 0 |
| L6 | Synthetic tasks (§2.1) | Above the contract's accuracy mark on each task the module claims to help |

CPU cannot test throughput, VRAM or fp16 (CGS_CONTEXT.md §7). The fp16
`hebbian_norm = 0` hypothesis is tested on a T4 in the first GPU task
([ROADMAP.md](ROADMAP.md) §3), or on CPU by casting to fp16 and bf16.

**Status, 2026-12-09.** L0 is built and passed on CPU in fp32, fp16 and bf16
(verified, `results/ladder.csv`; pre-registration
`results/prereg/l0-reference-scan.md`). The harness in `src/cgs_harness/`
([HARNESS.md](HARNESS.md)) implements L1, L2, L3 and the L6 tasks copy, selective
copy, induction and MQAR, and has run them on the plain transformer baseline
(`results/ladder.csv`, `results/harness.csv`). The per-module thresholds are
in the contracts, accepted 2026-12-09 (decision 23). The v6.0 model ran
L1 to L5, L4 and part of L6 at tiny size on 2026-12-09 ([V6.md](V6.md) §3). The
MAD suite is not built yet.

**Next CPU rerun (decision 27, 2026-12-09).** P12 stage 1 (the curiosity
baseline-lag fix, one change, with `ē` and `μ` logged every step) and P16 (MB-L
judged at the step where the selective arm first reaches 0.95 held-out accuracy,
learning rates {3e-4, 1e-3, 3e-3}, cap 20,000 steps). Then the Hebbian capacity,
distance and rebinding grid P8, then P9 and P1 as separate arms on that grid
(decision 28). Each gets its pre-registration in `results/prereg/` first
([ROADMAP.md](ROADMAP.md) §6.1.1, §11.4.2). P12 stage 1 and P16 are
pre-registered in `results/prereg/v6.0-cpu-rerun-p12-p16.md` and built
(`cgs_v6.ladder p12`, `p16-lr…`, `p16-judge`); not run yet.

### 2.1 Synthetic tasks

Small generated token tasks, trained for minutes. All generators are ours; no
third-party data.

| Task | What it probes | Source |
|---|---|---|
| Copy | Reproduce a sequence after a delimiter | Standard |
| Selective copy | Copy only the marked tokens, ignoring fillers | Used to motivate Mamba ([Gu and Dao 2023](https://arxiv.org/abs/2312.00752)) |
| Induction heads | After "A B ... A", predict "B" | Used in the Mamba paper |
| Multi-query associative recall (MQAR) | Many key-value pairs, then several queries | Recall test for subquadratic models |
| MAD suite: recall, memorisation, compression | Capability unit tests from MAD ([Poli et al. 2024](https://arxiv.org/abs/2403.17844)) | The abstract reports that MAD synthetics "correlate with compute-optimal perplexity" across more than 500 models from 70M to 7B (reported). The full task list and settings are taken from the paper's code when L6 is built. |

Each task reports accuracy against sequence length and number of items, for v6.0,
each ablation and the transformer baseline at the same size. For recall tasks
that judge a module (P8, decision 28): a learning-rate sweep per arm with the best
learning rate kept and named, a grid over pairs {4, 8, 16, 32, 64} and gap
{0, 64, 256}, the lock-in rate over 10 seeds on the decisive cells, and the swap
and rebinding controls of the Hebbian contract §4. A single learning rate or a
single fixed step budget is not evidence either way
([literature.md](literature.md) §16.5).

## 3. Held-out bits per byte (H2, H4, H6)

- Arabic and English text from the training sources, dated after the training cutoff
  (time split, after [TemporalWiki](https://arxiv.org/abs/2204.14211)), MinHash-
  deduplicated against the training set.
- Reported as bits per byte. Perplexity is reported only beside it, and only
  between models that share a tokeniser.
- Separate rows for Modern Standard Arabic and for dialect text (FineWeb2
  `arz_Arab` and the other Arabic configs), and for English.
- Retention (H5) is the change in this number after facts are injected.
- **Not fixed yet** ([ROADMAP.md](ROADMAP.md) §11.3 item e): the source
  snapshot or date, byte count and dedup threshold of the held-out set, and the
  byte rule. Recommended: bytes are counted on the original UTF-8 text before any
  normalisation, for every tokeniser, so the Arabic normalisation in the round-2
  tokeniser cannot change the denominator. FineWeb2 is not yet in the training
  licence table ([ROADMAP.md](ROADMAP.md) §11.5).
- **Baseline sanity numbers (reported, not ours).** GPT-2 124M on FineWeb with
  llm.c reaches about 3.28 validation loss after 10B tokens
  ([llm.c discussion #481](https://github.com/karpathy/llm.c/discussions/481));
  [modded-nanogpt](https://github.com/KellerJordan/modded-nanogpt) reaches 3.28 in
  under 330M tokens on 8×H100. These are H100 bf16 numbers at other token counts.
  They check that our pipeline is not broken; they are never pass marks
  (CGS_CONTEXT.md §9).

## 4. Knowledge injection: KI-AR and KI-EN (H5)

A downstream test (layer 3), run after the v6.0 baseline exists. Method after [CKL](https://arxiv.org/abs/2110.03215) and
[StreamingQA](https://arxiv.org/abs/2205.11388).

- **Facts.** Short statements about invented people, places, organisations and
  events, so no model can know them from pretraining. Each fact has an Arabic and
  an English version written independently.
- **Probes.** For each fact: a question in the fact's own wording, a paraphrased
  question, a question that needs one inference step, and a question about a
  related fact that was never given (the answer is "unknown").
- **Acquisition.** Accuracy on paraphrased probes after the fact is given once.
- **Retention.** Accuracy on facts injected earlier in the stream, after later
  facts; plus the §3 bits-per-byte change; plus accuracy on a fixed set of facts the
  base model already answers correctly.
- **Interference.** Accuracy when two facts about the same entity conflict and
  the later one should win.
- **Answer matching.** Exact match after normalisation, and log-likelihood ranking
  over fixed candidates for multiple-choice probes. Arabic normalisation (alef and
  yeh forms, diacritics, tatweel) is fixed in code and published with the method.

## 5. Calibration (no planned module)

The published report names calibration as a design direction. No planned module
carries it ([ARCHITECTURE.md](ARCHITECTURE.md) §7). These
tests run on any trained model as a measurement, not as a test of a module.


- **Items.** KI probes: answerable (the fact was given) against unanswerable (it was
  not). This avoids needing a model that knows much about the world.
- **Metrics.** AUROC for separating the two; expected calibration error with 15
  equal-mass bins ([Guo et al. 2017](https://arxiv.org/abs/1706.04599)); the
  accuracy-coverage curve when the model abstains below a threshold.
- **Signals compared.** Mean token log-probability; temperature-scaled
  probability; a P(IK) head ([Kadavath et al. 2022](https://arxiv.org/abs/2207.05221));
  agreement among samples ([SelfCheckGPT](https://arxiv.org/abs/2303.08896)).
- **Trust set.** [AraTrust](https://arxiv.org/abs/2403.09017) (522 questions, MIT
  licence) as a secondary Arabic check once models are large enough to score above
  chance.

## 6. Long context and memory cost (H4, H5)

- **Arabic and English long-context tests** built after
  [RULER](https://arxiv.org/abs/2404.06654): single and multiple needles, multi-hop
  tracing, aggregation, at lengths up to what the throughput benchmark shows fits in memory. Our own
  items, written in both languages.
- **Copy and associative recall** at language-model scale after
  [Jelassi et al.](https://arxiv.org/abs/2402.01032), for the backbone swap
  (ablation 5).
- **Cost.** FLOPs, wall-clock and memory per query beside every accuracy number,
  so the efficiency hypothesis (H4) is read at equal memory.

## 7. Standard suites, run ourselves

### 7.1 Arabic: the OALL v2 task list

The [Open Arabic LLM Leaderboard](https://huggingface.co/spaces/OALL/Open-Arabic-LLM-Leaderboard)
requires a public model with an open licence
([OALL v1](https://huggingface.co/blog/leaderboard-arabic)). Sidra and CGS will
never qualify. We run the
[v2 task list](https://huggingface.co/blog/leaderboard-arabic-v2) on our own compute with
[lighteval](https://github.com/huggingface/lighteval), with the settings the blog
describes (normalised log-likelihood accuracy for multiple choice), and label every
such table "own run, not a leaderboard entry".

| Task | Licence, checked 2026-12-09 (card or Hugging Face API) | Note |
|---|---|---|
| AlGhafa native ([paper](https://aclanthology.org/2023.arabicnlp-1.21/)), [OALL copy](https://huggingface.co/datasets/OALL/AlGhafa-Arabic-LLM-Benchmark-Native) | None on the card; the TII GitLab repository has none either | Built from Belebele, AraFacts, HARD, SOQAL and others. Run internally; scores published as "own run" (decision 21) |
| EXAMS, Arabic ([paper](https://arxiv.org/abs/2011.03080)) | CC BY-SA 4.0 on the original [`mhardalov/exams`](https://huggingface.co/datasets/mhardalov/exams) | Use the original; the OALL copy lists no licence |
| Belebele, Arabic MSA and dialects ([paper](https://arxiv.org/abs/2308.16884)) | CC BY-SA 4.0 | |
| ArabicMMLU ([paper](https://arxiv.org/abs/2402.12840)) | CC BY-NC 4.0 | Internal only (decision 3, 2026-12-09): separate internal table, never in a public report until a legal reading allows it |
| MadinahQA | CC BY-NC 4.0 | Internal only (decision 3, 2026-12-09): as above |
| MMLU-HT ([`MBZUAI/human_translated_arabic_mmlu`](https://huggingface.co/datasets/MBZUAI/human_translated_arabic_mmlu)) | None on the card | Human translation of MMLU (MIT). Run internally; scores published as "own run" (decision 21) |
| AraTrust ([paper](https://arxiv.org/abs/2403.09017)) | MIT | |
| ALRAGE ([`OALL/ALRAGE`](https://huggingface.co/datasets/OALL/ALRAGE)) | None on the card | Built from 40 Arabic books with Llama-3.1-70B ([OALL v2 blog](https://huggingface.co/blog/leaderboard-arabic-v2)); evaluation only, never trained on. Scores published as "own run" (decision 21). Scored by an LLM judge (Qwen2.5-72B-Instruct in OALL v2); it runs once a judge with checked terms can be run at $0. |

OALL v2 applies a chat template when a model has one. Base models in this plan
have none; the template setting is recorded in every table.

### 7.2 English sanity checks

[MMLU](https://arxiv.org/abs/2009.03300) ([`cais/mmlu`](https://huggingface.co/datasets/cais/mmlu), MIT),
[ARC](https://arxiv.org/abs/1803.05457) ([`allenai/ai2_arc`](https://huggingface.co/datasets/allenai/ai2_arc), CC BY-SA 4.0),
[GSM8K](https://arxiv.org/abs/2110.14168) ([`openai/gsm8k`](https://huggingface.co/datasets/openai/gsm8k) test split, MIT), run with
[lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness).
HellaSwag is not used, internally or publicly (decision 22, 2026-12-09): wikiHow
filed a [takedown notice](https://github.com/github/dmca/blob/master/2026/09/2026-09-14-wikihow.md)
against its repository on 2026-09-14.
ACVA (Arabic cultural values), if used, comes from its original
[`FreedomIntelligence/ACVA-Arabic-Cultural-Value-Alignment`](https://huggingface.co/datasets/FreedomIntelligence/ACVA-Arabic-Cultural-Value-Alignment)
(Apache-2.0); its items were generated by GPT-3.5, so it is evaluation only.

### 7.3 Reference models under the same settings

[pythia-160m](https://arxiv.org/abs/2304.01373) and `state-spaces/mamba-130m`
(listed in the [Mamba repository](https://github.com/state-spaces/mamba), whose own
evaluation examples use pythia-160m and lm-evaluation-harness). Running them with
our settings checks the harness: if their numbers differ from published ones, the
settings are found and fixed before our models are scored. They are references,
not targets; they were trained on different data and more tokens.

## 8. Contamination

[Sainz et al. 2023](https://arxiv.org/abs/2310.18018): training on test data inflates
scores, and the extent is hard to measure.

- Before training, every benchmark item and every KI and held-out item is checked
  against the training shards by 13-gram overlap after normalisation; matching
  documents are removed from training, and the count is reported.
- The time split in §3 keeps held-out text after the training cutoff.
- KI facts are invented, so they cannot appear in any corpus. Their scored split
  stays private (decision 8, 2026-12-09); the method and a small sample are published.

## 9. Settings pinned for every run

Recorded in each run's row in `results/*.csv` ([results/README.md](../results/README.md)) and printed under each public table:

- harness name and version (lighteval or lm-evaluation-harness), with the commit;
- task names and versions, prompt templates, few-shot count and the seed that
  picks the few-shot examples;
- chat template applied or not;
- scoring: accuracy or normalised accuracy, exact-match normalisation rules;
- dtype, batch size, maximum length, tokeniser;
- model checkpoint identifier (internal for Sidra and CGS) and training seed;
- hardware, wall clock and peak VRAM.

## 10. Reporting template

Every result table in a report or paper has this shape:

| Model | Size | Training tokens | Task | Language | Metric | Score | 95% CI | Seeds | Settings ID |
|---|---|---|---|---|---|---|---|---|---|

Under it: a line naming the settings ID's harness, version and scoring, and a line
stating which rows are "own run, not a leaderboard entry".

ArabicMMLU and MadinahQA scores go in a separate table of the same shape, titled
"Internal only: CC BY-NC 4.0 sets", kept in internal notes. No public report,
paper, slide or website page includes that table or a number from it until a
legal reading says otherwise (decision 3, 2026-12-09).

A public report's model card section states: architecture and size, data sources
with licences and token counts per language, what the model was evaluated on and
how, known failures, and that the weights are not released.
