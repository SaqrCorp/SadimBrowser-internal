# The usage limit is a pill inside the composer

- The owner asked (2026-12-07) for the "you have reached the limit" line to be a contained pill with a "!" inside
  the chat box, as Claude shows "You are out of free messages until..." at the top of its message box.
- `features/usage/UsageLimitPill.tsx` replaced `LowMessagesNotice` and `EconomyNotice` (plain muted text above the
  composer). It is passed as Composer's `banner` and rendered first inside the `<form className="composer">`.
- One pill only, the most pressing: the plan's ceiling reached (`economy.level === 'over'`), then today's messages
  spent, then `lean`/`brief`, then under a tenth left. `data-tone="stop"` (danger colours) once spent, else `warn`.
- Its `dir` is the interface language's and it is `fit-content` with `margin-inline: 0 auto`, so in Arabic it hugs
  the right like the box's placeholder, though the layout is not mirrored. The economy sentences were shortened.
- Screenshots: `/tmp/codesmith/shots/limitpill.mjs` (mocks `/api/usage`, `/api/welcome`, settings PUT; hides toasts).
