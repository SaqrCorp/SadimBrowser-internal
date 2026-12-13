---
name: Code from answers runs only in the sandboxed preview page
description: How diagrams and previews of model-written code are shown without weakening the app's CSP.
---
Rule: model-written HTML or SVG runs only in `/preview/index.html` (`apps/web/public/preview/`), inside an iframe
with `sandbox="allow-scripts"` and never `allow-same-origin`, `allow-popups`, `allow-forms` or
`allow-top-navigation`. The page has its own CSP (`PREVIEW_CSP` in `server/src/app.ts`, the `/preview/*` rule in
`_headers`): inline script and style for the previewed code, `default-src 'none'` (no network), the CSP
`sandbox allow-scripts` directive and `frame-ancestors 'self'`. The app's own policy stays without
`'unsafe-inline'`; its `frame-src 'self'` exists only for this frame. Mermaid diagrams are drawn with
`securityLevel: 'strict'` and shown as an `<img>` from a `blob:` URL, never injected into the page as SVG markup.
A code block is treated as finished (diagram, Preview) only once its closing fence has arrived or the answer
ended.

Why (2026-12-05): an answer is untrusted output, and a prompt-injected one could otherwise read the session
cookie, storage or the account API, or exfiltrate chat content through network requests. srcdoc and `blob:`
frames inherit the app's CSP (checked in Chromium: inline scripts and styles refused), so they cannot run a
preview; injecting Mermaid's SVG would need `'unsafe-inline'` styles in the app.

How to apply: never add `allow-same-origin` or a network source to the preview policy, and keep the parity
tests in `server/test/csp.test.ts` and `security.test.ts` passing. A new previewable language (JSX) has to run
inside the same frame with everything it needs bundled into the posted document. The desktop shows no preview
until it can serve the preview page under its own policy.

Drawings (2026-12-08): ```canvas blocks and animated SVG run in this same frame inline in the answer, without a
click (drawings-in-answers.md). They keep every rule above; what the frame posts back is read through
`frameMessage` only.
