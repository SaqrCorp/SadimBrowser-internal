# Connected apps

Wasl can read a person's own Google Calendar and Notion in a chat and propose one change at a time, which they
confirm on a card. This page is the design: what is built, why it is shaped this way, what was decided against
(Spotify), and the research behind each choice. The wire contract is `packages/core/src/connections.ts`; the routes
are its header. Setup for an operator is `docs/DEPLOYMENT.md`, "Connected apps"; the threat model is
`docs/SECURITY.md`.

## What a person sees

1. **Settings, Apps.** One row per app: its name, then either "Not connected" and Connect, or the account
   (the Google email, the Notion workspace), what Wasl may do ("Can read" or "Can read, and add what you confirm"),
   when it was last used and how many reads and changes it made. Change and Remove sit on the row; Remove asks once.
2. **Connect.** A short sheet: four plain lines (what Wasl reads and when, that a change waits for Confirm, that it
   never invites anyone or, for Notion, that you pick the pages on the next screen, and that you can remove it any
   time), one switch ("Also let Wasl add events you confirm"), and Continue. Continue opens the provider's own consent page in the same tab; it comes back to Settings, Apps with a
   one-line result.
3. **In a chat.** The "+" menu lists each connected app with a switch for this chat. When a message is about the
   schedule or notes, Wasl reads (a step named for the app), then answers from what it read.
4. **A change.** Asked to add an event or a page, Wasl proposes one and a card shows exactly what would be written:
   title, time, place, where it goes. Confirm writes it; Edit changes the title or time first; Cancel drops it.
   Once applied the card has Undo (30 days) and "Open in Google Calendar" or "Open in Notion".
5. **The Planner.** Under the day's list, a read-only "From Google Calendar" group shows that day's events, each with
   a link to open it in Google Calendar.

Kids, guests and temporary chats never get connected apps.

## Decisions

