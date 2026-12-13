# Film D: "Every letter in its place" / «كل حرف في مكانه»

**Status:** brief, 2026-12-09. Not produced. The Arabic lines need the founder's native read.

**Rules that bind this film:**
- **Graphic and motion graphic only** (founder, 2026-12-09). No people, hands, rooms or phone camera footage. The film is animated type and real Wasl screen captures. How to make it: [`MOTION_GRAPHICS.md`](MOTION_GRAPHICS.md).
- **Modern Standard Arabic** in every Arabic card, typed question and caption (`MARKETING_PLAN.md` §12 decision 4). Technical terms that students write in Latin letters (Mean, Median, a course name) appear in Latin letters inside the typed question and the answer, because the film is about how Wasl lays them out. The cards contain no Latin word.
- **No other product is named or shown** in the film, its captions, its post or its thumbnail. The film claims only what Wasl does on screen. No comparison words: no "better", "unlike", "finally", "other apps".
- The look follows Film A's [`DESIGN_LANGUAGE.md`](a-ask-it-your-way/DESIGN_LANGUAGE.md), with one exception: in shot 2 the opening list's lines move to their places. That movement is the film's message, and it uses the app's own easing and durations. Nothing else in the film moves on its own.
- `MARKETING_PLAN.md` §4, §5 and §11; the proof rule in `brand/SAQR_TECH.md` §5.

## One line

- **EN:** A list of Arabic lines that start with English terms, laid out wrong, moves into place. Then a real question in Wasl and its real answer: Arabic right to left, English terms inside it, numbers and list items in order.
- **AR:** قائمة من أسطر عربية تبدأ بمصطلحات إنجليزية، معروضة في غير مكانها، تنتقل إلى مكانها الصحيح. ثم سؤال حقيقي في وصل وإجابته الحقيقية: العربية من اليمين إلى اليسار، والمصطلحات الإنجليزية في داخلها، والأرقام وبنود القائمة بترتيبها.

**Film line:** «كل حرف في مكانه.» / "Every letter in its place."

The line describes what the UI shots show: each Arabic line starts on the right, each bullet sits on the right edge, and the English words and numbers inside a line read in the order they were written.

## What the claim rests on

| Fact | Source | Checked |
|---|---|---|
| **Wasl reads a block's direction from most of its words.** Before the change, an Arabic line that opened with an English word turned left to right; list items put their bullet on the far side and showed words out of order. Now each block (paragraph, heading, list item, list, quote, table, the answer, the rich cards, the user's message) takes the direction of most of its words, and the first word decides a tie. A word such as «وVue» counts as Arabic. Tables, quotes, numbered lists, a date, a phone number and a bar chart were checked in the same test | SaqrCorp/Wasl PR #185, merged 2026-12-09 | Opened 2026-12-09 |
| **The fix is on the live service.** `GET https://wasl.sqr.workers.dev/api/info` reported build `de220953`, the head of Wasl's `main`, which contains the merge of PR #185 | Live `/api/info` | 2026-12-09. Check again on the capture day |
| **People report the same problem elsewhere.** A report of Arabic responses rendering with the wrong order and alignment when mixed with English words, numbers, currency values, bullet lists and Markdown tables, labelled a regression | github.com/openai/codex/issues/48454 (opened 2026-09-26, open) | Opened 2026-12-09 |
| A request for right-to-left support in a desktop assistant app, where messages mixing Hebrew or Arabic with English display with scrambled word order; the report says a browser extension exists for the same problem on the web | github.com/anthropics/claude-code/issues/38005 (opened 2026-03-23, open, labelled duplicate and enhancement) | Opened 2026-12-09 |

The two issues show the problem is common enough to be a message. They are background for this brief only. They never appear in the film, its post or any reply to comments. Whether either problem has since been fixed is **UNVERIFIED** after 2026-12-09.

