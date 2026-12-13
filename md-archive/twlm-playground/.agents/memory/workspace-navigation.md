---
name: Workspace navigation principles
description: Product behavior to preserve when changing workspace navigation.
---

On first launch, show Welcome as an open tab. When all tabs are closed, show a distinct no-tabs state. Workspace Labs are subtabs within a playground, not independent workspace tabs.

**Why:** These are the requested workspace semantics and should remain consistent across future navigation changes.

**How to apply:** Preserve Welcome initialization, the explicit no-tabs state, and per-playground lab selection when modifying the app shell.