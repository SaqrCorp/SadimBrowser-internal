# The agent interface and the home

How Wasl should look while it works for you, and what the new-chat page is for. Written 2026-12-08 from the products
people compare Wasl with, the research on attention, waiting and plans, and Apple's Human Interface Guidelines. Check
a change to the trail, the status line, the composer while it answers, or the home against section 5.

## 1. What other assistants do

| Product | Home | While it works | When it is done | Steer and stop |
| --- | --- | --- | --- | --- |
| ChatGPT Work (replaced agent mode) | Composer first; Pulse offers a few cards made overnight from your chats and connected apps, read once in the morning [1][2] | One line of what it is doing now; the full log on request | "Worked for 2m 30s" above the answer, folded [1] | A message sent while it works either steers the run or waits in a queue; you choose [3] |
| Gemini Deep Research | Composer first | Shows a research plan you can edit before it starts, then a list of sites as it reads [4] | A report with its sources | Edit the plan before it runs; stop any time |
| Claude (Research, tools) | Composer first; projects and their files | A folded line with the step running; thinking shown only on request | "N sources" and the time it took, folded above the answer | Stop; follow-ups wait |
| Perplexity | Composer first, a few topic cards | Steps listed while they run | "Completed N steps", folded [5] | Stop |
| Mistral Vibe (was Le Chat) | Composer first | Tool steps inline | Folded steps | Memory you can see and edit [6] |

What they share: the composer is the home; while the agent works, one short line says what it is doing now and the
detail waits behind a fold; when it is done, one line says how long it took and what it did; a message typed
meanwhile is not lost. NN/g's study of ChatGPT's agent found that people wanted to see progress but skimmed the
log, and lost trust when the log was noisy or the run silent for long [7]. Smashing's survey of transparency
patterns reaches the same shape: a one-line summary, the detail one click away [8].

## 2. What the research says

| Finding | Source | What it means here | Caveat |
| --- | --- | --- | --- |
| Working memory holds about four chunks | Cowan 2001 [9] | Few things competing on screen while an answer streams | Chunks, not on-screen items: a guide, not a count |
| The same information said twice in two places costs attention instead of helping (redundancy effect) | Chandler and Sweller 1991 [10]; Sweller 1988 [11] | Say what a tool is doing once, not in the trail, the step and a status line | Learning materials, applied by analogy |
| 1 s keeps the flow of thought; past 10 s people need to see progress, most of all when the wait varies | Nielsen [12]; Miller 1968 [13] | An elapsed time on the line after 2 s; nothing before | Heuristics, not a modern experiment |
| People prefer an indicator of progress, and the same wait feels shorter when its pace is shown well | Myers 1985 [14]; Harrison et al. 2007 [15]; NN/g [16] | A quiet running time and the step's own words, not a spinner | A model run has no "percent done", so no bar or ring |
| Showing the work behind a wait raises its perceived value | Buell and Norton 2011 [17] | The trail line names the search and the page being read | Fake or padded effort is not supported; keep it true |
| How an experience is remembered follows its peak and its end | Kahneman et al. 1993 [18]; Alaybek et al. 2022 [19] | End on a calm summary: "Worked for 34s · Searched the web and read a page" | Duration is only partly neglected |
| Status works best passive, there when wanted; only a risk of loss should interrupt | Apple HIG, Feedback [20]; Weiser and Brown 1996 [21] | No spinning ring on Stop; no badge on every row | Design guidance, not an experiment |
| Show something as soon as possible; the best loading finishes before people notice it | Apple HIG, Loading [22] | The first line appears with the first step; the time only after 2 s | |
| Restore the previous state so people continue where they left off | Apple HIG, Launching [23]; Leroy and Glomb 2018 [24] | The home's "Pick up" pill; the tab named after the chat | |
| Unfinished work leaves an urge to resume (Ovsiankina); the memory advantage (Zeigarnik) does not replicate | Ghibellini and Meier 2025 [25] | Offer to resume; do not claim open tasks are remembered better | |
| A specific plan for an unfinished goal removes its intrusive thoughts | Masicampo and Baumeister 2011 [26] | "Plan tomorrow" in the evening, saved to the Planner | Small lab samples; suggestive |
| Writing a specific to-do list for the next days before bed shortened the time to fall asleep | Scullin et al. 2018 [27] | The same chip in the evening and at night, in place of the recap | 57 sleepers in a lab |
| "If X, then I do Y" plans make action more likely | Gollwitzer 1999; Gollwitzer and Sheeran 2006 [28] | The chip asks for a time for each task, not just a list | Older effect sizes are likely inflated |
| People underestimate how long tasks take | Buehler et al. 1994 [29] | Three tasks, not ten | Robust |
| Trust should match what the system can do; show its process and performance | Lee and See 2004 [30]; Amershi et al. 2019, G1, G2, G11 [31] | Say what ran and how long; keep failures visible | |
| Plans that look plausible get trusted even when they are wrong; involvement in execution helps | He et al. 2025 [32]; Magentic-UI [33]; CowPilot [34] | Editable plans before a run are worth building; not in this change | Small studies |

