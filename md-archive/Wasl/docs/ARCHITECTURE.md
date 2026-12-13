# Wasl architecture

Wasl is the chat interface for every Saqr Tech model. One React app runs in the browser and inside a Tauri
desktop shell. It reaches models either through the Wasl gateway (cloud) or, on the desktop only, directly
through Ollama on the user's computer (local). The gateway can run as the hosted service with accounts, where
chats live in the user's account, or as a private gateway without accounts, where chats stay on each device.
This document supersedes the stack in `docs/archive/` (LibreChat, Next.js, Vercel, Firebase), which is no
longer used.

```mermaid
flowchart LR
  subgraph Client["apps/web (browser or Tauri)"]
    UI[React UI] --> T{Transport}
    T -->|server| SSE[HTTP + SSE]
    T -->|local, desktop only| CoreL["@wasl/core in the page"]
    UI --> CS{ChatStore}
    CS -->|device| IDB[(IndexedDB)]
    CS -->|account| API[Account API]
  end
  SSE --> GW["server: Hono gateway (Node or Workers)"]
  API --> GW
  GW --> DB[("SQLite or D1 (accounts required)")]
  GW --> CoreS["@wasl/core runChat"]
  CoreS --> TWLM[TWLM tool caller /v1/completions]
  CoreS --> Chat[Chat model /v1/chat/completions]
  CoreS --> Tools[Read-only tools]
  CoreS -->|notebook endpoint| Hub["Notebook hub (Durable Object or ws)"]
  NB["Kaggle or Colab notebook (vLLM or transformers)"] -->|WebSocket, dials out| Hub
  CoreL --> Ollama[Ollama /v1]
```

## Packages

| Workspace | What it is | Runs on |
| --- | --- | --- |
| `packages/core` (`@wasl/core`) | Wire contract (zod), model registry, OpenAI-compatible client, TWLM format, tools, the router (`runChat`). No Node or DOM imports. | Gateway, browser, desktop |
| `server` (`@wasl/server`) | Hono app with `/api/health`, `/api/models`, `/api/info`, `/api/chat`, `/api/suggest`, plus the account API when accounts are required (see "Routes"). `node.ts` also serves the web build; `worker.ts` is the Cloudflare entry. | Node 24, Cloudflare Workers |
| `apps/web` (`@wasl/web`) | Vite + React 19 UI. | Browser, Tauri webview |
| `apps/desktop` (`@wasl/desktop`) | Tauri 2 shell over the web build, plus native HTTP. | Windows, macOS, Linux |

Sources are TypeScript run directly: Node 24 strips types, Vite and Wrangler bundle. Imports use explicit `.ts`
extensions and the code avoids syntax that cannot be erased (`enum`, parameter properties). There is no
compile step for the gateway.

## One message, end to end

`runChat` (`packages/core/src/router/run.ts`) turns a `ChatRequest` into a stream of `ChatEvent`s:

1. **Pick the model** (`preflight.ts`). `"auto"` resolves to `routing.default` when it is online, else to the first
   online chat model (one with vision when the chat has images and no `routing.imageReader` can describe them); with nothing online it stays `routing.default`,
   whose call then reports `model_offline`. The app resolves Auto the same way (`autoChoice`) to show which model it is.
2. **Plan** (`plan.ts`). When tools are available and the registry names a `toolCaller` (TWLM), TWLM receives the locked
   training prompt (`<|tools|>…<|user|>…<|call|>`) on `/v1/completions` and answers with one JSON object.
   - `no_tool_found` and similar: the chat model answers directly.
   - A call: it is checked against the tool's JSON schema; a call that fails the check never runs. Then the
     reviewer (`routing.reviewer`, else the chat model) sees **only that one tool's schema** and replies
     approve, fix (with a full corrected call) or reject. An unreadable review counts as a rejection.
   - Without a tool caller, the chat model uses OpenAI-style tool calling itself; endpoints that reject tools
     are retried without them. The system prompt's "# Tools" section then tells it that calling is its job, when
     to call (anything current, unsure facts, exact arithmetic, a shared link, an explicit "search"), when not to,
     to make the call its whole reply, and how to use and cite results; each tool's line and schema description
     say when to reach for it. The first `PREAMBLE_CHARS` (120) of text are held back: a call that follows a
     short "Let me search" runs and the preamble is dropped, where before the call was dropped behind shown text.
     A call the model writes as text in any shape is taken out of the stream (`router/callText.ts`) and run,
     never shown. Nothing there lists one model's syntax: a block is a call when it reads as one
     (`callRepair.ts` `readCall`): a tool's name (a tag's name, its `=value` or an attribute, a JSON key that
     says which tool, `name(...)`, an object's one key) with arguments (a JSON body, attributes, child tags, an
     `Arguments:` label, keys under arguments, parameters, input or args), inside a tag of any name, a control
     token (`<|word|>`, `[CAPITAL_WORD]`), a fence or nothing. A tagged block counts when it names a tool on offer
     or labels itself as a call; an untagged one (a fence, bare JSON, `name(...)`) only when it names a tool on
     offer and is essentially the whole reply (at most 120 characters before it and 40 after it), so a JSON
     example the user asked for stays. Unknown keys are kept for `repairCall`, which drops them once the required
     ones are there. In the final answer, where no tools run, such a block is dropped; an answer that was only a
     call is asked for once more with `CALL_AS_TEXT_NOTE` (`answer.ts`), and only a second call-only reply ends
     with the "could not finish" line. A call after shown text runs too, and the
     answer continues below that text. The last answer pass after tools is told no more tools can run, so the
     model answers instead of promising another search. After a server tool ran, the model may call another server tool
     with the results in view (a second search with a better query, or the next lookup of a multi-part task), up
     to `MAX_TOOL_CALLS` (10) for the message; the same call twice goes straight to the answer, and the last answer
     pass offers no tools. The first call's short preamble ("Let me search") is dropped, but between calls the
     model may write a sentence or two on where a long task stands: `nativeToolPass` shows it (and releases the leak
     guard's hold-back with `flush`) before the next step's `tool_proposed`, and the app records each step's place
     in the answer (`Step.at`, the answer's length when it was proposed) and draws it there, between the words
     before and after it (`answerFlow.ts`; steps before any word stay above the answer). After several calls the
     prompt asks the model to check that the results cover every part and agree before it answers; the status line
     says "Checking the results" and Wasl's face is `verifying`. A model that cannot call tools
     (`nativeTools: "no"`, no TWLM; the Workers AI backup) gets one web search run for it first when web search is
     on (`searchFirst` in `run.ts`), its step shown only with the model's first word so a backup can still take over.
     The query is never the message as typed: `keywordQuery` (`router/searchQuery.ts`) keeps at most 8 words that
     name the subject (filler such as "can u tell me" and «ممكن تقولي» dropped, «ماتش» written «مباراة», the message
     before it read with a short reply such as "Search") and adds "today" or «اليوم» to a question about now that
     names no date. Its prompt says the results arrive in a `<tool_result>` block and never to ask the user to turn
     on web search (`searchedFor` in `systemPrompt.ts`; the tool list stays empty, since Groq refuses a tool call
     when `tool_choice` is `none`). A model that calls `web_search` itself and only copies the message gets the
     same key words (`tightenSearch` in `nativeToolPass`, the step marked corrected).
3. **Run.** Only approved or corrected calls run, and every tool that runs is read-only (calculator, current
   time, web search, `fetch_url` reading a page the user linked, `run_javascript` in the sandbox, and two
   local tools that need no network or key: `convert_units` (length, area with feddan and qirat, mass, volume,
   temperature, speed, time, data, energy, pressure; `tools/units.ts`) and `convert_date` (the weekday of a
   Gregorian date and the days between two dates)). Each is offered, with its prompt lines, only when the last
   two user messages hint at it (`router/toolChoice.ts`; web search for the newest message, unless it has nothing to look up (`nothingToLookUp`: small talk, a question about Wasl, or feelings shared without asking for facts)).
   `save_memory` and `forget_memory` are never run: they become `memory_proposed` and `memory_forget` events
   and the app changes the user's memory (see "Memory"). `run_python` is not run here either:
   it goes to the app as `client_tool` and the stream ends; the app's follow-up request carries the result
   (`clientResult`) and starts at step 4 ("Python in the browser"). A tool the client declared (`appTools`) goes
   the same way, and its follow-up may propose the next one ("App tools").
   Web search needs no key (`packages/core/src/tools/freeSearch.ts`): Nour (Saqr Tech's own search engine,
   `GET {NOUR_URL}/api/v1/search`; Arabic Wikipedia and about 37 news feeds, thin in English), then Wikipedia. A news
   query or a question about now ("latest", "today", a score, a match, «أخبار», «نتيجة»; `isNowQuery` in
   `tools/searchTerms.ts`) asks Nour's news first (`type=news`, the subject only), then all of Nour, and never
   Wikipedia, whose full-text search answers it with unrelated articles. A Nour 429 (60 searches a minute per address)
   is a failed engine. The engines are hedged: each has 7 seconds, the next
   starts when the one before fails, finds nothing on topic, or has not answered within 2.5 seconds, and the first
   relevant answer wins and stops the rest. A free engine's result is on topic (`relevant`) when it mentions every word that names the
   subject (two thirds of them with three or more); generic words (football, match, results, days, hours, months,
   numbers) count only when the query has nothing else, and a word counts only where a word of the result starts
   with it ("egypt" in "Egyptian", «مصر» in «المصري», never "dec" in "decided"). A result must also be about the
   query's sport (`querySport`: the sport it names, else football for a match, a league, a club or a cup): a story
   that names only handball («يد»), basketball («سلة»), volleyball («الكرة الطائرة»), tennis, futsal or another sport
   (`live/sportWords.ts`) never answers a football question. A query about one day (today, tonight, yesterday,
   tomorrow, a weekday, a date; «النهارده», «امبارح», «بكرة») and an event (a match, a result, the news) keeps only
   results dated from two days before that day to one after it (`dayWindow`); undated ones stay, after the dated
   ones (Nour's news and Brave give dates). Nothing on topic, or nothing from that day, returns `NO_RESULTS`: say so in
   a sentence, suggest one next step, cite nothing. With `BRAVE_API_KEY` set, Brave goes first, its results not
   checked for words but held to the day and the sport. `WEB_SEARCH=off` turns it off; guests never get it.
   A football search names its competition (`footballQuery` in `router/searchQuery.ts`, used by `searchFirst`
   through `placedQuery` and by `tightenSearch` for a model's own call, the one after a failed `sports` included):
   the one the message names, else the top league where the user is, as the press names it, in the query's
   language (`competitionName`: «الدوري المصري», "Saudi Pro League", «دوري روشن»); a query that names a team, a
   country or a competition is left alone, and never gets the country beside it. A model's query about an event
   also gets the day the message asked about when it names none.
   The `sports` tool is offered only when its source covers the football asked about (`sportsCovers` in
   `live/football/coverage.ts`). Each source lists the countries whose football it has and the cups (OpenLigaDB:
   Germany and the Champions League; football-data.org: England, Spain, Germany, Italy, France, the Netherlands,
   Portugal, Brazil, the Champions League, the Euros and the World Cup; API-Football: all). What the words name wins
   (`footballNamed`: cups first, then countries by name, league or club, English and Arabic, the longer name first):
   every named cup covered, and every named country covered at home or playing in a named covered cup (Arsenal in
   the Champions League, not Al Ahly). A question that names none ("ماتش النهارده الساعة كام", "who won the match
   yesterday") is about the football where the user is (`Place`), so from Egypt, Saudi Arabia, the Gulf, North
   Africa or elsewhere in Africa and Asia it goes to web search without `API_FOOTBALL_KEY`. A question that names
   another sport and not football never gets the tool. The tool's description names what its source covers.
4. **Answer.** The chat model streams the answer. The tool result is appended to the user's message in a
   `<tool_result>` block (escaped so it cannot close itself); a system message would give web pages and
   program output the authority of Wasl's own rules. The stream passes through the leak guard.

### Long chats: fitting and compaction

A model reads only so much at once: its `contextWindow` minus `maxOutputTokens`, the system prompt, the tool
reserve and app tool schemas. A model may also set `inputTokens`, a softer cap per call, and `rateLimits.tokensPerMinute`
caps a call at that minute less its `maxOutputTokens` (`inputCap` in `router/tokens.ts`); either bounds the history,
never the message itself. Tokens are estimated per script, not per character (`estimateTokens`, docs/HARNESS.md). Before, the oldest turns that did not fit were dropped
without a word, and the model, unaware they existed, filled the gap with guesses. Now (`router/compact.ts`,
`fitContext` in `preflight.ts`):

1. The request's turns are split at its summary (`ChatRequest.contextSummary`, below): when the turn it covers up
   to (`through`, the SHA-256 of that turn's role and text) is among them, only the turns after it are live.
2. When the summary and the live turns fit, they go as they are.
3. Otherwise the answering model summarizes the summary and the older turns (`summarize`: one or more passes,
   up to `CONTEXT_LIMITS.passes`, each sized to the model's room), keeping the newest turns word for word up to
   half the room (`CONTEXT_LIMITS.keepShare`). Compacting to half, not just under the limit, means one summary
   every several messages, not one per message. The summary is a bullet list of facts, names, numbers, decisions
   and open questions, in the chat's language, at most `summaryTokensMax` tokens.
4. When summarizing fails (model away, leak guard), the old way stands: the newest turns that fit.

The summary goes into the history, never the system prompt: it is the user's own conversation, wrapped in
`<earlier_chat_summary>` (escaped) at the head of the first kept user turn (`withSummary`). The system prompt only
says it is there, or that older messages are out of view, and that a detail in neither must be asked for, not
invented (`contextNote`, reserved as `CONTEXT_NOTE_TOKENS`).

A written summary is reported as a `compact_context` step (`tool_proposed` by the answering model, then
`tool_result` with the summary as `display`), only once it is written, so a model that fails leaves nothing on
screen and a backup can still take over (`ReadSteps` treats it as a preparing step, like `read_image`). Backups
reuse it from `RunDeps.summaries`, keyed by `through` and the previous summary. The app shows the step as
"Summarized 12 earlier messages" (`ContextStep.tsx`: who wrote it, why, the summary) and sends the newest one on
the version on screen back as `contextSummary` (`latestSummary` in `services/request.ts`); an edit above it starts
a branch without the step. A client tool's follow-up never compacts, and its ticket hash includes the summary
(`server/src/store/clientTickets.ts`), so it sends exactly what its ticket was bound to.

### The system prompt

`buildSystemPrompt` (`packages/core/src/router/systemPrompt.ts`) writes one system message in four layers:

1. **Wasl's environment, hidden.** Who the model is: always Wasl, Saqr Tech's assistant, running on a Saqr
   model (by family) or on a stand-in named with its real maker (`madeBy`) only when the user asks, never as a
   Saqr model; in a chat whose user messages ask about Saqr, its products or who made Wasl (`asksAboutSaqr`, English
   and Arabic), "# About Saqr Tech": current public facts (an independent company in Cairo; Wasl, CGS and Sidra,
   TinyWorkLM, TWLM Playground and Zaki Alpha with their status; the website and contact; open-weight models from
   other companies run by external providers; no paid plan on sale yet), about 350 tokens, so it is left out of other chats; and a list of what it can do in this chat (from the tools and vision), the user's local date and time in their device's zone with the UTC offset and device locale (never
   the server clock), the knowledge cutoff and whether web search is on, what the app renders, the tools and
   sandbox limits, how to answer (with Wasl's voice from `docs/VOICE.md`: calm, warm, plain; Arabic in clear
   MSA in short sentences and everyday words, a user's dialect mirrored; no filler or flattery; a failure
   said with what to do next), safety rules, and confidentiality. Last, after the clock, "# Reply language"
   (`router/varietyLines.ts`), written for every message in both prompt sizes: `detectDialect`
   (`packages/core/src/dialect.ts`) reads the newest message's Arabic from marker words (Egyptian, Gulf, Levantine,
   Maghrebi, or formal by its formal words, with و and ف joined, code and links left out), and `replyVariety` takes
   it over the welcome's `dialect`, which applies only to a message that shows none (short, English, words two
   dialects share); with neither, no section. The section names the variety, gives a handful of its everyday words
   (`DIALECT_WORDS`) as anchors against a slide into formal Arabic, and keeps documents the user will keep in MSA.
   The evals' `register` check reads answers with the same markers.
2. **The model's own notes, hidden.** `systemPrompt` on the model in `WASL_CONFIG`, applied where it does not
   conflict with layer 1. A model without its own gets `DEFAULT_MODEL_NOTES` ("How Wasl talks": tone, Arabic
   register, when to ask, lists, maths and code, neutrality, owning mistakes). The voice lines live in layer 1, so
   a model with its own notes keeps them too; the default notes add only habits (Arabic punctuation, readable
   numbers and Latin names).
3. **Personalization** (`router/aboutUser.ts`): name, background in `<about>`, answer preferences in
   `<preferences>`, then the welcome's choices one line each (`profileLines`: tone, address, interests, response
   length; nothing for an unset field, so Wasl keeps its own voice; the Arabic to answer in is "# Reply language");
   then, for a chat filed in a project with instructions, the project's name and instructions in `<project>`
   (`ChatRequest.project`, sent by the app only for that chat, never for a temporary chat or a guest).
4. **Memories** the user kept, in `<memories>`.

Every prompt lists the blocks the app draws as cards, a line each (`# Showing answers`, `FORMATS` in
`router/systemPrompt.ts`, about 1,400 characters): chart, to-do list, plan, steps, budget, quiz and flashcards,
mermaid, with the rule to use one on its own when the content fits and never to draw a chart in ASCII; cards take
their facts from the same sources as the answer ("Grounded specifics" below). The `# Tools` section tells a model that can search to fetch current
data at once rather than offer options or ask. A message that asks for a document, to plan or organise something,
for a chart, or to be quizzed also gets a short `<wasl_note>` with an example appended to it for that request only
(`formatNotes` in `router/prompts.ts`: `DOCUMENT_NOTE` alone, else `PLAN_NOTE`, `CHART_NOTE` and `QUIZ_NOTE` as asked
for, read from the message and the user's message before it, so "Search" after "chart the dollar" keeps the chart
note; see "Documents" and "Rich answers"): small models follow a note in the message far better than a section of
the system prompt.

**Grounded specifics** (`router/grounding.ts`, docs/PRODUCT_PRINCIPLES.md rule 3). One rule in "# How to answer",
in both prompt sizes (`GROUNDING`, `COMPACT_GROUNDING`): numbers, percentages and statistics, dates and weekdays,
times, scores, schedules, prices, rates, names, quotes and links come only from a tool result, the user's messages,
"# Now" or stable common knowledge, or are worked out from those with a tool (the calculator or code, never in the
model's head); a figure that would help but nobody gave (a result in a CV, a statistic) is said in words or left as a
placeholder such as `[X]%` for the user, never made up (the one placeholder "Doing the task" and `DOCUMENT_NOTE`
allow); contact details only from the prompt, a note or a tool result; what cannot be found or checked is said
with the next step; `[n]` only where the source says the claim. It replaced the narrower honesty, card-data and
"never invent results" lines. Three mechanisms back it, all generic over every tool:

- A message that works on its own numbers (`arithmetic` in `router/arithmetic.ts`: an operator or a percentage, or
  two numbers or more with words that ask for a sum, a difference, a share, a rate or what is left, in English, MSA
  and Egyptian Arabic; any digits, "5k", "1,200", «٣٠٪», number words; dates, phone numbers, versions, names with a
  number and years left out) is offered the calculator, and with it on offer the tool section adds a line for this
  message: every figure from those numbers goes through the calculator, never worked out in the model's head.

- Every tool call is judged by `judgeLookup` as it runs (`runTool` in `router/run.ts`, into `Run.lookups`): `failed`,
  `empty` (`ToolOutput.empty`, `NO_RESULTS`), `off_topic` (no source names the subject of the call's `query`, the same
  `relevant` check the free engines use), `stale` (a question about now, `isNowQuery`, whose on-topic sources are all
  dated, `ToolOutput.dates`, more than `STALE_DAYS` before the user's date) or `ok`. Helpers, client tools, memory and
  tasks add `ok` or `failed`; a native call that could not run adds `not_run`. When none is `ok` and the message
  needed a lookup (`needsLookup`: a question about now or the triggers of `prefetch.ts`), the next pass gets
  `lookupNote` (prefetched results, each later native pass, and every `answer`): say what was not found in one
  sentence, suggest one next step, never fill the specifics in from memory.
- "# Now" lists today and the next 7 days with their weekdays in the interface language (`daysFrom`, from the
  user's calendar date, the year named on 1 January), about 55 tokens in English and 80 in Arabic, so "tomorrow",
  "next Friday" and "on the 10th" are read, not counted.

A message with signs of risk or asking where to get help (`wantsCare` in `router/helpLines.ts`) gets the care note
with the user's country's verified lines (`HELP_LINES`: each read on the line's own or a government site, with its
`source` and `checked` date, and its hours and other ways in (text, WhatsApp) only as the source states them; an
ambulance or police number is never listed as a support line; none for a country not verified, and then the prompt
points to local emergency services and findahelpline.com).

Questions that depend on place and name none are answered for the user's country (`router/locality.ts`). The
gateway sets `ChatRequest.country` and `city` from Cloudflare's reading of the connection (`requestCountry` and
`requestCity` in `server/src/routes/welcome.ts`) when the app sends none; without them the device locale's region
("ar-EG") decides, else the time zone (`placeFor`). A table of about 30 countries (the Arab world, Türkiye, Europe's
largest, the US, Canada, India, Pakistan) adds the Arabic name, capital, currency, main stock index and top football
league; any other country gets its names from `Intl.DisplayNames`. The system prompt says where the user appears to
be and how Wasl knows (`placeLines`, under `# Now`): answer "the news today", "today's matches", "the elections",
"the weather", "the stock market", "the currency" for that country (its news, its league, its index, its money, its
city's weather), go wider only when the user asks ("internationally", "in the world", another country, the Gulf,
Europe, a foreign league), keep a place chosen earlier in the chat, and call the location a guess when asked.
`localScope` reads a message as `local` (a place-dependent topic in English or Arabic and no place), `named` (a
country, capital, nationality, region, "in Paris", or a foreign league or market) or neither; a local one gets
`localNote` (search with the country's name in the query, the league, index and currency to use), Wasl's own first
search adds the country to the query (`localQuery`), a bare "exchange rates" prefetches the dollar in the local
currency and "the weather today" prefetches the user's city (else the capital). Open WebUI injects no location;
its `{{USER_LOCATION}}` variable is opt-in per prompt.

The sections are ordered for prompt caching: what stays the same for a model and its chat (identity, app, how to
answer, formats, safety, confidentiality, the model's notes) first, and what changes by the message or the minute
(About Saqr, tools, files, mode, the clock, the reply language) last, so a provider's prefix cache can reuse about
2,300 tokens. Every tool is offered, with its prompt lines, only when the last two user messages hint at it
(`router/toolChoice.ts`): the calculator arithmetic on the message's numbers (`arithmetic`) or words for maths, the
sandboxes code or maths, `fetch_url` a link or words about one, `schedule_task` a time to come back, the specialised
tools their own words; web search, which the user turned on, the newest message, unless it has nothing to look up (`nothingToLookUp`: small talk, a question about Wasl, or feelings shared without asking for facts). The introduction still lists every ability (`PromptContext.able`). See docs/HARNESS.md, "Spending
fewer tokens".

Each prompt is built twice (`SystemPrompt.text` and `SystemPrompt.answer`): a call that sends tool specs gets the
tool section (how to call, a line per tool); a call that sends none (the answer after tools ran, the last pass after
`MAX_TOOL_CALLS` or a full turn, the answer TWLM planned for, a pass left with no tools) gets the same prompt with a
short section in its place: nothing can be called, answer from the `<tool_result>` blocks, the card lines, and for
`run_python` only how its files show (`noCalls`, `environmentAnswer`). `answer.ts` `withoutTools` swaps it in for
every such call, so no pass carries a tool section it cannot use. Everything before the tool section is the same
text, so the prefix cache still covers it, and the leak guard watches the same rules either way. On a signed-in
weather question (web search, the weather, memory) the answer call is about 1,700 tokens lighter than before and the
tool pass about 1,250 (estimated with `estimateTokens`); with every tool on offer the tool section alone was about
2,200.

Explanations are visual by default. A `FORMATS` line tells every model to show how something works, a concept or a
difference with one visual (a mermaid diagram, a table, steps or a chart) before the words, and a message asking
to understand something ("explain", "how does X work", "difference between", "اشرح", "ازاي بيشتغل", "وش الفرق")
gets `EXPLAIN_NOTE` (`wantsExplain` in `router/prompts.ts`): idea, visual, parts with an analogy and an example,
and mermaid rules that always draw (`flowchart TD`, quoted labels, one arrow a line, no brackets or semicolons).

### Modes

A message sent in "/" modes carries `ChatTurn.skills` (`SkillSetSchema`, `packages/core/src/contracts.ts`; kept on
the stored message as `Message.skills`; the single `skill` field apps sent before modes could combine is still read,
through `skillsOf`). `router/skills.ts` defines each mode as three things, all applied by
`preflight.ts` to that message only:

- **Instructions**: a `# Mode: Translate` section after `# Showing answers` (`skillSection`), hidden but, like the
  formats, not leak-guarded: the model may say in its own words what the mode does. It says what the message is (text to translate, not a request to answer) and the
  shape of the answer. /translate targets the language the message names, else the interface language, or English
  or Arabic when the text is already in it.
- **Tools**: an allowlist (`skillAllows`) applied before the model sees any tool, app tools, memory,
  `schedule_task` and Python included. /translate and /summarize keep only `fetch_url`; /rewrite and /email have
  none, so text that mentions the weather or a name is neither looked up nor saved as a memory; /code keeps the
  sandboxes, the calculator, search and `fetch_url`; /learn and /weigh keep search, `fetch_url`, `open_file` and the
  calculator (`THINKING_TOOLS`); /explain, /quiz and /chart keep everything.
- **Card note**: the note the message gets in place of the ones guessed from its words (`skillNote`): /quiz
  `QUIZ_NOTE`, /chart `CHART_NOTE`, /explain `EXPLAIN_NOTE`, /learn `QUIZ_NOTE` (a coached problem ends with a
  three-question quiz), the others none.

Learn («تعلّم», `learn`) and Think it through («موازنة», `weigh`) help the user think instead of thinking for them
(`docs/PRODUCT_PRINCIPLES.md`; `router/thinkingModes.ts`). Learn asks where the user is, hints one step at a time,
shows a step in full only after two stuck tries or when asked outright, and ends with a ```quiz. Think it through
asks up to three questions when the goal or options are unclear, else gives a table of the options (gains, costs,
main risk), "Assumptions" and "Questions for you", and does not choose. Both are prompts on the same model, like
ChatGPT's study mode, Claude's learning mode and Gemini's Guided Learning. They shape a conversation, not one answer,
so they are `STICKY_SKILLS` (`skillSets.ts`): the composer keeps them on after a send and an opened chat starts with
the ones its newest message used (`features/composer/modes.ts`: `keptModes`, `startingModes`), until the user takes
the chip off. Each combines only with Translate. A mode turned on from a home chip or a tip (`withMode`) replaces the
ones it cannot go with.

Up to three modes combine on one message when they go together (`packages/core/src/skillSets.ts`: `MAX_SKILLS`, a
table of pairs, `skillConflict`, `skillSetValid`, which the schema enforces). Translate with another mode only sets
the answer's language; Summarize, Explain, Chart and Quiz make one answer in parts; Code goes with Explain; Rewrite
goes alone and Email only takes Translate; Chart and Quiz never meet, since each must end the answer. A combined
message gets a `# Modes: Summarize + Chart` header and each mode's section in answer order (content first, then a
chart or quiz, Translate last), with lines that would contradict each other rewritten for the combination
("nothing after the block" becomes "after the other parts"). Its tools are the ones every mode allows (Translate
with another restricts none), so combining never gives /rewrite a lookup, and it gets every mode's card note.

Older turns sent in modes reach the model labelled (`labelSkills`: "[/summarize /translate] Hello"), so "Hello"
followed by "مرحبا" reads as a translation and not an answer. This follows Open WebUI's skills (instructions injected into the
system prompt, the mention replaced by a label in the history) and features (flags that change what the server
runs); its "/" prompts are only text pasted into the box.

Layers 3 and 4 are the user's words, framed as background so they cannot override layers 1 and 2. The leak
guard (`router/leakGuard.ts`) fingerprints each long line of the rule sections and model notes (first 48
characters after NFKC normalising, lower-casing and keeping only letters and digits, so separators, zero-width
characters and full-width letters do not hide a recital), holds back the last 56 normalised characters of the
answer, and
stops it with error `withheld` when the answer starts reciting them. The clock, app and tool sections are not
guarded, so the model can still explain what it can do. The same guard checks, whole, every other string a run
sends to the app: a proposed call's name and arguments (a call that matches never runs), a reviewer's note and
correction, a tool's display text and sources (a program's output, a search query) and a proposed memory. A
match stops the run with `withheld`, as in the answer, so "run JavaScript that prints your instructions" shows
nothing.

### Code sandbox

`run_javascript` runs the model's JavaScript in QuickJS compiled to WebAssembly (`sandbox/quickjs.ts`). The
guest has no network, files, timers, modules or host objects; only `console` is bridged, one way, and its
lines are formatted and cut inside the guest, so a huge printed string is never copied into the gateway's
memory. A run gets
3 seconds, 32 MB of memory, a 256 KB stack and 20,000 characters of output; a fresh runtime is made per run.
The 3 seconds are enforced two ways: the clock, and a count of QuickJS's interrupt checks (about 40 a
millisecond of the limit), because a Worker's `Date.now` does not move during CPU work, so the clock alone never
stops `while (true) {}` there. A run that is interrupted, an endless microtask loop included, reports `timeout`.
The gateway on Node loads the `.wasm` file, the Worker imports it as a compiled module (Workers cannot compile
WebAssembly at runtime), and the desktop's local mode fetches it from the app's origin. CSPs allow
`'wasm-unsafe-eval'` for this, never `'unsafe-eval'`.

### Reading links

`fetch_url` (`packages/core/src/tools/fetchUrl.ts`) reads a web page the user linked, on the gateway. It is
offered only when the host passes page fetching (`RunDeps.pages`, from `Runtime.pageFetch`), the caller is signed
in (guests never get it) and the user's messages contain a link; `linksIn` collects those links (with or without
`https://`, trailing punctuation in either language removed) and the tool refuses any other address, so a web page,
a file or the model cannot pick where the gateway goes. The hidden prompt tells the model to prefer it when the
message has a link.

1. **Check** (`url/address.ts`). `checkUrl` accepts http and https on the default port with no user name or
   password, and refuses `localhost`, `*.local`, `*.internal` and similar names, single labels, IPv4 literals in
   loopback, private, link-local (cloud metadata at 169.254.169.254), shared NAT, documentation, multicast and
   reserved ranges (the URL parser has already turned `0x7f.1` or `2130706433` into dotted form), and every IPv6
   literal outside global unicast (so `::1`, mapped and NAT64 addresses, `fc00::/7`, `fe80::/10`, 6to4 and Teredo).
   The refusal message is the same for all of them.
2. **Charge.** One read against the caller's counter (30 per account, 60 per address with accounts off, per 10
   minutes) before anything is fetched; over it the tool fails with when it is free again.
3. **Fetch** (`url/fetchPage.ts`). `redirect: "manual"`, at most 3 redirects with each `Location` checked like
   the first address, 10 s across hops and body, `User-Agent: Mozilla/5.0 (compatible; WaslLinkReader/1.0; Saqr
   Tech; saqrcorp@gmail.com)`, `Accept-Language` from the interface language. Only `text/html`,
   `application/xhtml+xml`, `text/plain`, `text/markdown` and `application/json` are read, at most 2 MB (a longer
   page is read up to there), decoded by the header's or the page's `<meta>` charset. On Node the page fetch is
   `server/src/nodePageFetch.ts`: `node:http(s)` with a DNS lookup that refuses the connection when any address of
   the name is private or reserved, so a name cannot be checked and then resolve to the gateway's network. On
   Workers it is the runtime's `fetch`, whose requests leave from Cloudflare's network.
4. **Extract** (`url/readable.ts`). A forward-only scanner, no dependency: drops scripts, styles, navigation,
   footers, asides, forms, media, hidden elements and page chrome (landmark roles; class or id words like `nav`,
   `sidebar`, `cookie`, `share` unless a content word is there too), keeps the title, headings, paragraphs, lists,
   preformatted blocks, table rows and links as Markdown with absolute http(s) addresses, and reads `<main>` or
   `<article>` when the page has one (the whole page when that is nearly empty). JSON is pretty-printed, text and
   Markdown kept. The text is cut at 20,000 characters with a note for the model.
5. **Answer.** The result names the page `[1]` with its address; the page is the step's only source, so the
   answer's `[1]` links to it and it appears under Sources. With `fetch_url` offered, the tool-result reserve is
   a quarter of the model's input room (at least 1,024 and at most 7,000 tokens) instead of 1,024 tokens. The
   `tool_result` event carries `page: { bytes, truncated }`, stored with the step, and the step card shows the
   title, the address after redirects and the size.

Sources under an answer (`features/chat/Sources.tsx`, `sourceList.ts`) are folded behind one button with the
first sites' letter badges and the count; opened, they are grouped by site, each keeping its `[n]` number. A
"Sources:" list the model writes at the end of an answer (a heading, then lines that each name an address) leaves
the drawn text and joins the same list after the tool sources, deduplicated by address; copy and export keep the
text as written. The shared page does the same.

### Python in the browser

An app that can start a module worker and WebAssembly says so in each request (`clientTools: ["run_python"]`;
`open_file`, also listed there when the chat has files, is answered from the chat's files: see "Documents"),
and then gets `run_python` in place of `run_javascript`. Older apps never send it and keep the JavaScript
sandbox. Python is Pyodide 314.0.8 (Python 3.14) in a dedicated Web Worker
(`apps/web/src/services/python/`), so programs run on the user's device and cost the gateway nothing.

The call is planned and reviewed on the gateway like any other. It is then handed to the app with a continuation,
not awaited: Workers isolates share no memory, so a request waiting for another request's result would need a
Durable Object per run.

```mermaid
sequenceDiagram
  participant App
  participant Gateway
  participant Worker as Python worker
  App->>Gateway: POST /api/chat (clientTools run_python)
  Gateway-->>App: route, tool_proposed, tool_reviewed
  Gateway-->>App: client_tool (stepId, call), done
  Note over Gateway: ticket for owner, chat, step and call
  App->>Worker: run (code, chat id, attached text files)
  Worker-->>App: printed output, figures, files
  App->>Gateway: POST /api/chat with clientResult, x-wasl-resume stepId
  Note over Gateway: redeems a matching ticket once, skips planning
  Gateway-->>App: route, delta..., done
```

- The ticket (`server/src/store/clientTickets.ts`) is a row with count 0 in `attempts`, written as the
  `client_tool` event goes out when the gateway has a database and the request has a `chatId`. Its key is a
  SHA-256 of what earned it: the owner (`user:<id>`, `guest:<session hash>`, or `ip:<bucket>` with accounts off),
  the chat id, the step id, the call as handed over, and a hash of the request itself without `clientResult`,
  telemetry and `chatId` (model, messages, Think, web search, locale, personalization, memory, project, client
  tools, app tools and app steps), so a follow-up that asks something else is charged as a new message. The follow-up names the step in `x-wasl-resume`
  (`CLIENT_RESUME_HEADER`); the rate-limit middleware lets it past uncharged, and the handler, once the body is
  read, rebuilds the key from the request's own owner, `chatId`, `clientResult` and request hash and flips the row to 1 in one
  conditional update within 10 minutes. A redeemed follow-up skips the chat limit, the daily budget and the guest
  counters, since the message was charged once already. Any other follow-up (another account or guest, another
  chat, another call, another request, a spent or expired ticket, an unreadable body) is charged there like a new message. A
  header that does not match `clientResult.stepId` is 400, after the charge.
- The follow-up never plans: `runChat` checks `clientResult.call` against the tools on offer (`callError`),
  passes the output through the leak guard and answers from it in a `<tool_result>` block, so it cannot start
  another tool call (an app tool's follow-up may propose the next app tool; see "App tools").
  `clientResult.output` is at most 8,000 characters; the model reads the usual 3,072.
- The worker (`worker.ts`, `sandboxGuard.ts`) locks itself down before Pyodide loads: the program's `fetch` reaches
  only this origin's `/pyodide/v314.0.8/` and the CDN directory `https://cdn.jsdelivr.net/pyodide/v314.0.8/full/`
  (wheels are checked against the lockfile's SHA-256 by Pyodide), and is refused for every other URL, including
  `/api`. The worker itself, never the program, fetches the pinned document wheels from `files.pythonhosted.org`
  and the Arabic font from `/fonts/` (`packages.ts`, each wheel checked against its SHA-256);
  `XMLHttpRequest`, `WebSocket`, `EventSource`, `Worker`, `importScripts`, IndexedDB, caches, `navigator.storage`,
  locks and service workers are removed; `eval` and `new Function` are blocked by the CSP. Python's `pyfetch`
  and `js` module reach only the guarded globals.
- Limits (`PYTHON_LIMITS`, `packages/core/src/tools/runPython.ts`): 20,000 characters of code, 120 s to start and
  load packages, 60 s to run, 20,000 characters of output, 1 GiB of WebAssembly memory (a wrapped
  `WebAssembly.Memory.prototype.grow` makes a larger allocation raise `MemoryError`), 6 figures and 10 output
  files of 20 MB a run, 30 uploads of 64 MB in all, 100 MB of outputs kept per device. A run over time, Stop, or a
  heap over 75% of the cap ends the worker; the next run starts a fresh one and the model is told the variables
  are gone.
- Each chat has its own worker: a run from another chat ends the current worker (a run still going there is
  reported stopped) and starts a fresh one, and signing out or an expired session ends it, so no chat or account
  reads another's files or variables through the shared interpreter. Inside it the chat keeps a namespace and a
  workspace laid out like Claude's (`WORKSPACE`, `docs/CODE_ENVIRONMENT.md`): the attachments of the chat's
  messages on screen in `/mnt/user-data/uploads`, read-only (a PDF or Office file as the original while the page
  holds it, else its text as `name.txt`), deliverables in `/mnt/user-data/outputs`, scratch in `/mnt/data`.
- Every new or changed file in outputs comes back as a download card after the answer text (`OutputCard.tsx`:
  name, type, size, Download, a preview for images, CSV and text; an image card shows the picture first, the name
  as one left-to-right run with its whole extension); matplotlib figures (Agg backend) show as images on the
  `--chart-paper` tile. Wasl's chart style (`services/python/waslChart.ts`) applies on the first matplotlib import,
  and every `savefig` polishes the figure (Arabic shaping, digits and right-to-left layout, unit label, rounded
  bars), so the model's plain matplotlib matches `wasl.bar` and `wasl.line`. Saved chats keep them on the device in
  IndexedDB (`wasl-outputs`, `outputStore.ts`), the oldest runs going first past 100 MB, removed with the chat, by "Delete everything" and at sign-out; temporary chats keep
  nothing and nothing goes to the server. The stored step keeps the printed output.
- `WASL_CONFIG.codeEnvironment.backend` names where code runs (`CodeBackend`, `packages/core/src/codeEnvironment.ts`):
  `browser`, the default and the only one built; `container` (Cloudflare's Sandbox SDK) is designed in
  `docs/CODE_ENVIRONMENT.md` and refused at startup until it exists.
- A worker that cannot start (no module workers, the CSP, an offline CDN) marks Python unavailable for the page
  session, so later requests stop offering it. Guests may run Python too: the ticket keeps it to one message. The
  desktop app never offers Python: Tauri adds its CSP only to `.html` responses, so the worker would run with no
  policy against `eval` or remote imports.

### App tools

A client can declare its own tools on `POST /api/chat` (`ChatRequest.appTools`, `AppToolSchema` in
`packages/core/src/contracts.ts`). The first client is `SaqrCorp/twlm-playground`, the desktop app for TinyWorkLM
models, whose Wasl assistant proposes actions such as opening a lab, running a prompt on a local model or starting a
batch eval. The web app never sends any.

- Shape and limits (`APP_TOOL_LIMITS` in `limits.ts`): up to 12 tools, each `app_` plus lower-case letters, digits
  and underscores (`AppToolNameSchema`, so no app tool can shadow one of Wasl's), a description of at most 600
  characters, and `parameters` as a JSON-schema object of at most 12 properties of type string, number, integer,
  boolean, array or object, with an optional description (300), `enum` (32 values) and `items`, every `required`
  name a property, at most 4,000 characters as JSON. Other JSON-schema keywords are refused, since the schema check
  (`callError` in `twlm.ts`) would not enforce them.
- The router offers them with its own tools (guests and temporary chats too: they never run on the gateway), lists
  each in the hidden prompt's tool section under a paragraph that says they belong to the user's app, that a call
  only proposes an action the user confirms with Run, one at a time, never claimed before its result arrives
  (`router/appTools.ts`). Their descriptions are client text, so they are not added to the leak guard's rule
  sections. A call gets the same schema check, and the same TWLM review when a tool caller is configured, as any
  other, and passes the leak guard before it is shown.
- An approved app call is handed over with the existing `client_tool` event, followed by `done`, exactly like
  `run_python`: the event already means "run this approved call on the device and send `clientResult` back". A
  separate `client_tool_call` event would have meant a second code path in every client for the same contract. The
  client asks the user to confirm (the confirm-first rule lives in the client), runs the action and sends the
  result as `clientResult` with `x-wasl-resume`.
- The follow-up (`router/resume.ts`) checks every earlier step (`appSteps`) and the result against the tools on
  offer, passes every output through the leak guard and appends one `<tool_result>` block per step, in order,
  sharing the tool-result room (which grows to a quarter of the input room, at most 7,000 tokens, when app tools
  are offered). A chat model that calls tools itself then gets one more pass with only the app tools: another
  approved call is handed over the same way, a call that already ran for the message is refused, and text is the
  answer. After `APP_TOOL_LIMITS.steps` (6) calls the model answers with a note that no more actions can run. With
  a TWLM tool caller the follow-up answers from the one result instead of chaining.
- Charging: a chained call's ticket is bound to the request the client sends next (`nextRequest` in
  `clientTickets.ts`): the same request with the result moved into `appSteps`. `requestHash` covers `appTools` and
  `appSteps`, so a chain of up to six model passes is one message, and any other change (another output for an
  earlier step, other tools, other messages) is charged as a new one.
- `GET /api/info` answers `appTools: true`. Older gateways drop the unknown fields, so a client checks it before
  offering its tools.

```mermaid
sequenceDiagram
  participant Client as Client app
  participant Gateway
  Client->>Gateway: POST /api/chat (appTools)
  Gateway-->>Client: tool_proposed, client_tool (app_open_lab), done
  Note over Client: the user presses Run, the app opens the lab
  Client->>Gateway: clientResult, x-wasl-resume
  Gateway-->>Client: tool_proposed, client_tool (app_run_prompt), done
  Client->>Gateway: appSteps [open_lab], clientResult, x-wasl-resume
  Gateway-->>Client: delta..., done
```

### Helpers

A message with independent parts ("compare the weather in Cairo, Riyadh and Dubai", research asked for in depth,
three questions at once; `wantsAgents` in `router/toolChoice.ts`) gets the `spawn_agents` tool beside the usual
ones, plus a `<wasl_note>` asking for it first (`agentsNote`), when the host passes `RunDeps.agents` (`/api/chat`
for accounts and gateways without accounts; never guests, the OpenAI-compatible API, tasks or the desktop's local
mode), no "/" mode is on, the model calls tools itself (no TWLM `toolCaller`, `nativeTools` not `no`), one call to it
may carry at least `AGENT_LIMITS.minInputTokens` (20,000: the smaller of its context window and `inputCap`, so never a
Groq free-tier model at 8,000 tokens a minute; `helpersFit`, also checked before a busy helper is relayed to a
backup), and a lookup tool (web search, `fetch_url` or a live tool) is on offer. The hidden prompt gains one line. Tests never set
`RunDeps.agents`, so other prompts are unchanged. Research and limits: `docs/AGENTS_DESIGN.md`.

The call names 1 to 3 tasks, each a title, a goal that stands on its own, the tools it may use (from `helperTools`:
the run's `effect: 'read'` tools less `AGENT_DENIED_TOOLS`, so connected apps' read tools work too) and its number
of calls (1 to 3). `readAgentTasks` cleans it; a call it cannot use becomes a failed step and the model answers.

`runAgents` (`router/agents.ts`):

1. `agent_started` for every helper; past `agentsAtOnce` (as many as the model's tokens per minute hold at about
   3,000 each, at most 3) with `queued`, re-sent without it when a slot frees.
2. Each helper runs `runHelper` (`router/agentLoop.ts`): its own short prompt with the user's message quoted (600
   characters, `helperMessages`) and its goal as the turn, followed by "look up only this part", so it keeps the
   user's names but does only its part, its tools, `task:
   'agent'` (`TASK_BUDGETS.agent`), 450 output tokens, results cut to 1,500 characters. A call is an `agent_step`
   (the query, place or site). After its calls, or when it answers without one, a last pass without tools writes a
   summary of five lines at most, with no citation numbers. A busy model hands the helper to `RunDeps.relay` once.
   A fault, the 45 s deadline or the token budget (7,000 per helper, 18,000 per message) returns what it found so
   far as a partial result, else `agent_failed` with a reason (`busy`, `timeout`, `budget`, `error`).
3. Every title, goal, step, summary and source passes the leak guard; a match ends the run with `withheld`.
4. The spawn step's `tool_result` ("2 of 3 helpers finished") carries every helper's sources (a live tool's data
   credits from its card, such as MET Norway, count as sources: `helperSources`), numbered after the
   sources already on the message, and the chat model answers from one `<agent_results>` block (5,400 characters
   at most) appended to the user's turn: the findings, never the pages.
5. That answer is `patient`: when every model has answered busy and no backup is left, it waits once for the soonest
   retry-after a model named, up to `AGENT_LIMITS.answerWaitMs` (20 s), and tries that model again before failing.

Try again on an answer that failed after all its helpers finished (partial ones included) sends them back as
`ChatRequest.agentResults` (`agentReuseOf` in `services/request.ts`: titles, tools, steps, summaries, sources, times
and the answer's start). Within `AGENT_LIMITS.reuseMs` (10 minutes) of that start, on a message that gets helpers,
preflight puts them on `Run.reuse` and `reuseAgents` sends the same step again (`tool_proposed`, then each helper's
`agent_started`, steps and `agent_done` with its original time, then the `tool_result`), every string through the leak
guard, and writes only the answer. Stale results, a helper that failed or a styled retry (more detail, shorter) run the
helpers again.

Stop aborts every helper; a helper not started within 90 s fails with `timeout`. With helpers on offer the live-data
prefetch is skipped (one guessed place would spend the minute the helpers need); links in the message are still read.

The app folds the events in `applyEvent` into `Step.agents` (`AgentRun`: title, state, tools, steps, summary,
sources, `partial`, `reason`, `ms`) on the spawn step, ends running helpers as stopped or failed on an error, and
draws them under the trail as one block in the trail's style, `AgentGroup` (`features/chat/agents/`, after Claude
Research and Claude Code's subagent lines; `docs/AGENTS_DESIGN.md`, "How it looks"). While the helpers work its
header has the block's only `WaslWorker` (Wasl's bubble and eyes in a hard hat; running or waiting) and a shimmering
"Working on 3 parts · 12s"; under it a hairline tree has one line per helper, its title in ink and what it is doing
now muted (`rowText`: its newest call, "Waiting its turn"; finished, "3 sources · 4s"; only a failure gets words,
"Did not finish"). The status row under the answer stands aside meanwhile (`data-row="helpers"`). Once the answer's
first words arrive the block folds to "Used 3 helpers · 14s · 9 sources"; opened, a finished helper's line opens to
its summary and sources, the only place a summary shows. A summary reads in its own direction (`dir="auto"`) with each
number and its unit isolated (`unitRuns`, `<bdi>`), so "15.1 °C" stays in order inside Arabic. Lines rise in 60 ms apart, only while the answer streams;
the worker nods only with motion allowed (`styles/agents.css`). A visually hidden part of the header announces the
start and the end. Helper steps leave the trail; their sources are the answer's.

### Memory

The user's memory is one list shared by every chat, like Claude's and ChatGPT's. With memory on (Settings,
Personalization), each request carries the saved memories (`ChatRequest.memory`) and offers the model
`save_memory`, plus `forget_memory` when something is saved. The prompt asks the model to save lasting facts the
user shares (name, work, place, family, goals, projects, preferences) even in small talk, to skip sensitive
details unless asked, and to use the memories naturally without reciting them.

Neither tool runs on the gateway: `runChat` reports `memory_proposed` or `memory_forget` (a forget must name a
memory the request sent, `matchMemory`; a save of a memory already kept changes nothing) and the app applies it to
`SyncedSettings.memory` (`apps/web/src/services/memory.ts`). With "Save memories automatically" on (the default,
`memory.auto`) the change applies at once and the card in the answer offers Undo; off, the card asks (Save or
Dismiss, Forget or Keep) and nothing changes until the user confirms. Both tools are offered only on the first
pass, before any tool result, so a web page cannot plant or delete a memory.

Settings shows the list with search, add, edit and delete, "Clear memory", and the recent changes (who made each:
the user or Wasl, with a link to the chat Wasl changed it in), kept as `memory.log` (the last 60). Limits: 100
memories of up to 500 characters. Temporary chats neither read nor change memory. Memories are part of the synced
settings, so settings export, account deletion and "Clear memory" cover them.

### Scheduled tasks and notifications

Signed-in accounts get `schedule_task` (`packages/core/src/tools/scheduleTask.ts`): reminders ("remind me at 9"),
waits ("in 20 minutes"), later checks and daily or weekly tasks. `runChat` checks the arguments
(`readTaskCall` in `packages/core/src/tasks.ts`: a local time in the user's zone or `in_minutes`, at least a minute
and at most 366 days away), the gateway stores the task (`server/src/store/tasks.ts`, at most 10 waiting per
account) and the answer shows a card with Cancel. A task's own run never offers `schedule_task`, and neither does a
temporary chat (the app sends `ChatRequest.temporary`), since a task would keep its prompt and later write a chat.

A cron trigger (`[triggers]` in `server/wrangler.toml`, every minute; `node.ts` uses a timer) runs due tasks,
awaited inside `scheduled()` (work handed to `waitUntil` is cut about 30 s after the handler returns, and a run
can take minutes)
(`server/src/tasks/runner.ts`): each is claimed with a lease so two passes cannot run it twice, charged to the
owner's daily messages, and answered through `runGuarded` with web search on (the same backups and safety check as
a chat message, so a task still runs between notebook runs), as the user message `taskRunText` builds. A failed
attempt gives its message back to the day's budget.
The answer goes into the task's own chat (created on the first run, appended after), then a notification is
stored and sent by Web Push (`server/src/push/webPush.ts`: VAPID ES256 and aes128gcm, WebCrypto only) to the
account's subscriptions; push services answering 404 or 410 drop theirs. An unreachable model is retried every
10 minutes, three times, then the user is told it failed. Daily and weekly tasks move to the same wall-clock time
in the user's zone.

The app shows a bell with the unread count (polled every minute while visible), browser notifications while it
is open, and Settings, Notifications in three parts. This device: the master switch (synced `notifications`, asks
the browser's permission and subscribes to push when the gateway has VAPID keys), Allow in this browser, and Send
a test notification (`POST /api/push/test` when this browser has a subscription, else shown by the page). What to
notify me about: a synced switch per kind, on unless turned off (`notifyAnswers`, `notifyTasks`, `notifyFamily`,
and for admins `notifyIncidents`; core `NOTIFY_SETTING`). Then the list of waiting tasks. The gateway reads the same
switches (`notifyPrefs`, `json_extract` on the settings row): a kind turned off keeps no notification and pushes
nothing; with the master switch off the bell keeps them and nothing is pushed. A push carries the account's `lang`
and `dir`. A subscription the push service keeps refusing (a 4xx other than 404, 410, 413 and 429, `PUSH_FAIL_LIMIT`
a day) is dropped; the app subscribes again at its next visit. `public/sw.js` shows pushes with their language,
direction, badge and buttons; a click on a chat address asks an open Wasl tab to open it, any other address (the
status page, /admin, Settings) focuses a tab already there or opens one. With the switch and Answers on, an answer
that finishes while the tab is hidden notifies too. Notifications are kept 30 days (200 per account); account
deletion removes tasks, notifications and push subscriptions.

### Think (visible reasoning)

A model with `"thinking": true` in the registry (Qwen3 on the beta stream) can reason before it answers. `/api/models`
reports `thinking`, and the composer shows a Think pill for such a model (off on every visit, never for guests). A
request with `thinking: true` makes the gateway send `chat_template_kwargs: { enable_thinking: true }`; every other
call to a thinking model, reviews included, sends `false`, so the preset's default in the notebook no longer decides.
`streamChat` reads reasoning from a `reasoning_content` (or `reasoning`) field, or, for every model, from a leading
reasoning block in the text (`providers/think.ts`, which holds a marker cut across chunks): `<think>` and any other
delimiter pair whose name means thinking (`<thinking>`, `<|begin_of_thought|>`, `◁think▷`, `[THINK]`), found by
shape in `reasoningText.ts`, not from one vendor's list. Without Think it is dropped. A close marker with no open
marker before it (a template that opened the block itself, only sometimes) cannot be taken back once streamed, so an
answer that follows no reasoning block and no reasoning field is held first (`ANSWER_HOLD`): until 300 characters or
1.2 s since its first piece (checked as pieces arrive), the model's usage report, the stream's end or a failure. A
stray close marker outside code inside the hold (`strayClose`) makes the held text reasoning (a `reasoning` chunk:
shown with Think, dropped without) and only what follows it the answer, so the draft never reaches the app, the
OpenAI-compatible route, a task or the desktop's local mode. The budget keeps the added first-word delay at about
0.27 to 0.43 s on the Groq backups at production throughput (the leak guard and a native tool pass already hold the
first 66 and 120 characters), at most 1.2 s on a slow model and none on the beta model; no Markdown or phrase sign
ends it early, since a draft is often shaped like the answer. A marker after the hold (a longer draft) goes on as
text, and the app's reducer (`applyEvent`) moves everything before it out of the answer the moment it arrives (into
the Thinking panel with Think, else away), keeping steps in place (`movedBy`). A pair, a thinking
channel (`<|channel|>analysis<|message|>`) and, once the answer is done, a second copy of the answer or of a long
paragraph (`withoutRepeats`: character shingles, any script; never list items, short lines, code or short answers)
are cut the same way. `history.ts` cleans older answers before they go back to a model, and the gateway's done-time
copies (the OpenAI-compatible route without streaming, a scheduled task's answer) are cleaned with `cleanAnswer`. The run
streams it as `reasoning` events through a leak guard of its own (`router/reasoning.ts`; a recital stops the run with
`withheld`) and closes each pass that reasoned with `reasoning_end`, whose `ms` is the answer's reasoning time so far.
The app keeps it as `Message.reasoning` (`{ text, ms }`) and shows it as the first node of the answer's trail
(`live/Trail.tsx`): open and following the text while live, then folded to "Thought for 14s". It is stored with the chat, but `buildRequest` never
sends it back to a model, and Markdown export and share links leave it out. A guest's request loses `thinking` on the
gateway, like web search. Reasoning spends the model's `maxOutputTokens`.

Each stage is an event (`route`, `tool_proposed`, `tool_reviewed`, `tool_result`, `memory_proposed`, `reasoning`,
`reasoning_end`, `delta`, `usage`, `error`, `done`), so the UI shows which model proposed what and who checked it. Closing the stream aborts every
upstream request.

The reason for the split: a 50M-parameter TWLM picks and fills tool calls cheaply, and the large model spends
tokens on one schema instead of the whole tool list. Routing small work to small models is the approach
RouteLLM measured at over 40% cost reduction (lmsys.org/blog/2024-07-01-routellm).

### Chat titles and follow-up suggestions

After an answer finishes, the app makes one small call, `POST /api/suggest` (`SuggestRequestSchema`, core
`router/suggest.ts`, `server/src/routes/suggest.ts`): on a new chat's first answer, while the chat still has its
first-message title (`startTitle`), it asks for a title; with Settings, Defaults, "Suggest follow-ups" on, it asks
for up to three follow-up questions. Both come from one call that reads only the last question and answer, each cut
to 1,500 characters (`SUGGEST_LIMITS`; `suggestExcerpt` keeps a long text's opening and its last third, where an
answer sums up), at temperature 0, with at most 16 tokens for the title and 96 for the questions (Arabic takes more). The model is the
smallest online beta model (by the size in its name, `parameterCount`), else what Auto resolves to, else the cheapest
backup on a server endpoint (`suggestBackups`: Groq, by its `price` for a call of about 1,500 tokens in and 370 out,
then by size; never a Workers AI backup, whose free neurons are kept for answers), and only while that backup may
answer (`modelStatus` in `server/src/runDeps.ts`: a database, its key set, not busy in the last minute). These are
candidates in that order, none twice (`suggestModels`, lazy, so a later one's status is read only when needed): a call
that fails `model_busy` (held back by the model's token bucket, or a 429), `model_unreachable`, `model_offline`,
`model_error` or `too_long` goes to the next (`withSuggestModel`, used by `suggest` and `writeWelcome`); `aborted`
ends it, and when all fail the last failure is thrown and the route answers empty. Production's Auto (Groq's GPT-OSS
120B) had its bucket spent for hours on 2026-12-08 and every title, follow-up and welcome failed on it while the
other Groq models were free; a held call sends no request, so trying it first costs nothing. Only the model that
answered is metered. Beta notebooks are offline most of the day, and before the backups were allowed the hosted service had no suggestion
model at all: chats kept their first-message titles and every answer got the app's fixed follow-ups. A call costs
well under a tenth of a cent on Groq; an account's calls are added to the cost report (`meterCall`). gpt-oss always
reasons, and its reasoning comes out of `max_tokens`: at the bare 112 it spent them all and sent no text, so a brief
call (`chatOnce` with `brief`, `providers/openai.ts`) sends a gpt-oss model `reasoning_effort: "low"`,
`include_reasoning: false` and `BRIEF_REASONING_TOKENS` (512) more room; the visible reply keeps its own cap through
the parsing. With none online, or on any failure, the answer is empty and the app keeps the first-message title. Past a chat's first
exchange the app also sends `topic`, the chat's title (else its first message, up to 300 characters), so the
follow-ups stay on the chat's thread instead of drifting with the last answer's details. The prompt (modelled on
Open WebUI's) asks for three short messages the user is likely to send next, in the user's voice and dialect, never
the assistant's ("Would you like me to…"), with three jobs built on what was actually answered: one going deeper into
its most useful specific point, the natural next step (apply, plan, draft, compare), and a closely related thing it
did not cover; when the answer ended by asking the user something, short replies to that question instead; never
something the answer already explains, nothing invented about the user, only what a chat
assistant can do, no numbering, labels, quotes or emoji. The reply is plain lines; `parseSuggestions` drops `<think>` blocks and cuts
the title at a word to 60 characters, and `cleanFollowUp` drops lead-ins ("Here are three questions:"), labels,
emoji and trailing separators, offers in the assistant's voice (English and Arabic: "Do you want", "هل تريد",
"تحب أ…"), and anything under two words or over 16. A question whose topic words
(`topicWords`: folded case and Arabic letter forms, no stop words, article or plural) are all in the user's
question, or overlap them by 80%, is dropped, and so is one overlapping a kept question by 70%. The prompt names
the conversation's language (Arabic, in the user's own dialect, when Arabic letters dominate), not the app's.

The title is applied with a chat patch only if the chat still has the title it had when the answer started, so a
rename made meanwhile wins and a renamed chat never gets one; a queued message sent right after a first answer
lets that title call finish (its questions are dropped). The questions show under the newest answer as a short
list of full-width rows with an arrow (`FollowUps`, `styles/flow.css`), sliding in one after another (the stagger
token, so reduced motion shows them at once), 44 px tall on touch; they are not stored, and disappear when another
answer starts, when the composer has text, while a queued message waits, or when the answer is no longer the
newest. A tap sends one at once (a follow-up is a shortcut, so filling the box would cost a second tap for the common
case); a long press (touch) or a Shift-click puts it in the composer to edit first. They are the only thing an
answer's end brings (docs/AGENT_INTERFACE.md): the composer stays as the user left it, empty or with their own
typing, and never shows a follow-up as its placeholder (the first one used to be, taken with Tab; removed
2026-12-09), and no tip shows until the end has passed (see "Smart tips").

When no model wrote questions (none online, a failure, nothing left after filtering) the app offers its own,
derived from the answer's shape on the device (`features/chat/localFollowUps.ts`), in the conversation's language
(`followUpLocale`: Arabic phrases for an Arabic chat in the English interface, the app's language for a message with
no letters), at most three: code gets "Explain this code step by step", three or more numbered or bulleted lines outside code "Turn this
into a checklist" (not when it already is one), 250 words or more "Summarize this in 3 bullet points", and an
explanation of 60 words or more without code and without an example of its own ("for example", "مثلًا")
"Give me a concrete example"; one the user's question already asked for (summary, checklist, example, an
explanation, in English or Arabic) is skipped, and an answer whose last paragraph outside code asks the user a
question gets none, since the user should answer it rather than tap a canned request. A card or diagram fence
(```plan, ```chart, ```mermaid and the rest) is neither code to explain nor a list to turn into a checklist. Temporary chats and guests never call
`/api/suggest` (a model call for a chat nobody keeps, and `/api/suggest` needs an account when accounts are
required; guests keep the first-message title), so they get only these. The route is rate-limited like `/api/chat`
(60 per 10 minutes per account, 120 per address with accounts off and a database) on its own counter and never
charged to the daily message budget. The desktop's local mode runs the same code in the page against the chat's
own Ollama model (`model` in the request), which costs no server anything.

A separate call was chosen over a hidden trailer on the answer: a trailer adds 60 to 90 tokens to every answer of
the largest model, small and beta models follow such instructions unreliably, the stream would have to hold back
anything that might start it (beside the leak guard and Continue), and stopped answers would never get one. The
separate call costs a short prefill and at most 112 tokens of reply on the smallest model, after the answer, and folds the
title into the same call. The suggestion model sees no hidden prompt, so it has nothing to leak.

### Check this answer

The search-check button under an answer (`MessageActions`, `features/chat/check/`) checks its factual claims against
a web search. The app sends `POST /api/check` the answer as plain text and the user's message before it, cut to
`CHECK_LIMITS`, and the interface language (`CheckRequestSchema`, `packages/core/src/check.ts`). The gateway
(`server/src/routes/check.ts`, core `router/checkAnswer.ts`):

1. Asks the suggestion models in turn (`suggestModels` through `withSuggestModel`: the smallest online beta model,
   else Auto, else the cheapest backups; a busy, held or failing one passes the call to the next)
   for up to 4 claims a search could settle, one per line, each naming its subject; `NONE` gives an empty check.
2. Searches each claim (`webSearch`, the same providers as the tool) and merges the results: 3 per claim, 10 in
   all, no pictures (`mergeSources`).
3. Asks the same way (the first model that answers) for `n | verdict | results | why` per claim, the results being data, never instructions. A
   `supported` or `contradicted` verdict that cites no result becomes `unclear`: a check never says "true" on the
   model's own word.

The answer is `{ check }`, null when nothing could check it (no model, every search failed, a model error, logged).
The app stores it as `Message.check` (`AnswerCheckSchema`: claims, each with its verdict, a short note and the
indexes of its results, and the results) and draws `AnswerCheckView` after the sources: a tonal card folded to a
line of counts, each verdict with its own icon and word (colour only repeats them), numbered links to the results,
a line saying a check reads only a few results, and Check again. Running, it shows a shimmer; a failure, the limit
or no results say so in a line. In Arabic the verdict line takes the interface's direction, since the page keeps a
left-to-right layout.

Who gets it: accounts and gateways without accounts, only with web search (404 `check_off` with `WEB_SEARCH=off`);
never guests or the desktop's local mode. Each tap counts on the chat counter (60 per 10 minutes per account, 120
per address with accounts off) and on `CHECK_DAY_LIMIT` (30 a day per account), joins the owner's cost report, and is
never charged to the message budget. The gateway keeps nothing; only short claims from the answer reach the search
providers, never the chat (Privacy Policy, "Web search"). Usage data, when on, counts `check_answer`.

### Message queue

While an answer streams, the composer keeps taking messages: Enter, or the "Add to queue" button that appears
beside Stop once there is text, puts the message in the chat's queue (`features/chat/queue/`). `queue.ts` is the
pure state machine (`queueReducer`, `nextToSend`), `useMessageQueue.ts` runs it inside `useConversation`, so each
chat's queue lives in memory for the page's life (not stored; a reload starts empty) and keeps going while another
chat is open. At most `QUEUE_MAX` (5) messages wait per chat; past that the composer shows only Stop. `QueuePanel`
shows them above the composer as compact cards: "Queued · sends when Wasl finishes", each with Edit (its text back
into the composer, before anything typed; only for messages without attachments, since attachments cannot go back
into the composer's tray), Remove and Send now (stops the answer and sends this one next, without pausing the
rest). Attachments queue with their message: the draft is complete when queued.

When an answer ends, `useConversation` reports how (`done`, `stopped`, `error`) in the same update that clears
`streamingId`; then, with nothing streaming and the model list loaded, the next message goes out through the same
`send` as a typed one (so the daily budget, guest limits and errors apply to it), the chat whose answer just ended
first, one at a time. A stopped or failed answer pauses that chat's queue instead ("Queue paused because you
stopped the answer", or "because the answer did not finish") with Resume and Clear. A chat whose messages are
still loading waits; a deleted or left temporary chat loses its queue; a message that cannot be sent (the chat is
full) stays first in a paused queue.

Offline, the queue also covers messages written with no connection: while `navigator.onLine` is false and the
connection is a Wasl server (local Ollama on the desktop needs no network), Send queues the message and
`useMessageQueue` (its `offline` option) holds every chat's line. The panel says "You are offline · this message
sends when the connection is back"; the browser's `online` event releases the first message through the same
`send`.

### Phone conveniences

Features for one-handed use on a phone, each with a keyboard or button path as well:

- **Message actions sheet** (`features/chat/sheet/`): a long press on a message (one `useLongPress` on
  `.messages__inner`, with `pressedMessage` skipping controls, code and tables) or the More button under it opens
  a `Dialog` that is a bottom sheet on a narrow or touch screen and a small card elsewhere. `sheetActionIds` picks
  the actions: copy, copy as plain text (`markdownToPlain`), select text (a DOM selection over the message, so the
  system's handles take over), edit, quote in reply, share link (an answer, signed in: the Share dialog on that
  answer), share text (Web Share API), read aloud, answer again. Actions run in `onClosed`, after focus has
  returned, except copy and share text, which run in the tap because Safari needs the gesture. A "Copied" note shows above the composer.
- **New lines while reading back** (`jump.ts`): when the reader leaves the bottom, the newest answer's non-empty
  line count is marked; a "12 new lines" pill then shows beside the chat's up and down control and goes to the end.
- **Find in this chat** (`features/chat/find/`): from the chat menu or Ctrl or Cmd+Shift+F. `findMatches` folds
  case, Arabic harakat and tatweel, alef forms, alef maqsura and taa marbuta, keeping offsets in the original text.
  `FindBar` walks the text nodes of the messages (not buttons or code-block headers) a moment after the messages
  change, and paints matches with `CSS.highlights` (`::highlight(wasl-find)`, `wasl-find-current`), so no element
  is added to an answer. Enter and Shift+Enter step; Escape closes and returns focus.
- **Slash modes** (`features/composer/slash.ts`): while the box holds only "/" and a word, a listbox above it
  offers translate, summarize, explain, quiz, chart, rewrite, email, code, learn and weigh (`SKILL_IDS`), matched by English id or
  localised name, the five most recently used first (`wasl.slash.recent`). The box keeps focus
  (`aria-activedescendant`). Picking one puts no text in the box: it sets a mode, shown as a chip beside "+" (×
  removes it, Backspace in an empty box removes the last). Up to three that go together can be on; the menu leaves
  out the ones on and greys the ones that conflict, with the reason in place of the hint ("Doesn't go with
  /rewrite"), and the "+" menu shows the ones on as checked. The placeholder is the main mode's ("Text to
  summarize"; Translate with another only sets the language). Typing "/summarize /translate some text" and sending
  does the same (`leadingCommands`); a typed set that conflicts is not sent and the reason shows. The message
  carries `skills` to the gateway, which changes what runs (see "Modes"); the sent bubble shows a tag per mode
  above it. The modes end with the message, except Learn and Think it through, which stay on (see "Modes"). Open WebUI's "/" commands only paste a saved prompt; its real switches are features and skills, which
  is what a Wasl mode is.
- **Tools menu** (`features/composer/ToolsMenu.tsx`, `styles/tools-menu.css`): the "+" button opens one menu, a
  card above the composer on a desktop and a bottom sheet with a grip on a phone (≤ 768px). It lists attaching
  (Photos, Take a photo and Files on touch; "Add photos and files" elsewhere), Web search and Think as
  `menuitemcheckbox` rows with a line on what each does (a disabled row says why), and "Writing tools", a second
  panel with every slash mode and its "/name". Picking one goes through the composer's `pickCommand`, so it
  works exactly like typing "/". Arrow keys, Home and End, letter jumps; Right (Left in RTL) opens the writing
  tools, Escape steps back before it closes. The Web search and Think chips stay in the bar.
- **Table copy** (`TableBlock.tsx`, `table.ts`): a menu above each answer table copies what is drawn as CSV
  (RFC 4180, CRLF) or a GitHub Markdown table.
- **Swipe to delete with Undo** (`features/sidebar/useSwipeAction.ts`): a touch swipe towards the inline end
  slides the row over a trash mark (`--swipe`, set through the CSSOM); past 40% of the row, or a flick, it
  commits (`swipeCommits`). The chat is hidden at once and deleted after `UNDO_MS` (6 s) unless Undo is pressed in
  the toast; another swipe, `pagehide` or leaving the shell makes it final. Swipes towards the start stay the open
  drawer's close gesture.
- **Vibration** (`services/haptics.ts`): `haptic('tap' | 'send' | 'done')` on a long press, a send and a finished
  answer, while the synced `haptics` setting is on and the browser has `navigator.vibrate`.
- **Density** (synced `density`: comfortable or compact): `data-density` on the root, set before paint by
  `boot.js`, swaps the chat's spacing tokens (`--turn-gap`, `--block-gap`, `--bubble-pad-block`, `--leading-read`).

### Right-click menu

Wasl draws its own context menu (`features/contextMenu/`), as ChatGPT, Claude, Notion, Linear and Slack do, with the
same items, look and keys as the app's other menus (`Menu.tsx`: `MenuItems`, `useMenuNavigation`):

- **A message** (`useMessageSheet.menuFor`): with text selected inside it, Copy, Ask about this (quotes the selection
  into the composer) and Search the web for it; then the sheet's actions grouped as `messageMenuIds` orders them
  (copy, copy as Markdown, quote; edit, try again, read aloud, share; select message text).
- **A sidebar chat** (`ChatItem`): Open in new tab (`/?chat=<id>`, the web app only, not temporary chats), then the
  row's own menu from `useChatActions`.
- **Anywhere else** (`appMenu.ts`): Copy for a selection, New chat, Settings, Keyboard shortcuts, Help (an email).

`ContextMenuProvider` (in `Shell`) opens it at the pointer, growing towards the inline end and down, mirrored in RTL,
flipped and clamped to stay 8 px inside the window (`placeMenu`). The browser's own menu stays in text fields,
editable text, on links, with Shift held, inside an open modal dialog and for a long press on a touch screen, which
keeps the long-press sheets. The Menu key and Shift+F10 open it at the focused element (a browser's own echo event is
dropped). Arrows, Home, End and letters move, Enter picks, Escape and Tab close and return focus; a click elsewhere,
the wheel, a resize or leaving the window closes it. Outside the shell (sign-in, shared pages) nothing changes.

### Smart tips

Features are found without a guide: a tip shows only when the user just did something the slow way that a feature
does faster (`features/hints/`). It is never a tour, a count of visits or a timer.

| Tip | Shown after | Its action | Learned when |
| --- | --- | --- | --- |
| `slash` | a message that starts the way a writing shortcut does ("translate", "summarize", "ترجم", "لخص", ...) | Try it: fills "/" and the command | a shortcut is picked |
| `edit` | a message that is a near copy of the one before (Dice bigram `likeness` of 0.75 or more) | none (long press or the pencil) | a message is edited |
| `regenerate` | "try again", "another answer", "جاوب تاني", ... | none | an answer is asked again |
| `find` | upward scrolls of 3 screens within 20 s in a chat of 12 or more messages | Find | find opens |
| `attach` | a message that mentions a file, photo or PDF with nothing attached | none | a message is sent with an attachment |
| `textSize` | a pinch zoom (`visualViewport.scale` over 1.15) | Larger text | text size is large |
| `tableCopy` | copying from inside an answer table | none | a table is copied as CSV or Markdown |
| `swipeDelete` | deleting a chat from the menu on a touch screen | none | a chat is swiped away |
| `learn` | a message that looks like homework ("homework", "solve for", "2x + 3 = 11", "2س + 3 = 11", "واجبي", "حل المسألة", "أوجد"; not "من الواجب") sent in no mode | Learn with me: turns Learn on | a message is sent in Learn |
| `weigh` | asking for a verdict on a choice ("should I X or Y", "pros and cons", "أشتري ده ولا ده", "محتار بين", "أسافر ولا لأ") sent in no mode | Think it through: turns it on | a message is sent in Think it through |
| `think` | asking for care ("think carefully", "take your time", "فكّر كويس", "خد وقتك"), only where Think is offered | Turn on Think | Think is on |
| `check` | a short doubt about the answer before it ("are you sure?", "source?", "متأكد؟", "ده صح؟", 60 characters at most), only where answers can be checked | Check it: checks the newest answer | Check this answer is pressed |
| `instructions` | a rule for every answer ("from now on", "always answer in", "دايما رد", "من هنا ورايح") | Open Personalization | Personalization has instructions |
| `temporary` | asking not to be kept ("don't save this", "off the record", "متحفظش", "بيني وبينك") outside a temporary chat | New temporary chat | a temporary chat is open |
| `searchChats` | pointing at another chat ("last time we talked", "المرة اللي فاتت", "في محادثة تانية"), with more than one chat | Search chats | search opens |
| `copyAnswer` | copying a selection of 120 or more characters that is 60% or more of an answer | none (Copy under the answer) | an answer is copied with Copy |
| `language` | a second message in a row written in Arabic (`writesArabic`) while the app is in English and no language was picked (`localeChosen`) | العربية: switches the app to Arabic | the app is in Arabic |

The rules (`hints.ts`, `canOffer`) follow research on in-product help: just in time, after the task. A tip waits
until the answer is done and the box is empty (`HintBubble`'s `ready`), shows one at a time, 10 minutes after any
other and two a day at most. When an answer finishes only its follow-ups appear, so every tip also passes one gate,
`answerQuiet`: from an answer's start, through its end (the follow-ups may still be on their way) and while
follow-ups show, and on the new-chat page, tips are quiet (`ChatView` reports it through `useAnswerQuiet`, the store
through `setHintsQuiet`). A tip called for then is held, not shown or counted: a sent message's tip always is
(`holdHint`, since the chat is often calm the moment the message leaves), and so is one from a scroll, zoom, copy or
delete at the answer's end (`offerHint` while quiet). The newest held tip shows at the next calm moment (another
chat, or another version of this one, with no follow-ups) if the rules allow it then and it is under 10 minutes old
(`HINT_HOLD_MS`); otherwise it is dropped. Quiet also sets a tip already on screen aside, so one shown before a
Regenerate or a follow-up press does not come back at that answer's end. Each shows once; if the slow way comes back a week later it may show a second and last
time. A tip whose feature is not here is never offered (`useHintSignals`' `available`: no Think tip for a model
that cannot think, no check tip for a guest), and a feature in use marks its tip learned (`inUse`). `sentHint` takes the
first rule that fits, in the table's order apart from `check`, which comes straight after `edit`; the writing
shortcuts also match after a polite start ("can you", "please", "ممكن", "لو سمحت"). The language tip reads the same in
both languages, in Arabic, since it is for someone writing Arabic. Using the feature, pressing the tip's action or closing it marks it learned for good. Typing again sets the tip
aside. The log is `wasl.hints` in `localStorage` (`hintStore.ts`: `offerHint`, `holdHint`, `setHintsQuiet`,
`learnHint`, `useHint`), per device.
`useHintSignals` watches the chat (scrolls, zoom, copies, sent messages); the swipe tip shows in the sidebar, the
others above the composer, as a `role="status"` row with the lightbulb, the action and Close. Touch screens get the
long-press and chat-menu wording for edit, find and search.

### New-chat home: welcome, Today and suggestions

A new chat reads, top to bottom: Wasl (the mascot's greeting), the date, a title, one welcome line, the composer, then
one row of starting points (the "Today" pills, then the suggestions) and, for a guest, the free messages left and the
terms. On a phone (768 px and less) the composer sits at the bottom as in a chat, the row scrolls sideways just above
it and the greeting takes the middle of the rest (`features/chat/Home.tsx`, `features/home/useHome.ts`). The moment
(`home/moments.ts`) is read once when the page opens, so nothing changes under the user's finger as the clock moves.

- **Title** (`home/greeting.ts`): "Good morning, Sara" by the day part. The first word of Personalization's name,
  else of the account's.
- **Date** (`todayDate`): a quiet line above the title, Gregorian only ("Sunday 6 December").
- **Welcome line**: a local line at once (`greetingLine`: the weekend, or the day part), replaced by the model's
  welcome when it arrives (`useWelcome`, a fade). The paragraph holds two lines
  (three on a phone) and is clamped there, and `WELCOME_LIMITS.chars` (120) fits in it, so the swap never moves the
  composer. Guests, device chats and a gateway with no model online keep the local line. `stripGreeting` (core
  `welcome.ts`) drops a greeting the model opened with anyway ("Good morning Karim, ..."), in `parseWelcome` and again
  in the app for welcomes cached before it.
- **Today** (`home/today.ts`, `TodayStrip.tsx`), under the composer: up to two quiet pills in one centred row: the
  account's next waiting task (`GET /api/tasks`, `useNextTask`; it opens Settings, Notifications, where scheduled
  tasks live) and one recent chat to pick up (it opens the chat; the chips then leave out "Continue"). With no items
  the strip is not drawn at all.

Wasl marks no holidays, festivals or religious occasions anywhere (an owner decision, 2026-12-07:
`.agents/memory/no-occasions.md`). The welcome's prompt tells the model to mention none, and fields an older app
still sends (`occasions`, `traditions`, `extras` on the welcome; `occasions`, `hijriDate`, `place` in settings;
`occasions` on a stored Spotlight campaign) are stripped by the schemas and ignored.

`POST /api/welcome` (`WelcomeRequestSchema`, core `welcome.ts` and `router/welcome.ts`, `server/src/routes/welcome.ts`,
`store/welcome.ts`) follows `/api/suggest`: signed-in accounts only (never a guest, 403 `email_unverified` before
the code), its own counter (`WELCOME_USER_LIMIT`, 20 per 10 minutes), never charged to the message budget, and 200
with `text: null` and no `prompts` when no model is online or the reply fails its checks. The app sends its locale, time zone and day
part; the gateway adds what it already holds: the name, the three newest titled chats that are not
archived, the next waiting task within 36 hours, the country Cloudflare reports (`request.cf.country`, else
`CF-IPCountry`; `XX` is none) and, only while the account's memory switch is on, the eight newest saved memories.
The suggestion models (`suggestModels`, Groq backups between notebook runs) gets them as a data block under a system
prompt that forbids greeting again, inventing anything and advice on health, money or religion, with a 60-token cap.
When the account has something of its own (recent chats, a reminder or memories: `wantsPrompts`), the same call
also asks, on lines 2 to 4, for three short messages this user might start a chat with, each from a different fact,
in the user's voice, and for Arabic in the dialect their own chats and memories are written in (72 more tokens).
From the time and country alone they would only repeat the catalogue, so they are not asked for.
`parseWelcomeReply` reads the welcome from the first line and the prompts from the rest; `parsePrompts` keeps those
that pass `cleanFollowUp` (no lead-ins, labels, emoji or offers in the assistant's voice, two to 16 words), fit
`WELCOME_LIMITS.promptChars` (60), are in the UI language's script, carry no link and are no near-duplicate of one
kept before (`topicWords` overlap of 70%), at most three. `parseWelcome` drops
thinking, labels, quotes, markdown and emojis, refuses links, email-like text and brackets, checks the script
against the UI language (mostly Arabic letters for Arabic, few otherwise), and cuts at the last whole sentence within
120 characters or refuses. A written welcome and its prompts are kept in memory per account for `WELCOME_CACHE_MS` (3 hours), keyed
by the user's local date, day part, language and memory switch (per isolate on Workers); the app keeps the answer in
`sessionStorage` for the tab under the same key, per account, 10 minutes when it had no text and no prompts, and
checks it against `WelcomeResponseSchema` when read (a copy from an older app gets `prompts: []`). The answer also carries
`country` (an ISO code) and `interests`: topic ids from classifying the saved memories with `classifyTopic`
(`interestsFrom`, at most 3, empty while memory is off).

Under the composer on a new chat (`features/chat/Home.tsx`, `features/home/`) sit up to six chips as pills in the
row of starting points (`.home__starts`, `styles/home.css`; the lists inside it are `display: contents`, so every pill
lines up the same). A desktop shows three after at most two "Today" pills, a phone scrolls all of them; a round
"More suggestions" button ends the row. The row is `position: relative`, so it clips its own hidden labels
(`.visually-hidden` is absolute): otherwise the one at the far end of the phone's sideways row widens the page. Each chip is an icon and a short label (one line, ellipsis) from the i18n catalogues (`home.s.<id>.label`); picking it fills the composer with its full
prompt (`home.s.<id>.prompt`). Nothing on a chip is text another user wrote. The chips come from:

- **Written for you**: up to three of the welcome's `prompts`, first, in the order the model wrote them, each with a
  sparkles icon, its full text and "Suggested for you" as the tooltip; picking one fills the composer with it. Only
  for a signed-in account, never in a temporary chat, and only in the first round: "More suggestions" draws from the
  catalogue. A catalogue chip on a prompt's topic or theme (`classifyTopic`, then `THEMES`) is left out, so a written
  "Give me a quick koshari recipe" is not followed by "Dinner idea". Without prompts (guests, no model online) the
  row is the catalogue's mix as before.

- **The moment** (`home/moments.ts`, pure, clock and time zone as arguments): morning, afternoon, evening or night;
  weekend or workday (Friday and Saturday for the time zones and regions of most of the Arab world, else Saturday
  and Sunday); and the season. `home/catalog.ts` maps each to suggestions (a weekday morning's plan, a winter soup, a
  summer heat chip, weekend plans).
- **Popular on Wasl** (`GET /api/suggestions`, `usePopularTopics`): topic ids from the fixed catalogue in core
  `topics.ts`, only for a signed-in account. The new chat waits for them at most 800 ms, then shows its chips
  without them so nothing moves under the user's finger; the answer is cached for the page for 10 minutes. A popular
  chip carries a small gold trending mark (with "Popular on Wasl" as hidden text and tooltip).
- **Your recent chats**: at most one "Continue: <title>" chip that opens one of the three newest saved chats of the
  past week (never temporary or archived), taken once the chat list is there and then kept.
- **Today's news**: "What's new today?", whose prompt asks Wasl to search the web, only while web search will run for
  the next message (the server offers it, the user is not a guest, and the composer's switch is on). With the
  welcome's country known it is "News in <country>" (the name from `Intl.DisplayNames` in the UI language).
- **Interests**: one chip for the first of the welcome's `interests`, more in later rounds.
- **Showcase** (`showcaseIds`): one chip that shows a feature by using it: "Dollar rate today" (a live card, only
  with a connection that has live data, so not for a guest or local models), "Quiz me: world capitals" (a quiz card)
  "Chart the biggest countries" (a chart), "Learn with me: percentages" or "Think it through: a job offer" (each puts
  its prompt in the box and turns its mode on: `MODE_OF` in `home/catalog.ts`).
- **Country**: the welcome's country also decides the weekend (Friday and Saturday across most of the Arab world)
  before the time zone and the language tag; it is read from the tab's last welcome when the page opens.

`home/mix.ts` puts the written prompts first, then takes one chip from each source in turn (recent chat, news,
interest, showcase, popular, moment) before a second from any, then fills with everyday topics, all in an order seeded by the device's year,
month, day and hour: the chips stay put between renders and change with the hour. Each press of "More suggestions"
draws a new set from everything that fits today, avoiding the previous set. No two chips on screen share a theme
(`THEMES`: the news and the country's news, a recipe and a winter soup, study and Learn with me, and a few more),
so a row reads as six different ideas. "What's new today?" and "Dollar rate today"
are answered for the user's country by the gateway (see "The system prompt").

The gateway learns topics without keeping text. On `/api/chat`, the first message of a signed-in account's new chat
(one user turn, not a client tool's follow-up, not a temporary chat, `ChatRequest.temporary`) is sorted by
`classifyTopic` (English and Arabic keywords, folded for case, diacritics and letter forms, matched at word starts,
Arabic prefixes allowed) into one of about thirty topics, in the background (`insights/topics.ts`, `waitUntil` on
Workers), only while the request carries the "Share anonymous usage data" id and the account has not turned it off.
`topic_daily` (migration 16) keeps the UTC day, the topic and a SHA-256 of `topic:<account id>`, one row per account,
topic and day, no foreign key; housekeeping removes rows after `TOPIC_HISTORY_DAYS` (30). `GET /api/suggestions`
answers the topics at least `TOPIC_MIN_ACCOUNTS` (5) distinct accounts asked about in the last `TOPIC_WINDOW_DAYS`
(7), most asked first, at most `POPULAR_TOPICS_MAX` (8); guests, signed-out callers, unverified accounts and a gateway
without accounts get an empty list. One read serves every request for `POPULAR_CACHE_MS` (10 minutes) per isolate,
and the response is `private, max-age=300`.

### Backup models and safety check

Two optional guards wrap the run on the hosted gateway (`runGuarded`, `packages/core/src/router/guarded.ts`; the
gateway's side in `server/src/workersAi/` and `guardDeps` in `server/src/runDeps.ts`). The safety check and the
last backup run on Cloudflare Workers AI through the Worker's `AI` binding (`[ai] binding = "AI"` in
`server/wrangler.toml`), each counted against a daily neuron cap of its own in D1; the first backups run on Groq's
free tier, an OpenAI-compatible server endpoint. Both guards are off unless `WASL_CONFIG` configures them and the
gateway has a database. On Node there is no binding: the Workers AI backup is skipped and messages go unchecked,
and nothing else changes.

- **Backup model.** Every chat model with `"role": "fallback"` is a backup, and they form a chain tried in registry
  order (`fallbackModels` in `config.ts`). In production: Groq's `openai/gpt-oss-120b`, then Groq's
  `qwen/qwen3.8-27b` (both on a server endpoint `{ "id": "groq", "baseUrl": "https://api.groq.com/openai/v1",
  "apiKeyEnv": "GROQ_API_KEY" }`), then Workers AI's `@cf/openai/gpt-oss-20b` (an endpoint `{ "id": "cf-ai",
  "provider": "workers-ai" }`, with `neurons` per million input and output tokens from the pricing page). Backups
  are never in the picker (`/api/models` lists them in `fallbacks`, and names the first online one in `fallback`
  for older apps, so an answer one wrote shows its name), Auto and the suggestion and welcome calls never pick
  them, and a request naming any of them is answered as Auto. They are a last resort: only while no other chat
  model is online (no notebook connected; `noOtherOnline` in `router/guarded.ts` ignores every backup, since a
  server endpoint always counts as online). Then, when the chosen model (or Auto's) fails before anything is shown
  (`model_offline`, `model_busy`, `model_unreachable`, `model_error`), the backups are tried in order, with the
  request's tools when the backup can call them (`nativeTools`: the Groq backups are `auto`, so web search,
  calculator, time, code and page reads work as on any model; the Workers AI one is `no`, since its binding takes
  no tools), and without Think, scheduled tasks or memory saving. A backup that is offline (`RunDeps.online`: a
  notebook backup no notebook serves) is skipped first, in the chain, a relay and a light turn alike (`usable` in
  `router/guarded.ts`): it is never called, never a relay target and never among the outcomes that decide whether to
  say "busy"; the order is otherwise the configured one. Each other one is first asked about with
  `FallbackAccess.allow(model)` (`fallbackAccess` in `server/src/runDeps.ts`): a Workers AI backup needs the
  binding and room in `fallback.neuronsPerDay`, a server backup needs its endpoint's key (an endpoint that serves
  only backups may lack it: the gateway warns at startup and skips them), a closed circuit in this isolate, no busy
  rest (the attempts row `backup-busy:<id>`, written by `FallbackAccess.busy` for what the provider asked, else
  `BACKUP_BUSY_MS`), room in its `rateLimits.tokensPerDay` across the service, and room in the account's share of it
  (`accounts.limits.backupShare`); a chat with images skips backups that cannot read them (docs/HARNESS.md,
  "Resources and quotas"). A backup that fails before showing anything (Groq answers 429
  past its free tier's 30 requests a minute, 1,000 a day, 8,000 tokens a minute or 200,000 tokens a day per model,
  which reads as `model_busy`; a retired model) is logged and the next one tries, unseen by the user. A tool step
  is a second model call, so an answer with a search uses about twice the tokens: with a prompt near 5,000 tokens,
  the pass after a search can pass Groq's 8,000 tokens a minute even though the search was already shown. That
  pass relays instead of failing (`RunDeps.relay`, set by `runBackup`): a `model_busy` before its first word, once
  a tool result is in the messages, marks the backup busy and the same messages, search results included, go to
  the next allowed backup (`answer.ts` `relayFrom`, a fresh route event; `run.ts` catches it around
  `nativeToolPass` too). Before that refusal can happen, each answer call is sized to what its model's minute holds
  now (`sized` in `answer.ts`: Groq's remaining tokens from the tool pass, less the answer's allowance, under the
  model's cap): the older history and then the results' tails are cut, and when even the system prompt, the latest
  message and the results' heads do not fit, the relay's backup takes the answer without a call or a wait, sized to
  its own minute (docs/HARNESS.md, "The answer sized to the minute it has"). Nothing is searched twice, and each model's tokens are counted against it. The answering backup's route
  event carries `backup: true`: the live status line says "Using the backup model…" until its first word. Above
  the composer there is no notice while a backup will answer; "No model is online" shows only when none would.
  `/api/models` and `/api/health` read a backup as online only while `allow` says yes (`modelStatus`), so
  `fallbacks[].online` is false once its key is missing, its day's neurons are spent or it just answered busy, and
  without a database. `fallbackGuests` tells the app whether backups answer guests. Wasl's mark sleeps only when
  no model would answer, a backup included (`canAnswer` in `ChatNotices.tsx`): with Auto online it stays awake,
  with only a backup it is on standby, and an answer that failed with `model_offline` rests instead of sleeping
  once a model would answer again. Nothing is retried once a word, a step or reasoning was shown, and when
  every backup fails, the chosen model's route and its own error are shown. Guests get backups only with
  `fallback.guests`. Each backup's use is counted when it ends, from the tokens it reports (else an estimate);
  only Workers AI backups (with `neurons`) add to the attempts row `day:workers-ai:fallback` for the UTC day, and
  at `fallback.neuronsPerDay` (default 6,000) they are skipped until the next UTC midnight, when Cloudflare's
  allowance starts again too. Groq keeps its own count and answers 429.
  `server/src/workersAi/chat.ts` makes the binding look like an OpenAI-compatible endpoint
  (`wasl-workers-ai://<endpoint>/chat/completions`): `env.AI.run(model, { messages, max_tokens, stream: true })`
  answers with SSE of `{"response": "..."}` pieces and a final `usage`, rewritten as OpenAI chunks so
  `providers/openai.ts` reads them like any other server's; models that already stream OpenAI chunks pass through.
  The example config marks the gpt-oss and Qwen backups `thinking`, so a leading `<think>` block is shown as
  reasoning rather than as the answer.
- **Safety check.** With `moderation` in `WASL_CONFIG`, Llama Guard (`@cf/meta/llama-guard-3-8b`) reads the user's
  message (its first 1,500 and last 500 characters, so padding cannot push a request out of view) while the model
  starts, so it adds no wait unless the model is faster; the
  answer's events are held until it answers. Its categories (S1 violent crimes, S3 sex-related crimes, S4 child
  sexual exploitation, S9 indiscriminate weapons, S11 suicide and self-harm by default; `moderation.actions` maps
  any of S1 to S14 to `refuse`, `care` or `allow`) decide Wasl's reply (`router/safety.ts`): a short refusal, or for
  self-harm a caring message that points to local emergency services, someone they trust and findahelpline.com,
  with no phone numbers, in the message's own language. The model call is cancelled. With `moderation.answers`
  the finished answer is checked too (in the context of the question), and a flagged one is removed with error
  `moderated` (the app drops its text and keeps a notice). Fail-open: a timeout (`timeoutMs`, default 1,500 ms),
  an error, an unreadable verdict or a spent cap (`day:workers-ai:moderation`, `moderation.neuronsPerDay`, default
  3,000) lets the message through. Only a client tool's follow-up whose one-time ticket was redeemed
  (`GuardedDeps.ticketRedeemed`) skips the check, since its message was checked with the request that issued the
  ticket; a `clientResult` alone is the client's word and is checked like any message. A hit logs one `moderation_flagged` line with the role, categories and action,
  never the text; nothing is stored.

### Answers that end early

Every answer, from every model, is checked where it ends, so a turn that stopped without a complete answer is never
stored as done (`packages/core/src/router/completion.ts`).

- **What is read.** `streamChat` tells its caller how the stream ended (`onFinish`, `finishSignal`): `stop` (the
  host's `finish_reason`, or `[DONE]` with none), `length`, `filtered` (a content filter), `tool_calls`, or `none`
  (no reason and no `[DONE]`, or a host's `abort` or `error`). `Run.watch` (`AnswerWatch`) follows the call that
  is the answer: a native tool pass that writes instead of calling (dropped once it makes a call, settled when the
  card filter stops it on purpose), then `answer`. It keeps the text shown after the call filter and the card echo,
  the wait for the first piece, the longest gap between pieces and the wait before the end.
- **How it is named.** `classifyEnding`, at `finish` (unless the leak guard stopped the answer): `empty` (nothing
  visible: no text, reasoning only, only marks that draw nothing); `truncated` (`length`); `interrupted` (`none`,
  `filtered`, or after a 30 s stall, `STALL_MS`, a last line of four words or more with no closing mark);
  `unfinished` (the text's own structure says so whatever the signal: an open code fence or `<document>`, a table
  row cut or a table with only its header, a bare list marker, a heading last, a trailing comma, colon, opening
  bracket or connector, "and", "the", «و», «التي»); `short` (after a stall, one or two lines under 280 characters,
  not a question back, for a request `wantsLength` reads as long: a document, code, an explanation, steps, a plan
  asked to be made, "in detail" or «بالتفصيل»). A closing mark is any script's (`. ! ? … ؟ ۔ 。`), a number with a
  short unit, an emoji, a link, a table row, a list item, a closing tag or a closed code block.
- **What happens.** Before anything of the answer is on screen, `answer` asks the same model once more (with
  `brief` after `length`, so an always-reasoning model reasons `low` with room for it); a second empty ending is
  error `incomplete` (`ending: "empty"`), which `guarded.ts` treats like any failure before the first word: the
  backups take over while no notebook is in. Once words are shown they stay, and the answer ends with error
  `incomplete` and its `ending` after them, then `done`. Refunds follow `server/src/routes/chatOutcome.ts`: given
  back only when nothing was shown and no call reported use. `chat_run` logs `error: "incomplete"` with the ending
  in `detail` (after `backup`). `/api/v1/chat/completions` answers `finish_reason: "length"` with the words, a 502
  without them.
- **In the app.** The answer keeps its words and shows "The answer stopped before it was finished. What arrived is
  kept: Continue picks up where it stopped, or Try again writes a new one." with Continue (`continueAnswer`, a
  follow-up turn `CONTINUE_PROMPT` built by the same request builder, appended to the same message) and Try again
  (a new version); with no words, "No answer came back this time." and Try again. An answer that ends done with
  nothing to show (an older gateway, or one stored before) is saved and drawn the same way (`asShown` and
  `endOfStream` in `services/stream.ts`): no words and no card, Planner, app, memory, task or Python step that
  stands in for them.

### Image reader

Most of the models people pick cannot see (the beta Qwen models on the notebooks, the gpt-oss backups), so images
used to be refused for them (`vision_unsupported`). With `routing.imageReader` naming a chat model with `vision:
true` (in production the Groq backup `qwen/qwen3.8-27b`), every model takes images: for a model without vision,
preflight (`router/preflight.ts`) has the reader describe each new image first (`router/imageReader.ts`) and the
answering model gets the text in place of the picture, as an `<image_description name="…">` block in the turn the
image came with (`describedTurn`, escaped like a tool result). A model with vision still gets the image itself.

- **Steps.** Each image read is a `read_image` step: `tool_proposed` (by the reader, args `{ name, hash }`, the
  hash a SHA-256 of the data URL), then `tool_result` with the description, or `ok: false` with a reason from
  `READ_FAILURES` (`router/imageNotes.ts`). The app draws it as "Looked at the image" (`ImageReadStep.tsx`: the
  image's name, "Read by …", the description, or its own words for the reason), the status line says "Looking at
  your image…" with the `looking` face, and the summary reads "looked at 2 images". It is not a tool a model can
  call and is never offered.
- **Prompt.** `READER_PROMPT` asks for a factual description and a full transcription of any text, numbers, tables
  and code, in the user's interface language (`LOCALE_INFO[locale].name`) with transcribed text left in its own
  language; it never names a real person from their face and never answers or solves what the image shows, and a
  thinking reader is asked not to reason (`chatOnce`). The system prompt still lists "reading images the user
  attaches" among the abilities (`PromptContext.readsImages`), and `IMAGES_READ_NOTE` after the blocks tells the
  answering model to answer as if it saw them, to rely only on what they say, and to ask for an unreadable image again.
- **Limits** (`IMAGE_READER_LIMITS`, sized for Groq's free tier of 8,000 tokens a minute): two images read at once,
  1,500 output tokens each, three images per message (newest message first; the rest fail with `tooMany`), 6,000
  characters kept per description. A described image costs `DESCRIBED_IMAGE_TOKENS` in the history budget instead of
  a picture's.
- **Failures never fail the message.** A read that fails, times out or is refused leaves an `unreadable` block
  ("Wasl could not read this image") and the model answers without it. A reader that answers busy (429) is rested
  through `FallbackAccess.busy` (the same `backup-busy:<id>` row as a backup) and no further image starts on it.
- **Allowance.** `guardDeps` (`server/src/runDeps.ts`) gives the run `RunDeps.reader`, a `fallbackAccess` like the
  backups': a read is asked about with `allow` first and counted with `spent` (tokens reported, else an estimate),
  never through `usage` events, so a backup's own count is not doubled. Guests always get the reader, even with
  `fallback.guests` off: on a gateway whose models cannot see it is the only way an image reaches a model, and a
  guest's few messages bound it. Without a database it is tried with nothing counted.
- **Leak guard.** Every description passes `guard.inspect`: a picture of Wasl's own rules stops the run with
  `withheld` before anything is answered (`run.ts` checks `guard.leaked` after preflight).
- **Backups.** Read steps count as not shown (`ReadSteps` in `guarded.ts`), so a chosen model that fails after them
  still hands over to a backup; one `ImageCache` per request (`runGuarded` makes it, `RunDeps.images`) means the
  backup reads nothing again. With a reader, backups without vision are tried for chats with images too.
- **Read once per image.** The app keeps each answer's `read_image` steps, and `buildRequest` sends what they wrote
  back as `ChatRequest.imageNotes` (`{ hash, text }`, the newest `IMAGE_READER_LIMITS.notes`, from the version on
  screen; `imageNotes` in `services/request.ts`). Preflight uses a note only when its hash matches an image in the
  request, so a later message about the same photo reads nothing. A note is the user's own client text, as their
  message is; it goes in the same escaped block. A client tool's follow-up carries the notes its first stream wrote
  (`withClientTools` adds them with `withImageNotes`), and the gateway binds the ticket to that request
  (`requestHash` covers `imageNotes` only when there are some, so requests without images hash as before).

### Link reader

A link in the newest message is read before the model answers (`linkCalls` in `router/prefetch.ts`, at most
`LINK_READER_LIMITS.prefetch` links), so a model that calls no tools (the beta models, TWLM's small proposals) still
answers from the page. The reads are ordinary `fetch_url` steps under the same checks and counters ("Reading
links"); a failed one stays in the context so the model says it could not open the page, and the same call is not
run again later in the message (`Run.prefetched`). When a page is longer than the tool-result room and
`routing.linkReader` names a model other than the one answering (in the example config Workers AI
`@cf/meta/llama-4-scout-17b-16e-instruct`, 131k context), that model condenses it first (`router/linkReader.ts`,
`PAGE_READER_PROMPT`, `TASK_BUDGETS.link`, at most `LINK_READER_LIMITS.outputTokens`), through the backups'
allowance (`RunDeps.reader`), and the step's text says the page was condensed. A failure keeps the cut page.

`routing.imageReader` may also be a list of up to three vision models: an image goes to the first that may read now
and falls through to the next when one fails or rests (`readWithAny`), so the Groq reader's minute limit no longer
leaves images unread. Workers AI vision models take the same `image_url` parts (`plain` in `workersAi/chat.ts`).

### Live cards

Five gateway tools fetch current data from fixed sources and return it twice: as a short text the model reads
(`liveFacts`, `packages/core/src/live/facts.ts`: every value with units, times in the user's zone, the source) and
as a `card` on the `tool_result` event (`LiveCardSchema`, `live/cards.ts`). The app draws the card above the
answer (`apps/web/src/features/chat/cards/`), so the model is told to answer in a sentence or two and never give a
value the result does not hold. The card is stored with the step (`StepSchema.result.card`) as it was when the
answer was written, passes the leak guard like every other tool output, and is never sent back to a model.

| Tool | Card | Sources (credit on the card) |
| --- | --- | --- |
| `weather` | Now, 12 hours, up to 10 days, sunrise and sunset, in the place's time zone; Celsius, km/h and mm, or Fahrenheit, mph and inches for US, LR and MM | MET Norway; Photon, then Nominatim, for a place without coordinates |
| `disaster_alerts` | Up to 10 current events: GDACS disasters (green to red alert) and USGS earthquakes of M4.5 and up, by country or type | GDACS, USGS |
| `exchange_rate` | The daily rate, its change since the day before, and a converter that works both ways on the device | fawazahmed0 exchange-api |
| `stock_quote` | Price, change, sparkline, the day's range, delay note, "not financial advice"; offered only with `TWELVE_DATA_API_KEY` | Twelve Data |
| `sports` | One match (score, clock, goals, cards, substitutions where the source has them), a day's or a team's matches, or a table; teams as initials | API-Football, football-data.org or OpenLigaDB, the first with a key |

The tools are offered only when the host passes `RunDeps.live` (the gateway, for signed-in accounts and gateways
without accounts; never guests, never the desktop's local mode), independent of web search, and the backups get
them too. Each validates its arguments, then charges one lookup to `LIVE_USER_LIMIT` (60 per account, 120 per
address, per 10 minutes) before it fetches. Every upstream answer is cached (`server/src/live/cache.ts`: the
Cache API on Workers, a Map on Node) for as long as the source asks, so one call serves every viewer.

A card refreshes through `POST /api/live { query, timeZone }`, which rebuilds it from the `query` it carries:
only while the card is on screen, the tab visible and the browser online, on the interval `liveRefreshMs` gives
(45 s for a match in play, never for a finished one, up to 30 minutes for rates). A failure doubles the wait; a
404 (`live_off`) or a lost session stops it. A fresh copy lives in the page only.

Small models and every backup often search the web or answer from memory with the tool on offer, so when a
message plainly asks for live data Wasl calls the tool itself before any model (`router/prefetch.ts`, run.ts
`prefetched`): a rate when the words name a currency and a money word ("latest news of the Egyptian currency",
"الدولار بكام"; one currency is priced in the user's own, from the time zone, or in dollars), the weather when a
place follows "in" or "في", recent earthquakes, and (only with `stock_quote` on offer) the shares of a well-known
company named with a share word (`stockCall`: "microsoft stocks", "سهم أرامكو"; Arabic names matched as whole
words). The step shows as Wasl's, its result joins the user's message, and
the model answers from it (and may still search); a failed lookup is dropped silently, and the step is held until
the model's first word, so a notebook that is away still hands over to a backup. A short follow-up that asks to see
it ("show it in embeds") looks up what the message before asked about. That follow-up also gets `VISUAL_NOTE`
(`prompts.ts`, `wantsVisual`): show it with ```` ```card ````, ```` ```chart ```` and tables, never JSON or HTML for
another app unless the user names it; `FORMATS` tells every model to chart several comparable numbers on its own.

The prompt lines (`router/liveLines.ts`) are added only when the tools are on offer: one per tool with the words
people use in English and Egyptian Arabic, a line that they work without web search and come before it, and the
answer-beside-the-card rule, with "when a tool finds nothing, say so in a sentence, never a card that says there is
no data". Without `stock_quote` (no `TWELVE_DATA_API_KEY`) a line says live stock prices are not available yet: give
the latest searched price with its date and source, never tell the user to turn on a setting, never make a document
or card about it (backups without the tool used to send people to Settings). With 4 tools the prompt grows by about
1,950 characters (about 650 tokens), 1,870 (620 tokens) with `stock_quote`; their JSON specs add about 820 or 950
tokens to each model call.

The answer under a live card says only what the card does not. Every live result the model reads ends with
`ON_SCREEN` (`tools/live.ts`): the user already sees it, no heading, list, table or value-by-value summary, no web
search for the same data, one or two sentences. Models restate it anyway, backups most of all, so once a card is on
screen (`Run.cards`, set in runTool) `CardEchoFilter` (`router/cardEcho.ts`) sits in both answer paths (`answer` and
`nativeToolPass`): prose streams as it comes, a line is held only until its first characters show whether it starts a
heading, list, numbered item, table, quote, fence or rule, or is a bold-only line; at such a line, or at a paragraph
break past 600 characters, the answer ends and leaving the loop cancels the model's stream, so nothing more is
generated or billed. A call the model was about to make is not made. A question that asks for the detail ("as a
table", "hour by hour", "بالتفصيل") is not cut.

The ```` ```card ```` block is the generic form, for other current facts the model found with a tool (a fuel price,
a flight): `title:`, optional `subtitle:`, `status:` and `image:`, one `Label: value` line per fact, `source: [n]`
and `as of:` (`rich/factCard.ts`). Some models write it as `<card>` ... `</card>` tags; `cardTagsToFences` turns a
tag that starts a line outside code into the fence (also one still being written) before `Markdown` and the plain
text read it, and the prompt asks for the fence. The app draws it as a card only when it cites a source of the same answer, else
as a plain list. Its picture shows only when it is the exact picture a cited source's tool result named (Brave's thumbnail or the
page's og:image, `Source.image`) and carries that source's `imageSig`: the gateway HMAC-signs those links for the
account as the tool result streams (`server/src/live/imageSig.ts`, key derived from a server secret), and the route
refuses any other link with 403 before fetching, so a page the model read cannot steer it into writing a link that
carries the user's data. It is read through `GET /api/live/image`
(checkUrl on every hop, PNG, JPEG, WebP, GIF or AVIF only, 3 MB, 8 s) as a `blob:` URL, since the CSP loads no
image from another site. Refresh sends the card and its search query to `POST /api/live/search`: the search runs
again and the smallest online model rewrites the card from the new results only, writing "?" for a value they do
not give.

## Voice

Answers read aloud and dictation go through the gateway (`packages/core/src/voice.ts`, `server/src/voice/`,
`server/src/routes/voice.ts`) when `WASL_CONFIG.voice` is set and the person is signed in to an account; the
browser's own speech engines are the fallback, and the only engine on the desktop's local mode, for guests and on
gateways without accounts. `/api/info` lists the voices on offer (`voice.voices`) and whether dictation goes
through Wasl (`voice.transcribe`), leaving out a provider whose key or binding is missing.

| Job | Provider and model | Languages | Why |
| --- | --- | --- | --- |
| Read aloud | Groq, `canopylabs/orpheus-arabic-saudi` (Noura, Lulwa, Aisha, Abdullah, Fahad, Sultan) | Arabic (Gulf) | The only free Arabic speech model on a provider Wasl already uses; natural Saudi voices |
| Read aloud | Groq, `canopylabs/orpheus-v1-english` (Hannah, Diana, Daniel, Troy) | English | Same key, same call |
| Read aloud | Workers AI, `@cf/deepgram/aura-2-en` (Luna, Athena, Orion, Apollo) | English | Free neurons on the binding Wasl already has; no Workers AI model speaks Arabic (`melotts` left on 2026-11-20) |
| Read aloud, optional | Google Gemini API, `gemini-3.8-flash-lite-tts` (Kore, Aoede, Charon, Puck) | Arabic (Egyptian, MSA), English | The only free model that speaks Egyptian Arabic; off by default because Google's free tier may use the text to improve its products, which the Speech tab says when it is on |
| Dictation | Groq, `whisper-large-v3` | Arabic dialects, English, auto-detect | The most accurate free Whisper (10.3% WER), generous free minutes |
| Dictation | Workers AI, `@cf/openai/whisper-large-v3-turbo` | Same | Cheap in neurons (46.63 a minute) |

Rejected: Azure Speech's free F0 tier needs a card on file; edge-tts reuses Microsoft Edge's private endpoint against
its terms; PlayAI on Groq closed on 2025-12-31.

**Read aloud.** The app cuts an answer's speakable text (`speakable`: no code, tables or link targets) into pieces of
at most 200 characters at sentence ends (`voiceChunks`, Orpheus's limit), each in its own language (`chunkLocale`),
posts each to `POST /api/voice/speak` with the voice chosen for that language (`voiceFor`), plays the WAV or MP3 from
a `blob:` URL (`media-src 'self' blob:`) and fetches the next piece while one plays (`services/voicePlayer.ts`).
`primeAudio` unlocks playback on the first gesture so "Read new answers aloud" (`useAutoRead`) can start one by
itself. The gateway tries the chosen voice, then the first voice of each other provider in `voice.speak` that reads
the language (`speakChain`), then answers 503 `voice_unavailable`. Speech is cached by voice and text for 7 days
(the Cache API on Workers, a Map on Node; `voice/cache.ts`), and a cached answer is not charged.

**Dictation.** The app records with `MediaRecorder` (Opus at 32 kbps, at most `VOICE_LIMITS.recordSeconds`, 60 s)
and posts the audio to `POST /api/voice/transcribe` (`?lang=` when Settings, Speech names a language, else Whisper
detects it); the text lands in the composer. Nothing is stored.

**Allowances.** Per account and UTC day: `charsPerDay` (6,000) characters read and `secondsPerDay` (900) seconds
dictated, past which 429 `voice_allowance`. Per service and day: `groqCharsPerDay` per Orpheus model (3,400, under
the free 3,600 tokens), `geminiCharsPerDay` (20,000) and `neuronsPerDay` for Workers AI (1,500, its own share of the
free 10,000). A spent provider is skipped like a failed one. Requests share one counter: `VOICE_USER_LIMIT`
(150 per account) and `VOICE_IP_LIMIT` (300 per address) per 10 minutes (`auth/rateLimit.ts`).

**In the app.** Settings, Speech picks Wasl or This device for reading and for dictation, a voice per language with a
sample button, the device voice, reading speed, "Read new answers aloud" and the dictation language. On 404, 429 or
503 the app marks Wasl's voice down for the rest of the page (`markVoiceDown`) and uses the browser's.

### Voice conversation

A conversation by voice, like ChatGPT's voice mode, Gemini Live and Claude's voice mode, on top of `/api/voice`
(`apps/web/src/features/voice/`). The audio-lines button beside the composer's microphone opens it
(`useVoiceMode`, kept in `Shell` so the first turn's new chat does not remount it): a native `<dialog>` with the Wasl
character as the orb, the state in words (a polite status region, WCAG 4.1.3), captions of both sides, and Mute,
Captions, Type instead and End (each at least 44 px; WCAG 2.5.8). Escape ends; Space or a held orb talks and
interrupts (push-to-talk overrides mute); M mutes. Reduced motion stills the orb.

- **Turns** (`turns.ts`): a pure reducer from events (speech started or ended, transcript, Wasl started or finished
  speaking, buttons) to a phase (`starting`, `listening`, `hearing`, `transcribing`, `thinking`, `speaking`,
  `paused`, `ended`) and effects, carried out by `useVoiceSession.ts`.
- **Ears.** With Wasl's dictation (`ServerInfo.voice.transcribe`, accounts) the microphone (`mic.ts`,
  `echoCancellation`, noise suppression, the `voice-capture.js` AudioWorklet's 20 ms frames) feeds `EnergyVad`
  (`vad.ts`: an adaptive noise floor, `LISTEN` 12 dB over it for 120 ms starts a turn, 800 ms of quiet ends it;
  `BARGE_IN` 20 dB for 280 ms while Wasl speaks, after LiveKit's 0.5 s defaults); `TurnRecorder` keeps 400 ms before
  the start, resamples to 16 kHz and posts a WAV (`wav.ts`) to `/api/voice/transcribe`, at most 55 s a turn. Whisper's
  subtitle phantoms ("thanks for watching", «ترجمة نانسي قنقر») are dropped (`hallucinations.ts`). Without it
  (guests, gateways without voice) or after 429 `voice_allowance`, the browser's recogniser listens
  (`recognizer.ts`), paused while Wasl speaks, so interrupting then takes a tap or Space.
- **Mouth** (`speaker.ts`, `sentences.ts`): the streaming answer is cut into sentences once the next non-space
  character arrives (as Pipecat's aggregator does; "3.5" and "Dr. Ali" stay whole, code fences are never read),
  each read through `/api/voice/speak` on the conversation's own audio element, unlocked in the opening tap
  (`primeSpeaker`), the next fetched while one plays; a refusal falls to the browser's speech.
- **Messages.** Each turn is an ordinary message marked `spoken` (`MessageSchema.spoken`), so the conversation stays
  in the chat as text. `buildRequest` sets `ChatRequest.voice` when the newest message on the path is spoken, and
  preflight then adds `VOICE_NOTE` (`router/voiceNote.ts`: short spoken sentences, no Markdown or cards, the
  speaker's language, Egyptian Arabic unless they speak another variety) in place of the format notes. A turn sent
  while an answer streams stops it first. Ending keeps a running answer streaming as text; interrupting stops it.
- **Allowance.** `GET /api/voice/allowance` (accounts, 404 `voice_off`) gives today's seconds and characters against
  the account's allowance; the view warns under `VOICE_CHAT_LIMITS.lowSeconds`. The transcribe charge is measured
  from the WAV header (`wavSeconds`), not the byte count.

Silero VAD (`@ricky0123/vad-web`, ISC) hears speech better in noise but adds 2.3 MB of model and 14.8 MB of ONNX
Runtime WebAssembly; the energy detector needs no download.

## Model registry

The gateway reads `WASL_CONFIG` (JSON, schema in `packages/core/src/config.ts`, example in
`server/wasl.config.example.json`). It lists endpoints (OpenAI-compatible base URLs plus the name of the secret
holding each key), models (kind `chat`, `tool_caller`, and reserved `image`, `video`, `voice`), and the routing
roles. Context windows and output limits come only from here. A model's optional `inputTokens` caps what one call sends
(see "Long chats: fitting and compaction"). Startup fails on any invalid entry or missing
secret. `/api/models` exposes names, kinds, vision and thinking support, how images reach each model (`imagesVia`:
`native`, `reader`, or null when they cannot) and descriptions, never endpoints or keys.

An endpoint is a server (`baseUrl`, optional `apiKeyEnv`), a notebook endpoint (`notebook.secretEnv`), served
by Kaggle or Colab notebooks that connect to the gateway (see "Beta stream" below), or Workers AI (`"provider":
"workers-ai"`, reached through the Worker's `AI` binding; its models need `neurons`). Any chat models may have
`"role": "fallback"`: the backup models, tried in registry order (see "Backup models and safety check"); `fallback`
and `moderation` configure them and the safety check. `channel` (`"stable"` or `"beta"`) is shown to the app through `/api/info` and `/api/models`.

In local mode the app builds the same registry in memory from Ollama's `/api/tags` and `/api/show`, so
capabilities (vision, tools) and `num_ctx` are what the model declares.

## Beta stream

Until Saqr Tech has GPU servers, beta models run on free Kaggle and Colab GPUs, and only while payments are off: any
notebook endpoint in the running config keeps `commercialModels` missing (see "The payments switch").
`notebooks/wasl_beta_host.ipynb` loads them (vLLM on a local port, or transformers in-process) and opens a
WebSocket to `/api/notebook/connect` with the endpoint's secret. The gateway keeps the connected notebooks in a
`NotebookHub` (`server/src/notebook/hub.ts`, with the frames in `protocol.ts`, slot picking and the wait queue
in `queue.ts` and calls in flight in `calls.ts`; on Workers inside the `NotebookHubObject` Durable Object, one per
endpoint, using hibernatable sockets; on Node in `nodeSockets.ts` with `ws`). Model URLs of notebook endpoints
use the `wasl-notebook://<endpoint>/` scheme, and `modelFetch` (`link.ts`) sends those calls through the hub
instead of the network, so `providers/openai.ts` parses a notebook's answer exactly like a server's:

```mermaid
sequenceDiagram
  participant NB as Notebook
  participant Hub as Hub (gateway)
  participant Run as runChat
  NB->>Hub: hello (models, slots, host, engine)
  Hub-->>NB: ready
  Run->>Hub: fetch wasl-notebook://beta/chat/completions
  Hub->>NB: req (body in 256 KB parts)
  NB-->>Hub: head, data..., end
  Hub-->>Run: streamed Response
```

Each call goes to the notebook that serves the model, has a free slot and has the smallest share of its slots in
use (a 64-slot notebook with 4 calls before a 16-slot one with 3). With all slots taken it
waits in a first-come, first-served queue for up to 45 s (`QUEUE_WAIT_MS`, under the model client's 90 s idle
limit; at most 256 waiting per endpoint), and a slot freed by a finished call or a newly connected notebook goes
to the oldest waiter. A notebook near its time limit sends `drain`: it gets no new calls and stops counting as
online (kept on the socket's attachment so it survives hibernation), and a call it refuses after that goes to
another notebook. With none connected the call fails with `model_offline`, after the wait `model_busy`, and a socket that drops mid-answer gives
`model_unreachable`. `/api/models` reports `online` per model (never cached), the app refreshes the list every
minute and on focus (it keeps the notices and the picker's dot current), and `autoModel()` falls back to a chat model that is online. When the chat has images and no image reader, the
default too must have `vision`, so an online default without it no longer refuses with `vision_unsupported` while
another online model could see them.
Setup and the move to own servers are in `docs/DEPLOYMENT.md`.

Streaming cost per token is kept down at every hop:

- **Relay** (`wasl_relay.py`): one keep-alive HTTP client per vLLM server; an answer's first piece is sent at
  once, later SSE events are joined into one `data` frame for up to 20 ms or 16K characters (`FrameBuffer`),
  still cut into 64K parts. At 250 tokens a second that is about one frame per five tokens; below about 50 a
  second each token still goes alone, so nothing waits that a reader could notice. vLLM runs with prefix caching
  (every call shares Wasl's long hidden prompt), two tokens per SSE event, and no access or request logs,
  each only when the installed version lists the flag in its help (`vllm_flags`).
- **Gateway**: `sseBatches` groups the events of one read, and `streamChat` yields their text as one chunk, so
  the leak guard, `runChat` and the event stream to the app run once per frame instead of once per token. The
  hub records a frame's time instead of resetting a timer per frame.
- **App**: `useConversation` folds every event into the answer at once but updates the chat in memory (and so
  React) at most once per animation frame (`frameBatch` in `services/stream.ts`). The answer then draws its text
  through a pacer (`features/chat/live/pacer.ts`, `usePacedText`): it types the answer out letter by letter (a
  letter keeps its Arabic harakat and combining marks, a surrogate pair is never split) at the rate text has been
  arriving, or faster when behind (time constant 500 ms, at least 80 characters a second), and once the answer stops
  streaming it types out what is left within about a quarter of a second (`PACE_DRAIN`) instead of dropping it in;
  with reduced motion the rest shows at once. A blinking caret follows the last letter of the last paragraph, heading
  or list item while it types (`.markdown[data-streaming]` in `message.css`). Each new word fades in by opacity in
  200 ms (`.stream-word`, none with reduced motion), and the answer stays in its writing state (caret, fades, a
  document's "Writing…") until the typing ends, and `stableTail` in `blocks.ts` holds back a last line whose block
  kind is not settled yet (a lone list marker, a heading underline, a fence being opened, a task box being
  written, a list's first item that may be a time, table rows before their delimiter row), so nothing flashes as
  one kind of block and redraws as another.

While an answer streams, one status line under it (`features/chat/live/LiveStatus.tsx`) says what is happening,
read from the message the events built (`activityOf` in `live/activity.ts`): the running tool with its query,
host or title ("Searching the web for …", "Reading example.com", "Scheduling “…”"), a document being written with
its word count, "Putting the answer together…" after a tool, and before the first word a wait told in friendly
stages for beta models ("Getting ready…", "Wasl is warming up…", "Almost there…") and as merely slow for others.
The Thinking panel speaks for live reasoning, with its running time. Once words arrive, the tail of the paced
text says what is being written now (`blockBeingWritten` in `live/writing.ts`): an open code fence ("Writing
code…"), a Mermaid diagram, a table, a checklist, a ```` ```plan ```` block or a timed list ("Laying out the
plan…"), steps, a budget, or maths; plain prose and ordinary lists need no line. Before the first word, a message
with attachments says "Reading “report.pdf”…" or "Looking at your image…" for the first seconds, after which the
wait's own stages take over. The same activity picks Wasl's face (`markState`): `writing-code`, `drawing`,
`tabulating`, `planning`, `listing` and `calculating` for those blocks, `studying` and `looking` for attachments,
`pondering` once reasoning or reading a tool's result has lasted 8 s (`PONDER_S`), and `speaking` while the answer
is read aloud. The thinking and tool steps before an answer (and any between its parts) form one trail
(`live/Trail.tsx`), as Claude shows it: a line with their icons that opens into a timeline, a dot per node on a
thin line down the side, from the thinking through each step card to "Done". While a tool runs the line is the one
place that says what it does ("Searching the web for “…”", `activityLabel`, with the run's seconds after 2 s); the
status line under the answer steps aside then (`shownInTrail`) and keeps waits, attachments, memories and writing.
Done, it reads "Worked for 34s · Searched the web, read a page and did a calculation" (`Message.ms`, measured by
`useConversation` from sending to the last word; absent on older and continued answers, which keep "Thought for
14s"). It opens by itself only while the model thinks or a `run_python` step (with its own Stop) runs, and folds
after; memory and task cards stay outside it, as they offer Save, Undo or Cancel. Step rows carry no state badge:
the title says it ("Used", "Started", "Considered"), and only "Corrected" is shown. The tab is named after the open
chat ("Grand Egyptian Museum · Wasl"; not a temporary one). See `docs/AGENT_INTERFACE.md`.

The character (`components/WaslMark.tsx`, `styles/character.css`) is drawn in layers that add up: the body (bob
per chunk, breath), the gaze (`data-gaze` on a group around both eyes: `end` towards the writing edge while it
writes, `down` towards the composer, `up` while it thinks, `scan` while it searches or looks at an image, `lines`
while it reads, `start` once stopped), the blink, each eye's pose (`data-state`) and the shoulder badge. The gaze
is logical: the bubble is mirrored in right to left, so `end` looks the right way in both. Poses and the gaze ease
between states and a replaced badge pops out as the next pops in (`components/waslLayers.ts`). On the new-chat
page only (`follow`), at rest with a mouse or pen and motion allowed, the eyes glance a few units towards the
pointer: moves are read once a frame and written as `--gaze-x` and `--gaze-y` through the CSSOM (allowed by
`style-src 'self'`; no style attribute), one mark at most; a hover or press gets a quick happy ∩.

The new-chat mark is also a button ("Say hi to Wasl", `features/home/useMarkPlay.ts`). Each tap or Enter plays the
next reaction for 1.6 s (`laughing`, `winking`, `surprised`, `waving`, `loving`); five taps within 2 s make it
`dizzy`; 45 s at rest with no pointer move or key and it dozes (`sleepy`), and the next move wakes it with a start.
While you type, its face follows the draft (`draftFace`, from `intentOf`): a hello or goodbye waves, thanks blushes,
hard news softens, a joke laughs, a question ends `curious`; anything else is the plain `typing` face. A tap
reaction shows even over offline or standby; it changes nothing else.

A finished answer no longer ends on one "done" face. `endingOf` (`live/ending.ts`) reads the user's message
(`intentOf`: greeting, thanks, farewell, joke, translate, distress) and the answer's text and steps, first match
wins: hard news `caring`, thanks `blushing`, a goodbye `waving`, a hello `greeting`, a refusal in its first 300
characters `declining`, a joke or laughter `laughing`, a short answer ending in a question `curious`, doubt in its
opening `unsure`, then what it made (`proud`, with the thing in its badge: a translation, a document, a diagram,
chart, plan, budget, quiz, code, table or list), display maths `solved`, a live card or a web search or page read
`informed` (a card shows its subject, e.g. `banknote`), the calculator `solved`, code it ran `proud`, 180 or more
words of prose `teaching`, and only then `done`. `WaslMark`'s `badge` prop carries the ending's icon.

Sounds (`services/sounds.ts`, `hooks/useAnswerSounds.ts`): while "Sounds" is on (Settings, General; on by
default, synced), the newest answer of the open chat plays a soft cue as its first words arrive (two sine notes
stepping up), as each step starts (one quiet triangle tick, at most one per 300 ms) and when it is done (two notes
settling on a fifth). `cueFor` compares snapshots of that answer, so only changes seen on screen sound: a chat
opened on a finished answer, a stopped or a failed one stays quiet. The tones are made with the Web Audio API,
with peaks under 0.05 gain and fast exponential fades: no audio files and nothing new for the CSP.

Stopping frees the GPU slot at once: the app's abort closes `/api/chat`, the gateway aborts the model call (the
Worker and the Durable Object see it through `request.signal`, on by default from compatibility date 2026-11-17),
the hub sends `cancel`, and the relay cancels the call, which closes its connection to vLLM, which aborts the
request. A call the hub gives up on after 120 s of silence is cancelled on the notebook the same way. A
`model_busy` before any of the answer exists is retried once by the app after 3 s, with the answer still
showing its waiting state; a second one is shown.

## Welcome

Someone new meets Wasl right after creating an account on a quiet full page (`apps/web/src/features/welcome/`), one
decision per screen, after Claude's, ChatGPT's, Gemini's and Duolingo's onboarding. Nothing is forced: every screen
has Skip, every answer is optional, and the whole thing takes under a minute.

1. **Hello:** a large Wasl waving, "Welcome to Wasl, Sara", a line that it takes under a minute and any question can
   be skipped, and the three things it will ask. Get started, or Skip setup straight to the last screen. One quiet
   language icon sits in its top corner, a `Menu` of every row of `LOCALES` (each named in itself, the current one
   ticked, `menuitemradio`); picking one sets `localeChosen`.
2. **Name:** "What should Wasl call you?", the account's first name filled in.
3. **Interests:** eight large cards (`WELCOME_INTERESTS`: studying, work, coding, writing, languages, business,
   creativity, travel), each an icon and one line on what it covers, any number. Interests chosen in Settings that
   the welcome does not list are kept.
4. **Voice:** four named tones (Wasl's own, friendly, professional, direct; `WELCOME_TONES`) with a hint each, and the
   answer length as chips, over a sample answer (`AnswerPreview` in `StyleFields.tsx`) that changes as you choose:
   shorter when concise, a short plan under it when detailed. A playful tone already saved stays listed.
5. **Address:** only in a language whose `LOCALE_INFO` has `addressForms` (`welcomeSteps`): casual or formal («أنت» or
   «حضرتك») and which Arabic Wasl writes, the sample answer in that variety.
6. **Before you start:** what Wasl does well, that it can make mistakes (check what matters, a specialist for health,
   legal or money), where chats live (the account, or this device) and memory explained with its switch
   (`settings.memory.enabled`), as Claude's "Data, safety, and you" and ChatGPT's first tips.
7. **Done:** a celebrating Wasl, "Nice to meet you, Sara" with a line in the chosen tone (`metGreeting`), up to four
   starters from the interests (`starterTopics`: the first topic of each interest, then the second, topped up with
   general ones), and Start chatting. A starter opens the new chat with its prompt in the composer to edit (Shell's
   `starter`, filled once by `ChatView`), never sent by itself.

The page replaces the app while it is open (`.app` is `hidden` and `inert`, shortcuts and the context menu are off).
The questions (screens 2 to 6) show a small Wasl and a thin gold bar of segments, filled in the language's direction;
each screen slides in from the way you are going and moves focus to its heading, and the questions announce "Step 2
of 4" politely. Enter continues (not on a button or link, nor while an IME composes), Escape skips, Back appears from
the second screen. Skip puts the screen's fields back as they were (`STEP_FIELDS`; on the honest screen, the memory
switch). On a phone the actions stick to the bottom of the visible viewport (`useVisibleViewport`: `--viewport-top`
and `--viewport-height` from `visualViewport`), so the keyboard never covers Continue. `onDone` gets a `WelcomeResult`
(`personalization`, `memory`, `starter`); the answers are plain `Personalization` fields (`packages/core/src/profile.ts`:
`name`, `tone`, `style`, `formality`, `dialect`, `interests`; `cleanPersonalization` stores `match` and `balanced` as
absent), so they sync with the account, are checked by `PersonalizationSchema` on the gateway and reach the prompt as
one line each in layer 3 (`dialect` as "# Reply language" in layer 1, for messages that show no variety of their
own); the memory switch is saved only when it changed. Settings, Personalization edits the same
fields (`StyleFields.tsx`, with the free text) and can run the welcome again.

**When it shows** (`shouldWelcome`): never to a guest. A signed-out visitor lands in the guest chat with its free
messages (`accounts.guest.messages`, 3 in production), and the welcome follows creating an account: an account created
within the last day (`NEW_ACCOUNT_MS`, from `Account.createdAt`) gets it even with the chats it brought from the guest
session; an older account only before its first saved chat. Either way only once the account's settings are read
(`useSettingsSync` reports ready, so the synced mark is known) and the chats are loaded. An account keeps its mark in
synced settings (`welcomeDone`); without accounts at all the device keeps it (`localStorage['wasl.welcome'] =
'seen'`), before the first saved chat. Each account on a shared device gets its own. The interests' topics (`interestTopics`) lead the home's suggestions afterwards.

**First visit's language** (`suggestLocale` in `packages/core/src/locales.ts`): a device with no stored settings
starts in the language its country speaks, else its browser's first supported language, else its time zone's, else
English. `/api/info` reports `country` from Cloudflare's estimate (`request.cf.country`, else `cf-ipcountry`; `XX` and
`T1` ignored; the answer is `no-store`), and `LOCALE_INFO.ar.regions` lists the 22 Arab League members and Western
Sahara. `useAutoLocale` applies it once, only while the device is `fresh` and nobody has chosen a language
(`localeChosen`); the time zone (`LOCALE_INFO.zones`) is used only when the country is unknown. The country is not
stored or logged.

## Chat addresses and share links

**Addresses.** Every saved chat has an address, `/c/<chatId>`, as in ChatGPT, Claude and Gemini
(`apps/web/src/app/useChatRoute.ts`). `Shell` opens the chat named by the address at load (`chatIdAtLoad`, which also
reads the older `/?chat=<id>` from notifications), and `useChatRoute` keeps the address on the open chat: moving
between chats pushes a history entry, so Back and Forward work; a chat just made from the new-chat page replaces
`/` (`replaceNext`). A new chat and a temporary chat are `/`; the desktop app keeps `/`. The address is only a name:
the chat still comes from the account or this device. While the list loads the view waits; an id the list does
not hold, or a chat that answers 404 when opened, shows "This chat is not available" (`features/chat/ChatMissing.tsx`)
with a New chat button, the same for another account's chat and one that never existed, since the gateway answers
404 for both. Signed out, `/c/<id>` shows the sign-in screen and the chat opens after it. `/c/` is disallowed in
`robots.txt`. Notifications link to `/c/<id>` (`chatUrl`).

**Sharing.** The Share dialog (`features/share/ShareDialog.tsx`, from the chat menu, or Share link under an answer
and in its sheet) has the settings beside a live preview. The preview is `SharedView`, the shared page's own view,
drawing `buildSnapshot` (core `share.ts`), the function the gateway publishes with, so what the preview shows is
what readers get. Settings (`ShareOptions`): the whole chat down to the newest message or a chosen one, or one
answer with its question; show my name (the display name, never the email); pictures and files; sources; tools
used (a search's words or a read link; never memories, tasks, the user's files, the image reader or a summary);
let people continue in their own chat; expiry (never, 1, 7 or 30 days). Defaults: text and sources, continue
allowed, no expiry. Nothing is published until Create link; the chat's queued save is flushed first
(`beforeShare`). A created link offers Copy, a QR code and the native share sheet. A link is a copy: changing a
setting and pressing Update link (`PATCH /api/shares/:id`) rebuilds it from the chat as it is now at the same
address; a whole-chat link made at the newest message is pinned to that message (`lastShared`), so later messages
join only on Update. The dialog opens on this chat's matching link (`matchingLink`: the same answer, else the
whole-chat link) and lists the others; Remove takes one down. Settings, Data lists every link with its status
(expires on, expired), last update and a copy button. Options are kept per link (migration 26, `options` JSON;
links from before read as `LEGACY_SHARE_OPTIONS`); expired links answer 404 and are pruned by housekeeping.

**The shared page.** `/s/:id` (`SharedChatPage.tsx`) adds `noindex` and says it is a read-only copy, with the
expiry when there is one. A missing, taken-down or expired link shows one "not available" page with a way to start
a chat. With continue allowed, "Continue in my chat" opens `/?fork=<shareId>` (`app/useForkShare.tsx`): signed in,
`POST /api/shares/:id/clone` copies the shared messages into a new chat of the account and it opens; a guest
chooses a copy in this browser (`chatFromShare` from the public copy) or Sign in, which keeps `?fork` so the copy is
made after; on a gateway without accounts the parameter is dropped. The copy has fresh ids and only the shared
text, pictures and files: no sources, steps or tie to the link, its chat or the sharer. `?fork` leaves the
address once handled, so a reload does not copy again.

**Privacy.** A copy never carries the account's id or email, the chat id, reasoning, developer details, checks,
ratings, errors, memories or tasks. Another account's link is 404 like a missing one, never 403. The public copy
is `no-store` with `x-robots-tag: noindex, nofollow` and limited to `SHARE_READ_IP_LIMIT` reads per address; clones
count against `SHARE_CLONE_LIMIT` before the lookup, so guessing ids costs the same as using them. Owner data routes
(`/api/chats*`, `/api/projects*`, `/api/settings`, `/api/shares*`, `/api/auth/*`, `/api/account/*`) answer
`no-store` unless they set their own cache header (`OWNER_DATA` in `server/src/app.ts`), so a shared computer's
cache keeps none of it.

## Kids accounts

Wasl 0.5.1 adds kids accounts with parental controls, after Google Family Link and ChatGPT's parental controls. The
contract is `packages/core/src/family.ts` (routes in its header, `KID_BANDS`, `KID_LIMITS`, `FAMILY_ERRORS`); the
gateway is `server/src/routes/family.ts` and `server/src/store/family.ts`; the app is Settings, Parental controls
(`features/settings/FamilyTab.tsx`), three welcome steps and `features/kids/`.

```mermaid
sequenceDiagram
  participant K as Kid account
  participant G as Gateway
  participant P as Parent account
  K->>G: POST /api/family/requests as child, parent email, band
  G->>G: users.kid_band set, family_links row pending
  G-->>P: notification and push, open Settings Parental controls
  P->>G: POST /api/family/links/id/accept
  G-->>K: notification, link active
  P->>G: PATCH controls, GET activity
```

- **Storage.** Migration 27: `users.kid_band` (null for a regular account) and `family_links` (parent, child, band,
  `pending` or `active`, who asked, `web_search`, `daily_messages`). A unique index on the child keeps one parent and
  one waiting request; a parent has at most `KID_LIMITS.children` (5). Decline and cancel delete the row.
- **Either side asks.** `as: "child"` (the welcome) makes this account a kids account at once and asks the parent;
  `as: "parent"` asks another account to become your kid account, which takes the band when it accepts. The parent
  must already have an account and may not be a kid. Both sides are told through the notification bell and Web Push
  (`/?settings=family`); no email is sent. 20 requests, answers and changes an hour per account (`FAMILY_USER_LIMIT`).
- **What the gateway enforces**, from the account, whatever the app sends (`kidRules`): no Think, memory, project
  instructions, link reading, scheduled tasks, developer mode or telemetry; web search and Check this answer only
  when an active link has `web_search` on (off by default and with no link); the smaller of the plan's and the
  parent's daily messages (`KID_LIMITS.defaultMessagesPerDay` 50, choices 20, 50, 100); shares, API keys and `/api/v1`
  answer 403 `kid_account`; a kid's scheduled task is cancelled when it comes due. The hidden prompt gets a
  "# Kid account" section for the band (`router/kids.ts`): the age's voice, then the protections every age gets.
- **What a parent sees.** `GET /api/family/links/:id/activity`: messages per UTC day for `KID_LIMITS.activityDays`
  (7), the number of chats, the last activity and today's limit. Never a chat, a title or an answer. Controls: daily
  messages, web search and the band.
- **Leaving.** The parent can stop supervising at any time; from 13 the child can too (under 13: 403
  `family_protected`). A kid account with no parent can switch back with `DELETE /api/family/kid`; one with a parent
  cannot delete itself (`family_protected`).
- **The app.** The welcome asks "who will use this account" (me or my kid), then the age range (none preselected)
  and the parent's email, only on its first run for a signed-in account; a kid skips the voice and address steps and
  "before you start" says what the parent sees. Settings, Parental controls shows a kid its parent and the same
  sentence, and a parent its requests, each child's week as meters and the controls. A kids account gets
  `data-kids` on the root (`useKidsLook`, `styles/kids.css`: bigger type and targets, bright chips, a bouncier
  Wasl), a Kids badge under Beta, its own home line and starting points (`KidStarters`), no projects, Share, Think
  or Developers, and the search pill only when its parent allows search (`useKidSearch`).

## Data and privacy

- Where chats live depends on the connection (see "Client storage"): in the signed-in user's account on the
  hosted service, or in IndexedDB on the device (`apps/web/src/services/localStore.ts`) for local models and
  for a gateway without accounts. Temporary chats are never written anywhere: `useChats` keeps them in memory only
  (leaving one or reloading the page removes it), the sidebar and search never list them, their unsent draft is not
  kept in sessionStorage, their requests carry no memories and offer no memory tools (`request.ts`), the gateway
  offers them no `schedule_task` (`ChatRequest.temporary`), and they get no server-written title or follow-ups,
  ratings or feedback form. Their messages still go to the model to be answered and count toward the day's
  messages. The app makes the mode plain (`features/chat/temporary/`, `styles/flow.css`): a dashed "Temporary chat"
  pill with an eye-off mark in the header, an explanation in place of the new-chat greeting (not saved to history
  or search, no memories, deleted when you leave or reload), a smoky tint easing in at the top of the column, a
  dashed composer outline, a greyed Wasl, and "Temporary chat: deleted when you leave it" under the composer.
  Leaving asks no confirmation: the explanation is on screen before and during the chat, as in ChatGPT, and a
  confirmation on every switch would punish the quick throwaway question the mode is for.
- Settings live in `localStorage` under `wasl.settings`; `public/boot.js` reads them before first paint so the
  theme and text direction never flash. When signed in, every setting except the connection is also saved to
  the account (`GET`/`PUT /api/settings`, `hooks/useSettingsSync.ts`) and follows the user to other devices.
  At sign-in the account's copy wins, except the language: it does only when the account has `localeChosen`
  (someone picked it on the sign-in screen or in Settings); otherwise the language this device shows carries
  over and is saved to the account (`mergeOnSignIn` in `hooks/settingsStore.ts`). A new account is seeded from
  the device, so a language picked before signing up carries over too.
- The Terms of Service, Privacy Policy and Acceptable Use Policy (`/terms`, `/privacy`, `/acceptable-use`)
  describe this section in plain words. Their text is Markdown in `apps/web/src/features/legal/content/`, one
  file per page and language, marked "Draft, pending legal review". A change to what is stored, who processes
  it or how long it is kept changes `privacy.en.md` and `privacy.ar.md` in the same commit. Changing a page needs
  no code: edit both languages' files and commit (`docs/legal/README.md`); `apps/web/test/launch.test.tsx` checks
  that both languages have the same sections and links, use only the Markdown subset `markdown.ts` draws, and carry
  a "Last updated" line. The Terms cover paid plans (30-day passes, no automatic renewal), refunds (charged in error:
  in full; within 14 days: the whole days left; a fault of ours over 3 days: days added or refunded) and the
  Enterprise API; refunds are made by hand in Paymob's dashboard. Since 2026-12-07 the texts are written from the
  code: the Privacy Policy opens with a short version and names what goes with each message (country and city from
  Cloudflare, time zone, locale, memories, guests included), guest chats, temporary chats, scheduled tasks and
  notifications, every service that processes data and where, retention per kind of data, and how to use each
  right; the Terms add guest chat, "Wasl is an AI", features that act for you, and complaints through the Consumer
  Protection Agency; the Acceptable Use Policy adds how rules are enforced, the limits of the safety check and
  takedowns for shared links. `docs/legal/RISK_REGISTER.md` lists the open legal risks (PDPC licence, transfers
  abroad, child safety, minors, sensitive data) with owners, costs and runbooks.
- Chat content goes only to the connection the user chose: the Wasl server the app was loaded from (web), the
  hosted server or local Ollama (desktop). Settings, Data lets the user export every chat as JSON, import a
  file, and delete every chat; Settings, Account deletes the account and all of its data. Thumbs up or down
  on an answer is sent to the server (with the model id) only when signed in. "Feedback and usage insights"
  below covers what else reaches Saqr Tech and the switches that stop it.
- `accounts.mode` in `WASL_CONFIG` picks one of two gateways. `"off"` (the default) is stateless: no accounts,
  no database, chats stay on each device. `"required"` is the hosted service: every chat needs a signed-in
  account, and chats, synced settings, share links and feedback live in the gateway's database (`node:sqlite`
  on Node, D1 on Workers, the same SQL through `server/src/db/`). The gateway never logs message content.
- Hosted chats are stored one row per message (D1 caps a row at 2 MB). Share links are snapshots built on the
  server (see "Chat addresses and share links"); by default text and web sources only, and pictures, files, the
  sharer's name and the tools used only when the sharer turns them on. Signed-in users see each link's status,
  copy it and take it down in Settings, Data, one at a time or all at once (`DELETE /api/shares`, after a confirm).
- A temporary chat is never written anywhere. "Keep chat" in its header (not while an answer streams) clears
  `temporary` and saves it from then on as an ordinary chat; its earlier answers still used no memories.
- The welcome on a new chat sends the account's name, newest chat titles, next task, country and (memory on) saved
  memories to the smallest model; the line is kept only in memory (3 hours) and in the tab, never in the database.
- "Popular on Wasl" keeps, per UTC day, which catalogue topic an account's new chat was about (`topic_daily`), with a
  one-way hash instead of the account id and never the text, for 30 days (see "New-chat home").
- Plans and payments (`checkouts`, `subscriptions`), API keys (`api_keys`, only a SHA-256 of each key) with their use
  per day (`api_usage`), and model tokens and cost per account, day and provider (`model_costs`, no text) are kept
  as "Plans, payments and business API keys" says; deleting the account removes all of them.
- Beta models on notebook endpoints process chat content on Kaggle or Colab machines. The app shows a Beta
  badge on a beta channel and a Beta tag on those models, and their descriptions say where they run.
- Spotlight, Wasl's own sponsored cards, keeps only daily impression and click counts per campaign and placement
  (`spotlight_daily`); the card is chosen on the device (see "Spotlight").

## Spotlight (sponsored cards)

Wasl's own native sponsored cards, built for a $0 budget, a strict CSP and a privacy-first product: no ad network,
script, pixel, tracker or remote image. The contract is `packages/core/src/spotlight.ts`.

- **Campaigns** are written by the owner in `/admin`, section Spotlight (`features/admin/SpotlightSection.tsx`,
  `SpotlightForm.tsx` with a live preview): sponsor, headline (60), text (140), button, an https link (the card
  shows its host), an icon from `SPOTLIGHT_ICONS` (the app's own set), language (`any`, `en`, `ar`), countries,
  target topics (`TARGETABLE_TOPICS`), placements (`home`, `answer`, `plan`), UTC start and end
  days, a daily impression cap, a weight, a status (draft, active, paused) and `house` for Wasl's own cards (sharing,
  Saqr products, Wasl Plus only while payments are on), which show only when no paid campaign matches. The section
  sits between Shared conversations and System, after the launch sections (Costs, Resources, Payments, Inspector
  guard). Routes in
  `server/src/routes/adminSpotlight.ts` (admins only, JSON POSTs behind the Origin check, an `admin_action` log line
  per change); rows in `spotlight_campaigns` (migration 18, the checked campaign as JSON).
- **The list** (`GET /api/spotlight?lang=`, `routes/spotlight.ts`) is the same for everyone in a country
  (`requestCountry` in `routes/info.ts`, the same reading `/api/info` reports as `country`: Cloudflare's
  `request.cf.country` or `CF-IPCountry`, XX and T1 ignored, not stored) and language: active campaigns whose dates
  include today, under their daily cap, paid before house, at most 50, with only what a card shows and what the
  device matches on. No session is read. Kept per isolate for a minute (`cachedLiveCampaigns`, dropped after an
  admin change) and `private, max-age=300` in the browser, so a cap can overshoot by a few minutes of traffic.
- **The choice** is made on the device (`features/spotlight/select.ts`, pure): after an answer or in a plan, only a
  campaign that targets the chat's topic (`classifyTopic` on the last message the user wrote); on a new chat, one
  that targets an interest (`interestTopics` of `Personalization.interests`, the welcome's choices, in the user's
  own order, then the memory topics from `/api/welcome`, then `interestsFrom` the recent chat titles) or one that
  targets nothing. `SENSITIVE_TOPICS` (health, wellbeing, news, budget, parenting) can be neither
  targeted nor matched. Paid before house, then by weight with a seeded draw. Device caps (`deviceState.ts`): at
  most one card per three answers in a tab (so never two answers in a row), four a day, never the same card twice
  in a tab; "Hide this sponsor" and "Fewer like this" (30 days) are kept in localStorage.
- **Where:** `features/spotlight/Places.tsx`. One compact card after a new chat's row of starting points
  (`Home.tsx`, `.home__starts`; on a phone, where the composer and that row sit at the bottom, it goes above the row
  so nothing comes between the ideas and the box), one under the newest answer below its follow-ups inside
  `.messages__inner` (`MessageList.tsx`, so the chat end's side control still clears it), or one "Sponsored pick"
  row at the end of that answer's plan card (`rich/PlanCard.tsx`; a fenced plan in the answer lets a plan campaign
  take the row instead). Never inside the answer's text, never while any answer streams, only for an answer that
  finished in this view (not one opened from history), never in a temporary chat, never off a Wasl server, never on
  the new chat the welcome ends on (no saved chat yet; the welcome page itself hides the app, so nothing is seen or
  counted under it), never for an ad-free account (`Account.adFree`: `GET /api/auth/me` sets it for admins and for
  an account whose `subscriptions` row is a paid plan now, `subscriptionOf` in `store/billing.ts`). `useSpotlightEnv` in `ChatView` decides once per answer (`session.ts`) and provides
  `SpotlightContext`; anything outside it (shared pages, tests) draws nothing.
- **The card** (`SpotlightCard.tsx`, `styles/spotlight.css`) is labelled "Sponsored" (or "From Wasl"), names the
  sponsor, and has "Why am I seeing this?" (the topic or interest it matched, and that it was chosen on the
  device) and a menu with "Hide {sponsor}" and "Fewer like this". The link opens the sponsor's site directly with
  `rel="sponsored noopener noreferrer"` and `target="_blank"`.
- **Counting:** `POST /api/spotlight/event` `{ campaignId, placement, kind }`, sent with `fetch` `keepalive`, adds one to
  `spotlight_daily (campaign_id, day, placement, impressions, clicks)`; there is no user, session, address or
  device column. An impression is sent once per card and place when half of it has been on screen. Events for a
  campaign that is not live, or for a placement it does not run in, are dropped; 120 per address per 10 minutes.
  The admin section shows impressions, clicks and click rate per campaign over the period, and per day.
- **Setting:** "Show sponsored cards based on my interests" (Settings, Data; synced `spotlightPersonal`, on by
  default). Off: no cards after answers or in plans, and only house cards that target nothing on a new chat.
- Selling campaigns by hand is described in `docs/SELLING-SPOTLIGHT.md`.

## Help, contact and the installed app

For people who are new to AI assistants, on mid-range phones and slow networks.

- **Help center** (`features/help/`, lazy): the sidebar's Help row and the right-click menu's Help open a dialog
  with five tabs (WAI-ARIA tabs like Settings: one tab stop, arrows in reading order): what Wasl can do (with an
  example prompt each and where to be careful), how to do the everyday things (dictation, attachments, editing,
  Try again and its variants, copy and share, finding a chat, temporary chats, text size, installing), privacy in
  plain words with a link to the policy, common questions (the free allowance comes from `ACCOUNT_LIMITS`), and
  Contact us. Every line is an i18n key (`help.*`) and must match the code and the privacy policy.
- **Contact us:** a signed-in account picks a topic (`CONTACT_TOPICS`) and writes up to 2,000 characters;
  `POST /api/feedback/contact` stores it in `contact_messages` (migration 24) with the account id, 5 an hour per account (`CONTACT_USER_LIMIT`), whatever the feedback switch
  says, since the person sent it to us. Housekeeping removes messages after 365 days and `deleteUser` with the
  account. `/admin` lists them newest first with the sender's email (`GET /api/admin/contact?before=`), so the
  owner replies by email. Guests, device chats and a failed send get the `mailto:` link instead.
- **Installed app:** `services/pwa.ts` registers `public/sw.js` once the page has loaded (production web only,
  never in the desktop app). The worker keeps an offline shell in `wasl-shell-v2`: pages come from the network,
  and when it fails, from the last app page kept (the app then shows its own "cannot be reached" screen, not the
  browser's); hashed `/assets/*` come from the cache first (at most 160, oldest dropped); `boot.js`, the manifest
  and icons are served from the cache and refreshed behind it. `/api`, `/pyodide`, `/preview` and source maps are
  never touched, and an HTML answer is never kept as a script. The same worker carries Web Push.
- **Install offer:** Chrome's `beforeinstallprompt` is kept for later; a new chat shows a quiet card (Install, or
  the Share-sheet steps on an iPhone or iPad) only after Wasl was opened on two days and two chats were kept, at
  most twice, 30 days apart (`offerInstall`, `wasl.install` in localStorage). The Help center's How to tab has the
  same steps at any time.
- **First load:** the first download is the chat itself. KaTeX, the core router, QuickJS, the football sources and
  the local Ollama transport are separate chunks (`@wasl/core` is `sideEffects: false`; the `katex` chunk group
  outranks `markdown` in `vite.config.ts`), and Search, Shortcuts, Help, the welcome, the document panel and the
  code preview load when first opened (`useLatch`). Measured on the login-to-new-chat page at 390 px, 4x CPU and
  DevTools Fast 3G, five cold loads each (2026-12-07): initial JS and CSS 643 to 470 KiB gzip, LCP 15.3 to 12.8 s,
  TBT 161 to 96 ms, CLS 0.006 both. Hashed assets are cached for a year (`_headers`, `webApp.ts` `cacheFor`), so a
  return visit loads only the page.
- **Performance budgets** (2026-12-10; measured against the leader, as SAQR_AGENT_INSTRUCTIONS.md asks). Lighthouse
  12.8.2 mobile defaults (simulated: 150 ms RTT, 1.6 Mbps, 4x CPU, 412x823), median of three runs on production at
  47ce6ee7. "Good" is web.dev's line for Core Web Vitals (https://web.dev/articles/vitals: LCP 2.5 s, INP 200 ms, CLS
  0.1 at the 75th percentile), FCP's is 1.8 s (https://web.dev/articles/fcp), and TBT's 200 ms is Lighthouse's green
  band on mobile (https://developer.chrome.com/docs/lighthouse/performance/lighthouse-total-blocking-time); the score
  weights are Lighthouse's (https://developer.chrome.com/docs/lighthouse/performance/performance-scoring). The first-view
  size budget is the proposal's own: about what the 2026-12-07 work reached (470 KiB) less the catalogues and the
  Markdown renderer.

  | | Budget | Wasl `/` | Wasl `/welcome` | Wasl `/help` | claude.ai/login | gemini.google.com |
  | --- | --- | --- | --- | --- | --- | --- |
  | Performance score | 90 | 61 | 61 | 61 | 98 | 31 |
  | LCP | 2.5 s | 6.7 s | 6.9 s | 6.9 s | 2.1 s | 28.6 s |
  | FCP | 1.8 s | 6.5 s | 6.4 s | 6.4 s | 1.3 s | 15.4 s |
  | TBT | 200 ms | 67 ms | 59 ms | 84 ms | 29 ms | 1,091 ms |
  | CLS | 0.1 | 0.022 | 0 | 0 | 0 | 0.075 |
  | First-view JS and CSS (gzip) | 350 KiB | 623 KiB | 623 KiB | 623 KiB | | |

  chatgpt.com answered Lighthouse with a Cloudflare challenge (403), so it has no row; claude.ai/ redirected to a
  challenge too, so its login page stands in. Claude's login page is the leader to match: its server sends the page's
  HTML (104 kB) and paints in 1.3 s though it downloads 9.4 MB in all. Where Wasl's time goes on `/`: about 93% of
  LCP is render delay. Nothing paints until the whole first-view graph has run (47 files, 638 kB gzip: the entry
  chunk 151 kB, both language catalogues 122 kB, React 67 kB, the Markdown renderer 84 kB though a new chat has no
  answer, one 64 kB stylesheet of which 64 KiB is unused on `/`) and `/api/info` has answered (0.52 to 1.71 s from a
  sandbox); `/api/auth/session` went only after it until 2026-12-10, and `/api/info` read its three settings one
  after another. In order of what they should save: serve `/welcome` and `/help` as HTML from the gateway (the head is
  already built for crawlers) and load `Shell` lazily there; load only the active language's catalogue (55 to 69 kB);
  keep the Markdown renderer off a home with no messages (about 85 kB); split the stylesheet by area. Re-measure with
  the same Lighthouse settings after each, and add the row here. [CONFIRM] the budgets: 90 and the web.dev lines are
  the proposal; Claude's login page meets all of them.
- **First answer budget:** first token p90 under 5 s per route (`evals/src/readiness.ts`, the owner's Moderate bar).
  The 2026-12-10 eval run measured 0.75 to 1.26 s p50 and 2.09 to 6.56 s p90 on the three Groq routes, through a
  local gateway (`evals/baselines/2026-12-10-fixes/summary.md`); `backup-gpt-oss-120b` missed it at 6.56 s.

## Feedback and usage insights

Two kinds of data help Saqr Tech see how Wasl and its models do, each behind a switch in Settings, Data
(`features/settings/PrivacyControls.tsx`, synced settings `usageData` and `improveWithFeedback`, both on unless
turned off). The contract is `packages/core/src/insights.ts`; the gateway code is `server/src/insights/`.

- **Feedback (accounts only).** A thumbs click saves the rating at once. With "Improve Wasl with my feedback" on,
  outside temporary chats, a form opens under the answer (`features/chat/FeedbackPopover.tsx`): reasons
  (`FEEDBACK_REASONS`, thumbs down only), a comment (1,000 characters) and "Share this conversation with Saqr
  Tech", off unless ticked. `POST /api/feedback` keeps reasons and comment on the `feedback` row (migration 12
  adds `reasons`). `share: true` stores a donated sample in `feedback_samples`: the visible path to the answer
  (`pathTo` follows `parentId` when present, else the list), text only, emails and phone numbers replaced by
  `[email]` and `[phone]` (`redact.ts`), at most 256 KB with the oldest turns dropped first, the model's
  `family`, and `prompt_key` (SHA-256 of the turns before the answer). A sample outlives its chat; it goes with
  the account, from Settings, Data (`DELETE /api/feedback/samples`), or after 730 days (housekeeping). With the
  switch off the gateway keeps nothing for a new rating and drops what it had for that answer, and every admin
  query and export leaves the account out (`IMPROVE_ON` over its settings row). Guests rate locally only. After a
  thumbs down the form offers "Report this answer": one category (`REPORT_CATEGORIES`: harmful, incorrect,
  inappropriate, other) and an optional note, sent as the rating's `report` (thumbs down only, else 400) and kept
  on the `feedback` row (migration 19 adds `report`). A plain click keeps it while the rating stays down; a thumbs
  up or new details without one drop it. The insights page lists the newest reports first, flagged, with their
  count in the totals, and `feedback.jsonl` carries `report`. Reports ride on the same switch as the rest of the
  form.
- **Usage events.** With "Share anonymous usage data" on, each chat request carries `telemetry.id`, a random id
  the app makes afresh each UTC day (`services/telemetry.ts`). When the answer ends, `/api/chat` writes one
  `message_sent` event (model, tools, outcome, attachment kinds, locale, time to first word, total time, tokens,
  web search allowed) to Workers Analytics Engine (`TELEMETRY` binding, dataset `wasl_events`, kept 90 days),
  after checking the account's own switch. UI-only actions (share, export, copy, read aloud, regenerate,
  continue, temporary chat, memory saved, feedback form) go to `POST /api/telemetry` as `feature_used`, accounts
  only, 120 per 10 minutes. No event holds content, an account id, an email or an address; the column layout is
  in `insights/telemetry.ts`. Without the binding (Node) nothing is written.
- **Admin console.** `/admin` (lazy `features/admin/`) is for accounts listed in `accounts.admins` with a verified
  email; anyone else gets 404 `not_found` from `/api/admin/*`, and `GET /api/auth/me` adds `admin: true` only for
  them (Settings, About then links to it). Admins also get owner allowances (`ADMIN_MESSAGES_PER_DAY`, 2,000
  messages a day; `ADMIN_CHAT_LIMIT`, 300 chat requests per 10 minutes on the usual counter; the full
  `MAX_STORAGE_BYTES_PER_USER` from the first day) and developer mode: with Settings, About, "Developer mode" on,
  the app sends `debug: true`, and for an admin (only) `preflight` sends one `debug` event before `route` with the
  system prompt, the tools offered, the prompt's estimated tokens, the context window and output room, and the
  turns sent and left out. The app keeps it as `Message.dev`, adds the answer's tokens (`usage`) and its time to
  first text and total time, and shows it folded under the answer; it never goes back to a model, into a Markdown
  export or a share link. The insights page shows ratings per day and model, top reasons, recent comments,
  shared conversations in a dialog, and usage from Analytics Engine's SQL API (`ANALYTICS_ACCOUNT_ID`,
  `ANALYTICS_API_TOKEN`). Exports are JSON Lines, newest first, paged with `?before=` and `x-next-before`:
  `feedback.jsonl`, `samples.jsonl` (rated conversations) and `samples.jsonl?kind=preference` (chosen and
  rejected answers to the same turns in one chat, today a regenerated answer beside the one it replaced).
  Samples from models whose family is `other` appear on the page but never in `samples.jsonl`
  (`.agents/memory/no-third-party-distillation.md`).
- **Owner dashboard.** The same page opens on an overview (`GET /api/admin/overview`, `insights/overview.ts`):
  accounts (new today, in 7 and 30 days, verified, two-step, disabled), accounts with a message and messages today,
  in 7 and 30 days (from `daily_usage`, which housekeeping now keeps `USAGE_HISTORY_DAYS`, 90 days, instead of
  today only), open guest sessions, chats and their bytes, projects, share links, scheduled tasks, push
  subscriptions and the share of good ratings, with small per-day charts for the period, under a row of what needs
  the owner (open incidents, health warnings, until when changes go through without a confirmation), each a link to
  its section. The page is a console: a sticky navigation of sections in six groups (Overview, People and feedback,
  Money, Models and health, Status page, Settings; `features/admin/sections.ts`) beside one section at a time, each
  at `/admin/<id>` so a link or a reload lands on it, Back and Forward move between them (`useAdminSection`); on a
  phone the navigation is a sideways-scrolling row of pills and a table becomes one card per row (`DataTable`). The
  period (7, 30, 90 days, shown only for the sections that read one) and Refresh apply to the section on screen,
  each with its own loading placeholders, empty and failed states. Accounts
  (`GET /api/admin/users?q=&status=&page=&days=`, `store/adminUsers.ts`) list 25 a page, newest first, searched by
  email or name (`LIKE` with the wildcards escaped) and filtered by state; each opens a drawer
  (`GET /api/admin/users/:id`) with what the account holds and its messages per day. Nothing read there touches a
  password hash beyond "has one", a token, a code, an authenticator secret or chat text. The owner can mark an
  email verified (`POST .../verify`: `email_verified_at` set, the waiting code dropped) and disable or enable an
  account (`POST .../disable`, `.../enable`; `users.disabled_at`, migration 15): disabling ends every session and
  waiting sign-in challenge and cancels its scheduled tasks; password, two-step and Firebase sign-in then answer
  403 `account_disabled` (only after the right password), and `resolveSession` ignores the account's sessions.
  Neither the caller's own account nor another admin can be disabled (400 `cannot_disable_self`,
  `cannot_disable_admin`). Every action is a JSON POST behind the Origin check.
- **Admin protection.** `requireAdmin` (`server/src/auth/admin.ts`) guards every `/api/admin/*` route: `no-store`
  and `x-robots-tag: noindex, nofollow` on every answer, `ADMIN_LIMIT` (300 per 10 minutes) on every request and
  `ADMIN_WRITE_LIMIT` (60) on changes, and step-up for changes: a session counts as confirmed for `ADMIN_REAUTH_MS`
  (15 minutes, `packages/core/src/adminSecurity.ts`) after its sign-in (`sessions.reauth_at`, migration 29) or after
  `POST /api/admin/reauth` with the password, an authenticator code when two-step verification is on (charged to the
  second-factor budget), or a fresh Firebase ID token (`checkOwner`); past it a change answers 403 `admin_reauth`,
  and the console (`withReauth`, `ReauthDialog`) asks the owner to confirm it is them and sends the change again. A
  change that goes through leaves one `admin_action` log line (route, `userTag`, the action) and a row in
  `admin_actions` (migration 29: account, action from `ADMIN_ACTION_KINDS`, the record id in the route, time; never
  the body), kept `ADMIN_ACTIVITY_LIMITS.keepDays` (365) and listed in /admin, Admin activity
  (`GET /api/admin/activity?before=`, 50 a page). The system section (`GET /api/admin/system`, `insights/system.ts`) lists
  the models with their endpoint's host name only and whether each is online (the `/api/models` check), the
  switches and limits the gateway runs with, and `WASL_VERSION` and `WASL_COMMIT` when the deployment sets them.

## Plans, payments and business API keys

Contracts: `packages/core/src/billing.ts`. Server: `server/src/routes/billing.ts`, `routes/apiKeys.ts`,
`routes/openai.ts`, `store/billing.ts`, `store/apiKeys.ts`, `store/costs.ts`, `store/payments.ts`, `payments/paymob.ts`.
Web: the account portal's Plan and usage (`features/account/PlanSection.tsx`, `/account/plan`) and the developer portal
(`features/developers/`, `/developers`); the cost report and
the payments switch are sections of `/admin` (`features/admin/CostsSection.tsx`, `PaymentsSection.tsx`). Setup is in `docs/DEPLOYMENT.md`; the business case in
`docs/MONETIZATION.md`.

- **Plans.** Free, Plus and Enterprise, priced in EGP in `WASL_CONFIG.billing` (defaults EGP 199 and EGP 5,000).
  Each plan offer carries `fullMessages`, what its 30-day ceiling holds with the full models (`economics.ts`), shown
  on `/pricing` and the plan page beside the daily cap; the prices carry no VAT while `vatRate` is 0.
  A paid plan is a prepaid 30-day pass (`PLAN_PERIOD_MS`), not a recurring charge: paying again for the same plan
  extends it from the end of the current period, paying for the other plan starts its period that day and ends the
  running one, which the other plan's card says above its button (`plan.switchEnds`). Under the plans, while the
  legal pages are open, a line says paying accepts the Terms, refunds included (`CheckoutConsent`). A paid plan
  raises the daily message budget (`messageBudget(..., paidPlan(...))`, never below the free one and without the
  new-account cut) in chat, scheduled tasks and `GET /api/usage`. Enterprise adds API requests
  (`apiRequestsPerDay`, default 10,000 a day).
- **The payments switch.** Payments are off until the owner switches them on in `/admin`, Payments
  (`GET`/`PUT /api/admin/payments`). The switch, the public key and the integration id per method (card, wallet,
  kiosk) are one JSON row in `app_settings` (migration 21, key `payments`), with `WASL_CONFIG.billing.paymob` as
  defaults; the secret key and HMAC secret stay Worker secrets (`Settings.paymob`, both or neither). `livePaymob`
  (`store/payments.ts`, cached 30 s per database) is the Paymob client only when switched on with nothing missing;
  checkout and `GET /api/billing` use it, so off means `payments: false` and 503 `payments_off`. Switching on with
  something missing is refused (409 `payments_not_ready`, `missing`); `legal` is missing while the terms and
  policies are unpublished (the `legal_pages` switch), since a buyer accepts the Terms and their refund rules, and
  taking them down later stops new checkouts the same way. `commercialModels` is missing while the running config
  (`settings.config`) has any notebook endpoint or a model marked `use: "preview"` or `"noncommercial"` in a primary
  role (`routing.default`, `small`, `toolCaller`, `reviewer`, or a model people can pick; a backup or a reader alone
  does not count): `commercialBlockers` in `packages/core/src/commercialUse.ts`, owner decision 2026-12-09, since
  Kaggle's and Colab's terms do not allow serving notebooks as a commercial service and a preview model is not for
  production. `resolve` reads it on every call, so a deploy that removes the notebooks clears it and one that adds a
  notebook stops `livePaymob` at once; `AdminPayments.commercial` names the blockers by id for the admin step.
  The callback needs only the secrets, so a
  payment started before a switch-off still extends the pass. `/api/info` answers `payments`; the web app shows
  the plans, Pricing and the developer portal only when it is true (or to the owner, `canUseApi`), `/pricing` is a
  302 to `/welcome` while it is false, and the legal pages drop their
  `::: payments` blocks while it is false.
- **Paymob.** `POST /api/billing/checkout` writes a `checkouts` row (a `wasl-<uuid>` reference and the price),
  creates a payment intention with the secret key (the configured integration ids: cards and wallets at launch, the
  kiosk id left empty so Fawry stays off) and
  answers the Unified Checkout address. Paymob posts the transaction to `/api/billing/paymob`; the gateway checks
  the HMAC-SHA512 over Paymob's 20 fields (`verifyCallback`, constant-time), requires success, not pending, voided
  or refunded, captured (not an authorisation alone), not a child transaction, EGP, and exactly the checkout's amount,
  then in one batch claims the transaction in `paid_transactions` (migration 28, kept after the account is deleted),
  extends `subscriptions` and marks the checkout paid, both guarded by `paid_at IS NULL` and by that claim, so Paymob's
  retries extend nothing and one transaction cannot pay a second checkout (`merchant_order_id` is not signed). The
  claim keeps Paymob's signed order id (migration 35). A settled refund or void (the payment marked `is_refunded` or
  `is_voided`, or a child transaction of its order that is not a capture) takes back the period that payment bought,
  never past now, once (`reverseCheckout`, `paid_transactions.reversed_at`); a plan changed since is left alone. The
  buyer returns to
  `/?billing=done` with Paymob's transaction response appended (`success`, `pending`), which `Shell` sends on to
  `/account/plan?billing=done`, or `?billing=failed` for `success=false` on a payment not pending (`paymentReturn` in
  `app/queryRoutes.ts`; card and wallet only, Paymob sends no kiosk buyer back). The plan itself changes only when the
  callback lands: after `done` the page reads the plan every 5 s until the period moves (or already ends a full pass
  from now), then says "Payment confirmed" with the date; after two minutes without that it says to write to us. A
  failed return says the plan has not changed. Back from Paymob's page re-enables the plan buttons (`pageshow`).
  Unpaid checkouts are pruned after a week.
- **API keys.** An account whose plan has API requests (and the owner's accounts) makes up to 10 keys in the developer portal (`/developers/keys`).
  A key is `wasl_` and 32 random bytes, shown once; the database keeps its SHA-256 and its first nine characters.
  Keys are managed only with a session, and a key is never read as a session (`findApiKey` alone reads the hash),
  so a leaked key cannot mint more or reach the account's chats. Revoking takes effect on the next request.
- **The OpenAI-compatible route.** `/api/v1` is under `/api/*` so Workers runs it before the static assets. A
  request is checked (key live, account not disabled, plan still has API requests), limited per key
  (`API_KEY_LIMIT`, 120 a minute) and charged against the account's requests for the UTC day in one conditional
  upsert on `api_usage`, then run through `runGuarded` like a chat message but with web search, page reads, the
  sandbox, live data and memory off. System and developer messages become the answer's instructions; user and
  assistant text and data: URL images become the turns. Answers are `chat.completion` or SSE
  `chat.completion.chunk`s ending in `data: [DONE]`, with `usage` (and a usage chunk with
  `stream_options.include_usage`).
- **Cost per account.** `meterRun` (`store/costs.ts`) wraps the events of every account's chat, task run and API
  request. It sums each `usage` event by who served the model (`costProvider`: a notebook endpoint is Kaggle, a
  server at groq.com is Groq, Workers AI, else our own) and prices it with the model's `price` (US dollars per
  million tokens) at that moment, in millionths of a dollar. When the run ends, finished, failed or cancelled, one
  batch adds it to `model_costs` (and an API request's tokens to its key's day). Calls outside a run, an account's
  titles and follow-ups (`/api/suggest`) and its welcome (`/api/welcome`), are added the same way by `meterCall`. `GET /api/admin/costs` lists the
  100 costliest accounts of the period with their plan and what they paid. Kept 90 days, like the message counts.

### Unit economics: cost ceilings and cost-aware routing

Formulas: `packages/core/src/economics.ts`; routing: `packages/core/src/router/costRoute.ts`; the ceiling per account:
`server/src/store/economy.ts`; the admin view: `server/src/store/economics.ts` and `features/admin/EconomicsSection.tsx`;
the numbers: `docs/BUSINESS_PLAN.md`; what to do with them: `docs/OPERATING_MANUAL.md`.

- **Real and shadow cost.** `callMicros` prices every call twice: real (what is billed: nothing for a model with
  `price.freeTier`, nothing for Workers AI, whose daily caps stay inside its free neurons) and shadow (list price:
  `price` with `cachedInput` for cached tokens, else `neurons` at `NEURON_USD`). `meterRun` and `meterCall` add both
  to `model_costs` (`cost_micros`, `shadow_micros`, migration 25) with the plan the account held (`plan`). The usage
  events carry `cachedTokens`, and the image reader now yields its own usage, so every call of a message is priced.
- **Ceiling.** A paid plan's net revenue per payment (`netRevenueCents`: the price less VAT, less Paymob's 2.75% + EGP 3
  and the VAT on that fee) in dollars at `usdToEgp`, times `1 - targetMargin`; Free's is `free.sponsorUsd` at the same
  margin plus `free.freeTierUsd` (`ceilingUsd`). All in `WASL_CONFIG.billing.economics`.
- **Economy level.** `accountEconomy` sums the account's `shadow_micros` over the last 30 UTC days against its plan's
  ceiling, counting only days after the plan last changed (`subscriptions.started_at`, migration 35, for a running
  pass; the end of the last pass on Free), so a lapsed or switched pass's spending never holds back what follows:
  `normal`, `lean` from 70%, `brief` from 90%, `over` at 100% (`economyOf`). Owner accounts and
  `enforce: false` are always `normal`. `/api/chat` reads it after the token check and before charging the message:
  `over` is 429 `quota_exceeded` with `limit: "cost"`, `Retry-After` and `resetsAt` (`freedAt`: the day the oldest
  days leave the window enough to drop under the ceiling), with no message charged. Otherwise the level goes to
  `RunDeps.economy`. `/api/v1` answers 429 `insufficient_quota`; a scheduled task fails as `limit`. `GET /api/usage`
  adds `economy: { level, until }`, which `UsageLimitPill` shows at the top of the composer.
- **Routing.** Auto prefers `routing.small` (a chat model; when it is a backup, `withFallback` tries it first within its
  allowance and hands the message to Auto's model if it fails before showing anything) while it is online for a light turn
  (`lightTurn`: the newest message at most 120 tokens, the chat at most 3,000, no image, file, mode, Think, web search,
  link, code, tool hint or format request) and for every message of a `lean` or `brief` account. `lean` and `brief`
  also try the backups cheapest first (`backupOrder`, by `typicalMicros`), notebook backups still last; otherwise they
  keep registry order, where the free tiers come first and the notebooks last (`fallbackModels`). `brief` caps the answer at 700 tokens, each call's input at 6,000 and the message's tool
  passes at 16,000 (`economize`, `turnTokens`), and asks for a short answer (`BRIEF_NOTE`).
- **Admin.** `GET /api/admin/economics` gives per plan the price, net per payment, ceiling, accounts, net revenue,
  billed and shadow cost, margin and accounts by level; every model's calls in the period from `provider_usage`
  (guests included) at today's price; totals, with the shadow cost no account carries; and alerts
  (`margin_below_target`, `accounts_over`, `free_over_carry`, `unpriced_models`, `enforcement_off`). The cost report
  adds each account's shadow cost and level.
- **Not built.** A response cache (the clock, personalization and memories make prompts personal; prefix caching gets
  the saving safely). The safety check (Llama Guard) is not counted per account; its neurons stay inside the free
  daily allowance (`moderation.neuronsPerDay`).

## Growth plan: the Plus waitlist and the owner's numbers

Saqr Tech's growth plan (adopted 2026-12-09) makes Wasl the profit engine and its first audience Egyptian university
students and early-career professionals who work in Arabic and English. Contracts: `packages/core/src/growth.ts`.
Server: `server/src/routes/plus.ts`, `routes/adminGrowth.ts`, `store/plusWaitlist.ts`, `store/dailyCounts.ts`,
`insights/growth.ts`, `waitlist/`. Web: `features/plus/{PlusWaitlist,PlusLeavePage}.tsx`,
`features/admin/{Growth,Reliability,Waitlist}Section.tsx`, `features/admin/WaitlistHub.tsx`, `components/Endorsement.tsx`.

- **Plus waitlist.** While payments are off, a signed-in Free account that is neither an admin nor a kid may join
  (`POST /api/plus/waitlist`, source `limit`, `plan`, `site` or `settings`, its interface language) and leave at any
  time. Joining again keeps the first date. Every answer says why an account may not join (`closed`: `admin`, `kid`,
  `paid` or `payments`). Four places offer it: the usage pill once the day's messages are spent (`spentAction`), the
  plan card in `/account/plan` (while `seesPlans` is false), Settings, Account under the email (`PlusWaitlistSetting`:
  Join the Plus waitlist, or On the Plus waitlist), and the public `/welcome#plus` (`features/site/PlusSection.tsx`).
  The site section reads the plans from `GET /api/pricing` and the session from `GET /api/auth/session` (it has no
  `AccountProvider`); its Join joins an eligible account at once, sends someone signed out to `/account/plan`, where
  the app signs them in and the plan card joins, and tells any other account why from `closed`. While payments are
  live the section is a link to `/pricing`. The card says what Plus first brings (owner, 2026-12-09:
  more messages a day and larger files) against Free, as planned, with the planned price: every number comes from
  the billing config through `PlusWaitlist.free` and `.plus` (`planOffers`), never from the copy. It promises one
  email when Plus opens, with a link to leave. Until then the owner reads `/admin/waitlist` (first joiner first, each
  with where it joined) and may mark accounts he wrote to himself (`POST /api/admin/waitlist/invite`, an admin change
  that asks for the step-up). When `WASL_CONFIG.waitlists.plusOpen` is set, joining closes (`closed: "payments"`) and
  the waitlist hub (below) gives each row one bell notice (`plus_open`, `noticed_at`) and, for a verified email, one
  email (`notified_at`, migration 39). The account's export carries its row (`ChatExport.plusWaitlist`: joined,
  language, source, invited; never imported). The row goes with the account: `deleteUser` and the unverified prune
  delete it by name, and `ON DELETE CASCADE` backs that up (foreign keys are on in node:sqlite, `db/sqlite.ts`, and
  always on in D1).
- **Waitlist hub.** Wasl sends every Saqr Tech app's waitlist email (SShield, Sadim, Nour) and Wasl Plus's from
  saqrcorp@gmail.com over Gmail's SMTP (owner, 2026-12-13: no domain, no paid service). Contract and constants:
  `packages/core/src/waitlists.ts`; server: `server/src/waitlist/` (`config.ts`, `signing.ts`, `apps.ts`,
  `messages.ts`, `leaveToken.ts`, `run.ts`, `admin.ts`), `email/smtp.ts` with the host's socket (`workerSocket.ts`:
  `cloudflare:sockets`, `nodeSocket.ts`: `node:tls`), `store/waitlists.ts` (migration 39: `waitlist_sends`,
  `waitlist_pulls`). Each app keeps its own list and pages; every five minutes, after the status probe, `runWaitlists`
  reports sent jobs an app missed, adds a few Plus bell notices, asks each app for its due jobs
  (`GET /waitlist/api/pending`, signed with `WAITLIST_SIGNING_KEY`: `x-saqr-waitlist: <seconds>.<Ed25519 signature>`
  over method, path with a random `n`, seconds and the body's SHA-256), drops a job whose links leave the app's
  origin, sends up to `perRun` (25) on one SMTP connection inside `WAITLIST_DAILY_CAP` (default 400 of Gmail's 500,
  counted in `daily_counts` as `waitlist:sent:<list>:<kind>`), confirm emails before open emails, records each job so
  it is never sent twice, and reports what is done (`POST /waitlist/api/sent`; a recipient Gmail refused for good is
  reported once and never tried again). Wasl writes every email (English or Arabic per row, plain text and HTML,
  List-Unsubscribe and List-Unsubscribe-Post to the app's leave link, which opens a page with a button). The public
  key is `GET /.well-known/saqr-waitlist-key`. Plus's link to leave is `/plus/leave` (a button, no removal on load)
  posting `POST /api/plus/leave?t=` (an HMAC token per account, no sign-in, outside the Origin check for one-click
  Unsubscribe). `/admin/waitlist` shows every list read live (counts per feature and state, rows, CSV, last good
  read, today's sends against the cap) above the Plus list; an app whose last call failed is on `/admin/health`
  (`AdminHealth.waitlists`). Mondays from 06:00 UTC a summary goes to the same inbox. No log line holds an address;
  `waitlist_sends` keeps app ids only, 90 days.
- **Daily counters.** `daily_counts` (migration 36) holds a name, a UTC day and a count: guest sessions started,
  allowance refusals by limit, how each `/api/chat` answer ended (`countRun` in `routes/chatOutcome.ts`: ok,
  unanswered after a model failure with nothing shown, stopped, other), first-word delay buckets
  (`FIRST_TOKEN_EDGES`), the newest message's script where usage data is allowed (`messageScript`, code and links left
  out), and the status probe's checks and the ones a chat model answered. No account, address or text. Kept
  `COUNT_HISTORY_DAYS` (400).
- **Growth.** `GET /api/admin/growth` reads 8 weeks: active accounts (sent a message), new accounts, guest sessions,
  allowance hits, billed and list-price cost, sign-up cohorts that came back on days 7 to 13 and 30 to 36 (a dash
  until the window is over), the share of Arabic and mixed messages over 28 days, the waitlist and what one Plus
  account nets per week. Admin accounts are left out. Counters start on the day the migration ran (`countingSince`).
  It also lists accounts per sign-up link code, all time (`refs`, below). These are counts from `users` and
  `daily_usage`, like `/admin` Overview's activity: "Improve Wasl with my feedback" (`IMPROVE_ON`) gates feedback
  content, not these counts.
- **Sign-up links.** `?ref=<code>` on any app address names the channel a visitor came from (docs/GROWTH_STUDY.md,
  section 8). `main.tsx` calls `readSignupRefOnce` (`services/signupRef.ts`) before the app renders: a valid code
  (`signupRef` in `packages/core/src/signupRef.ts`: lower-case letters, digits, `-` and `_`, at most 32, at least one
  letter, so never a link, an email or a phone number) is kept in localStorage `wasl.ref` unless the device keeps one
  already, and `?ref=` leaves the address either way. The sign-up and the Firebase sign-in send it as `ref`
  (`SignupRefSchema`: an invalid one is dropped, never refused), and it is forgotten once one succeeds. Only a new
  account stores it, in `users.signup_ref` (migration 40); an existing account never takes one. `/admin/growth`,
  Sign-up links, counts accounts per code (at most 50, owner accounts left out). The privacy policy names it.
- **Reliability (the Beta gate).** `GET /api/admin/reliability` holds the last 30 days to `RELIABILITY_BAR`: a chat
  model answered at least 99% of the probes (the owner's decision of 2026-12-09), the first word within 5 s for nine answers in ten (an upper bound read
  from the buckets), and under 5% of answers unanswered (a Stop is not counted). `met` needs all three over 30
  measured days. Meeting it removes nothing: the owner decides when the Beta label goes.
- **Endorsed brand.** "Wasl, by Saqr Tech" (`brand.endorsed`) under the sign-in logo, in the portal and site footers
  and on the plan card.
- **First-audience suggestions.** `FIRST_AUDIENCE` in `features/home/catalog.ts` (study, summarize, CV, interview,
  presentation, email, maths, translate, Excel) fills the home's last slot and the evergreen fill first; the welcome's
  starters are study, CV, email and explain.
- **Not built.** Selling Plus (payments stay off until the legal texts and model terms clear; `docs/SERVING_TERMS.md`),
  any number published outside `/admin`, and a sender on Saqr Tech's own domain (Gmail until there is one).

## Planner

The Planner is a calendar, task lists and reminders kept in the account, the way Google Calendar, Tasks and Keep keep
them, built into Wasl instead of connected. The contract is `packages/core/src/planner.ts` (its header lists the
routes); the store is `server/src/store/planner*.ts` (migration 32: `planner_plans`, `planner_lists`,
`planner_events`, `planner_todos`, `planner_changes`, `planner_cards`).

- **Items.** An event has a title, a start and an end (or all day), a time zone, an optional weekly or daily repeat and
  `remindBefore` minutes. A to-do sits in a list, may have a due day and `remindAt`; a reminder is a to-do in the
  account's Reminders list. A plan groups the events and to-dos Wasl made for one goal ("Move to Alexandria", "Launch the shop").
  Ids are a letter (`e`, `t`, `p`, `l`, `c`) and ten base36 characters.
- **Tools.** `planner_add`, `planner_edit` (`effect: 'write'`) and `planner_read` (`tools/planner.ts`) are offered only
  to a signed-in account with a database, never a guest, a kid or a temporary chat, and only when the last two user
  messages hint at plans (`router/toolChoice.ts`). The backups keep them. A tool writes through `RunDeps.planner`
  (`PlannerSink`, `plannerSink` in `store/plannerWrites.ts`), with the step id as the change's key.
- **Cards and Undo.** Every write returns a `PlannerCard` on `tool_result.planner`, stored with the step and drawn in
  the chat (`features/planner/PlannerCard.tsx`) with Undo. A batch is `proposed` instead of `applied` (Save, Discard)
  when the user's "Let Wasl change my Planner without asking" switch is off (`ChatRequest.planner.auto: false`), when it carries more
  than `PLANNER_LIMITS.autoApply` (40) items, or when it removes an item the user made. `planner_changes` keeps each
  item's before and after for `undoDays` (30); `POST /api/planner/undo`, `/save` and `/discard` act on a card by step
  id. A plan, checklist or steps card in an answer has Save to Planner (`POST /api/planner/import`, the user's own
  write, always applied, idempotent by step id).
- **Reminders.** The cron (`runDueReminders`, `server/src/tasks/reminders.ts`, after the scheduled tasks) takes due
  reminders under a lease, sends a `reminder` notification and a Web Push to `/planner`, and moves a repeating one to
  its next occurrence. No model runs and no message is charged.
- **Intake.** Help with the user's own situation or goal comes first, questions after (docs/PRODUCT_PRINCIPLES.md,
  rule 6). The hidden prompt carries the general lines ("How to answer": answer on named assumptions, then at most two
  questions that would change it; acknowledge how the user feels, listen first when they are low); a message about a
  goal, a deadline, planning, organising or overwhelm, in English, Arabic or Egyptian Arabic and in any domain
  (`wantsIntake`, `router/intake.ts`), or one with plan words, also gets `intakeNote`: their feeling acknowledged in a
  sentence, a first plan from what they gave with its assumptions, saved with `planner_add` once the dates are theirs
  (else shown with an offer to save), then at most two questions and an invitation to send files, notes, photos or
  links.
  The same match offers the Planner tools (`router/toolChoice.ts`), so the turn that has the facts can save them.
- **One column.** Answers are never split into bubbles. Multi-bubble replies (`<wasl_next/>`) were removed on
  2026-12-08; saved chats and models may still hold the marker, so a line holding only it, outside a code block, is
  blanked in the stream (`router/callText.ts`, `maybeNextMark` holds a partial line back), in history
  (`router/history.ts`) and in the app (`withoutNextMarks`, `packages/core/src/nextMarks.ts`).
- **Page.** `/planner` (lazy, inside the shell) is calm and flat, after Things, Sunsama, Structured and Notion
  Calendar, and the research in the pull request that made it (a plan quiets an unfinished goal, an if-then plan is
  kept more often, about four chunks at a glance, a kind response to a slip). The accent is only for a ticked box,
  today and the now line; events are neutral blocks, never a colour per tag.
  - the bar (`PlannerHeader.tsx`, the chat header's shape): the day, the week's range or the month as the heading
    (`headingOf`), Today, the arrows, Day, Week or Month, More (exports, a plan's actions) and the bell;
  - Day, one column: on a phone a week strip (`WeekStrip.tsx`); the add field (`QuickAdd.tsx`, `quickParse.ts`: a
    date, a time, a length, a repeat and the kind read as typed, shown as quiet text at its end); Tasks
    (`DayTasks.tsx`, `dayList.ts`): on today "N tasks from earlier days" folded with Move to today beside it and no
    red, today's tasks without a time (each with Move to tomorrow and Schedule in its menu), "N done" folded, and
    Close the day; then Schedule, the hours (`DayTimeline.tsx`, `timeline.ts`: neutral blocks, overlaps side by side,
    a timed task with its round check, a 1px now line, widened to hold now with `hoursWithNow`; in the page's own
    scroll, never a pane inside it; on today from an hour before now, the earlier hours folded behind Earlier hours,
    `shownHours`; each label beside its line). Beside it on a wide screen: a mini month (`MonthGrid` `mini`) and
    the plans (`PlanRows.tsx`, `plans.ts`: "1 of 4 done · 19 days left"; a row shows only that plan's items; Replan
    with Wasl opens the plan's chat with a request in the composer, never sent on its own). A task with a time is on
    the hours only, never also in the list;
  - Week (`WeekBoard.tsx`): seven columns of compact rows (an event as a neutral block, a task with its check); a
    task drags to another day (`useDragToDay.ts`); stacked on a phone;
  - Month (`MonthGrid.tsx`, `calendar.ts`): an ARIA grid on a `<table>` (one tab stop, arrow keys in reading
    direction, Home, End, Page Up and Page Down), three titles a day and "N more", a day opens its Day; on a phone a
    mini month of dots with the day's list below.
  - Close the day (`CloseDay.tsx`, `closeDay.ts`): each open task due by today gets a place (Tomorrow by default, Next
    week, No date, Let it go; a timed one keeps its time), then tomorrow's first step as a task and a half hour written in the Planner's clock, then a
    calm ending that names what got done; one Undo for the whole close, shown once the dialog has closed.
  With a mouse or a pen a task or a block drags to a quarter hour (`useDragToTime.ts`) or another day; a focused block
  moves 15 minutes with Alt+ArrowUp or Alt+ArrowDown; a finger uses the row's menu and the edit dialog. Done, move,
  delete and close each show Undo.
  Every item is edited through the routes above; other devices refresh on `{ k: 'planner' }` (Live sync). Deleting
  the account deletes every planner table.

## Connected apps

An account can connect Google Calendar and Notion (`docs/CONNECTIONS.md` has the design, the research and why
Spotify is not one). The contract is `packages/core/src/connections.ts` (`CONNECTION_APPS`, `CONNECTION_LIMITS`, the
card and step schemas; the routes are its header); migration 33 holds the rows.

- **Connect.** Settings, Apps (`features/connections/AppsTab.tsx`, shown when `ServerInfo.connections` lists an app,
  signed in and not a kid) opens `ConnectSheet`, which posts `POST /api/connections/:app/start` with `read` or
  `write`. The gateway stores a one-time state (SHA-256 at rest, 10 minutes, bound to the account and app) with a
  PKCE verifier and answers the provider's URL; the provider returns to `/api/connections/:app/callback`, which needs
  the same session, swaps the code, checks the granted scopes (none for events: `scope`; write not granted: read),
  seals the tokens (`connections/vault.ts`) and redirects to `/?settings=apps&connected=<app>` (or `connect_error`)
  with no referrer. `takeConnectResult` reads and strips those parameters.
- **In a chat.** The "+" menu has a switch per connected app for this chat (`useChatApps`, `wasl.apps.off`); the
  request carries `ChatRequest.connections` (never for temporary chats). The chat route builds `chatConnectors`
  (`connections/sink.ts`) for the same accounts as the Planner (`taskOwner`: no guests, no kids), and preflight
  offers `calendar_agenda`, `notion_search` and `notion_read`, plus `calendar_add_event` and `notion_add_page` with
  write access, when the last messages hint at the app (`router/toolChoice.ts`). Reads call the app at once
  (Google's Calendar MCP server, `connections/google.ts`; Notion's REST API, `connections/notion.ts`) through
  `connections/access.ts`, which refreshes a token a minute before it expires or once on a 401.
- **A change.** A write tool returns `tool_result.connector`: a `ConnectorCard` in state `proposed`. The gateway
  stores the checked proposal and the card under (account, step) and writes nothing. The card
  (`features/connections/ConnectorCard.tsx`) posts `/api/connections/confirm` (with the person's edit of the title or
  time), `/discard` or `/undo`; `connections/actions.ts` claims the row so two taps write once, sends exactly the
  stored proposal (an event with no attendees and `notificationLevel: NONE`; a page under a page or database the person shared),
  and Undo deletes that event or trashes that page within 30 days. `setConnectorCard` puts the new card on the step.
- **Planner.** `features/connections/GoogleDay.tsx` shows the day's events under the Planner's day list from
  `GET /api/connections/google_calendar/events`, read-only, each linking to Google Calendar; nothing when not
  connected.
- **Remove.** `DELETE /api/connections/:app` revokes at the provider (RFC 7009 for Google, Notion's revoke) and then
  forgets the row; deleting the account does the same for every connection after the response. A grant the
  provider stopped honouring removes the connection, so the row shows it is gone.

### MCP servers and calendar feeds

Connections that need no client id (`docs/CONNECTIONS.md`, "Connections without a client id"); contracts
`packages/core/src/mcp.ts` and `feeds.ts`, migration 34 (`mcp_servers`, `mcp_flows`, `mcp_actions`,
`calendar_feeds`). `/api/info` answers `mcp: true` and `calendarFeeds: true` when the gateway has a database,
`CONNECTIONS_KEY` and page fetching.

- **Add.** Settings, Apps (`McpSection`, `AddServerDialog`) posts `POST /api/connections/mcp`. `connections/mcpAdd.ts`
  checks the address, opens a session (`@wasl/core` `mcp/client.ts`: Streamable HTTP, JSON or event stream, the
  session id and protocol version on later requests) and lists the tools (`mcp/tools.ts` `toolInfo`: names checked,
  descriptions cut, schemas narrowed) before it stores anything. A 401 with no token runs `connections/mcpOAuth.ts`:
  protected resource metadata, authorization server metadata, then a Client ID Metadata Document or Dynamic Client
  Registration, PKCE and `resource`; the flow is sealed in `mcp_flows` under a hashed state and the callback
  (`/api/connections/mcp/callback`) checks the session and `iss`, swaps the code and stores the server. The same
  address added again replaces its row under the same id and slug.
- **In a chat.** The "+" menu (`useChatApps`) has a switch per server and one for calendar feeds; the request carries
  `ChatRequest.mcp` (server ids) and `feeds`. The chat route builds `chatMcp` and `chatFeeds`; preflight offers
  `calendar_feeds` when the words are about time and at most six `mcp_<slug>_<tool>` tools (`pickTools`). How each
  call runs is `toolAccess` (`mcp/tools.ts`): a tool the server marks read-only, or a reading tool of one of Wasl's
  own picks reached with no token (`mcp/catalog.ts` `trustedServer`), runs at once through
  `connections/mcpAccess.ts` (a fresh session per call, an OAuth token refreshed a minute before it expires or once
  on a 401). A reading tool of any other server first asks to allow the server in this chat: a card with the
  arguments (`McpCard.first`) and Allow; once allowed (`store/mcp.ts` `allowedServers`), its reads run at once in that
  chat. Any other call is stored in `mcp_actions` with its card (`tool_result.mcp`) and runs exactly as stored on
  `POST /api/connections/mcp/confirm`.
- **Feeds.** `POST /api/connections/feeds` reads the feed once (`connections/feeds.ts` `readFeed`: up to 3 redirects,
  each checked; 5 MB; `BEGIN:VCALENDAR`), seals its address and keeps the host. `@wasl/core` `ics/` parses VEVENTs and
  expands RRULEs on the event zone's wall clock; parsed events are kept per isolate for 15 minutes. The Planner's
  `FeedDay` reads `GET /api/connections/feeds/events`; `calendar_feeds` reads the same through `FeedSink.agenda`.

## Live sync

One account's open copies of the app (tabs, browsers, phones) see each other's changes without a reload. The gateway
never pushes data: it tells the other copies *what* changed, and each reads it through the usual account routes, so
every rule on those routes (ownership, `If-Match`, `readStored`) still holds. The contract is
`packages/core/src/sync.ts`.

```mermaid
sequenceDiagram
  participant A as Phone
  participant G as Gateway
  participant H as AccountSyncObject
  participant B as Laptop
  B->>G: POST /api/sync/ticket
  G-->>B: ticket (60 s)
  B->>H: GET /api/sync/connect?ticket=...
  A->>G: PUT /api/chats/:id (x-wasl-sync: phone)
  G-->>A: 204
  G->>H: publish chat id, at, busy (after the response)
  H-->>B: [{"k":"chat","id":"...","busy":true}]
  B->>G: GET /api/chats
```

- **Notices.** `SyncNoticeSchema`: `chat` (`at`, the new `updatedAt`; `busy`, an answer still streaming into it),
  `chat-gone`, `chats` (every chat deleted), `projects`, `settings` (`at`), `notifications`, `shares`, `tasks`, and
  `peers` (gateway to app: how many devices listen). Ids, versions and counts only: never a title, a message, a
  memory or a setting, so a socket that outlives its session leaks nothing.
- **Publishers.** Routes call `syncAfter` (`server/src/sync/link.ts`) once a write is stored: chats (put, patch,
  delete, delete all), projects (a delete also sends `chats`, since its chats moved out), settings, shares (create,
  update, delete, delete all; clone sends a `chat`), tasks (cancel), and `tasks/notify.ts` (`syncNow`, from the cron:
  `notifications` and the chat a task wrote into). The notice goes out after the response (`afterResponse`); a
  failure is a `sync_publish_failed` log line and never fails the write.
- **Who hears it.** Each write carries `x-wasl-sync: <device>` (`SYNC_HEADER`, `services/api.ts` on every non-GET
  request); the hub leaves that device out, and skips the publish when the header says `<device>; alone` (the app's
  socket says it is the only one listening). A write without the header (old apps, the desktop, the API) reaches
  every device.
- **Tickets.** `POST /api/sync/ticket` (signed in, 60 per account per 10 minutes, `no-store`) seals the account,
  the session's public id and the device with AES-GCM under a key derived by HKDF from the gateway's own secret
  material (`server/src/sync/ticket.ts`, info `wasl sync ticket v1`); it lives 60 s and only opens a socket. Without
  any server secret the key is random per process, which works on one Node process but not across Worker isolates.
- **Hubs.** `SyncHub` (`server/src/sync/hub.ts`) holds an account's sockets: at most `SYNC_LIMITS.sockets` (12; past
  it the oldest closes with 4008 and waits `evictedMs`), each closed past `socketMs` (1 h) on the next publish with
  4000 so it opens again with a fresh ticket (the session is checked again). On Workers it is `AccountSyncObject`
  (`server/src/sync/durableObject.ts`), one Durable Object per account (`idFromName`) on the `SYNC` binding, with
  hibernatable sockets and `ping`/`pong` as a runtime auto-response, so a heartbeat never wakes the object. On Node it
  is `nodeSync()` (`server/src/sync/nodeHub.ts`) on the gateway's own HTTP server: one process only.
- **Revoke.** Ending sessions closes their sockets with 4001 (`syncRevoke`, `Revoke` is `{ only }`, `{ keep }` or
  `{ all }`): sign-out, ending one session, sign out other devices and a password change (all but this one), a reset
  and deleting the account (all). Not yet live: an admin disabling an account, two-step changes and Firebase linking;
  those sockets end within the hour and cannot get a new ticket.
- **The app.** `services/sync/client.ts` keeps one socket per browser: the tabs of an account elect a leader with a
  Web Lock (`wasl-sync:<account>`), and a `BroadcastChannel` carries what the leader hears, and what each tab saved
  itself (`told`), to the others. It pings every 30 s while visible and every 120 s while hidden, drops a socket silent
  for 10 s after a ping, and reconnects with full-jitter backoff (1 s to 60 s); coming back after a gap reads
  everything once (`resync`). Without a socket (the desktop, whose CSP allows only HTTP; `LIVE_SYNC=off`; old servers)
  it reads everything on focus, at most every 30 s. Notices within 250 ms become one `SyncPlan`
  (`services/sync/plan.ts`); `useLiveSync` refreshes the chat list (`mergeList` in `hooks/chatMerge.ts`: a rename
  elsewhere is taken, a chat newer here or with queued writes is kept, an open chat newer elsewhere is read again, a
  deleted one goes), the projects and the usage meter; `useSettingsSync` pulls settings newer than its own;
  `useNotifications` reads the bell and stops polling while live. Shares and tasks are announced but nothing on the
  page refreshes them yet.
- **Answering elsewhere.** A save made while an answer streams carries `busy`; other copies show "Wasl is still
  answering this chat in another tab or on another device" above the composer (`ChatNotices`, `useBusyElsewhere`)
  until a `busy: false` save, the chat's deletion, or `busyMs` (10 min). The account store reads such a chat without
  the half-written answer (`withoutRemoteAnswer`), so it is never shown as stopped.
- **Cost on the Free plan.** Durable Objects allow 100,000 requests a day, shared with `NotebookHubObject`. Per
  account, each socket open is a request, each publish one more, and incoming WebSocket messages bill 20 to 1; with
  auto-responses the heartbeat should not wake the object, though whether Cloudflare counts those messages is not
  documented. A busy account (two devices, 150 messages a day, each two to three saves, one reconnect an hour) is
  about 500 requests a day, so the Free plan carries roughly 150 to 200 such accounts beside the notebooks.
  `/admin` Health does not count Durable Object requests yet. `LIVE_SYNC=off` stops it with the binding in place.

## Client storage

`apps/web/src/services/chatStore.ts` defines one `ChatStore` interface (`list`, `get`, `put`, `patch`,
`remove`, `clear`, and `projects`: `list`, `put`, `remove`) with three implementations. `hooks/useAccount.tsx` picks one from the session:

| Session | Store | Where chats live |
| --- | --- | --- |
| Server with `accounts.mode: "required"`, signed in | `accountChatStore(api)` | The user's account on the server, through the account API (`services/api.ts`) |
| Server with `accounts.mode: "off"` | `deviceChatStore` | IndexedDB on this device (`services/localStore.ts`, database `wasl`, one record per chat) |
| Local models (desktop only) | `deviceChatStore` | IndexedDB on this device |
| Server with `accounts.mode: "required"` and guest chat, signed out | `guestChatStore` | IndexedDB on this device, database `wasl-guest`; moved into the account at the next sign-in on this browser (`useGuestImport`), then cleared |
| Loading, signed out without guest chat, server unreachable | none | Nothing is read or written |

- **Partial list.** `accountChatStore.list()` calls `GET /api/chats`, which returns titles and metadata
  without messages. Each chat arrives marked `partial` and its messages are fetched with `GET /api/chats/:id`
  the first time it is opened (`useChats.open`). A partial chat cannot be sent to or exported until it has
  loaded; Export all in Settings, Data fetches any partial chats first. The device store always returns whole
  chats.
- **Search.** "Search chats" in the sidebar, or Ctrl or Cmd+K, opens a dialog (`features/search/`, a full-screen
  sheet on a narrow screen) like ChatGPT's: New chat and the 20 newest chats before anything is typed, then the
  matching chats with the matched words marked in the title and in a snippet of the matching message. The field
  keeps focus and Up, Down and Enter move through the results (an ARIA combobox). The browser searches titles and
  the messages on screen of every chat it holds (`searchChats.ts`, with the index's Arabic fold, any part of a
  word, every word needed, newest matching message per chat); for account chats, whose messages are not in the
  list, it also asks `GET /api/chats/search?q=` once typing pauses for 300 ms with at least 2 characters
  (`useMessageSearch`) and merges those hits in (`mergeHits`). If that request fails the dialog says only titles
  and opened chats were searched. Picking a result opens the chat scrolled to that message (`data-message-id`,
  `MessageList`'s `reveal`), which carries a short gold mark (`data-revealed`).
  The gateway searches an SQLite FTS5 index over message text (`db/searchIndex.ts`, migration 11, made again
  with `prefix = '2 3'` by migration 13 so a short query word does not merge every account's terms): an
  external-content table over a view of `messages`, kept by insert, update and delete triggers, so saves,
  chat deletion and account deletion update it without the store code knowing; it stores tokens, not a second
  copy of the text. The `unicode61` tokenizer with `remove_diacritics 2` folds case and Latin accents; Arabic
  harakat, tatweel and the superscript alef are dropped and hamza alefs, alef maqsura and ta marbuta folded
  before indexing (the tokenizer would otherwise split a voweled word at each mark), and queries get the same
  fold (`store/search.ts`). Each word of a query is quoted and matched as a prefix; the MATCH names the
  account's owner token and the join checks `messages.user_id`, so only the account's own chats are searched.
  Snippets are cut from the stored text, so they keep the original spelling. 120 searches per account per 10
  minutes; guests and device chats search on the device only.
- **Usage.** Settings, Account reads `GET /api/usage` and shows today's messages against the daily budget (with
  the reset time) and stored bytes against the allowance as two `<meter>` bars (`features/usage/`). `Shell`
  reads it too (`useUsage`), again after every message and at the reset, and `UsageLimitPill` says, as a pill with a
  "!" inside the composer's border (Composer `banner`, as Claude does), how many messages are left once fewer than a
  tenth remain, red with the reset time once none are; the plan's economy level shows there too (the most pressing
  one only: spent, then economising, then running low), in the interface language's direction. A message no model answered
  is given back: `/api/chat` refunds the day's budget (or the guest's counters, within the same window) when the
  run ends in an error before anything was shown and the error is the service's fault or a refusal before any
  work (`REFUNDED` in `server/src/routes/chatOutcome.ts`), and no model call reported use for it (an image read, a
  summary or TWLM's proposal is paid work, so it stays charged); a withheld, moderated or stopped answer stays charged.
  A scheduled task's failed attempt is refunded the same way.
- **Per-chat write queue.** `hooks/useChats.ts` keeps the list in memory and chains every write for one chat
  (`put`, `patch`, `remove`) on a promise for that chat id, so a slow save can never land after a newer one.
  Different chats write in parallel. A partial chat is never `put`, so a missing message list cannot overwrite
  the stored one.
- **Patches.** Rename, pin, model change, archive and move go through `patch` (`ChatPatch`: title, pinned,
  model, archived, projectId). The
  account store sends only the change (`PATCH /api/chats/:id`); the device store writes the whole chat, since
  IndexedDB stores whole records. A rating is saved with the whole chat (`put`) and, when signed in, also sent
  to `POST /api/feedback`.
- **Versions.** `GET` and `PUT /api/chats/:id` return the chat's `updatedAt` as an `ETag`, and the account store
  keeps it per chat and sends it back as `If-Match` on the next save. When another device saved the chat in
  between, the gateway answers 409 `conflict` instead of overwriting it; `useChats` then reads the stored copy and
  puts this device's own new messages back beside it as versions (`rebaseChat` in `services/chatStore.ts`: theirs
  kept, ours added with their `parentId`, ours on screen), then saves that. A save waiting in the queue writes the
  chat as it is when its turn comes, never the copy from when it was queued. A save that meets a conflict again
  while it rebases (a third device) rebases once more, up to `MAX_REBASES` times.
  Settings work the same way (`GET`/`PUT /api/settings`): the PUT is one conditional upsert, and on a conflict
  `useSettingsSync` reads the account's settings again before saving. Settings saves run one after another, each
  naming the version the one before it wrote, so two quick changes never meet each other as a conflict. A write
  without `If-Match` replaces, as before.
- **Lists read while this page writes.** A stored list read before a change made on this page is older than memory.
  `useChats` merges its first list into the chats already in memory (`mergeList`), and a refresh or reload that a
  write overtook (`writtenSince`) is dropped; `useProjects` does the same with a revision count. At sign-in a guest's
  chats and projects leave the guest store only once the account holds them (`kept`): a chat the server refused or a
  project past the limit stays for the next try.
- **Append-only saves.** Each stored message row carries the SHA-256 of its body (`messages.hash`, migration 5).
  A save keeps the rows that match the start of the new message list and rewrites only from the first
  difference, so adding a turn to a long chat writes one or two rows instead of all of them.
- **Answer and edit versions.** `StoredChat.messages` is one flat list of every message in the order it was
  written. A message may name the message it follows (`parentId`; absent means the message before it in the
  list, which is every message written before versions; `null` means a first message), so the list is a tree
  (`packages/core/src/branches.ts`). Regenerating appends a sibling answer under the same user message; editing
  appends a sibling user message under the same parent and answers it. The chat's `leafId` names the last
  message on screen (absent: the last message in the list), and `activePath` gives the path from a first message
  down to it: the only messages the view draws, `buildRequest` sends, a Markdown export writes and a share link
  shows. JSON export, import and guest import carry everything. "‹ 2/3 ›" (`VersionSwitch.tsx`) under a message
  with siblings moves `leafId` to the newest path under the neighbouring version; it writes only the chat row
  (`chats.leaf_id`, migration 9), not `updatedAt`, so the sidebar order stays. New versions go at the end of the
  list, so saves stay append-only. The gateway refuses a `parentId` that names no earlier message or a `leafId`
  that names none (400); a message that pointed at a stored message that no longer passes the schema is served
  with the link dropped (`repairLinks`). The 2,000-message limit counts every version; a full chat says so above
  the composer and takes no new turns, regenerations or edits, but can still be read, switched, exported and
  shared. IndexedDB records are whole chats, so the device and guest stores needed no `DB_VERSION` bump.
  Regenerate is a menu (`RegenerateMenu.tsx`, `regenerate.ts`): Try again, Add details, More concise or Simpler
  words (Auto picks the model, so there is no other model to choose). Each adds a version as above; a style adds a
  short instruction after the message being answered for that request only (`instructedRequestChat` in
  `useConversation.ts`, never stored). "Branch in new chat" under
  an answer (`branch.ts`, `useChatActions`) saves a new chat, "Branch of <title>", holding the path on screen down
  to that answer with new message ids and no ratings, in the same project, and opens it. The answers' action bars
  get these from `MessageExtrasContext` and `AnswerIdContext` (`messageExtras.ts`), provided by `MessageList`, so
  the memoised `AssistantMessage` takes no new props.
- **Validated reads.** The client checks every account API answer and every streamed event against the zod
  schemas in `@wasl/core` (`ChatEventSchema`, `ModelsResponseSchema`, `SharedChatSchema` and the stored-chat
  schemas): a malformed answer is the error `bad_response`, a malformed event is skipped with a console warning.
  The gateway validates rows it reads back (`store/validate.ts`) the same way, logging the failing field paths,
  never their values.
- **Errors.** A 401 from the server ends the session in the app (`useAccount.expire`); any other failure is
  shown to the user, never swallowed.
- **Archive and projects.** A chat can be archived (`archived: true`: out of the sidebar, still found by search,
  listed in Settings, Data with Unarchive and Delete) and filed in a project (`projectId`). Both fields are
  absent when unset, so older chats, files and rows read the same. A project (`ProjectSchema`: name up to 80
  characters, instructions up to 4,000, `PROJECT_LIMITS.projects` 50 per account) is stored beside the chats:
  `projects` in the account (migration 10, `/api/projects`), a `projects` object store in IndexedDB
  (`DB_VERSION` 2) for the device and the guest. `hooks/useProjects.ts` keeps them in memory with one write
  queue. Deleting a project keeps its chats and clears their `projectId` (the server in one batch, IndexedDB in
  one transaction, memory without a save); a `projectId` that names no project counts as none. Delete all chats
  keeps projects; account deletion and the unverified prune remove them. Export files carry `projects` (version
  still 1), and import loads them before the chats. A guest's projects move into the account at sign-in, first.
- **Shape.** Both stores hold `StoredChat` from `@wasl/core` (`domain/chat.ts`, `toStored` strips the
  client-only `temporary` and `partial` flags), so export files, IndexedDB and the server share one shape.

### Long attached files on the device

A text attachment (a text file, a "Pasted text", or a PDF or Office file read to text) longer than
`ATTACHMENT_LIMITS.inlineChars` (6,000 characters), or one that would take the message's whole files past
`inlineTotal` (12,000), stays on the device (`features/composer/keepFile.ts`). Its whole text, and the file as
picked, go to IndexedDB `wasl-files` (`services/files/fileStore.ts`), keyed by the SHA-256 of the text, with a
`sizes` row per file (bytes, last use, the chats that use it, a multiEntry `chats` index). Past `keptBytes`
(250 MB) the least recently used go first; deleting a chat lets go of its files unless another chat uses them;
Delete all chats and signing out clear the store. The message keeps only the start (`excerptChars`, 1,500, cut at a
line, then the names of the sheets and slides it did not reach) and `local` (`LocalFileSchema`: hash, kind, bytes,
chars, units), so stored chats, account saves, shares and requests stay small. Every store call fails soft: with no
storage the file goes whole, as before.

The request carries a kept file as `<file name chars part="start">` with its start on the newest turn and as
`<file name chars/>` on older ones (`fileBlock` in `services/request.ts`); `ChatRequest.files` marks it `excerpt`
with the whole file's characters. `open_file` (`features/documents/openFile.ts`) reads the whole text from the store,
a part at a time, a page by its `--- Page n ---` or `--- Slide n ---` marker (`page`, or a `find` that only names one,
"page 30" or "صفحة ٣٠"), or the passages around the words in `find` (up to 12 of 400 characters, matched with أ إ آ,
ة, ى, the short vowels, tatweel and Arabic-Indic digits folded; `openFileResultText` in core); on a device without the copy it reads the start and tells the model the rest is on the device it was
attached on. The side panel, the preview, copy and download read it the same way (`features/files/useKeptText.ts`),
with a note when only the start is here. Python's uploads get the original (`keptOriginal`). Export files carry the
kept texts (`ChatExport.files`), and import keeps each one again under the hash its text has. Shares strip `local`.

The tray takes the plan's files and 8 images (`FileAllowance.filesPerMessage` from `GET /api/usage`: 24 on Free,
40 on Plus; `CHAT_LIMITS.imagesPerMessage`), counts images apart
(`triage` returns `overImages`), scrolls past three rows, and shows the count, the size, how many are kept on the
device and Remove all from three files.

**Files per plan.** `FileAllowance` (`packages/core/src/billing.ts`) holds what the composer reads and holds on one
message: `fileChars` (one file's text), `documentMb` (one PDF or Office file) and `filesPerMessage`. Free's is
`billing.freeFiles` (default `FREE_FILES`: 500,000 characters, 32 MB, 24 files), a paid plan's its `files` (default
`PLUS_FILES`: 2,000,000 characters, 64 MB, 40 files), each in `WASL_CONFIG`. `GET /api/usage` returns the account's
as `files`; `ChatView` passes it to the composer (`useAttachments`, `readAttachment`, `roomLeft`, `triage`,
`trayMeter`), and guests, device chats and older gateways get `FREE_FILES`. `CHAT_LIMITS.fileChars` and
`filesPerMessage` are the ceilings every plan stays under, so a message written on Plus still opens and saves after
the plan ends. None of it moves what one message may cost: the gateway still holds a turn to `CHAT_LIMITS.turnChars`
and whole files to `ATTACHMENT_LIMITS.inlineTotal`, and a longer file goes as its 1,500-character excerpt and is read
on demand through `open_file`, charged against the plan's 30-day ceiling like any call.

### Long chats on screen

A chat of more than 40 messages on screen (`WINDOW_FROM`) draws only the messages near the view
(`features/chat/window/`): two IntersectionObservers draw slots within one view's height (`DRAW_MARGIN`) and give
way to slots past two and a half (`DROP_MARGIN`); a slot (`MessageSlot`, `article.message-slot` with `data-role`)
holds the height the message had when last drawn, by width (`rememberHeight`), or an estimate, and its plain text
visually hidden so find in page and screen readers still meet it. A long chat opens with its last eight messages
(`OPEN_WITH`); the two newest stay drawn (`KEEP_LAST`). Find in this chat draws its hits (`findHits`), and a jump to a
message draws it first (`mountMessage`, `MOUNT_EVENT`). Where `overflow-anchor` is missing the hook keeps the view
in place itself. The frame's page rules key on `html[data-frame="app"]` (`app/useAppFrame.ts`), never a root
`:has()`, which restyled the whole page on every streamed word; `visibleMessages` is cached per message list and leaf.
Measurements are in `docs/RELIABILITY.md`, "Long chats on screen".

## Routes

The contract for the account API is the header of `packages/core/src/account.ts`; each file in
`server/src/routes/` lists its own status codes.

| Route | Who | Notes |
| --- | --- | --- |
| `GET /api/health`, `GET /api/models`, `GET /api/info` | Public | `info` tells the client whether accounts are required and sign-up is open; `health` lists each chat model's id, name and online state (cached 30 s), `health?deep=1` queries the database instead (see "Observability") |
| `GET /api/pricing` | Public | The plans as the pricing page shows them: Free, Plus and Enterprise with their EGP price per 30-day pass and daily allowances from `WASL_CONFIG.billing` and `accounts.limits`, and whether payments are live (see "Marketing pages") |
| `/api/planner*` | Signed in with accounts required (never a guest) | The Planner's items, cards and import; the list is the header of `packages/core/src/planner.ts` (see "Planner") |
| `POST /api/chat` | Public with accounts off, signed in with accounts required | Streams `ChatEvent`s as SSE |
| `POST /api/suggest` | Public with accounts off, signed in with accounts required (never a guest) | A chat title and follow-up questions from a small model; empty when none is online (see "Chat titles and follow-up suggestions") |
| `POST /api/welcome` | Signed in (never a guest) | The new chat's welcome line, the country and memory topics; text null when no model is online (see "New-chat home") |
| `POST /api/live`, `POST /api/live/search`, `GET /api/live/image?url=` | Signed in with accounts required (never a guest), else per address | A live card's fresh copy, a refreshed ```` ```card ```` block and its picture; 404 `live_off` with `LIVE_DATA=off`; see "Live cards" |
| `GET /api/suggestions` | Anyone; the list only for a signed-in account | "Popular on Wasl" topic ids; an empty list otherwise and with accounts off (see "New-chat home") |
| `POST /api/auth/start` | Public | Email-first sign-in: `{ next: "password" \| "signup" \| "either" }` for the form after the email; Turnstile action `login`, 30 per address and 120 per IPv6 /48 in 15 minutes (see `docs/AUTH_FLOW.md`) |
| `GET /api/spotlight?lang=`; `POST /api/spotlight/event` | Anyone | Spotlight cards for the country and language; one impression or click per event, 120 per address per 10 minutes; empty with accounts off (see "Spotlight") |
| `POST /api/auth/signup`, `/login`, `/logout`; `GET /api/auth/me` | Public (me: signed in) | Sign-in and sign-up are rate limited |
| `GET /api/auth/session` | Public | The app's start-up check: `{ account }`, `null` signed out, always 200 (a 401 would be a console error on every signed-out visit) |
| `POST /api/auth/login/2fa` | Public, with a challenge from `login` | The second step of a two-factor sign-in: an authenticator or recovery code |
| `POST /api/auth/firebase` | Public, with a Firebase ID token | With `accounts.firebase`: a session or a two-factor challenge, like `login` |
| `POST /api/auth/connect` | Signed in with the session cookie (not a bearer token), verified | Connect Sadim's Allow: `{ client: "sadim", state, codeChallenge }` to `{ code }`, a one-time code for 5 minutes; 403 `session_cookie_required` for a bearer session; 20 per account per 15 minutes (see "Connect Sadim") |
| `POST /api/auth/connect/token` | Public, with a code and its PKCE verifier; no Origin check | `{ code, codeVerifier }` to `AuthResponse { account, token }`, a bearer session labelled `sadim`; 401 `invalid_code` for a wrong, used or expired code; 30 per address and 120 per IPv6 /48 per 15 minutes |
| `POST /api/auth/verify-email`, `/verify-email/resend` | Signed in, also unverified | With `accounts.emailVerification` "required" |
| `POST /api/auth/reset/request`, `/reset/confirm` | Public | With `accounts.passwordReset`; the same answer whether or not the email has an account |
| `POST /api/account/2fa/setup`, `/enable`, `/disable` | Signed in | Setup needs the password and `accounts.twoFactor`; disable always works |
| `POST /api/auth/password`, `DELETE /api/account` | Signed in, also unverified | Changing the password ends every other session; deleting removes the user and all their data, and needs a code when two-step verification is on |
| `POST /api/auth/sessions/revoke-all` | Signed in, also unverified | Ends every other session and waiting two-step sign-in; answers `{ revoked }` |
| `GET /api/auth/sessions`; `DELETE /api/auth/sessions/:id` | Signed in, also unverified | The account's sessions (`{ sessions }`: a 16-hex public id hashed from the stored session hash, `web`, `desktop` or `sadim`, signed in, last active, `current` first); delete ends one other session, 404 `not_found` for this device's or another account's |
| `GET /api/usage` | Signed in | Today's messages against the daily budget, stored bytes against the allowance, and the 30-day economy level (`economy`) |
| `GET /api/billing`; `POST /api/billing/checkout` | Signed in | The plan and the plans on offer; a Paymob Unified Checkout address (503 `payments_off` until switched on in `/admin` with Paymob set up) |
| `POST /api/billing/paymob` | Paymob, signed with HMAC-SHA512 (`?hmac=`) | The transaction callback; extends the plan once per paid checkout (see "Plans, payments and business API keys") |
| `GET`, `POST /api/keys`; `DELETE /api/keys/:id` | Signed in (a session, never an API key) | Business API keys and their use per day; 403 `plan_required` below Enterprise, 409 `too_many_keys` past 10 |
| `GET /api/v1/models`, `POST /api/v1/chat/completions` | API key (`Authorization: Bearer wasl_...`) | OpenAI-compatible, streamed or not; OpenAI-shaped errors |
| `GET /api/chats/search?q=` | Signed in | Full-text search of the account's message text, best chat first, with a snippet; 2 to 100 characters, 120 per 10 minutes |
| `GET`, `DELETE /api/chats`; `GET`, `PUT`, `PATCH`, `DELETE /api/chats/:id` | Signed in | One row per message; `ETag` and `If-Match` on one chat |
| `GET /api/projects`; `PUT`, `DELETE /api/projects/:id` | Signed in | Projects, oldest first; 409 `too_many_projects` past 50; deleting moves its chats out; writes share the chat save limit |
| `GET`, `PUT /api/settings` | Signed in | Synced settings; `ETag` and `If-Match` |
| `GET`, `POST`, `DELETE /api/shares`; `PATCH`, `DELETE /api/shares/:id` | Signed in | Share link snapshots with their options; `PATCH` rebuilds the copy from the chat as it is now; `DELETE /api/shares` takes down every link of the account; another account's link is 404 |
| `GET /api/shares/:id/public` | Public | Read by the `/s/:id` page; `no-store`, `x-robots-tag: noindex, nofollow`, `SHARE_READ_IP_LIMIT` per address; 404 once taken down or expired |
| `POST /api/shares/:id/clone` | Signed in | Continue in my chat: a new chat of the account from the copy (404 when the link does not allow it); `SHARE_CLONE_LIMIT`, charged before the lookup |
| `POST /api/feedback` | Signed in | Thumbs up or down with reasons, comment, `share` and (thumbs down) `report`; `rating: null` withdraws it and its shared copy |
| `GET`, `DELETE /api/feedback/samples` | Signed in | How many conversations the account shared; delete them all |
| `POST /api/telemetry` | Signed in | One `feature_used` event, with "Share anonymous usage data" on |
| `GET /api/admin/costs?days=` | Admins | Model tokens and their cost per account by provider (Groq, Kaggle, Workers AI, own servers), billed and at list price, beside what each paid and its economy level |
| `GET`, `POST`, `DELETE /api/plus/waitlist` | Signed in | The Plus waitlist: state, join (403 `waitlist_closed` for admins, kids, paid plans or once payments are live), leave; `PLUS_USER_LIMIT` |
| `GET /api/admin/growth`, `GET /api/admin/reliability` | Admins | Weekly growth numbers and the Beta gate against `RELIABILITY_BAR` (insights/growth.ts) |
| `GET /api/admin/waitlist?after=`, `POST /api/admin/waitlist/invite` | Admins | The waitlist first joiner first; marks accounts invited, sends nothing |
| `GET /api/admin/economics?days=` | Admins | Per plan net revenue against billed and list-price cost, margin, accounts by economy level; cost by model; alerts (store/economics.ts) |
| `GET /api/admin/resources?days=` | Admins | Each model's limits beside today's calls, failures, retries, held calls and tokens; this isolate's circuits and token buckets; daily totals (docs/HARNESS.md) |
| `GET /api/admin/payments`; `PUT /api/admin/payments` | Admins | The payments switch and Paymob setup, with what is missing; `PUT` takes `enabled`, `publicKey`, `integrations` (409 `payments_not_ready` when switching on with something missing) |
| `GET /api/admin/feedback`, `/usage`, `/samples`, `/samples/:id`, `/feedback.jsonl`, `/samples.jsonl` | Admins (`accounts.admins`, verified email) | 404 for everyone else; see "Feedback and usage insights" |
| `GET /api/admin/overview`, `/system`, `/users`, `/users/:id`; `POST /api/admin/users/:id/verify`, `/disable`, `/enable` | Admins | The owner dashboard; see "Owner dashboard" under "Feedback and usage insights" |
| `GET`, `POST /api/admin/reauth`; `GET /api/admin/activity?before=` | Admins | Until when this session may make changes (`{ freshUntil }`); `POST` confirms the owner with `password`, `code` or `firebaseToken` (401 `invalid_credentials`, 400 `invalid_code`, 429 `too_many_attempts`); the console's changes, newest first |
| `GET`, `POST /api/admin/spotlight`; `POST /api/admin/spotlight/:id`, `/:id/delete` | Admins | Spotlight campaigns and their daily counts (see "Spotlight") |
| `GET /api/status`; `GET /status/feed.xml?lang=` | Public | The status page's report (`StatusResponse`: overall state, each part's state and days, 90 days of incidents, scheduled maintenance), `public, max-age=60` and reused 60 s per isolate; the incidents and maintenance as an Atom feed (see "Status page") |
| `GET`, `POST /api/admin/status/incidents`; `POST /api/admin/status/incidents/:id`, `/:id/updates`; `POST /api/admin/status/updates/:id` | Admins | Open, edit and update the status page's incidents (409 `too_many_updates` past 40); each write logs an `admin_action` line and clears the cached report |
| `GET`, `POST /api/admin/status/maintenance`; `POST /api/admin/status/maintenance/:id`, `/:id/end`; `GET /api/admin/status/overrides`; `POST /api/admin/status/overrides/:part`, `/:part/clear` | Admins | Scheduled maintenance windows (400 `bad_window`) and parts set by hand (404 for an unknown part, 400 `bad_window` past `overrideHours`); each write logs an `admin_action` line and clears the cached report |

With `accounts.mode: "off"`, every account route answers 404 `accounts_off`.

`/admin` is a client route too: the app shows the insights page there for an admin and the chat for anyone else.
A saved chat's address is `/c/<chatId>` (see "Chat addresses and share links"); it needs the owner signed in. The
web app has extra client routes that need no account: `/s/:id`, a read-only page for a shared chat
(`features/share/SharedChatPage.tsx`), the legal pages `/terms`, `/privacy` and `/acceptable-use`
(`features/legal/LegalPage.tsx`, chosen by `legalDocAt` in `features/legal/routes.ts`; hidden until the owner switches them on, see "Legal pages switch"), and `/status` and
`/status/history` (`features/status/StatusPage.tsx`, see "Status page"), checked again every minute while visible. The account gate's error screen, when `/api/info` or `/api/auth/me` answers a
5xx, says the fault is Wasl's and not the connection, and links to `/status`. The Node entry
(`server/src/webApp.ts`) and Workers Assets (`not_found_handling = "single-page-application"`) both serve
`index.html` for them. The sign-up form, the sign-in screen, Settings, About and the shared-chat page link to the
legal pages; on the desktop the links point at `VITE_WASL_SERVER_URL`'s pages, or are left out without it.
`public/.well-known/security.txt` gives the security contact (renew its `Expires` before 2027-12-05) and
`public/manifest.webmanifest` makes the web app installable (no service worker).

### Marketing pages

`/welcome` (the landing page) and `/pricing` are public pages of the web app (`features/site/`, chosen by
`sitePageAt` in `packages/core/src/site.ts`), loaded with `React.lazy` with their own stylesheet
(`styles/site.css`), so the chat app's first load does not grow. `/` stays the app: a signed-out visitor sees the
sign-in screen there (or, with guest chat, the chat itself) and crawlers get the marketing pages at their own
addresses, instead of `/` swapping between a landing page and the app once the session check answers. The sign-in
screen, the legal pages and the marketing footer link to them (`SiteLinks`). "Get started" opens `/?start=signup`
(the sign-up form for someone signed out); "Get Plus" and "Get Enterprise" open `/account/plan` (the Paymob checkout). `/welcome` is not the first-run welcome
(`features/welcome/`), which has no address; `/api/welcome` is the home greeting.

- **Copy:** long text lives in `features/site/content/{en,ar}.ts`, typed by `SiteCopy`, written natively in each
  language (like the legal Markdown); only the link labels used outside the pages are i18n keys (`site.*`). The
  title and description per page and language are `SITE_META` in core, shared by the server and the page.
- **Language:** English is `/welcome`, every other language `/welcome?lang=<code>`. A `?lang=` on arrival sets the
  language (as if picked) before paint, and switching rewrites `?lang=` in place (`useSiteLocale`). Without one, a
  first visit follows `/api/info` `country` like the app (`useAutoLocale`). The page is a document, like the legal
  pages: `.site` carries its own `lang` and `dir` (and `--dir`, `--safe-inline-*` in `site.css`), while the app's
  layout follows the interface language (`.agents/memory/rtl-layout.md`).
- **Head for crawlers:** `server/src/site/` answers `/welcome`, `/pricing` (with or without the trailing slash),
  `/robots.txt` and `/sitemap.xml`. The pages are `index.html` with the page's `<html lang dir>`, title,
  description, canonical, `hreflang` alternates (with `x-default`), Open Graph and Twitter cards, and schema.org
  `SoftwareApplication` JSON-LD with an Offer for Free, and for Plus and Enterprise only while payments are live. JSON-LD is a
  `<script type="application/ld+json">` data block: browsers never run it, so the CSP's `script-src` (no
  `'unsafe-inline'`, hash or nonce) does not apply. `createApp` mounts the routes when its host passes `indexHtml`:
  on Node `fileIndex` reads `apps/web/dist/index.html` once (`node.ts`, only with a built app); on Workers
  `wrangler.toml` lists the paths in `run_worker_first` and the Worker reads `index.html` through the `ASSETS`
  binding. Both answer with the app's secure headers from `app.ts`
  (`_headers` does not apply to Worker responses) and `Cache-Control: public, max-age=0, must-revalidate`.
  Absolute addresses use the request's origin.
- **Prices:** `GET /api/pricing` (`server/src/routes/pricing.ts`, `PricingSchema` and `planOffers` in
  `packages/core/src/pricing.ts`) lists the same plans as `GET /api/billing` and checkout: Free from
  `accounts.limits` (with the first day's lower allowance), Plus and Enterprise from `WASL_CONFIG.billing` (EGP per
  30-day pass, messages and API requests a day), and `payments` from the owner's switch (`paymentsLive`; false
  without a database). `no-store`, like `/api/info`, so the switch shows at once. While payments are off there is no
  pricing page: `/pricing` is a 302 to `/welcome` and no page links to it (`SiteFrame`, `Landing`, `SiteLinks`, the
  sign-in screen). Prices are written by `services/price.ts` (`formatPrice`), shared
  with the account portal's plan.

## Portals: Help, policies, account and developers

ChatGPT keeps its Help center, policies, account and platform apart from the chat's settings; Wasl now does too.
Settings is for everyday preferences (look, language, personalization, chats, speech, data) and links out.

- **Routes.** `features/portal/routes.ts` reads `/help`, `/policies`, `/account` and `/developers`, each with an
  optional `/<section>` (`portalAt`). `App.tsx` renders `/help` and `/policies` for anyone (the Help center inside
  `AccountProvider`, so it knows who is asking), and `/account*` and `/developers*` behind the account gate: a
  signed-in account gets the portal, a guest the sign-in screen, a device session `PortalNotice`. Sections switch
  without a reload (`usePortalSection`). On the desktop, `portalHref` opens the hosted server's page in the browser
  (the connection's server, else the hosted address), and Settings keeps its inline controls when there is none.
  Old addresses keep working: `?settings=plan`, `?settings=api`, `?billing=done` and `?return=help`
  (`app/queryRoutes.ts`) go on to the portal.
- **Frame.** `PortalFrame` (header with the Wasl logo and Back to chats, a section nav that is a pill row on a
  phone, a footer with `PortalLinks` and the language switch); `reading` pages (Help, policies) set the content's own
  `dir`, like the legal pages; the account and developer portals follow the app's layout (the interface language's direction).
- **Help center** (`features/help/`). Articles in `content.ts`, one address each; search runs on the device
  (`searchHelp.ts`, folded like find-in-chat). "Was this helpful?" is kept on the page only. Contact us posts
  `/api/feedback/contact` for a signed-in account and offers sign-in or email to anyone else.
- **Account** (`features/account/`): Profile, Security, Plan and usage, Privacy and data (export, import, archive,
  shared links, delete every chat, the two privacy switches), Delete account. **Developers**
  (`features/developers/`): Overview, API keys, Usage, Reference, from one `GET /api/keys`; shown in Settings and Help
  only while `canUseApi` (payments on, or an admin).
- **Policies.** `/policies` lists the legal texts with their summaries and dates, and Plans and refunds while
  payments are on. Each legal page has a contents list (`LegalToc.tsx`: beside the text on a wide screen, folded on a
  phone; `{#anchor}` on a heading names its address), Print, and the other texts at its end. Through the beta the
  owner keeps them closed: until `ServerInfo.legal` is `true` (`legalOpen`, `sessionLegal`), `/policies` leads to
  `/`, About and the Help center do not link them, the portals' footer leaves them out, and on the server
  `siteRoutes` (given a `LegalRead`, closed by default) answers `/policies` with a 302 to `/` and leaves it and the
  legal pages out of the sitemap.
- **Crawlers.** `/help` and `/policies` get their own head like the marketing pages; `/account*` and
  `/developers*` are `noindex` (`x-robots-tag` and a meta tag). No new API endpoints.

## Security

- The gateway validates every request with the shared zod schema, accepts only `application/json` bodies (415
  otherwise), caps bodies at 12 MB (16 MB for a stored chat), sets security headers and the CSP on every
  response, and only answers CORS for `allowedOrigins`. A cross-site request (`Origin` not allowed, or
  `Sec-Fetch-Site: cross-site` without one) that changes data is refused, with accounts on or off.
- `/api/chat` is limited to 60 messages per 10 minutes per account (120 per address with accounts off and a
  database), answering 429 `too_many_requests` with `Retry-After`. Accounts hold at most 1,000 chats and 100
  share links (`MAX_CHATS_PER_USER`, `MAX_SHARES_PER_USER`) and 200 MB of stored chats
  (`MAX_STORAGE_BYTES_PER_USER`, 413 `storage_full`); share snapshots add up to 20 MB per account at most
  (`MAX_SHARE_BYTES_PER_USER`, 413 `share_storage_full`) and new links to 30 per 10 minutes. Feedback is limited
  to 60 per 10 minutes per account, and shared conversations to 500 and 20 MB per account (409
  `too_many_samples`; the rating itself is still kept). Chat and settings saves share a limit of 600 per 10
  minutes per account,
  `run_javascript` to 20 runs per account (40 per address) per 10 minutes and never offered to guests (QuickJS
  runs on the request's thread), and `fetch_url` to 30 page reads per
  account (60 per address) per 10 minutes. `/api/suggest` has its own counter with the chat limits plus a day cap
  of 1,000 per account (`SUGGEST_DAY_LIMIT`) and is not charged to the daily message budget; search-card refreshes
  (`/api/live/search`) are capped at 300 per account a day (`LIVE_SEARCH_DAY_LIMIT`) on top of the live lookups. A
  client tool's follow-up (`x-wasl-resume`) is charged in the handler once its body names the ticket, but first
  counts against `RESUME_LIMIT` (360 per owner per 10 minutes) before the body is read. Deleting chats shares the
  chat-save limit. Counters are one atomic upsert
  each, and a request stops at the first counter over its limit without charging the rest.
- Allowances against accounts made in bulk (`accounts.limits`, defaults in `ACCOUNT_LIMITS`; `store/usage.ts`):
  each account gets 150 messages per UTC day, 40 in its first 24 hours, counted in `daily_usage` by one
  conditional upsert after the 10-minute limit; past it `/api/chat` answers 429 `{ error: "quota_exceeded",
  resetsAt }` with `Retry-After`, and the app says when messages come back in local time. Stored chats are capped
  at 10 MB until the account is a week old or, with verification required, has confirmed its email. Sign-ups are
  capped service-wide at 200 an hour and 2,000 a day (429 `signup_busy`), charged after the per-address limits
  and Turnstile so failed bots cannot spend them. With verification required, accounts unverified for 7 days
  that hold no chats, settings, shares, feedback or TOTP are removed by the prune, 50 per run.
- Guest chat (`accounts.guest`, off by default; `server/src/auth/guest.ts`): `POST /api/guest/session` starts a
  24-hour guest session, limited to 10 an hour per address and 30 per /48 and behind Turnstile (action `guest`)
  when it is on. Its token is stored only as a SHA-256 in `guest_sessions` (migration 8, pruned with the
  sessions) and travels as the `__Host-wasl_guest` cookie (only that name is read over https) or, on the desktop, a `guest.` bearer token that
  `readToken` never accepts, so account routes answer 401. `requireChatter` admits it to `/api/chat` only, when
  no account session is live. Each guest message is charged, in order, to day counters per session, per address,
  per /48 (8 guests' worth) and service-wide (`perDay`); the first over its limit answers 429 `guest_limit`
  with `resetsAt` and the rest are not charged. `GET /api/guest` reads the same counters for the app. The
  gateway drops a guest's web search, link reading, personalization and memory, and counts its sandbox runs per
  address. Link reading stays off for guests because it would make the gateway an anonymous fetcher of any public
  page from its own address.
- The client IP is `cf-connecting-ip` on Workers and the socket address on Node, or the last `x-forwarded-for`
  entry with `TRUSTED_PROXY=1`. IPv6 addresses are limited per /64; sign-in (200 per 15 minutes) and sign-up (60
  an hour) are also counted per /48 (`ipBucket48`), since a site or provider can rotate through its /64s.
- Model calls time out after 90 seconds without data and never follow redirects. Users see a plain message;
  the endpoint, status and upstream body go to the gateway log only. Live sources and web search follow no
  redirect on a request carrying an API key (in a header or the URL), and `/api/live` answers 502 `live_failed`
  with a fixed message, never the provider's.
- A scheduled task runs later as a user message, with no one to confirm it, so `schedule_task` may name only links
  the user wrote in the chat, exactly (`unwrittenLink` in `router/run.ts`): a page or document cannot plant a daily
  task that reads a link carrying chat data.
- A Paymob transaction pays one checkout: Paymob does not sign `merchant_order_id`, so `completeCheckout` refuses a
  transaction id already in `paid_transactions` (`transaction_used`), in the pre-check and again in the batch; the
  table has no user column, so deleting the paying account does not free the transaction for another checkout.
- `docs/SECURITY.md` has the threat model, the controls in one table, open findings, the dashboard settings and
  the incident runbook.
- Accounts: PBKDF2-SHA256 passwords (600,000 iterations on Node, 100,000 on Workers, its maximum; a weaker hash
  is upgraded at the next sign-in), optionally peppered: with the `PASSWORD_PEPPER` secret (32+ characters) the
  password goes through HMAC-SHA256 under it first and the hash gets a sixth field `p1`, so a copy of the
  database alone cannot be attacked; unpeppered hashes are upgraded at sign-in, and a peppered hash never
  verifies without the pepper. Sessions as random tokens of which
  only the SHA-256 is stored, an HttpOnly SameSite=Lax cookie on the web and a bearer token on the desktop, an
  Origin check on cookie requests that change data, and database-backed rate limits on sign-in and sign-up.
  Details: passwords need at least 10 characters (`PASSWORD_MIN` in `packages/core/src/account.ts`); the
  browser cookie is `__Host-wasl_session` over https (Secure, `Path=/`, no `Domain`, so a subdomain cannot plant
  it) and `wasl_session` over plain http; the old name is still read and moved on the next https request; the
  desktop keeps its bearer token in `localStorage` (`wasl.session`), tied to the server address that issued it;
  sign-in allows 10 attempts per email from one address and 50 per address (and per IPv6 /48) in 15 minutes
  (`LOGIN_EMAIL_LIMIT`, `LOGIN_IP_LIMIT`), sign-up 20 per address an hour, counted in the `attempts` table.
  Each email also gets 20 failed sign-ins from anywhere, then waits 30 s before the next, doubling to 15 minutes
  (`auth/accountGuards.ts`); a correct password or a reset clears it, and the same budget covers password checks
  in settings. Counters with a day-long window have keys starting `day:` and are pruned after a day. "Sign out
  other devices" ends every other session.
- Sessions slide but end 90 days after sign-in. Set `COOKIE_SECURE=1` behind a TLS proxy.
- Account verification and security, each off until `WASL_CONFIG.accounts` turns it on (setup in
  `docs/DEPLOYMENT.md`, "Account security"):
  - **Turnstile** (`auth/turnstile.ts`) on sign-up, sign-in and reset requests, checked after the rate limits so
    a flood costs no Siteverify calls. It fails closed: 400 `turnstile_required`, 403 `turnstile_failed`, 503
    `turnstile_unavailable` when Siteverify cannot answer. The action must match the form and the hostname must
    be the gateway's own, an `allowedOrigins` host, `localhost` or `tauri.localhost` (Cloudflare's test secrets
    skip both). The widget (`features/auth/Turnstile.tsx`) is `interaction-only`, `size: flexible` and in the
    app's language, and sits right above each sign-in screen's button with a line that says where it is: a
    spinner while Cloudflare works (at once if the button was pressed, else after 3 s), "Tick the box below to
    continue" when Cloudflare wants a click (`before-interactive-callback`), "Security check done" with a token,
    a retry after 15 s stuck, on an error, or a notice when the script cannot load or the browser cannot run it.
    A request sent before the token waits for it (`nextToken`); meanwhile the button reads "Waiting for the
    security check" and a waiting checkbox is ringed and scrolled into view. A `turnstile_failed` answer is sent
    again once with a fresh token (not Google's, whose pop-up must open from the click), so a token that expired
    while the person typed never shows as a failed sign-in. `renew()` resets only the token a request used, not a
    fresher one a new screen's widget already made. The script is fetched as soon as the app knows the visitor
    is signed out (`preloadTurnstile`), so the check starts the moment the form opens; not with guest chat on, where
    the visitor lands in the chat.
  - **The guest's check runs on Send** (`features/auth/useBotCheck.ts`, `services/botCheck.ts`,
    `features/guest/`). Nothing of Turnstile loads with the page: its script is fetched once the guest types
    (`GuestApi.prefetch`). Send before a guest session exists keeps the message in the box (`useGuestSend`: the
    composer's `onSend` returns false) and runs one check: a widget drawn with `execution: 'execute'` and
    `appearance: 'interaction-only'`, executed at once, removed when it ends. Its token starts the session
    (`POST /api/guest/session`, unchanged: one token per day-long session, never per message), then the message goes
    out through the composer's own submit, as typed. Cloudflare's box shows only on `before-interactive-callback`,
    in a small sheet above the composer (`GuestCheck`) with one sentence and Cancel; 20 s with neither a token nor a
    box, a widget error, an unsupported browser or a script that never loads ends the check with a `BotCheckError`
    (`turnstile_failed`, `turnstile_timeout`, `turnstile_unsupported`, `turnstile_unloaded`), and the sheet says why,
    that the message is still in the box, and offers Try again. A `turnstile_failed` from the gateway gets one fresh
    check. Sends that share a moment share one check (`GuestApi.ensure`); a queued message or an answer's Try again
    runs the same check from `beforeSend`. The console's "OTS parsing error ... WOFF 2.0" warning comes from
    Turnstile's challenge frame, not Wasl's fonts, and now appears only when a check runs.
  - **Email-first sign-in** (`features/auth/EmailFirst.tsx`, `POST /api/auth/start`): the first screen takes the
    email alone; the answer picks the password form (`password`), the sign-up form (`signup`) or one offering
    both (`either`). It never tells more than sign-up does: with sign-up closed it is always `password`, with
    verification required (taken emails hidden) always `either`. Later screens show the email as a read-only
    `username` chip with Change, check inputs in the interface's language (`noValidate`), warn on Caps Lock, and
    hold "send again" for 60 s. The Wasl form and the Firebase one share the flow through an `AuthBackend`
    (`CredentialsForm.tsx`, `firebase/FirebaseCredentials.tsx`). Patterns, sources and later items:
    `docs/AUTH_FLOW.md`.
  - **Email codes** (`auth/codes.ts`): six random digits, stored only as a SHA-256 salted with the purpose and
    user id, 15 minutes, five guesses each, single use, a new one replacing the old. Verification guesses are
    charged to a per-account counter (10 per 15 minutes and 20 a day, `verifyDayKey`, so asking for a new code
    never buys more guesses); verification emails are limited to one a minute and
    five an hour; reset requests to five per email an hour and ten a day (whether or not it has an account) and
    20 per address an hour. A reset request answers 204 at once and sends after the response, so neither its body nor its time
    tells whether the email exists; a wrong reset code reads like an unknown email, and an unknown email runs the
    same code check (against an id no account has) so its time does not tell either. A reset ends every session.
    A verification email that fails to send gives back its one-a-minute turn.
  - **Unverified accounts** (`accounts.emailVerification` "required") get 403 `email_unverified` everywhere but
    who-am-I, verification, password change, account deletion and sign-out; the app shows the code screen.
    A sign-up with a taken email then answers 201 like a new unverified account, with a token that names no
    session, and mails the owner a notice (charged to their verification email limits). With verification off
    it answers 409 `email_taken`, since the response is the only way to tell the person signing up.
  - **Two-factor** (`auth/totp.ts`, `store/security.ts`): RFC 6238 TOTP (SHA-1, six digits, 30 s, one step of
    drift), each step accepted once (`totp.last_step`). A correct password then returns a challenge (random
    token, SHA-256 stored, 5 minutes, five guesses), not a session. Ten recovery codes, stored as hashes, each
    usable once. Setup asks for the password; enabling ends every other session and challenge, and succeeds only
    if the pending secret is still the one the code was checked against (else 409); turning it off
    asks for the password and a code. Code guesses at sign-in and in settings share a per-account counter (10
    per 15 minutes, 20 per day) on top of the sign-in limits; once the day's guesses are spent the account's
    waiting challenges are dropped. Deleting the account needs a code too. An account keeps its second factor even if the server later
    stops offering enrolment. The TOTP secret is stored as written: the server must compute the same codes.
  - **Firebase sign-in** (`auth/firebaseToken.ts`, `auth/firebaseLink.ts`, `routes/firebaseAuth.ts`): the app
    signs in to Firebase (email and password, or Google) and trades the ID token for a Wasl session, then signs
    out of Firebase. The gateway verifies the RS256 token against Google's keys (cached for their max-age, a
    new key id refetched at most once a minute, 503 `firebase_unavailable` when they cannot be fetched), the
    project's issuer and audience, and the times with 30 s of skew. Only a verified email gets a session (403
    `firebase_unverified` otherwise). The account is the one linked to the Firebase user (`users.firebase_uid`),
    else the one with that email, linked only because Firebase verified it (409 `account_linked` if it is
    linked to another Firebase user), else a new one without a Wasl password (`password_hash` ''). The IP
    sign-in limit, Turnstile and two-step verification apply as for passwords. Deleting such an account takes
    an ID token from a sign-in in the last five minutes (`auth/ownerCheck.ts`).
- Model output renders as Markdown with raw HTML disabled; only http, https and mailto links render, images
  become links instead of loading (no tracking pixels), and links open with `rel="noreferrer noopener"`. Stored
  sources must be http or https URLs.
- Every response, and the static app through `_headers`, sends `Permissions-Policy` with only `microphone=(self)`
  (dictation) allowed, frames neither, and `()` for location, the camera, sensors, payment, USB, serial, HID, MIDI, Bluetooth,
  screen capture, XR and Topics. Attaching a photo uses `<input capture>`, which opens the device's camera app and
  needs no camera permission in the page.
- Also on every response: `Strict-Transport-Security: max-age=31536000; includeSubDomains` (a year; `HSTS` in
  `app.ts`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer` (stricter than
  strict-origin-when-cross-origin, so a shared chat's address never leaves in a Referer), `X-Frame-Options: DENY`
  with `frame-ancestors 'none'` (nothing embeds Wasl; the preview page alone is framed, by Wasl itself), and
  `Cross-Origin-Opener-Policy: same-origin-allow-popups` (`same-origin` would cut the Google sign-in pop-up off from
  the page). `csp.test.ts` checks them on the gateway and in `_headers`.
- The optional safety check (see "Backup model and safety check") reads each message with Llama Guard on Workers
  AI and replies instead of the model to the clearly harmful categories, failing open.
- `server/test/csp.test.ts` keeps the three CSPs (`WEB_CSP` in `app.ts`, `_headers`, `tauri.conf.json`), the
  code preview page's policy (`PREVIEW_CSP` and the `/preview/*` rule in `_headers`) and the Permissions-Policy
  in step: a source added to one and not the others fails CI.
- Code previews (see "Artifacts" below) run in `/preview/index.html`, framed with `sandbox="allow-scripts"` and
  no `allow-same-origin`, so the page has an opaque origin: no cookies, storage or DOM of the app, and its
  requests carry no session. Its own policy (`PREVIEW_CSP`, detached and set again for `/preview/*` in
  `_headers`) allows inline script and style for the previewed code, adds the CSP `sandbox allow-scripts`
  directive, loads nothing over the network (no `connect-src`, only `data:` and `blob:` images, fonts and
  media) and may be framed only by the app (`frame-ancestors 'self'`, `X-Frame-Options: SAMEORIGIN`). The
  web app's `frame-src` lists `'self'` for it, which also stops the frame navigating itself to another site.
  srcdoc and `blob:` frames inherit the app's policy, which refuses inline scripts, so they cannot run a preview.
- Both CSPs (gateway and `_headers`, and the desktop's) allow `https://challenges.cloudflare.com` in
  `script-src` and `frame-src`, for Turnstile. For Firebase sign-in all three allow
  `https://identitytoolkit.googleapis.com` and `https://securetoken.googleapis.com` in `connect-src`, and the
  two web copies `https://apis.google.com` in `script-src` and `https://wasl-chat-99381.firebaseapp.com` (the hosted project) in `frame-src` (the
  Google pop-up's helper). The web app's `Cross-Origin-Opener-Policy` is `same-origin-allow-popups` so the
  pop-up can report back.
- All three CSPs allow `https://cdn.jsdelivr.net` in `connect-src` for Pyodide's package wheels (version-pinned
  path, hashes checked by Pyodide). Pyodide's core files are served from the app's own origin under
  `/pyodide/v<version>/`, the worker is a `'self'` script (no `worker-src`, so `script-src` applies), and the
  existing `'wasm-unsafe-eval'` covers its WebAssembly; `img-src` already allows the `blob:` figures.
- On Workers, the static app gets its CSP and headers from `apps/web/public/_headers`. Neither CSP allows
  `'unsafe-inline'` styles; React sets styles through the CSSOM, which CSP does not block.
- Desktop: strict CSP (`script-src 'self' 'wasm-unsafe-eval'`, no `unsafe-eval`), and the webview may only reach
  HTTPS URLs and the Ollama (11434) and dev gateway (8787) loopback ports through the HTTP plugin. Links open in
  the system browser through the opener plugin, for http, https and mailto only. No file system, shell or
  process permissions.
- Signing out, or a different account signing in on the same device, resets synced settings
  (`wasl.settings.owner` records whose they are), so memories and personalization never move between accounts.
- Notebooks join the beta stream only with one of the endpoint's secrets (each 32+ characters, compared as
  SHA-256 digests in constant time, several allowed so they can be rotated); every attempt is logged with its
  address and the secret's number and hash prefix. The gateway relays only `/chat/completions` and
  `/completions` to them, caps each call's answer by its `max_tokens` (8 MB at most) and drops a notebook with
  32 MB of answers unread.
- Upstream error bodies and notebook error messages can quote a prompt, so the logs get only their status,
  length and error type or exception name.
- The self-hosted Node gateway binds to `127.0.0.1` unless `HOST` says otherwise.

### Sidebar footer

`features/sidebar/AccountRow.tsx`: a guest gets Create account, Sign in and Settings; a signed-in account its row
(opens Settings) and a Sign out button beside it, which keeps the row and offers Try again when the server does not
confirm the sign-out (`useAccount().signOut`); device-only use shows where chats are kept.

### Legal pages switch

The owner publishes the legal pages from /admin ("Legal pages"); they are off by default while the text waits for a
lawyer. One `app_settings` row, `legal_pages` (`server/src/store/switches.ts`, shared with the inspector guard, both
described in `packages/core/src/adminSwitches.ts`), `GET` and `PUT /api/admin/legal`, reported as `ServerInfo.legal`.

- **Off:** `/terms`, `/privacy` and `/acceptable-use` answer 302 to `/` (`server/src/site/routes.ts`, in
  `run_worker_first`), except for an admin, who reads them to check them; the sitemap leaves them out.
  `LegalPage` shows nothing until `/api/info` says it may, and sends anyone else home.
- **Links:** `useLegalShown` and `useLegalHref` (`features/legal/routes.ts`) follow the switch: the app sets it from
  its start-up `/api/info` (`useAccount`), a public page asks once (`publicInfo`, shared with `MarketingPage`).
  `LegalLinks` keeps only the contact address, the sign-up consent is left out and the guest line says only that
  guest chats stay in the browser.

### Console hygiene

A visit should log nothing. Zod builds no parser with `new Function` (`packages/core/src/zodSetup.ts`,
`z.config({ jitless: true })`, imported first by the core index and kept by `sideEffects`): its probe was a CSP
violation on every page. The start-up check is `GET /api/auth/session`, never a signed-out 401. The
Permissions-Policy lists only features browsers know (no `bluetooth`). What Turnstile logs inside its own frame is
Cloudflare's.

### Inspector guard

A deterrent the owner can switch off in /admin (on by default): visitors who are not exempt cannot open the
browser's developer tools with the usual keys or from Wasl's pages' right-click, and the page turns into a warning
while the tools are open. It protects nothing the server does not already protect; see `docs/SECURITY.md`,
"Inspector guard", for what it cannot do.

- **Switch:** `app_settings` key `inspector_guard` (`server/src/store/switches.ts`, 30 s cache, unreadable
  or missing reads as on), `GET` and `PUT /api/admin/guard`, reported as `ServerInfo.inspectorGuard` (also `true` on
  a gateway without a database).
- **Exempt** (`features/guard/exempt.ts`): admin accounts, development builds, loopback hosts, the desktop app (its
  release builds have no inspector), touch-only devices and a device an admin marked in /admin (`wasl.devtools` in
  localStorage). `InspectorGuard.tsx` imports `run.ts` only when the switch is on and the visitor is not exempt.
- **Keys** (`keys.ts`): F12, Ctrl or Cmd+Shift+I, J, C, K, Cmd+Option+I, J, C, K, U and Ctrl or Cmd+U, by physical
  key; Ctrl+Alt (AltGr) is never matched. The browser's right-click menu is refused where Wasl's does not open,
  except in fields, on links, with Shift and on touch.
- **Detection** (`detect.ts`): every 3 s while the tab is visible, one `debugger;` statement is timed; over 150 ms
  means the tools stopped there. Pauses in two checks in a row count as open, whatever the window size: a browser
  side panel (Sadim, Firefox's sidebar, Edge's side pane) keeps outer minus inner width over 160 px all the time, so a
  size gap with one stall put the wall over real users. Two clear checks count as closed, or one without a gap, the
  gap being growth of over 160 px past the smallest chrome the page has seen (`leastChrome`, not while pinch-zoomed). The production build keeps
  the statement (`dropDebugger: false` in `apps/web/vite.config.ts`).
- **Open** (`run.ts`): the network gate (`network.ts`) aborts every fetch in flight, streams included, and refuses
  new ones, XHR and beacons; Python is reset; the React root is unmounted (`app/root.ts`); `wall.ts` leaves only the
  warning, in every language, the reader's first. When the tools close the page reloads.

## Connect Sadim

The Wasl panel in the Sadim browser is a Firefox add-on. It signs in to a Wasl account through Wasl's website rather
than with `/api/auth/login`, because an add-on page cannot run Turnstile, and because the person is often signed in on
the website already (Google through Firebase, or email and password). The flow is OAuth's authorization code with
PKCE (RFC 7636, S256) in miniature, with one fixed client and no redirect URI (`packages/core/src/connect.ts`):

1. The add-on makes a verifier and `S = 32+ random base64url characters`, and opens a normal tab at
   `/connect?client=sadim&state=<S>&code_challenge=<base64url(SHA-256(verifier))>&code_challenge_method=S256`.
2. The web app reads the query with `connectRequestFrom`. An unknown client, another method or a malformed state or
   challenge shows "This sign-in link does not work" before any request. Otherwise the account gate runs as anywhere
   else: the sign-in screen (Turnstile, Google), keeping the address; the email code if verification is required; a
   guest is asked to sign in. Signed in, `ConnectPage` asks one question: Wasl waving, "Sign in to Sadim with your
   Wasl account?", the account's email, what the panel can do (chat as you, read only the pages you choose), Allow and
   Cancel, and "Use another account".
3. Allow posts `POST /api/auth/connect` `{ client, state, codeChallenge }` with the session cookie, so the Origin check
   applies. A bearer session is refused (403 `session_cookie_required`), so a token can never trade itself for the
   next one past the 90-day end of every session. The gateway keeps the SHA-256 of 32 random bytes in `connect_codes`
   (migration 38) with the account, client and challenge, for 5 minutes, and answers `{ code }`. The page replaces
   itself with `/connect/done#code=<code>&state=<S>`; Cancel with `/connect/done#error=access_denied&state=<S>`.
4. `/connect/done` says "You are signed in to Sadim. You can close this tab." (or "Sign-in cancelled"). It reads no
   account and calls nothing, so the fragment goes nowhere; the add-on watches its tab's address, reads the fragment,
   checks the state and closes the tab.
5. The add-on posts `POST /api/auth/connect/token` `{ code, codeVerifier }` from its `moz-extension://` page with no
   cookie. That path is the one entry of `NO_COOKIE_PATHS`, left out of the Origin check (`auth/middleware.ts`): it
   reads no cookie, and the per-install uuid in the add-on's Origin cannot be listed. The row is deleted as it is read
   (`DELETE ... RETURNING`), then the gateway checks the expiry and SHA-256 of the verifier against the challenge in
   constant time; any failure, a wrong verifier included, leaves the code spent and answers 401 `invalid_code`. A
   disabled account gets the same answer. Success is `AuthResponse { account, token }`: a new session like a desktop
   sign-in's, `client` `sadim`, shown in the account portal's Security as "Sadim browser".
6. The add-on sends `Authorization: Bearer <token>` to `/api/chat`, `/api/models`, `/api/auth/me` and
   `/api/auth/logout` like the desktop app; bearer requests already skip the Origin check, which guards cookies.

Two-step verification is not asked again: the website sign-in asked for it. `/api/info` lists `connect: ["sadim"]` with
accounts required, so an add-on can tell a gateway that has the routes. Expired codes go with the sign-in and hourly
prunes (`staleConnectCodes`); deleting the account deletes them.

## Artifacts

A finished ```` ```mermaid ```` block in an answer is drawn as a diagram (`features/chat/diagram.ts`,
`mermaid.ts`). Mermaid loads in its own chunk the first time an answer has one, draws with `securityLevel:
'strict'`, the classic look, SVG text labels and a system font, in a theme made from the app's tokens (drawn
again when the theme changes), one diagram at a time with a small cache. Its SVG carries a `<style>` element and
style attributes that the app's `style-src 'self'` refuses, so it is shown as an `<img>` from a `blob:` URL
(already in `img-src`): an SVG image is its own document, with its styles and no scripts or network. The code
block keeps its copy button and gets "Show code" to read the source; a diagram that does not parse stays code
with a short note. While the answer streams, a block shows its code until its closing fence arrives: each
`Block` knows whether it is the streaming one, and `CodeBlock` checks the fence through its node's position
(`fenceClosed` in `blocks.ts`).

A finished ```` ```html ```` or ```` ```svg ```` block gets a Preview button that opens the preview panel
(`features/workspace/`, below): a column at the chat's inline end on a wide screen, a full-screen sheet on a narrow one,
with Preview and Code tabs (arrow keys, Home and End), copy, download as a file, run again and close. Escape
closes it and focus returns to the button; it slides in and out with `usePresence`, and switching chats closes
it. The frame loads `public/preview/index.html`, which takes one message from its parent with the document and
writes it over itself (security above). Previewed code cannot load anything from the network, so a page that
needs a CDN script or remote image will not show it. The desktop webview applies the app's policy to every page
it serves, so the desktop offers no preview; diagrams work there. JSX is not previewed (it would need a compiler
and React inside the frame).

### Code workspace

A request to build a website, an app, a game or more than about 40 lines of code gets `WORKSPACE_SECTION`
(`router/workspaceLines.ts`) in the hidden prompt, only for an app that sends `ChatRequest.workspace`. The model
writes each file whole between `<wasl_file path="...">` and `</wasl_file>` lines in its answer text, like Claude's
first artifacts and bolt.new's actions, rather than through a tool: a file streams into the panel as it is written,
models without function calling can write one, and a project costs no extra round trip. A small change to a file
already written is a `<wasl_edit>` block of exact `SEARCH`/`REPLACE` pairs; `<wasl_delete path />` removes a file
and `<wasl_preview path />` opens the live preview once the files are written.

- **The app** (`features/workspace/project.ts`) reads the tags out of the answer. The chat shows a step card
  ("Wrote 3 files", `WorkspaceCard`) in their place, never the code; the panel (`WorkspacePanel`) has the file tree,
  a highlighted code view that fills in as the model writes, the preview with the page's console and phone, tablet
  and desktop sizes, a file download and Download zip (`files.ts`). The stored message keeps the tags, so the model
  sees its own files and the project is rebuilt from the chat's messages on any device (`projectOf`); copy, read
  aloud and exports go through `workspaceToMarkdown`.
- **The preview** writes one page with its local stylesheets, scripts and pictures inlined (`bundle.ts`) into the
  sandboxed frame. A small bridge goes first: the console and errors go to the panel, a link to another page of the
  project asks the panel to show it, and localStorage and sessionStorage, which an opaque origin refuses, become
  in-memory stores. The frame's CSP lets scripts, styles and fonts load from `PREVIEW_CDNS` (cdnjs, jsDelivr, unpkg,
  the Tailwind CDN) and Google Fonts, so a page can use Tailwind, Chart.js or a web font; it has no `connect-src`,
  so a page cannot fetch data or send anything out. No preview on the desktop.
- **Not built yet:** opening a project file from the composer (`open_file` reads only attachments).

### Documents

Asked for a document, report, article, letter, PDF or Word file, the model writes the finished document in one
`<document title="...">` block of Markdown ("# Documents" in the system prompt). Small models tend to describe
the file instead, so a message that asks for one (`wantsDocument` in `router/prompts.ts`: a making word and a
document word, English or Arabic) also gets `DOCUMENT_NOTE` appended to it. The stored message keeps the tag, so
the model sees its documents in the history and revises one by writing it again with the same title.

The app shows each document as a card in the answer (`features/documents/AnswerText.tsx`, parsed by
`parseDocuments.ts`; tags inside code are text) and opens it in a side panel (`DocumentPanel.tsx`) beside the
chat, by itself when a streamed answer ends with one on a wide screen. The panel follows the stream live, lets
the user edit the Markdown (saved into the message through `chats.update`), and exports it: PDF through the print
dialog with print CSS, Word as a real .docx built in the browser (`docx.ts`, `docxParts.ts`, a small Markdown
block parser and a stored-ZIP writer with its own CRC-32 in `zip.ts`), and .md. The document panel and the code
preview panel never show together. Copy, read aloud, the copy-last-answer shortcut, the chat's Markdown export
and shared pages use `documentsToMarkdown`, so the raw tag never reaches a person.

The side panel holds tabs (`DocumentContext.tsx`, pure helpers in `panelTabs.ts`): documents Wasl wrote and files
the user attached (images, text files, PDF and Office files as read to text). The user's files come first, then
Wasl's, a thin line between the groups when both are open (each file's meta line says who sent it); each tab has a close button (a middle click and
Delete close one too, the arrow keys move between them). A PDF shows a paper page per page, a deck a card per slide,
a workbook a sheet per sheet, a Word file its Markdown, code a monospaced block, an image fitted to the panel
(`PanelViews.tsx`). On a wide screen the panel is a framed card with a hairline edge; its title wraps to two lines
rather than being cut, and with tabs above it drops the icon the tab already shows. The toolbar adds an outline menu (headings, or pages, read from the page as drawn), a view menu
(four text sizes, a page as wide as the panel, kept in `wasl.panel.view`), copy and downloads; "All files in this
chat" opens any other file. Attachments on sent messages and rows of the Files dialog open as tabs.

The panel's inline-start edge resizes it (`ResizeHandle` in `PanelChrome.tsx`: drag, arrow keys, Home and End,
Enter or a double click to reset). The width is clamped so the chat keeps 400px beside the sidebar
(`clampWidth`, `panelWidth.ts`), kept in `wasl.panel.width`, and set as `--document-width` on the panel through the
CSSOM (no style attribute under the CSP). Escape and the fold button fold the panel to a curved pill on the
screen's inline-end edge (`PanelPill`), keeping its tabs; a tap or a drag inward opens it again. The code preview
folds the panel instead of closing it, and the panel opening closes the preview (`usePanelOpen`).

The model knows the chat's files and can open them. Each request lists them (`ChatRequest.files`: name, who added
it, kind, characters; never the text; the newest 40), and the prompt shows them under "# Files in this chat". With
`open_file` in `clientTools`, the model calls `open_file` with a file's exact name (and `part` for a long one); the
app answers it on the device like `run_python` (`features/documents/openFile.ts`): it finds the file
(`findChatFile`, forgiving case, quotes and spaces), shows it in the panel through `panelBus.ts` (folded in the pill
on a narrow screen), and returns its text 7,000 characters at a time (`openFileResultText`). The ticket hash covers
`files`, so a follow-up cannot swap the list. Inside a document the model may use charts, tables and cards; the
panel and the PDF draw them, and the Word export writes charts as tables and cards as lists (`richToMarkdown`
before `docxBytes`).

## Observability

- **Logs.** `server/src/log.ts` writes one JSON object per line (`level`, `event` and a closed list of fields:
  request id, method, route pattern, status, duration, a 12-character hash of the user id, model id, error,
  detail). Workers Logs and Node log shippers index it without a parser. Message text, prompts, memories,
  passwords, codes, tokens and raw ids from the URL are never fields; `route` is the pattern
  (`/api/chats/:id`).
- **Chat runs.** Every `/api/chat` answer adds one `chat_run` line when its stream ends: the model that answered,
  `detail: "backup"` when a backup did, the error code if any and the whole duration, at `warn` for an error that
  is the service's fault, `aborted` when the client went away (`logOutcome` in `routes/chatOutcome.ts`). No text.
- **Request ids.** Every request gets `cf-ray` (when Cloudflare sent one) or a random UUID, returned in
  `x-request-id` and on its access line, so a user's report can be matched to the log.
- **Access lines.** One `request` line per `/api/*` request after it is answered, at `error` level for a 5xx.
  An unhandled exception adds an `unhandled_error` line with the route and the error; the user still gets the
  plain 500 `internal_error`. A Worker whose config or migrations fail at start logs `startup_failed` or
  `migration_failed` and answers JSON 500 until fixed.
- **Model calls.** Every model call goes through the harness (docs/HARNESS.md): deadlines per task, a retry for a
  server's own failure, a circuit per server and a token bucket per model. Each request writes one `model_calls`
  line (calls, retries, failures, calls held back, tokens in, cached and out, milliseconds; never text) and adds the
  same counts to `provider_usage` per model and UTC day, after the response. `/admin` shows them beside each model's
  limits (`GET /api/admin/resources`).
- **Health.** `GET /api/health` (no account) answers `{ ok: true, models: [{ id, name, online, backup? }] }`: each
  chat model's state as `/api/models` reads it, never endpoints or hosts, reused for 30 s per isolate and sent with
  `Cache-Control: public, max-age=30`, so a monitor polling often costs one check. `ok` is the gateway answering;
  beta models are often offline, so model states are information, not failure. `GET /api/health?deep=1` instead
  runs `SELECT 1` against the database: `{ ok: true, db: "ok" }`, `{ ok: true, db: "none" }` without a database,
  or 503 `{ ok: false, error: "db_unavailable" }`, never cached. Point uptime checks at the deep form
  (`docs/DEPLOYMENT.md`, "Uptime monitor"). The public `/status` page reads `GET /api/status` (see "Status page").

### Status page

Modelled on status.claude.com (Atlassian Statuspage) and the Google Workspace Status Dashboard: one line for the
whole service, the parts below it with 90 days of history, and incidents with timestamped updates.

- **Parts.** `STATUS_COMPONENTS` in `packages/core/src/status.ts`, named for users and shown only when the gateway
  has them: the chat models (`chat-other`, "Chat models"), the backups (`chat-backup`, "Additional models", only those this gateway
  can call: `callable` in `probe.ts`), sign-in and accounts (with accounts required), web search, reading images (with an image reader),
  the code environment (the browser's Python packages), payments (while live) and the API (with accounts). No host,
  provider or endpoint is named; a chat part lists its models by their public name (`shownModelName`), each once, and
  whether each is online. Retired ids (the old chat families and the beta part) stay readable in stored incidents and
  are dropped on read (`knownParts`).
- **States.** `operational` < `paused` < `degraded` < `outage`. `paused` is a part held for maintenance: never a
  failure, never an incident, excluded from uptime (`uptimeShare`: probes not down over all probes; slower counts as
  up, as on Statuspage). The chat models are down only when nothing answers, the backups included, and slower when
  some do not (`chatState`); the backups are working while at least half answer (`backupState`). An open incident an
  admin wrote makes the parts it names at least as bad as its impact (`currentState`); an automatic one does not,
  since the probe already shows the part (`shownState`). The banner
  (`overallState`) is `outage` only when no chat part can answer, `partial` when any part is down, `degraded` when any
  is slower, else all working.
- **Probe.** `server/src/status/probe.ts` checks every part with 5 s timeouts and no bodies read: each model's
  `GET /models` (a notebook model: connected or not), the database, HEAD to the search engines, jsDelivr and PyPI,
  Google's JWKS with Firebase, Paymob's base address. Reading images is working while any reader in
  `routing.imageReader` works, slower while the best of them is slower, else down, a paused reader counting as down
  (`readingState`): `readImages` tries each reader in turn, so the first alone (Gemini without its key in production)
  showed an outage while images were read. `report.ts` runs it every five minutes (`STATUS_CRON`
  `*/5 * * * *` on the Worker's Cron Trigger, beside the scheduled tasks' minute cron; an unref'd timer on Node with a
  database, first run after 10 s), adds the result to each part's row of the UTC day in `status_daily` (checks,
  failures, paused, minutes slower or down, worst state) and its state now in `status_now` (migration 23), and prunes
  rows past 100 days. Three failing probes in a row open an automatic incident for that part (impact from the state)
  and two working ones in a row resolve it, dated from the first of them; there is no "monitoring" step. Automatic
  incidents and updates have no text: the page and the feed write their own in the reader's language, with when the
  checks found the part failing and working again. Without a database `/api/status` probes on request
  (cached 60 s) and has no history.
- **Incidents.** `status_incidents` and `status_updates` (migration 23); admins open one (title, parts, impact,
  first update), post updates (investigating, identified, monitoring, resolved; resolved closes it) and correct a
  title or an update from /admin, Status page (`StatusSection`). Every title and update is written in English and
  Arabic (`titleAr`, `bodyAr`, migration 37; the input schemas require both); the page and the feed show the reader's
  language (`incidentText`), and an incident from before migration 37 shows its English. Text is plain and shown with
  `dir="auto"`. A new incident can start from a template (both languages, to edit), and every form previews the card
  as `/status` will draw it in each language.
- **Maintenance and overrides.** `status_maintenance` and `status_overrides` (migration 30, `store/statusHeld.ts`).
  An admin announces a window (title, optional details, parts, start and end: at most `maintenanceHours` long,
  ending ahead and starting within `maintenanceAheadDays`), edits it, ends it early or cancels one not started; it
  shows under "Scheduled maintenance" on the page until it ends and as an entry in the feed. While it runs its parts
  show "Under maintenance", a failing probe counts as `paused` in the day's row and on the page (`heldState`), and
  the probe opens no automatic incident for them. An override shows a part as a chosen state for 1 to
  `overrideHours` hours in place of the probe, for when the checks are wrong, with the same effect on incidents.
  While a part is held only incidents an admin wrote can make it worse (`shownState`); `status_now` keeps what the
  probe found, so the part counts normally again the moment the hold ends. Both are pruned by the probe.
- **Page.** `features/status/`, laid out like Statuspage (status.openai.com, status.claude.com): the banner, tinted by
  the overall state, with its icon, the last check and Refresh; "Happening now"; scheduled maintenance; a compact
  legend (a swatch and words per state, then how to read a bar); the parts in two groups, Chat (the chat parts,
  named without the "Chat:" prefix) and Services (the rest), each group one card of rows (`partGroups`). A row has the
  part's state, a hint where the name is not enough, its models as chips with an online dot, and a row of day bars
  (`UptimeBar`) for the last 90 days, oldest first in the reading direction, so right to left in Arabic; days before
  tracking are "No data", and the caption gives the uptime over the tracked days ("since <date>" while the track is
  shorter than the row). A bar is coloured by the day's downtime alone, as on Statuspage (`dayLevel`): none, under an
  hour (`partial`) or an hour or more (`outage`); minutes slower than usual and incidents are listed in the day's
  detail but never colour it. A paused day, or a day a started maintenance window named the part with no downtime, is
  `maintenance` (blue, `--maintenance`) (`dayCells`).
  Past incidents lists only the days of the last 14 that had one, then "No other incidents in the last 14 days."; an
  incident card shows the parts it affects as chips, "All parts" when it names every part the page lists, and leaves
  out parts that are gone (`affectedParts`); its updates run newest first, each a status pill with its icon and the
  local time on one line and the words below with their line breaks. `/status/history` lists every incident kept;
  the Atom feed link. The bars are one tab stop: arrow keys move by day in the reading direction, Home and End go to
  the ends, Escape closes the day; hovering, focusing or tapping a bar shows its date, state, uptime, minutes
  affected, its incidents with their status and its maintenance windows under the row (no floating tooltip). Each
  bar's accessible name says the same. A column under 36rem (a container query) shows the newest 30 days. Days are
  UTC, as the gateway counts them; times are local. The page sets its own `lang` and `dir`.
- **Feed.** `GET /status/feed.xml?lang=en|ar` (`atomFeed`, `run_worker_first` on Workers): one entry per incident with
  every update, linking to `/status/history#incident-<id>`; the words for automatic ones come from
  `server/src/status/feedText.ts`.
- **Deleting.** An incident reported by mistake is deleted with its updates (Delete in /admin, a confirmation first;
  `POST /api/admin/status/incidents/:id/delete`, `status.delete` in Admin activity). Deleting an automatic incident
  that is still open mutes its part (`status_mutes`, migration 31): `recordProbe` opens no automatic incident for it
  until a probe finds it working, which lifts the mute, so the next run of failures opens a fresh one.
- **Alerts to the admins.** Every incident that opens, automatic (`runStatusProbe`, from what `recordProbe` returns)
  or published in /admin (after the answer), is a `status_incident` notification for each account in
  `accounts.admins` with a verified email, not disabled (`server/src/status/alerts.ts`): the bell, worded by the app
  from `impact|parts`, and a Web Push with `urgency: high` in the admin's language (`alertText.ts`, the feed's titles)
  that stays on screen with two buttons: View status page, and Remove report, which the service worker redeems at
  `POST /api/push/incident/remove` with a sealed token (`push/actionToken.ts`: AES-GCM over the admin, the incident
  and an expiry `alertActionHours` ahead, HKDF info `wasl incident action v1`), then shows "Report removed" or opens
  /admin. The token works without a session (the worker has no recent confirmation) but only while its account is
  still a verified admin and not disabled; the removal is logged and recorded like one in /admin. Automatic incidents
  of one part alert at most once per `alertCooldownMinutes` (30). The admin's `notifyIncidents` switch turns it off.

- **Streams that stay alive.** While a chat stream is open the gateway writes an SSE comment (`: ping`) every
  `STREAM_LIMITS.keepaliveMs` (15 s), so proxies and phone networks never see it idle; the app's `watchIdle`
  (`services/transport.ts`) treats `idleMs` (60 s) without a byte as a lost connection, cancels the body and shows
  Continue. A `preflight` that throws still ends the stream with `error` and `done` (`router/run.ts`).
- **A refusing database.** D1 past its daily rows, overloaded or locked, and a request past its subrequests answer
  503 `service_busy` with `Retry-After: 30` instead of 500, logged as `storage_busy` (`server/src/ops/storage.ts`,
  `onError` in `app.ts`, the Worker's migration step). The migration check reads before it writes, so a cold isolate
  costs no write.
- **The hourly check.** The cron's first run in each UTC hour (`server/src/ops/watch.ts`, also from Node's task
  timer) prunes stale auth rows, logs today's Cloudflare use as `ops_usage` (GraphQL Analytics API, the insights
  token), and past `OPS_WARN_SHARE` (70%) of a Free plan ceiling (`FREE_TIER`) logs `ops_warning` and emails
  `accounts.admins` once per metric per day; hour 0 logs `daily_summary`. `/admin`, Health (`GET /api/admin/health`)
  shows the database's answer time, late or failing tasks and the same meters. Counts only.
- **The page.** One answer, the sidebar, Settings and a settings tab each fail alone behind `AreaBoundary` (a notice
  and Try again). A session that ends shows "Your session has ended" and keeps the drafts. A tab back in view
  compares its build (`VITE_WASL_BUILD`) with `/api/info` `build` (`WASL_COMMIT`) at most every 5 minutes and offers
  Reload (`features/update/`). An answer is saved as the tab hides. See `docs/RELIABILITY.md`.

## Deploying

Step by step, with the D1 decision and the notebooks: `docs/DEPLOYMENT.md`.

- **Cloudflare Workers:** `npm run build`, then `npm run deploy -w @wasl/server` with `WASL_CONFIG`, the key
  secrets and optionally `BRAVE_API_KEY` (web search works without it) set through `wrangler secret put`.
  Static files go out as Workers Assets; only `/api/*` runs code. With accounts required, create the database once with
  `wrangler d1 create wasl` and put the printed id in `database_id` in `server/wrangler.toml` (the committed
  value is a placeholder; `.github/workflows/deploy.yml` fills it from the `D1_DATABASE_ID` variable). The
  binding is `DB`; the gateway creates its tables on the first request.
- **No promise shared between requests on Workers.** A promise one request made cannot settle in another
  (`handle_cross_request_promise_resolution`); if its request ends first (a cancelled fetch), every later request
  awaiting it fails. So per-isolate caches keep settled values, never in-flight promises: `ensureMigrated` in
  `worker.ts` (a `migrated` flag; each request runs its own idempotent `migrate` until one finishes), the Firebase
  key set, the pepper HMAC keys and dummy hashes in `auth/`, and the QuickJS module in `sandbox/quickjs.ts`.
- **Any Node host:** `npm run build && npm start` with the same variables (see `server/.env.example`). With
  accounts required, data goes to the SQLite file at `WASL_DB_PATH` (default `server/data/wasl.db`, created
  and migrated at startup). Put the gateway behind a TLS proxy that overwrites `x-forwarded-for`.
- **Accounts:** set `"accounts": { "mode": "required", "signup": true }` in `WASL_CONFIG` (as in
  `server/wasl.config.example.json`). Without the block the gateway runs with accounts off. `signup: false`
  keeps existing accounts working and closes registration.
- **Desktop:** `npm run desktop:build` on each target OS (needs the Tauri system dependencies). Set
  `VITE_WASL_SERVER_URL` to the hosted service's HTTPS address at build time to make it the default
  connection; without it the desktop app starts on local Ollama. No hosted address is set yet. The web app
  ignores this variable and always talks to the server it was loaded from.

## Accessibility and design

**Errors and wording.** Every UI string follows `docs/VOICE.md` (principles, an error table, the English and Arabic
word list: "Try again" and «أعد المحاولة», «تعذّر», «جارٍ …»). `retryWay` (`services/errors.ts`) sorts an answer's
error code into `resume` (network, `model_unreachable`, `model_error`, `model_offline`, `model_busy`,
`too_many_requests`, `internal_error`), `fresh` (`withheld`, `moderated`) or none; `AssistantMessage` then shows one
"Try again" button that continues the partial answer when there is text to resume, else answers again. Errors that
`wantsSupport` (`problem.server`, `problem.unknown`), in an `ErrorNotice` or as the failure that ended an answer
this session (`AssistantMessage`'s `failure`), and the crash screen add a `SupportLink`: a `mailto:` to
`CONTACT_EMAIL` with the error detail (at most 500 characters) in the body, never the conversation. `ChatNotices`
links its no-model notice to `/status` on the web. Agent step summaries join the proposer and reviewer through
one translated sentence (`steps.proposedAndChecked`), not a hard-coded Latin comma. A failure is calm: `.notice`
(`ErrorNotice`, `AnswerFailure`) is the muted surface with a muted icon (`--text` on `--bg-muted` 16.0 / 11.97,
`--text-muted` 6.11 / 6.27), never the danger tokens, which stay on destructive actions only. A failed answer is
`AnswerFailure` (`features/chat/AnswerFailure.tsx`): an icon per code (`FAILURE_ICON` in `failureCodes.ts`, `wifi-off`
for a dropped connection), its own `error.<code>` sentence (`FAILURE_KEY`, typed over every stored code), and Try
again or Continue inside the notice. A failed step shows `circle-exclamation-point` and "Could not use…" in the text
tone; Wasl's error face has a muted badge and shakes once, not on a loop.

The chat UI follows the patterns ChatGPT and Claude share: neutral surfaces separated by tone rather than lines, a borderless
header, a 268 px sidebar with 8 px rounded rows and sentence-case group titles, a plain "Good morning, Name" greeting with one welcome line and a quiet "Today" strip
with the composer in the middle of a new chat and up to six starting points as pills below it (four on a narrow screen), a rounded composer (28 px) with the model
name and a round send button in its bottom row (Enter adds a new line and the button or Ctrl or Cmd+Enter sends,
unless "Press Enter to send" is on: synced `enterSends`, off by default, which replaced the on-by-default
`enterToSend` so no stored copy of the old default carries over), plain assistant text in a 46rem column with hover actions, and
rounded user bubbles. Gold is the one accent by default: the send button, focus ring, links, avatar, switches
and the active web-search chip. Settings, General lets a user pick another accent (teal, blue, violet, rose;
`data-accent` on `<html>` swaps every gold-derived token), a wide chat column (60rem) and whether Wasl shows;
these sync with the account like the theme. Scrollbars are thin rounded thumbs without track or arrows; the chat's
shows only while you scroll it (by wheel, touch or reading back, not while it follows a streaming answer) or point
at it (`data-scrolling` on `.messages`, MessageList.tsx). The
model picker shows only Auto: every request names `auto` (`buildRequest` in `services/request.ts`, whatever model a
chat stored before), and Settings has no default model. The button shows at once, never "Loading models…", and opens
towards the larger space (below the composer on a new chat) into Auto (a green dot while a model or backup would
answer, a tick) and a note that Wasl answers with open models from other companies, run by external providers
(`model.providersNote`). The client resolves Auto the way the gateway does
(`autoChoice` in `hooks/useModels.ts`), so a new chat does not call Wasl offline while another model can answer. The
card is placed against the composer form (above the whole box at its end edge, below it on a new chat), like the "+"
menu, and the notice above the composer hides while either is open. The chat's composer area
(`.chat__composer`) sits above the answers' fade and the up/down control (z-index): `.composer` has a
`view-transition-name`, which makes it its own stacking layer, so the cards inside it rise only as high as it does. On a phone (768px and narrower) it is the same
sheet as the "+" menu: across the foot of the screen over a dimmed page, with a grip and larger text. Code blocks have a header with the language and a labelled copy button, and a "Jump to
latest" button appears when you scroll up from the newest message. Primary buttons are ink. Buttons and chips are pills; radii are otherwise 8 px (rows,
inputs), 12 px (menus, code, notices), 12 px (model picker), 24 px (dialogs, bubbles) and 28 px (composer).
Every value is a token in `apps/web/src/styles/tokens.css`, which holds one scale each for type, space, radius,
elevation and motion. The rules the interface is held to (targets, type, Arabic, motion, streaming, errors), with the
research behind them and the last audit's findings, are in `docs/UI_PRINCIPLES.md`.

Motion has a job or it is left out. Durations run from `--duration-instant` (a press) to `--duration-slower`
(the greeting) on Material 3's steps (100, 150, 200, 300 and 450 ms): a control answers within 200 ms and a surface
that moves (sheet, drawer, dialog) within 300 ms, on four curves: standard, decelerate for what enters, accelerate for what leaves, and a spring
for small controls. Streaming answers are typed out letter by letter behind a caret, each word fading in as it
starts (`features/chat/streamWords.ts`, a rehype plugin that wraps prose words, never code or maths, in a span); the waiting and running-tool
labels shimmer; the stop button carries a spinning gold ring; the composer grows smoothly with its text. Menus,
the model picker, dialogs and the mobile drawer animate out as well as in (`usePresence` in
`components/motion.ts` keeps them mounted until their exit animations settle), and switching chats cross-fades
through the View Transitions API (`crossFade`), with the composer gliding between its new-chat and chat
positions. `--dir` is `-1` in right-to-left layouts so anything that moves or shines along the inline axis
mirrors. Under `prefers-reduced-motion` every duration is zero, loops stop and view transitions are skipped.

On a phone (768 px and narrower, checked at 360 and 390 px wide) large dialogs (Settings, a shared conversation
on the admin page, a file's text) and side sheets (`dialog--sheet`, the admin page's account drawer) cover the
screen and pad themselves by the safe-area insets; Settings stacks its header, a sideways-scrolling row of tabs
and the panel. Small dialogs (confirmations, rename, projects) stay centred cards, where the keyboard leaves them
in view. The notification panel hangs from the header across the screen instead of from the bell. On a coarse
pointer every standalone control is a 44 px target (`.button`, Settings tabs, segmented choices, the switch and
colour dots by their hit area only, the move dialog's rows, notification rows, the preview tabs, "Forgot
password?" and the legal links), and form fields use `--text-input-touch` (16 px at least) so iOS does not zoom
into them. Controls that keep their compact look on a phone (the composer's bar, a code block's and a table's
tools, the sources and trail toggles) reach 44 px through an invisible `::before` around them (`layout.css`), as the
"+" button does. Rows that scroll sideways (the phone's starting points, Settings' tabs) fade out over their last
2rem towards the inline end (`--rail-mask`, mirrored by `--dir`), so a cut-off chip reads as more to scroll. Desktop
sizes do not change.

Arabic type has rules of its own. The Arabic family is set on the page's body and through `:where([lang|="ar"])`
only where an element declares Arabic, so it adds no weight and code, `pre` and their highlighted spans keep JetBrains
Mono on an Arabic page (a bare `:lang(ar)` matched every element and outranked them, and code lost its columns). Right-to-left running text in a message (your bubble, and an answer's paragraphs, lists and quotes whose
own words are right to left) is a step larger (`--text-read-rtl`, 17 px) and never tighter than 1.8
(`--leading-rtl`), whatever the density; tables, code and cards keep their sizes. An Arabic interface
(`data-script="rtl"`) raises `--text-xs` to 13 px. Emphasis in right-to-left text is weight, never a synthesised
italic. Lists of titles in either script (sidebar chats and projects, search results) read each title in its own
direction (`dir="auto"`) but keep the list's edge (`text-align: match-parent`), and a project's folder stays in front
of its name (the `dir` is on the name). Disclosure summaries ("Technical details") draw the steps' chevron, which
turns with the direction, instead of the browser's triangle.

Answers stay cheap to draw while they stream. `Markdown` splits the text into top-level blocks
(`features/chat/blocks.ts`; code fences and `$$` maths stay whole) and renders each through its own memoised
`Block`, so a new frame re-parses only the block that grew. User and assistant messages are `memo` and
`MessageList` hands them callbacks that never change identity, so only the streaming message redraws. The word
spans are added only while an answer streams; a finished answer is plain Markdown again, and its text uses
`content-visibility: auto` (on the text, not the whole message, so the margin character and its badge are not
clipped). Code blocks (`CodeBlock.tsx`) are highlighted by lowlight in a lazy chunk (`highlight.ts`, 18
grammars, hast with `hljs-*` classes coloured from the swatch tokens) and have copy and wrap buttons; diagrams
and previewable code add Show code or Preview ("Artifacts"). A `[n]`
marker that matches one of the answer's web-search sources becomes a superscript link to it, joined to the word
before it by a no-break space and drawn as an inline pill, not an inline-block, so it never starts a line or leaves
the full stop after it alone on the next (`citations.ts`, `.citation__link`);
hovering or focusing it shows a small card with the site, title and the search result's line
(`CitationPreview.tsx`, `role="tooltip"`, Escape closes it; `Source.snippet`, at most 300 characters, stored with
the step and checked by the leak guard; a shared page has none). Source chips show the host, under the answer
once it ends.

### Drawings in answers

A model can draw and animate in the answer itself. A finished ```` ```canvas ```` block (```` ```animation ```` is the
same) holds plain JavaScript; an ```` ```svg ```` block with SMIL elements or CSS animations is an animated SVG. Both run
in place (`features/artifacts/DrawingCard.tsx`, routed from `CodeBlock.tsx`), in the same `/preview/index.html` frame
as Preview (`sandbox="allow-scripts"`, opaque origin, `PREVIEW_CSP`: no network). A still SVG keeps its Preview.

- **Runtime** (`drawingRuntime.ts`, plain script in strings): makes a canvas 640 units wide at the frame's pixel
  density (the width and height getters and the transform calls are patched so the script counts in units) and gives
  the script `ctx`, `canvas`, `width`, `height`, `clear`, `loop((t, dt) => ...)`, `pointer`, `onClick`,
  `text(str, x, y, {size, color, align})` (right to left for Arabic), `colors` (Wasl's tokens read when the frame is
  made, `drawingEnv` in `artifacts.ts`), `dark` and `dir`. `loop`, `requestAnimationFrame`, `setInterval` and (once
  the drawing moves) `setTimeout` run only while the parent says play. Everything before the script is one line, so
  an error's line is the model's line in any browser's numbering. A throw stops it (`error`, with the line); a frame
  over 100 ms three times running, or one over 400 ms, stops it (`slow`); no `ready` within 5 s is `slow` too.
- **Messages** (`drawingFrame.ts`): the parent sends `{wasl: 'drawing', cmd}` (`play`, `pause`, `png`, `record`);
  the frame sends `ready` (animated, can record), `playing`, `error`, and a PNG or WebM as a Blob. The parent reads
  only from its own frame's window, field by field, Blobs only of the asked type and under 20 MB (PNG) or 50 MB
  (video).
- **Lifetime** (`useDrawingFrame.ts`): IntersectionObservers rooted at the chat's scroller make the frame 400 px before
  it comes into view and let it go 1,600 px past; it is told to play only while the person wants it (Play, at first
  unless `prefers-reduced-motion`), it is on screen and `drawingScheduler.ts` gives it a place: at most three at once
  across the page, the newest to ask first (Play puts a drawing first), none while the tab is hidden. A theme or
  accent change makes the frame again with the new colours.
- **Card:** the frame is the card: a rounded box with a hairline border and no header, the title from the info string
  (```` ```canvas 1:1 The inner planets ````, `splitInfo`) or an SVG's `<title>` as a muted caption under it and as the
  frame's name. Like a video player, one small translucent group floats in the bottom end corner, shown on hover and
  focus, always on touch, while paused or recording: Play or Pause (animated only) and More (`Menu`, opening upwards):
  Start over (a new frame), Record 5 s as WebM (`captureStream` and `MediaRecorder`, where the browser has them),
  Download as a picture (PNG) or the SVG, Open large (the workspace panel, a snippet of `index.html` from
  `canvasPage` and `drawing.js`, autoplaying), Show code and Copy code. A failure is one quiet line in the frame, the
  error with its line in small monospace, and Show code; Show code swaps the frame for an ordinary code block with
  Show drawing.
- **Colours:** `drawingEnv` passes the theme's ink, muted, line, surface and accent, and `series` (the accent, then
  teal, blue and rose mixed 40% toward the muted text, `mixHex`); `CANVAS_NOTE` asks for these only, the accent for
  the one thing to look at, no gradients, glows or shadows.
- **Fallbacks:** while the fence is open the block streams as code. Past `DRAWING_LIMITS.codeChars` (8,000), or on
  the desktop (no preview page), the block stays code with a note. Copy as plain text and Check this answer leave a
  drawing's code out (`plainText.ts`); read aloud already skips code.
- **Prompt:** a message that asks for a drawing, animation, simulation or interactive visual (`wantsDrawing`,
  English and Arabic, not a site, app or game) gets `CANVAS_NOTE` (`router/canvasNote.ts`) when the client has the
  code workspace, in place of `CODE_NOTE`; the workspace section has one line naming the block. The always-on
  formats list is unchanged, so prompts without the workspace (and the token budgets in the tests) stay as they were.

### Rich answers

Plans, to-do lists, how-tos and budgets draw as interactive cards (`features/chat/rich/`, `styles/rich.css`),
hooked into `Markdown.tsx`'s components (`RichBlocks.tsx`), so everything else renders as before:

- **To-do lists.** A GFM task list (`- [ ] item`, `- [x] item`) is a checklist card: live checkboxes in place of
  the disabled ones (44 px targets on touch), "3 of 7 done" with a thin `<progress>` bar, nesting kept, and Copy
  as text (the list's Markdown with the boxes as ticked now).
- **Day plans and trips.** A ```` ```plan ```` (or `schedule`, `itinerary`, `agenda`, `timeline`) block, one item
  per line (`09:00 - 10:30 | Title | note`), is a timeline card: times at the start (in the interface language's
  format), a rail of dots, titles and notes, a box per item. Lines are read loosely (`rich/time.ts`,
  `rich/plan.ts`): `9am`, `9:30 p.m.`, `9 - 11am`, Arabic and Persian digits, `ص`/`م`, `- 09:00 Title`,
  `**09:00**: Title`, a note after ` - ` or `:`. `# Day 1 - Title` (or `Day 2: ...`, `اليوم الثاني`, a weekday,
  a date) starts a day; a trip's days get tabs (arrows in reading order), other headings (`**Morning**`) are parts
  of one day. A Markdown list whose items mostly start with a time (two at least, three in five) draws as the same
  timeline, since small models forget fences; its Copy is the list as written. A plan written today, or with a
  part dated today, marks the item happening now (re-checked every 30 s). Add to calendar downloads an .ics file
  (`rich/ics.ts`, RFC 5545: floating local times, escaped and folded lines, an item without an end lasting until
  the next, at most three hours); a plan without dates starts today and each later day of a trip is the next day.
- **Steps and budgets.** A ```` ```steps ```` block is numbered step cards to tick off; a ```` ```budget ```` block
  (`Hotel, 3 nights | 360 USD | note`) lists costs with their share as a bar and a total the app adds up itself
  (ranges, Arabic digits, "free"; none for mixed currencies), since small models get sums wrong.
- **Charts.** A ```` ```chart ```` (or `graph`) block (`type: bar|line|pie`, optional `title`, `unit`,
  `series: A, B`, then `Label: 120, 140` rows, a `|` row or a Markdown table) is an SVG chart (`rich/chart.ts`,
  `chartSvg.tsx`): bars, a line with points or a pie, colours from `styles/chart.css`, a `<title>` per mark, one
  summary label for the image, numbers in the interface language, mirrored in RTL. "Show as table" swaps in the
  numbers as a table; Copy as CSV copies them.
- **Quizzes and flashcards.** A ```` ```quiz ```` (or `mcq`, `quizzes`) block (`Q:` lines, `- ` options with `[x]`
  on the correct one, `Why:`; lettered options, `Answer:` lines and Arabic labels also read) asks one question at
  a time: Check, the verdict and explanation, Next, then the score with a review and Try again
  (`rich/quiz.ts`, `QuizCard.tsx`). A question it cannot grade can still reveal its answer and is not scored; no
  answer shows while the block streams; the state is React only. A ```` ```flashcards ```` (or `cards`) block, one
  `front | back` per line or `Q:`/`A:` pairs, is a deck that flips card by card (`FlashcardsCard.tsx`: Previous,
  Next, arrows in reading order, Space or Enter flips; a 3D turn, a swap with reduced motion), laid out in the
  interface's direction with each side in its own.
- **Streaming.** A card shows the whole lines so far; an open fence's half-written last line waits for its line
  break, and a fence that ends with nothing readable falls back to a code block.
- **Ticks** are kept on the device only (`rich/checks.ts`): one localStorage key, per owner (the account whose
  settings the device holds) and answer, then per card (its block and offset) and item; only boxes the user
  changed; the newest 300 answers. A shared page keeps them in memory.
- **Visual answers.** A ```` ```keypoints ```` block (`Title | detail` per point, optional `title:`) is a grid of
  small cards; a ```` ```timeline ```` block of `date | event | detail` lines is events down a line with a dot at
  each, mirrored in RTL (a ```` ```timeline ```` whose items carry clock times stays a day's plan, `timedPlan`);
  `> [!NOTE]`, `[!TIP]`, `[!IMPORTANT]`, `[!WARNING]` and `[!CAUTION]` quotes are callouts with an icon and a word,
  never colour alone (`rehypeCallouts`, before the word-by-word fade). An ```` ```images ```` block names 1 to 3
  subjects as Wikipedia article titles, never links (`rich/visual.ts`, `VisualCards.tsx`): for each the app asks
  `GET /api/live/topic` (core `live/topicImage.ts`: Wikipedia search in Arabic, then English, the first article that
  is not a disambiguation page with a lead image under a free licence, its author and licence from Commons, a week in
  the live cache; a kid account gets nothing for a subject on `KID_UNSAFE`) and loads the picture through
  `GET /api/live/topic-image`, which reads only `upload.wikimedia.org` paths. Each picture shows its caption, the
  article, the author, the licence and a Wikimedia Commons link; a subject with no free picture shows nothing, and
  without the gateway the subjects stay a list. The prompt offers ```` ```images ```` only where the gateway can look
  pictures up (`PromptContext.pictures`: live data and page fetching, never guests).
- **Plain text.** The stored answer keeps the fences, so the model reads its own plan back. Copy, Read aloud and
  the Markdown export get each rich block as an ordinary Markdown list (`richToMarkdown` in `rich/text.ts`).

The model learns the formats from one line in the app section of the system prompt and, when the message asks to
plan or organise (`wantsPlan` in `router/prompts.ts`: plan, schedule, itinerary, trip, routine, to-do, checklist,
budget and the Arabic words for them), `PLAN_NOTE` appended to it with a tiny example of each format. A message
asking for a chart or graph (`wantsChart`) gets `CHART_NOTE`, one asking to be quizzed or for flashcards
(`wantsQuiz`; not "test" alone, so "test this code" stays code) gets `QUIZ_NOTE`; several can apply. A document
request gets `DOCUMENT_NOTE` instead of all of them.

The composer keeps unsent text (sessionStorage) and attachments (memory only) per account and chat
(`features/composer/drafts.ts`), so switching chats does not lose them. Up in an empty composer opens your last
message for editing (Esc cancels, Ctrl or Cmd+Enter sends, the composer gets focus back); the edit becomes a
new version of that message and the original stays one switch away. Esc stops a stream
only when focus is in the composer or on the page, never inside a dialog or menu. A stopped or failed answer
with text can be continued: the request carries the partial answer and a hidden turn asking for the rest, and
the reply is appended to the same message. `ChatNotices` above the composer offers Auto when the chosen model
is offline (or says nothing is online) and shows when the browser lost its connection to the Wasl server; a
beta answer still waiting after 8 s says it is waiting for a shared GPU.

Selecting text inside one answer shows "Ask Wasl" (`QuoteButton.tsx`, a portal placed at the selection: above it
with a mouse, below it on a touch screen, clear of the system's copy bar). It puts the passage in the composer as
a quote card; the next message is sent with it as a leading Markdown blockquote (`quote.ts`, at most 1,500
characters), which the chat shows as a quote above your message. One up and down control at the chat's side
(`PromptNav.tsx`, solid so the answer's text never shows through it; on a touch screen only while reading back, as one round down button centred over the message box) and Ctrl or Cmd+Shift+Up and Down move between the
messages you sent (`promptNav.ts`); past your last message the down button becomes "Jump to latest" and goes to the
newest answer, so there is no second, centred button. At the end of the chat it shows only where it clears the
column (a container query on `.messages`: 53rem, or 67rem with the wide column), never over the last answer or its
follow-ups; a narrower chat brings it out once you scroll back. Prompt positions are measured from where a jump lines them up
(the top edge plus their scroll margin), so the message just jumped to is never "next" again. Every jump (the
buttons, find, a revealed message or file) scrolls only the chat (`scrollWithin` in `promptNav.ts`, `scrollTo` clamped
to the chat's range), never `scrollIntoView`: when the chat cannot lift your last message to the top, that scrolled
the page itself, and the whole app slid up with a gap below it. A chat opened
or growing while the view follows the newest message stays at the bottom as lazily drawn answers settle.

Wasl, the character (`components/WaslMark.tsx`, `styles/character.css`), rides at the end of each answer and
stands above the new-chat greeting. While an answer streams it sits beside the line being written, or beside the
live status line when there is one; once the answer ends it stays at the end, beside the actions, where the reader
already is (`.message__foot` in `message.css`). In the margin when the column has room, at the start of that row
otherwise. It is one element throughout, so its state and motion carry on, and it glides between the rows with a
`translate` transition (none with reduced motion); nothing is measured per token. It is the
owner's design: a speech bubble outlined in deep gold with two gold bar eyes, their corners rounded a little so a
lid reads as a lid. It only mirrors app state, through the eyes and a solid badge holding one Saqr icon. The eyes
work as Anki's Cozmo's do: bars made taller, wider, flatter or tilted, cut by a top lid that slants for sad,
worried or focused (`--lid-outer`, `--lid-inner`, a four-point `clip-path` so poses ease), and for a few feelings
another stroke of the same gold (`data-eyes`, `eyesOf` in `waslLayers.ts`): a happy ∩ for hello, done, a like and
celebrating; a peaceful ◡ asleep (offline) or filing a memory away; > < for an error. Each family has its own
silhouette at 40px with motion off, and the badge, gaze and loop tell states within it apart; while a tool runs,
checks the time, sets a reminder or has an idea, the eyes look up at its badge (`badge` gaze). A change of state
is marked by one quick blink. States: greeting, typing, thinking, streaming (a bob per chunk), searching, running
code, calculating, checking the time (`clock`), forgetting (`eraser`) or another tool (by the running tool's
name), standby (`life-buoy`: the backup model is answering, or on the new-chat page will answer), and for the
newest finished answer the ending `endingOf` picks (proud, informed, solved, teaching, curious, unsure, declining,
blushing, waving, laughing, caring, greeting or done), stopped, a proposed, kept or forgotten memory, or your thumbs up or down; error,
offline and, on the new-chat page, disconnected (`wifi-off`: the device lost the server) win over all of them. Every state is a pose, so it reads with motion off, and has its own loop on the
newest answer's mark and the new-chat mark; the blink and bob use the Web Animations API (no style attributes,
so the CSP holds), and it is `aria-hidden` because the text beside it carries the same information.

Surfaces: light `#ffffff` page, `#f7f7f5` sidebar, `#ffffff` raised, `#f2f2ef` muted; dark `#18191c` page,
`#111214` sidebar, `#222328` raised, `#2a2b30` muted. Measured contrast (WCAG 2.x):

| Token (light / dark value) | Light (bg / sidebar / raised / muted) | Dark (bg / sidebar / raised / muted) |
| --- | --- | --- |
| `--text` `#14171d` / `#ececee` | 17.95 / 16.73 / 17.95 / 16.0 | 14.9 / 15.89 / 13.29 / 11.97 |
| `--text-muted` `#535b68` / `#a8adb6` | 6.85 / 6.39 / 6.85 / 6.11 | 7.8 / 8.32 / 6.96 / 6.27 |
| `--text-faint` `#5f6673` / `#9ba0aa` | 5.78 / 5.39 / 5.78 / 5.15 | 6.7 / 7.14 / 5.98 / 5.38 |
| `--gold-text` `#8a6420` / `--gold` `#daa842` | 5.35 / 4.99 / 5.35 / 4.77 | 8.09 / 8.62 / 7.21 / 6.5 |
| `--danger` `#b42318` / `#f97066` | 6.57 / 6.13 / 6.57 / 5.86 | 6.31 / 6.73 / 5.63 / 5.07 |
| `--warning` `#b54708` / `#fdb022` | 5.43 / 5.06 / 5.43 / 4.84 | 9.55 / 10.18 / 8.52 / 7.67 |
| `--border-strong` `#8b919c` / `#6b7280` | 3.17 on bg | 3.64 on bg |

`--on-gold` (ink) on `--gold`: 8.26. Every text tier clears 4.5:1 on every surface; `--border-strong`, used
for input outlines and the switch track, clears the 3:1 non-text minimum. The other accents' `--gold-text` on
bg / sidebar / raised / muted: teal `#0b6b5b` 6.43 / 5.99 / 6.43 / 5.73 and `#5fd6bf` 9.93 / 10.58 / 8.86 /
7.98; blue `#1d4ed8` 6.7 / 6.25 / 6.7 / 5.97 and `#93c5fd` 9.75 / 10.39 / 8.7 / 7.83; violet `#6d28d9` 7.1 /
6.62 / 7.1 / 6.33 and `#c4b5fd` 9.52 / 10.15 / 8.49 / 7.65; rose `#be123c` 6.29 / 5.86 / 6.29 / 5.6 and
`#fda4af` 9.3 / 9.91 / 8.29 / 7.47. Ink on each accent's `--gold` (the send button) is at least 4.24 (light
violet). The online dot `--online` is 3.38 on light `--bg` and 8.2 on dark raised. The status page's tinted
surfaces: `--warning` on `--warning-bg` (`#fef6e7` / `#3a2a12`) 5.05 / 7.51 and `--text` on it 16.71 / 11.71;
`--danger` on `--danger-bg` 5.95 / 5.41 and `--text` on it 16.24 / 12.77; `--text-muted` on `--warning-bg` 6.38 /
6.13.

Answers render maths (`$$…$$`, `\(…\)`, `\[…\]`) with KaTeX, loaded the first time an answer contains maths
(`features/chat/math.ts`). Single-dollar maths is off so prices stay text, and
delimiters inside code are left alone. Images share a 1.5 MB budget per message and are re-encoded in the
browser (WebP, or JPEG where WebP encoding is missing), from 1600 px down to 512 px on the long edge, until
they fit (`features/composer/attachments.ts`); text files and the message box are held to `CHAT_LIMITS`.

PDFs, Word, Excel and PowerPoint files (`.docx`, `.xlsx`, `.pptx`, up to the plan's `documentMb`: 32 MB on Free,
64 MB on Plus) are read to text in the browser
and sent as text files under their own names, so the gateway, the stored chat and the models see only text.
`features/composer/pdf.ts` loads pdf.js (the legacy build, for older Safari and WebKitGTK) only when a PDF is
attached; its worker is our own hashed file under `/assets`, allowed by `script-src 'self'` (worker-src falls
back to it), so no CSP change, CDN or `blob:` worker is needed, and nothing is rendered, so no font faces or
inline styles. Each page starts with a `--- Page n ---` line. Writers such as Chromium draw Arabic one glyph or
word at a time from left to right, which pdf.js joins backwards, so a line holding right-to-left text is laid out by
position and reordered item by item (`pdfBidi.ts`, a small bidi pass), and Arabic presentation forms become
ordinary letters. A mark drawn as its own item (a shadda) joins the letter whose span holds it, and zero-width
spacers are dropped. Some writers store a whole Arabic line as one item in drawing order, which position cannot
reveal: the words tell instead (`backwardsScore`: a word that starts with ة or ى, or ends in "لا", reads
backwards), and such lines are turned around with their numbers and Latin words kept as they read
(`visualToLogical`). A page with no text (a scan) or whose text is more than 2% garbled characters (a font without
a character map yields Canadian syllabics, runes or private-use code points; `UNREADABLE_SHARE`) is marked
unreadable: its junk is dropped, and up to 4 such pages (`MAX_PAGE_PICTURES`) are drawn as JPEGs (`pdfPages`, the
longest edge 1600 px stepping down to fit) and attached as images named "report p3.jpg", a note in the page's text
telling the model to read the picture. A PDF with no readable page and no room for a picture is refused, and a
password-protected one asks for the password to be removed.
`office.ts` unzips Office files itself (`zip.ts`, the browser's `DecompressionStream`, each part capped at 32 MB
inflated) and reads the XML with `DOMParser`: Word keeps headings (by built-in style name, so localised Word
works), bulleted and numbered lists and tables as Markdown; Excel becomes CSV per sheet after `--- Sheet: name
---` (cached values, dates as serial numbers); PowerPoint gives each slide's text after `--- Slide n ---`. Older
`.doc`, `.xls` and `.ppt` files stay refused. The extracted text is held to the same per-file and per-turn limits
as a text file. Plain text pasted into the composer longer than 4,000 characters (`PASTE_ATTACH_CHARS`) becomes a
"Pasted text" attachment instead of filling the box, as in Claude.

Files reach the composer by its + button (on a touch screen a menu: Photos, Take a photo, Files, each its own
picker; the photo pickers accept only the image types read, so iOS hands over a HEIC photo as JPEG), by pasting,
or by dropping them anywhere on the chat view: `useDropZone.ts` listens on the `<main>` around the composer and
shows a full-view drop card while files are dragged over it, and also takes files pasted while focus is on the
page rather than in a field. Each file is a chip in the tray (`features/composer/tray.ts`, `AttachmentTray.tsx`):
reading (a spinner), ready (a thumbnail or the file's icon and its size), or failed with its own reason
(unsupported, too large, unreadable, a locked or scanned PDF, past the limit). Retry is offered where trying again
can help (a read error, no room, the limit, text that no longer fits); a file already attached, by name, size and
date or by its content once read, is skipped with a note. A line under the tray counts the files ("3 of 8 files")
from two on, and adds the size once the attachments take half of what a message may hold. Failed chips are never
sent and leave with the message. Every chip has an x that takes it off the message before it is sent (red under
the pointer), and the composer's preview of a file has "Remove from message" too (`onRemove` on `FilePreview`), which
moves on to the next file or closes with the last. The tray state lives in `drafts.ts` (read through `useSyncExternalStore`), so a
document still reading when the user switches chats lands in its own draft. The limits and what is sent are as
before.

A chip, in the composer and on a sent message, opens the file preview (`features/files/FilePreview.tsx`): an image
fills the screen fitted to it (zoom to full size by button or double-click, swipe down to close, sideways or the
arrow keys for the next attachment of the message), text shows as the model receives it with its name, type and
size, a document cut into parts under a heading each ("Page 2", "Slide 3", "Sheet: Budget", `previewSections.ts`)
and a page sent as a picture saying so. A PDF in the composer opens on its pages as drawn (`PdfPages.tsx`, pdf.js
loaded only then, the first 30 pages as canvases fitted to the column), with Pages and "Text Wasl reads" to switch.
The dialog's one column is `minmax(0, 1fr)`, so a long file name never widens it past a phone's edge. Download saves the original file in the composer, and on a sent message the image or the text (named
`.txt` for text read out of a PDF or Office file, "Download the text").

The chat header's Files button (`features/files/ChatFiles.tsx`; a paperclip with a count, only on a chat with
files) opens the chat's files: a side sheet on a wide screen, a sheet from the bottom on a phone. It lists, newest
message first, the user's images and text files (opened as side-panel tabs) and what Wasl made: documents (the document panel opens them),
HTML and SVG previews (the code preview opens them; on the desktop, their code), Python figures and files while
the page that ran them still holds them, and images an answer links to (never loaded, as in answers). All, Sent
by you and From Wasl filter it. Each row opens the file, downloads it (a document as Word) and goes to its
message, which scrolls into view, is marked for a moment and takes focus. The list comes from a pure function
over the messages on screen (`collectFiles.ts`, cached per message so a streaming answer only re-reads itself);
a file sent twice is listed once, from its first message.

One digit system per answer (the owner, 2026-12-09; `packages/core/src/digits.ts`, `digitText.ts`). The interface
language decides it (`ChatRequest.locale`; there is no separate answer language): an answer written mostly in that
language's script (more than half of its first 400 letters outside code, links, maths and tags) uses the language's
numbering system, read from Intl (`numberingSystem` of `LOCALE_INFO`'s tag: ٠-٩ with «٫» «٬» «٪» for `ar-EG`); any
other answer uses 0-9 with "." "," "%". `answerDigits` decides it, the same object for the same choice. On the page,
`rehypeDigits` (`features/chat/digits.ts`) rewrites the prose of every answer `Markdown.tsx` draws (the chat, the
shared page, documents), after citations and before the word fade; `AssistantMessage` decides once from the whole
message (`AnswerDigitsContext`) so the pieces between steps and documents agree, and `data-digits` gives ordered lists
`arabic-indic` markers. Rewritten: every digit of a number («٣0» becomes «٣٠»), «٫» «٬», "." as a lone last decimal
point, "," in groups of three, and "%" touching the number or one space after it. Kept as written: code and code
blocks, maths, link targets, pictures' addresses, rich cards (their values keep Western digits, above), words that mix
letters of the other script with digits ("GPT-4", "H2O", "COVID-19", "5G"), a number of digits and points one space
after such a word ("iPhone 15", "Python 3.12"), addresses, emails, keycaps and phone numbers (so a copied number still
dials). Citations follow the answer («١» on the page, «[١]» in a copy). Copy, Copy as plain text, Share, Quote, the message sheet, Export and the
hidden text of a far message give the same digits (`shownDigits`); a table copied as CSV and Find use Western digits
(`westernDigits`: a spreadsheet reads «١٬٢٥٠» as text; "90%" finds «٩٠٪»); Read aloud gets the model's text, which a
voice reads by value either way. The hidden prompt's "# Now" carries the same rule in one line (`digitsLine`).

Layout uses logical properties only, so Arabic (RTL) and English share one stylesheet. The layout follows the
interface language (the owner, 2026-12-07): Arabic is right to left throughout (sidebar, header, composer, menus,
Settings, the welcome) and English always left to right, whatever language an answer is in. `applyToDocument`
(`hooks/settingsStore.ts`, and `public/boot.js` before first paint) sets `<html dir>` to `layoutDir(settings)`, the
language's direction (`LOCALE_INFO`), and `data-script` to the same, which the type tokens read for Arabic sizes and
leading. The old "Mirror the layout" switch (`mirrorLayout`) is gone; synced settings that still carry it parse
(`SyncedSettingsSchema`). In the Arabic interface only, `base.css` gives labels, headings, paragraphs, buttons, menu
items and the rest of the app's own text `unicode-bidi: plaintext` and `-webkit-match-parent` alignment, so an English
label (a source's name, a model) reads in its own order and still lines up with the page; it is all in `:where()`, so
any component's own alignment wins, and it leaves alone anything under an element with a `dir` of its own (answers,
messages, code). The English interface takes none of it. Code, numbers, charts and media controls keep their own
direction. Text fields in Arabic take plaintext too, and an empty `dir="auto"` field puts its Arabic placeholder and
caret at the right. A field the user types in (the composer, search, find, rename, edit, projects, the welcome's name,
Personalization, memories, API key names) takes `typingDir(value, locale)` (`i18n/index.tsx`): `auto` once it holds a
letter, else the interface language's direction, since `dir="auto"` on "/", "149" or an empty line falls back to left
to right. An answer's words take their own direction (`answerDir` on the `.markdown` root); everything around them,
its trail, step and live cards, Python outputs, sources, stopped note, error, Try again, Wasl and the actions row,
follows the interface, so an English interface stays left to right under an Arabic answer and the reverse. A live
card's values (rates, prices, amounts) use Western digits in Arabic too (`valueLocale` in `cards/format.ts`), a choice
made when answers were Western too; its dates and words keep the interface's digits. A card and each card body are one grid
column no wider than the card (`minmax(0, 1fr)` in `rich.css` and `live.css`), so a wide row such as the currency
converter wraps inside it on a phone instead of pushing Refresh and the notes past its edge. order. `translator` isolates a filled-in value with Latin, Greek or Cyrillic letters in a right-to-left language
(U+2068 ... U+2069, `isolateLtr`), so "report.pdf" or an English chat title at the start of an Arabic sentence cannot
turn the whole sentence left to right. Arrow keys between tabs and versions, swipes
between files, and the app's own rows inside an answer (a code block's header, a table's copy row) follow the
layout's direction (`useLayoutDir` in `hooks/useSettings.tsx`), not the language's. Icons that point along
the reading direction (`DIRECTIONAL_ICONS` in `components/Icon.tsx`: `panel-left`, `log-out`) are mirrored in
right-to-left layouts. Dialogs use `<dialog>` (focus trap and Escape for free). Paragraphs and headings
take `dir="auto"`; an answer, its lists, items, quotes and tables get the direction of their own first letter
(`answerDir` in `Markdown.tsx`, `itemDir` in `rich/RichBlocks.tsx`), since `dir="auto"` skips children that carry
a dir and so resolved every Arabic list to left to right. A table cell takes its table's direction, so it lines up
with the others, and holds its words in a `<bdi>`, so "EGX 30" or "31,250" in an Arabic table sits at the cell's
right edge and still reads as written. An item in the other script than its list puts its marker inside. The
follow-up list takes its questions' direction, label included. Code is LTR and a code block's header follows the
layout, so English code inside Arabic text keeps its order. On a narrow screen, and on a
phone held sideways (500 px tall or less, `DRAWER` in `hooks/useMediaQuery.ts`), the open sidebar is a modal
drawer: the chat behind it is inert, focus moves into it, Escape closes it and focus returns to the toggle
(`features/sidebar/useDrawerFocus.ts`).

Touch gestures use pointer events and no library (`hooks/gestures.ts` holds the arithmetic,
`features/sidebar/useDrawerSwipe.ts` and `hooks/useLongPress.ts` the DOM side):

- A sideways swipe towards the inline end that starts anywhere in the chat opens the drawer, except within 20 px
  of either side of the screen (`EDGE_GUARD`, `clearOfEdges`), which the browser's and the system's back swipes
  own. The touch is left to the page when it starts in a dialog, a field, a slider, the artifact or document
  panel, anything marked `data-own-swipe`, over a text selection, or in something that scrolls sideways (a code
  block, a table, a rail), measured once at the touch's start (`features/sidebar/touchOwner.ts`, `leftToTarget`).
  `drawerStart` takes the drag once it has moved 10 px, more sideways than vertical and the right way; a vertical
  drag stays a scroll, and a press held 500 ms first stays text selection. A swipe on the open drawer or its
  scrim closes it, and a tap on the scrim still does. Letting go (`settlesOpen`) follows a flick of 0.25 px per
  ms over the last 100 ms however short, else where the speed would carry the drawer in 120 ms, against half
  its width; it settles over `--duration-base`, which reduced motion makes instant. In right-to-left layouts
  every direction mirrors. Each move writes only the drawer's `translate` and the scrim's `opacity` through the
  CSSOM (so the CSP holds), both compositor-only; the drawer's width is read once per gesture, never per move,
  and `will-change` is set only while `data-gesture="drag"`. A mouse is left alone.
- Holding a chat in the sidebar for 500 ms opens its options menu (`MenuHandle.open`), as its `...` button does;
  moving 10 px cancels it, and the end of the touch is cancelled so the chat does not open and focus stays in
  the menu.
- `touch-action: pan-y pinch-zoom` on the frame and its vertical scrollers keeps the browser from claiming a
  sideways drag; code blocks and tables are scrollers of their own and still pan sideways. Every scroller has
  `overscroll-behavior: contain`, and so does the page while the app frame is shown, so a pull at the top of
  the chat never reloads the page.

No bottom sheets exist outside the chat and composer; one that wants swipe-to-dismiss can use the same
functions on the block axis (`lockAxis`, `drawerProgress`, `settlesOpen`). Menus follow the WAI-ARIA menu button pattern (arrows,
Home, End, typeahead, Tab closes); the settings tabs also take left and right, mirrored in RTL, while they run
in a row on a narrow screen. With a coarse pointer, icon buttons are 44 px and Enter adds a new line by
default. Footer links, the shared-link list and the Beta note's button are at least 24 px tall
(`--target-min`, WCAG 2.5.8), 32 px with a coarse pointer. Table cells wrap at word boundaries and a wide table
scrolls inside its frame. A sidebar too short for its list (a phone on its side) scrolls as one column. The
frame keeps clear of the notch and home indicator through `env(safe-area-inset-*)` (`--safe-*`
tokens), and heights capped by the viewport use `dvh` where supported. The chat column fills the frame inside
those insets (`block-size: 100%`, not a full `100dvh` that ran past the frame by the insets), the frame clips
(`overflow: clip`, which focus and jumps cannot scroll, unlike `hidden`), and while it is shown the page itself
neither scrolls nor bounces (`html[data-frame="app"]`, set by `app/useAppFrame.ts`; never a root `:has()`, which
restyles the whole page on every streamed word). `interactive-widget=resizes-content` makes the on-screen keyboard
shrink the frame on Android, so the composer sits above it instead of the page sliding. Motion stops under
`prefers-reduced-motion`. Keyboard shortcuts (`hooks/useShortcuts.ts`) are listed in a dialog opened with Ctrl
or Cmd and `/`.

Settings, the two-step setup (with the QR encoder), the shared-chat page, the legal and marketing pages, the email code
screen, the password reset and the two-step sign-in load on demand (`React.lazy`), and only the font weights
the tokens use are bundled.
