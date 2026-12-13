---
name: Zero budget
description: Actopoth is planned to run at $0; every service it depends on states its free limits, its later price and a source URL.
---
Rule: nothing Actopoth needs to work may cost money until the owner decides otherwise. Every model provider, sandbox,
hosting service, CI system or tool named in the docs or the code states three things beside it: what the free tier
allows (with numbers), what it costs after that, and the URL where that was read, with the date it was checked. A
service with no free tier, or only a one-time credit or a time-limited trial, is marked as such and is never on the
path of a milestone before v1.0. Paid options are listed as "later" with their price. Unverified limits say
"Unverified".

Why: the owner set a budget of $0 for Actopoth (2026-12-08). Free tiers change often (Groq's free models, GitHub
Models retired, Cloudflare Containers paid only, all seen in `docs/RESEARCH.md` §4), so a limit without a date and a
source cannot be trusted later.

How to apply: before adding a dependency or service, check its free tier on its own pricing page and add a row to
`docs/RESEARCH.md` §4 (and the dependency record once it exists). Design for the user's machine and the user's own
keys (BYOK) or local models first. Never pool keys or open several accounts to get past a free limit (Groq's policy
bars it). If a feature needs money, put its price in `docs/ROADMAP.md` and mark it `[CONFIRM]` for the owner.

Exception (owner, 2026-12-09): the Google Cloud VMs and storage that drive TPU Research Cloud's free TPUs may cost
money, only under the billing guard in `company-compute.md`, capped at $1. It is the one paid item before v1.0. No
TRC grant has arrived (application sent 2026-05-24, no reply), so the exception is not in use.
