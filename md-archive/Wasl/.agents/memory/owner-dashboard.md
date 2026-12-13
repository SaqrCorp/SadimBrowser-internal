---
name: The owner dashboard reads D1 directly and acts only through audited admin routes
description: What /admin shows and which writes it may do.
---
Rule: `/admin` is for verified emails in `accounts.admins` (404 for everyone else). It reads overview counts,
accounts and system info from D1 and the config (`server/src/insights/overview.ts`, `system.ts`,
`store/adminUsers.ts`), never secrets (endpoints as host names, no hashes, tokens or TOTP secrets). Its only
writes are `POST /api/admin/users/:id/{verify,disable,enable}`: JSON body, Origin check, one `admin_action` log
line, never on the caller's own account or another admin. Disabling (migration 15, `users.disabled_at`) ends
sessions and challenges and cancels the account's tasks; sign-in then answers 403 `account_disabled` after a
correct password. `daily_usage` is kept 90 days so active counts work (privacy policy says so). The deploy passes
`WASL_COMMIT` so the System section shows the live commit.

Why: the owner needed to verify his own account by hand (no email sending) and wanted a real SaaS admin panel.

How to apply: new admin actions follow the same POST pattern and audit line, with tests for 404 to non-admins.
