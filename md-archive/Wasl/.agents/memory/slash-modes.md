# "/" commands are modes, not templates

- The owner asked for "/" commands that change what the gateway does, not text pasted into the box. Open WebUI's "/"
  commands are only saved prompts (`Commands/Prompts.svelte`); its real switches are `features` (web search, image
  generation, code interpreter: change the pipeline in `middleware.py`) and skills (`$` mentions, injected into the
  system prompt as `<skill>` blocks, mention replaced by a label in the history). A Wasl mode is both.
- Contract: `ChatTurn.skills` and `Message.skills` (`SkillSetSchema`: 1 to `MAX_SKILLS` = 3 modes that go together).
  The single `skill` field sent before modes could combine is still accepted and read through `skillsOf`; never
  read `.skill` or `.skills` directly.
- Combining (`packages/core/src/skillSets.ts`): an explicit table of pairs that go together, both ways; every other
  pair conflicts. Translate with others = answer language only (no tool limit); Summarize/Explain/Chart/Quiz build
  one answer in parts; Code only with Explain; Rewrite alone; Email only with Translate; Chart and Quiz never
  together (both must end the answer). Tools = intersection of the modes' allowlists. Sections are ordered
  (content, then chart/quiz, Translate last) and lines that would contradict are reworded per `others`.
- The app greys a conflicting mode with the reason (slash menu hint, "+" menu row description) and leaves out the
  ones already on; the schema refuses a conflicting set, so the gateway never sees one.
- `packages/core/src/router/skills.ts`, applied in `preflight.ts` to the newest message only:
  - `skillSection`: a `# Mode: X` section after FORMATS (a `# Modes: A + B` header first when combined). Not
    leak-guarded (like FORMATS).
  - `skillAllows`: tool allowlist applied before the model sees tools, including app tools, memory, `schedule_task`
    and Python. /rewrite and /email: none; /translate and /summarize: `fetch_url`; /code: sandboxes, calculator,
    search, `fetch_url`; others: all. Without it, "/translate I'm Sara and it's raining" could save a memory or
    call the weather.
  - `skillNote`: replaces `formatNotes` for that message (quiz, chart, explain notes; others none).
  - `labelSkills`: older mode turns read "[/summarize /translate] Hello" so the reply is read as a translation.
- Web: `slash.ts` (`commandFor`, `leadingCommands`, `commandConflict`, `placeholder` keys, no templates),
  `Composer.tsx` `modes` with a chip each (`.composer__mode`; × removes one, Backspace in an empty box the last;
  cleared after send), typed "/summarize /translate text" also works, `UserMessage.tsx` a `SkillTag` per mode.
- Explanations are visual by default: a FORMATS line plus `EXPLAIN_NOTE` (`wantsExplain`, English and Arabic dialect
  phrasings) with mermaid rules small models get right (`flowchart TD`, quoted labels, no brackets or semicolons).
- Tests: `packages/core/test/skills.test.ts`, `apps/web/test/skillMode.test.ts`, `apps/web/test/toolsMenu.test.tsx`.
