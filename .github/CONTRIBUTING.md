# Contributing to SadimBrowser

Thank you for helping. This guide covers how to propose a change and get a
pull request merged.

By taking part you agree to follow the [Code of Conduct](CODE_OF_CONDUCT.md).
How decisions are made is described in [GOVERNANCE.md](GOVERNANCE.md).

## Before you start

- Read [AGENTS.md](../AGENTS.md) (the repository map and its rules) and
  [SAQR_AGENT_INSTRUCTIONS.md](../SAQR_AGENT_INSTRUCTIONS.md) (the Saqr Tech
  brand, voice and engineering rules every repository follows).
- **Bugs and small fixes:** open a pull request directly. Link the issue if
  there is one.
- **Features and larger changes** (a new dependency, a new top-level
  directory, a change to the security model or the release process): open an
  issue first, so the design can be agreed before you write code.
- **Security problems:** do not open an issue. Follow
  [SECURITY.md](SECURITY.md).

## Project rules

- English and Arabic are equal. Every user-facing string exists in both, and
  Arabic is written natively, never machine-translated. Layouts work
  right-to-left.
- Every public claim points to something that exists (the proof rule in
  [brand/SAQR_TECH.md](../brand/SAQR_TECH.md)).
- Every dependency gets a one-line reason in the dependency record named in
  `AGENTS.md`.
- Report results honestly. Never claim something works that was not run.

## Commits and pull requests

- Keep each pull request to one change. Split unrelated work.
- Branches are named `<github-login>/<short-slug>`.
- Write commit messages and the pull request title in the
  [Conventional Commits](https://www.conventionalcommits.org/) style:

  ```text
  feat: add the first search endpoint
  fix: keep the error status when a request fails
  docs: document the release secrets
  ```

- Update `CHANGELOG.md` and `AGENTS.md` in the same pull request as the change.
- Fill in the pull request template, including screenshots for visible
  changes (Arabic too when the layout differs).
