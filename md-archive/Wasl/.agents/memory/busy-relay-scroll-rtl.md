# A busy backup relays mid-answer; the chat frame never scrolls; direction comes from the words

- **Groq busy after a search.** Each Groq model allows 8,000 tokens a minute. Wasl's system prompt is about 4,800
  tokens, so a search turn (two calls of about 5,500) gets a 429 on the answer pass. That used to surface as
  `model_busy` because the search step was already on screen and the chain could not hand over. Now
  `RunDeps.relay` (set by `runBackup` in `router/guarded.ts`) marks the backup busy and returns the next allowed
  one; `answer.ts` retries the same messages (search results included) on it when a tool result is in them, and
  `run.ts` does the same around `nativeToolPass`. Usage is counted per model. Tests: `guarded.test.ts`
  ("finishes on the next backup...", "hands the search it ran...").
- **Scroll past the composer on phones.** `.chat` was `100dvh` inside `.app`, which pads by the safe-area insets,
  so `.app` (overflow hidden) could be scrolled by focus or a jump, showing blank space below the composer on
  edge-to-edge Android. Fixed with `.chat { block-size: 100% }`, `.app { overflow: clip }`, `html[data-frame="app"]` (set by
  `app/useAppFrame.ts`; it was `html:has(.app)`, which restyled the page on every streamed word) overflow hidden with no overscroll, and `interactive-widget=resizes-content`. Reproduce in Playwright by setting
  `--safe-top`/`--safe-bottom` through CSSOM (the CSP blocks style tags) and checking `.app.scrollHeight`.
- **RTL.** `dir="auto"` skips descendants with their own `dir`, and every paragraph and item has one, so the
  answer root, lists and quotes resolved to LTR: no bullets on Arabic items, quote rule on the left, tables in
  LTR column order. Use `answerDir(text)` (root) and `itemDir(node)` (lists, items, quotes, tables), not
  `dir="auto"`, on containers. Code block chrome takes the app's direction.
- **News.** `wantsNews` adds `NEWS_NOTE` (search at once, digest with bold headlines, [n] and dates);
  `searchQuery` appends "today"/"اليوم" to a news search with no day in it.
