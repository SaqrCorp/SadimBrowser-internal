# TWLM v2 audit and competitive plan (2026-12-06)

Scope: every doc, the `twlm/` package, the notebooks, the SFT build, the eval suite and the saved results at
`b8d5225`, plus public material on Cactus Needle 2 and 3 and on Jev (TypeSafe AI). Numbers below are measured
by a script in this repo unless marked as a vendor claim.

## Verdict

TWLM v2 is not yet set up to beat Needle 2. The model code is sound: masks, sinks, global layers, GQA, RoPE,
QK norm, the KV cache, Canon taps, loss shift and masking, init and parameter groups all check out. What
holds it back is data and measurement. Before this change the SFT set taught tool position instead of tool
choice, abstention came from 122 sentences, validation shared 58% of its requests with train, and the scorer
let malformed answers and wrong types pass. Those are fixed here. The rest needs GPU time or an owner decision.

## Competitors

| | Needle 2 | Needle 3 | Jev | TWLM v2 (plan) |
| --- | --- | --- | --- | --- |
| Size | 44.9M (2.2-bit, 14 MB) | 29M to 121M | not public | 50.9M with decision heads |
| Arabic | none: 0 Arabic pieces, an Arabic sentence is ~48 byte tokens | not checked | not stated | 16k bilingual tokenizer, 1.87 tokens/word (v1: 2.87) |
| Training | 115B pretrain + 38B post-train tokens, device-action domain | ~360B tokens (secondary source) | RLCD calibration | 5.24B pretrain tokens planned |
| Output | grammar-constrained call, top 5 tools by a retrieval head, confidence = min(head, decode) | same family | typed answers (yes/no, choice up to 255, score, box) as probability distributions, no free text | JSON `{outcome, call, message}`; typed bool, 0-10 score and choice (2-255) from calibrated heads |
| Public score | BFCL v4 42.6 (vendor) | BFCL v4 single turn 19.5 / 28.2 / 41.3 / 50.2 at 4 / 8 / 16 / 20 layers (vendor) | none | none yet |
| Our measurement | 52.0% exact, 53.3% BFCL rule on `eval/bfcl_v3_core.jsonl`; 5.7% exact, 35.8% tool name on `eval/arabic_fc.jsonl` | 8 layers (52.2M): 34.6% exact on core, 18.5% tool name on Arabic; 20 layers: 60.8% and 6.5% (2026-12-10 section) | not measured (hosted, no weights) | not trained |

Needle 2 by category (exact, core): simple 67, multiple 59, live_simple 39, live_multiple 22,
irrelevance 70, live_irrelevance 55. Its weak spots are argument values (46.8% of call cases), live many-tool
prompts, and anything Arabic. Its retrieval head drops all but 5 tools, which hurts on long live tool lists.

Jev is a different product: a calibrated classifier for typed decisions, with function calling only as a
Choice question. Its documented weaknesses are counting, arithmetic, dates and a first-option bias. TWLM
competes with it only if it gets typed decision heads with calibrated probabilities (D2).

Tiny open models set the bar Needle does not: on BFCL v4, Qwen3-0.6B scores simple 86.5, multiple 86,
live_simple 61.2, live_multiple 56.1, live_irrelevance 79.2, and Hammer2.1-0.5b gets close with function
masking and irrelevance augmentation. Both are 10x TWLM's size, so they are a ceiling, not a target.

## Update 2026-12-10: Needle 3 measured, small open models

