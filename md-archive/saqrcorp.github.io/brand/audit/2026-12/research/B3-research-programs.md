# B3. Technology research and scientific evaluation of Saqr Tech's model programmes

Audit division B3, December 2026. Read-only review: nothing in the audited repositories was edited, committed or pushed, and no GitHub comment was posted.

Every statement carries one label:

- **Verified**: read in a repository file at the commit named below, fetched from the live website, or checked against arXiv's API or the primary web page on 2026-12-13.
- **Estimate**: computed by this division from stated assumptions.
- **Opinion**: the division's judgement.

Repositories read at `origin/main` on 2026-12-13 (Verified): `SaqrCorp/twlm-model-dev` at `e19c297`, `SaqrCorp/ZakiPipeline` at `472e03a`, `SaqrCorp/CGS-Research` at `5f61a86`, `SaqrCorp/D-MoE-Research` at `e08111f`, `SaqrCorp/Actopoth` at `f8480a1`, plus `SaqrCorp/Wasl` (routing and deployment docs) and the live website at `https://saqrtech.sqr.workers.dev`.

---

## 0. Summary of findings

1. **No Saqr Tech model runs in any product today.** (Verified) Wasl's production config has no TWLM model and no `routing.toolCaller` (Wasl `docs/DEPLOYMENT.md` line 208, checked by the Wasl team on 2026-12-09). The Wasl product page says Wasl answers with GPT-OSS 120B and 20B from OpenAI and Llama 4 Scout from Meta. The `"default": "zaki", "toolCaller": "twlm-50m"` lines exist only in `server/wasl.config.example.json`.
2. **No programme has a trained model with a held-out measurement.** (Verified) TWLM v2: none trained (`RESULTS.md`: "No trained TWLM model has been measured yet"). Zaki: one partial pretraining run, no held-out loss, and a training loss its own repository calls implausible. CGS v6: CPU runs at about 0.1M parameters. D-MoE: CPU harness checks only.
3. **TPU Research Cloud is not available, contrary to the brief.** (Verified) `CGS-Research/docs/ROADMAP.md` §1.1 and `D-MoE-Research/docs/ROADMAP.md` §1 say the owner sent TRC's interest form on 2026-05-24, has had no reply, and that "accepted" on 2026-12-09 "meant the owner accepted the approach, not a placement". `ZakiPipeline/AGENTS.md`, `D-MoE-Research/AGENTS.md` §7 and `Actopoth/AGENTS.md` still describe TRC as accepted. The only free compute is one Colab free-tier account.
4. **The four programmes together need roughly 3,800 to 4,500 T4-hours at the one measured efficiency (10% of peak); free Colab is assumed to give 520 to 1,040 T4-hours a year.** (Estimate, §6) Doing all four on free compute takes about 4 to 9 years. Prioritisation is not optional.
5. **The Zaki alpha's remaining 620 T4-hours are very likely wasted.** (Estimate and Opinion, §2.4) The trainer restarts every data stream from its first document on each resume, so a run made of 12-hour sessions keeps re-reading the same opening slice of its corpora. Moving to more, shorter Colab sessions makes it worse, as the repository itself says.
6. **The only CGS-specific modules tested so far showed no measurable function.** (Verified) The v6.0 CPU ladder (`results/v6-*.csv`): Hebbian memory on against off on MQAR, 3 seeds, mean paired difference -0.005, 95% interval [-0.0126, 0.0025]; self-vector and Fitra liveness below the pre-registered KL; curiosity floor failed. Only the Mamba backbone passed its task tests, which reproduces known Mamba behaviour.
7. **Research governance in CGS and D-MoE is unusually good for a one-person company** (pre-registration files, config hashes, failed rows kept, thresholds not moved). TWLM's evaluation harness is good. Zaki's alpha has the weakest governance (`best` by training loss, no eval). (Opinion, §7)
8. **Two data and terms conflicts.** (Verified) TWLM's Arabic SFT data and Arabic eval set come from `HeshamHaroon/Arabic_Function_Calling`, which its card says is "GPT-4o generated"; OpenAI's terms forbid using output "to develop models that compete with OpenAI", and ZakiPipeline decision D2 bans teachers from other companies. Separately, the Zaki alpha (547 hours so far), TWLM v1 and CGS v5 were trained on Kaggle, whose terms the owner has since read as "internal, personal, non-commercial use"; releasing or selling weights trained there needs a legal reading.

Recommendations (Opinion): **TWLM continue, narrowed** to one Colab pretrain plus SFT with a kill gate and a fine-tune baseline. **Zaki pause** the from-scratch v1, stop the alpha until its data offset is fixed, run the v0.1 measurement, and build the product model by continued pretraining of an Apache-2.0 base. **CGS narrow** to the test-time memory question at 39M or below, published as a report whatever the result. **D-MoE pause.**

---

## 1. TWLM v2 (TinyWorkLM, about 50M, tool calling)

### 1.1 What it is (Verified)

A 50.83M-parameter decoder (d 512, 19 layers, GQA 8/2, SwiGLU, local window 512 with 16 sinks and 6 global layers, tied 16,384 vocabulary) that maps tool schemas plus a request in English, Arabic or mixed text to one JSON object `{outcome, call, message}` (`docs/TWLM_V2_CONTEXT.md` §4, §7; `RESULTS.md`). Optional typed decision heads (bool, 11-bin score, pointer over options) per owner decision D2. A constrained-decoding engine exists in `twlm_engine/`. Planned pretraining: 20,000 steps of 262,144 tokens, 5.24B tokens, mix English 44%, Arabic 42%, code 13% (`kaggle/make_notebooks.py`, `docs/AUDIT.md`).

### 1.2 What the literature already knows (Verified citations)

