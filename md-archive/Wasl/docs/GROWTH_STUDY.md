# Growth study: how Wasl gets its first users

Status: 8 December 2026. Companion to `docs/FEASIBILITY_STUDY.md` (the money) and `docs/BUSINESS_PLAN.md` (unit
economics). Figures marked **[S]** come from a secondary source, **[CONFIRM]** need checking before anyone relies on
them, **[assumption]** are guesses to replace with measurements.

## 1. Where Wasl stands

- 6 accounts, 24 chats. Nobody outside the founder's circle has used Wasl for study yet.
- GPT-OSS 120B on Groq answers first (#131); the Kaggle and Colab notebooks only back it up.
- Wasl already has what a student needs to study: PDF and Office reading with Arabic in reading order, Learn mode,
  quizzes, flashcards, web search with sources, Check this answer, Python with charts and files, voice, sharing.

## 2. The competitor is free, and backed by the government

On 12 October 2026 the Ministry of Communications and Google launched "One Million Egyptian Students Create with
Gemini": every Egyptian university student aged 18+ gets 12 months of Google AI Plus free, Gemini and Gemini Notebook
(formerly NotebookLM) included, plus 400 GB of storage. Registration closes **31 December 2026** **[S]**
([Egyptian Streets](https://egyptianstreets.com/2026/10/14/egyptian-students-to-receive-free-year-of-google-ai-access/),
[EgyptInnovate](https://egyptinnovate.com/en/news/mcit-partners-with-google-to-offer-university-students-one-year-of-free-google-ai-plus-benefits)).

What follows from it:

1. **"Free" and "a strong model" win nobody over.** Your batchmates already have Gemini's paid plan for nothing.
2. **Wasl must do one study job clearly better**, the way a student would put it to a friend in one sentence.
3. **The offer ends in a year.** Students who signed up in late 2026 lose it in late 2027. A product they already
   love by then is the one they keep.

## 3. Who comes first

| Segment | Size | Why now or later |
| --- | --- | --- |
| **Your own faculty and batch** | A few hundred people you can reach today | You are the user, you can watch them use it, and they will tell you the truth. **Start here.** |
| Other faculties at your university | Thousands | After your batch keeps coming back |
| High-school students (Thanaweya Amma) | 921,709 sat the exam in 2026 **[S]** | Wasl's Terms require 18+ outside kids accounts; most are under 18. **Do not target.** |
| Researchers and graduate students | Small, influential | Sources, Check this answer and long documents fit them; second wave |
| Journalists | Small, loud | Check this answer and live data fit; third wave, with a demo of fact-checking Arabic claims |
| Developers | Large | The OpenAI-compatible API exists; developers come for capacity and price, which Wasl does not have yet. Later |

## 4. Why a student would switch

Interview first (section 9), but the strongest hypotheses, ranked by how hard Google finds them to copy:

1. **Explains in Egyptian Arabic, the way a good TA does.** Gemini answers in formal Arabic or English. Wasl already has
   dialect and tone settings. Test: the same lecture question to both, shown side by side to 10 students.
2. **A course space that the whole batch shares.** One student uploads the course's lecture PDFs once, shares a link,
   and every batchmate studies from the same material: answers cite the slide or page, Learn mode quizzes on it. This
   is NotebookLM's core plus a built-in way to spread, because every share brings a batch. Not built yet: project files
   are not stored on the server and answers do not cite pages (section 10).
3. **Exam mode for Egyptian exams.** Past-paper style questions, MCQ drills, a revision plan to the exam date. Learn,
   quiz and flashcards exist; a plan to a date does not.
4. **Arabic that renders right.** Students notice when right-to-left text, maths and mixed English terms break. Wasl was
   built for it; show it.

Not a reason to switch: a better model, more features, a nicer design. Gemini will match all three.

## 5. Capacity: the ceiling on how fast to grow

On Groq's free plan each model has 200,000 tokens a day and 8,000 a minute **[S]**
([Groq rate limits](https://console.groq.com/docs/rate-limits)). A Wasl message costs about 3,000 to 5,000 tokens with
its hidden prompt **[assumption]**, so:

| Source | Messages a day |
| --- | --- |
| GPT-OSS 120B on Groq | about 50 |
| GPT-OSS 20B on Groq | about 50 |
| Qwen3.8 27B on Groq | about 50 |
| Workers AI backup (6,000 neurons) | about 20 |
| Notebooks, while one is running | varies |
| **Total** | **about 170** |

At 8 to 10 messages per active student a day, that is **15 to 20 students a day**, and fewer in exam week. Groq does
not count cached prompt tokens against the limits, and Wasl puts its stable prompt first for that reason, so real
capacity may be higher **[CONFIRM by watching `/admin`, Resources]**.

**Do not add Groq keys from other accounts.** Groq's Acceptable Use Policy forbids using the service "beyond published
parameters, rate limits, or use limitations, including by registering multiple accounts"
([Groq AUP](https://console.groq.com/docs/legal/ai-policy)). Limits apply per organisation, and an account caught doing
it can be closed, which would take Wasl's main model down with it.

Ways to raise the ceiling within the rules:

| Option | Cost | Capacity |
| --- | --- | --- |
| Invite-only waves | 0 | Match sign-ups to capacity; scarcity also helps word of mouth |
| Groq Developer plan with a spend cap | About $0.0018 a message on GPT-OSS 120B (Groq's list price, 4,000 in, 700 out) | 1,000 messages a day for about $55 a month |
| Groq for Startups credits | 0, application | $10,000 in credits is reported, availability unclear **[S] [CONFIRM]** |
| Cerebras free trial | 0 | $5 of credit once **[S]** |
| Proof of retention, then grants and credits | 0 | `docs/FEASIBILITY_STUDY.md`, section 10 |

The point of the first stage is not volume. It is 20 students who come back every week without being asked. The
current free capacity is enough for that.

## 6. Channels, in order

1. **Your batch's WhatsApp and Telegram groups, by you, personally.** Not a link drop: a 30-second screen recording of
   Wasl explaining a real question from this week's lecture in Egyptian Arabic. Telegram reaches 61.7% of Egyptian
   internet users **[S]**.
2. **Five batchmates as testers**, one per study group. They get early features and their name in the changelog; you
   get honest feedback and a carrier into each group. Perplexity's campus strategist programme runs on the same idea
   at scale ([Perplexity](https://www.perplexity.ai/campus-strategists)).
3. **TAs and instructors.** One TA who tells a section "use this to revise" is worth a hundred posts. Offer them a course
   space with their own slides (once built).
4. **Student activities.** IEEE, Google Developer Groups, Enactus and faculty student unions run sessions every week and
   need speakers. A talk on "studying with AI without cheating yourself" that ends with Wasl.
5. **Short videos.** TikTok had 57.5 million users aged 18+ in Egypt in late 2026 **[S]**
   ([DataReportal](https://datareportal.com/reports/digital-2026-egypt)). One format: a real exam question, Gemini's
   answer and Wasl's side by side, in Egyptian Arabic, under 40 seconds. Post three a week through exams.
6. **Facebook college groups** for the second wave, when there is capacity for strangers.

Skip paid ads, influencers and launch sites (Product Hunt) until retention is proven: they bring people once.

## 7. The exam window

University first-term exams run **2 to 21 January 2027** **[S]**, three weeks from now. Mid-year break is 23 January
to 4 February.

| When | What |
| --- | --- |
| 8 to 14 December | Interview 10 batchmates (section 9). Turn on email verification. Pick the one study job. |
| 15 to 31 December | First wave: 20 invited batchmates. Fix whatever stops them, daily. Three videos a week. |
| 2 to 21 January | Exam use. Watch who comes back without a reminder. Collect quotes and screenshots (with permission). |
| 23 January to 4 February | Second wave from the testers' groups if week-4 retention is 25% or more. Build the course space. |
| Second term | The course space ships; one full course per tester; TAs. |

## 8. Experiments

Each has one question, one measure and a threshold decided before it runs.

| Experiment | Measure | Keep it if |
| --- | --- | --- |
| Egyptian-Arabic explanation vs Gemini, blind, 10 students | Which answer they pick | 6 of 10 pick Wasl |
| First wave of 20 | Students active in week 4 | 5 or more |
| Videos | Sign-ups per video, from a `?ref=` link | Any video above 5 sign-ups gets two more like it |
| Tester carriers | Sign-ups each tester brings | Top testers bring 5+ |
| Course space (once built) | Batchmates who open a shared course | 30% of a batch within a week |

## 9. Interview script

Ask in person or by voice note, in Egyptian Arabic, 15 minutes, one person at a time. Do not show Wasl until the end.

1. Walk me through the last time you studied for an exam. What did you open, in what order?
2. When did you last use Gemini, NotebookLM or ChatGPT for a course? What did you ask?
3. What annoyed you about the answer?
4. Did you sign up for the free Google AI Plus? Why or why not?
5. Where do you get lecture material: PDFs, scanned notes, WhatsApp photos, YouTube?
6. If a tool could do one study thing perfectly, what would it be?
7. (Now show Wasl on their own question.) What would make you open this tomorrow instead of Gemini?

Write down their words, not your summary. Three people saying the same sentence is a finding.

## 10. What to build and measure

| Item | Why | Size |
| --- | --- | --- |
| Week-1 and week-4 retention by sign-up week in `/admin` | `/admin` shows daily active devices from rotating ids, which cannot show who came back. Accounts can: the database has sign-up dates and daily usage | Small |
| `?ref=` on sign-up links, counted per source | To know which channel works | Small |
| Invite codes or a waitlist | Match sign-ups to capacity | Small |
| Course space: project files kept on the server, answers cite page or slide, a share link that joins a batchmate to the course | The switch reason that spreads itself (section 4) | Large |
| Revision plan to an exam date | Exam mode (section 4) | Medium |

Build the first three before the first wave, the course space after the interviews confirm it.

Status on 13 December 2026: the first three exist. `/admin/growth` shows, per sign-up week (the last 8), the accounts
made and the share that sent a message on days 7 to 13 and 30 to 36 ("Came back"), and, under "Sign-up links", how
many accounts came through each `?ref=` code. A code is a short label you choose (letters, digits, `-` and `_`), added
to any Wasl address you share: `https://wasl.sqr.workers.dev/welcome?ref=video-1`. The Plus waitlist is the third.

## 11. What not to do

- Do not target everyone. "Wasl is for Egyptian students" beats "Wasl is an AI for the Arab world".
- Do not compete with Gemini on features or model strength. Compete on the one job and on being local.
- Do not open sign-ups beyond capacity: a first visit that ends in "model busy" loses that person for good.
- Do not start Actopoth or a second product until Wasl has 20 weekly users.
- Do not measure sign-ups. Measure who comes back.

## Sources

| Fact | Source |
| --- | --- |
| Free Google AI Plus for Egyptian university students, registration to 31 December 2026 | https://egyptianstreets.com/2026/10/14/egyptian-students-to-receive-free-year-of-google-ai-access/ |
| Groq free-plan limits per model | https://console.groq.com/docs/rate-limits |
| Groq bars multiple accounts to exceed limits | https://console.groq.com/docs/legal/ai-policy |
| GPT-OSS 120B list price on Groq ($0.33 in, $0.71 out per million) | https://console.groq.com/docs/models |
| University first-term exams 2 to 21 January 2027 **[S]** | https://www.horusvalley.com/egypt-universities-first-term-exams-2027/ |
| Thanaweya Amma 2026: 921,709 students **[S]** | https://english.ahram.org.eg/NewsContent/1/2/571266/Egypt/Society/Thanaweya-Amma-exams-begin-in-Egypt-for-over-,-stu.aspx |
| TikTok 18+ users in Egypt, Telegram reach **[S]** | https://datareportal.com/reports/digital-2026-egypt, https://naos-solutions.com/egyptians-and-digital-2026-report/ |
| Perplexity campus strategists | https://www.perplexity.ai/campus-strategists |
| Groq for Startups credits **[S]** | https://e8.team/resources/groq-for-startups/ |
| Cerebras free trial **[S]** | https://pricepertoken.com/endpoints/cerebras/free |
