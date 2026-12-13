# Settings split into portals (2026-12-07)

Settings holds everyday preferences only. Help, the policies, the account and the API live on their own pages,
as ChatGPT keeps help.openai.com, openai.com/policies, its account page and platform.openai.com apart.

- `/help` (`features/help/HelpPage.tsx`): public, searchable on the device, an address per article and topic. Topic
  and article ids must never collide (`apps/web/test/help.test.tsx` checks): the install article is
  `add-to-home-screen` because `install` is a topic. "Was this helpful?" is not recorded anywhere.
- `/policies` (`features/policies/`) and the legal pages' contents, Print and other texts.
- `/account` (`features/account/`): profile, security, plan and usage, privacy and data, delete. Export and delete
  everything for accounts live here; Settings, Data keeps the full set only for device and guest stores, or on the
  desktop when no hosted address is known (`portalHref` returns null).
- `/developers` (`features/developers/`): keys, usage, reference from one `GET /api/keys`. Shown only while
  `canUseApi` (payments on, or an admin).
- Old addresses (`?settings=plan`, `?settings=api`, `?billing=done`, `?return=help`) are forwarded by
  `app/queryRoutes.ts` from `Shell`. Paymob still returns to `/?billing=done`.
- Payments off: no Pricing link anywhere and `/pricing` is a 302 to `/welcome`.
- **The terms and policies are closed through the beta.** The owner opens them from /admin as `ServerInfo.legal`
  (wired by the parent branch, not here). Until it is `true`: `/policies` replaces itself with `/` on the client and
  is a 302 to `/` on the server (`siteRoutes`' `LegalRead`, closed by default), About shows no policies row or legal
  links, the Help center no privacy policy link, the portal footer no policies link, and the sitemap lists neither
  `/policies` nor the legal pages. Read it with `legalOpen(info)` or `sessionLegal(session)`
  (`features/legal/routes.ts`); anything but `true` is closed. Do not add a new link to a legal text without it.
- No new API endpoints. Left out on purpose: a sessions list (only sign out everywhere exists), a name API (the name
  lives in Personalization), recording helpful votes.
