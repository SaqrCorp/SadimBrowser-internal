# Wasl's voice: wording rules that are easy to regress

The guide is `docs/VOICE.md` (principles, error table, word list, sources). Traps behind the 2026-12-07 audit:

- Never claim answers come from Saqr Tech models: none is served yet (AGENTS.md section 7). `settings.privacyAccount`
  said so until this audit.
- One retry word: "Try again" / «أعد المحاولة» (`error.retry`, `rich.quizRetry`, `admin.retry`). "Could not" /
  «تعذّر» for failures, «جارٍ …» for progress, «الكود» for code, «إجابة» for an answer. No contractions in English
  UI text except greetings ("Couldn't" broke test lookups and read as casual next to errors).
- Arabic: no «كـ» calques («علّم … بأنه مُنجز», «اعرض في جدول»), no «نموذج» for anything but an AI model (the
  feedback popover is «نافذة التقييم»), revoke is «أبطِل» so it never clashes with Cancel «إلغاء», buttons are
  masculine imperatives, typed digits are Arabic-Indic. Fawry stays «فوري» (its own Arabic name).
- Never join translated pieces with a hard-coded `, `: give the sentence its own key (`steps.proposedAndChecked`).
- Retry is decided by `retryWay(code)` in `services/errors.ts`: add a new retryable error code there, not in
  `AssistantMessage`. `withheld` and `moderated` answer afresh; nothing resumes their text.
- `SupportLink` mails only the error detail (500 characters at most), never chat content.
- The model's voice lives in "# How to answer" (layer 1), so models with their own notes keep it; the leak guard
  reads those lines as rule sections, so keep their openings distinctive.

Arabic buttons: imperative verbs only, Cancel «ألغِ» and Close «أغلق» included (owner, 2026-12-07); titles and setting names keep nouns.
