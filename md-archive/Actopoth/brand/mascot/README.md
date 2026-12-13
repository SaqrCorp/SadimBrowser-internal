# Actopoth mascot: state sketches

The octopus is Actopoth's mascot (owner decision, 2026-12-09), drawn from mark concept A
(`brand/concepts/a-mantle.svg`). The head is the lead agent; the eight arms are the arms, one per running sub-agent.
These are sketches for review. The full state system (when each state starts and ends, its motion, its reduced-motion
version, its status line in English and Arabic, and how it reads at 16, 24 and 96 px) is `docs/DESIGN.md` §4.

## How they are drawn

- The 120 grid of mark A: the head outlined inside its shape and clipped (8 wide, 4 visible), two gold bar eyes,
  arms 4.5 wide with round caps and joins, gold #DAA842 on deep ink #14171D.
- Props (page, checklist, magnifier, code card, terminal card, pencil, approval card, padlock) are 3 wide, in the
  same gold, held by the two arms at the reading end.
- Resting, unassigned and failed arms are #8B919C (`--mark-quiet`), 3.5 wide and shorter.
- Eyes use Wasl's vocabulary: bars, level lids, lids lower at the outer edge (worried), arcs (happy), dips (asleep),
  and a gaze that moves both eyes.
- No glows, gradients, confetti or colour for state. Everything mirrors in right to left.

## Files

| File | State |
| --- | --- |
| `idle.svg` | Idle: mark A as drawn |
| `listening.svg` | Listening: eyes down to the composer, outer arms lifted |
| `planning.svg` | Planning: holding a checklist, eyes up |
| `thinking.svg` | Thinking: eyes up under level lids, an arm curled to the head |
| `reading.svg` | Reading: holding a page, eyes down |
| `searching.svg` | Searching: holding up a magnifier |
| `writing-code.svg` | Writing code: holding a `</>` card |
| `running.svg` | Running a command: holding a `>_` card |
| `editing.svg` | Editing files: a page and a pencil |
| `waiting.svg` | Waiting for approval: eyes out at the person, an approval card held up |
| `arms-3.svg` | Arms working: three sub-agents, five arms resting |
| `arms-6-mixed.svg` | Six sub-agents: three working, one waiting with its card, one done (tucked), one failed (limp) |
| `verifying.svg` | Verifying: narrowed eyes on a checklist with ticks |
| `blocked.svg` | Blocked: worried lids, a padlock held up |
| `error.svg` | Error: worried lids, arms limp |
| `recovered.svg` | Recovered: eyes open again, an arm curling back up |
| `done.svg` | Done: arc eyes, one arm lifted, the finished page with a tick |
| `stopped.svg` | Stopped by the person: level lids, every arm resting |
| `sleeping.svg` | Sleeping: closed eyes, the head lower, arms lying out |
| `small-ready.svg`, `small-working.svg`, `small-waiting.svg`, `small-problem.svg`, `small-done.svg`, `small-resting.svg` | The six still poses of the four-arm mark for 16 and 24 px |

## Before final artwork

- Check every state at 96 px and the six small poses at 16, 20 and 24 px, in both themes (line #B38327 light,
  #C99636 dark), and mirrored.
- Check that ready and working stay apart at 16 px, and that the props do not crowd the arms at 96 px.
- Build the poses as layers (head, eyes, each arm, prop) in one component, as Wasl's `WaslMark.tsx` does, rather
  than as separate pictures.
