# How Wasl shows an answer

How people take in an answer, what the research says, what ChatGPT, Gemini and Claude do, and what Wasl does about
each. Check a prompt line, a card or an answer format against it. Researched 2026-12-08.

## What the research says, and what Wasl does

| Finding | Source | In Wasl |
| --- | --- | --- |
| Readers scan, and read the start of each part most. Put the answer first (BLUF, inverted pyramid). | NN/g, [Inverted pyramid](https://www.nngroup.com/articles/inverted-pyramid/), [How little users read](https://www.nngroup.com/articles/how-little-do-users-read/), [Writing for GenAI answers](https://www.nngroup.com/articles/genai-write-for-the-web/) | ANSWERING: lead with the answer, its key phrase in bold. A ```compare card puts the bottom line above the table. |
| Working memory holds about four chunks at once. | Cowan 2001, [PubMed](https://pubmed.ncbi.nlm.nih.gov/11515286/); NN/g, [Chunking](https://www.nngroup.com/articles/chunking/) | Five items a list at most, grouped under headings beyond that; 3 to 6 stages in a ```flow, 3 to 6 criteria in a ```compare, at most four options. |
| Words and a picture together beat words alone; the picture's labels belong on it (spatial contiguity); cut what does not serve the point (coherence); do not say the same thing twice in two forms (redundancy); signal the structure; split long material into parts the learner controls (segmenting). | Mayer, *Cambridge Handbook of Multimedia Learning*; meta-analysis of signalling, [Schroeder and Cenkci 2018](https://link.springer.com/article/10.1007/s10648-018-9435-9) | One visual per idea; a ```flow writes each stage's words inside it; the prompt asks not to repeat a visual's labels in the text; "Go through it" on a flow shows one stage at a time. |
| A conversational, second-person voice helps learning (personalisation). | Mayer, as above | Wasl's voice (`docs/VOICE.md`) and Egyptian or Gulf dialect when the user writes in it. |
| Practice testing and spacing beat rereading. | Dunlosky et al. 2013, [PubMed](https://pubmed.ncbi.nlm.nih.gov/26173288/) | ```quiz and ```flashcards cards; Learn ends with a quiz. Spaced review is not built yet. |
| Plain AI help raised practice scores and lowered exam scores by 17%; a tutor that gave hints first did not. | Bastani et al., [PNAS 2025](https://www.pnas.org/doi/10.1073/pnas.2422633122) | Learn coaches a step at a time (`docs/PRODUCT_PRINCIPLES.md`). |
| A carefully designed AI tutor beat an active-learning class. | Kestin et al., [Scientific Reports 2025](https://www.nature.com/articles/s41598-025-97652-6) | Same. |
| Hide detail until it is wanted (progressive disclosure). | NN/g, [Progressive disclosure](https://www.nngroup.com/articles/progressive-disclosure/) | Steps, reasoning and sources fold; the flow's walk-through; tables stack into cards on a phone instead of scrolling sideways. |
| Position along a common scale is read more accurately than angle or area. | Cleveland and McGill 1984, [JASA](https://www.tandfonline.com/doi/abs/10.1080/01621459.1984.10478080) | ```chart draws bar, line and pie charts with a table view; nudging models towards bars over pies is not done yet. |
| Colour must never carry meaning alone. | [WCAG 2.2, Use of colour](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) | The better cell in a ```compare has a tick and the word "better" for screen readers; every status has an icon and words. |
| Longer answers make people more confident, not more right. | Steyvers et al., [Nature Machine Intelligence 2025](https://www.nature.com/articles/s42256-024-00976-7) | Short answers; "as short as the question allows". |
| First-person uncertainty ("I'm not sure") reduces overreliance. | Kim et al., [arXiv 2405.00623](https://arxiv.org/abs/2405.00623) | ANSWERING asks for how sure it is, and to say what it could not find or check instead of a guess. |
| Citations raise trust even when they are random. | [arXiv 2501.01303](https://arxiv.org/abs/2501.01303) | Cite only results Wasl read; Check this answer verifies claims. |
| Models trained to sound warm make more errors. | [Nature 2026](https://www.nature.com/articles/s41586-026-10410-0) | Warm in tone, never at the cost of facts; no flattery. |
| Arabic diacritics help only where a word is ambiguous. | Research summary, 2026-12-08 | Not changed yet; the prompt does not ask for full vowelling. |

## What the others show

- ChatGPT draws interactive visuals for maths and science (sliders on a formula). [OpenAI](https://openai.com/index/new-ways-to-learn-math-and-science-in-chatgpt/)
- Gemini writes a custom interface per answer (generative UI) and makes images interactive.
  [Google Research](https://research.google/blog/generative-ui-a-rich-custom-visual-interactive-user-experience-for-any-prompt/),
  [Google](https://blog.google/products-and-platforms/products/education/gemini-interactive-images/)
- Claude draws custom visuals in chat, not on mobile. [Anthropic](https://support.claude.com/en/articles/13979539-custom-visuals-in-chat-and-cowork)

Wasl's answer is fixed templates the model fills in a few lines: fast, cheap on an 8,000-token minute, legible on a
phone, right to left in Arabic, never a diagram that fails to parse.

## Formats

| Content | Block | Why |
| --- | --- | --- |
| A process or a cycle | ```flow (`Stage \| what happens`, `type: cycle`) | Labels in place, mirrored in Arabic, never a Mermaid parse error; walk-through for segmenting |
| Options to choose between | ```compare (`options:`, `Criterion \| a \| b`, `✓`, `verdict:`) | Bottom line first, a few words a cell, a tick and words for the better one, stacked on a phone |
| A branching structure | ```mermaid | Decisions and trees need branches |
| Other data side by side | Markdown table | Three or more columns stack into one card per row on a narrow screen |
| Numbers | ```chart | Position beats angle |
| Practice | ```quiz, ```flashcards | Retrieval practice |

A message that weighs options gets `COMPARE_NOTE`, one that asks to understand gets `EXPLAIN_NOTE` (both in
`packages/core/src/router/prompts.ts`); each shows its format with an example on another topic, so a model writes its
own content rather than copying the example's.

## Not built yet

- Spaced review: quiz cards that come back after a day and a week.
- Hint first for homework outside Learn.
- Settings for formal or dialect answers by default, and for digits other than the interface language's (an answer
  already uses one digit system, the interface language's when it is written in it: `packages/core/src/digits.ts`).
- An interactive formula or slider card like ChatGPT's.
- A prompt line preferring bars to pies.