## 3. Wasl against them, before this change

Matches: the composer is the home, with a greeting, a model-written line, Today pills (the next Planner item or
reminder, "Pick up: <chat>") and a few suggestions; one folded trail of thinking and tools (`live/Trail.tsx`) with
each step's input and time; a queue for messages typed while it answers, with Send now; Esc stops; a notification
when a hidden tab's answer finishes; Python runs with Stop, figures and files; image reads and context summaries as
steps; memory, projects and the Planner.

Gaps found by running it:

- While a tool ran, three lines said the same thing: the trail header ("Using web search"), the step row
  ("Searching… · Running") and the status line under the answer ("Searching the web for “…”"). Redundancy [10].
- The trail header showed the failure icon for a step still running: `summarise` counted a step without a result
  as one that did not work.
- The Stop button had a gold ring spinning round it: a progress ring for a wait with no known end.
- Every step row had a badge ("Done", "Running", "Approved") that repeated its title.
- A finished run did not say how long it took, though every product above does.
- The placeholder did not say that a message typed while Wasl answers is queued.
- The tab always read "Wasl", so a background answer's tab could not be found by its chat.
- A welcome the model wrote as only a greeting ("Good evening, Sara.") repeated the title under it.
- An English chat title in the Arabic home's "Pick up" pill lost its first words to the ellipsis.

## 4. What changed, and why it works

| Behaviour | Why | Trade-off |
| --- | --- | --- |
| While a tool runs, the trail's line says what it does ("Searching the web for “Grand Egyptian Museum news”") and, after 2 s, how long the run has gone; the status line under the answer steps aside (`shownInTrail`) | One place for one fact [10][9]; progress once a wait is long enough to need it [12][16]; passive status [20] | The step's detail is one click away, not open by default |
| The trail stays folded while tools run; it opens by itself only while the model thinks or Python runs | The thinking streams there, and Python's Stop and outputs must be at hand; everything else is detail [7][8] | Someone who liked watching each step opens it once |
| Done: "Worked for 34s · Searched the web, read a page and did a calculation" (`Message.ms`) | A calm end is what is remembered [18]; it shows what ran and its cost in time, which calibrates trust [30][31]; matches ChatGPT and Claude [1] | Older and continued answers keep "Thought for 14s" |
| A running step is never counted as failed | The warning icon on a working run was false | |
| No spinning ring on Stop | No percent-done exists for a model run [14]; motion in the periphery pulls the eye from the answer [21] | The square Stop and the trail's shimmer carry "working" |
| Step rows lose their badges; only "Corrected" stays | The title already says "Used", "Started" or "Considered"; one cue per fact [10] | "Corrected" stays because the title cannot say it |
| Stop's tooltip reads "Stop (Esc)"; the placeholder while it answers reads "Type your next message. It sends when Wasl finishes" | Make clear what the system can do and how to dismiss it (G1, G8) [31]; the queue was invisible until used | |
| The tab is named after the open chat, not a temporary one | Find a long answer again by name; continue where you left off [23][24] | A temporary chat keeps "Wasl" |
| In the evening and at night, a signed-in account in a saved chat gets "Plan tomorrow" in place of the recap or wind-down, leading the time of day's chips. It asks for the three most important tasks, each at a time, in the Planner | A specific plan quiets unfinished goals [26] and helps sleep [27]; a time for each task is an implementation intention [28]; three because plans run long [29] | Guests, kids and temporary chats keep the recap, since the Planner cannot take it |
| A welcome that is only a greeting is replaced by the moment's own line | The title already greets; the same words twice | |
| The "Pick up" title is cut at its own end | An English title in Arabic lost its first words | |
| When an answer finishes only its follow-ups appear (2026-12-09): the composer is no longer prefilled with the first one as its placeholder, and no tip shows from the answer's start through its end and follow-ups; a tip called for meanwhile waits for another chat or version, or is dropped after 10 minutes (`answerQuiet`) | The craft audit saw three things arrive at once at the end, the pills, a suggested reply in the box and a tip, competing for one glance [9] and saying "ask this next" twice [10]; the end is what is remembered [18], and status there should be passive [20] | A tip can come a chat later than its slow way, or not at all; Tab no longer takes a suggested reply (a pill press sends it, a long press or Shift-click fills the box) |