**Scope of the claim.** The film shows one real answer. It claims that this answer, on that day, renders every line in order, and nothing more. If any line in the captured answer is out of order, the capture is not used: file the bug in SaqrCorp/Wasl and capture again after the fix, on another day.

## Every on-screen line

| # | Where | EN film | AR film (Modern Standard Arabic) |
|---|---|---|---|
| L1 | Opening list (illustration) | Three Arabic lines that start with an English term, shown in both films (below) | Same |
| L2 | The question, typed in Wasl | Shown in Arabic in both films; the EN film adds a caption with its meaning | Statistics: اشرح لي الفرق بين Mean وMedian في قائمة، مع مثال من 7 أرقام. |
| L2c | Caption under L2, EN film only | "Statistics: explain mean and median as a list, with an example of 7 numbers." | (none) |
| L3 | Label on the UI shots | Real answer from Wasl. Recorded [date]. Sequence shortened. | إجابة حقيقية من وصل. سُجّلت في [التاريخ]. اللقطات مختصرة. |
| L4 | Line card | Every letter in its place. | كل حرف في مكانه. |
| L5 | End card | Wasl, by Saqr Tech | وصل من صقر تك |
| L6 | End card address | wasl.sqr.workers.dev | wasl.sqr.workers.dev |

**L1, the opening list.** Three list items written for the film, each starting with an English term, set in IBM Plex Sans Arabic and Sora at the app's body size:

- **Mean**: مجموع القيم مقسومًا على عددها
- **Median**: القيمة التي تقع في المنتصف بعد ترتيب القيم
- **Mode**: القيمة الأكثر تكرارًا

**Shot 1 is a real browser render.** Render the three items in Chrome with `dir="auto"` on each `<li>` inside an `<ul dir="rtl">` and screenshot it. That is the first-letter rule, so the bullets and the lines land where that rule puts them. **Shot 2** renders the same items with `dir="rtl"`, the result PR #185 produces. The move between the two is tweened in the editor. Keep both HTML files with the film's files. No product chrome, window frame or logo appears around the list: it is plain type on `--bg`.

**L2, the question.** It opens with an English word on purpose: before PR #185 that line would have turned left to right in the user's own bubble. It may be reworded on the day to whatever a student would type, as long as it starts with an English term, asks for a list, and asks for numbers. Choose a subject with no health, law, politics or money advice in the answer.

## 30-second film (Arabic interface in both language versions)

Cuts on the 80 BPM grid shared with Film A (one beat 0.75 s, one bar 3 s).

| # | Time | Picture | On screen | Sound |
|---|---|---|---|---|
| 1 | 0:00 to 0:02.25 | The opening list as the first-letter rule lays it out, still | L1 | Silence, then one instrument |
| 2 | 0:02.25 to 0:04.5 | Each line moves to its place, one after another 90 ms apart (450 ms each, `--ease-standard`): bullets to the right edge, lines aligned right | L1 | A single note on the last line landing |
| 3 | 0:04.5 to 0:09 | Plain cut to Wasl's Arabic home screen; the question typed at real speed; it sends and the bubble shows the line right to left with "Statistics:" at its start on the right | L2 (EN film: L2c under it) | The pulse with the first key |
| 4 | 0:09 to 0:15 | The answer streaming at real speed: a list whose items start with English terms, bullets on the right edge | L3 | Full bed |
| 5 | 0:15 to 0:18 | Still crop on one list item that starts with an English term, and on the numbers of the example | L3 | The bed continues |
| 6 | 0:18 to 0:21 | Still crop on the numbered steps or the worked example: digits and Arabic words in reading order | L3 | The bed continues |
| 7 | 0:21 to 0:24 | Line card | L4 | Back to one instrument |
| 8 | 0:24 to 0:30 | End card | L5, L6 | Resolving chord, silent from 0:29.5 |

The real UI is on screen from 0:04.5 to 0:21: 16.5 of 30 seconds.

