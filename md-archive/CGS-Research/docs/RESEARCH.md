# Related work

Status: reading list and notes, written 2026-12-09 and updated the same day for
the plan in [CGS_CONTEXT.md](../CGS_CONTEXT.md); §13 added the same day by the
second literature pass. Every arXiv entry was checked
against the arXiv API and its abstract page on that date; every other link was
opened and returned HTTP 200. "What it shows" restates the paper's own abstract
or page, or CGS_CONTEXT.md where it says so; it is reported, not a result Saqr
Tech has reproduced. "Bearing on CGS" names the question from
[VISION.md](VISION.md) §3 and the stage of [ROADMAP.md](ROADMAP.md) it informs.
Work marked "not scheduled" informs no planned run.

Recent architecture and training work (2024 to 2026-12-09), the checked sources
for GatedDeltaNet-2, Mamba-3 and gated attention, and proposed ablations are in
[literature.md](literature.md).

Entries are grouped by topic. A paper appears once, under the topic it informs
most.

## 1. State-space models and hybrids

The report names state-space models as the CGS backbone
([report](https://saqrtech.sqr.workers.dev/en/research/sidra-cgs-report/)).

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [S4, Gu et al. 2021](https://arxiv.org/abs/2111.00396) | Structured state-space layers model long sequences efficiently. | Background for the backbone. |
| [Mamba, Gu and Dao 2023](https://arxiv.org/abs/2312.00752) | Selective state spaces with input-dependent parameters; linear-time sequence modelling that matches transformers of similar size on language modelling in the paper's tests. | Candidate backbone. the throughput benchmark checks whether its kernels run on the available GPUs; the v6.0 backbone trains it. |
| [Mamba-2, Dao and Gu 2024](https://arxiv.org/abs/2405.21060) | Links state-space models and attention through structured matrices; a faster layer. | Alternative backbone if Mamba kernels fail on T4 (the throughput benchmark). |
| [Jamba, Lieber et al. 2024](https://arxiv.org/abs/2403.19887) | A hybrid that interleaves transformer and Mamba layers with mixture-of-experts. | Evidence that hybrids are practical; informs the backbone swap (ablation 5). |
| [Waleffe et al. 2024](https://arxiv.org/abs/2406.07887) | At 8B parameters on the same data, pure Mamba and Mamba-2 lag transformers on copying and in-context learning tasks (5-shot MMLU, Phonebook); a hybrid with 43% Mamba-2, 7% attention and 50% MLP layers exceeds the transformer on all 12 standard tasks they evaluated. | Q3. The strongest reason to test a hybrid in the backbone swap (ablation 5) before committing to a pure SSM. |
| [Jelassi et al. 2024](https://arxiv.org/abs/2402.01032) | Proves a two-layer transformer can copy strings of exponential length while models with a fixed-size state cannot; finds the same gap in practice. | Q3. A fixed state cannot hold arbitrary new facts verbatim, which is one argument for a memory outside the state (Q5). |
| [state-spaces/mamba repository](https://github.com/state-spaces/mamba) | Reference code and pretrained checkpoints (including mamba-130m). The CUDA build is opt-in (`MAMBA_KEEP_CUDA_BUILD=TRUE`) and needs an NVIDIA GPU with CUDA 11.6 or later. The README advises keeping parameters in fp32 with mixed precision because SSMs are sensitive to it. | the throughput benchmark, the v6.0 backbone, and the reference model in [EVAL.md](EVAL.md) §7.3. Whether the kernels build and run on a T4 is answered by the throughput benchmark ([ROADMAP.md](ROADMAP.md) §3). |
| [MAD, Poli et al. 2024](https://arxiv.org/abs/2403.17844) | Small synthetic token tasks (compression, recall and others) act as capability unit tests; across more than 500 models from 70M to 7B, MAD synthetics "correlate with compute-optimal perplexity". | Q1 and Q3. The synthetic rung of the CPU ladder ([EVAL.md](EVAL.md) §2.1). |
| [Gated DeltaNet, Yang et al. 2024](https://arxiv.org/abs/2412.06464) | Gating allows fast memory erasure and the delta rule allows targeted updates; combined, the gated delta rule surpasses Mamba2 and DeltaNet on language modelling, in-context retrieval and long-context tests. | Q3. Ablation 2 (a delta-rule Hebbian update) and ablation 5 (backbone swap), [ROADMAP.md](ROADMAP.md) §6. |

## 2. Test-time training and adaptation

The report proposes "test-time adaptation that records new facts without
rewriting the model's general reasoning".

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [Sun et al. 2019, TTT](https://arxiv.org/abs/1909.13231) | Updating a model on each test input with a self-supervised task improves robustness under distribution shift. | Origin of the idea. |
| [Tent, Wang et al. 2020](https://arxiv.org/abs/2006.10726) | Adapting only normalisation parameters at test time by minimising prediction entropy. | Shows a small, bounded set of parameters can adapt; a design option for a test-time update comparison (not scheduled). |
| [TTT layers, Sun et al. 2024](https://arxiv.org/abs/2407.04620) | Makes the hidden state a small model trained by a self-supervised step on the test sequence; at 125M to 1.3B parameters, TTT-Linear and TTT-MLP keep reducing perplexity with more context while Mamba does not past 16k tokens. | Q5 and Q4. The closest published mechanism to "records new facts at inference"; one arm of a test-time update comparison (not scheduled). Note it learns within a sequence, not across sessions. |
| [Titans, Behrouz et al. 2024](https://arxiv.org/abs/2501.00663) | A neural long-term memory module that learns to memorise at test time beside attention; reported to scale past 2M tokens on needle-in-a-haystack. | Q5 and Q4. A design to compare against in a memory comparison (not scheduled). |

## 3. Retrieval and external memory

The report proposes "a persistent memory layer that lives outside the core
weights".

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [kNN-LM, Khandelwal et al. 2019](https://arxiv.org/abs/1911.00172) | Interpolating a language model with a nearest-neighbour lookup over stored hidden states lowers perplexity without retraining. | Q5. The simplest non-parametric memory; baseline arm in a memory comparison (not scheduled). |
| [REALM, Guu et al. 2020](https://arxiv.org/abs/2002.08909) | Pretraining with a learned retriever over a document corpus. | Background for retrieval trained end to end. |
| [RAG, Lewis et al. 2020](https://arxiv.org/abs/2005.11401) | Generation conditioned on retrieved passages from a dense index. | Q5. Retrieval is the default way to add facts without training; a memory comparison (not scheduled) must beat or match it. |
| [RETRO, Borgeaud et al. 2021](https://arxiv.org/abs/2112.04426) | Retrieval from a very large token database lets a smaller model match larger ones on language modelling. | Q5. Evidence that memory can stand in for parameters. |
| [Atlas, Izacard et al. 2022](https://arxiv.org/abs/2208.03299) | A retrieval-augmented model that learns knowledge tasks from few examples. | Q5. |
| [Memorizing Transformers, Wu et al. 2022](https://arxiv.org/abs/2203.08913) | A kNN lookup into a non-differentiable memory of past (key, value) pairs lets a model "read and memorize new data at inference time". | Q5. Close to the report's wording; an arm of a memory comparison (not scheduled). |
| [Product-key memory, Lample et al. 2019](https://arxiv.org/abs/1907.05242) | A large key-value layer searched with product keys adds capacity at small compute cost. | Q5. The mechanism behind a memory comparison (not scheduled). |
| [Memory Layers at Scale, Berges et al. 2024](https://arxiv.org/abs/2412.09764) | Trainable key-value memory layers add parameters without adding FLOPs; models with them beat dense models with more than twice the compute, with the largest gains on factual tasks. | Q5. The main reason a memory comparison (not scheduled) compares at matched FLOPs. |
| [MemGPT, Packer et al. 2023](https://arxiv.org/abs/2310.08560) | An agent that pages information between the context window and external storage. | Q4. A system-level alternative; not a model change. |
| [Neural Turing Machines, Graves et al. 2014](https://arxiv.org/abs/1410.5401) | A network coupled to an addressable memory, trained end to end. | Background. |
| [End-to-end memory networks, Sukhbaatar et al. 2015](https://arxiv.org/abs/1503.08895) | Multiple attention hops over an external memory. | Background. |
| [ROME, Meng et al. 2022](https://arxiv.org/abs/2202.05262) | Locates and edits single factual associations in a transformer's weights. | Q5. An in-weights editing baseline for a test-time update comparison (not scheduled). |
| [MEMIT, Meng et al. 2022](https://arxiv.org/abs/2210.07229) | Edits thousands of facts at once in weights. | Q5. Shows how edits interact at scale. |

## 4. Compressing context into memory

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [Compressive Transformer, Rae et al. 2019](https://arxiv.org/abs/1911.05507) | Old activations are compressed into a secondary memory instead of discarded. | Q4. Design for the memory-cost tests. |
| [Recurrent Memory Transformer, Bulatov et al. 2022](https://arxiv.org/abs/2207.06881) | Memory tokens carried between segments. | Q4, the memory-cost tests. |
| [Gist tokens, Mu et al. 2023](https://arxiv.org/abs/2304.08467) | Prompts compressed into a few learned tokens that can be cached. | Q4, the memory-cost tests. |
| [AutoCompressors, Chevalier et al. 2023](https://arxiv.org/abs/2305.14788) | Long documents compressed into summary vectors that later segments read. | Q4, the memory-cost tests. |
| [ICAE, Ge et al. 2023](https://arxiv.org/abs/2307.06945) | An autoencoder that compresses context into memory slots for a frozen model. | Q4. Closest to "a session written into memory slots" in the memory-cost tests. |
| [LLMLingua, Jiang et al. 2023](https://arxiv.org/abs/2310.05736) and [LongLLMLingua](https://arxiv.org/abs/2310.06839) | Prompt compression by dropping low-information tokens. | Q4. A cheap baseline for the memory-cost tests. |
| [RECOMP, Xu et al. 2023](https://arxiv.org/abs/2310.04408) | Retrieved documents compressed into short summaries before use. | Q4. |

## 5. Long context

The report contrasts memory with long context on cost. These are the long-context
baselines and the tests for them.

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [Transformer-XL, Dai et al. 2019](https://arxiv.org/abs/1901.02860) | Segment-level recurrence for context beyond a fixed window. | Background. |
| [Longformer, Beltagy et al. 2020](https://arxiv.org/abs/2004.05150) | Sparse attention patterns for long documents. | Background. |
| [RoPE, Su et al. 2021](https://arxiv.org/abs/2104.09864) | Rotary position embeddings. | Position scheme for the transformer baseline (the transformer baseline). |
| [ALiBi, Press et al. 2021](https://arxiv.org/abs/2108.12409) | Linear attention biases that let models run on longer inputs than they trained on. | Alternative for the transformer baseline. |
| [Position Interpolation, Chen et al. 2023](https://arxiv.org/abs/2306.15595) and [YaRN, Peng et al. 2023](https://arxiv.org/abs/2309.00071) | Extending RoPE context windows with little fine-tuning. | Q4. Cheap long-context baselines. |
| [StreamingLLM, Xiao et al. 2023](https://arxiv.org/abs/2309.17453) | Keeping a few initial "attention sink" tokens lets a model stream past its window. | Q4. |
| [Lost in the Middle, Liu et al. 2023](https://arxiv.org/abs/2307.03172) | Models use information at the start and end of a long context better than in the middle. | Q4. A cost of long context that memory might avoid; the memory-cost tests measure position effects. |
| [RULER, Hsieh et al. 2024](https://arxiv.org/abs/2404.06654) | Synthetic long-context tests beyond needle-in-a-haystack; most of 17 models fall off sharply as length grows. | Template for the Arabic long-context tests in [EVAL.md](EVAL.md) §6. |
| [FlashAttention, Dao et al. 2022](https://arxiv.org/abs/2205.14135) | IO-aware exact attention. | Affects the transformer baseline's cost on T4 (the throughput benchmark). |
| [Infini-attention, Munkhdalai et al. 2024](https://arxiv.org/abs/2404.07143) | Compressive memory inside attention for unbounded inputs with bounded memory. | Q5 and Q4. |
| [Ring Attention, Liu et al. 2023](https://arxiv.org/abs/2310.01889) | Context split across devices. | Out of reach on the budget; listed so the gap is known. |

## 6. Mixture of experts

Mixture-of-experts work lives in the sibling repository
[SaqrCorp/D-MoE-Research](https://github.com/SaqrCorp/D-MoE-Research) (private).
This plan does not expand its name or restate its scope. A D-MoE model built on
Sidra or CGS is always closed, like them. CGS borrows from it only
where routing and memory meet: product-key memories and expert retrieval use the
same lookup.

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [Shazeer et al. 2017](https://arxiv.org/abs/1701.06538) | Sparsely gated mixture-of-experts layers. | Background. |
| [GShard, Lepikhin et al. 2020](https://arxiv.org/abs/2006.16668) | Sharded MoE at scale. | Background. |
| [Switch Transformer, Fedus et al. 2021](https://arxiv.org/abs/2101.03961) | Top-1 routing. | Background. |
| [ST-MoE, Zoph et al. 2022](https://arxiv.org/abs/2202.08906) | Stable training recipes for MoE. | Background. |
| [Expert Choice, Zhou et al. 2022](https://arxiv.org/abs/2202.09368) | Experts choose tokens. | Background. |
| [Mixtral, Jiang et al. 2024](https://arxiv.org/abs/2401.04088) | An open sparse MoE model. | Background. |
| [DeepSeekMoE, Dai et al. 2024](https://arxiv.org/abs/2401.06066) | Fine-grained and shared experts. | Background. |
| [OLMoE, Muennighoff et al. 2024](https://arxiv.org/abs/2409.02060) | A fully open MoE with data and code. | Reference for reporting. |
| [MegaBlocks, Gale et al. 2022](https://arxiv.org/abs/2211.15841) | Block-sparse kernels for MoE training. | Background. |
| [PEER, He 2024](https://arxiv.org/abs/2407.04153) | Product-key retrieval over more than a million tiny experts beats dense layers and coarse MoE on the compute trade-off. | Q5. The meeting point of memory layers and MoE; relevant to a memory comparison (not scheduled). |

## 7. Continual learning and forgetting

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [EWC, Kirkpatrick et al. 2016](https://arxiv.org/abs/1612.00796) | Penalising change to weights important for earlier tasks reduces forgetting. | Q5. A regulariser arm in a test-time update comparison (not scheduled). |
| [Continual learning survey, Wang et al. 2023](https://arxiv.org/abs/2302.00487) | Survey of methods and settings. | Terms and taxonomy for the write-up. |
| [Luo et al. 2023](https://arxiv.org/abs/2308.08747) | Catastrophic forgetting during continual instruction tuning in models from 1B to 7B parameters. | Q5. Forgetting is the expected failure of naive updates; a test-time update comparison (not scheduled) measures it. |
| [Ibrahim et al. 2024](https://arxiv.org/abs/2403.08763) | Learning-rate re-warming, re-decaying and replay match full retraining when continuing pretraining. | Q5. The fair "just keep training" baseline for a test-time update comparison (not scheduled). |
| [CKL, Jang et al. 2021](https://arxiv.org/abs/2110.03215) | A benchmark for keeping, updating and acquiring knowledge; finds parameter expansion necessary to do both. | Q5. Supports keeping new knowledge out of the core weights, as the Hebbian memory does. Method template for the knowledge-injection tests. |
| [TemporalWiki, Jang et al. 2022](https://arxiv.org/abs/2204.14211) | Benchmark from consecutive Wikipedia snapshots; training on the diff matches training on the full snapshot at about 12 times less compute. | Q5. Template for the time-split held-out set (the data pipeline). |
| [StreamingQA, Liška et al. 2022](https://arxiv.org/abs/2205.11388) | Questions over 14 years of dated news; parametric models can be updated without full retraining; retrieval adapts fast but an outdated base model under-performs. | Q5. Shows memory and weights each fail differently. |

## 8. Calibration and knowing what it does not know

The report proposes "calibration measures that flag queries outside the model's
learned knowledge". `brand/SAQR_TECH.md` §3 states "Our models state what they do
not know." No planned module carries calibration; the sources below inform the
measurements in [EVAL.md](EVAL.md) §5.

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [Guo et al. 2017](https://arxiv.org/abs/1706.04599) | Modern networks are miscalibrated; temperature scaling fixes much of it. Measures it with expected calibration error (ECE). | Calibration ([EVAL.md](EVAL.md) §5). ECE and temperature scaling in the calibration tests. |
| [Kadavath et al. 2022](https://arxiv.org/abs/2207.05221) | Models can be trained to predict P(IK), the probability they know the answer; it partly generalises across tasks and is less calibrated on new tasks. | Calibration ([EVAL.md](EVAL.md) §5). The P(IK) head arm of the calibration tests. |
| [SelfCheckGPT, Manakul et al. 2023](https://arxiv.org/abs/2303.08896) | Disagreement among sampled answers flags hallucination without outside data. | Calibration ([EVAL.md](EVAL.md) §5). A sampling baseline for the calibration tests. |
| [Semantic uncertainty, Kuhn et al. 2023](https://arxiv.org/abs/2302.09664) | Entropy over meanings, not strings, predicts errors better. | Calibration ([EVAL.md](EVAL.md) §5). Needs Arabic paraphrase clustering, untested at small scale (hypothesis). |

## 9. Ideas in earlier CGS documents

Earlier CGS documents, including the archived notes in SaqrCorp/Wasl
`docs/archive/sidra/` ([lineage.md](lineage.md) §5), propose these mechanisms.
Curiosity is a v6.0 module; the others are not scheduled
([ARCHITECTURE.md](ARCHITECTURE.md) §5, [ROADMAP.md](ROADMAP.md) §7.2).

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [Rao and Ballard 1999](https://doi.org/10.1038/4580) | Predictive coding as a model of visual cortex: higher levels predict lower-level activity and pass forward the error. | The archive proposes a predictive-coding loss. Not scheduled. |
| [Forward-Forward, Hinton 2022](https://arxiv.org/abs/2212.13345) | Training with two forward passes, positive and negative data, and a per-layer goodness objective; shown on small problems. | The archive proposes a Forward-Forward fast-path layer. Not scheduled. |
| [Scratchpads, Nye et al. 2021](https://arxiv.org/abs/2112.00114) | Writing intermediate steps improves multi-step computation. | Archive's scratchpad. Not scheduled. |
| [Self-Refine, Madaan et al. 2023](https://arxiv.org/abs/2303.17651) | A model critiques and revises its own output. | Archive's critic. Not scheduled. |
| [Toolformer, Schick et al. 2023](https://arxiv.org/abs/2302.04761) | A model learns when to call tools from self-labelled data. | Archive's tool ports; tool-calling tokens are not scheduled ([ARCHITECTURE.md](ARCHITECTURE.md) §5). |
| [Curiosity, Pathak et al. 2017](https://arxiv.org/abs/1705.05363) | Prediction error as an intrinsic reward for exploration in reinforcement learning. | The v6.0 curiosity module is a prediction-error signal of this kind ([contracts/curiosity.md](contracts/curiosity.md)). |

## 10. Data, tokenisation and scaling

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [Kaplan et al. 2020](https://arxiv.org/abs/2001.08361) | Loss follows power laws in parameters, data and compute; gives C ≈ 6ND. | The cost cross-check in [ROADMAP.md](ROADMAP.md) §1.4. |
| [Chinchilla, Hoffmann et al. 2022](https://arxiv.org/abs/2203.15556) | Compute-optimal training uses about 20 tokens per parameter. | Background for token budgets; the plan sets budgets by the baseline race instead ([ROADMAP.md](ROADMAP.md) §4). |
| [Pythia, Biderman et al. 2023](https://arxiv.org/abs/2304.01373) | 16 models from 70M to 12B trained on public data in the same order, with checkpoints. | pythia-160m is a same-settings reference model ([EVAL.md](EVAL.md) §7.3). |
| [OLMo, Groeneveld et al. 2024](https://arxiv.org/abs/2402.00838) | Open model with data, code and logs. | Reporting standard for method sections. |
| [FineWeb, Penedo et al. 2024](https://arxiv.org/abs/2406.17557) | A large filtered English web corpus and its ablations; FineWeb-Edu filters for educational text. | English pretraining data (the data pipeline). Licence ODC-By. |
| [FineWeb2, Penedo et al. 2025](https://arxiv.org/abs/2506.20920) | The same pipeline adapted per language. | Arabic pretraining data (the data pipeline). Configs include `arb_Arab`, `arz_Arab`, `ary_Arab`, `apc_Arab`, `acm_Arab`. Licence ODC-By. |
| [Lee et al. 2021, deduplication](https://arxiv.org/abs/2107.06499) | Deduplicating training data reduces memorisation and train-test overlap. | the data pipeline deduplication step. |
| [fastText, Joulin et al. 2016](https://arxiv.org/abs/1607.01759) | Fast linear text classifiers. | Language ID and filtering in the data pipeline. |
| [SentencePiece, Kudo and Richardson 2018](https://arxiv.org/abs/1808.06226) | Language-independent subword tokeniser training. | Tokeniser for the tokeniser axis. |
| [BPE, Sennrich et al. 2015](https://arxiv.org/abs/1508.07909) | Byte-pair encoding for subwords. | Tokeniser baseline. |
| [Rust et al. 2020](https://arxiv.org/abs/2012.15613) | Tokeniser quality explains much of the gap between multilingual and monolingual models; introduces fertility measures. | the tokeniser axis metric. |
| [Petrov et al. 2023](https://arxiv.org/abs/2305.15425) | The same text can take up to 15 times more tokens in one language than another, even with multilingual tokenisers. | the tokeniser axis. A tokeniser that splits Arabic finely costs Arabic users context and compute. |
| [AraToken, Kashirskiy et al. 2025](https://arxiv.org/abs/2512.18399) | A SentencePiece Unigram tokeniser with Arabic normalisation (Alif variants, diacritics, Arabic-Indic numerals) gives 18% lower fertility, 1.199 against 1.35 tokens per word, than unnormalised baselines. | Q6. The baseline Arabic tokeniser for round 2 of the race ([ROADMAP.md](ROADMAP.md) §4). |
| [H-Net, Hwang et al. 2025](https://arxiv.org/abs/2507.07955) | A dynamic chunking mechanism learned end to end replaces tokenisation; at matched compute and data, a one-stage byte-level H-Net beats a strong BPE transformer. | Q6. The byte-level arm of the tokeniser axis ([ROADMAP.md](ROADMAP.md) §7.1), compared in bits per byte. |
| [Cartesia, "From Tokens to Bytes I", 2026-10-28](https://www.cartesia.ai/blog/from-tokens-to-bytes-part-1) | Reports a 1.28 times compute multiplier on validation bits per byte and about 2.06 times on downstream tasks for H-Net-style models. CGS_CONTEXT.md §8 adds, from the same post, that Arabic compresses less under H-Net than BPE (ratio about 0.64) with only 0.33% Arabic in the BPE data, and that the results are not independently reproduced. | Q6. Reported only; a reason to test Arabic separately. |
| [QLoRA, Dettmers et al. 2023](https://arxiv.org/abs/2305.14314) | Fine-tuning quantised models with low-rank adapters on one GPU. | Adapter arm of a test-time update comparison (not scheduled). |

## 11. Arabic and English evaluation

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [ArabicMMLU, Koto et al. 2024](https://arxiv.org/abs/2402.12840) | 40 tasks and 14,575 multiple-choice questions from school exams across North Africa, the Levant and the Gulf. | [EVAL.md](EVAL.md) §7.1. Dataset licence CC BY-NC 4.0: run internally, kept out of public reports (decision 3, 2026-12-09). |
| [AceGPT and ACVA, Huang et al. 2023](https://arxiv.org/abs/2309.12053) | An Arabic-localised model and a cultural values benchmark. | Reference only. |
| [Jais, Sengupta et al. 2023](https://arxiv.org/abs/2308.16149) | An Arabic-English bilingual model and its evaluation. | Reference for bilingual data mixes. |
| [ALLaM, Bari et al. 2024](https://arxiv.org/abs/2407.15390) | Adding Arabic through vocabulary expansion and mixed pretraining without forgetting English. | Q5. Language addition as a forgetting case. |
| [Belebele, Bandarkar et al. 2023](https://arxiv.org/abs/2308.16884) | Parallel reading comprehension in 122 language variants, including Arabic dialects. | [EVAL.md](EVAL.md) §7.1. CC BY-SA 4.0. |
| [EXAMS, Hardalov et al. 2020](https://arxiv.org/abs/2011.03080) | Multilingual high-school exam questions. | [EVAL.md](EVAL.md) §7.1. |
| [AraTrust, Alghamdi et al. 2024](https://arxiv.org/abs/2403.09017) | 522 human-written Arabic multiple-choice questions on truthfulness, ethics and safety. | Calibration and [EVAL.md](EVAL.md) §7.1. MIT. |
| [CamelEval, Qian et al. 2024](https://arxiv.org/abs/2409.12623) | Introduces an Arabic-English model and a benchmark; names limits of the Open Arabic LLM Leaderboard. | Why own evaluations are needed beside OALL. |
| [AlGhafa, Almazrouei et al. 2023](https://aclanthology.org/2023.arabicnlp-1.21/) | Arabic multiple-choice evaluation tasks. | Part of the OALL v2 suite. |
| [OALL v1](https://huggingface.co/blog/leaderboard-arabic) | The Open Arabic LLM Leaderboard; lighteval with normalised log-likelihood accuracy. Submissions require a public model with an open licence. | Sidra and CGS are never submitted; we run its tasks ourselves (decision 2, 2026-12-09). |
| [OALL v2](https://huggingface.co/blog/leaderboard-arabic-v2) (2025-02-10) | Keeps AlGhafa native, EXAMS and Belebele; adds ArabicMMLU, MMLU-HT, MadinahQA, AraTrust and ALRAGE (judged by Qwen2.5-72B-Instruct); removes machine-translated and saturated tasks; uses chat templates when present. | The task list run locally in [EVAL.md](EVAL.md) §7.1. [Leaderboard space](https://huggingface.co/spaces/OALL/Open-Arabic-LLM-Leaderboard). |
| [MMLU, Hendrycks et al. 2020](https://arxiv.org/abs/2009.03300), [ARC, Clark et al. 2018](https://arxiv.org/abs/1803.05457), [GSM8K, Cobbe et al. 2021](https://arxiv.org/abs/2110.14168) | Standard English knowledge, reasoning and arithmetic tests. | English sanity checks ([EVAL.md](EVAL.md) §7.2). HellaSwag is not used (decision 22). |
| [Sainz et al. 2023](https://arxiv.org/abs/2310.18018) | Training on a benchmark's test split inflates scores and the extent is hard to measure. | Contamination checks ([EVAL.md](EVAL.md) §8). |
| [lighteval](https://github.com/huggingface/lighteval), [lm-evaluation-harness](https://github.com/EleutherAI/lm-evaluation-harness) | The evaluation tools OALL and most papers use. | Pinned versions in [EVAL.md](EVAL.md) §9. |

## 12. Baselines and optimisers

| Work | What it shows | Bearing on CGS |
|---|---|---|
| [llm.c, discussion #481](https://github.com/karpathy/llm.c/discussions/481) | Reproduces GPT-2 124M on 10B FineWeb tokens, reaching about 3.28 validation loss. | Q4. The plain transformer baseline ([ROADMAP.md](ROADMAP.md) §4). |
| [modded-nanogpt](https://github.com/KellerJordan/modded-nanogpt) | Speedrun records for reaching 3.28 FineWeb validation loss with GPT-2 124M on 8×H100, in under 330M tokens against llm.c's 10B (rotary embeddings, QK-norm, ReLU², Muon). | Q4. The tuned baseline; beating it is the claim of record. |
| [SmolLM2, Ben Allal et al. 2025](https://arxiv.org/abs/2502.02737) | A 1.7B model overtrained on about 11 trillion tokens in several stages. | Q4. Shows why SmolLM-class budgets are out of reach, so the race uses GPT-2 124M. |
| [Muon is Scalable, Liu et al. 2025](https://arxiv.org/abs/2502.16982) | With weight decay and per-parameter update scaling, Muon reaches about 2 times the compute efficiency of AdamW in compute-optimal training. | The optimiser axis, after AdamW is tuned ([ROADMAP.md](ROADMAP.md) §7.1). |
| [Fantastic Pretraining Optimizers, Wen et al. 2025](https://arxiv.org/abs/2509.02046) | Ten optimisers at 0.1B to 1.2B parameters: claimed 1.4 to 2 times speedups shrink under equal tuning; the speedup of matrix-based optimisers such as Muon falls from 1.4 times over AdamW at 0.1B to 1.1 times at 1.2B (CGS_CONTEXT.md §8 gives about 1.3 times at 0.1B; the abstract says 1.4). | Q4. Why both baselines are tuned before any speedup is claimed. |
| [ASIDE, Zverev et al. 2025](https://arxiv.org/abs/2503.10566) (ICLR 2026, arXiv v4) | Rotating data-token embeddings by 90° separates instructions from data with no new parameters, without performance loss, and improves robustness to prompt injection. Applied before SFT. Tested only on models of 7B and up, single-turn. Its SFT data, `mylesgoose/alpaca-cleaned-gpt4-turbo`, is GPT-4-turbo output, so only the method is reusable (decision 6). [Code](https://github.com/egozverev/aside) is Apache-2.0 (verified 2026-12-09). | Q3. Ablation 4 and the SFT candidate ([ROADMAP.md](ROADMAP.md) §6 and §8). Also bears on tool outputs in Wasl. |

## 13. Evidence on the v6.0 modules and on how they are tested

Added 2026-12-09 by the second literature pass, after the first v6.0 CPU ladder
([V6.md](V6.md) §3). Each source was opened on that date (abstract page and HTML
full text). The full set, with numbers, is in [literature.md](literature.md) §16;
these are the sources that most change a test. The tests they imply are P7 to P16
([ROADMAP.md](ROADMAP.md) §6.1.1); decisions 25 to 29 accepted most of them
(§11.4.2 there), the rest remain proposals.

| Work | What it shows (reported) | Bearing on CGS |
|---|---|---|
| [Zoology, Arora et al. 2023](https://arxiv.org/abs/2312.04927) | Associative-recall tokens explain 82% of the perplexity gap between gated convolutions and attention, though they are 6.4% of Pile tokens; MQAR as a recall test with a learning-rate sweep. | Q3 and Q5. The Hebbian memory's task is MQAR; P8 turns one MQAR point into a grid over pairs and distance. |
| [Okpekpe and Orvieto 2025](https://arxiv.org/abs/2508.19029) | Recurrent models solve associative recall only in a narrow window of learning rates. | Q3. A single-learning-rate result is weak evidence for or against a module (P8, P16). |
| [Boesch and Wee 2026](https://arxiv.org/abs/2609.16183) | Recall training in fixed-state recurrences is a lock-in lottery across seeds; a rebinding control separates real retrieval from a heuristic. | Q5. The rebinding and lock-in tests in P8. |
| [Lindqvist and Orvieto 2026](https://arxiv.org/abs/2611.32969) | Linear attention retrieves about S/32 pairs for state size S; recall hits are about 1.7% of FineWeb-Edu tokens, so LM training gives recall little signal. | Q5. Recall is measured on synthetic tasks, not only bits per byte. |
| [Sun et al. 2024, massive activations](https://arxiv.org/abs/2402.17762) | A few large activations act as constant biases: mean replacement keeps the model intact, zeroing breaks it. | SV contract. A constant vector at every position is a bias; zero-ablation overstates its role (P11). |
| [Li and Janson 2024, optimal ablation](https://arxiv.org/abs/2409.09951) | A component's importance should be measured against the best constant replacement. | SV contract. At inference the SV is its own best constant, so only a training-time bias control can test it (P11). |
| [Lin et al. 2024, Rho-1](https://arxiv.org/abs/2404.07965) | Many hard tokens stay hard (aleatoric noise); excess loss against a reference model selects learnable tokens. | Curiosity contract. A reference-normalised surprise avoids rewarding noise (P12 stage 2). |
| [Teoh et al. 2025, next-latent prediction](https://arxiv.org/abs/2511.05963) | A next-latent loss gives modest, inconsistent pretraining gains at 1.3B; its error rises during the learning-rate cooldown. | Curiosity contract. Ψ's error follows the schedule as well as novelty (P12). |
| [Qi et al. 2024, alignment a few tokens deep](https://arxiv.org/abs/2406.05946) | A few gradient steps of fine-tuning undo safety behaviour that lives mostly in the first tokens. | Fitra contract. FI-P4 records retention over steps and per position (P14). |
| [Qi et al. 2024, durability of safeguards](https://arxiv.org/abs/2412.07097) | Durability results flip with seeds, prompt templates and small benign sets. | Fitra contract. FI-P4 is judged on the worst case over seeds, learning rates and templates (P14). |
| [Porian et al. 2024](https://arxiv.org/abs/2406.19146) | Seed standard deviation of loss for 5M to 221M models: 0.002 nats below loss 3, rising with loss; the validation set alone adds 0.001 to 0.002. | Q1. Gain marks under 1% need a measured noise gate (P7). |
| [Heineman et al. 2025, signal and noise](https://arxiv.org/abs/2508.13144) | The spread over a run's last checkpoints tracks seed noise; bits per byte has a better signal-to-noise ratio than accuracy. | Q1. Report the mean of the last evaluations and estimate noise from them (P7). |
| [Li et al. 2023, repetition in, repetition out](https://arxiv.org/abs/2310.10226) | Unlikelihood cut rep-4 from 32.64 to 22.88 at equal perplexity on GPT-2 and Wikitext-103. | Coherence contract. CO-P1's 20% cut is reachable, with little margin (P15). |

## 14. What the plan measures against (third pass, 2026-12-10)

Added 2026-12-10 by the third literature pass. Each source was opened on that
date (abstract page, and the HTML full text or the PDF). The full set of 30, with
numbers, is in [literature.md](literature.md) §17; these are the sources that
most change how a result is measured or read. The follow-ups they imply, P17 to
P21 ([literature.md](literature.md) §17.8), are proposals, not decisions.

| Work | What it shows (reported) | Bearing on CGS |
|---|---|---|
| [MobileLLM-R1, Zhao et al. 2025](https://arxiv.org/abs/2509.24945) | "Models with fewer than 150M parameters do not yield reliable MMLU scores"; Gemma-3-270M 26.5 and SmolLM2-360M 24.7 on 5-shot MMLU, near chance. | [EVAL.md](EVAL.md) §1 and §7.2. At 10M to 100M only bits per byte, ARC-Easy and cloze tasks can separate arms (P18). |
| [Bick et al. 2025, gather-and-aggregate](https://arxiv.org/abs/2504.18574) | Recurrent models trail on letter-answer MMLU; one head moves MMLU from 66% to 25%. | Q4. The race scores multiple choice by full-answer likelihood (P18). |
| [Jais 3, IFM Team 2026](https://arxiv.org/abs/2611.10224) | Arabic-centric models from 0.9B; the 0.9B leads seven dialect benchmarks at 1B; an audit removes 5.3% of Arabic benchmark items; models and audited benchmarks Apache 2.0. | The Arabic leader at about 1B (SAQR_AGENT_INSTRUCTIONS.md §1.6); an audited ArabicMMLU row (P19). |
| [QIMMA, AlQadi et al. 2026](https://arxiv.org/abs/2604.03395) | Discards 3.08% of ArabicMMLU for wrong gold answers, encoding and missing content; rates OALL v2 "Mostly" native without quality validation. | [EVAL.md](EVAL.md) §7. Cleaned items beside the original task (P19). |
| [Abbas et al. 2026, contamination through translation](https://arxiv.org/abs/2601.14994) | Training on Arabic translations of MMLU raises English MMLU while an English-only probe stays below chance. | [EVAL.md](EVAL.md) §8. Search for translated benchmark items (P19). |
| [Alrashed et al. 2025, Mix, MinHash, and Match](https://arxiv.org/abs/2512.18834) | Over 40% of tokens in major Arabic web corpora are duplicated across sources; FineWeb-2 Arabic keeps 56% after cross-source dedup. | Round-2 data and the held-out dedup rule ([ROADMAP.md](ROADMAP.md) §11.5). |
| [DialectalArabicMMLU, Altakrori et al. 2025](https://arxiv.org/abs/2510.27543) | MMLU-Redux hand-translated into 5 dialects including Egyptian; models average 48.9 in Egyptian against 51.9 in MSA. | [EVAL.md](EVAL.md) §7. The Egyptian-against-MSA gap for an Arabic-primary model. |
| [Weng et al. 2026, Lost in Rounding](https://arxiv.org/abs/2611.12127) | A bf16 recurrent state biases hybrid models into longer outputs and lower accuracy (85.6% to 70.8%); stochastic rounding restores it. | [mamba-backbone](contracts/mamba-backbone.md). Keep the scan state and decay in fp32 under fp16 autocast (P17). |
| [Santoni 2026, compiler-first SSD](https://arxiv.org/abs/2603.09555) | A pure-JAX Mamba-2 matches the Triton reference within ±0.0005 perplexity with fp32 residuals, decay and norm statistics. | Rule 9 and P17; a TPU path if a TRC placement comes. |
| [Gao et al. 2026, writability and the pathway](https://arxiv.org/abs/2610.21553) | Added memory reproduces trained completions but answers few paraphrased questions (5.3% to 28.7%). | [EVAL.md](EVAL.md) §4. Score injected facts on paraphrases only (P20). |
| [Lin et al. 2025, sparse memory finetuning](https://arxiv.org/abs/2510.15103) | Learning new facts costs 89% of NaturalQuestions F1 with full finetuning and 11% with sparse memory updates. | Q5 and the Hebbian memory: an external reference for a memory that stores facts without forgetting (P20). |
| [BaseCal, Tan et al. 2026](https://arxiv.org/abs/2601.03042) | Post-trained models are more miscalibrated than their base models. | [EVAL.md](EVAL.md) §5. Measure calibration on the base model first (P21). |
| [Zhou et al. 2025, multilingual calibration](https://arxiv.org/abs/2510.03136) | Calibration error is several times higher outside English; Arabic ECE 33.06 in one 8B family. | [EVAL.md](EVAL.md) §5. Arabic and English calibration reported separately (P21). |

## 15. Recall, Hebbian memory and seed noise (fourth pass, 2026-12-15)

Added 2026-12-15 by the fourth literature pass. Each arXiv source was checked
against the arXiv API and its abstract page on that date; full texts were not
read. The full set of 15, with numbers, is in [literature.md](literature.md)
§18; these are the sources that most change what the first GPU runs measure.
The follow-ups they imply, P22 to P25 ([literature.md](literature.md) §18.3),
are proposals, not decisions.

| Work | What it shows (reported) | Bearing on CGS |
|---|---|---|
| [Dennis 2026, direct access attention](https://arxiv.org/abs/2611.38402) | "A selective state-space model with the same state size performs at chance beyond 32 pairs." | [hebbian-memory](contracts/hebbian-memory.md). MQAR can show a memory gain that bits per byte misses (P22). |
| [Arora et al. 2025, mechanistic evaluation](https://arxiv.org/abs/2505.15105) | Mamba implements induction through its short convolutions, not through the SSM. | [mamba-backbone](contracts/mamba-backbone.md). A recall gain is checked against a run without the convolution (P22). |
| [Shin et al. 2026, recurrent-state quantization](https://arxiv.org/abs/2611.38968) | A delta-rule state is far more precision-sensitive than a Mamba-2 state (inference, 0.8B and up). | The Hebbian state in fp32 under fp16 autocast, as one run (P23). |
| [Singh 2026, EMA is not all you need](https://arxiv.org/abs/2604.08556) | A 130M EMA-only language model reaches C4 perplexity 260, 8 times GPT-2. | The Hebbian grid P8 (decision 28): fixed-rate traces may lose token identity. |
| [Teke 2026, ufakzeka-1](https://arxiv.org/abs/2609.25081) | At 151M "single-seed comparisons at this scale are uninformative". | P7 noise gate and owner item d (3 seeds per arm, P24). |
| [Xin et al. 2026, parallelism layout](https://arxiv.org/abs/2611.15271) | In fp16 a layout change alone moves a model 0.58 times as much as a new seed; resuming late barely changes the final model. | Resumable stages on Kaggle and Colab: log GPU count and resume step (P24, owner item h). |
| [Paudel et al. 2026, linger and lose](https://arxiv.org/abs/2609.32902) | A WSD schedule with a 10% cooldown raises knowledge capacity 2.7 to 4.3 times at 25M to 50M over cosine. | Both GPT-2 arms, one pre-registered change (P25). |
