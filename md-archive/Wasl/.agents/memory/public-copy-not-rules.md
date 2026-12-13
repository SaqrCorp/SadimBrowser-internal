---
name: Public copy and prompts never recite internal rules
description: What users read and what the model says show the product, not the brand rules behind it.
---
Rule: user-facing copy (the app's `i18n`, the site at `/welcome`, Help, the manifest and meta tags) and the hidden
prompt never recite internal rules: the language policy ("English and Arabic are equal", "Arabic first", "in Arabic
and English"), voice words ("calm", "honest", "warm"), dialect claims no eval backs ("understands Arabic dialects
well"), or roadmap promises ("until Saqr Tech releases its own Zaki models"). The model may say it has instructions it
cannot share; it never lists their values. What Wasl says about Saqr Tech is current public fact only (`SAQR_TECH` in
`packages/core/src/router/systemPrompt.ts`, auto-only-and-saqr.md).

Why: founder, 2026-12-09. Rules stated as copy read like marketing and promise things the product may not do.

How to apply: show the thing instead (an Arabic sample answer, a dialect setting in Settings). A word like "calm" stays where it names something real (a bedtime story prompt, a quiet
sound). Arabic copy is natural Modern Standard Arabic unless it quotes the user.

Owner, 2026-12-12 (lab presentation): public copy is flat and declarative, like a research lab's product pages. The
company line "Saqr Tech is a technology company. It works in artificial intelligence, software, web security and
design." («صقر تك شركة تقنية تعمل في الذكاء الاصطناعي والبرمجيات وأمان الويب والتصميم.»; Saqr Tech is multi-domain,
never "an AI company" only, owner 2026-12-12) and the product line "Wasl is an AI assistant for writing, study and everyday
work." («وصل مساعدٌ ذكي للكتابة والدراسة والعمل اليومي.») are the approved descriptions. Public copy never mentions
languages or how we treat them: no "for Arabic and English", "in Arabic and English", "both languages", "bilingual"
or "equally", and no FAQ about languages (owner, 2026-12-12, overriding the earlier allowance). Not allowed: taglines, "free" as a selling point in
headlines, hero, meta or landing copy (the plan named Free and pricing rows stay), "independent", hedging, and
leading with Egypt, Cairo or MENA.
