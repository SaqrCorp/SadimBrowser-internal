# Wasl against frontier chat apps (2026-12-07)

How Wasl compares with ChatGPT, Claude, Gemini, Mistral's Vibe (formerly Le Chat) and Perplexity, what this
branch closed, and what is left, split into free work and work that costs money. The comparison is based on each
product's own help pages, read on 2026-12-06 and listed under Sources. Where a vendor documents nothing, this page
says so rather than guessing. Wasl's side was read from the code and checked in the running app.

Two products were renamed in 2026. Mistral now calls Le Chat **Vibe**, and Perplexity calls its threads
**Sessions** and its workspaces **Projects**.

## What Wasl already matches

| Pattern (who does it) | Wasl |
| --- | --- |
| Sidebar with history, search (Ctrl/Cmd+K) and projects with their own instructions (all five) | Sidebar, `SearchDialog` (titles and server full-text search), projects with instructions |
| A "+" menu in the composer for files, modes and tools (ChatGPT, Claude, Gemini) | `ToolsMenu`: attach, Web search, Think, Writing tools; "/" modes |
| Memory you can see, edit, delete and turn off, where turning it off keeps it (all five) | Settings, Personalization, Memory; the model only proposes, the user saves (`save_memory`) |
| Temporary chat left out of history and memory (ChatGPT, Claude, Gemini, Vibe, Perplexity incognito) | Temporary chat, explained on the new-chat page and in the footer |
| Snapshot share links with a central list (ChatGPT, Claude, Gemini) | `/s/:id` snapshots, Settings, Data, Shared links |
| Export and account deletion in settings (all five) | Settings, Data (export, import) and Account (delete) |
| Edit and regenerate as versions with "2/2" arrows, and branching into a new chat (ChatGPT, Gemini) | `VersionSwitch`, "Branch in new chat" |
| Scheduled tasks you can review and delete (ChatGPT, Gemini, Vibe, Perplexity) | `schedule_task`, Settings, Notifications, the bell |
| A usage meter with the reset time, a warning before the limit, the reset time at the limit (ChatGPT, Claude, Gemini, Perplexity) | `UsageMeter`, `UsageLimitPill` (a "!" pill inside the composer, as Claude shows it), 429 `quota_exceeded` with `resetsAt` |
| Artifacts and canvas beside the chat (ChatGPT, Claude, Gemini, Vibe) | Preview panel for HTML and SVG, document panel with Word and PDF export |
| A public status page (ChatGPT, Claude, Vibe, Perplexity) | `/status` and `/api/health` |
| A list of keyboard shortcuts (ChatGPT) | Shortcuts dialog (`useShortcuts`) |
| A tutoring mode that guides instead of answering (ChatGPT study mode, Claude learning mode, Gemini Guided Learning) | Learn («تعلّم», `/learn`): stays on for the chat, ends with a short quiz; offered by a home chip and a homework tip |

## Closed on this branch

- **Keep a temporary chat** (ChatGPT lets a temporary chat be saved as a regular one). A "Keep chat" button in a
  temporary chat's header turns it into an ordinary, saved chat. The button is hidden while an answer streams.
  `useChatActions.keep`, `ChatHeader`.
- **Delete all shared links** (ChatGPT, Gemini). `DELETE /api/shares` plus a confirmed "Delete all links" button
  in Settings, Data, shown when there are two or more links.
- **Correctness fixes found by the audit** that frontier apps get right, all listed in the CHANGELOG row for
  2026-12-07:
  - An unanswered message is refunded.
  - A conflicting save no longer drops the answer that was streaming.
  - A model error in the middle of a stream is no longer taken as a complete answer.
  - Auto picks a model that can see images.
  - A dialog opened inside Settings no longer closes Settings as well.
- **Help people think, not think for them** (2026-12-07, `docs/PRODUCT_PRINCIPLES.md`):
  - **Learn** matches ChatGPT's study mode, Claude's learning mode and Gemini's Guided Learning: a prompt on the
    same model that asks first, hints a step at a time and ends with a quiz. It stays on for the chat, as study mode
    does, and a homework tip offers it in Arabic and English.
  - **Think it through** (`/weigh`): options, trade-offs, assumptions and questions for the user, without choosing.
    None of the five vendors documents a decision mode.
  - **Check this answer**: each factual claim searched on the web and marked supported, unclear or contradicted, with
    the results. Gemini had a double-check button that coloured sentences after a Google search; its help pages no
    longer describe it. No other vendor documents one.
  - **Honest by default**: the hidden prompt now asks the model to say how sure it is and "I do not know" instead of
    guessing.

