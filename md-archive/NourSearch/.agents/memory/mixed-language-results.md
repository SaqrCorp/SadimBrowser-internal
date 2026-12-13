---
name: Results in the other language keep the page's layout
description: A result in the other language keeps the page's direction for its row; only its title and snippet text carry lang and dir, starting at the page's edge; the page's language comes first, the other as one group after one quiet line.
---

**Rule:** the site row (icon, name, host, Site options), the title's edge, the thumbnail and the column of every
result, story and panel follow the page's direction. Only the title, snippet and section-link text carry `lang` and
`dir`, as isolated inline runs written on the server (`textRun` in `worker/src/page.ts`), and they start at the page's
start edge (`text-align: left`, `right` under `:root[dir="rtl"]` in `worker/public/nour.css`). Results in the
preferred language (an Arabic query's, else the page's `hl`) come first; the other language follows as one group
after one muted line, "Results in Arabic" («نتائج بالإنجليزية»), unless one of its results wins a better relevance band
(`groupByLanguage` in `worker/src/search.ts`). The API reports `prefer` and `other_lang_from` and takes `hl`.

**Why:** the owner's complaint of 2026-12-11: a result that flipped its whole block made the column zig-zag. Google
and Bing keep the row in the interface's direction and start foreign text at the interface's edge, and the W3C asks
for direction on the inline run, not the block (`docs/design/mixed/RESEARCH.md`; docs/DESIGN.md, "Results in the
other language").

**How to apply:** never put `dir` or `lang` on a `.result`, `.story` or panel block again, and do not use `dir="auto"`
for a result's text: Nour knows the language, and `auto` misreads a snippet that starts with a date. Do not replace
the two `text-align` rules with `match-parent` until Chromium parses it unprefixed. `worker/test/mixedLanguage.test.ts`
checks the markup and the grouping.
