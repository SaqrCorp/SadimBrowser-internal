# Updates

Sadim's update server and update-signing certificates. How to make keys, release, stage, roll back and rotate:
`docs/RELEASING-UPDATES.md`.

| Path | What it is |
| --- | --- |
| `certs/release_primary.der`, `certs/release_secondary.der` | The certificates Sadim's updater trusts, copied into the build by `scripts/apply.sh`. Today they are placeholders whose private keys were destroyed, so no build that carries them can be updated; the owner replaces them (`docs/RELEASING-UPDATES.md` section 3) |
| `channels.json` | Each channel's rollout share and, per build target, the current and previous release. Changed only by a reviewed pull request from `release.yml`'s output |
| `worker/` | The Cloudflare Worker that answers Sadim's update checks from `channels.json`. No dependencies; `node --test` runs its tests. Not deployed |

The private keys are never in this repository. The "Update tools" check (`.github/workflows/updates.yml`) fails if
any file holds one.
