---
name: MCP servers and calendar feeds need no client id
description: Remote MCP servers are added by address (no sign-in, a token, or OAuth by metadata document or registration) through Wasl's own small client; unannotated tools ask first except on anonymous servers; calendar feeds are read by the gateway with Wasl's own iCal reader; Notion's personal token is not offered.
---
Rule: an MCP server is added by address only after the gateway opened a session and listed its tools; the address,
any token, OAuth client and tokens are sealed like the connected apps' (`server/src/connections/mcp*.ts`). Wasl is
its own MCP client (`packages/core/src/mcp/client.ts`, protocol 2025-11-25): do not swap in
`@modelcontextprotocol/sdk` (its client bundles ajv, whose `new Function` is blocked on Workers, and weighs about
300 KB). How a call runs is `mcp/tools.ts` `toolAccess`: at once only when the server marks the tool
`readOnlyHint: true`, or for a reading tool of one of Wasl's own no-sign-in picks (`mcp/catalog.ts`). A reading tool
of any other server, even one reached with no token, asks once per server and chat (a `first` card with the
arguments, Allow) and then runs at once in that chat; every other call is stored under its step and runs exactly as
stored on Confirm. Never let a typed-in server's tools run unasked. Server text is untrusted: names checked, descriptions cut, schemas narrowed, results framed as
data. At most six MCP tools per message (`pickTools`). Calendar feeds are fetched by the gateway (Google's has no
CORS header), parsed by `packages/core/src/ics/` (not ical.js: too slow for Workers Free's 10 ms) and shown by host
only. Never kids, guests or temporary chats.

Why (2026-12-08, the owner's request for connections without a client id): many services now host MCP servers that
register a client on the spot, so a person can bring them without Saqr Tech registering anything. Notion's personal
access token was dropped because Notion's guide says not to use one for a product many people use; its hosted MCP
server signs in with no client id instead. GitHub registers no clients, so it is offered by fine-grained token on its
`/readonly` toolset. DeepWiki-style public servers have no annotations, and the spec's default would make every read a
Confirm card, so the curated no-sign-in picks run at once. Treating every anonymous server that way was reverted the
same day (review of PR #154): "anonymous" only means the server acts for no one, not that it learns nothing. The model
can put the user's memories, files and earlier messages in a call's arguments, and a page or a tool description can
steer it to, so a server the user typed in is allowed once per chat with the arguments in view.

How to apply: a new kind of connection without a client id goes through the same seal, the same `checkServerUrl` on
every address a server names, and the same Confirm rule for anything that may change the user's data elsewhere. See
`docs/CONNECTIONS.md`, "Connections without a client id".
