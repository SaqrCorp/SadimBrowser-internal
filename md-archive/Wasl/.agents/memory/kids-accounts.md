---
name: Kids accounts are enforced on the gateway, and a parent sees counts, never chats
description: How kids accounts and parental controls work, what a kid account loses, and what the app only mirrors.
---
Rule: a kids account is `users.kid_band` (one of `KID_BANDS`: under9, 9-12, 13-15, 16-17) plus at most one
`family_links` row (migration 27). Every restriction lives on the gateway and is read from the account, never the
request: `routes/chat.ts` drops Think, memory, project instructions, `fetch_url`, `schedule_task`, developer mode and
telemetry, allows web search (and `/api/check`) only when `kidRules` finds an active link with `web_search = 1`
(default off, and off with no link), charges the smaller of the plan's and the parent's daily messages, and adds the
hidden prompt's "# Kid account" section (`router/kids.ts`, `RunDeps.child`). Shares, API keys and `/api/v1` answer
403 `kid_account`; the task runner cancels a kid's tasks. The app only mirrors this so it never offers what the
gateway would drop: `useKidSearch` (composer search pill and Check this answer), no Think, no Share, no projects,
no Developers, kid starters instead of the home mix (`KidStarters`), and `data-kids` for the look (`kids.css`).

Why: the owner asked (2026-12-07) for kids accounts the way Google Family Link and ChatGPT's parental controls work:
either side asks, the other accepts or declines, both are told. A parent sees name, email, age range, messages per
day for 7 days, the number of chats and last activity (`FamilyActivity`), never a chat or a title, and the child is
told exactly that (Settings, Parental controls, and the welcome's "before you start"). Under 13 only the parent can
end supervision (`family_protected`); a kid with no parent can switch back (`DELETE /api/family/kid`).

How to apply: never add a kid restriction only in the app. Notifications for family events are the bell and Web Push
(`/?settings=family`), no email. A child who asks from the welcome is a kids account at once and can chat before the
parent accepts: an open legal question (docs/legal/RISK_REGISTER.md, R4), not a bug to "fix" silently.
