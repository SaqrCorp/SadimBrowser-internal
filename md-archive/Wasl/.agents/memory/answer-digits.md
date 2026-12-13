---
name: One digit system per answer
description: Which digits an answer shows, where the rule lives, and what keeps its own digits.
---
Rule (the owner, 2026-12-09, after the craft audit saw «٩٠٪» beside "30%" in one Arabic answer): every answer uses ONE
digit system, decided by the interface language (`ChatRequest.locale`, the i18n locale; there is no answer-language
setting). An answer written mostly in that language's script (more than half of its first 400 prose letters) uses its
numbering system from Intl (ar-EG: ٠-٩ «٫» «٬» «٪»); any other answer, and every answer in English, uses 0-9 . , %.

Where: `packages/core/src/digits.ts` (`answerDigits`, `localeDigits`, `digitsLine`) and `digitText.ts` (`proseDigits`,
`proseDigitsParts`, `markdownDigits`, `westernDigits`). The app: `features/chat/digits.ts` (`rehypeDigits` in
`Markdown.tsx` after citations, `AnswerDigitsContext` set by `AssistantMessage` from the whole message, `shownDigits`
for Copy, the sheet, Share, Quote, Export and `MessageSlot`), `data-digits` for `arabic-indic` list markers
(`message.css`, in `:where()` so cards keep their list style). The prompt: one line in "# Now" after the interface
language (`digitsLine`, about 42 tokens in Arabic, 15 in English).

Kept as written, on purpose: code, maths, link targets, rich cards (live card values stay Western, `valueLocale`;
the owner said to leave cards alone), words mixing the other script's letters with digits ("GPT-4", "H2O", "5G"), a
number of digits and points one space after such a word ("iPhone 15", "Python 3.12"; so "Apple 150" stays too),
addresses, emails, keycaps and phone numbers (a copied number must dial). Machines get Western digits: a table's CSV
(spreadsheets) and Find's folding. Read aloud gets the model's text (voices read the value either way).

How to apply: never convert digits elsewhere (a card, a string) to "fix" an answer; change the rule here and in
`docs/VOICE.md`, rule 13 of `docs/UI_PRINCIPLES.md` and ARCHITECTURE.md, "One digit system per answer". A new
language needs no table, only its `LOCALE_INFO` tag; a new non-Latin numbering system needs its CSS list style in
`message.css`. Conversions are one character for one character, so streaming never flickers and hast text nodes
split by bold keep their boundaries.
