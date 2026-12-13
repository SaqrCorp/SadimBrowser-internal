---
name: Wasl reads only the links the user wrote, and never the gateway's own network
description: The guards around fetch_url, and why guests do not get it.
---
Rule: `fetch_url` reads only links found in the user's own messages (`linksIn` in
`packages/core/src/tools/url/address.ts`), and is offered only when there is one. Every address it requests,
including each of at most 3 redirect hops, passes `checkUrl`: http or https, default ports, no credentials, no
private, loopback, link-local, metadata, shared NAT, multicast or reserved IPv4, only global unicast IPv6, no
`localhost`, `*.local`, `*.internal` or single-label names. On Node the page fetch is `nodePageFetch`, which checks
the resolved addresses at connect time; never hand the tool Node's own `fetch`. Reads are charged before the fetch
(30 per account, 60 per address per 10 minutes); 10 s, 2 MB and four text types; HTML becomes text with
`url/readable.ts`, a forward-only scanner (no HTML parser dependency, no regex that can backtrack across the page).
Guests do not get it.

Why: a tool that fetches any URL from the gateway is the classic server-side request forgery hole (cloud metadata,
the Ollama port, an internal admin page), and a model can be steered by a page or a file to visit an address that
carries chat content in its query string. Limiting it to links the user typed removes both, and keeps TWLM's tool
list short when there is no link. Guests would turn the gateway into an anonymous fetcher of public pages from its
own address, with no account to hold responsible.

How to apply: do not relax the user-link rule, the per-hop check or the counter without a reason in the PR. A new
page type (PDF) goes through the same `fetchPage` and caps. Keep the extractor linear: new searches must move
forward from where the last one stopped.
