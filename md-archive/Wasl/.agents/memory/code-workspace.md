---
name: Code projects stream into the workspace as tagged files
description: Why a model writes whole files with <wasl_file> tags in its answer text, and what the preview may load.
---
Rule: a model builds a website, app or game by writing whole files between `<wasl_file path="...">` and
`</wasl_file>` lines in its answer (`<wasl_edit>` search and replace, `<wasl_delete path />`, `<wasl_preview path />`),
described by `WORKSPACE_SECTION` (`packages/core/src/router/workspaceLines.ts`) only for an app that sends
`ChatRequest.workspace`. The app (`apps/web/src/features/workspace/project.ts`) reads the tags, the chat shows a step
card and never the code, and the project is rebuilt from the chat's messages (`projectOf`). The stored message keeps
the tags; copy, read aloud and exports go through `workspaceToMarkdown`.

Why (2026-12-07, the owner's request): tags in the text stream file by file into the panel as they are written, work
for models without function calling (the beta models), cost no extra round trip and are not held to a tool argument's
size; Claude's first artifacts, bolt.new's actions and Gemini's immersives work the same way.

How to apply: the preview frame keeps `sandbox="allow-scripts"` without `allow-same-origin`; its CSP may load scripts,
styles and fonts only from `PREVIEW_CDNS` (cdnjs, jsDelivr, unpkg, the Tailwind CDN) and Google Fonts, never a
`connect-src` or remote images, and `server/test/csp.test.ts` keeps `_headers` in step. Local files are inlined by
`bundle.ts`; storage is an in-memory shim. The desktop shows no preview. `open_file` for project files is not built.
