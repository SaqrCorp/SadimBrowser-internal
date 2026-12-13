# Design: what people see from this pipeline

Status: draft, 2026-12-09. The pipeline has no app. People see its outputs:

- the model card on the Hub;
- evaluation reports and the scoreboard;
- data and ablation reports;
- training dashboards (trackio);
- the words Zaki-Chat and Wasl use about the model.

This file sets the rules for those outputs. It does not invent new rules. It
points to the ones Saqr Tech already uses:

| Rules | Where |
| --- | --- |
| Brand, palette, icons, layout | `SAQR_AGENT_INSTRUCTIONS.md`, sections 1 and 2 |
| Who Saqr Tech is, status labels | `brand/SAQR_TECH.md` (wins on conflict) |
| Interface rules (targets, type, Arabic, direction, motion, contrast) | SaqrCorp/Wasl `docs/UI_PRINCIPLES.md` |
| Writing voice and the English and Arabic word list | SaqrCorp/Wasl `docs/VOICE.md` |
| Calm interface, no decoration | SaqrCorp/Wasl `.agents/memory/calm-chat-ui.md` |
| Local evaluation app (sharp corners, 11 px minimum) | SaqrCorp/twlm-playground `docs/STYLE.md` |

When Wasl and the Playground disagree (Wasl uses pills, the Playground sharp
corners), follow the rules of the repository the screen lives in.

## Model card

The model card is the most-read thing this pipeline makes. Zaki weights may
be released openly (owner decision D1, 2026-12-09), so the card is written for
the public from the first draft. OALL requires at least 200 characters and
licence metadata (`docs/RESEARCH.md`, section 5.4).

- **Two languages, each written natively.** The English card goes in
  `README.md`, and the Arabic card follows it under its own heading (or goes in
  a separate `README.ar.md` if the Hub page becomes too long). Arabic is never
  machine-translated.
- **Order:**
  1. What the model is, in one sentence.
  2. Status label.
  3. How to run it.
  4. Scoreboard.
  5. Training data and tokens.
  6. Limits and known failures.
  7. Licence (`[CONFIRM]`, Apache 2.0 recommended; `docs/ROADMAP.md` Q2).
  8. How to cite.
- **The answer comes first.** The first line says what the model is and what
  it is for, not how it was made.
- **Numbers come from files.** Each table names the result file it was read
  from. A missing number is "not measured", never left blank or estimated.
- **Comparisons are fair.** Show every comparator from the scoreboard,
  including the ones Zaki loses to. Show the training-token column. Show
  confidence intervals.
- **No non-commercial test sets.** ArabicMMLU and MadinahQA are CC BY-NC 4.0.
  Their scores stay in `results/internal/` and never appear in the card, a
  report, a chart or the Arabic mean we publish (owner decision D10,
  2026-12-09).
- **Limits are stated plainly.** For example: "Trained on 13B tokens. It makes
  factual mistakes more often than models trained on trillions of tokens."
  Saqr Tech's first principle: "Our models state what they do not know."
- **No hype words.** No "first", "only", "revolutionary", "world-class",
  "next-generation", "state-of-the-art" (`SAQR_AGENT_INSTRUCTIONS.md`,
  section 1.5).

## Reports and charts

These apply to evaluation, data and ablation reports, whether Markdown or
HTML.

- **Colours** come from the Saqr palette. Ink `#14171D` is primary, slate
  `#535B68` is secondary, and gold `#DAA842` is the one accent. Gold text on
  light surfaces is `#8A6420` (5.07:1). Zaki gets the accent, and every other
  model is ink or slate.
- **Never colour alone.** Every series has a label or marker. Every state has
  words.
- **No decoration.** No gradients, glows, pulsing dots, gold bars or eyebrow
  labels (`calm-chat-ui.md`).
- **Tables before charts.** A chart is added only when a trend needs it, such
  as loss over tokens or score over training. Numbers are right-aligned, with
  one decimal for percentages and the interval beside the score.
- **Type.** Sora for Latin text, IBM Plex Sans Arabic for Arabic, JetBrains
  Mono for code. Body text 16 px, Arabic 17 px with line height 1.8. No
  letter-spacing or italics on Arabic. Lines of 50 to 75 characters.
- **Direction.** Arabic sections set `dir="rtl"`. Mixed text uses
  `dir="auto"`. HTML layouts use logical properties so one stylesheet serves
  both directions.
- **Accessibility.** Contrast of 4.5:1 for text and 3:1 for chart lines. A 2
  px focus ring. Readable at 320 px wide.

## Words

From Wasl `docs/VOICE.md`:

- Plain and declarative.
- Warm, not chummy.
- Honest about what is unknown.
- No em dashes or exclamation marks.

Terms specific to this pipeline:

| Use | Not | Arabic |
| --- | --- | --- |
| model files (user-facing) | checkpoints | ملفات النموذج |
| Zaki 500M | Zaki 1B, Zaki-1B-Alpha | زكي 500M |
| alpha | beta, preview (unless the status changes) | ألفا |
| not measured | N/A, TBD, blank | لم يُقَس |
| trained from scratch | built from the ground up, homegrown | دُرِّب من الصفر |
| In development | coming soon, launching | قيد التطوير |

## Training dashboards

trackio is internal. Its runs are named `<model>-<stage>-<run-id>`, for
example `zaki-500m-pretrain-v1a`. Each run logs held-out loss per source, not
only training loss, so a falling training loss can never be mistaken for
progress (`alpha/PROVENANCE.md`, finding 2).