## 5. Rules to keep

- Say a fact once on screen. A new indicator for a running tool goes in the trail's line, not beside it.
- No progress rings, spinners or percentages for a model run; a quiet elapsed time after 2 s and the step's words.
- The trail opens by itself only for what has controls of its own (Python) or streams text (thinking).
- A step row shows its state in its title; a badge only for what the title cannot say.
- End a run on one line of what it did and how long it took.
- When an answer finishes, only its follow-ups appear: the composer stays as the user left it, and every tip passes
  `answerQuiet` (`features/hints/hints.ts`), held until a calm moment or dropped. Never add a per-tip exception.
- A home suggestion that writes somewhere (the Planner) shows only where that write can happen.

## 6. Left out, and why

- Editing a plan before a long run (Gemini Deep Research, Magentic-UI): Wasl's runs are short tool chains; worth it
  when multi-step research lands. He et al. warn that a plausible plan earns trust it may not deserve [32].
- Steering a running answer with a message (ChatGPT Work [3]): the gateway runs one request at a time; the queue
  with Send now covers most of it.
- The error notice's tinted box: another session is auditing notices.
- The Planner page and connections: other sessions own them.
- A Pulse-style morning digest [2]: needs a scheduled model run per account and a cost decision.

## Sources

1. OpenAI, Get started with Work. https://learn.chatgpt.com/docs/get-started-with-work
2. OpenAI, Introducing ChatGPT Pulse. https://openai.com/index/introducing-chatgpt-pulse/
3. OpenAI, Prompting (steer or queue). https://learn.chatgpt.com/docs/prompting
4. Google, Use Deep Research in Gemini Apps. https://support.google.com/gemini/answer/15719111
5. AI UX Playground, Perplexity teardown. https://aiuxplayground.com/teardowns/perplexity/output/
6. Mistral, Memory in Le Chat. https://mistral.ai/news/memory/
7. NN/g, Impressions of ChatGPT agent. https://www.nngroup.com/articles/impressions-chatgpt-agent/
8. Smashing Magazine, Practical interface patterns for AI transparency (2026).
   https://www.smashingmagazine.com/2026/05/practical-interface-patterns-ai-transparency/
9. Cowan, N. (2001). The magical number 4 in short-term memory. Behavioral and Brain Sciences 24(1).
   https://doi.org/10.1017/S0140525X01003922
10. Chandler, P., and Sweller, J. (1991). Cognitive load theory and the format of instruction. Cognition and
    Instruction 8(4). https://doi.org/10.1207/s1532690xci0804_2