| Topic | Source | What it establishes |
| --- | --- | --- |
| Tool use by LMs | Schick et al., "Toolformer", [arXiv:2302.04761](https://arxiv.org/abs/2302.04761) | Self-supervised tool-call insertion |
| API calling and evaluation | Patil et al., "Gorilla", [arXiv:2305.15334](https://arxiv.org/abs/2305.15334); Patil, Mao et al., "The Berkeley Function Calling Leaderboard (BFCL)", ICML 2025, [PMLR v267](https://proceedings.mlr.press/v267/patil25a.html) | The benchmark TWLM uses (AST matching, irrelevance categories) |
| Deep-thin sub-billion design | Liu et al., "MobileLLM", ICML 2024, [arXiv:2402.14905](https://arxiv.org/abs/2402.14905) | Depth over width, GQA, embedding sharing at under 1B; TWLM follows it |
| Synthetic FC data | Liu et al., "APIGen", [arXiv:2406.18518](https://arxiv.org/abs/2406.18518); Liu et al., "ToolACE", [arXiv:2409.00920](https://arxiv.org/abs/2409.00920) | Verified synthetic call data drives small-model FC quality |
| Robust small FC | Lin et al., "Hammer: ... Function Masking", [arXiv:2410.04587](https://arxiv.org/abs/2410.04587) | Function masking and irrelevance augmentation; TWLM's `mask_called_tool` copies it |
| Large action models | Zhang et al., "xLAM", [arXiv:2409.03215](https://arxiv.org/abs/2409.03215) | 1B to 8x22B FC models |
| On-device FC | Chen and Li, "Octopus v2", [arXiv:2404.01744](https://arxiv.org/abs/2404.01744); Erdogan et al., "TinyAgent", EMNLP 2024 Demo, [arXiv:2409.00608](https://arxiv.org/abs/2409.00608) | Sub-3B FC at the edge is established |
| When not to call | Ross et al., "When2Call", NAACL 2025, [arXiv:2504.18851](https://arxiv.org/abs/2504.18851) | Call / ask / cannot triples; preference training helps |
| Format constraints | Tam et al., "Let Me Speak Freely?", [arXiv:2408.02442](https://arxiv.org/abs/2408.02442) | Strict format constraints can cost reasoning accuracy; supports TWLM's "outcome before grammar" plan |
| Arabic FC | Nacar et al., "From Language to Action in Arabic: Reliable Structured Tool Calling via Data-Centric Fine-Tuning", [arXiv:2603.16901](https://arxiv.org/abs/2603.16901) | Fine-tunes FunctionGemma 270M on Arabic; the only sub-1B Arabic FC reference the repo found |

### 1.3 What already exists elsewhere (Verified)

| Model | Size | Licence | Notes |
| --- | --- | --- | --- |
| Cactus Needle 2 | 45M | open (model card) | [HF](https://huggingface.co/Cactus-Compute/needle2). Measured by TWLM's own harness: 52.0% exact on BFCL v3 core, 35.8% tool-name on the Arabic set (`results/eval_needle2_*.json`) |
| Cactus Needle 3 | 29M to 121M | Apache-2.0 (`eval/README.md`) | 8-layer 52.2M: 34.6% core; 20-layer 121M: 60.8% core, 6.5% Arabic tool name (`results/eval_needle3*.json`) |
| FunctionGemma 270M | 270M | Gemma terms (gated) | Model card BFCL simple 61.6 (`docs/AUDIT.md`) |
| Granite-4.0-350M | 352M | Apache-2.0 ([HF](https://huggingface.co/ibm-granite/granite-4.0-350m)) | BFCL non-live simple 61.67 (leaderboard CSV, per `docs/AUDIT.md`) |
| Hammer2.1-0.5b | 0.5B | **CC-BY-NC-4.0** ([HF](https://huggingface.co/MadeAgents/Hammer2.1-0.5b)) | Not usable commercially |
| xLAM-1b-fc-r | 1B | **CC-BY-NC-4.0** ([HF](https://huggingface.co/Salesforce/xLAM-1b-fc-r)) | Not usable commercially |
| Qwen3-0.6B | 0.6B | Apache-2.0 ([HF](https://huggingface.co/Qwen/Qwen3-0.6B)) | BFCL non-live simple 64.17, multiple 86.00 (leaderboard CSV, per `docs/AUDIT.md`) |

Leaderboard and model-card numbers use other harnesses and are not comparable with TWLM's core numbers, as `docs/AUDIT.md` itself says (Verified).

### 1.4 What is genuinely new (Opinion)

- Arabic and Egyptian-dialect tool calling at about 50M. No sub-100M model measured by the repo picks the right tool in more than 35.8% of Arabic call cases (Verified, `RESULTS.md`). This is real, open ground.
- A 600-case Arabic FC eval in five dialects with 200 no-call cases (`eval/arabic_fc.jsonl`). Useful, but derived from GPT-4o data (§1.8).
- Typed decision heads in the same model (Jev-style). Novel as a combination; unmeasured.
- An Apache-licensed small FC model would also be new at the 0.5B-and-under level where the strongest tuned models (Hammer, xLAM) are non-commercial. Granite-4.0-350M and Qwen3-0.6B are Apache, so the gap is narrow.

The architecture itself (MobileLLM-style, Gemma-style local/global attention, Canon layers) is not new.

### 1.5 Evidence in the repository (Verified)

| Evidence | File | Status |
| --- | --- | --- |
| Model self-tests: cached decode equals full forward, packing parity, parameter count | `twlm/model/selftest.py`, `tests/` | CPU only, fp32 |
| CPU latency of the architecture with random weights: 65.5 tok/s decode, 0.048 s to first token | `results/latency_cpu.json` | Measures shape, not quality |
| Tokenizer: Arabic 1.87 tokens/word (v1 2.87) | `results/tokenizer_fertility.json` | Reproducible |
| SFT build: 26,235 train rows, 9,421 Arabic | `results/sft_build_report.json` | Built, not pushed |
| Baselines Needle 2 and Needle 3 on the same harness | `results/eval_needle*.json` | Reproducible with `scripts/predict_needle.py` |
| Contamination: 76 of 2,934 BFCL cases share an 8-gram with SFT | `results/contamination_bfcl_v3.json` | Reported with and without |
| Trained TWLM v2 | `results/twlm/` | **Does not exist** |
| v1 (19M) | `docs/TWLM_V2_CONTEXT.md` §2 | 6/10 exact on a 10-case set; too small to count |

Not run on any GPU: fp16 loss scaling, NCCL, T4 memory and throughput are unmeasured (`AGENTS.md` §7).

### 1.6 Compute required (Estimate)

FLOPs = 6 x N x D, ignoring attention (at d 512 and 2,048 context, attention adds a material share; read the hours as a floor). T4 peak 65 TFLOPS fp16 ([NVIDIA](https://www.nvidia.com/en-us/data-center/tesla-t4/), as cited in CGS `docs/ROADMAP.md` §1.1); the only measured MFU in the company is 10% (Zaki, Kaggle 2x T4, `ZakiPipeline/docs/RESEARCH.md` §6.1). TPU v4 275 TFLOPS bf16 per chip ([Google](https://docs.cloud.google.com/tpu/docs/v4)), v5e 197 ([Google](https://docs.cloud.google.com/tpu/docs/v5e)), at an assumed 30% MFU.

| Stage | FLOPs | T4 h at 10% | T4 h at 20% | v4 chip-h | v5e chip-h |
| --- | --- | --- | --- | --- | --- |
| Ablations, 12 runs x 197M tokens at about 27M params | 3.8e17 | 16 | 8 | 1.3 | 1.8 |
| Pretrain, 5.24B tokens at 50.83M | 1.6e18 | 68 | 34 | 5.4 | 7.5 |
| 4k extension 262M + SFT 79M tokens | 1.0e17 | 4 | 2 | 0.3 | 0.5 |
| **Total** | **2.1e18** | **about 90** | **about 45** | 7 | 10 |

Small models (d 384 to 512) usually reach lower MFU than a 500M model, so a realistic range is 90 to 250 T4-hours. At the assumed 10 to 20 free Colab T4-hours a week, that is 5 to 25 weeks. Feasible.

Blocker (Verified): every notebook is a Kaggle 2x T4 notebook (`kaggle/*.ipynb`, `README.md` "On Kaggle..."), with DeepSpeed configured for 2 GPUs and `--time_budget_hours 11.3`. Kaggle is now out for company work. Nothing in the repo has been ported to Colab or one GPU. `AGENTS.md` still names Kaggle.

### 1.7 Commercial role (Verified)

Wasl's router has a TWLM path (`packages/core/src/router/plan.ts`, `twlm.ts`, which must match TWLM's training format byte for byte). Production does not use it. Wasl's `commercialUse.ts` blocks payments while any notebook endpoint is configured, so TWLM served from Colab can never be in a paid primary role. A 50M model runs on CPU (65 tok/s on 8 vCPU), which makes on-device the realistic path: TWLM Playground, Sadim's Wasl panel, Actopoth (Opinion).

### 1.8 Limitations (Verified unless marked)

- Arabic SFT rows (9,421 of 26,235) and the Arabic eval come from `HeshamHaroon/Arabic_Function_Calling`, "GPT-4o generated" per its card ([HF](https://huggingface.co/datasets/HeshamHaroon/Arabic_Function_Calling)). OpenAI's terms forbid using output "to develop models that compete with OpenAI" ([OpenAI](https://openai.com/policies/row-terms-of-use/)). This conflicts with ZakiPipeline D2 and CGS decision 6 in spirit, and the eval set inherits the generator's value inconsistencies (`eval/README.md`). Needs an owner and legal decision (Opinion).
- English SFT is 77% Glaive in the first build; schema features differ from BFCL (`default` 6.3% vs 71%, `enum` 4.7% vs 61%) (`AGENTS.md`, `docs/AUDIT.md` P2).
- No `invalid_request` rows; `request_input` labels heuristic.
- Single call only (D6); BFCL parallel categories excluded.
- The ship bar (52.0% on core) is a proposal, not owner-confirmed (`RESULTS.md`).

### 1.9 The experiment that validates or kills it (Opinion)

1. Port `pretrain`, `extend` and `sft` to one Colab T4 (grad accumulation doubled, same tokens per step). Measure tok/s in the first 10 minutes and log Colab hours granted.
2. Train twlm50 at 5.24B tokens, SFT, score on `bfcl_v3_core` and `arabic_fc` with the existing scorer.
3. In parallel, the cheap baseline that decides whether scratch training is needed: fine-tune Needle 3 (Apache-2.0, 8-layer 52M subnetwork) and SmolLM2-135M (Apache-2.0) on the same SFT build. About 1 to 5 T4-hours each (Estimate).
4. **Kill** the from-scratch line if TWLM is below Needle 2's 52.0% core exact or below 35.8% Arabic tool name, or if a fine-tuned Apache model of similar size and latency beats it on both. **Continue** if it beats Needle 2 on Arabic with core within its CI.

### 1.10 Verdict

| Level | Status |
| --- | --- |
| Theoretical advantage | Plausible: Arabic tokenizer, Arabic SFT, abstention data (Opinion) |
| Demonstrated result | None for TWLM; baselines and harness only (Verified) |
| Reproducible result | Baseline evaluations and tokenizer fertility are reproducible (Verified) |
| Production advantage | None today; possible on-device (Opinion) |

---

## 2. Zaki 500M (from-scratch bilingual base model)

### 2.1 What it is (Verified)

506,511,104 parameters (22 layers, d 1024, GQA 16/4, SwiGLU 6,144, vocabulary 32,768, tied), window 512 with global attention every 4th layer, context 1,024 (`alpha/configs/zaki-500m.json`, `alpha/PROVENANCE.md`). Alpha data: FineWeb-Edu (90%), Arabic Wikipedia (10%); no Arabic web text, no code, no math. State on 2026-12-08: step 127,000 of 200,000, about 8.32B of 13.1B tokens (inferred from 65,536 tokens per step). v1 plan: Qwen3 layout, new 32k tokenizer with about 40% Arabic, 13 to 20B tokens, on TRC (`docs/ROADMAP.md`).

### 2.2 Literature (Verified citations)

| Topic | Source |
| --- | --- |
| Compute-optimal scaling | Kaplan et al., [arXiv:2001.08361](https://arxiv.org/abs/2001.08361); Hoffmann et al., "Training Compute-Optimal Large Language Models", [arXiv:2203.15556](https://arxiv.org/abs/2203.15556) |
| Repeated data | Hernandez et al., "Scaling Laws and Interpretability of Learning from Repeated Data", [arXiv:2205.10487](https://arxiv.org/abs/2205.10487); Muennighoff et al., "Scaling Data-Constrained Language Models", [arXiv:2305.16264](https://arxiv.org/abs/2305.16264): returns from repeated tokens fall off sharply after about 4 epochs |
| Small-model recipes | Ben Allal et al., "SmolLM2", [arXiv:2502.02737](https://arxiv.org/abs/2502.02737) (135M on 2T tokens, 360M on 4T, 1.7B on 11T) |
| Data | Penedo et al., "The FineWeb Datasets", [arXiv:2406.17557](https://arxiv.org/abs/2406.17557); Penedo et al., "FineWeb2", [arXiv:2506.20920](https://arxiv.org/abs/2506.20920) |
| Open bases | Qwen team, "Qwen2.5 Technical Report", [arXiv:2412.15115](https://arxiv.org/abs/2412.15115); Yang et al., "Qwen3 Technical Report", [arXiv:2505.09388](https://arxiv.org/abs/2505.09388); Gemma Team, "Gemma 3 Technical Report", [arXiv:2503.19786](https://arxiv.org/abs/2503.19786); Zuo et al., "Falcon-H1", [arXiv:2507.22448](https://arxiv.org/abs/2507.22448); Grattafiori et al., "The Llama 3 Herd of Models", [arXiv:2407.21783](https://arxiv.org/abs/2407.21783) |
| Arabic models | Sengupta et al., "Jais and Jais-chat", [arXiv:2308.16149](https://arxiv.org/abs/2308.16149); Bari et al., "ALLaM", [arXiv:2407.15390](https://arxiv.org/abs/2407.15390); Huang et al., "AceGPT", NAACL (arXiv comment), [arXiv:2309.12053](https://arxiv.org/abs/2309.12053) |
| Tokenizer fairness | Petrov et al., "Language Model Tokenizers Introduce Unfairness Between Languages", NeurIPS 2023, [arXiv:2305.15425](https://arxiv.org/abs/2305.15425); Kashirskiy et al., "AraToken", [arXiv:2512.18399](https://arxiv.org/abs/2512.18399) |
| Adapting instead of scratch | Gururangan et al., "Don't Stop Pretraining", ACL 2020, [arXiv:2004.10964](https://arxiv.org/abs/2004.10964); Hu et al., "LoRA", [arXiv:2106.09685](https://arxiv.org/abs/2106.09685); Dettmers et al., "QLoRA", [arXiv:2305.14314](https://arxiv.org/abs/2305.14314) |

### 2.3 What exists elsewhere (Verified licences)

| Model | Size | Licence | Training tokens |
| --- | --- | --- | --- |
| SmolLM2-135M / 360M | 135M / 360M | Apache-2.0 ([HF](https://huggingface.co/HuggingFaceTB/SmolLM2-360M)) | 2T / 4T (paper) |
| Gemma 3 270M | 270M | Gemma Terms of Use ([Google](https://ai.google.dev/gemma/terms)), use restrictions must pass downstream | per model card |
| Qwen2.5-0.5B, Qwen3-0.6B | 0.5B, 0.6B | Apache-2.0 ([HF](https://huggingface.co/Qwen/Qwen3-0.6B-Base/blob/main/LICENSE)) | 18T (Qwen2.5), 36T (Qwen3), per reports |
| jais-family-590m | 590M | Apache-2.0 ([HF](https://huggingface.co/inception42/jais-family-590m)) | Arabic-centric |
| Falcon-H1-0.5B | 0.5B | TII Falcon LLM License ([HF](https://huggingface.co/tiiuae/Falcon-H1-0.5B-Base)) | |
| ALLaM-7B-Instruct-preview | 7B | Apache-2.0 per its README ([HF](https://huggingface.co/humain-ai/ALLaM-7B-Instruct-preview)) | |
| SILMA Kashif 2B | 2B | Gemma licence (Gemma-2 based) ([HF](https://huggingface.co/silma-ai/SILMA-Kashif-2B-Instruct-v1.0)) | fine-tune |
| AceGPT v2 | 8B to 70B | fine-tunes of Llama 3 / Qwen1.5 ([HF](https://huggingface.co/FreedomIntelligence/AceGPT-v2-32B)) | fine-tune |
| Llama 3.2 1B | 1.24B | Llama 3.2 Community License (700M MAU clause, attribution) ([Meta](https://developer.meta.com/ai/llama3_2/license/)) | |

### 2.4 Evidence in the repository (Verified, with Estimates marked)

- Training loss 0.122 (`best`, step 125,800) and 0.196 (`latest`, step 127,000); the optimizer-state manifest at step 126,000 records 1.379 (`alpha/run-state/2026-12-08/*/manifest.txt`).
- `best` is selected by the noisy last-micro-batch training loss; `eval_steps` defaults to 0; no held-out loss exists (`alpha/PROVENANCE.md` finding 1).
- `train_tpu.py` states "train.py re-read the start of every stream each resume" (`alpha/PROVENANCE.md` finding 2).
- Measured throughput: 232 steps/h, 15.2M tokens/h, about 10% of 2x T4 peak (`docs/RESEARCH.md` §6.1).
- **Estimate.** 127,000 steps at 232 steps/h is about 547 Kaggle hours, or about 45 sessions of 12 hours. One 12-hour session at 15.2M tokens/h reads about 180M tokens. If every session restarts every stream, the unique text seen is of the order of 0.2B tokens, re-read about 40 times, roughly 0.4 unique tokens per parameter. That is deep in the regime where Muennighoff et al. find extra repeated epochs nearly worthless, and is consistent with a 0.12 nats training loss (memorisation). This remains a hypothesis until v0.1's repetition test runs.
- **Estimate.** On one Colab T4 a session reads about 90M tokens (half the rate), so the remaining 73,000 steps would re-read an even smaller prefix.

### 2.5 What is genuinely new (Opinion)

Little. A 0.5B English-Arabic base trained from scratch on 13 to 20B tokens enters a field where Apache-licensed models of the same size were trained on 4T to 36T tokens. The v1 "goal" bar (highest public Arabic mean among sub-1B bases, `docs/ROADMAP.md`) would require beating Qwen3-0.6B-Base with roughly 1/2,000 of its data; the division does not consider that plausible. The "floor" bar (above jais-family-590m on Arabic) is a fair, testable target. The planned "score per training token" metric is honest but not a product advantage.

### 2.6 Compute (Estimate, same assumptions as §1.6)

| Item | FLOPs | T4 h at 10% | T4 h at 20% | v4 chip-h | v5e chip-h |
| --- | --- | --- | --- | --- | --- |
| Alpha, remaining 4.78B tokens | 1.45e19 | 621 | 311 | 49 | 68 |
| Alpha, full 13.1B tokens | 3.98e19 | 1,702 | 851 | 134 | 187 |
| v0.4 ablations (about 10 runs x 2B tokens at about 100M) | 1.2e19 | 513 | 256 | 40 | 56 |
| v1 pretraining, 20B tokens | 6.08e19 | 2,597 | 1,299 | 205 | 286 |
| Alternative: Qwen3-0.6B continued pretraining on 2B Arabic tokens | 7.2e18 | 308 | 154 | 24 | 34 |
| Alternative: full SFT of Qwen3-0.6B on 50M tokens | 1.8e17 | 8 | 4 | 0.6 | 0.8 |

The repository's own figures agree: about 630 Colab T4-hours for the alpha remainder and about 2,630 for 20B tokens (`docs/ROADMAP.md`). v1 is about 2.5 to 5 years of free Colab at 10 to 20 hours a week, and TRC is not available (§0 item 3).

### 2.7 Commercial role (Verified)

Zaki-Chat lists public `saqrcorp/zaki*` repositories with a GGUF and runs them on the device; none exists. Wasl has a `zaki` family and a placeholder config entry (32,768 context, vision) that does not match the model. TWLM Playground rejects non-`twlm-` ids. So Zaki has a product slot (on-device chat) but no shipped artifact.

### 2.8 Limitations (Verified)

- Alpha data has no Arabic web text, 10% Arabic overall; tokenizer Arabic coverage unknown.
- 1,024 context; Zaki-Chat supports `chatml` and `gemma3` prompt formats only.
- The alpha was trained on Kaggle (547 hours) under terms the owner reads as non-commercial; open-weight release of the alpha needs a legal reading (Opinion).
- fp16 (T4) and bf16 (TPU) trainers write incompatible states; a move to TPU is weights-only.

### 2.9 The experiment that validates or kills it (Opinion)

v0.1 as already written, run now and before any further training step: held-out loss on unseen FineWeb-Edu and FineWeb2 `arb_Arab`; loss on the first 2,000 documents of each stream versus 2,000 unseen; lighteval on `latest` beside SmolLM2-360M, Qwen3-0.6B-Base and jais-family-590m. A few T4-hours of inference (Estimate). **Kill** the from-scratch v1 if the alpha's held-out Arabic score is below jais-family-590m and the repetition test confirms the restart bug. Then compare, at equal T4-hours, continued pretraining of Qwen3-0.6B-Base (Apache) on the v0.2 Arabic mix against the projected v1.

### 2.10 Verdict

| Level | Status |
| --- | --- |
| Theoretical advantage | Own tokenizer and Arabic-heavy mix (Opinion: real but small at this data scale) |
| Demonstrated result | None; training loss is suspect (Verified) |
| Reproducible result | None (Verified) |
| Production advantage | None; an on-device slot exists in Zaki-Chat (Verified) |

---

## 3. CGS / Sidra (continually growing self-aware architecture)

### 3.1 What it is (Verified)

A Mamba-1 backbone plus five modules: Hebbian outer-product memory (fast and slow traces, updated at inference), a persistent self-vector, a curiosity predictor whose relative surprise gates updates, Fitra (a learnable ethical prior injected into the residual stream) and a coherence loss (`CGS_CONTEXT.md` §3, `docs/V6.md`). Every earlier version (v1 to v5.5) failed or is unfinished (`AGENTS.md` §1). Weights are never released (`.agents/memory/no-open-weights.md`).

### 3.2 Literature (Verified citations)

| Module | Prior work | Relation |
| --- | --- | --- |
| Backbone | Gu and Dao, "Mamba", [arXiv:2312.00752](https://arxiv.org/abs/2312.00752); Dao and Gu, "Transformers are SSMs" (Mamba-2), ICML 2024, [arXiv:2405.21060](https://arxiv.org/abs/2405.21060) | Used as is |
| Hebbian memory | Ba et al., "Using Fast Weights to Attend to the Recent Past", [arXiv:1610.06258](https://arxiv.org/abs/1610.06258); Schlag et al., "Linear Transformers Are Secretly Fast Weight Programmers", [arXiv:2102.11174](https://arxiv.org/abs/2102.11174) | A decayed outer-product memory is a gated linear-attention / fast-weight layer |
| Delta-rule memory | Yang et al., "Parallelizing Linear Transformers with the Delta Rule", [arXiv:2406.06484](https://arxiv.org/abs/2406.06484); Yang et al., "Gated Delta Networks", ICLR 2025, [arXiv:2412.06464](https://arxiv.org/abs/2412.06464) | The repo's own candidate fix; already published and kernelised |
| Test-time learning | Sun et al., "Learning to (Learn at Test Time)", [arXiv:2407.04620](https://arxiv.org/abs/2407.04620); Behrouz et al., "Titans: Learning to Memorize at Test Time", [arXiv:2501.00663](https://arxiv.org/abs/2501.00663) | Titans writes to a neural memory at test time gated by "surprise"; this is close to CGS's curiosity-gated memory |
| Curiosity | Pathak et al., "Curiosity-driven Exploration by Self-supervised Prediction", ICML 2017, [arXiv:1705.05363](https://arxiv.org/abs/1705.05363); Burda et al., "Large-Scale Study of Curiosity-Driven Learning", [arXiv:1808.04355](https://arxiv.org/abs/1808.04355) | Prediction-error curiosity and the noisy-TV problem the v6 plan cites |
| Forgetting | Kirkpatrick et al., "Overcoming catastrophic forgetting", [arXiv:1612.00796](https://arxiv.org/abs/1612.00796) | Baseline for "keep what it knows" |
| Ethical prior | Bai et al., "Constitutional AI", [arXiv:2212.08073](https://arxiv.org/abs/2212.08073) | Principles via training, not architecture |
| Calibration | Kadavath et al., "Language Models (Mostly) Know What They Know", [arXiv:2207.05221](https://arxiv.org/abs/2207.05221) | "Says when unsure" can be measured without a module |
| Validation method | Poli et al., "Mechanistic Design and Scaling of Hybrid Architectures" (MAD), [arXiv:2403.17844](https://arxiv.org/abs/2403.17844); Arora et al., "Zoology" (MQAR), [arXiv:2312.04927](https://arxiv.org/abs/2312.04927); Waleffe et al., "An Empirical Study of Mamba-based Language Models", [arXiv:2406.07887](https://arxiv.org/abs/2406.07887); Lieber et al., "Jamba", [arXiv:2403.19887](https://arxiv.org/abs/2403.19887) | Pure SSMs lag on recall; hybrids with some attention close it |
| Instruction/data separation | Zverev et al., "ASIDE", [arXiv:2503.10566](https://arxiv.org/abs/2503.10566) (comment: ICLR 2026) | Planned ablation 4 |
| Efficiency claims | Wen et al., "Fantastic Pretraining Optimizers", [arXiv:2509.02046](https://arxiv.org/abs/2509.02046); Hwang et al., "Dynamic Chunking" (H-Net), [arXiv:2507.07955](https://arxiv.org/abs/2507.07955) | Under-tuned baselines inflate speedups |

### 3.3 What is genuinely new (Opinion)

The combination of a persistent identity vector, curiosity-gated fast-weight memory and an architectural ethical prior in one SSM is not published as such. Each piece has close prior art, and the most interesting one (surprise-gated memory written at test time) is already in Titans. The "efficiency vision" (match a tuned transformer at a fraction of the resources, `docs/ARCHITECTURE.md` H4) is a hypothesis with no supporting evidence; on a T4 with a pure-PyTorch scan the repo itself expects CGS to be 1.5 to 3 times slower than a transformer.

### 3.4 Evidence (Verified, `results/*.csv`, `docs/V6.md` §3)

Pre-registered CPU ladder at about 0.1M parameters, torch 2.15.0 CPU, commit `1370f26cbb3a`, marks fixed in `results/prereg/v6.0-cpu-ladder.md` before running:

| Check | Result |
| --- | --- |
| L1 to L3 (shapes, gradient flow, overfit one batch) | Pass |
| L5 stability | Fail on curiosity floor (S min 0.136 vs 0.25) |
| Self-vector liveness | Fail (KL 4.9e-4 vs 1e-3) |
| Fitra liveness | Fail (KL 6.05e-4 vs 1e-3) |
| Curiosity liveness | Pass (Spearman 0.464 vs 0.2) |
| Coherence liveness | Pass |
| Backbone liveness (selectivity gap) | Fail (0.165 vs 0.30) at 3,000 steps |
| Backbone selective copy and induction, 10,000 steps | Pass (0.993, 1.000) |
| Hebbian memory on vs off, MQAR, 3 seeds | **Fail**: mean paired difference -0.005, 95% CI [-0.0126, 0.0025] |

The follow-up rerun (P12, P16) has code and a pre-registration dated 2026-12-10 but has not run (`docs/V6.md` §2).

History (Verified, `docs/lineage.md` §3): the v5 run's LM loss stayed at about 7.7 nats with a 32k vocabulary (near untrained); the owner's own design notes say the Hebbian rate was 0.0, the curiosity loss was not in the total and the self-updater was wrapped in `if False`, while the v5 report described those dynamics as active. The website has since removed v5 framing (website `AGENTS.md` changelog, 2026-11-30).

### 3.5 Compute (Estimate)

| Item | FLOPs (6ND) | T4 h at 10% | With the repo's 1.5 to 3x CGS slowdown |
| --- | --- | --- | --- |
| 39M ablations, about 25 runs x 0.4B tokens (3 seeds per arm, owner item d) | 2.3e18 | 100 | 150 to 300 |
| Race: plain and tuned GPT-2 124M plus 124M CGS, 2B tokens each | 4.5e18 | 190 | 250 to 400 |
| v4 / v5e chip-hours for both | 6.8e18 | 23 v4 / 32 v5e | TPU path needs the pure-PyTorch scan through XLA, unproven |

Ablations alone are 3 to 6 months of free Colab; the race adds 3 to 8 months.

### 3.6 Limitations (Verified)

- No Arabic data pipeline yet; the noise gate (3 baseline seeds) needs one (`docs/ROADMAP.md` §5).
- `mamba-ssm` is CUDA-only; the reference scan is slow on long sequences.
- Self-vector and Fitra have "no route to a pass yet" (`docs/ROADMAP.md` §5, item a).
- Closed weights and no product role: the output is reports only.
- Documentation volume is very high for the experimental volume: about 3,900 lines of docs and 29 owner decisions recorded within 2026-12-09 and 2026-12-10, against CPU runs at 0.1M parameters (Opinion: decision overhead is a cost for a one-person company).

### 3.7 The experiment that validates or kills it (Opinion)

Narrow CGS to one question: does a curiosity-gated Hebbian / delta-rule memory add recall or knowledge injection beyond a matched backbone? Run P8 (memory capacity grid) at 39M or below on MQAR and the knowledge-injection test of `docs/EVAL.md` §4, against two baselines at equal parameters and tokens: the backbone alone and a Gated DeltaNet layer. **Kill** the Hebbian module if it does not beat both outside seed noise. Drop the self-vector and Fitra from the architecture unless a pre-registered task shows they change behaviour (the CPU results suggest they do not); move Fitra's goal into data and evaluation (`docs/PHILOSOPHY.md`). Do not run the 124M race until a module has positive evidence. Publish the result either way; a clean negative result on test-time memory is a legitimate report.

### 3.8 Verdict

| Level | Status |
| --- | --- |
| Theoretical advantage | Test-time memory has real literature support; the other modules do not (Opinion) |
| Demonstrated result | Negative or null for every CGS-specific module at tiny size (Verified) |
| Reproducible result | The CPU ladder is reproducible from CI with config hashes (Verified) |
| Production advantage | None (Verified) |

---

## 4. D-MoE (dynamic mixture of experts)

### 4.1 What it is (Verified)

Per-token variable expert count via null-expert slots and a budget multiplier holding the average k at a target (design D1), compared with static top-k at matched active compute, on tiny models (41M active, 98M total), then conversion of a Zaki checkpoint (`docs/VISION.md`, `docs/E0.md`).

### 4.2 Literature (Verified citations)

Shazeer et al., "Outrageously Large Neural Networks", [arXiv:1701.06538](https://arxiv.org/abs/1701.06538); Lepikhin et al., "GShard", [arXiv:2006.16668](https://arxiv.org/abs/2006.16668); Fedus et al., "Switch Transformers", JMLR, [arXiv:2101.03961](https://arxiv.org/abs/2101.03961); Jiang et al., "Mixtral of Experts", [arXiv:2401.04088](https://arxiv.org/abs/2401.04088); Dai et al., "DeepSeekMoE", [arXiv:2401.06066](https://arxiv.org/abs/2401.06066); Muennighoff et al., "OLMoE", [arXiv:2409.02060](https://arxiv.org/abs/2409.02060); Zhou et al., "Expert Choice Routing", [arXiv:2202.09368](https://arxiv.org/abs/2202.09368); Clark et al., "Unified Scaling Laws for Routed Language Models", [arXiv:2202.01169](https://arxiv.org/abs/2202.01169); Krajewski et al., "Scaling Laws for Fine-Grained MoE", [arXiv:2402.07871](https://arxiv.org/abs/2402.07871); Wang et al., "Auxiliary-Loss-Free Load Balancing", [arXiv:2408.15664](https://arxiv.org/abs/2408.15664).

Dynamic compute per token, the core of D-MoE, is already published several times:

| Work | Mechanism |
| --- | --- |
| Huang et al., "Harder Tasks Need More Experts", [arXiv:2403.07652](https://arxiv.org/abs/2403.07652) | Top-p routing, variable experts per token |
| Zeng et al., "AdaMoE", Findings of EMNLP 2024, [arXiv:2406.13233](https://arxiv.org/abs/2406.13233) | **Null experts**, the same idea as D1 |
| Jin et al., "MoE++", [arXiv:2410.07348](https://arxiv.org/abs/2410.07348) | Zero-computation experts |
| Wang et al., "ReMoE", ICLR 2025, [arXiv:2412.14711](https://arxiv.org/abs/2412.14711) | ReLU router with adaptive sparsity (the repo's D2) |
| Guo et al., "Dynamic Mixture of Experts", ICLR 2025, [arXiv:2405.14297](https://arxiv.org/abs/2405.14297) | Auto-tuned expert count |
| Meituan LongCat Team, "LongCat-Flash", [arXiv:2509.01322](https://arxiv.org/abs/2509.01322) | Zero-computation experts with a controller holding the average, at 560B |
| Raposo et al., "Mixture-of-Depths", [arXiv:2404.02258](https://arxiv.org/abs/2404.02258) | Variable compute per token over layers |
| Zhang et al., "MoEfication", [arXiv:2110.01786](https://arxiv.org/abs/2110.01786); Komatsuzaki et al., "Sparse Upcycling", [arXiv:2212.05055](https://arxiv.org/abs/2212.05055) | Phase 2's conversion methods |

### 4.3 What is genuinely new (Opinion)

The Arabic-versus-English routing analysis (E4) is the one new angle. The mechanism is a re-implementation of AdaMoE / MoE++ / LongCat-style null experts at tiny scale. The repo is candid about this (`docs/VISION.md` cites them).

### 4.4 Evidence (Verified, `results/e0_runs.csv`)

- CPU harness checks pass: gradient flow, overfit, bit-exact resume after SIGKILL, export to stock `Qwen3MoeForCausalLM` with fp32 logits within 1.7e-6.
- CPU throughput: top-4 MoE 0.59 to 0.65 of dense tokens/hour.
- D1's budget controller: every η in the sweep (0.0003 to 0.3) **failed** the pre-registered budget error under 0.05 (errors 0.22 to 0.65), with the per-layer mean swinging between about 0 and 4 at η 0.01. The mechanism the main experiment depends on is not yet controllable.
- No T4 run (`docs/E0.md`: "the T4 measurement has not run").

### 4.5 Compute (Estimate)

Repository total about 530 T4-hours without E7, at an assumed 4 TFLOPS effective (`docs/ROADMAP.md` §5). Checked with 6ND: E1 (8 runs x 1B tokens at 41M active) is 2.0e18 FLOPs, 84 T4-hours at 10% MFU, and loop dispatch overhead plausibly doubles that, which matches the repo's 160. Full programme 7.6e18, about 26 v4 or 36 v5e chip-hours at 30% MFU. 17 to 34 weeks of free Colab for Phase 1 alone (repo figure).

### 4.6 Commercial role (Opinion)

None. MoE raises total parameters (98M total for 41M active), which costs memory, the binding constraint for on-device Zaki-Chat and TWLM. MoE pays off in serving throughput at scale, which Saqr does not have.

### 4.7 The experiment that validates or kills it (Opinion)

First fix or replace the budget controller (auxiliary-loss-free bias update per Wang et al. 2024 is an established option) and pass the η rule on `micro-d1`. Then E1 staged as the repo's option (a): static top-3, top-4 and D1 only (about 60 T4-hours); **kill** if L(top-3) minus L(D1) is under 0.005 nats. A cheaper, more novel alternative: run E4's Arabic-versus-English routing analysis on an existing open MoE (for example OLMoE, whose weights, data and code are public) as inference only, a few T4-hours.

### 4.8 Verdict

| Level | Status |
| --- | --- |
| Theoretical advantage | Published by others at large scale (Verified) |
| Demonstrated result | None; controller fails at micro scale (Verified) |
| Reproducible result | Harness checks reproducible (Verified) |
| Production advantage | None; negative for on-device memory (Opinion) |

---

## 5. Public claims against repository evidence

| Claim (live site, fetched 2026-12-13) | Evidence | Assessment |
| --- | --- | --- |
| Research index: "How language models keep learning. How small ones call tools." | Programmes exist as repositories | Accurate as a description of questions (Opinion) |
| CGS page: a CGS model adds memory, identity state, curiosity and Fitra; "Each part has a test it must pass on its own." | Contracts and tests exist; at tiny size self-vector, Fitra, curiosity floor and Hebbian MQAR failed (`docs/V6.md` §3) | True as a plan; a reader may infer the parts work. Suggest adding "none has passed at scale yet" (Opinion) |
| CGS page and Sidra report: the model should "say when it is unsure"; "Calibration measures that flag queries outside what the model has learned" | `docs/ARCHITECTURE.md` §7: "No planned module carries this" | **Mismatch** (Verified). Remove or mark as evaluation-only |
| Sidra report: "Test-time adaptation that records new facts without rewriting the model's general reasoning" | HM-P1 showed no gain; knowledge injection untested | Stated as "design direction"; acceptable wording, no result behind it (Verified) |
| Sidra report dated "1 May 2026" | Text rewritten 2026-11-30 to remove v5 claims (website `AGENTS.md` changelog) | Show a "revised" date so the history is honest (Opinion) |
| TWLM page: the model "reads the result the application returns, and continues until the task is done" | TWLM v2 emits one call (D6); a failed attempt can appear as history; multi-step chaining is Wasl's router | **Partial mismatch** (Verified); no trained v2 model exists |
| TWLM page: "studies how small a model can be and still call tools reliably" | Harness and baselines exist | Accurate as a question |
| Company page: "we build language models and study how they learn" | No Saqr model in any product; Wasl page names third-party models | Accurate if read as research activity; Wasl page is honest (Verified) |
| Wasl page: GPT-OSS 120B, 20B, Llama 4 Scout; "Built with Llama" | Matches Wasl deployment docs | Accurate; the Llama attribution meets the licence's naming requirement (Verified text present) |
| Zaki | Not on the website | Consistent with no artifact (Verified) |
| Earlier v5 report (archived PDF, May 2026) described curiosity and self-vector dynamics as active | Design notes say they were disabled (`docs/lineage.md` §3.2) | Historical misstatement; no longer on the site (Verified) |

---

## 6. Compute reality across the portfolio (Estimate)

Free compute available (Verified sources, Estimate figures): one Colab free account; Google publishes no GPU type or weekly hours ([Colab FAQ](https://research.google.com/colaboratory/faq.html)); the repos plan on 10 to 20 T4-hours a week, 520 to 1,040 a year. TRC: no placement. Kaggle: excluded. Owner's computer: no GPU, and owner decision 24 (CGS) / 21 (D-MoE) keeps training off it.

| Programme | Remaining planned work, T4-hours (10% MFU, slowdowns applied) |
| --- | --- |
| TWLM | 90 to 250 |
| Zaki (alpha remainder + v0.4 ablations + v1) | 620 + 510 + 2,600, about 3,700 |
| CGS (ablations + race) | 400 to 700 |
| D-MoE | about 530 |
| **Total** | **about 4,700 to 5,200** (3,800 to 4,500 without the alpha remainder) |

At 520 to 1,040 a year, that is about 4 to 10 years. Running only TWLM plus the Zaki v0.1 measurement plus CGS's narrowed memory test is about 300 to 600 T4-hours: 4 months to a year. (Estimate)

The one measured MFU (10%) is on a 506M model with DeepSpeed on two GPUs; a single free T4 with smaller models, CPU-bound data streaming and session restarts may reach less. Every estimate here should be replaced by the throughput benchmarks each repo already plans (TWLM first 10 minutes, CGS §3, D-MoE E0). (Opinion)

---

## 7. Own base models from scratch, or fine-tune open weights?

### 7.1 Cost (Estimate, §2.6)

- From-scratch 0.5B on 20B tokens: 6.1e19 FLOPs, about 2,600 T4-hours, and the result has seen about 1/1,800 of Qwen3-0.6B's data.
- Continued pretraining of Qwen3-0.6B-Base on 2B Arabic tokens: 7.2e18 FLOPs, about 300 T4-hours.
- SFT of the same on 50M tokens: about 8 T4-hours. LoRA or QLoRA lowers memory further (Hu et al. 2021; Dettmers et al. 2023).

### 7.2 Licences (Verified, Opinion on fit)

| Base | Licence | Fit for an Egyptian startup releasing open weights and selling a product |
| --- | --- | --- |
| Qwen2.5 / Qwen3 small models, SmolLM2, Granite-4.0 nano, jais-family | Apache-2.0 | Best fit: commercial use, modification and redistribution with notice; no use-policy flow-down |
| Gemma 3 (270M, 1B) | Gemma Terms of Use; use restrictions must be included in downstream agreements; derivatives remain under the terms | Usable, but every derivative carries Google's restrictions and terms Google can update (Opinion) |
| Llama 3.2 | Community licence: 700M MAU threshold, "Built with Llama" attribution, acceptable use policy | Usable at Saqr's scale; attribution and naming obligations on derivatives |
| Falcon-H1 | TII Falcon LLM License | Read before use |
| xLAM, Hammer | CC-BY-NC-4.0 | Not usable commercially |

### 7.3 Strategic assessment (Opinion)

For Zaki, training from scratch is not a sensible primary strategy at Saqr's resources. It costs roughly ten times the compute of adapting an Apache-2.0 base and starts from a far weaker point. The owner's rule against distillation (D2) does not forbid fine-tuning an Apache base; a Qwen3-0.6B or SmolLM2 derivative can still be released openly under Apache-2.0 with notice, run in Zaki-Chat, and carry Saqr's tokenizer work only if the tokenizer is extended (AraToken shows tokenizer extension on Qwen3). The honest public framing would be "adapted from", which the proof rule requires anyway.

For TWLM, scratch training is defensible: at 50M there are few strong Apache bases, the compute is about 100 T4-hours, and Arabic is open ground. Run the fine-tune baseline (§1.9) so the decision rests on a number.

For CGS and D-MoE, scratch training is inherent to architecture research, which is why both should stay small (Opinion).

---

## 8. Research governance

| Practice | TWLM | Zaki | CGS | D-MoE |
| --- | --- | --- | --- | --- |
| Pre-registered pass/fail before runs | Ship budgets proposed, not confirmed (`eval/budgets.json`) | Bars proposed (Q1 open); alpha had none | Yes, `results/prereg/*.md`, committed before runs | Yes, `docs/EVAL.md` §8 at commit `12e51d1` before runs |
| One row per run including failures | Result JSON per eval | No eval files | Yes, CSV with config hash, git commit, hardware, prereg path | Yes, CSV; dev rows labelled "not an E0 result" |
| Thresholds unchanged after results | n/a yet | n/a | Yes (failed marks kept) | Yes (η sweep logged as fail) |
| Held-out selection of `best` | Yes (eval loss; audit proposes dev-set exact match) | No (training loss) | n/a | n/a |
| Contamination checks | Yes, both eval sets | Planned | Planned | Planned |
| Module contracts before code | n/a | n/a | Yes, six contracts | Design doc with options |
| Compute and terms consistency | Still Kaggle-only | Kaggle to Colab plan written; alpha continues with a known data bug | Colab only, TRC correctly "not available" | Same as CGS; AGENTS.md still says "TRC is accepted" |

All four labelled rows Verified from the files named. Assessment (Opinion): CGS and D-MoE governance would pass review at a university lab. Weaknesses are portfolio-level: (1) documents disagree across repos on TRC (and Actopoth's AGENTS.md still says the three research repos are "docs only", which is now false); (2) the proportion of planning text to experiments is very high; (3) every run so far was executed by an AI agent in a cloud sandbox on CPU, and no GPU run has happened in any programme in December; (4) Zaki's alpha continues against the repository's own finding that its data loop is broken (decision D3).

---

## 9. Scores (1 = none, 3 = plausible plan with partial evidence, 5 = reproduced results)

| Programme | Scientific rigour | Evidence of results | Feasibility at current resources | Strategic value |
| --- | --- | --- | --- | --- |
| TWLM | **4**: measured baselines on a fixed harness with CIs, contamination checks and generated `RESULTS.md`; loses a point for GPT-4o-derived Arabic data and no GPU validation | **2**: harness, tokenizer and baselines reproducible; no trained model | **3**: about 90 to 250 T4-hours fits months of Colab, but notebooks must leave Kaggle first | **3**: only programme with a concrete product slot (Wasl tool caller, on-device apps) and an uncontested Arabic niche |
| Zaki | **2**: good v1 plan and honest alpha record, but the alpha picks `best` by training loss, has no eval and runs on with a known data bug | **1**: only a training loss its own repo calls implausible | **1**: v1 needs about 2,600 T4-hours with no TRC; remaining alpha hours likely wasted | **2**: Zaki-Chat slot exists, but Apache models of the same size already fill it with 1,000 times the data |
| CGS | **4**: pre-registration, contracts, hashed configs, failed rows kept, thresholds held | **1**: every CGS-specific module failed or showed no gain; only known Mamba behaviour reproduced | **2**: 39M ablations fit Colab slowly; the race and the efficiency claim do not | **2**: closed, no product role; value is publications and research credibility |
| D-MoE | **4**: thresholds fixed before runs, honest failure logging, export checks | **1**: CPU harness only; the budget controller fails its pre-registered rule | **2**: about 530 T4-hours; E1 alone 8 to 16 weeks and blocked on the controller | **1**: no product role; MoE raises memory for on-device use; depends on an unvalidated Zaki |

(Scores are Opinion, grounded in the Verified evidence above.)

---

## 10. Recommendations (Opinion)

| Programme | Recommendation | Reasons and first step |
| --- | --- | --- |
| TWLM | **Continue, narrowed** | Cheapest programme with a product path and real novelty in Arabic. Port the notebooks to one Colab T4; run the 5.24B pretrain and SFT; run the fine-tune baselines (Needle 3 8L, SmolLM2-135M); apply the kill gate in §1.9. Resolve the GPT-4o data question before any public release. Correct the TWLM web page's multi-step wording |
| Zaki | **Pause** from-scratch v1; **stop** the alpha until the stream offset is fixed | Run v0.1 now (few hours). If the restart bug is confirmed, do not spend 620 T4-hours on the alpha. Build the product model by continued pretraining and SFT of an Apache-2.0 base, released as "adapted from"; keep the 32k Arabic tokenizer work as a tokenizer-extension experiment. Get a legal reading on Kaggle-trained weights |
| CGS | **Narrow** | Keep only the test-time memory question at 39M or below, against backbone-only and Gated DeltaNet baselines (P8). Drop self-vector and Fitra from the architecture unless a pre-registered task shows effect. No 124M race until a module has positive evidence. Publish results, including negative ones. Fix the "says when unsure" and calibration wording on the site |
| D-MoE | **Pause** | Mechanism already published at scale; controller fails at micro scale; no product role; competes for the same scarce T4-hours. If kept alive, do only the inference-only Arabic/English routing analysis on an existing open MoE |
| Portfolio | Fix the TRC record everywhere; one shared compute ledger | ZakiPipeline, D-MoE `AGENTS.md` and Actopoth say TRC is accepted; CGS and D-MoE roadmaps say it is not. Plans that depend on TRC (Zaki v1, D-MoE E0b) should be marked blocked |

---

## 11. Sources checked by this division on 2026-12-13

- arXiv API (`export.arxiv.org/api/query`): every arXiv identifier in this document returned the title and first author given here.
- Primary pages: BFCL in PMLR v267; Hugging Face model cards for Needle 2, xLAM-1b-fc-r, Hammer2.1-0.5b, Qwen3-0.6B(-Base), SmolLM2-360M, jais-family-590m, Falcon-H1-0.5B-Base, ALLaM-7B-Instruct-preview, SILMA Kashif 2B, Granite-4.0-350M, Gemma 3 270M; Gemma Terms of Use; Llama 3.2 Community License; OpenAI Terms of Use; Google Cloud TPU v4 and v5e specifications; `HeshamHaroon/Arabic_Function_Calling` card.
- Live website pages: `/en/research/`, `/en/research/cgs/`, `/en/research/twlm/`, `/en/research/sidra-cgs-report/`, `/en/products/`, `/en/products/wasl/`, `/en/company/`, and the sitemap.
- Venues are given only where the arXiv record's comment or journal field, or the primary page, states them; otherwise the arXiv identifier alone is given.
