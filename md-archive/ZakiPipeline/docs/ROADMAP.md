# Roadmap

Status: decisions D1 to D13 taken by the owner on 2026-12-09 (see
"Decisions"). Dates are not set. The order of the milestones is fixed; how
long each one takes depends on TPU Research Cloud (D6), which is not
available: the application was sent on 2026-05-24 and has had no reply
(December 2026 audit). Plans that rely on TRC are blocked until a grant
arrives; free Colab is the only compute.
Each milestone ends with something you can show.

Company training does not run on Kaggle (D9). Kaggle's Terms of Use allow
only "internal, personal, non-commercial use". Training runs use Google Colab,
and TPU Research Cloud only if a grant arrives. The alpha moves off Kaggle too
(D12), and its Kaggle-trained weights stay internal. Kaggle numbers below are
kept as reference only.

Zaki weights may be released openly (D1, revised by the owner on
2026-12-09). The licence is still to confirm; Apache 2.0 is recommended
(`[CONFIRM]`, open question Q2). Training runs, optimizer state and shards
stay in private repositories; only a release is public.

Sidra and CGS (Contextual Generative Systems) are never released as open
weights, and nothing of theirs enters this pipeline (AGENTS.md, section 5).

## How we will know Zaki is good

### The scoreboard

- We run every model ourselves with lighteval, 0-shot (GSM8K 5-shot), using
  the same prompts, on the same task versions. Numbers from model cards are
  context only (`docs/RESEARCH.md`, section 1).
- Comparators:

  | Model | Size |
  | --- | --- |
  | SmolLM2-135M | 135M |
  | SmolLM2-360M | 360M |
  | Gemma 3 270M | 270M |
  | Granite 4.0 350M | 350M |
  | Falcon-H1-0.5B-Base | 0.5B |
  | jais-family-590m | 590M |
  | Qwen3-0.6B-Base | 0.6B |
  | Gemma 3 1B PT | 1B |
  | Llama 3.2 1B | 1.24B |

  They range from 135M to 1.24B parameters.
- Tasks:
  - **English:** the SmolLM2 set (HellaSwag, ARC, PIQA, WinoGrande,
    CommonsenseQA, OpenBookQA, MMLU cloze, TriviaQA, GSM8K).
  - **Arabic:** OALL v2 without ALRAGE (AlGhafa, ArabicMMLU, EXAMS, MadinahQA,
    AraTrust, ArbMMLU-HT), plus `egymmlu` and `egyhellaswag`.
  - **Internal only (D10):** ArabicMMLU and MadinahQA are CC BY-NC 4.0. We run
    them, but their scores go in a separate internal table
    (`results/internal/`) and stay out of every public report, card and
    chart until a legal reading says otherwise. A public Arabic mean leaves
    them out and says so.
- Each score has a 95% interval. "Zaki beats X on Y" is said only when the
  intervals do not overlap.
- Every row gets a contamination check. A task with hits is reported both with
  and without the hit items.

### Bars

`[CONFIRM]` These are proposals for the owner. They are set from the
published numbers, and we re-measure them on our scoreboard before they count.

| Bar | Arabic | English |
| --- | --- | --- |
| **v1 floor** | Above jais-family-590m on the public Arabic mean, and on ArabicMMLU in the internal table | At or above SmolLM2-135M on HellaSwag, ARC and PIQA |
| **v1 goal** | Highest public Arabic mean among the sub-1B base models on the scoreboard | At or above Gemma 3 270M on the same tasks |
| **Stretch** | Above Llama 3.2 1B on every OALL v2 task (internal table included) | At or above SmolLM2-360M |

The public Arabic mean covers OALL v2 without ALRAGE, ArabicMMLU and
MadinahQA (AlGhafa, EXAMS, AraTrust, ArbMMLU-HT), plus `egymmlu` and
`egyhellaswag`.

Alongside these, we report score per training token, a fair measure for a
model trained on 13 to 20B tokens against models trained on 2T and more.

## Milestones

### v0.0: Compute setup

**What gets built:**

