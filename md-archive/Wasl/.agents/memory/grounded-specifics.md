---
name: Checkable specifics come from a source, never from memory dressed up as a finding
description: The grounding rule, the lookup note for any tool, weekdays from the clock, and the verified help lines.
---
Rule: one general rule in "# How to answer", in both prompt sizes (`GROUNDING`, `COMPACT_GROUNDING` in
`packages/core/src/router/systemPrompt.ts`): numbers, dates and weekdays, times, scores, schedules, prices, rates,
names, quotes and links only from a tool result, the user's messages, "# Now" or stable common knowledge; contact
details only from the prompt, a note or a tool result; what cannot be found or checked is said with the next step; a
citation only where the source says the claim. Fold narrower lines into it; do not add a line beside it for one case
(one topic, one city, one hotline, one model's quirk). The owner: "If you make it not do a mistake on a very specific
case, it does it on others anyway."

Rule: a figure is grounded too. Percentages and statistics are checkable specifics; a figure worked out from the
user's numbers is worked out with a tool (the calculator or code), never in the model's head; a figure that would help
but nobody gave (a result in a CV, a statistic) is said in words or left as `[X]%` for the user, the one placeholder
"Doing the task" and `DOCUMENT_NOTE` allow. A message that works on its own numbers (`arithmetic` in
`router/arithmetic.ts`: an operator or a percentage, or two numbers or more with words that ask for a sum, a share, a
rate or what is left, in English, MSA and Egyptian; dates, phone numbers, versions, names with a number and years are
not quantities) is offered the calculator, and the tool section then says to run every figure through it. Never a
word list alone for this: the number count is what keeps "how much is the iPhone" apart from a budget.

Rule: every tool call is judged the same way (`judgeLookup` in `router/grounding.ts`): failed, empty, off topic (no
source names the subject of the call's `query`), stale (a question about now, all on-topic sources dated more than
`STALE_DAYS` before the user's date) or ok. When the message needed a lookup (`needsLookup`) and none is ok, the next
pass gets `lookupNote`. Never per tool: a new tool gets judged by the same code, through `ToolOutput.empty` and
`ToolOutput.dates` when it can say them.

Rule: "# Now" lists today and the next 7 days with weekdays (`daysFrom`), computed from the user's calendar date in
their zone; models count weekdays wrong. Keep it short (about 55 tokens in English).

Rule: `HELP_LINES` (`router/helpLines.ts`) holds only numbers read that day on the line's own or a government site,
with `source` (https) and `checked`. A number that cannot be verified stays out; the code works with the table
empty, and then the prompt points to local emergency services and findahelpline.com. The lines reach a model only in
the care note (`wantsCare`), never every prompt. A low mood alone is not a sign of risk. `kind` is the source's
own label: an ambulance or police number is never listed as a support line (Egypt's 123 is the ambulance; 16328 is
the mental health hotline). `hours` and `also` say only what the source says: `24/7` only when it says so, `limited`
for set hours (Saudi Arabia's 920033360), absent when it says neither; the note repeats them as written.

Why (figures): the 2026-12-09 eval baseline (`evals/baselines/2026-12-09/`) had models add made-up percentages to a
CV, a made-up measurement to a children's explanation, and get a monthly budget wrong doing the sums in their head.

Why: on 2026-12-09 production answers stated a made-up crisis number (a country's ambulance number with a false
label), said "no matches today" from a six-day-old result and an off-topic one, invented a future date and a wrong
weekday, and cited a source that did not support the claim.
