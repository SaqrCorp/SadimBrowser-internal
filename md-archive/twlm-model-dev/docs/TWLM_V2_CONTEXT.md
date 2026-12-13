# TWLM v2 — Context, Vision, Lessons, Instructions (for the implementing agent)

You know nothing about this project. This file is the whole briefing. Read all of it before touching code.
Owner: Karim (solo founder, Saqr Corp, Egypt). He is not a professional engineer: **you review, enhance, run,
and smoke-test everything yourself; never hand him untested code, never ask him to debug your output.**

## 0. Rules for you
1. **Nothing is true until a script you ran says so.** `twlm.py` (v2, delivered with this file) was written
   without being executed. Task zero: run `python twlm.py` (self-test), fix it, keep the self-test.
2. **No claims without a reproducible script + saved result file.** Applies to code comments, READMEs,
   model cards, any website copy. A hypothetical landing page exists with invented numbers (41 ms p50,
   89% success, 240-task suite, "distilled from Qwen2.5-7B", 4,096 ctx) — **none of it is real; never reuse it.**
3. Code quality demanded by the owner: readable, organised, non-bloated. **No god files** (the old `train.py` is
   ~1,500 lines — split it into modules), no boilerplate/default look, well-chosen libraries, small functions,
   tests next to code. Never use Next.js, Supabase or Vercel. The desktop app (separate project) uses **Tauri, not Electron**.
4. Decisions marked **[DECISION]** belong to Karim. Implement the stated default, flag it, do not silently change it.
5. Be honest about failure: a true 55% beats a fake 85%. Report what ran, what didn't, what you could not verify.

## 1. What TWLM is
TinyWorkLM: a small model that turns a request + available tool schemas into a **structured action** (not chat).
Two capabilities:
- **Tool calling** (Needle-style): pick the right tool, extract arguments, or say honestly that no tool fits /
  more info is needed / the request is invalid / the call failed.
- **Typed decisions / "rating"** (Jev-style): single-pass boolean or scored decisions with a usable confidence. **[DECISION D2]**
  "rating" is interpreted as bool + 0–10 score decisions via small heads (see §4); Karim must confirm.

It must understand **English and Arabic prompts (and mixed)**; tool names/argument keys stay English identifiers.
Target: ~50M params, longer context than Needle 2 (reported 256-token sliding window) — design target 4,096.
Never a chatbot. "Safe-by-design": the model only *proposes*; a runtime validates and executes.
Reference points (vendor/third-party claims, unverified by us): Needle 2 (Cactus, ~45M, ~14MB at 2-bit),
Jev (TypeSafe AI, non-autoregressive typed decisions), FunctionGemma 270M (≈58% BFCL-style out of the box → ≈85% after
tuning, per a Google developer blog). Goal "beat them at the same size" is a **testable aspiration**, never a claim.

## 2. History you must know (v1, 19M — being replaced from scratch)
- v1: 19M params (d=384, L=16, 8192-vocab English tokenizer). Pretrained on Kaggle 2×T4 (DeepSpeed ZeRO-2, fp16) ~40k
  steps (~5B tokens) on a mix of tool-calling text, FineWeb-Edu, Arabic Wikipedia. Base model loops/chats — expected, SFT installs behaviour.
- SFT round 1 result on a **10-case** eval: 10/10 valid JSON, 10/10 outcome, 10/10 function name, **6/10 exact match**.
  Misses = dropped arguments on tools with ≥3 params; one miss was only a `confidence` float (0.95 vs 0.9) —
  proof that emitting a fixed text confidence teaches the model arbitrary constants (see D1).
- Overfitting signature: train CE 0.003–0.009 vs eval CE 0.025–0.033 flat from step ~3,400. Pick checkpoints by **eval loss** (`best`), stop early.
- v1 ablations (nano, 300 steps) were too short to rank anything. Redo properly (≥3k steps, ≥2 seeds, report noise).

### Data bugs already paid for (do not repeat)
1. **xLAM-60k `tools` is a distractor pool**; the called function is often not in it → schema/call mismatch. Source dropped.
2. Invariant for every example: `call.name ∈ names of tools shown`, and `call.args` keys ⊆ that tool's declared parameters.
   A check like `if available and name not in available` **silently skips when name extraction fails** — non-empty tools with
   zero extractable names must be rejected, never waved through. Validation runs on the *final* rows, not only in parsers.
