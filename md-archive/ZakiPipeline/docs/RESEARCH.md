# Research: what Zaki 500M is up against, and what is available for free

Compiled 2026-12-08 to 2026-12-09. Every fact has a source link, checked on
those dates unless the entry says otherwise. Section 9 lists everything we
could not verify. These are notes for planning, not claims for publication:
before a number goes on a public page, check it again against its source.

Abbreviations: HS HellaSwag, ARC-E/ARC-C ARC Easy/Challenge, Wino WinoGrande,
CSQA CommonsenseQA, OBQA OpenBookQA, OALL Open Arabic LLM Leaderboard.

## 1. Models of the same size

### 1.1 Zaki 500M today

| | Zaki 500M alpha |
| --- | --- |
| Parameters | 506,511,104 total, 472,956,672 without the tied embedding (`alpha/PROVENANCE.md`) |
| Layout | 22 pre-norm blocks, `d_model` 1024, GQA 16/4 heads of 64, QK-norm, SwiGLU 6,144, RoPE base 500,000, sliding window 512 with every fourth layer global, final logit softcap 30, z-loss 1e-4 |
| Vocabulary | 32,768, SentencePiece |
| Context | 1,024 |
| Training tokens | 13.1B planned, 8.3B by 2026-12-08 (inferred, see `alpha/PROVENANCE.md`) |
| Data | FineWeb-Edu (90%), Arabic Wikipedia (10%) |
| Scores | None measured |

### 1.2 English base-model scores

Scores reported by each model's own authors. Each lab uses its own harness,
prompt format and shot count, so **numbers in different rows cannot be
compared**. The ones that can be compared come from the same source: the
SmolLM2 cards evaluate several models with one harness, lighteval, 0-shot
except GSM8K at 5-shot.

