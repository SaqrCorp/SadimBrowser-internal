# Governance

TWLM Playground is an open-source project owned and maintained by
**Saqr Corp for Software and Technology Development** ("Saqr Corp"). This
page describes who makes decisions and how.

## Roles

| Role | Who | What they do |
|---|---|---|
| **Users** | Anyone running the application | Report bugs, request features, answer questions. |
| **Contributors** | Anyone who opens an issue or a pull request | Propose changes. No sign-up or agreement is needed beyond the license. |
| **Maintainers** | Listed below | Review and merge pull requests, triage issues, cut releases, and hold the release signing keys. |

### Maintainers

| GitHub | Area |
|---|---|
| [@iiGreenFOXYT](https://github.com/iiGreenFOXYT) | Whole repository, releases |

Code review routing is defined in [CODEOWNERS](CODEOWNERS).

## How decisions are made

- **Day-to-day changes** are decided in the pull request. A change merges
  when a maintainer approves it and CI passes.
- **Larger changes** (a new dependency, a new top-level directory, a change
  to the sidecar protocol, the security model or the release process) start
  as an issue, so the design can be discussed before code is written.
- **Disagreements** are resolved by discussion on the issue or pull request.
  When the discussion does not reach consensus, the maintainers decide and
  record the reason on the thread.
- **Product direction and brand** (naming, the model catalogue, what ships
  under the Saqr name) are decided by Saqr Corp. The interface and copy rules
  that follow from those decisions are in [docs/STYLE.md](../docs/STYLE.md).

## Becoming a maintainer

The existing maintainers may invite contributors who have made sustained,
high-quality contributions and reviews. The invitation is recorded by adding
the person to the table above in a pull request.

## Releases

Maintainers publish releases through the `Desktop Release` workflow, as
described in [docs/RELEASING.md](../docs/RELEASING.md). Only maintainers hold
the updater and code-signing keys.

## Licensing of contributions

The project is licensed under the [Apache License 2.0](../LICENSE). Under
Section 5 of that license, a contribution intentionally submitted for
inclusion is licensed under the same terms. There is no separate contributor
license agreement.

## Code of conduct

Everyone taking part in the project follows the
[Code of Conduct](CODE_OF_CONDUCT.md).

## Changing this document

Changes to this file are made by pull request and need approval from a
maintainer.