3. Glaive v2 real shape: `system` + `chat` strings (not ShareGPT turns). Recovery dataset (`GurkanOz/tool-failure-recovery-trajectories`)
   is multi-file (`train/recovery_v3.jsonl`) with `kind` ∈ {tool_success, recovery, no_tool}. Always `peek` a dataset's raw rows before writing a parser.
4. Old `corrupt()` produced contradictory labels for identical prompts → replaced by self-consistent synthetic generation.
5. Template-synthetic data hits a finite-unique-prompt ceiling and gets memorised → expand with teacher-generated data (§6).
6. Builds must dedup prompts, fit token budget (trim distractor tools before dropping rows), and **abort the push if >2% rows fail validation**.
7. Re-peeking an already-pushed HF dataset shows OLD rows; a fix only exists after a rebuild + push. Likewise Kaggle notebooks
   **pull code from the HF repo** — a fixed file that was never pushed does nothing (this wasted days).
8. argparse `required=True` fired before custom validation; HF repos with nested checkpoint layouts need explicit tag paths.
9. Exact-match-only eval hides what matters. Report tiers (§8).

## 3. Old files (uploaded alongside; read them, reuse ideas, don't inherit the structure)
| file | what it is | verdict |
|---|---|---|
| `twlm.py` (old) | v1 19M architecture, no KV cache, all-local attention | replaced by v2 `twlm.py` |
| `pretrain.py` | pretrain-only DeepSpeed trainer (streaming data, HubSync, full-optimizer resume, TUI, RAM-safety flags `--shuffle_buffer_size/--max_buffer_input_shards/--max_doc_chars`) | mine for working logic; split into modules |
| `train_1.py` | same trainer + `--sft_mode` (masked loss iterator, `--init_from_checkpoint[_tag]`) | same; unify train/SFT cleanly |
| `sft_data_1.py` | SFT dataset builder: ToolACE/Hermes/Glaive/recovery parsers, validators, dedup, length-fit, synthetic generators | keep validators + invariants; replace templates with teacher data |
| `twlm_data.py` | field-driven `format_example`, `SPECIAL_MARKERS`, streaming mix helpers | keep concept; update for bilingual mix |
| `train_tokenizer.py` | SentencePiece BPE from a streamed sample, identity normalisation, byte fallback, digit split, marker tokens | keep recipe, retrain at 16k |
Do not modify the live v1 artifacts/repos. New work goes to **new repos [DECISION D7]** (owner-set: `SaqrCorp/twlm-50m-raw` for model files,
`SaqrCorp/twlm-50m-data-sft` dataset, public release `SaqrCorp/TWLM-50M-FC`; code comes from GitHub). Old: `SaqrCorp/twlm-raw`, `twlm-sft-alpha`, `twlm-sft-ckpt`.

