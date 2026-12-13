---
name: No occasions or religious content
description: Wasl marks no holidays, festivals or religious occasions and has no prayer-times or Hijri features.
---
Rule: Wasl shows no occasions (religious, national or seasonal holidays such as Ramadan, Eid, Christmas, the new year
or exam seasons) and no religious content: no occasion greetings, lines, Today pills or suggestion chips, no Ramadan
card, no Hijri date, no prayer or suhoor and iftar times, no `prayer_times` tool, no Hijri conversion in
`convert_date` (Gregorian only), no Spotlight occasion targeting, and no location permission
(`geolocation=()` in `PERMISSIONS_POLICY` and `_headers`). The welcome's prompt still tells the model to mention no
holiday, festival or religious occasion, and the system prompt keeps its neutrality on politics and religion and its
care with sensitive details in memories.

Why: owner decision, 2026-12-07. The feature was removed completely, not hidden behind a setting.

How to apply: do not add occasions, religious chips, calendars or prayer times back, and do not reintroduce the
`occasions`, `hijriDate` or `place` settings. Old data still parses because the zod schemas strip unknown keys
(settings, the welcome request, stored Spotlight campaigns); keep `SyncedSettingsSchema` non-strict for that.
Seasons (`summerHeat`, `winterSoup`) and the weekend by country are not occasions and stay.
