---
name: Fix failure classes, never instances
description: The owner's rule for every harness, prompt and output fix: name the class a bug belongs to, fix the class with one general rule or mechanism, and test the class with varied cases.
---
Rule: when a model does something wrong, name the class of failure it belongs to and fix that class with one
general rule or one general mechanism that covers every model, language and topic. Never add a prompt line, an
example, a regex, a tag list or a per-model flag that names the one case seen (one team, one city, one hotline, one
tag name, one model's quirk). The only specific things allowed are unavoidable data (a verified table of numbers, a
model's documented sampling), and data is never the rule itself: the rule must still hold where the data has no row.

Classes found so far (2026-12-09, from the owner's own chats and production logs):

| Class | General rule or mechanism | Not this |
| --- | --- | --- |
| Invented checkable specifics (numbers, contact details, dates, weekdays, scores, fixtures, prices, sources) | One grounding rule: specifics come from a tool result, the user's message, the clock or stable common knowledge, else say what could not be found; when a turn needed a lookup and none gave anything usable, the answer is told so; dates and weekdays are computed from the clock; contact details only from verified data | A line about one hotline, one league or one date |
| Call-shaped text in an answer (any tag, JSON or function-call shape) | One recogniser for text that resolves to a tool on offer with arguments: run it through the normal tool path, or withhold it and retry once | Adding one more model's tag name to a list |
| Reasoning leaks and duplicated answers | Reasoning markers detected for every model by shape, text before a stray close is reasoning; a duplicated-block check on every answer | `opensThink` set on the one model that leaked once |
| Empty, cut or stalled answers marked done | One completion check on every ending (empty, no finish, length, cut mid-structure, far short after a stall): retry or hand over before text, else an honest error with Continue | A check for one provider's empty reply |
| Arabic dialect not mirrored (formal Arabic for an Egyptian, Gulf, Levantine or Maghrebi message) | One detector by marker words for every dialect (`dialect.ts`), the same in the product and the evals; "# Reply language" per message names the variety and its everyday words, the newest message over the welcome's choice | A line for Egyptian only, or one model's register flag |
| Figures from nowhere (invented statistics, sums done in the head) | Percentages and statistics in the grounding rule, a figure nobody gave as words or `[X]%`; the calculator offered for any message that works on its own numbers (`arithmetic.ts`, a count of numbers plus intent, dates, phones, versions and years left out) with a line to run every figure through it | A line about CV bullets or one budget |
| Over-asking and missing the user's state | Answer first with a useful default, at most one or two questions that change the result, after the useful part; notice and acknowledge feelings in any topic | A note for study plans only |

How to apply:
- Before writing a fix, write the class in one sentence and list three other cases in it that the fix must also
  catch (another model, another language, another topic). If the fix would miss them, it is an instance fix.
- Prefer a mechanism (code that checks every answer) over a prompt line; prefer one short general prompt line over
  several narrow ones, and fold or delete the narrower lines it covers (small models follow fewer rules better,
  docs/HARNESS.md "Small models").
- Tests are tables or property-style: many varied inputs across English, MSA and Egyptian Arabic, several models'
  styles and topics, plus look-alikes that must not trigger. The production example may be one row, never the test.
- Evidence from users' chats stays private: describe the failure, never quote the message, in code, tests, commits
  or docs.
