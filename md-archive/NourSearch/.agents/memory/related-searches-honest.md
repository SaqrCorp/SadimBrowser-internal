---
name: Related searches never claim what people search for
description: Nour keeps no query log, so related searches come from the page and the index and are never labelled as other people's searches.
---

**Rule:** the list after the results is "Related searches" («عمليات بحث ذات صلة») and the panel's short list is "See
also" («انظر أيضًا»), never "People also search for" or any wording about other people. Each link comes from the
index or the page (`worker/src/related.ts`): the panel article's lead links, titles among the matches that carry the
query's main words, and subjects several outlets' headlines named that day. None is the query again, none is on the
page already, and none carries a word `suggestable` (`worker/src/safe.ts`) refuses, at any safe search level.

**Why:** Nour keeps no query log (`docs/SECURITY.md`, `docs/VISION.md`; query logging is an open question in
`docs/ROADMAP.md`), so a label about what people search for would be a claim with nothing behind it, against the
proof rule. Suggestions are Nour's own words, not answers to what was typed, so they hold to the Strict list and
self-harm words even when the reader turned safe search off. Requested as feature B4 on 2026-12-11.

**How to apply:** a new source of related searches must come from data Nour holds, keep `nearSame` and
`suggestable`, and stay inside `RELATED` (8). If query logs ever exist, a "people also search" source needs the
owner's decision, a minimum count per suggestion and its own label.
