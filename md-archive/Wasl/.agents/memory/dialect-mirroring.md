---
name: The reply's Arabic is named per message
description: "# Reply language" names the variety of the newest message (or the welcome's choice) with everyday words as anchors; one detector for the product and the evals.
---
Rule: which Arabic a reply is in is worked out for every message and written last in the hidden prompt, in both
prompt sizes, as "# Reply language" (`router/varietyLines.ts`). `detectDialect` (`packages/core/src/dialect.ts`) reads
the newest message: Egyptian, Gulf, Levantine or Maghrebi by marker words (one strong marker, or two weak ones, more
than any other dialect), formal Arabic by formal words (هل, لماذا, سوف, لم) or a long sentence with no marker, else
null. Words are matched whole after the spellings that vary are made one, with و and ف joined to the next word; code
and links are left out. Taa marbuta stays apart from haa (إيه and آية).

Rule: the newest message decides over the welcome's `dialect`; the choice applies only to a message that shows none
(short, English, words two dialects share), and with neither there is no section. The section names the variety and
gives a handful of its everyday words (`DIALECT_WORDS`), so a slide into formal Arabic is visible against them.
Documents the user will keep stay in MSA (docs/VOICE.md, "Dialect input"). `profileLines` no longer carries the
dialect: one place only, so the two cannot disagree.

Rule: the evals judge an answer's register with the same markers (`dialectMarkers`, `detectDialect` from
`@wasl/core` in `evals/src/checks.ts`). Add a marker to the core lists, never to the eval. A marker must not be a
common formal word (دول "countries", أبي "my father", توا "just now", هون "take it easy"): put such a word in `weak` or
leave it out.

Why: in the 2026-12-09 eval baseline the gpt-oss models answered 0 of 9 Egyptian cases in Egyptian although the
prompt said "answer in the user's dialect"; a general rule without the variety named and shown was not enough.
