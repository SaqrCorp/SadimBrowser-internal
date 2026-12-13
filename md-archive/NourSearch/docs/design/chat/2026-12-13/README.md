# The chat, 2026-12-13

Evidence for `docs/DESIGN.md`, "Chat". The owner asked on 2026-12-13: "Give it better full chat and environment like
in brave's".

## Method

Chromium through Playwright at 1440 by 900 and 390 by 844, light scheme, no account. Brave Search's Ask mode was
opened once with "why is the sky blue" on each size; a later load answered 429, so nothing more was taken from it.
Perplexity's home was captured without an account. Kagi asked for sign-in before any chat and its capture is not
kept. Nour's captures are the local Worker with the Arabic shards' sample, a few test stories in D1 and the model
faked (the words are fixed text, written as a stream), after the same three questions on each page.

## What the others show

| File | What it shows |
| --- | --- |
| `brave-ask-desktop.jpg` | Conversations beside the chat with New conversation on top; the question as a bubble at the end edge; a step line and the sources as stacked site icons with "+15"; the answer as plain text with a link mark per claim; questions to ask next as rows with an arrow; Copy, Try again, thumbs up and down; the field fixed at the foot with a microphone; "AI-generated answer. Please verify critical facts." under it |
| `brave-ask-phone.jpg` | The same on a phone: the side panel behind a button, New chat in the header, the tabs under it, the bubble, the answer, a privacy notice over the field |
| `perplexity.jpg` | A new session: the side panel with New session and the sessions list, one large field with modes, no answer yet |

## What Nour takes

- The bubble for the question at the end edge, the answer as plain text under it, Copy and Regenerate under the last
  answer, questions to ask next as rows with an arrow icon, New chat, the chats beside the conversation from 64rem,
  and a field fixed at the foot with one line that the answer can be wrong.
- Sources shown before the words, as Brave does, but as compact cards with the title, the site and the number the
  answer cites them by, so a reader sees what each `[n]` is.

## What Nour leaves out

- An account-backed history: Nour keeps nothing; this tab's chats live in sessionStorage and end with the tab.
- Thumbs up and down (nothing to send them to), the step line (a progress claim Nour cannot back), the microphone and
  Share (a chat has no address on the server).

## Nour's captures

`nour-chat-{en,ar}-{390,1440}-{light,dark}.jpg`: the first screen after the third answer. Arabic shows "Ask next"
with two related questions; English shows none, because the local English Wikipedia build was off.
