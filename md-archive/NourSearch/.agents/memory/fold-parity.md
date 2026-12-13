---
name: Fold parity with Wasl
description: Nour folds Arabic with the same SEARCH_DROP and SEARCH_FOLD tables as Wasl, through one module.
---

**Rule:** every document and every query goes through `packages/text` (`fold`, `tokenize`, `stem`). Its
`SEARCH_DROP` and `SEARCH_FOLD` equal Wasl's (`server/src/db/searchIndex.ts`); `packages/text/test/parity.test.ts`
compares them with the copy in `wasl-tables.json`. Nour's own additions live apart in `EXTRA_FOLD`.

**Why:** Wasl's `web_search` will send questions to Nour (v0.2). If the two fold differently, a word Wasl matches in
a result is not the word Nour indexed, and «اهرامات الجيزه» stops finding «أهرامات الجيزة».

**How to apply:** a change to either table is made in both repositories in the same week, with `wasl-tables.json`
updated to the new Wasl commit. Never fold text inline elsewhere; import from `@nour/text`. Changing a fold means
rebuilding the Wikipedia shards and re-indexing D1.
