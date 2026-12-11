---
name: update-signing
description: Sadim updates only from Sadim's own server with MARs signed by Sadim's keys; the private keys never enter the repository or a pull request build.
---

# Sadim's updates are signed with Sadim's keys only

**Rule.** Sadim's updater trusts only `updates/certs/release_primary.der` and `release_secondary.der` on every
channel (`patches/0031`), and checks only Sadim's update host (`patches/0030`). The primary private key lives only in
the `release` environment's secret `SADIM_MAR_KEY_PRIMARY`, the secondary only offline (2026-12-10). No private key is
committed, no pull request build signs, and a missing secret skips signing with a message instead of using another
key. A rollback is the same version with a newer build ID, never an older version.

**Why.** Whoever holds the key can replace Sadim on every install. Losing both keys strands every install for good.
An older version is refused by the updater and breaks profiles.

**How to apply.**

- Never add a fallback, test or Mozilla key to the build; throwaway keys exist only in temporary folders in tests.
- `release.yml` refuses the placeholder certificates; replace them only with the owner's offline-made ones.
- A key change goes through the secondary slot (`docs/RELEASING-UPDATES.md` section 9).
- `rollout` 0 in `updates/channels.json` stops a release even for "Check for updates".
- A release with only Mozilla's fixes goes to rollout 100 once its dev build passes; any Sadim change starts at 25
  (owner's decision, 2026-12-10).
- No release without Safe Browsing: `release.yml` fails first when `SADIM_SAFEBROWSING_KEY` is missing (owner's
  decision, 2026-12-10; `docs/SECURITY.md` H1).
