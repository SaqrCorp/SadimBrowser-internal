# Failures are calm: neutral notice, icon, words, action inside

Owner decision, 2026-12-09. A failed answer read as an alarm (a red-tinted box, a red icon, "This model is busy
answering other people"). The rules now:

- `.notice` (layout.css) is the muted surface with a muted icon for every notice, `ErrorNotice` included. Never put
  `--danger` or `--danger-bg` back on it, on `.answer-failure`, on a failed or stopped step, or on Wasl's error face.
  Red stays on destructive actions only (`.button--danger`, `.menu__item[data-danger]`, danger zones, ConfirmDialog).
- A failed answer is `AnswerFailure` (`features/chat/AnswerFailure.tsx`): an icon per code (`FAILURE_ICON` in
  `failureCodes.ts`), its own sentence (`FAILURE_KEY`, typed over every stored code, so a new `ERROR_CODES` entry
  does not compile without words and an icon), and Try again or Continue inside the notice. Answers read
  `error.<code>`, not `codeKey` (`too_many_requests` there maps to the account API's "requests" sentence).
- Words: what happened to the answer and what to do next; no crowd, moods or blame for the model ("busy answering",
  "ran into a problem", «مشغول»، «آخرين»، «واجه النموذج»). Arabic prefers a state («انتهت رسائل اليوم») over a verb
  that marks the reader («استنفدت»). The banned lists live in `apps/web/test/answerFailure.test.tsx`, per locale.
- Wasl's error face shakes once (no `infinite`), with a muted badge.