1. **A guarded Google Cloud project for TPU Research Cloud (D6, D11).**
   Status: TRC is not available (application sent 2026-05-24, no reply), so
   the TRC part of v0.0 is blocked until a grant arrives. The guard below
   stays the precondition for any TRC use.
   TRC gives free TPU quota; the host VMs and storage are billed. Do these
   steps before any VM, TPU or storage bucket exists:
   1. Create one project for Zaki's TRC work only, on Saqr Tech's billing
      account. Sidra and CGS work, if it runs on TRC (D13), uses its own
      project with the same guard, never this one (R1).
   2. Create a Cloud Billing budget on that project of **$1 a month** (owner
      decision D11, 2026-12-09). Alert emails go out at 50%, 80% and 100%
      (https://cloud.google.com/billing/docs/how-to/budgets).
   3. Make the cap hard. Google's own spend caps cover only the Gemini API,
      Agent Platform, Cloud Run and Cloud Run functions, not Compute Engine,
      Cloud TPU or Cloud Storage
      (https://cloud.google.com/billing/docs/how-to/budgets-spend-caps,
      checked 2026-12-09). So connect the budget to Pub/Sub and a Cloud Run
      function that disables billing on the project at 100%
      (https://cloud.google.com/billing/docs/how-to/disable-billing-with-notifications).
      Give that function its own spend cap.
   4. Test the function on a throwaway project before trusting it.
   5. Only then, and only once a TRC grant arrives, create TPU VMs. The
      application was sent on 2026-05-24 and has had no reply.

   **What a triggered cap does.** Disabling billing shuts down every resource
   in the project, and Google warns that resources "might be irretrievably
   deleted". Enforcement is not instant, and costs incurred before shutdown
   are billed as normal, so the real bill can pass $1. So every checkpoint
   goes to the Hugging Face Hub as well, and nothing lives only on Google
   Cloud.

   **What $1 a month allows.** Cloud Storage list prices, read 2026-12-09
   (https://cloud.google.com/storage/pricing):
   - Standard storage in us-central1 is $0.000027397 per GiB-hour (about
     $0.02 per GiB-month). The Always Free tier covers 5 GB-months in
     us-west1, us-central1 and us-east1.
   - Data sent from Google Cloud to the internet is $0.12 per GiB; inbound
     data is free.

   So under a $1 cap:
   - Stream training data from the Hub onto the TPU VM (inbound, free). Do not
     keep the 40 GB of shards in a bucket: about $0.70 a month above the free
     5 GB.
   - Pushing to the Hub is outbound data. One 1 GB weights-only checkpoint
     costs about $0.12; one 7 GB full optimizer state about $0.84. Push
     weights often and the full state rarely, and keep the month's pushes
     under about 7 GiB.
   - Whether a TPU VM's boot disk is billed under TRC is not checked
     (`[CONFIRM]` on the first VM, with the billing report open).
2. **Move the alpha off Kaggle (D12).** The plan is in "Moving the alpha"
   below.
3. **Colab notebooks.** The notebook generator writes Colab notebooks. It reads
   secrets with Colab's secrets panel, and each run uses one account: Colab
   forbids sharing accounts and using several accounts to get around its
   limits (https://research.google.com/colaboratory/tos_v6.html,
   https://research.google.com/colaboratory/faq.html).

**What you can show:** a billing alert test email, the disable-billing function
firing on the throwaway project, and the alpha's first Colab push (a new
`latest` past the last Kaggle step) in its Hub repository's history.

**Free resources:** Colab free tier, the only compute today. TRC quota only if
a grant arrives (none so far), under the $1 a month cap. Budgets and alerts cost nothing. Cloud Run functions have a free tier (not checked).

**Risks:** a misconfigured function is worse than none, since it can shut the
project down mid-run. That is why step 4 exists.

### Moving the alpha

The owner chose to let the alpha run finish (D3) and to move it off Kaggle to
Colab and TRC (D12, 2026-12-09). TRC is not available (application sent
2026-05-24, no reply), so the alpha finishes on Colab unless a grant arrives.
Kaggle's Terms of Use allow only "internal, personal, non-commercial use"
(https://www.kaggle.com/terms, quoted by the owner 2026-12-09), and training
Saqr Tech's model is company use. For the same reason the alpha's weights stay
internal: they were trained on Kaggle, so they, and any checkpoint resumed
from them, are never released or sold (December 2026 audit, decision 13).

**Steps.**

1. **Stop on Kaggle.** Start no new Kaggle session for the alpha. A session
   that is still running pushes `latest` and the optimizer state to the Hub
   when it stops, as it does on every stop.
2. **Read the resume point.** The checkpoint and the code both come from the
   alpha's Hub repository, `SaqrCorp/zaki-z1-1b-base`, never from a Kaggle
   dataset or output: `checkpoints/latest/` (its `training_state.json` gives
   the step), `optimizer_state/`, and `zaki.py`, `train.py` and
   `train_tpu.py` at the same revision. Record that revision and step in the
   move's notes. `alpha/` in this repository is the record at revision
   `88208d3` and is not edited.
3. **Resume on Colab first,** with a Colab notebook that downloads the same
   files from the Hub and runs `train.py` as below. The Kaggle notebook
   (`alpha/notebooks/zaki_tpu_runner.ipynb`) is the reference for its cells;
   the new notebook lives outside `alpha/`.
4. **Move to TRC only if a grant arrives.** Blocked: the TRC application was
   sent on 2026-05-24 and has had no reply. If a grant arrives, move only once
   the v0.0 billing guard is in place (D11), as in "Resuming on TRC" below.
   Until then the alpha runs on Colab, and Colab stays the fallback if a
   grant ends.

**Resuming on Colab (free tier).**

- Hardware: Colab does not publish which GPU the free tier gets
  (https://research.google.com/colaboratory/faq.html). This plan assumes one
  T4 with 16 GB (`[CONFIRM]`).
- Batch: on Kaggle, `train.py` ran on 2 GPUs with gradient accumulation 32,
  so each step was 65,536 tokens. On 1 GPU, pass
  `--gradient_accumulation_steps 64` so each step is still 65,536 tokens and
  the learning-rate schedule (by step) stays the same.
- Optimizer state: the latest full state (`optimizer_state/`) was written by 2
  DeepSpeed ZeRO-2 ranks. `[CONFIRM]` with a smoke run that DeepSpeed loads it
  on 1 rank. If it does not, `train.py` falls back to a weights-only resume
  from `checkpoints/latest`; pass `--resume_warmup_steps` (about 500) to
  avoid a loss spike. The Adam moments are then lost.
- Memory: fp16 weights, fp16 gradients, fp32 master weights and Adam come to
  about 8 GB on one GPU, plus activations at micro-batch 1 (estimate). Run the
  notebook's 40-step smoke test first. The free tier's system RAM is not
  published (`[CONFIRM]`), and loading the 7 GB optimizer state needs it.
- Sessions: free notebooks run for at most 12 hours (Colab FAQ). Set
  `--time_limit_hours` below that so the script pushes before the session
  ends. Colab may end unattended free sessions early, because it prioritises
  people actively programming; the Hub resume covers that.
- Data: `train.py` restarts every stream at each resume (`alpha/PROVENANCE.md`,
  finding 2). More, shorter sessions mean more repeated opening documents.
  This makes the alpha's data problem worse, not better.

**Cost in time.** All Colab figures are estimates, `[CONFIRM]` under Q7
until the free tier's GPU and weekly hours are measured. Measured on Kaggle T4 x2: 232 steps per hour
(`docs/RESEARCH.md`, section 6.1). One T4 doing the same 65,536-token steps
runs about 116 steps per hour (estimate: half the GPUs, same per-GPU speed).
From the 2026-12-08 state (step 127,000), 73,000 steps remain:

| Where | Session hours | Calendar time |
| --- | --- | --- |
| Kaggle T4 x2, about 30 hours a week (reference only) | about 315 | about 10.5 weeks |
| Colab free, one T4, 10 hours a week (`[CONFIRM]` the real figure) | about 630 | about 63 weeks |
| Colab free, one T4, 20 hours a week (`[CONFIRM]`) | about 630 | about 32 weeks |
| Colab free, one T4, 30 hours a week (`[CONFIRM]`) | about 630 | about 21 weeks |
| TRC Cloud TPU (blocked: no grant) | not measured | no grant; application sent 2026-05-24, no reply |

Colab does not publish its weekly limits, so the calendar column is a range,
not a forecast. The 630 hours count from step 127,000; steps pushed to the Hub
after that shorten it.

**Resuming on TRC (blocked until a grant arrives).** `alpha/src/train_tpu.py` already runs this model on TPU
with bf16. Its state format differs from `train.py`'s
(`alpha/PROVENANCE.md`, finding 3), so the move is a weights-only resume from
`checkpoints/latest` with a short re-warmup. TPU throughput for this model has
not been measured.

### v0.1: Measure the alpha

The alpha run continues to step 200,000 whatever v0.1 finds (D3). These
measurements inform v1; they do not decide whether the alpha stops.

**What gets built:**

- The `zaki/model` port of `alpha/src/zaki.py`: strict loading, a
  parameter-count test, and a cached-decoding test.
- A held-out loss script.
- A repetition test: loss on the first 2,000 documents of each training
  stream, against 2,000 documents the alpha never saw (FineWeb-Edu
  CC-MAIN-2024-33, FineWeb2 `arb_Arab`).
- The lighteval run on `latest` and `best`.
- The scoreboard for the comparators.
- Import the alpha's `tokenizer.model` and measure its fertility, as the
  baseline for the new tokenizer (D5).
- The TPU Research Cloud application (D6): sent on 2026-05-24, no reply so
  far. TRC is not available until a grant arrives.
- CI.

**What you can show:** one page with the alpha's held-out loss, a verdict on
the repetition hypothesis (`alpha/PROVENANCE.md`, finding 2), its scores beside
every comparator, and its Arabic fertility.

**Free resources:** Colab free tier. Inference on a 0.5B model is light; a
20-task suite on 10 models takes hours, not weeks (estimate). CI fits in
Blacksmith's free minutes.

Once the alpha moves to Colab, it uses the same account's GPU time as these
evaluations. Fit them between alpha sessions. ArabicMMLU and MadinahQA scores
go to `results/internal/` (D10).

**Risks:**

- The comparators' scores take most of the GPU time. Run them once and keep
  the result files.
- Nothing here touches the alpha run. Reading its Hub checkpoints is safe.

### v0.2: Data pipeline

**What gets built:**

- `zaki/data`, with resumable streams taken from twlm-model-dev.
- Filters, Arabic normalisation and MinHash dedup.
- Decontamination against the v0.1 task list.
- Hash holdout and the shard writer.
- The v1 mix proposal:

  | Source | Share |
  | --- | --- |
  | FineWeb-Edu | 45 to 55% |
  | FineWeb2-HQ `arb_Arab` and FineWeb2 `arb_Arab` | 30 to 40% |
  | `arz_Arab` and `ary_Arab` | 2 to 3% |
  | Arabic Wikipedia | 3% |
  | FineMath 3+ | 5% |
  | Stack-Edu (Python and JavaScript) | 3% |

  The shares are tuned in v0.4.

**What you can show:** a data report with tokens per source, duplicate rate,
contamination hits per task, and a sample of documents per source for a human
to read.

**Free resources:**

- Colab CPU runtimes and Hub streaming.
- Tokenized shards for 20B tokens take about 40 GB as `uint16`, within the
  Hub's 100 GB of private storage.

**Risks:**

- Dedup at this size on a few free CPU cores is slow (Colab's free CPU count
  is not published). Deduplicate per source, and process only what the mix
  needs.
- ArabicWeb24 and CulturaX are gated. Accept their terms only after reading
  them.

### v0.3: Tokenizer

**What gets built:** a new 32,768-entry SentencePiece tokenizer trained on
the v0.2 mix with about 40% Arabic (D5, decided 2026-12-09). Measure its
fertility against the alpha's tokenizer, Qwen2.5's and Gemma's on held-out
English, MSA and Egyptian text.

**What you can show:** the tokenizer files and a fertility table.

**Free resources:** CPU only.

**Risks:** a new tokenizer means the alpha's weights cannot be reused. That is
expected: v1 trains from scratch.

### v0.4: Recipe ablations

**What gets built:** small models (about 60M and 150M parameters, 1 to 3B
tokens each) in the v1 layout. Each one tests one change:

- WSD against cosine;
- Arabic share of 30, 40 or 50%;
- AdamW against Muon;
- with or without math and code;
- learning rate, swept with muP.

Score each one on the FineWeb ablation tasks and the FineTasks Arabic set.

**What you can show:** an ablation table, and the chosen v1 recipe in
`configs/`.

**Free resources:** Colab free GPU hours; TRC only if a grant arrives (none so far). One free T4
runs a 500M model at about 7.6M tokens per hour (estimate: half the measured
Kaggle T4 x2 rate). A 60M model trains a few times faster (estimate), so a 1B
token ablation is roughly 40 to 60 hours of single-T4 time, a few weeks on the
free tier at the rates above. TRC would make the ablations practical; until a
grant arrives they run on free Colab.

**Risks:** results at small scale may not hold at 500M. muP reduces this; it
does not remove it.

### v0.5: The v1 pretraining run

**Status: blocked until a TRC grant arrives.** TRC is not available: the
application was sent on 2026-05-24 and has had no reply. Free Colab is the
only compute, and it is too slow for this run (table below). The plan stays as
written; the v0.0 billing guard ($1 cap) is its precondition if a grant
arrives.

**What gets built:** one run with the v0.4 recipe in the Qwen3 layout (D4),
at 2,048 tokens of context (D8), on TPU Research Cloud (D6), with Colab for
evaluation and small jobs. The token budget follows from the compute TRC grants. Evaluate
held-out loss every N steps, and run the milestone suite every few billion
tokens. Then WSD decay on the highest-quality slice.

**What you can show:**

- live loss curves (trackio);
- the scoreboard at every milestone;
- a model that is usable after each decay.

**Free resources and cost:**

| Budget | Colab free, one T4 (estimate) | Kaggle T4 x2 (reference only) |
| --- | --- | --- |
| 13B tokens | about 1,710 hours | about 860 hours |
| 20B tokens | about 2,630 hours | about 1,300 hours |

On Colab's free tier, even at 30 hours a week (`[CONFIRM]`), 13B tokens take
more than a year. The v1 run depends on TRC. TRC gives free Cloud TPU quota;
we pay only for the host VMs, storage and outbound data, under the $1 a month
cap from v0.0 (`docs/RESEARCH.md`, section 6.2). The cap shapes the run: data
streams in from the Hub, and checkpoint pushes are budgeted (v0.0). TPU throughput for this model has not been
measured. Rented GPUs are not planned (D6); the cost estimate in
`docs/RESEARCH.md`, section 6.3, stays for reference only.

TRC asks participating projects to share their research (papers, code or blog
posts) and to acknowledge TRC. Zaki's open weights (D1), its model card and a
technical report on the method and results meet that. Sidra and CGS work may
also run on TRC (D13): it is described in its own public write-up, releases no
weights, and runs in its own project and repositories, never Zaki's (R1).

**Risks:**

- Sessions end without warning. Mitigations: resume from the furthest state,
  save data positions, and use WSD.
- fp16 on T4 can overflow. Use loss scaling as the alpha does; on a TPU, use
  bf16.
- TRC has not answered the 2026-05-24 application, so today there is no free
  path to v1: the free Colab tier alone is too slow. `[CONFIRM]` the fallback
  with the owner.

### v1.0: Release

**What gets built:**

- Export to `transformers` (Qwen3 layout) and GGUF (`Q4_K_M`, `Q8_0`).
- The model card in English and Arabic, with the licence once confirmed (Q2).
  It reports only public-reportable scores; ArabicMMLU and MadinahQA stay in
  the internal table (D10).
- `release.json` and a `v<version>` tag, uploaded in one commit to the release
  repository (`SaqrCorp/zaki-500m`, name `[CONFIRM]`), which is made public at
  release (D1, D7).
- Pull requests in Zaki-Chat (the release repository matches
  `saqrcorp/zaki*` and has a GGUF, plus a ChatML prompt format for the
  Instruct model) and in Wasl (the config entry: context 2,048,
  `vision: false`).
- OALL submission, once the model is public. OALL allows 5 submissions per
  organisation per week. The leaderboard publishes ArabicMMLU and MadinahQA
  scores for every model it runs, so `[CONFIRM]` with the legal reading (D10)
  before submitting.

**What you can show:** Zaki 500M v1 running in Zaki-Chat on a phone, with the
scoreboard in its card.

**Free resources:** Hub storage (public storage is best-effort free; private
100 GB). OALL is free.

**Risks:**

- The licence must be confirmed before the release repository is made public
  (Q2).
- Review the terms of every training source before publishing: Arabic
  Wikipedia is CC BY-SA 4.0, and gated sources (ArabicWeb24, CulturaX) have
  their own conditions (`docs/RESEARCH.md`, section 2.1).
- A release never includes Sidra or CGS weights, data or code.

### After v1

- Zaki 500M Instruct: SFT with a chat template that Zaki-Chat supports
  (ChatML).
- Coder and Business variants, as listed in `brand/SAQR_TECH.md`.
- A larger model once the recipe holds at 500M.

## Decisions

Decided by the owner on 2026-12-09.

| ID | Question | Decision |
| --- | --- | --- |
| D1 | Releasing weights | Zaki weights may be released openly (revised 2026-12-09; first answer that day was "stay private"). Licence still to confirm, Apache 2.0 recommended: see Q2 |
| D2 | Distillation from other companies' models | Keep the founder rule: no teachers from other companies, open or not (`.agents/memory/no-third-party-distillation.md`) |
| D3 | The alpha run | Let it finish (about 630 single-T4 hours on Colab from step 127,000, estimate). Held-out measurement (v0.1) can happen later and does not gate the run. Where it finishes: D12 |
| D4 | v1 layout | The Qwen3 dense layout (`docs/ARCHITECTURE.md`, section 4) |
| D5 | Tokenizer | A new 32k tokenizer with about 40% Arabic |
| D6 | Compute for v1 | Google Colab plus TPU Research Cloud (revised 2026-12-09: Kaggle is out, see D9). No rented GPUs. Status (December 2026 audit): TRC is not available, the application was sent on 2026-05-24 and has had no reply; the v1 run is blocked until a grant arrives, and free Colab is the only compute |
| D7 | Name and Hub repositories | New `SaqrCorp/zaki-500m-*` repositories. Working repositories (runs, optimizer state, shards) stay private; the release repository is made public at release. The alpha's `SaqrCorp/zaki-z1-1b-base` stays as it is |
| R1 | Sidra and CGS | Hard rule (owner, 2026-12-09): Sidra and CGS (Contextual Generative Systems) are never released as open weights, and no Sidra or CGS weights, data or code is copied into or published from ZakiPipeline (`.agents/memory/sidra-cgs-never-open.md`). The Hub model `KarimSaqr/Sidra-300m` stays private |
| D8 | v1 context length | 2,048 tokens |
| D9 | Kaggle | Company training does not run on Kaggle. Its Terms of Use (https://www.kaggle.com/terms) allow only "internal, personal, non-commercial use, and not on behalf of or for the benefit of any third party". Training moves to Colab, whose Additional Terms (https://research.google.com/colaboratory/tos_v6.html, last modified 2026-08-13) have no non-commercial clause, and to TRC if a grant arrives (`.agents/memory/company-compute.md`). Kaggle-trained weights (the alpha) stay internal |
| D10 | ArabicMMLU and MadinahQA (CC BY-NC 4.0) | Run internally; scores in a separate internal table; left out of every public report until a legal reading says otherwise (`.agents/memory/nc-eval-sets-internal.md`) |
| D11 | TRC billing | TRC use only with a hard spending cap of **$1 a month** and a billing alert, set on the Google Cloud project before any TRC use and before any VM or storage is created. The billing guard (v0.0 steps 1 to 4) comes first (answers the former Q5). No TRC grant so far: the application was sent on 2026-05-24 and has had no reply |
| D12 | Where the alpha finishes | Off Kaggle, on Colab and TRC (answers the former Q6). Checkpoint and code come from the Hub copy `SaqrCorp/zaki-z1-1b-base`; it resumes on Colab and moves to TRC only if a grant arrives (none so far; "Moving the alpha"). Its weights stay internal (trained on Kaggle). The time estimate stays `[CONFIRM]` under Q7 |
| D13 | Sidra and CGS on shared compute | Allowed on TRC if a grant arrives (none so far), with a public write-up and no weights released, and on private Colab. That work lives outside ZakiPipeline, in its own Google Cloud project with its own $1 guard (R1 still applies) |

## Still open

| ID | Question | Why it matters |
| --- | --- | --- |
| Q1 | The bars in "How we will know" | They are proposals until the owner accepts them |
| Q2 | Licence for released Zaki weights. `[CONFIRM]` Recommended: Apache 2.0 | Needed before the release repository is made public. Apache 2.0 matches TWLM's default, SmolLM2 and Qwen3, and the ODC-By terms of the main datasets. Review Arabic Wikipedia's CC BY-SA 4.0 first |
| Q3 | Licence for this repository's code | Separate from Q2; the repository is private |
| Q4 | Name of the release repository | Proposed `SaqrCorp/zaki-500m`; the working repositories are `zaki-500m-base` and `zaki-500m-data` |
| Q7 | Colab free-tier limits (GPU type, weekly hours, RAM) | Google does not publish them. Measure them in v0.0 and replace the `[CONFIRM]` estimates, including the alpha's ~630 T4-hour figure |

The options weighed for D1 to D13 are in this repository's git history.
