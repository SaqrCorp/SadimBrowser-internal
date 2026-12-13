# Never share a promise between requests on Workers

- 2026-12-06, about 14:49 UTC: Wasl went down. Every API call in a poisoned isolate returned 500 `migration_failed`
  with "This promise was created by a request that has since ended, so it can never settle"
  (`handle_cross_request_promise_resolution`). `worker.ts` kept one `ready = migrate(db)` promise per isolate; once
  the request that started it ended early, no other request could ever see it settle, and its `.catch` that would
  have reset the build never ran either.
- Fix: `Built.migrated` (a boolean) and `ensureMigrated`, which each request awaits itself. Same rule applied to
  `auth/firebaseToken.ts` (no shared `pending` load), `auth/password.ts` (`hmacKeys`, `dummies` hold values) and
  `core/sandbox/quickjs.ts` (holds the module, not the loading promise).
- Rule: module or isolate level caches hold settled values only. A promise in a cache is fine only when it is
  created and awaited within one request (per-request `Map`s like `onlineCheck`'s `asked` or the image reader's).
- Find these in Workers logs: `migration_failed` or that message in `$metadata.error` (telemetry query API).
- 2026-12-06 audit found three more: `routes/health.ts` (`models: Promise`), `routes/suggestions.ts` (`topics:
  Promise`, 10 min) and the card image key in `live/imageSig.ts`; all now hold values. `/api/models` caches its
  finished body for 5 s. `ensureMigrated` retries `migrate` once, since racing fresh isolates can fail an ALTER
  TABLE the winner just ran.
