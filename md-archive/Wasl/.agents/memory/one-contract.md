---
name: One contract in @wasl/core
description: Where shared types and limits are defined.
---
Rule: `ChatRequest`, `ChatEvent`, `ModelsResponse` and the registry schema live only in `packages/core`. The
gateway validates with the same zod schema the app builds against, and the app validates what it reads back
(API answers, stream events, `/api/models`) with the same schemas, as the gateway does with rows it reads from
the database (`store/validate.ts`). Model limits come only from the registry.

Why: duplicated contracts drift; hard-coded limits lie about the model.

How to apply: change the contract in core first, then update gateway and app in the same commit. Never add a
context window or token limit anywhere else.