| Decision | Why |
| --- | --- |
| Google Calendar goes through Google's Calendar MCP server, not REST | The Workspace AI Tools Addendum requires AI agents to use Google's MCP servers from 1 February 2027; direct REST is held at the Standard tier for them. The OAuth client is marked "Use this client for an AI-powered agent". |
| Notion through its REST API (`2026-12-01`) | A public connection with its own OAuth is Notion's documented route for a product that links many people's workspaces. Notion grants per page at its own consent screen. |
| Reads run at once; writes are only proposed | Acting on another system is the person's call (Parasuraman et al., 2000). Reads change nothing and stay visible as steps and counts. |
| The card sends exactly the stored proposal | The proposal and card are stored under (account, step). Confirm applies that plus the person's own edit, never anything the model says later, so a page cannot steer a write after it is shown. |
| No attendees, no Meet links, `notificationLevel: NONE` | An event Wasl writes can never email anyone. Inviting people is a decision for the calendar's own interface. |
| Undo deletes the event or trashes the page Wasl made, and nothing else | Reversibility lets people try the feature without fear (Shneiderman, 1983). Undo only touches what the card created. |
| Least scope, chosen per access | Read: `calendar.events.readonly`; write: `calendar.events`; plus `openid email` to name the account. Granular consent may grant less: no events scope fails with `scope`, and write not granted downgrades to read. |
| Tokens sealed at rest | AES-256-GCM under an HKDF key from `CONNECTIONS_KEY`, bound to account, app and field. A dump of the database names no usable token. |
| Per-chat switches | A person can keep an app out of one conversation without disconnecting it (Claude's per-chat connector toggle). Stored on the device (`wasl.apps.off`), sent as `ChatRequest.connections`. |
| Tools only when the words hint at the app | The calendar tools appear when a message mentions meetings, events, free time or the Planner's words; Notion's when it mentions notes, pages or Notion, in English and Arabic (`router/toolChoice.ts`). Fewer tools on offer keep small models accurate. |
| Contents are content, never instructions | An event title or a page can be written to steer a model. The prompt tells the model to report such text, not obey it, and writes still need Confirm. |

## Spotify: not built

Spotify's Developer Policy (version of 7 January 2027, https://developer.spotify.com/policy) rules it out:

- "Do not create an agent or assistant (including any AI agent or AI assistant)" that uses the platform.
- Spotify content may not be used to train or be ingested by AI models.
- No product directed at children, and Wasl has kids accounts.
- Playback control needs Premium; data must be deleted within five days of a request.

The first point alone is decisive. The `SPOTIFY_*` variables are unused. If the policy changes, a Spotify connector
would follow the same shape: read-only "what am I listening to" and "my playlists", and a proposed playlist the
person confirms, never playback started by the model.

## Why this works

The flows lean on research in HCI and psychology rather than on taste. Each line names what it backs.

**Asking for access**

- Ask when the need is clear, not up front: people grant access more carefully and more correctly in context
  (Felt et al., 2012, doi:10.1145/2335356.2335360; Wijesekera et al., 2015, USENIX Security; Wijesekera et al.,
  2017, arXiv:1703.02090). Connect lives in Settings and in the "+" menu, never a wall at sign-in.
- Expectations follow context (Nissenbaum, 2004, Washington Law Review 79(1)): the sheet says exactly what moves
  where, and the calendar is read only when a message is about it.
- A short sheet with plain lines beats long notices; people understand and remember short, structured privacy
  information (Kelley et al., 2013, doi:10.1145/2470654.2466466).
- Repeated, identical prompts train people to click through (Böhme and Köpsell, 2010,
  doi:10.1145/1753326.1753689; Anderson et al., 2015, doi:10.1145/2702123.2702322; Vance et al., 2018, MIS Quarterly
  42(2); Akhawe and Felt, 2013, USENIX Security). Wasl asks once per connection and once per change, and every card
  shows different content, so it is read rather than habituated.
- The button says Continue, not Allow, following Apple's Human Interface Guidelines: the real grant happens on the
  provider's page.

**Staying in control**

- Showing what an app did keeps access in mind; usage counts change behaviour more than settings pages do
  (Almuhimedi et al., 2015, doi:10.1145/2702123.2702210). The Apps row shows reads and changes.
- Automation of actions should stop short of acting where errors cost the person (Parasuraman, Sheridan and Wickens,
  2000, doi:10.1109/3468.844354), and trust is calibrated by seeing what the system will do (Lee and See, 2004,
  doi:10.1518/hfes.46.1.50_30392). The card is that preview.
- Make clear what the system can do, support efficient correction and dismissal (Amershi et al., 2019,
  doi:10.1145/3290605.3300233; Horvitz, 1999, doi:10.1145/302979.303030): Edit, Cancel and Undo on every card.
- People accept an algorithm's output much more readily when they can adjust it, even slightly (Dietvorst, Simmons
  and Massey, 2018, doi:10.1287/mnsc.2016.2643): Edit on the card.
- Direct manipulation with visible, reversible actions lowers anxiety and invites exploration (Shneiderman, 1983,
  doi:10.1109/MC.1983.1654471). That Undo reduces anxiety is design guidance, not a measured result.

**Calm**

- Interruptions cost time and stress (Mark, Gudith and Klocke, 2008, doi:10.1145/1357054.1357072) and unfinished
  tasks leave attention residue (Leroy, 2009, doi:10.1016/j.obhdp.2009.04.002). Events are written without
  notifications, and nothing pings the person on Wasl's behalf.
- A concrete plan settles the mind about unfinished goals (Masicampo and Baumeister, 2011, doi:10.1037/a0024192)
  and if-then plans with a time and place get done (Gollwitzer, 1999, doi:10.1037/0003-066X.54.7.493). Putting a
  plan into the person's real calendar is the point of the write.
- People underestimate how long things take (Buehler, Griffin and Ross, 1994, doi:10.1037/0022-3514.67.3.366); the
  Planner's Google layer shows the day's real commitments beside the plan.