| Model | Params | Train tokens | Licence | Reported scores | Source |
| --- | --- | --- | --- | --- | --- |
| SmolLM2-135M | 135M | 2T | Apache 2.0 | HS 42.1, ARC (avg) 43.9, PIQA 68.4, MMLU cloze 31.5 | https://huggingface.co/HuggingFaceTB/SmolLM2-135M |
| SmolLM2-360M | 360M | 4T | Apache 2.0 | HS 54.5, ARC 53.0, PIQA 71.7, Wino 52.5, CSQA 38.0, OBQA 37.4, MMLU cloze 35.8, TriviaQA 16.9, GSM8K (5-shot) 3.2 | https://huggingface.co/HuggingFaceTB/SmolLM2-360M |
| SmolLM2-1.7B | 1.7B | 11T | Apache 2.0 | HS 68.7, ARC 60.5, PIQA 77.6, Wino 59.4, MMLU-Pro MCF 19.4, GSM8K 31.0, HumanEval 22.6 | https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B |
| Llama 3.2 1B (in the SmolLM2-1.7B card's table) | 1.24B | up to 9T | Llama 3.2 Community | HS 61.2, ARC 49.2, PIQA 74.8, Wino 57.8, GSM8K 7.2 | https://huggingface.co/HuggingFaceTB/SmolLM2-1.7B |
| Llama 3.2 1B (Meta) | 1.24B | up to 9T | Llama 3.2 Community | MMLU (5-shot) 32.2, ARC-C 32.8 | https://huggingface.co/meta-llama/Llama-3.2-1B |
| Qwen3-0.6B-Base | 0.6B | 36T | Apache 2.0 | MMLU 52.81, GSM8K 59.59, MATH 32.44, EvalPlus 36.23 (Qwen's own pipeline) | https://arxiv.org/abs/2505.09388 |
| Qwen3-0.6B-Base (third-party) | 0.6B | 36T | Apache 2.0 | HS 53.51, ARC-C 44.8, Wino 60.54 | TII comparison table, https://huggingface.co/tiiuae/Falcon-H1-0.5B-Base (table location not re-checked) |
| Gemma 3 270M PT | 270M | 6T | Gemma Terms | HS (10-shot) 40.9, ARC-E 57.7, ARC-C (25-shot) 29.0, PIQA 67.7, Wino 52.0, BoolQ 61.4, TriviaQA 15.4 | https://huggingface.co/google/gemma-3-270m |
| Gemma 3 1B PT | 1B | 2T | Gemma Terms | HS 62.3, ARC-E 73.0, ARC-C 38.4, PIQA 73.8, Wino 58.2, BoolQ 63.2, SIQA 48.9, TriviaQA 39.8 | https://huggingface.co/google/gemma-3-1b-pt |
| Falcon-H1-0.5B-Base | 0.5B | 2.5T | Falcon licence | MMLU 55.04 (English only) | https://huggingface.co/tiiuae/Falcon-H1-0.5B-Base |
| Granite 4.0 350M | 350M | not checked | Apache 2.0 | MMLU 33.08 | https://huggingface.co/ibm-granite/granite-4.0-350m |
| jais-family-590m | 590M | 480B, 141B of them Arabic | Apache 2.0 | HS 46.1, PIQA 68.1 | https://huggingface.co/inception42/jais-family-590m |

Other models of this size, with no comparable base scores: LiquidAI LFM2-350M
and its successors (Arabic is among their listed languages,
https://huggingface.co/LiquidAI/LFM2-350M), Qwen3.5-0.8B-Base, MobileLLM-R1
(FAIR non-commercial licence), and Jais-3-0.9B (https://arxiv.org/pdf/2611.10224).

**What the table shows.** Every model in it trained on 150 to 2,700 times
Zaki's 13.1B tokens. The ones closest to Zaki in data, jais-590m on 480B
tokens and SmolLM2-135M on 2T, are the realistic first targets.

### 1.3 Arabic scores

| Model | Benchmark | Score | Source |
| --- | --- | --- | --- |
| Llama 3.2 1B | OALL v2, mean of 7 | 30.20 (AlGhafa 33.92, ArabicMMLU 26.46) | https://huggingface.co/datasets/OALL/v2_results |
| Qwen2.5-0.5B | OALL v2, mean | 26.61 | same |
| Qwen3-0.6B (post-trained, not base) | OALL v2, mean | 37.99 | same |
| Qwen3-1.7B-Base | OALL v2, mean | 52.91 | same |
| jais-family-590m | ArabicMMLU | 31.2 | https://huggingface.co/inception42/jais-family-590m |
| LFM2-350M / HALA-350M | Hala report average | 34.3 / 41.9 | https://arxiv.org/pdf/2509.14008 |

OALL v2 tasks are multiple choice, most with four options, so 25 is roughly
chance. Sub-1B open models score 26 to 38. That is the gap Zaki can close.

## 2. Data

### 2.1 Sources

| Source | Size | Licence | Use for Zaki | Link |
| --- | --- | --- | --- | --- |
| FineWeb-Edu | 1.3T tokens (score 3 and above) | ODC-By 1.0 | English backbone; already in the alpha | https://huggingface.co/datasets/HuggingFaceFW/fineweb-edu |
| FineWeb2, `arb_Arab` | 32.8B words; `arz_Arab` 345M, `ary_Arab` 844M | ODC-By 1.0 | Arabic web text, MSA plus Egyptian and Moroccan. "Rehydration" by `minhash_cluster_size` upsamples documents that had duplicates | https://huggingface.co/datasets/HuggingFaceFW/fineweb-2 |
| FineWeb2-HQ, `arb_Arab` | top 10% of FineWeb2 by a quality classifier | ODC-By 1.0 | Arabic, filtered for quality | https://huggingface.co/datasets/epfml/FineWeb2-HQ |
| ArabicWeb24 | about 28 to 39B tokens (sources differ) | ODC-By, gated | Second Arabic web source | https://huggingface.co/datasets/lightonai/ArabicWeb24 |
| 101 Billion Arabic Words | 101B words | Apache 2.0 | Diacritics are removed. Check before use | https://huggingface.co/datasets/ClusterlabAi/101_billion_arabic_words_dataset |
| CulturaX, `ar` | 69.4B tokens | gated, mC4 and OSCAR terms | Overlaps FineWeb2 (both from Common Crawl) | https://huggingface.co/datasets/uonlp/CulturaX |
| HPLT v2 cleaned, `ara_Arab` | 48.1B words | CC0 metadata, crawl terms | Source outside Common Crawl (Internet Archive) | https://huggingface.co/datasets/HPLT/HPLT2.0_cleaned |
| MADLAD-400, `ar` clean | 7.1B | ODC-By plus Common Crawl terms (licence conflict noted) | Not recommended | https://huggingface.co/datasets/allenai/madlad-400 |
| Wikipedia `20231101.ar` | not measured | CC BY-SA 4.0 | Already in the alpha (10%) | https://huggingface.co/datasets/wikimedia/wikipedia |
| FineMath 3+ / 4+ | 34B / 9.6B tokens | ODC-By 1.0 | Math (none in the alpha) | https://huggingface.co/datasets/HuggingFaceTB/finemath |
| OpenWebMath | 14.7B tokens | ODC-By 1.0 | Math, older | https://huggingface.co/datasets/open-web-math/open-web-math |
| MegaMath | 371.6B tokens | ODC-By 1.0 | Math, very large | https://huggingface.co/datasets/LLM360/MegaMath |
| Stack-Edu | 125B tokens | Per-file licences from The Stack v2. Download content by SWHID from Software Heritage | Code (none in the alpha) | https://huggingface.co/datasets/HuggingFaceTB/stack-edu |

There is also an ArabicWeb-Edu educational classifier for Arabic:
https://aclanthology.org/2025.arabicnlp-main.36/

### 2.2 Recipes others published

- **SmolLM2** trained in stages, with more math, code and high-quality text in
  each later stage, and annealed the learning rate with WSD (20% decay) at the
  end. SmolLM2-360M used 4T tokens with peak learning rate 3e-3
  (https://huggingface.co/HuggingFaceTB/SmolLM2-360M and the SmolLM2 paper,
  https://arxiv.org/abs/2502.02737).
- **Deduplication.** FineWeb uses MinHash over word 5-grams with 112 hashes
  (14 buckets of 8), and deduplicates each Common Crawl snapshot separately.
  It runs on datatrove, which is Apache 2.0
  (https://huggingface.co/datasets/HuggingFaceFW/fineweb).
- **Repeating data.** Up to about 4 epochs of the same data costs little
  compared with fresh data (Muennighoff et al., https://arxiv.org/abs/2305.16264).
  This is why a small Arabic source can be repeated, and why the alpha's
  repeated stream openings matter: there the repeats are uneven, not whole
  epochs (`alpha/PROVENANCE.md`, finding 2).
- **Chinchilla.** The compute-optimal ratio is about 20 tokens per parameter,
  which is 10.1B for 506.5M (https://arxiv.org/abs/2203.15556). Small models
  meant for inference train far past that ratio (section 1.2).

### 2.3 What the alpha mix lacks

- Arabic web text. Only Wikipedia's encyclopedic MSA.
- Dialects.
- Math.
- Code.

Arabic is 10% of documents, so less than 10% of tokens if Arabic documents are
shorter (not measured). For a model meant to serve Arabic speakers, this is
the largest gap.

## 3. Tokenizer

- **Fertility** is tokens per word; lower is better. Measured on the same text
  (https://arxiv.org/html/2506.20920v1, Table 2):

  | Tokenizer | English | Arabic |
  | --- | --- | --- |
  | Llama 3 | 1.40 | 2.32 |
  | Qwen2.5 | 1.47 | 2.23 |
  | Gemma | 1.31 | 2.19 |
  | Mistral v3 (32k) | 1.45 | 4.76 |

  Jais 3 reports 1.86 for Arabic (https://arxiv.org/pdf/2611.10224). TWLM's
  16k bilingual tokenizer measures 1.87 tokens per word on held-out Arabic and
  1.82 on English (SaqrCorp/twlm-model-dev, `results/tokenizer_fertility.json`).
- **Zaki's 32k tokenizer** has not been measured. Its `tokenizer.model` was not
  imported (`alpha/PROVENANCE.md`). It was trained on an unknown mix. If, like
  Mistral's, it learned little Arabic, every Arabic sentence costs twice the
  tokens. That halves the effective context and the effective Arabic training
  data.
- **Size.** At 32,768 entries the embedding is 6.6% of Zaki's parameters.
  Falcon-H1-0.5B uses 32,778 entries
  (https://huggingface.co/tiiuae/Falcon-H1-0.5B-Base) and Jais-3-0.9B uses
  64,256. A 48k to 64k vocabulary would cost 4 to 9 points more of the
  parameter budget, in exchange for better fertility.
- **Tooling to reuse.** SaqrCorp/twlm-model-dev already has a training script
  with a target Arabic share (`twlm/tok_train.py`, `MIX`, about 40% Arabic) and
  a fertility report (`scripts/tokenizer_report.py`).

## 4. Training recipe

| Topic | What the literature says | Relevance to Zaki | Source |
| --- | --- | --- | --- |
| WSD schedule | A constant learning rate, then a short decay. Any checkpoint can be annealed into a usable model. Matches cosine at the end | Colab sessions end without warning. WSD gives a usable model at any point, and the decay can run on the best data | https://arxiv.org/abs/2404.06395, https://arxiv.org/abs/2405.18392 |
| muP | Tune hyperparameters on a small model and transfer them to the large one | Makes small ablations predictive | https://arxiv.org/abs/2203.03466, https://blog.eleuther.ai/mutransfer/ |
| Muon optimizer | About 2x token efficiency reported at small scale; Moonlight scaled it up | The gain shrinks to about 1.1x near 1.2B. Tied embeddings need special handling | https://kellerjordan.github.io/posts/muon/, https://arxiv.org/abs/2502.16982, https://arxiv.org/abs/2509.02046, https://arxiv.org/abs/2610.01395 |
| GQA | Fewer key/value heads, same quality, smaller cache | Already used (16/4) | https://arxiv.org/abs/2305.13245 |
| Context extension | YaRN extends RoPE context with little training | `zaki.py` already implements YaRN (`_yarn_inv_freq`) | https://arxiv.org/abs/2309.00071 |
| Distillation | Gemma 2 and 3 and Llama 3.2 trained their small models on a larger model's outputs. MiniPLM works across tokenizers. Distillation scaling laws say when it pays | Large gains at small scale, but see the founder rule below | https://arxiv.org/abs/2408.00118, https://arxiv.org/abs/2410.17215, https://arxiv.org/abs/2502.08606 |

**Founder rule on distillation.** SaqrCorp/Wasl
`.agents/memory/no-third-party-distillation.md` records: "the founder decided
Saqr models are trained from scratch with no distillation from other
companies' models; future distillation only uses Saqr's own models". Using
Qwen3 or Gemma as a teacher would break this rule. The owner kept the rule on
2026-12-09 (`docs/ROADMAP.md`, D2), so distillation from other companies'
models, open or not, is not part of the plan.

## 5. Evaluation

### 5.1 Harnesses

| Harness | Licence | Custom model | Arabic tasks | Source |
| --- | --- | --- | --- | --- |
| lighteval | MIT | Subclass `LightevalModel` (`greedy_until`, `loglikelihood`, `loglikelihood_rolling`), then `lighteval custom` | OALL v1 and v2 lists, FineTasks Arabic cloze-format set | https://github.com/huggingface/lighteval, https://huggingface.co/docs/lighteval/main/en/evaluating-a-custom-model |
| lm-evaluation-harness | MIT | Subclass `lm_eval.api.model.LM` and register it with `@register_model` or a plugin | `arabicmmlu`, `aexams`, `arabic_leaderboard_*`, `egymmlu`, `egyhellaswag`, `darijammlu`, plus multilingual sets that include Arabic | https://github.com/EleutherAI/lm-evaluation-harness, `docs/model_guide.md` |

OALL and SmolLM2 both use lighteval, so lighteval is the default.

### 5.2 Task sets

- **English, small-model set (SmolLM2):** HellaSwag, ARC, PIQA, MMLU-Pro,
  CommonsenseQA, TriviaQA, WinoGrande and OpenBookQA at 0-shot, plus GSM8K at
  5-shot (https://github.com/huggingface/smollm, `text/evaluation/smollm2/`).
- **English, early-training signal (FineWeb ablations):** commonsense_qa,
  hellaswag, openbookqa, piqa, siqa, winogrande, arc and mmlu, scored in cloze
  form. These were chosen because they have low variance and climb steadily
  early in training (https://huggingface.co/datasets/HuggingFaceFW/fineweb).
- **Arabic, OALL v2 (live):** AlGhafa, ArabicMMLU (40 native subjects), EXAMS,
  MadinahQA, AraTrust, ALRAGE (needs an LLM judge) and ArbMMLU-HT, all 0-shot
  with normalised log-likelihood accuracy. The Space is running and
  `OALL/requests_v2` was updated 2026-11-03
  (https://huggingface.co/spaces/OALL/Open-Arabic-LLM-Leaderboard). v2 dropped
  machine-translated and saturated tasks, including ACVA, and fixed an AlGhafa
  scoring bug that had cost small models up to 20 points
  (https://huggingface.co/blog/leaderboard-arabic-v2).
- **Arabic, early-training signal (FineTasks cloze form):** `exams_ara_cf`,
  `mmlu_ara_cf`, `alghafa_arc_ara_cf:easy`, `alghafa_sciqa_ara_cf`,
  `belebele_arb_Arab_cf`, `soqal_ara_cf`, `alghafa_piqa_ara_cf`,
  `xcsqa_ara_cf`, `mlmm_hellaswag_ara_cf`, `xstory_cloze_ara_cf` and others
  (lighteval `examples/tasks/fine_tasks/cf/ar.txt`). Cloze form gives a base
  model a signal long before it can answer multiple-choice letters.
- **Dialects:** `egymmlu`, `egyhellaswag`, `darijammlu` and `darijahellaswag`
  in lm-evaluation-harness.

### 5.3 Licences of evaluation data

- ArabicMMLU: 40 tasks, 14,575 questions from school exams. Licence
  **CC BY-NC 4.0** (https://huggingface.co/datasets/MBZUAI/ArabicMMLU).
- MadinahQA: licence **CC BY-NC 4.0**
  (https://huggingface.co/datasets/MBZUAI/MadinahQA, Hub licence tag checked
  2026-12-09).
- Owner decision D10 (2026-12-09): run both internally, keep their scores in
  a separate internal table, and leave them out of every public report until
  a legal reading says otherwise. Never train on them.
- AlGhafa (native, 9 subsets, 22,977 rows) and ACVA (58 subsets, 9,000 rows):
  their cards have no licence tag. Use them for evaluation only.

### 5.4 Leaderboards

| Leaderboard | Status (2026-12-09) | What it takes | Source |
| --- | --- | --- | --- |
| OALL v2 | Running | Public Hub model; `AutoConfig` and `AutoTokenizer` loadable (the check uses `trust_remote_code=True`); a model card of 200 characters or more with licence metadata; fp16 or bf16; 5 submissions per org per week; private models are dropped | `app.py` in the Space above |
| BALSAM (KSAA, SDAIA) | Live, 78 tasks | Account login | https://benchmarks.ksaa.gov.sa/b/balsam |
| AraGen and Arabic IFEval (Inception) | Running, updated 2026-04-06 | For chat models | https://huggingface.co/spaces/inceptionai/AraGen-Leaderboard |
| SILMA Arabic Broad Benchmark | Running, updated 2026-12-02; lists Qwen3-0.6B, gemma-3-270m-it, Jais-3-0.9B | GPT-4.1 as judge, needs an OpenAI key (about $0.30 per run); for chat models | https://huggingface.co/datasets/silma-ai/arabic-broad-benchmark |
| Open LLM Leaderboard v2 | Archived | | https://huggingface.co/docs/leaderboards/open_llm_leaderboard/about |

Zaki weights may be released openly (`docs/ROADMAP.md`, D1), so Zaki can be
submitted once its release repository is public. The submission check passes
`trust_remote_code=True`, but we do not know whether its evaluation backend
runs custom code; the Qwen3 layout (D4) avoids the question. Until release, we
run the OALL v2 tasks ourselves with lighteval.

### 5.5 Contamination

- **lm-evaluation-harness:** 13-gram overlap (`docs/decontamination.md`).
- **Cosmopedia:** 10-gram retrieval, then `difflib`; a sample is dropped when
  more than 50% of it matches
  (https://github.com/huggingface/cosmopedia/tree/main/decontamination).
- **BigCode:** exact substring match plus MinHash near-duplicates.
- **lighteval:** no contamination module.
- **TWLM:** an 8-gram checker we can reuse (SaqrCorp/twlm-model-dev,
  `twlm/eval/contamination.py`).
- **Arabic (our inference, not a published result).** ArabicMMLU's questions
  come from exam PDFs that are on the public web, so Common Crawl Arabic may
  contain them. Before n-gram matching, normalise:
  - strip diacritics and tatweel;
  - fold alef, ya and ta marbuta variants;
  - convert Arabic-Indic digits.

  Without this, matches are missed.

## 6. Compute

### 6.1 What the alpha run gets from free compute (measured)

The optimizer state was pushed at step 126,000 (2026-12-08 03:23:48 UTC) and
`latest` at step 127,000 (07:42:35 UTC), both by `train.py` on Kaggle T4 x2
(`alpha/run-state/2026-12-08/`). That is 1,000 steps in 4.31 hours, which
works out to:

- **232 steps per hour.**
- **15.2M tokens per hour (about 4,200 tokens per second)**, at the inferred
  65,536 tokens per step.
- **About 10% of the two T4s' 130 TFLOPS fp16 peak.** At 6 FLOPs per parameter
  per token, that is 12.8 TFLOPS.

Both pushes probably came from the same session (the run pushes every 1,000
steps).

The remaining 73,000 steps need about 315 session hours on Kaggle T4 x2,
about 10.5 weeks at 30 hours a week. That is reference only: company training
does not run on Kaggle (section 6.2, `docs/ROADMAP.md` D9). On one Colab T4
the same steps take about 630 hours (estimate, `[CONFIRM]` under Q7), which
is where the alpha now finishes (D12, `docs/ROADMAP.md`, "Moving the
alpha"). Its weights were trained on Kaggle, so they stay internal.

### 6.2 Free tiers

**Terms of use decide which free tier we can use** (owner decision D9,
2026-12-09):

- **Kaggle:** its Terms of Use say "You will only use the Services for your
  own internal, personal, non-commercial use, and not on behalf of or for the
  benefit of any third party" (https://www.kaggle.com/terms, quoted by the
  owner; the page needs JavaScript and was not re-fetched here). Training
  Saqr Tech's models is company use, so Kaggle is out. Its rows below are
  reference only.
- **Colab:** its Additional Terms (https://research.google.com/colaboratory/tos_v6.html,
  last modified 2026-08-13, read 2026-12-09) have no non-commercial clause.
  They forbid sharing account access, using someone else's account, and
  selling or renting access.
- **Colab FAQ** (https://research.google.com/colaboratory/faq.html, read
  2026-12-09): using several accounts to get around limits is disallowed;
  the free tier "prioritizes users who are actively programming in a
  notebook", and disallows SSH shells, remote desktops and distributed
  computing workers. It does not publish GPU types, usage limits or idle
  timeouts.

| Service | Free limits | After the free tier | Source |
| --- | --- | --- | --- |
| Kaggle GPU (reference only) | T4 x2 (the P100 was retired 2026-09-15); about 30 hours a week, "sometimes higher"; 12-hour sessions; 20 GB kept in `/kaggle/working`; 4 CPU cores and 29 GB RAM | No paid tier. Colab Pro and Pro+ link for 15 or 30 extra hours a week (experimental) | https://www.kaggle.com/docs/efficient-gpu-usage, https://www.kaggle.com/discussions/product-announcements/735239, https://www.kaggle.com/docs/notebooks |
| Kaggle TPU (reference only) | v5e-8 (v3-8 being phased out); 20 hours a week; 9-hour sessions; 96 cores, 330 GB RAM | none | https://www.kaggle.com/docs/tpu, https://www.kaggle.com/product-announcements/607202 |
| Colab free | GPU type, weekly hours, RAM and idle timeout are not published (`[CONFIRM]` by measuring); sessions at most 12 hours | Pro and Pro+ prices could not be verified (section 9) | https://research.google.com/colaboratory/faq.html |
| TPU Research Cloud | Free Cloud TPU quota for projects it admits, on a rolling basis. You pay for the host VMs and storage. In return you must share the research and acknowledge TRC. Our status: not available; the application was sent on 2026-05-24 and has had no reply | GCP prices below. Google's native spend caps do not cover Compute Engine, Cloud TPU or Cloud Storage; a hard cap needs a budget that disables billing (`docs/ROADMAP.md`, v0.0). Our cap is $1 a month (D11). Cloud Storage: about $0.02 per GiB-month (Standard, us-central1), 5 GB-months free, $0.12 per GiB sent to the internet, inbound free (read 2026-12-09) | https://sites.research.google/trc/about/, https://sites.research.google/trc/faq/, https://cloud.google.com/billing/docs/how-to/budgets-spend-caps, https://cloud.google.com/storage/pricing |
| Hugging Face Hub | 100 GB private storage; best-effort public storage; 500 GB per file | PRO $9 a month: 1 TB private, up to 10 TB public. Extra private storage $18 per TB a month | https://huggingface.co/docs/hub/storage-limits, https://huggingface.co/pricing |
| HF ZeroGPU | 5 minutes a day on a free account, Gradio Spaces only | PRO 40 minutes a day | https://huggingface.co/docs/hub/spaces-zerogpu |
| trackio | Free, MIT, local SQLite. Optional dashboard on a free HF Space. Same API as wandb | none | https://github.com/gradio-app/trackio |
| Weights & Biases | Free: 5 GB a month | Pro from $60 a month | https://wandb.ai/site/pricing |
| GitHub Actions | GitHub Free includes $12 a month of compute and 500 MB of storage | | https://docs.github.com/en/billing/reference/product-usage-included |
| Blacksmith CI | 3,000 2-vCPU minutes a month per organisation | $0.004 a minute (Ubuntu x64) | https://www.blacksmith.sh/pricing, https://docs.blacksmith.sh/blacksmith-runners/overview |

Storage fits the free tier. 20B tokens stored as `uint16` take 40 GB, and the
Hub caps private storage at 100 GB. Model files for a 506.5M model take about
1 GB each, and a full optimizer state about 7 GB (`alpha/PROVENANCE.md`).

### 6.3 Paid, for reference only

Rented compute is not planned: the owner chose Google Colab plus TPU
Research Cloud on 2026-12-09 (`docs/ROADMAP.md`, D6).

On-demand list prices, checked 2026-12-09:

| Provider | Price | Source |
| --- | --- | --- |
| Google Cloud TPU v5e | $1.20 per chip-hour (us-central1); DWS Flex-start $0.60 | https://cloud.google.com/tpu/pricing |
| RunPod | H100 SXM $4.39/h, H100 PCIe $2.89/h, A100 SXM $2.19/h | https://www.runpod.io/pricing |
| Lambda | H100 $4.59/h, A100 80 GB $3.19/h | https://lambda.ai/pricing |
| Vast.ai | H100 SXM median $3.40/h, A100 SXM4 median $1.04/h (marketplace; prices move) | https://vast.ai/pricing |
| Modal | H100 about $4.29/h, with $30 a month of free credits | https://modal.com/pricing |

**Rough cost of a v1 run.** This is an estimate, not a measurement:

- 20B tokens on 506.5M parameters is 6 x 5.07e8 x 2e10 = 6.1e19 FLOPs.
- One H100 SXM peaks at about 989 TFLOPS dense bf16. Assume 40% utilisation:
  about 42 H100-hours.
- At $2.89 to $4.59 an hour, **$120 to $195**.
- Measure real throughput on one rented hour before committing.

The same run at the measured Kaggle T4 x2 rate of 15.2M tokens per hour takes
about 1,300 hours (reference only). On one Colab T4, at about 7.6M tokens per
hour (estimate), about 2,630 hours.

## 7. Saqr Tech repositories this pipeline connects to

| Repository | What it is | What Zaki needs from it, or it from Zaki |
| --- | --- | --- |
| SaqrCorp/Zaki-Chat | Flutter app (a fork of Pocket LLM, `vendor/pocket_llm`) that runs GGUF models on the device with `llama_cpp_dart` 0.2.2, plus an Expo preview and an Express API | `GET /zaki/models` (`artifacts/api-server/src/routes/zaki.ts`) lists `saqrcorp/zaki*` Hub repositories with a GGUF and prefers `Q4_K_M`; without one, a model is "planned". Prompt formats: `chatml` and `gemma3` only (`lib/core/utils/llm_prompt_utils.dart`), stop on `<\|im_end\|>`. Context 1,024 on mobile, 2,048 on desktop. It holds a placeholder `SaqrCorp/Zaki-1B-Alpha` ("1.18 GB GGUF"). Last code change 2026-09-03 |
| SaqrCorp/Wasl | Saqr Tech's chat platform | `MODEL_FAMILIES` includes `zaki` (`packages/core/src/contracts.ts`). `router/modelLines.ts` reads the size from the name. There is no Zaki line in the hidden prompt yet. `notebooks/wasl_relay.py` serves models with vLLM (`--dtype half`) or transformers. The example config's Zaki entry (32,768 context, vision) is a placeholder and does not match the model |
| SaqrCorp/twlm-playground | Desktop app for local evaluation | The model-id check is `^twlm-` (`src-tauri/src/models/store.rs:82`, test at :317 rejects `zaki-z1-1b`). `runtime/private/twlm.py` says it has "the same layout as zaki.py in the Zaki repo" |
| SaqrCorp/twlm-model-dev | TWLM training code | The modules listed in `docs/ARCHITECTURE.md`, section 3 |

## 8. What this means for the plan

1. **Measure before changing anything.** The alpha has no held-out
   measurement. Its training loss is suspect (`alpha/PROVENANCE.md`,
   finding 2).
2. **Arabic is the lever.** Add Arabic web text and a tokenizer that is good
   at Arabic.
3. **The v1 run depends on TRC.** One free Colab T4 needs more than a year
   for 13B tokens. The plan is Colab for small jobs plus TRC for pretraining
   (D6, D9); rented GPUs are not planned. TRC is not available (application
   sent 2026-05-24, no reply), so the v1 run is blocked until a grant arrives
   and free Colab is the only compute.
4. **Load without custom code.** Each consumer needs a model that loads with
   stock tools: lighteval, vLLM in Wasl, llama.cpp in Zaki-Chat. v1 uses the
   Qwen3 layout (D4).

## 9. Not verified

- Colab Pro, Pro+ and pay-as-you-go prices: the signup page needs sign-in.
- Colab free tier: GPU type (one T4 assumed), weekly GPU hours, system RAM,
  CPU count and idle timeout. Google does not publish them.
- Kaggle's Terms of Use text: quoted by the owner on 2026-12-09; the page
  needs JavaScript and was not re-fetched here.
- Whether DeepSpeed loads the alpha's 2-rank ZeRO-2 optimizer state on 1 rank.
- Cloud Run functions' free tier, which the disable-billing function runs on.
- Kaggle (reference only):
  - whether the weekly 30-hour quota is unchanged for T4 x2 (the docs still
    say P100);
  - the idle timeout (20 or 60 minutes, depending on the page);
  - TPU v5e-8 memory;
  - scratch disk size.
- TRC grant sizes, and whether TRC will answer the 2026-05-24 application.
- Arabic fertility of the Gemma 3 and SmolLM2 tokenizers; the token count of
  Arabic Wikipedia.
- Where in the Falcon-H1 card the third-party Qwen3 numbers sit.
- The batch size of the alpha run: 65,536 tokens per step is inferred from
  `train_tpu.py`, not recorded in the run state.
- The Arabic contamination points in section 5.5 are our inference.