Needle 3 ran through `scripts/predict_needle.py` (`--package cactus`) on CPU, scored by `train.py score`.
The 4, 8 and 16-layer subnetworks come from the published checkpoint through `scripts/export_needle3.py` (W4A8;
the vendor's 2-bit export is not public), and the published 20-layer archive (2-bit) runs as shipped. Parameter
counts are from the checkpoint. Full tables in `eval/README.md`; result files `results/eval_needle3*.json`.

| Exact, ours | Needle 2 | N3 4L | N3 8L | N3 16L | N3 20L W4 | N3 20L published |
| --- | --- | --- | --- | --- | --- | --- |
| Parameters | 44.9M | 29.2M | 52.2M | 98.1M | 121.0M | 121.0M |
| BFCL v3 core (n=1200) | 52.0% | 19.8% | 34.6% | 51.2% | 59.2% | 60.8% |
| core, call cases | 46.8% | 7.4% | 25.1% | 43.0% | 52.4% | 50.6% |
| core, no-call cases | 62.5% | 44.8% | 53.5% | 67.8% | 73.0% | 81.2% |
| Arabic, tool name (call cases) | 35.8% | 12.2% | 18.5% | 31.5% | 21.8% | 6.5% |
| Arabic, exact call cases | 5.0% | 0.2% | 0.5% | 0.5% | 2.8% | 1.8% |

What it means for TWLM:
- At 50M the bar is still Needle 2. Needle 3 at the same size (8 layers) is 17 points lower on core. The
  release ship bar (beat 52.0% on core) needs no change to stay the harder one at this size.
- The ratio between depths matches the vendor chart: 8 layers 28.2 vs 20 layers 50.2 on their BFCL v4 run,
  34.6 vs 60.8 on ours. The two runs use different cases and rules, so only the ratio compares.
- Arabic is open ground. No Needle picks the right tool in more than 35.8% of Arabic call cases, and Needle 3
  at 20 layers mostly declines (74% of no-call cases right, 6.5% tool name on call cases).

Open models of 0.27B to 1.2B, each from its own source and harness, so they compare with each other only within
one source and not with our core numbers:

| Model | Size | License | Score | Source |
| --- | --- | --- | --- | --- |
| FunctionGemma 270M | 270M | Gemma terms (gated) | BFCL simple 61.6, multiple 63.5, live simple 36.2, live multiple 25.7, irrelevance 73.7 | model card, `google/functiongemma-270m-it` |
| FunctionGemma 270M | 270M | | BFCL v4 single turn 46.6 | Cactus chart (below) |
| LFM2.5-350M | 350M | lfm1.0, with a 10M USD annual revenue threshold | BFCLv3 44.11, BFCLv4 21.86 | model card, `LiquidAI/LFM2.5-350M` |
| LFM2.5-350M | 350M | | BFCL v4 single turn 59.1 | Cactus chart |
| Granite-4.0-350m (FC) | 350M | Apache-2.0 | non-live simple 61.67, multiple 84.50, live simple 61.24, live multiple 42.36, irrelevance 60.84 | BFCL leaderboard CSV |
| Hammer2.1-0.5b (FC) | 0.5B | | non-live simple 62.42, multiple 81.00, live simple 56.59, live multiple 54.42, irrelevance 80.79 | BFCL leaderboard CSV |
| Qwen3-0.6B (FC) | 0.6B | | non-live simple 64.17, multiple 86.00, live simple 61.24, live multiple 56.13, irrelevance 80.84 | BFCL leaderboard CSV |
| xLAM-2-1b-fc-r (FC) | 1B | | non-live simple 64.17, multiple 82.50, live simple 68.22, live multiple 52.80, irrelevance 64.47 | BFCL leaderboard CSV |
| Llama-3.2-1B-Instruct (FC) | 1B | | non-live simple 44.00, multiple 50.50, live simple 31.78, live multiple 7.31, irrelevance 51.57 | BFCL leaderboard CSV |

Sources, opened 2026-12-10: the Needle page https://cactuscompute.com/needle and its chart
https://raw.githubusercontent.com/cactus-compute/cactus/legacy/assets/benchmarks.svg (BFCL v4 single turn,
3,641 rows, Needle 3 through the 2-bit binary with its confidence gate on, others at f16 under vLLM); the
leaderboard file https://gorilla.cs.berkeley.edu/data_overall.csv; the model cards on Hugging Face.

The Qwen3-0.6B line under "Competitors" gives simple 86.5; the current leaderboard file has non-live simple
64.17 (multiple, live simple and live multiple agree). Use the file.

