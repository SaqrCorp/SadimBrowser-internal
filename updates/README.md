# Updates

Sadim's update server and update-signing certificates. How to make keys, release, stage, roll back and rotate:
`docs/RELEASING-UPDATES.md`.

| Path | What it is |
| --- | --- |
| `certs/release_primary.der`, `certs/release_secondary.der` | The certificates Sadim's updater trusts, copied into the build by `scripts/apply.sh`. Today they are placeholders whose private keys were destroyed, so no build that carries them can be updated; the owner replaces them (`docs/RELEASING-UPDATES.md` section 3) |
| `channels.json` | Per channel (`dev`, `beta`, `release`): the rollout share, the `halt` stop switch and, per build target, the current and previous release with its installers. Changed only by a reviewed pull request: `release.yml`'s output, or the Rollout workflow's |
| `worker/` | The Cloudflare Worker `sadimbrowser` (`sadimbrowser.sqr.workers.dev`): answers Sadim's update checks from `channels.json` and serves the website built from `site/` as static assets. `SADIM_HALT` on the Worker stops channels at once. No dependencies; `node --test` runs its tests. Not deployed (`docs/DEPLOYMENT.md`) |

The private keys are never in this repository. The "Update tools" check (`.github/workflows/updates.yml`) fails if
any file holds one.
