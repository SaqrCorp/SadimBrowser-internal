---
name: The hidden system prompt has four layers
description: How Wasl's system prompt is built, what is hidden, and what guards it.
---
Rule: `buildSystemPrompt` (`packages/core/src/router/systemPrompt.ts`) is the only place the system prompt is
written. Order: (1) Wasl's hidden environment prompt, (2) the model's own hidden notes from
`ModelConfig.systemPrompt`, applied only where they do not conflict, or `DEFAULT_MODEL_NOTES` when it has none,
(3) Personalization, then the chat's project instructions in `<project>` (only for a chat filed in that project,
never temporary chats or guests), (4) memories. The
clock is the user's device time zone and locale, never the server's. Tool results go into the user message as
`<tool_result>`, never into a system message. Every streamed answer passes through `LeakGuard`, and every
other string a run sends to the app (tool call arguments, reviewer notes, tool display text and sources,
memory proposals) passes `LeakGuard.inspect` first; a match stops the run with `withheld` and a matching call
never runs.

Identity: the assistant is always Wasl by Saqr Tech. A stand-in names its model and real maker (`madeBy`) only
when asked and never says Saqr Tech made it. On 2026-12-05 the live Qwen 2.5 answered "who are you" with "I am
Qwen 2.5, made by Digital Pie, not Saqr Tech": the old prompt led with "not a Saqr Tech model" and gave no maker,
so the model invented one and introduced itself by the model name.

Why: users and stand-in models must not be able to override Wasl's rules with their own text, a stand-in must
never claim to be a Saqr model, and the rules themselves are confidential. A model's own clock is its
training cutoff, so the current time has to come from the user.

How to apply: new rules go in a section of layer 1 (rule sections are also the leak guard's input, so keep
them as full sentences on their own lines). User-supplied text is always wrapped in a tag and described as
background. A new event field that carries model or tool text must go through `inspect` before it is yielded.
Do not move tool or file content into a system message. Do not remove the leak guard to fix a
false positive; narrow `guarded` instead.
