---
name: update-signing
description: Sadim updates only from Sadim's own update files on its GitHub Releases with MARs signed by Sadim's keys; the private keys never enter the repository or a pull request build.
---

# Sadim's updates are signed with Sadim's keys only

**Rule.** Sadim's updater trusts only `updates/certs/release_primary.der` and `release_secondary.der` on every
channel (`patches/0031`), and checks only Sadim's update files on this repository's `updates` prerelease
(`patches/0030`, owner 2026-12-11). The primary private key lives only in
the `release` environment's secret `SADIM_MAR_KEY_PRIMARY`, the secondary only offline (2026-12-10). No private key is
committed, no pull request build signs, and a missing secret skips signing with a message instead of using another
key. A rollback is the last good source as the next build number (`version.txt`), never an older version.

**Why.** Whoever holds the key can replace Sadim on every install. Losing both keys strands every install for good.
An older version is refused by the updater and breaks profiles.

**How to apply.**

- Never add a fallback, test or Mozilla key to the build; throwaway keys exist only in temporary folders in tests.
- `release.yml` refuses the placeholder certificates; replace them only with the owner's offline-made ones.
- A key change goes through the secondary slot (`docs/RELEASING-UPDATES.md` section 9).
- A dispatch of `publish-updates.yml` with `halt` empties a channel's update files at once, even for "Check for
  updates"; a pull request setting `"halt": true` in `updates/channels.json` keeps the stop.
- A release with only Mozilla's fixes goes to `release` at once; any Sadim change goes to `beta` first and to
  `release` after 48 hours (owner's decisions, 2026-12-10 and 2026-12-11).
- No release without Safe Browsing: `release.yml` fails first when `SADIM_SAFEBROWSING_KEY` is missing (owner's
  decision, 2026-12-10; `docs/SECURITY.md` H1).
- Beta and release also offer a partial MAR, signed and verified with the same key in the same job as the complete
  MARs; `scripts/make-update-xml.py add-partial` records it only when it was made from the channel's previous
  release, and Firefox falls back to the complete MAR when it does not fit (SaqrCorp/SadimBrowser #130's answer to
  the owner's report of 2026-12-18, "for updates it redownloads the entire browser"; `updates-2026-12-18.md`).
