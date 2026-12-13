---
name: Arabic is written, not translated
description: The i18n contract for UI strings.
---
Rule: the languages are the rows of `LOCALES` and `LOCALE_INFO` in `packages/core/src/locales.ts`; every list,
direction and locale tag is derived from there, never from `'ar'`/`'en'` comparisons. Every UI string is a key
in each catalogue (`apps/web/src/i18n/en.ts`, `ar.ts`, registered in `CATALOGUES`). The compiler rejects a missing or extra
key; a test checks both use the same `{placeholders}`. Arabic copy is written natively, not machine-translated.

Why: English and Arabic are equal in Saqr Tech products.

How to apply: add the string to every catalogue in the same change. A new language is a new row plus a
natively written catalogue (steps in AGENTS.md, Quick lookup). Use `dir="auto"` on any element showing user or model text.
Numbers shown to users go through `useI18n().number` so Arabic gets Arabic-Indic digits. Answers follow the same
language: one digit system per answer (answer-digits.md).
The legal pages follow the same rule: each has a natively written `.ar.md` beside its `.en.md` in
`features/legal/content/`, and a test checks every page exists in every locale.
