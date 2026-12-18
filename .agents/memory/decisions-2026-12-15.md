---
name: decisions-2026-12-15
description: The owner's decisions of 2026-12-15 (Karim): «المتتبعات» for trackers and «يحظر» for block, Arabic-Indic digits in Arabic, a 2 px focus line, one protection area in the site panel led by SShield, Wasl's onboarding and help wording kept.
---

# Owner decisions, 2026-12-15

**Rule.** The owner (Karim) decided these on 2026-12-15, answering the open questions of the December UI and UX
review (SaqrCorp/Wasl, research note of 2026-12-15). Do not reopen them without a new owner decision.

- **Trackers** is «المتتبعات» in Arabic everywhere (one: «متتبع»), not «أدوات التتبع» or «المتعقّبات». «التتبع» stays
  the word for tracking, as in «الحماية من التتبع».
- **Block** is «يحظر» and its forms («حظر»، «محظور»، «احظر»), not «يحجب». Corrected by the owner the same day: a
  first relay said «يحجب».
- **Digits.** Arabic pages and Arabic interface text use Arabic-Indic digits (١٢٣); English uses Western digits.
  Western digits stay in code, addresses, version numbers, phone numbers and wherever a test or a standard needs
  them. In Sadim an Arabic interface starts with Arabic-Indic digits and the switch in Settings, Regional still lets
  anyone choose. This replaces the digits line of `international-defaults.md` (2026-12-11).
- **Focus is a 2 px line** in `--sadim-focus`, as in Saqr Tech's other products, replacing the 1 px line of
  2026-12-11 (`docs/DESIGN.md`).
- **The site panel** keeps its SShield section, from either button, and the new tab keeps SShield's block. What goes
  is the protection status that repeats SShield's: Firefox's "Sadim is protecting you" headline is removed, and its
  tracking protection switch folds into the SShield section. The panel has one protection area led by SShield: one
  status line (the blocked count, or "Nothing blocked on this page."), the SShield switch, tracking protection as a
  quiet row inside it, the "if something looks broken" hint once, and SShield settings. Corrected by the owner the
  same day, with a screenshot: a first relay said "no SShield section in the site panel".
- **Nour's regional defaults** (the Hijri date, Cairo's time zone) are off outside the Middle East and North Africa:
  a NourSearch change, recorded here for completeness.
- **SShield's website** uses a real Sadim screenshot in place of the drawn browser at the top.
- **Wasl's wording stays:** "Welcome to Wasl", "How can we help?" and "Still need help?".

**Why.** Each closes a question the review left for the owner.

**How to apply.** Cite this file when a change touches one of these; `docs/DESIGN.md` in SaqrCorp/SadimBrowser holds
the public form (Words, Digits, the focus rule).