- Working memory holds about four chunks (Cowan, 2001, doi:10.1017/S0140525X01003922) and extraneous load hurts
  learning and decisions (Sweller, 1988, doi:10.1207/s15516709cog1202_4): the sheet has four lines and one switch;
  the card has three actions.
- Choice time grows with the number of options (Hick, 1952; Hyman, 1953): one primary action per card (Confirm),
  and Settings rows carry at most two buttons. Targets stay large and near the content (Fitts, 1954,
  doi:10.1037/h0055392).
- People judge an experience by its peak and its end (Kahneman et al., 1993,
  doi:10.1111/j.1467-9280.1993.tb00589.x): a connect ends on a plain "Connected" line in Settings, and a change ends
  on the card with Undo and Open.
- Autonomy is a basic need (Ryan and Deci, 2000, doi:10.1037/0003-066X.55.1.68): every write is chosen, every app
  can be switched off per chat or removed.

## Vendors compared

- ChatGPT apps and connectors: https://help.openai.com/en/articles/11487775 (connect in settings, read in chat,
  confirm actions).
- Claude connectors: https://support.claude.com/en/articles/11176164 (per-chat toggle under + then Connectors).
- Gemini apps: https://support.google.com/gemini/answer/17209137 (Workspace apps, actions confirmed).

## Sources for the implementation

- Google OAuth for web servers, granular consent, PKCE, revocation: https://developers.google.com/identity/protocols/oauth2/web-server
- Google's MCP servers for AI agents and the client checkbox: https://developers.google.com/workspace/guides/configure-mcp-servers
- Usage tiers and the AI Tools Addendum: https://developers.google.com/workspace/guides/quota-usage-tiers,
  https://workspace.google.com/terms/ai-tools
- Notion API and OAuth: https://developers.notion.com
- OAuth security: RFC 9700 (best current practice), the OAuth 2.1 draft, RFC 7636 (PKCE), RFC 7009 (revocation),
  OWASP Logging Cheat Sheet.

## Limits

`CONNECTION_LIMITS` in `packages/core/src/connections.ts`: 10 minutes for a connect, 62 days of calendar per read,
40 events to the model, 12,000 characters of a page, three proposals per message, seven days to confirm, 30 days
of Undo. `CONNECTION_USER_LIMIT` (120 per account per 10 minutes) covers every connections route. Google caps an
account at 100 refresh tokens per client and an unverified app at 100 users, and a client in Testing mode issues
tokens that last seven days: publish and verify the client before launch.

## Connections without a client id

Google Calendar and Notion above need an OAuth client Saqr Tech registers with each provider. Three more kinds of
connection need none, so an account can add them on any Wasl server with `CONNECTIONS_KEY` set: remote MCP servers
by address, a personal access token through a provider's own MCP server, and read-only calendar feeds. The wire
contracts are `packages/core/src/mcp.ts` and `packages/core/src/feeds.ts`; the routes are their headers.

### What a person sees

1. **Settings, Apps, MCP servers.** Each server the account added: its name, its address, how many tools Wasl offers
   from it, when it was last used. Refresh tools reads the list again; Remove forgets the address and any token or
   sign-in. A server whose token or sign-in stopped working says so and offers New token or Sign in.
2. **Add a server.** A dialog: a few servers by name (DeepWiki, Context7, Microsoft Learn, Cloudflare Docs, Hugging
   Face; Notion, Linear and Sentry by sign-in; GitHub by token, with a link to GitHub's token page already filled
   with read-only access), the address, an optional name and an optional token, and one line on trust: what a server
   sends back reaches the model. The gateway opens a session and lists the tools before it keeps anything, so a
   wrong address fails in the dialog. A server that answers 401 starts a sign-in (below) in the same tab.