11. Sweller, J. (1988). Cognitive load during problem solving. Cognitive Science 12(2).
    https://doi.org/10.1207/s15516709cog1202_4
12. Nielsen, J. Response times: the 3 important limits. https://www.nngroup.com/articles/response-times-3-important-limits/
13. Miller, R. B. (1968). Response time in man-computer conversational transactions. AFIPS.
    https://doi.org/10.1145/1476589.1476628
14. Myers, B. A. (1985). The importance of percent-done progress indicators. CHI '85.
    https://doi.org/10.1145/317456.317459
15. Harrison, C., Amento, B., Kuznetsov, S., and Bell, R. (2007). Rethinking the progress bar. UIST '07.
    https://doi.org/10.1145/1294211.1294231
16. NN/g, Progress indicators make a slow system less insufferable. https://www.nngroup.com/articles/progress-indicators/
17. Buell, R. W., and Norton, M. I. (2011). The labor illusion. Management Science 57(9).
    https://doi.org/10.1287/mnsc.1110.1376
18. Kahneman, D., Fredrickson, B. L., Schreiber, C. A., and Redelmeier, D. A. (1993). When more pain is preferred to
    less. Psychological Science 4(6). https://doi.org/10.1111/j.1467-9280.1993.tb00589.x
19. Alaybek, B., et al. (2022). Meta-analysis of peak and end effects. OBHDP 170.
    https://doi.org/10.1016/j.obhdp.2022.104149
20. Apple, Human Interface Guidelines: Feedback. https://developer.apple.com/design/human-interface-guidelines/feedback
21. Weiser, M., and Brown, J. S. (1997). The coming age of calm technology. https://calmtech.com/papers/coming-age-calm-technology
22. Apple, Human Interface Guidelines: Loading. https://developer.apple.com/design/human-interface-guidelines/loading
23. Apple, Human Interface Guidelines: Launching. https://developer.apple.com/design/human-interface-guidelines/launching
24. Leroy, S., and Glomb, T. M. (2018). Tasks interrupted: how anticipating time pressure on resumption of an
    interrupted task causes attention residue. Organization Science 29(3). https://doi.org/10.1287/orsc.2017.1184
25. Ghibellini, R., and Meier, B. (2025). Interruption, recall and resumption: a meta-analysis of the Zeigarnik and
    Ovsiankina effects. Humanities and Social Sciences Communications 12. https://doi.org/10.1057/s41599-025-05000-w
26. Masicampo, E. J., and Baumeister, R. F. (2011). Consider it done! JPSP 101(4). https://doi.org/10.1037/a0024192
27. Scullin, M. K., Krueger, M. L., Ballard, H. K., Pruett, N., and Bliwise, D. L. (2018). The effects of bedtime
    writing on difficulty falling asleep. Journal of Experimental Psychology: General 147(1).
    https://doi.org/10.1037/xge0000374
28. Gollwitzer, P. M. (1999). Implementation intentions. American Psychologist 54(7).
    https://doi.org/10.1037/0003-066X.54.7.493; Gollwitzer, P. M., and Sheeran, P. (2006). Advances in Experimental
    Social Psychology 38. https://doi.org/10.1016/S0065-2601(06)38002-1
29. Buehler, R., Griffin, D., and Ross, M. (1994). Exploring the planning fallacy. JPSP 67(3).
    https://doi.org/10.1037/0022-3514.67.3.366
30. Lee, J. D., and See, K. A. (2004). Trust in automation. Human Factors 46(1). https://doi.org/10.1518/hfes.46.1.50_30392
31. Amershi, S., et al. (2019). Guidelines for human-AI interaction. CHI '19. https://doi.org/10.1145/3290605.3300233
32. He, G., Demartini, G., and Gadiraju, U. (2025). Plan-then-execute. CHI '25. https://doi.org/10.1145/3706598.3713218
33. Mozannar, H., Bansal, G., et al. (2025). Magentic-UI. https://arxiv.org/abs/2507.22358
34. Huq, F., et al. (2025). CowPilot. https://arxiv.org/abs/2501.16609
