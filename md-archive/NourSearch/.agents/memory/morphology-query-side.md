---
name: Arabic morphology on the query side
description: Plurals, clitics and dialect words are other forms of a query word, searched at a lower weight; documents keep their light stems.
---

**Rule:** `packages/text/src/morph.ts` `alternates` gives each Arabic query word its other forms (the singular or
plurals of `plurals.ts`, the MSA word of a dialect word, a clitic cut the index confirms with `acceptsClitic`). They
are searched as light stems, the keys the builder already writes, at `ALTERNATE_WEIGHT` (below 1), and a result that
passes the full-term rule only through one keeps `ALTERNATE_FIT` of its score. Never replace the word or its stem with
them, and never rank by root (`rootOf` is for a later `root:` operator). `plurals.ts` comes only from
`builder/src/morphology.ts` (Camel Morph MSA, CC BY 4.0, credited on About); CAMeL Tools' GPL databases stay out.

**Why:** precision first. An exact or stem match must still rank above another form; a root joins words far apart
(كاتب، مكتبة، كتيبة); the fold makes some plurals ambiguous (أعلام and إعلام). Keeping documents untouched added no
shard file (18,449 of 20,000) and kept the 40-query numbers (`eval/results/2026-12-11-morphology.md`).

**How to apply:** a new form goes through `alternates` and is measured on `eval/morphology.json` and the 40 queries
before it ships; a dialect row is a stop word (`frame`) or an expansion (`expand`, `ambiguous` when it is also an MSA
word). Regenerate `plurals.ts` with each Wikipedia release.
