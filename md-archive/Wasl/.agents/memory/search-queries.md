---
name: Search with key words, keep only on-topic hits, be honest when nothing came back
description: How Wasl writes web search queries, which free-engine results it keeps, and what the model is told.
---
Rule: never search with the message as typed. `keywordQuery` (`packages/core/src/router/searchQuery.ts`) writes the
query `searchFirst` runs for a model that cannot call tools: at most 8 words that name the subject, filler dropped
in English and Egyptian Arabic, «ماتش» and «كورة» written as the standard words, "today" or «اليوم» added to a
question about now that names no date. A model that calls `web_search` and only copies the message gets the same
key words (`tightenSearch`, the step marked corrected). No model call writes the query: it would cost a call and
time on every search.

Rule: a free engine's result is kept only when it names the subject (`relevant` in `tools/searchTerms.ts`): every
strong word with one or two, two thirds with more; generic words (football, match, results, months, numbers) count
only when nothing else is there; a word counts only where a word of the result starts with it ("egypt" in
"Egyptian", «مصر» in «المصري», never "dec" in "decided"). A question about now (`isNowQuery`) asks Bing News first
and never Wikipedia. Nothing on topic is `NO_RESULTS`: one sentence, one next step, no sites or apps named, nothing
cited. Brave results are not filtered (the tests' fake Brave answers "Cairo weather" to everything).

Rule: a model that cannot call tools gets `searchedFor` in the prompt ("results arrive in a `<tool_result>` block,
never ask the user to turn on web search"), not `web_search` in its tool list: Groq fails the call with "Tool choice
is none, but model called a tool" when a tool is listed and `tool_choice` is `none`.

Rule: `sports` is offered only when its source covers the football asked about (`sportsCovers`,
`live/football/coverage.ts`, data per source: the countries whose football it has and its cups). What the words
name wins (a cup, then a country by name, league or club, English and Arabic); a question that names none
("ماتش النهارده الساعة كام", "who won the match yesterday") is about the football where the user is (the `Place`
preflight.ts builds). Never read the message alone: from Cairo, "today's match" kept the OpenLigaDB tool that
cannot answer it. Another sport named and not football: never the tool.

Rule: a football search names its competition, through one function (`footballQuery`, `router/searchQuery.ts`):
`searchFirst` (`placedQuery`) and a model's own call (`tightenSearch`, the one after a failed `sports` too). The
message's competition, else the user's country's top league as the press names it, in the query's language
(`competitionName`: «الدوري المصري», "Saudi Pro League"); a query that names a team, a country or a competition is
left alone and never gets the country beside it (that made `relevant` demand «مصر» in every report). A model's
query about an event gets the day the message asked about when it names none.

Rule: a result must be about the query's sport (`querySport`, `sameSport`; `live/sportWords.ts`): Egyptian clubs
field handball, basketball and volleyball teams, and the press names the sport in one word («يد الأهلي», «سلة
الزمالك»), so a club and league match is not enough. «على يد» (at the hands of), «لمسة يد» (a handball foul) and
«الطائرة» alone (a flight) are not other sports. A query about one day and an event keeps only results dated from
two days before to one after (`dayWindow`); undated ones stay, after the dated; nothing left is `NO_RESULTS`, never
last month's report. Prices and the weather get no window: their pages keep old dates while their numbers change.

Why (2026-12-09): an Egyptian-Arabic question about today's Egyptian match kept the German-only sports tool, searched
without the league, let a handball story through and answered from old articles.

Why: on 2026-12-08 production answered "is there a match in Egypt now" with the Workers AI backup, which searched
the whole message, got a dictionary entry for "there" and Wikipedia junk, and told the user to turn on web search
that was already on. Step cards now show "Searched the web for “…”" to people who are not developers.

Rule: some messages have nothing to look up (`nothingToLookUp`, `router/toolChoice.ts`): small talk, a question about
Wasl itself, and feelings shared without asking for facts (`sharesFeelings`, `asksForFacts` in `router/feelings.ts`).
They are offered no `web_search`, `searchFirst` runs none, and the prompt says plainly that no search ran
(`NOTHING_TO_LOOK_UP`). Web search reads the newest message only: an earlier question never makes a greeting search.

Rule: a failed search says so (`SEARCH_DOWN`), never "nothing came back". An engine that answers with a bot check,
a captcha, an HTTP 202 or a page with no results block is a failed engine (`SearchUnavailable`), and every engine
failing is a failure, not `NO_RESULTS`. The status probe runs one real Arabic news query every five minutes
(`searchHealth`, `PROBE_QUERY` in `server/src/status/probe.ts`): results operational, nothing on topic degraded,
every engine failing an outage. A HEAD request said "operational" all day while every search was empty.

Rule: a query is key words only. Instruction words ("search the web", "then give me a summary", «ابحث في الويب»,
«ثم أعطني ملخصًا», "make a table") never reach it, and a follow-up that only reshapes the last answer ("put it in a
table", «اعملها جدول») searches the previous topic (`reshapes`, `withPrevious`). Bing News matches every word, so
ranking words ("top", «أهم», "latest") are dropped for it (`newsQuery`).

Why (2026-12-09, after #171): a greeting ended "[1–3]" after a search for "help"; a message about feeling low got
a search for «مش كويس نفسيا» and its "found nothing" leaked into the care reply; Wasl searched «الويب أهم أخبار
اليوم مصر ثم أعطني ملخصًا»; DuckDuckGo's bot check (HTTP 202) read as "no results".