## 4. Architecture (twlm.py v2 — implemented, untested)
~50.83M params (`estimate_params`), d=512, 19 layers, 8 heads / 2 KV heads (head_dim 64), SwiGLU FFN 1024, tied 16,384-vocab embedding (8.4M).
| choice | why / source |
|---|---|
| deep-thin, GQA, tied embeddings, SwiGLU | MobileLLM (arXiv 2402.14905) |
| local sliding window 512 + 16 sinks; **global attention on layers 0,3,7,11,15,18** | MobileLLM-Pro / Gemma-3 style; local keeps cost flat, global layers reach the tool schema anywhere in context |
| dual RoPE θ: local 10k, global 100k | starting values; validate with long-context retrieval eval (§8) |
| QK-RMSNorm, logit soft-cap 30, z-loss 1e-4, depth-scaled residual init | stability (v1 trained cleanly with these in fp16) |
| Canon depthwise-causal-conv layers (positions A,C) | kept from v1, cheap; **ablate** (v1 evidence inconclusive) |
| fused QKV / fused gate-up | fewer matmuls |
| KV cache + Canon state inside `forward(past=…, use_cache=True)` | single source of truth; cached decode must equal full forward |
| `segment_ids` intra-document masking | no cross-example attention when packing (pretrain *and* SFT) |
| loss only at `labels != -100` positions, no logits for masked prompt | large SFT memory/compute saving |
| optional decision heads (bool + 11-bin score) at `decision_pos` | Jev-style single-pass decisions; **off by default** (no unused params under ZeRO-2); enable for SFT, load with `strict=False` |
| QLinear fake-quant (STE) | later int8/int4 export; not needed for alpha |
Dropped vs v1: Hadamard/no-FFN variants, text `confidence` as a trained head. Known limits you should improve:
chunked cross-entropy (N×V float32 logits can be large), KV-cache trimming for local layers (not needed at 4k: ~40MB/seq fp16),
fused kernels/`torch.compile`, position-id support with packing, grammar-constrained decoding (lives outside the model).
If `zaki.py` (Karim's Zaki 0.5B architecture) is available, diff ideas against it — it was **not** seen when writing v2.

## 5. Tokenizer & bilingual (EN + AR)
- SentencePiece BPE, **vocab 16,384 [DECISION D3]** (v1 8,192 was English-only). Train on a streamed mix with **≥30% Arabic text**,
  plus JSON/code and tool-call text. Keep: identity normalisation (JSON/args must round-trip exactly), `byte_fallback`, `split_digits`,
  `add_dummy_prefix=False`, whitespace preserved. Markers: `<|system|> <|user|> <|assistant|> <|tools|> <|call|> <|result|> <|sink|>` + new `<|rate|>`.
- Required tokenizer tests: exact round-trip on Arabic (with/without tashkeel), mixed AR/EN, JSON with Arabic string values,
  Arabic-Indic digits; report tokens-per-word for AR vs EN (fertility); no `<unk>` on sampled text.
- Arabic handling is **data-side**: do not normalise inside the tokenizer. Augment with diacritised/undiacritised, alef/ya variants,
  Arabic-Indic vs Western digits in *requests* (args remain Western digits), MSA + Egyptian/Gulf/Levantine dialect, EN↔AR code-switching,
  transliterated names. Tool names, argument keys, enum values stay English.

## 6. Data plan
**Pretraining (streamed from HF, never bulk-downloaded)** — starting hypothesis, agent should justify or adjust:
EN educational web ~30%, Arabic ~30% (Arabic Wikipedia, ArabicWeb24, Hindawi books — verify availability/licence before use),
code+JSON ~10%, tool-calling text (ToolACE, Hermes, Glaive, recovery) ~30%. Use `segment_ids` packing, seq 2,048 first, then a short
4,096 context-extension stage. Token budget: measure real tok/s first; aim for as many tokens as Kaggle allows (small models benefit from ≫20 tok/param).
**SFT**:
- Sources: ToolACE, Hermes `func_calling_singleturn`, Glaive v2 (conservative), recovery trajectories — each via a parser **proven on peeked raw rows**.
- **Teacher distillation (primary new source)** **[DECISION D5: which teacher, licence, budget]**: one generation call yields
  (tool schema, user request in EN/AR/mixed, target in the locked format) so schema and call cannot drift. Seed with real API schemas
  (not invented tools). Cover: 1–6+ args, optional/default args, enums, nested objects, parallel calls (if D-format allows), no-tool,
  request_input (missing required), invalid_request (bad values), tool_error/recovery, distractor tools, Arabic and mixed prompts, rating/decision tasks.
- Gate: the §2 invariants + JSON-schema validity + language ID check + dedup + length fit. Karim (Arabic speaker) spot-checks ~100 Arabic rows.
- **Eval data is generated separately, from held-out schemas, and never enters training.** Keep a contamination check (schema-name + prompt n-gram overlap).
- Loss on target tokens only; pack with `segment_ids`; select `best` by held-out eval loss.

## 7. Output format
Prompt: `<|tools|>[…schemas…]\n<|user|>{request}\n<|call|>` (decision tasks end with `<|rate|>`).
Target JSON, compact separators, one object:
`{"outcome":"success|no_tool_found|request_input|invalid_request|tool_error","call":{"name":…,"args":{…}}|null,"message":str|null}`
- **[DECISION D1] default: REMOVE `confidence` from the generated text.** Compute confidence at inference from token log-probs over
  tool-name+argument tokens (min/mean), then calibrate on held-out data (temperature/isotonic), report ECE. Optional trained decision heads for rating tasks.
- Parallel/multiple calls: **[DECISION D6]** default single call for v1; schedule parallel as v1.1 (BFCL has it).
- `message`: short, in the user's language (AR prompt → AR message), no apologies/chat.

## 8. Evaluation (build this BEFORE training; it is the product)
Tiers, each reported separately and **per language (EN / AR / mixed)**:
outcome accuracy · function-name accuracy · schema-valid rate · argument-key accuracy · argument-value exact match · full exact match ·
no_tool / request_input / invalid_request precision & recall · calibration (ECE) · rating accuracy/MAE.
Also: (a) public benchmark — a BFCL subset, state version/categories; (b) long-context schema retrieval: gold tool at start/middle/end among
5/20/50 distractors up to 4k tokens; (c) latency/throughput script (tokens/s, time-to-first-token, memory) on **named hardware**, CPU and T4;
(d) ≥200 held-out cases minimum (10 is not an eval); seeds + CIs. Save results as files; any number published must cite its file.
Acceptance gates before anything is called "release": parity self-tests pass, eval tiers ≥ v1 on EN, Arabic measured honestly (even if low), no contamination.

## 9. Training pipeline requirements
- Stages: tokenizer → proper ablations (smoke/twlm20, ≥3k steps, ≥2 seeds: Canon on/off, global-layer layout, RoPE θ) → pretrain twlm50 →
  4k context extension → SFT → (decision heads / calibration) → eval → export. Each stage resumable from HF Hub, no manual bookkeeping.
- Environment: Kaggle 2×T4 (≈110 GPU-h/week, commit-mode, sessions time-limited), Colab for prototyping. **fp16 autocast only (no bf16, no FlashAttention-2 on T4)**.
  DeepSpeed ZeRO-2 fp16 worked in v1 — keep unless you prove better. HF token via native Kaggle/Colab **secrets**, never hard-coded.
- Streaming only; shuffle buffers/shard limits/`max_doc_chars` (a v1 launch was killed by host-RAM). Hub sync: `best` + `latest`, optimizer state, emergency save on interrupt.
- Starting hyperparameters (**unvalidated**): AdamW β=(0.9,0.95), wd 0.1, peak LR ~6e-4–1e-3 (tune on smoke/twlm20), warmup 1–2k steps, cosine to 10%, grad-clip 1.0,
  ~0.25–0.5M tokens/step. SFT: LR ~1e-5–5e-5, short warmup, eval every 100–200 steps, early stop on eval loss.
- Notebooks: thin launchers (install → pull code from repo → peek data → run) — logic lives in the package. **Push code to the HF repo before running; verify the pulled file is the new one.**
- Smoke tests (CPU, seconds): config/param-count, forward/backward, cached-vs-full parity, packing parity, tokenizer round-trip (AR/EN/JSON), data-builder invariants on fixtures,
  1-step train, checkpoint save→resume→identical loss, engine generate on a random model. CI-style `pytest`.

## 10. Your deliverables, in order
1. Run/fix `twlm.py` self-test; add `tests/`. 2. Refactor trainer into modules (data, model-io, optimisation, hub-sync, tui, cli) — no god files.
3. Tokenizer v2 + tests. 4. Eval harness + held-out sets (+ teacher-generated data pipeline with the gate). 5. Ablations (report noise).
6. Pretrain + ctx-extension notebooks. 7. SFT pipeline. 8. Inference engine package (`twlm_engine/`: load, generate with KV cache, sampling, logprob-confidence,
grammar-constrained decoding for the output format — valid-by-construction ≠ correct; document that). 9. Measure latency; write `RESULTS.md` with only measured numbers.
10. Model card/manifest (`twlm-manifest.json`) generated from result files, honest limitations section.
Out of scope now: compression/QAT export (hooks exist), Playground UI (separate Tauri project that consumes the engine over HTTP), hub/community features.

## 11. Open decisions for Karim (defaults in brackets)
D1 confidence via log-probs, not text [remove from target] · D2 "rating" = bool+score decision heads [yes, confirm] · D3 vocab size [16,384] ·
D4 context [train 2k → extend to 4k] · D5 teacher model, licence, API budget [unset — ask] · D6 parallel calls in v1 [no] · D7 new repo names [`twlm-50m-raw`, `twlm-50m-data-sft`, release `TWLM-50M-FC`] ·
D8 final param target [50.8M as configured; ±5% fine].