## Gaps, ranked by impact and cost

### Free, worth doing next

| # | Gap | Who has it | Effort | Notes |
| --- | --- | --- | --- | --- |
| 1 | Answers can draw on past chats, with citations back to them | ChatGPT ("Reference chat history"), Claude (search shows as a tool call), Gemini ("Previous chats") | Medium | Wasl already has the FTS5 index (`store/search.ts`). Offer a read-only `search_chats` tool to signed-in, non-temporary chats, cite hits as `[n]` links that open the chat at the message, and add a Personalization switch for it |
| 2 | Project knowledge: files shared by every chat in a project | ChatGPT, Claude, Vibe, Perplexity | Medium | Text extraction already runs in the browser (`composer/pdf.ts`, `office.ts`). Store the extracted text per project within the storage allowance and send it under project instructions, fitted by `fitContext` |
| 3 | Show when an answer used memory | ChatGPT, Perplexity | Small | Memories are sent with every request. A "Used memory" note under an answer needs the model to say which memories it used, or a cheap overlap check |
| 4 | Continue a shared chat in your own account | Gemini | Small to medium | `/s/:id` already serves the messages. A "Continue in Wasl" button would import them as a new chat after sign-in (`useGuestImport` is the pattern) |
| 5 | Hands-free voice conversation | ChatGPT, Claude, Gemini Live, Vibe, Perplexity | Medium | Dictation and read-aloud exist. Chaining them (listen, send, read the answer, listen again) is free in browsers that ship Web Speech. WebKitGTK has none, so the desktop app on Linux would not get it |
| 6 | Update a share link to the chat's current state | ChatGPT ("Update link") | Small | Today you delete the link and share again, which changes the address |
| 7 | Offline app shell | No vendor documents one | Medium | `sw.js` only handles push. Caching the built shell would open the app offline, where the message queue already waits for the network. It needs care so an update never serves stale code |
| 8 | Long-chat rendering | Not documented by any vendor | Medium | Only `content-visibility` today (`message.css`). Chats near 2,000 messages would benefit from windowing |

The audit also found bugs that are not fixed yet. They are listed in `.agents/memory/audit-maturity-2026-12-07.md`.

### Paid

The prices below are rough, taken on 2026-12-06. Check them before buying.

| Gap | Who has it | Rough cost |
| --- | --- | --- |
| A real Saqr chat model served around the clock (the beta stream runs on free Kaggle and Colab sessions with gaps between runs) | Everyone serves their own | One always-on 24 GB GPU (L4 or A10 class) costs roughly $0.5 to $1.2 an hour on common clouds, so about $350 to $900 a month |
| Voice mode with good speech recognition and speech output in every browser and in the desktop app | ChatGPT, Claude, Gemini, Vibe, Perplexity | Hosted Whisper-class transcription is cents per audio hour (Groq lists whisper-large-v3-turbo). Speech output from Workers AI draws on the same neuron allowance as the backups. Expect a few dollars a month at beta volume |
| Image generation | ChatGPT, Gemini, Vibe | Workers AI image models share the 10,000 free daily neurons with the safety check and backup. Beyond that it is Workers Paid ($5 a month) plus neurons |
| 30-day database restore window instead of 7 days | Not applicable | Workers Paid, $5 a month (D1 Time Travel; see `docs/DEPLOYMENT.md`, "Backups, releases and rollback") |
| Store apps for iOS and Android | All five | Apple Developer Program $99 a year, Google Play $25 once. Tauri 2 can target mobile, but that is untested here |

## Is the product coherent?

- **Naming.**
  - "Temporary chat" and "Branch in new chat" match ChatGPT's and Gemini's terms.
  - "Projects" matches ChatGPT, Claude, Vibe and Perplexity.
  - The settings tab with id `chats` is labelled "Defaults" on screen. Only the code name differs, so users see no
    inconsistency.
