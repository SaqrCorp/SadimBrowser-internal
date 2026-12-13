# The welcome asks once, keeps every answer optional, and saves into Personalization

- `apps/web/src/features/welcome/`: a full page (not a dialog), one decision per screen (`welcomeSteps`): hello,
  name, interests, voice, address (only when `LOCALE_INFO[locale].addressForms`), honest, done. The answers are
  ordinary `Personalization` fields (`packages/core/src/profile.ts`: name, tone, style, formality, dialect,
  interests), not a separate profile: one place to edit (Settings, Personalization, which can run the welcome again),
  one sync path, one prompt layer (`router/aboutUser.ts`, a line per choice). Memory on or off is
  `settings.memory.enabled`, saved only when the switch changed; never add welcome-only fields.
- Keep it short and calm, after Claude's, ChatGPT's, Gemini's and Duolingo's onboarding: at most two controls per
  screen, 4 tones (`WELCOME_TONES`), 8 interest cards (`WELCOME_INTERESTS`). A value outside those lists (playful, a
  hidden interest) that is already saved stays; never drop a choice made in Settings.
- Show, do not describe: the voice and address screens play a sample answer (`AnswerPreview`) that changes with the
  tone, length, address and Arabic variety. The honest screen says Wasl can be wrong and where chats live; keep its
  claims true to the privacy policy and the memory settings.
- The last screen's starters (`starterTopics`) fill the new chat's composer to edit (Shell `starter`, cleared once
  `ChatView` used it), never send by themselves. Hello's Skip setup jumps to that screen with nothing changed.
- Unset means Wasl's own voice. `match` and `balanced` are stored as absent and add no prompt line
  (`cleanPersonalization`, `profileLines`). Do not invent defaults for someone who skipped.
- Skip and Escape put the screen's field back (`STEP_FIELDS`) and move on; Back keeps it; Enter continues except on
  buttons, links and during IME composition. Focus goes to each screen's heading (the name field on its screen) and the questions' step ("Step 2 of 4", hello and done not counted) is announced politely; the segmented progress bar is `aria-hidden` and set to the language's direction.
- While it is open the app is `hidden` and `inert`, shortcuts (`useShortcuts(handlers, enabled)`) and the context
  menu are off. Phone actions follow `visualViewport` (`useVisibleViewport`) so the keyboard does not hide Continue.
- The done screen's "Nice to meet you, Sara" (`metGreeting` in `features/home/greeting.ts`) lives in the welcome;
  the home no longer has a `met` greeting.
- Never to a guest (owner's call): signed-out visitors start in the guest chat with its 3 free messages, and the
  welcome follows creating an account. A new account (created within `NEW_ACCOUNT_MS`) gets it even with imported
  guest chats; an older one only with no saved chat. Synced `welcomeDone` per account; `localStorage['wasl.welcome']`
  only for gateways without accounts. Only once settings are the account's (`useSettingsSync` ready) and chats loaded.
- First visit's language: `suggestLocale` (country in `LOCALE_INFO.regions`, then `navigator.languages`, then the
  time zone in `zones` only without a country, then English). `/api/info` sends `country` from Cloudflare, `no-store`.
  `useAutoLocale` applies it once, only on a `fresh` device without `localeChosen`; the welcome's language menu (one
  icon, `Menu` with `checked` items) sets `localeChosen` so it never overrides a choice. The privacy policy says so; the country is never stored.
- Tests: `apps/web/test/welcome.test.tsx` (gate, cleaning, `starterTopics`, the flow, the sample answer, the honest screen and memory, starters, keys, focus, progress, `useAutoLocale`),
  `packages/core/test/profile.test.ts` (schema, prompt lines, `suggestLocale`), `server/test/accounts.test.ts`
  (`country` on `/api/info`); `apps/web/test/guest.test.tsx` checks a new guest lands in the chat, not the welcome.