Arabic tool calling at this size has one public reference: AISA-AR-FunctionCall
(https://arxiv.org/abs/2603.16901) fine-tunes FunctionGemma 270M on Arabic and reports parse failures falling
from 87% to under 1% on its own held-out set. No sub-1B model reports a score on a shared Arabic benchmark.

## Fixed in this change

| Finding | Before | After |
| --- | --- | --- |
| Tool position bias | in Glaive 2-tool rows the called tool was first in 4,594 of 4,594 | tools shuffled per row, seeded by the row (`shuffle_tools`); 1,566 first vs 1,482 second |
| Repeated requests | one Glaive request appeared 373 times; `no_tool_found` was 3,932 rows over 122 requests | at most 5 rows per (request, outcome) (`cap_repeats`, `--max_per_request`); 12,257 rows dropped |
| Scarce, easy abstention | after the cap only 333 `no_tool_found` rows | 25% of success rows also get a copy without the called tool (`mask_called_tool`, Hammer-style function masking, `--mask_frac`); 2,926 added, 3,105 in train |
| Held-out split | split by tool set; 58% of validation requests verbatim in train; the contamination check was a tautology | split by normalised request; the check now compares requests |
| Dedup lost labels | rows that differed only in `message` counted as contradictory (1,466 `request_input` rows lost) | contradictions compare outcome and call; 107 conflicts dropped instead of 1,573 |
| Source-order SFT | train file was written source by source and read through a 1,000-row buffer | train rows shuffled in the build; the SFT notebook also sets `--shuffle_buffer 30000` |
| First-line requests | `split_prompt` kept only the first line of a multi-line request (validation, contamination) | the whole request, up to the history block |
| Scorer types | `"10"` matched `10`, `"true"` matched `True`, `!?:;()'"` were stripped | BFCL AST rules: strict types, BFCL's own string standardisation, schema check required for exact |
| Scorer abstention | a `success` answer whose call did not parse counted as a correct abstention | needs a readable answer, no call and a non-success outcome; `bfcl` keeps BFCL's looser rule beside it |
| Scorer reporting | one exact number mixed calling and abstaining | `exact_call`, `exact_no_call`, and precision/recall per outcome label |
| Resume crash | `training_state.json` stores no best yet as `null`; resuming compared a float with `None` | `TrainState.from_dict` reads `null` as no best |
| fp16 NaN | an all-masked SFT batch returned `x.sum() * 0`, inf * 0 in fp16 | summed in fp32 |
| Docs | `eval/README.md` called Needle 2 26M | 44.9M; table rescored |

The rebuilt SFT set (`results/sft_build_report.json`): 16,790 train / 843 validation rows, 5.7M train tokens,
outcomes success 12,045, no_tool_found 3,105, request_input 1,555, tool_error 85. It is smaller and more
honest. It still has no Arabic and no `invalid_request`.

The masking can mislabel: a remaining tool may still serve the request under a different name. It skips
remaining tools whose names share a content word with the called one, which removes the obvious cases, not all.
A teacher pass (D5) should verify masked rows before the first real SFT run.

## Owner decisions, implemented

The owner answered the open decisions on 2026-12-06: D2 yes, D3 yes, D5 no teacher model, and a pretrain mix
"enough to compete". What was built (measured numbers in `results/`):

| Decision | Built |
| --- | --- |
| D3 tokenizer | `tokenizer/twlm16k.model`: BPE 16,384, trained by `twlm/tok_train.py` on 40% Arabic text (`tokenizer/twlm16k.mix.json`), markers plus `<\|rate\|>`, `<\|opt\|>` and `"\n"` as single pieces. On held-out text Arabic costs 1.87 tokens per word (v1 2.87) and English 1.82 (v1 1.86); byte fallback falls from 3.2% to 0.3% of Arabic tokens (`results/tokenizer_fertility.json`). `twlm50` is 50.83M parameters, the D8 target. |
| D2 decision heads | bool, 11-bin score and a pointer head over `<\|opt\|>` tokens (2 to 255 options), all read from the `<\|rate\|>` token in one pass (`twlm/model/twlm.py`, `twlm/decide/`). The decision set (`results/decisions_report.json`): 43,969 train rows, 8,781 Arabic, from the SFT labels read as relevance, argument-completeness and tool-choice questions, plus BoolQ, STS-B, ARC, CommonsenseQA and banking77. `calibrate` fits a temperature per head and reports ECE before and after. |
| D5 no teacher | Arabic SFT rows come from HeshamHaroon/Arabic_Function_Calling with inferred schemas, value checks and rejection of invented values (`twlm/sft/arabic_fc.py`); 9,421 of 26,235 train rows are Arabic, with an Arabic no-tool message. Masked rows stay unverified. |
| Pretrain mix | weighted by tokens with epoch caps (`twlm/data/streams.py`); English 44%, Arabic 42% (fineweb-2 MSA web, Wikipedia, some Egyptian), code 13%, SFT train rows in the locked format 0.7%. Raw ToolACE, Glaive and Hermes leave pretraining, so it never sees an SFT validation request. A hash holdout gives every source an eval share with the loss logged per source, and a WSD schedule lets a run cut short still decay. |

New eval: `eval/arabic_fc.jsonl`, 600 Arabic cases in five dialects, 200 of them no-call (`eval/README.md`).
CI now runs ruff and pytest on every pull request (`.github/workflows/ci.yml`).

## Open findings, by priority

P1, needs a change and a measurement:
- Fixed: pretraining repeated small tool corpora 50 to 430 times and saw SFT validation requests; pretrain
  eval was all English and its Arabic split was the training split (see "Owner decisions, implemented").
- `best` for SFT is chosen by validation loss. Choose it by generation exact match on a BFCL dev set (the 1,734
  cases outside core) so the checkpoint that calls best wins, not the one with the lowest loss.

P2:
- Dense T x T attention with a bool mask per layer (`twlm/model/layers.py:155`, `twlm/model/twlm.py:59-74`):
  about 30% of attention FLOPs are wasted on masked blocks. One shared mask, chunked local attention and
  `enable_gqa` would cut it.
- Rank 0 does not prefetch (`twlm/train/feed.py:73-89`), Hub pushes block training (`twlm/train/loop.py:230`,
  `twlm/train/hub.py:45-70`), and `.item()` syncs every micro step (`twlm/train/loop.py:258-259`).
- A weights-only resume replays data from the start (`twlm/train/loop.py:118`).
- DeepSpeed fp16 skips overflow steps without a bound and allows `min_loss_scale: 1`
  (`twlm/train/backend.py:35`).
- Weight decay applies to the tied embedding (`twlm/train/optim.py:10-18`).
- SFT packs to 2,048 tokens while the median prompt is about 150; nothing trains on prompts over 2,048, while
  BFCL live prompts run longer.
- Schema mismatch with BFCL: `default` in 6.3% of train rows vs 71% of BFCL, `enum` 4.7% vs 61%, three or more
  arguments per call 20% vs 63%. ToolACE rows still use `"type": "dict"` and Python type names (18.5%).
- Glaive takes its first 30,000 parsed rows (`twlm/sft/build.py:34`, `max_rows`), and 765 ToolACE rows read
  "Role definition:" as the request.
- `request_input` labels are heuristic (`twlm/sft/parsers.py:281`), `tool_error` results are cut at 300
  characters (`twlm/sft/parsers.py:330,339`), and there are no `invalid_request` rows.
- The Needle latency numbers ran under CPU contention, and `results/preds/*.meta.json` is not committed.

P3: `twlm/model/io.py:35` loads with `strict=False` and ignores missing keys; `twlm/sft/schema.py` crashes
on `required: true` and its `type_ok` does not know tuples; there is no fp16 test, no independent attention
reference test and no test of the notebook commands; `metrics.jsonl` is not pushed; there is no world-size
check.

## Plan to compete

Ordered by expected gain per GPU hour. Items 1 to 3 need no new decision.

1. **Measure like BFCL.** Done here for the scorer; Needle 3 is benchmarked (2026-12-10). Next: pick `best` by
   dev-set exact match.
2. **Decide the outcome before the grammar.** Generate `{"outcome":"` first, read the outcome distribution from
   the log-probs (D1 already puts confidence there), then constrain the call with a JSON-schema grammar built
   from the shown tools. A grammar applied from the first token can cost up to 29.5 points of abstention
   accuracy; applied after the outcome, it removes malformed calls and wrong types for free. This is how a 47M
   model beats Needle's 46.8% on argument values.
3. **Data that looks like the test.** More tools per prompt (BFCL live has many), `enum` and `default` in
   schemas, three or more arguments per call, long prompts up to the context, near-miss distractors from our own
   sources (never xLAM), and When2Call-style call / ask / cannot triples on the same request.
4. **Teacher distillation (D5).** A larger open model writes and checks targets: verifies masked rows, labels
   `request_input` and `invalid_request`, writes Arabic and mixed rows, and produces sequence-level targets.
   Logit distillation needs a shared tokenizer, so sequence-level is the practical form.
5. **Arabic (D3).** The 16k bilingual tokenizer cuts Arabic cost from 2.88 tokens per word; with an Arabic SFT
   set (HeshamHaroon/Arabic_Function_Calling, Apache-2.0, 50.8k rows with known value errors; AISA-ArabicFC) and
   a translated BFCL held-out set, Arabic is the one axis where Needle 2 has nothing.
6. **Preference training on outcomes.** DPO on call vs ask vs cannot pairs beats SFT alone in the When2Call
   results; cheap after SFT.
7. **Typed decision heads (D2).** Calibrated yes/no and choice heads are what Jev sells; with D2 the same model
   answers both kinds of question.
8. **Pretrain efficiency.** Fix the mix (P1 above), a WSD schedule so the run can stop at any point, and Muon
   (reported 1.3x to 1.4x tokens to target; Newton-Schulz in fp32 on T4).
9. **RL last.** GRPO with an exact-match reward is unproven at 50M; try it only after 1 to 6.

## Decisions needed from the owner

- **D6:** parallel calls stay out for now; BFCL parallel categories are not in the suite.
- D2, D3, D5 (no teacher) and the pretrain mix are decided and built; item 4 is out while D5 is no.
