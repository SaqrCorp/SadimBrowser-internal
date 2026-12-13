# Saqr Tech internal notes archive

This folder holds the Markdown that used to live in Saqr Tech's product and research repositories: agent
instructions, decision memory, plans, audits, research notes, change logs written by agents, and copies of shared
documents. They were moved here on 13 December 2026 so each product repository keeps only what an engineer needs to
build, run and change it.

Nothing here is built or published. The rest of this repository (the Sadim browser source) is a private mirror and is
not maintained.

## Layout

`md-archive/<repository>/<original path>`: each file keeps the path it had in its repository, so links between
moved files still read the same.

`md-archive/<repository>/HANDOVER-AUDIT.md`: the handover audit of that repository (what an engineer needs to know,
code findings, what was cleaned and what was left).

`md-archive/LAUNCH-RUNBOOK.md`: the org-wide order of work for the day the company is registered and has a domain;
each repository's `docs/LAUNCH-RUNBOOK.md` holds its own steps, and each `HANDOVER-AUDIT.md` has a "Domain and launch"
section.

`md-archive/shared/`: one copy of the documents every repository used to carry (`SAQR_AGENT_INSTRUCTIONS.md`,
`brand/SAQR_TECH.md`).

## For agents

Each repository's `AGENTS.md` names the paths here that still matter to it. Read them with an environment for
`SaqrCorp/SadimBrowser-internal`.
