---
name: Legal pages are edited as Markdown
description: The Terms, Privacy Policy and Acceptable Use Policy are Markdown files the owner edits and commits; CI checks both languages match and use only the supported Markdown.
---
Rule:
- The texts are `apps/web/src/features/legal/content/{terms,privacy,acceptable-use}.{en,ar}.md`, bundled at build
  time; a commit to `main` changes the live page on the next deploy. `docs/legal/README.md` is the owner's guide.
- Change both languages together (Arabic written natively, Arabic prevails), bump `Last updated` in both, and only
  use `#`, `##`, `###`, paragraphs, `- ` lists, `> ` notes, `**bold**` and safe links: `launch.test.tsx` fails on
  anything else, on a missing date, or on differing sections or links between the languages.
- Terms "Plans and payments", "Refunds" and "The Wasl API" sit inside `::: payments` and show only once payments
  are switched on (payments-switch.md). Sections are `## #. Title`, numbered at render; cross-references name the
  section ("see Feedback below"), never a number.
- The texts describe what the code does, not what we wish it did: a code change that alters what is stored, sent,
  kept or to whom updates `privacy.{en,ar}.md` in the same PR (checklist in `docs/legal/README.md`). Keep "API" in
  capitals out of text shown with payments off (the test matches it case-sensitively; write `api-football.com`).

Why: the owner asked to change the policies from the repo without code changes, and a Markdown feature the parser
does not know (a numbered list, a table) would silently show as plain text.

2026-12-07: see [portals.md](portals.md). The legal pages have a contents list, Print and the other texts, under the `/policies` hub. All of them stay hidden and unlinked until `ServerInfo.legal` is true.
