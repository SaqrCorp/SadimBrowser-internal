# The reader's language first in cross-language results (2026-12-11)

The owner decided on 2026-12-11 that results come in the reader's language first and another language fills gaps.
On this branch an English query's Arabic reading (`crossQuery`) brought Arabic articles and Arabic news into the
fusion on equal terms, so they could rank above English results of the same band. Now a result that only the reading
found waits, within its band, behind every result the query itself found (`second` in `fuse`,
`worker/src/search.ts`); bands still come first, so an exact title stays on top whatever its language.

Same local server, judgments and 40 queries as `2026-12-11-cross-after.md`:

| Run | ar nDCG@10 | ar MRR@10 | en nDCG@10 | en MRR@10 | en good in top 3 |
| --- | --- | --- | --- | --- | --- |
| Before the reading (`cross-before`, 604 judgments) | 0.772 | 0.887 | 0.593 | 0.792 | 77% |
| The reading on equal terms (`cross-after`) | 0.772 | 0.887 | 0.787 | 0.938 | 85% |
| The reading fills gaps (this change) | 0.772 | 0.887 | 0.760 | 0.938 | 85% |
| Tried and dropped: no Arabic news for English queries | 0.772 | 0.887 | 0.668 | 0.771 | 69% |
| Tried and dropped: both | 0.772 | 0.887 | 0.643 | 0.771 | 69% |

The English queries in the set are about Egypt (gold and dollar prices, the Suez Canal), where the only stories are
Arabic, so leaving Arabic news out of English pages cost the most and was dropped: with nothing in English, an Arabic
story is the gap the rule says to fill. Ordering within the band costs 0.027 nDCG@10 and nothing in MRR@10. The set
needs English queries from outside the region before this is judged again (the eval-world branch adds them).