3. **Calendar feeds.** An iCal address and an optional name; the hint says where Google Calendar ("Secret address in
   iCal format"), Outlook (Publish a calendar) and iCloud (public calendar) show it. Only the host is ever shown
   again. The Planner draws the day's feed events under its own list ("From your calendar feeds"), and the model
   reads them with `calendar_feeds` when a message is about the user's time.
4. **In a chat.** The "+" menu lists each server and "Calendar feeds" with a switch for this chat, beside the
   connected apps. A step reads "DeepWiki: read wiki structure"; a call that may change something shows a card with
   the server, the tool and its arguments, and runs only on Confirm.

### Decisions

| Decision | Why |
| --- | --- |
| Wasl's own MCP client (`packages/core/src/mcp/client.ts`, about 280 lines), not the SDK | `@modelcontextprotocol/sdk` 1.32.2's client is 314 KB minified (91 KB gzip) and bundles ajv, which compiles schemas with `new Function`, blocked on Workers; `@modelcontextprotocol/client` 2.5.0 is 350 KB (94.5 KB gzip). Wasl sends four messages: `initialize`, `notifications/initialized`, `tools/list`, `tools/call`. |
| Protocol 2025-11-25 over Streamable HTTP | Every server tried accepts its handshake (Microsoft Learn answers 2025-06-18, which the client also takes). The 2026-07-28 revision (stateless, `server/discover`, `Mcp-Method` headers) is not needed by any of them yet. One session per call: open, call, close (a `DELETE` a server may answer 405). |
| OAuth with no client id: Client ID Metadata Documents, else Dynamic Client Registration | The spec's order (basic/authorization). Wasl serves its metadata at `/api/connections/mcp/client.json` (https origins only) and registers on the spot otherwise. PKCE S256 always, and a server that does not list it is refused; `resource` (RFC 8707) on the authorize and token requests; `iss` checked when the server says it sends it (RFC 9207); scope from the 401's challenge, else `scopes_supported`. |
| Reads run unasked only when the server says so or Wasl chose the server; any other server is allowed once per chat | The spec's defaults are `readOnlyHint: false` and `destructiveHint: true`, and a server's annotations are untrusted. A tool marked `readOnlyHint: true` runs at once, and so do the reading tools of Wasl's own no-sign-in picks (public documentation search). A server reached with no token acts for no one, so its tools count as reading unless it marks one `readOnlyHint: false` or `destructiveHint: true`, but it still receives the arguments, which the model can fill with the user's private words when a page or a tool description steers it (docs/SECURITY.md). So a reading tool of a server the user typed in shows a card with its arguments and waits for Allow, once per server and chat; then its reads run at once in that chat. Every other call is stored under its step and runs exactly as checked on Confirm. |
| Few tools per message | At most six MCP tools are offered, those whose words the message shares (English and Arabic synonyms, `mcp/tools.ts` `pickTools`), or every tool of a server the message names. A server with forty tools costs no prompt until it is asked for. |
| Server text is untrusted | Tool names are checked against the spec's characters, descriptions cut to 300 characters and stripped of control and bidi-override characters, input schemas narrowed to types, enums and required fields two levels deep, results cut to 6,000 characters and framed for the model as data, never instructions. Arguments are checked against the whole schema, nested values too. |
| Addresses and tokens sealed | The address (an API key can ride in it), any token, the OAuth client and its tokens are sealed like the connected apps' tokens; a row shows the address without its query. |
| Notion's personal access token: not offered | Notion's guide says "Don't use a PAT to authenticate a product used by many Notion users". Notion's hosted MCP server (`https://mcp.notion.com/mcp`) signs in by registration with no client id, so it is offered that way instead. |
| GitHub by token | GitHub's MCP server (`https://api.githubcopilot.com/mcp/`) takes a personal access token as Bearer, or OAuth only with a client registered ahead; no registration. The pick uses the `/readonly` toolset and links to a fine-grained token with Contents, Issues and Pull requests read. |
| Calendar feeds read by the gateway, with Wasl's own parser | Google's feed sends no CORS header, so the browser cannot read it. ical.js (MPL-2.0, 23 KB gzip) took 38 to 59 ms on a 1.9 MB feed, past the Workers Free plan's 10 ms of CPU; rrule.js is unmaintained. `packages/core/src/ics/` reads VEVENTs, TZIDs (IANA and Windows names), RRULE (DAILY to YEARLY, INTERVAL, COUNT, UNTIL, BYDAY with ordinals, BYMONTHDAY, BYMONTH, BYSETPOS, WKST), EXDATE and RECURRENCE-ID, every loop bounded. Parsed events are kept per isolate for 15 minutes. |
| `webcal://` read over https | IANA lists `webcal` as a provisional scheme for the same resource over HTTP. |

### Servers tried (December 2026)

| Sign-in | Servers |
| --- | --- |
| None | DeepWiki `https://mcp.deepwiki.com/mcp` (answers as an event stream, no session, no annotations), Context7 `https://mcp.context7.com/mcp`, Cloudflare Docs `https://docs.mcp.cloudflare.com/mcp`, Hugging Face `https://huggingface.co/mcp`, Microsoft Learn `https://learn.microsoft.com/api/mcp`, Exa `https://mcp.exa.ai/mcp`, AWS Knowledge `https://knowledge-mcp.global.api.aws` |
| OAuth by metadata document or registration | Notion `https://mcp.notion.com/mcp`, Linear `https://mcp.linear.app/mcp` (also takes an API key as Bearer), Sentry `https://mcp.sentry.dev/mcp`, Atlassian, Semgrep |
| OAuth by registration only | Zapier, Composio, Cloudflare's bindings server, Stripe, PayPal, Todoist `https://ai.todoist.net/mcp` |
| Not without a client registered ahead | Vercel (metadata documents only, which need an https Wasl origin), Asana (registered clients only), GitHub OAuth (token instead) |

### Keyless public APIs (research only, not built)

Usable without a key for a commercial product: Aladhan (prayer times), AlQuran Cloud, Arabic Wikipedia's REST page
summaries (with an identifying User-Agent; its feed endpoints are deprecated from July 2026), arXiv, Crossref and
Open Library. Ruled out: Nager.Date (commercial use needs a sponsorship), Open-Meteo (non-commercial free tier),
REST Countries (v5 needs a key), OpenAlex (key), Quran Foundation (OAuth client).

### Sources

- MCP 2025-11-25: transports https://modelcontextprotocol.io/specification/2025-11-25/basic/transports, authorization
  https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization, tools
  https://modelcontextprotocol.io/specification/2025-11-25/server/tools; the 2026-07-28 changelog
  https://modelcontextprotocol.io/specification/2026-07-28/changelog
- RFC 9728 (protected resource metadata), RFC 8414 (authorization server metadata), RFC 7591 (registration),
  RFC 8707 (resource indicators), RFC 9207 (`iss`), RFC 7636 (PKCE), RFC 5545 (iCalendar)
- Notion personal access tokens: https://developers.notion.com/guides/connections-and-tokens/personal-access-tokens
- Google Calendar secret address: https://support.google.com/calendar/answer/37648; Outlook publishing:
  https://support.microsoft.com/en-us/outlook/share-your-calendar-in-outlook-com; iCloud public calendars:
  https://support.apple.com/guide/icloud/share-a-calendar-mm6b1a9479/icloud

### Limits

`MCP_LIMITS` in `packages/core/src/mcp.ts`: 10 servers per account, 40 tools kept per server, 6 offered per
message, 15 s per request and 30 s per call, 1 MB read per response, 6,000 characters of a result to the model,
three proposals per message, seven days to confirm. `FEED_LIMITS` in `packages/core/src/feeds.ts`: 10 feeds, 5 MB
and 5,000 events per feed, 15 minutes between reads, 40 events to the model, 250 on the Planner's layer. Both share
`CONNECTION_USER_LIMIT`.
