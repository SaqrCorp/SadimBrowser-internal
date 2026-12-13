# Product principles: help people think

Wasl should leave people more able, not more dependent. A chat app can do someone's thinking for them: their
homework, their decisions, their fact-checking. Done all the time, that teaches them to stop thinking. These rules
decide what Wasl offers instead, and the four features below are built on them (2026-12-07).

## The rules

1. **Help the user think; the decision stays theirs.** For a choice, lay out the options, trade-offs and assumptions,
   and ask what only the user can answer. Never pick for them unless they ask which option fits which priority.
2. **Coach when the user asks to learn.** In Learn, ask first, hint one step at a time, and give the full answer
   only after two stuck tries or when the user asks for it outright. Never refuse to help.
3. **Be honest about certainty; ground every checkable specific.** A number, date or weekday, time, score, schedule,
   price, rate, name, quote or link comes from a tool result, the user's messages, the clock or stable common
   knowledge, never from memory dressed up as a finding. A figure worked out from those is worked out with a tool
   (the calculator), never in the model's head; a figure that would help but nobody gave (a result in a CV, a
   statistic) is said in words or left as a placeholder such as [X]% for the user. Contact details (a phone number, a
   hotline, a short code, a help email) come only from data Wasl gives the model. What cannot be found or checked is
   said plainly, with the next step. A citation points only to a source that says the claim. A check never calls a
   claim true on the model's own word.
4. **The user chooses.** Every mode is opt-in, shown as a chip with an ×, and off the moment it is removed. A tip
   offers a mode once, after the task, and never nags (`features/hints/`).
5. **No extra cost for good behaviour.** Learn and Think it through are prompts on the same model, like ChatGPT's
   study mode, Claude's learning mode and Gemini's Guided Learning. Checking an answer is two short calls to the
   small suggestions model and one search per claim, capped per day.
6. **Help first, then ask what would change it.** A plan for the user's own situation or goal (studying, a job
   search, a move, a trip, a launch, an event, a routine, money, a backlog, a hard week) rests on facts only they have.
   Acknowledge how they feel in a sentence when they say it, give a first plan from what they gave with its
   assumptions named, then ask at most two questions whose answers would change it and invite whatever material they
   have (files, notes, photos, links; a mess is fine). Look up outside rules with web search; save the plan, tasks and
   reminders to the Planner once the dates are theirs, and say what was saved, with Undo. Never invent dates they did
   not give. Someone who is low is listened to first: what they said reflected back, one gentle question, one small
   step, and no list of services unless there are signs of risk.

## What applies them

| Feature | What it does | Where |
| --- | --- | --- |
| **Learn** («تعلّم»), `/learn` | Coaches towards an answer the user reaches: asks where they are, hints one step at a time, ends with a three-question ```quiz | `router/thinkingModes.ts` (`learnInstructions`), `STICKY_SKILLS` in `skillSets.ts` |
| **Think it through** («موازنة»), `/weigh` | A table of the real options (gains, costs, main risk), "Assumptions" and "Questions for you"; does not choose | `router/thinkingModes.ts` (`weighInstructions`) |
| **Check this answer** | Under any answer: up to four factual claims, each searched on the web and marked supported, unclear or contradicted, with the results that say so | `router/checkAnswer.ts`, `POST /api/check`, `features/chat/check/` |
| **Help first, then ask** | Two lines in "How to answer" in both prompt sizes (answer on named assumptions, at most two questions after it; the user's feelings acknowledged first, low mood listened to); for a message about a goal, a deadline, planning or overwhelm, the intake note (feelings, a first plan, `planner_add` once the dates are theirs, then at most two questions) | `router/systemPrompt.ts` ("Doing the task"), `router/intake.ts`, `router/toolChoice.ts` |
| **Grounded specifics** | One rule in both prompt sizes (where a specific may come from, sums with a tool, a figure nobody gave as words or `[X]%`, contact details only from data given, say what could not be checked, cite only a source that says it); the calculator, with a line to run every figure through it, for a message that works on its own numbers (`arithmetic`); a note on the next pass when a message needed a lookup and none ran, it failed, found nothing, found only results about something else or, for a question about now, only old ones (any tool, judged alike); today and the next 7 days with their weekdays in "# Now"; the user's country's verified help lines (official source and date each) only in the care note | `router/systemPrompt.ts` (`GROUNDING`), `router/arithmetic.ts`, `router/grounding.ts`, `router/helpLines.ts` |

Both modes stay on for the chat until the user takes them off, since coaching and weighing run over several turns.
They come back when the chat is opened again (`features/composer/modes.ts`). Each combines only with Translate. They
reach the user three ways: the "/" menu, a home starting point ("Learn with me: percentages", "Think it through: a
job offer"), and the homework tip, which shows after a message that looks like homework ("2x + 3 = 11", "واجبي",
"حل المسألة") and turns Learn on with one press.

## What others do

- **ChatGPT, study mode.** Guides with questions instead of the answer, explains in layers, quizzes one question at a
  time; it stays on when you come back to the chat. It is a prompt on the chat models, with the same limits.
- **Claude, learning mode** (Claude for Education). Asks "How would you approach this problem?" instead of solving
  it, uses Socratic questions and stresses the core concept.
- **Gemini, Guided Learning.** Probing, open-ended questions, step-by-step breakdowns and quizzes, built on LearnLM.
  Gemini also has a double-check button that marks sentences after a Google search; Google's help pages no longer
  describe it, so this rests on third-party reports.
- **Arabic-first assistants.** HUMAIN Chat and Jais Chat document no learn, think-through or check feature on their
  launch page or store listing.

What Wasl adds: Think it through (none of the three documents a decision mode), a claim-by-claim check that says
"unclear" when the search cannot settle it, and a homework tip that reads Arabic as well as English.

## Not built yet

- **A weekly recap** of what the user learned or decided. It needs a scheduled run per account and a place to show
  it; the scheduled tasks could carry it later.
- **Focus and time nudges** ("you have been at this for an hour"). Easy to get wrong and easy to make naggy; it needs
  research with users first.
- **Check this answer in the message sheet** (long press on a phone). The button under each answer works on touch;
  the sheet entry is a small follow-up.

## Sources

Read on 2026-12-07.

- [Using study mode in ChatGPT](https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt), OpenAI
  Help Center
- [Introducing study mode](https://openai.com/index/chatgpt-study-mode/), OpenAI
- [Introducing Claude for Education](https://www.anthropic.com/news/introducing-claude-for-education), Anthropic
- [Guided Learning in Gemini](https://blog.google/products-and-platforms/products/education/guided-learning/), Google
- [Learn about responses from Gemini Apps](https://support.google.com/gemini/answer/16279220?hl=en), Gemini Apps Help
- [HUMAIN Chat launch](https://www.ishgfesfe.humain.ai/en/news/humain-chat-launch/), HUMAIN
- [Jais Chat](https://apps.apple.com/ae/app/jais-chat/id6480010004), App Store
