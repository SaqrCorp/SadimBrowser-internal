---
name: Connected apps read freely and write only on Confirm
description: Google Calendar and Notion are read in a chat when a message is about them; a write is a stored proposal the user confirms on its card, with no attendees or notifications and Undo for what Wasl made; Spotify is refused by its policy.
---
Rule: a connector write tool (`calendar_add_event`, `notion_add_page`) never writes. The gateway stores the checked
proposal and its card under (account, step), and only the card's Confirm sends it: exactly that proposal plus the
person's own edit of the title or time, never anything the model says later. Events carry no attendees, no Meet link
and `notificationLevel: 'NONE'`; Undo deletes or trashes only what the card made, for 30 days. Tokens are sealed
with AES-GCM under `CONNECTIONS_KEY` (associated data `user:app:field`), never logged, and revoked at the provider on
Remove and account deletion. Kids, guests and temporary chats never get connected apps.

Why (2026-12-08, the owner's request): connecting a person's calendar and notes is only calm if nothing reaches
another system, or another person's inbox, behind their back. Unlike the Planner (Wasl's own data, applied with
Undo), these apps are theirs and are shared with others, so the safety stays "ask first" (Parasuraman et al., 2000;
docs/CONNECTIONS.md, "Why this works"). An event title or a page is untrusted content that can steer a model; the
stored proposal means a page read later cannot change what Confirm writes.

How to apply: a new connector follows the same shape (reads in `CONNECTOR_TOOLS[app].read`, a write that returns a
`proposed` `ConnectorCard`, the provider in `server/src/connections/<app>.ts`, scopes the least each access needs).
Google Calendar goes through Google's Calendar MCP server, never REST, from February 2027 (Workspace AI Tools
Addendum). Do not build Spotify while its Developer Policy forbids AI assistants and AI ingestion. Limits live in
`CONNECTION_LIMITS` only.