- **Settings tabs.**
  - The tabs are Account, Plan and API keys (only once payments are on), General, Personalization, Defaults,
    Notifications, Speech, Data, Connections (desktop only) and About.
  - Shared links, export, archive and the privacy switches sit under Data, as ChatGPT's Data controls do.
  - Memory sits under Personalization, as in ChatGPT.
- **Arabic.**
  - The Arabic interface is right to left throughout (sidebar on the right) and the English one always left to right,
    whatever language an answer is in (2026-12-07; the "Mirror the layout" switch was removed).
  - No vendor documents how its interface behaves in Arabic, so there is no reference to compare against.
- **Limits.**
  - Wasl uses one daily budget per UTC day.
  - Claude, Gemini and Perplexity use rolling five-hour and weekly windows. A daily budget is simpler to explain, and
    the meter already shows the reset time.

## Sources

- **OpenAI:**
  - [Memory](https://help.openai.com/en/articles/8590148-memory-in-chatgpt)
  - [Data controls](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt)
  - [Sharing](https://help.openai.com/en/articles/7925741-sharing-conversations-and-scheduled-tasks-in-chatgpt)
  - [Usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits)
  - [Searching history](https://help.openai.com/en/articles/10056348-how-do-i-search-my-chat-history-in-chatgpt/)
  - [Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
  - [Scheduled tasks](https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt)
  - [Voice](https://help.openai.com/en/articles/20001274-chatgpt-voice)
  - [Shortcuts](https://learn.chatgpt.com/docs/reference/commands)
  - [Settings](https://learn.chatgpt.com/docs/reference/settings)
- **Anthropic:**
  - [Chat search and memory](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
  - [Error messages](https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages)
  - [Usage limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work)
  - [Sharing](https://support.claude.com/en/articles/10593882-share-and-unshare-chats)
  - [Projects](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)
  - [Artifacts](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them)
  - [Incognito](https://support.claude.com/en/articles/12260368-use-incognito-chats)
  - [Export](https://support.claude.com/en/articles/9450526-export-your-claude-data)
  - [Voice](https://support.claude.com/en/articles/11101966-use-voice-mode)
- **Google:**
  - [Gemini basics](https://support.google.com/gemini/answer/13275745?hl=en&co=GENIE.Platform%3DDesktop)
  - [Chats](https://support.google.com/gemini/answer/13666746?hl=en&co=GENIE.Platform%3DDesktop)
  - [Usage limits](https://support.google.com/gemini/answer/16275805?hl=en)
  - [Public links](https://support.google.com/gemini/answer/13743730?hl=en&co=GENIE.Platform%3DDesktop)
  - [Past chats](https://support.google.com/gemini/answer/16598469?hl=en)
  - [Canvas](https://support.google.com/gemini/answer/16047321?hl=en&co=GENIE.Platform%3DDesktop)
  - [Scheduled actions](https://support.google.com/gemini/answer/16316416?hl=en&co=GENIE.Platform%3DDesktop)
- **Mistral:**
  - [Le Chat is now Vibe](https://help.mistral.ai/en/articles/682992-le-chat-is-now-vibe)
  - [Vibe overview](https://docs.mistral.ai/vibe/overview)
  - [Projects](https://docs.mistral.ai/vibe/work/web/projects)
  - [Memories](https://docs.mistral.ai/vibe/chat-legacy/memories)
- **Learning and checking** (read on 2026-12-07):
  - [ChatGPT study mode](https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt)
  - [Claude learning mode](https://www.anthropic.com/news/introducing-claude-for-education)
  - [Gemini Guided Learning](https://blog.google/products-and-platforms/products/education/guided-learning/)
  - [Gemini responses](https://support.google.com/gemini/answer/16279220?hl=en)
- **Perplexity:**
  - [Memory](https://www.perplexity.ai/help-center/en/articles/10968016-memory)
  - [Sessions](https://www.perplexity.ai/help-center/en/articles/10354775-technical-capabilities-of-threads)
  - [Projects](https://www.perplexity.ai/help-center/en/articles/10352961-what-are-projects)
  - [Credits and limits](https://www.perplexity.ai/help-center/en/articles/13838041-how-credits-work-on-perplexity)
- **Cloudflare:**
  - [D1 Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/)
  - [Worker rollbacks](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/rollbacks/)