## 15-second film (9:16)

| # | Time | Picture | On screen | Sound |
|---|---|---|---|---|
| 1 | 0:00 to 0:02.25 | The opening list, already moving into place from the first frame | L1 | The bed from the first frame |
| 2 | 0:02.25 to 0:04.5 | Wasl's phone layout: the question's bubble, right to left | L2 (EN: L2c) | The pulse |
| 3 | 0:04.5 to 0:09.75 | The answer streaming: the list and the numbers | L3 | Full bed |
| 4 | 0:09.75 to 0:12 | Line card | L4 | One instrument |
| 5 | 0:12 to 0:15 | End card | L5, L6 | Resolving chord |

## Capture

Follow Film A's capture steps ([`a-ask-it-your-way/README.md`](a-ask-it-your-way/README.md) §8) with these changes:

1. Interface language Arabic in both language versions; light theme; default text size.
2. A guest session works: the film needs no web search or file.
3. Keep the first answer. Before using it, read every line on screen at full size: the bullet on the right edge, each line starting on the right, English terms and numbers in the order the model wrote them (check against the chat's share page or the copied text). One line out of order and the capture is not used.
4. Save the raw recording, the share link and the date.

## 9:16 cutdowns

- UI from Wasl's phone layout, captured separately; never a crop of the 16:9 capture.
- The opening list is re-rendered at the 9:16 width, so its lines wrap as they would on a phone.
- Everything inside the safe area in [`MOTION_GRAPHICS.md`](MOTION_GRAPHICS.md) §3.
- 4:5 still: shot 5's list item crop with L4 under it.

## Music brief

- **Mood:** exact and light; a thing clicking into place.
- **Tempo and instruments:** 80 BPM; piano or plucked strings over a soft pulse; one clear note when the last line of the opening list lands; no vocals.
- Made by the founder in Soundtrap, with the exclusions and proof of authorship in [`a-ask-it-your-way/README.md`](a-ask-it-your-way/README.md) §9.

## Budget

| Item | Cost | Notes |
|---|---|---|
| Opening list renders | 0 | Two HTML files rendered in Chrome (Playwright or a plain screenshot) |
| The move in shot 2, cards, end card | 0 | Remotion or Motion Canvas with the app's tokens ([`MOTION_GRAPHICS.md`](MOTION_GRAPHICS.md) §6) |
| UI capture | 0 | Screen recorder on the live service, guest session |
| Edit, captions, loudness | 0 | DaVinci Resolve, free version |
| Fonts | 0 | Sora and IBM Plex Sans Arabic (SIL Open Font Licence) |
| Music | 0 in cash | The founder's own track in Soundtrap |
| Time | About 2 working days | The shortest of the four: no illustration beyond the list, no third-party page, no account |

## Done when

- [ ] No frame contains a person, hand, room or camera footage.
- [ ] No other product is named or shown anywhere in the film or its post.
- [ ] Shots 1 and 2 are real Chrome renders of the two HTML files, kept with the film's files.
- [ ] The answer is the first real answer, read line by line at full size, every line in order; share link and raw recording saved.
- [ ] The live build on the capture day still contains PR #185.
- [ ] L3 on every UI shot, with the date filled in.
- [ ] 30 s in 16:9 and 9:16, 15 s in 9:16; the AR film and the EN film (same captures, English cards and L2c).
- [ ] Watched on a phone, muted, in daylight: every word readable.
- [ ] The Arabic lines read and approved by the founder.
- [ ] Every line checked against the plain-language list in [`MOTION_GRAPHICS.md`](MOTION_GRAPHICS.md) §8.
- [ ] Journal post ready for the same day.

## Open questions

1. **Release order.** Recommended after Film A, since it needs no account and no third-party page.
2. **The EN version.** It shows the Arabic interface with English cards and a caption for the question. Confirm the founder wants it, or release D in Arabic only.
