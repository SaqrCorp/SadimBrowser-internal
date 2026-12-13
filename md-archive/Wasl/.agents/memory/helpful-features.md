# Helping people think: Learn, Think it through, Check this answer, honesty

- The rules are `docs/PRODUCT_PRINCIPLES.md`: help the user think and leave the decision theirs, coach when they ask
  to learn, be honest about certainty, every mode opt-in, no extra model cost. Check a mode or prompt change against
  it.
- Learn (`learn`, «تعلّم») and Think it through (`weigh`, «موازنة») are ordinary "/" modes (`SKILL_IDS`) whose
  sections live in `router/thinkingModes.ts`. Learn's card note is `QUIZ_NOTE` (it ends with a quiz), weigh's none.
  Their tools are `THINKING_TOOLS` (search, `fetch_url`, `open_file`, calculator): no memory, tasks or sandboxes.
- They are the only `STICKY_SKILLS`: the composer keeps them after a send (`keptModes`) and an opened chat restores the
  ones its newest message used (`startingModes`). Every other mode still ends with its message. Each pairs only with
  Translate; a mode from a home chip or tip replaces what it cannot go with (`withMode`), it is never refused.
- Entry points: the "/" menu, home chips `learnWithMe` and `thinkThrough` (`MODE_OF` in `home/catalog.ts`, both in
  `showcaseIds`), and the `learn` tip after homework (`HOMEWORK` in `hints.ts`: English words, an equation in x, y,
  z, س or ص, «واجب»/«واجبي» but not «من الواجب», «حل المسألة», «أوجد»). Sending in Learn marks the tip learned; a
  message sent in any mode never triggers it.
- Check this answer: `POST /api/check` (core `check.ts`, `router/checkAnswer.ts`, `server/src/routes/check.ts`). The
  suggestions model picks up to 4 claims (`NONE` gives an empty check), one search each, 3 results per claim and 10
  in all, then `n | verdict | results | why` lines. A supported or contradicted verdict that cites no result becomes
  `unclear`. No usable source at all answers `{ check: null }`. Keep that rule: a check never says "true" on the
  model's own word.
- Limits: `CHECK_LIMITS` in `limits.ts`, the chat counter plus `CHECK_DAY_LIMIT` (30 a day per account), never the
  message budget; 404 `check_off` with `WEB_SEARCH=off`. The app offers it only where live cards refresh and web
  search is available (`checkApi` in `Shell`), so never for guests or the desktop's local mode.
- The result is `Message.check`, saved through `chats.update(..., true)`. The Privacy Policy has a "Check this
  answer" bullet: change it with the request or storage.
- In the card, the verdict line carries `dir` from `LOCALE_INFO[locale]`, the interface's direction: the verdict and
  note spans are bidi isolates, so without a direction of its own the line can read backwards.
- On a phone (`width < 30rem`) a mode chip folds the Web search and Think toggles to icons (`.toggle-chip__label`,
  with `aria-label`), or the bar pushes Send off the screen.
- The hidden prompt's answering rules say to state uncertainty and "I do not know" (`router/systemPrompt.ts`).
- Not built: a weekly recap, focus and time nudges, a check entry in the message sheet.
