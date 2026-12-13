---
name: Visual answers name subjects, never picture links
description: Key points, timelines, callouts and topic pictures in answers, and the rules for pictures.
---
Rule: ```` ```keypoints ````, ```` ```timeline ```` and ```` ```images ```` blocks and `> [!TIP]`-style callouts draw as
cards (`apps/web/src/features/chat/rich/visual.ts`, `VisualCards.tsx`). An ```` ```images ```` line names a Wikipedia
article title, never a link; the gateway finds the article's lead picture under a free licence
(`packages/core/src/live/topicImage.ts`) and serves it from `upload.wikimedia.org` only (`GET /api/live/topic-image`).
Every picture shows its author, licence and Commons link; no free picture means nothing is shown. A ```` ```timeline ````
with clock times stays a ```` ```plan ```` (`timedPlan`). Callouts carry an icon and a word, at most two per answer.

Why (2026-12-07, the owner's request, kids too): pictures and structure help people learn, but a model-written image
link could be made up, unlicensed or used to leak data, and colour alone fails people who cannot see it.

How to apply: offer ```` ```images ```` only where `PromptContext.pictures` is set (live data and page fetching, not
guests); kid accounts get no picture for a `KID_UNSAFE` subject; never pictures for private people, news, advice or
code. A new block needs its parser, card, `richToMarkdown` case, `CODE_HINT` exclusion and en/ar strings.
