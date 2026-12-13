# Smart tips: features found by doing, not by a guide

- Tips live in `apps/web/src/features/hints/`. Each answers a behaviour (the slow way), never a timer, a visit count or
  a tour. Add one by adding its id to `HINT_IDS`, a trigger (`sentHint` for message text, `useHintSignals` for
  scrolls, zoom and copies, or `offerHint` where the slow way happens), a `learnHint` call where the feature is used,
  `hint.<id>` strings in both languages and, if it has one, an action in `ChatView`'s `HintBubble` `actions`.
- Rules in `canOffer`: one at a time, 10 minutes apart, 2 a day, each at most twice and a week apart; learned (used,
  action pressed or closed) means never again. Do not loosen these: tips that show often become noise people close
  without reading.
- A tip shows only when the answer is done and the box is empty (`ready`); typing sets it aside (`setHintAside`).
- When an answer finishes only its follow-ups appear (2026-12-09, owner): every tip passes `answerQuiet` (hints.ts).
  `ChatView`'s `useAnswerQuiet` tells the store (`setHintsQuiet`) when an answer streams, is the newest message after
  streaming in this view, or has follow-ups showing, and on the new-chat page; a tip offered then is held (newest
  wins, not counted) and shows at the next calm moment (another chat or version) if under `HINT_HOLD_MS` (10 min).
  Tips from a sent message use `holdHint`, never `offerHint`. One general gate: no per-tip exceptions.
- `swipeDelete` shows in the sidebar (`PLACE` in `HintBubble.tsx`, which needs every new id); edit, find and searchChats
  have touch wording (`hint.editTouch`, `hint.findTouch`, `hint.searchChatsTouch`).
- 17 tips since 2026-12-07: weigh, think, check, instructions, temporary, searchChats, copyAnswer and language joined the
  first nine. Gate a tip on its feature being here with `available` (false never offers it) and learn it from state with
  `inUse` (Think on, temporary chat, instructions saved, Arabic app), both passed by `ChatView` to `useHintSignals`.
- Arabic triggers match folded text (`fold`: no diacritics, أإآ to ا, ة to ه, ى to ي), so write regexes in folded
  form ("اعاده" not "اعادة") and never use `\b` next to Arabic letters: JS `\b` only knows ASCII word characters.
- `check` needs an answer before it (`previous`) and a short message; mode tips (learn, weigh) stay quiet for a message
  already sent in a mode. The `language` tip's text is Arabic in en.ts too, since its reader writes Arabic.
- The log is per device in `localStorage` (`wasl.hints`); `resetHints()` clears it for tests.
- Showcase suggestions (`showcaseIds` in `home/catalog.ts`) show a card by using it: the dollar rate only with live
  data (signed-in), a quiz and a chart for everyone. One per set in `home/mix.ts`.
- Screenshots need a mocked live guest session (`/api/guest` with `session: true`) and a mocked `/api/chat` SSE answer
  when the notebooks are offline.
