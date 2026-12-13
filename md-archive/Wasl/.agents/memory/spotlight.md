---
name: Spotlight sponsored cards
description: Wasl's own sponsored cards, chosen on the device from a list the gateway sends everyone in a country and language; nothing about the user goes up.
---
Rule:
- No ad network, script, pixel, tracker or remote image. The owner writes each campaign in /admin (Spotlight
  section, after shared conversations); `GET /api/spotlight?lang=` answers every app in a country and language the
  same list (`SpotlightListSchema`, cacheable), and `POST /api/spotlight/event` adds an impression or click to a
  per-campaign, per-day, per-placement counter (`spotlight_daily`), 120 per address per 10 minutes
  (`SPOTLIGHT_IP_LIMIT`). Tables `spotlight_campaigns` and `spotlight_daily` are migration 18.
- The country is `requestCountry` from `server/src/routes/info.ts`, the same reading as `/api/info` `country`
  (Cloudflare, `XX` and `T1` mean unknown). Unknown: only campaigns with no regions.
- The pick is pure and on the device (`features/spotlight/select.ts`): the open chat's topic, interests from
  `Personalization.interests` (the welcome's chips, `interestTopics`) then memories and chat titles, and the
  device's own caps and choices (`deviceState.ts`: `wasl.spotlight` in localStorage,
  `wasl.spotlight.session` in sessionStorage). Sensitive topics never match. Paid before house cards.
- Places: the new chat's page under the starts row (above it on a phone), under a finished answer inside
  `.messages__inner`, one row in the first plan card. At most one card per three answers and four a day.
- None in temporary chats, off a Wasl server, for an ad-free account, or on the new chat the welcome ends on
  (`HomeSpotlight` waits for a saved, non-temporary chat). `Account.adFree` is set by `/api/auth/me` for admins
  and while a paid plan runs (`subscriptionOf(...).plan !== 'free'`).
- "Show sponsored cards based on my interests" is the synced `spotlightPersonal`; off leaves only Wasl's own
  general cards on a new chat.
- The privacy policy, terms (Sponsored cards section) and `docs/legal/RISK_REGISTER.md` R27 describe exactly this;
  change them with the code. Selling rules: `docs/SELLING-SPOTLIGHT.md`.

Why: owner wanted ads that pay for the free tier without selling or sharing chats (branch `iiGreenFOXYT/ads`,
merged onto the launch branch 2026-12-07). The welcome's first chat stays Wasl's own so the first impression is not
an ad.

How to apply: any new placement goes through `select.ts` and its caps, never sends user data to pick a card, and
gets a line in the privacy policy in both languages. Files: `packages/core/src/spotlight.ts`,
`server/src/{routes/spotlight,routes/adminSpotlight,store/spotlight}.ts`, `apps/web/src/features/spotlight/`,
`apps/web/src/features/admin/SpotlightSection.tsx`, `apps/web/src/styles/spotlight.css`; tests
`packages/core/test/spotlight.test.ts`, `server/test/spotlight.test.ts`, `apps/web/test/spotlight.test.tsx`.
