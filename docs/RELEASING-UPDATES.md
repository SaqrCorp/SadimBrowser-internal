# Releasing Sadim updates

How Sadim updates itself, how the signing keys are made and kept, how a release is signed and staged, and how a
staged rollout, a rollback and a key rotation work. Status, 2026-12-11: the updater is built into every Sadim build;
nothing has been released, no real key exists yet, and the update server and website are written but not deployed.
The design, the request budget on Cloudflare's free plan and the research: `docs/RELEASE_ENGINEERING.md`. Deploying
the server: `docs/DEPLOYMENT.md`.

Research behind every choice here: `docs/research/firefox-engineering.md` sections 3.2 (MAR signing), 4 (updates),
7.2 (Sadim's key), 7.3 (update.xml and channels), 7.4 (rollout and rollback) and 7.5 (tests), and the "Auto updater"
table in `docs/research/README.md`.

## 1. How an update reaches a user

```mermaid
sequenceDiagram
    participant S as Sadim
    participant W as Update Worker
    participant G as GitHub Releases
    S->>W: GET /update/6/Sadim/153.9.0/BUILD_ID/TARGET/LOCALE/CHANNEL/.../update.xml
    W-->>S: update.xml from updates/channels.json, or an empty updates element
    S->>G: download the complete MAR named in update.xml
    S->>S: check the size, then the updater checks the signature and the MAR channel ID
    S->>S: stage the update, apply it on the next restart
    S->>W: once, if update.xml carried openURL: the update log (a static page)
```

- **The URL** is compiled into `application.ini`. `patches/0030-sadim-update-host.patch` changes the host in
  `build/moz.build` from Mozilla's to `sadimbrowser.sqr.workers.dev` (owner, 2026-12-11); the path keeps Mozilla's format
  (firefox-engineering.md 4.1). No pref can change it, and the `AppUpdateURL` policy is for tests only: it makes
  Settings say the browser is managed by an organisation.
- **The server** is a Cloudflare Worker (`updates/worker/`) that reads `updates/channels.json`, bundled at deploy time.
  It answers an empty `<updates/>` for an unknown product, channel or build target, for the current build, for
  anything newer, and for a halted channel. The same Worker serves the website as static assets.
- **The files** are complete MARs on the release's GitHub Releases page. There are no partial updates
  (firefox-engineering.md 7.3: about 98 MB each is fine at Sadim's scale).
- **The client** checks every 6 hours (`app.update.interval` in `settings/prefs.js`), checks the download's exact
  size, and hands it to Sadim's updater. The updater refuses the MAR unless it verifies against one of the two
  certificates compiled into it, carries this build's MAR channel ID, and is not an older version
  (firefox-engineering.md 4.3).
- **Per-user Windows installs** update in the background without the maintenance service because
  `app.update.background.allowUpdatesForUnelevatedInstallations` is true (`settings/prefs.js`; firefox-engineering.md
  4.7). System add-on updates are off: they come from Mozilla's server and need Mozilla's signature.

`settings/prefs.js` becomes `firefox-branding.js`, which Firefox reads after `firefox.js`, so its values win: Firefox
sorts `defaults/preferences/*.js` and reads them in reverse order (`modules/libpref/Preferences.cpp:5328` to `5331`
in 153.9.0; `firefox.js` sorts after `firefox-branding.js`). This settles the UNVERIFIED item in
firefox-engineering.md 7.3, so no patch to `firefox.js` is needed.

## 2. Channels

| Channel | Who | Built by | MAR channel ID | Rollout |
| --- | --- | --- | --- | --- |
| `dev` | The owner and testers | Pull request and manual builds (`build-windows.yml`, `build-linux.yml`) | `sadim-dev` | 100; no release is recorded on it, so checks get an empty answer |
| `beta` | People who want releases early | `release.yml`, on a `-rc` tag from `main`; final releases are recorded here too | `sadim-beta` (accepts `sadim-release` as well) | 100 |
| `release` | Everyone | `release.yml`, on a tag from `main` without `-rc` | `sadim-release` | 25, then 100 after 48 hours |

A build on `beta` has not been made yet (`docs/RELEASE_ENGINEERING.md` section 2, UNVERIFIED).

`mozconfigs/common` reads `SADIM_UPDATE_CHANNEL` (default `dev`) and sets `--enable-update-channel`, `MAR_CHANNEL_ID`
and `ACCEPTED_MAR_CHANNEL_IDS` from it, so a release build never applies a dev MAR and the reverse. Mozilla's
convention follows: a dev build's internal name is `sadim-dev` (the Linux window class and the remote name), a release
build's is `sadim`, so both can run at once. A dev build's About dialog names its channel ("dev"); a release build's
does not.

`patches/0031-sadim-mar-certificates.patch` makes every channel compile `release_primary.der` and
`release_secondary.der`, which `scripts/apply.sh` copies from `updates/certs/`. Without it any channel name other than
release, esr or beta compiles Mozilla's test keys (`toolkit/mozapps/update/updater/moz.build:67`), and `dev` builds
would refuse Sadim's own MARs.

## 3. Make the keys (owner, offline, once)

`updates/certs/` holds **placeholders** today: certificates whose private keys were destroyed when they were made.
Builds that carry them trust no key, so no update can be applied to them, and `release.yml` refuses to sign while
they are committed. These steps replace them.

1. Use a computer that is offline, or a live USB system with networking off, with OpenSSL 3 and this repository.
2. Make both key pairs:

   ```sh
   scripts/make-mar-keys.sh ~/sadim-mar-keys
   ```

   It writes `release_primary.key.pem`, `release_secondary.key.pem` (the private keys) and `release_primary.der`,
   `release_secondary.der` (the public certificates): 4096-bit RSA, the only size the updater accepts with SHA-384,
   and prints each certificate's SHA-256 fingerprint. Write the two fingerprints down.
3. Copy both private keys to two encrypted offline places (for example two USB drives kept in different buildings).
   Losing both copies of both keys strands every install: they can never update again.
4. Copy `release_primary.der` and `release_secondary.der` (public, safe to share) to `updates/certs/` and open a pull
   request. Its "Update tools" check prints both fingerprints; compare them with the ones you wrote down.
5. Never commit a private key. The "Update tools" check fails if any file in the repository holds one.

## 4. Put the primary key in GitHub (owner, once)

The primary private key lives only in an environment secret, so only a job in that environment can read it.

1. Repository Settings, Environments, New environment, name it `release`.
2. Deployment protection: tick Required reviewers and add yourself; under Deployment branches and tags choose Selected
   branches and tags and add the tag rule `v*`. Do this before adding the secret: GitHub creates an environment with
   no protection if a workflow names one that does not exist.
3. In the `release` environment, Environment secrets, Add secret: name `SADIM_MAR_KEY_PRIMARY`, value the whole
   contents of `release_primary.key.pem`, including the BEGIN and END lines. From a terminal instead:

   ```sh
   gh secret set SADIM_MAR_KEY_PRIMARY --env release --repo SaqrCorp/SadimBrowser < release_primary.key.pem
   ```

4. Delete the key file from the computer you used for this step.
5. The secondary private key never goes to GitHub. It stays offline for rotation and recovery (section 9).

### The Safe Browsing key (required)

Owner's decision, 2026-12-10: no release ships without Safe Browsing (phishing, malware and download warnings).
`release.yml`'s first job checks for the repository secret `SADIM_SAFEBROWSING_KEY` and fails with "Safe Browsing
key missing" when it is not set, before anything is built, signed or published. It is a repository secret, not a
`release` environment secret, because the build jobs compile it in, and they run outside the environment. How to get
the key and add it: `docs/SECURITY.md`, finding H1 (pull request #15).

```sh
gh secret set SADIM_SAFEBROWSING_KEY --repo SaqrCorp/SadimBrowser < sb-gapi.data
```

### Until the MAR key exists

Until the MAR key secret exists, `release.yml` builds, then its signing job prints "Signing skipped: the
SADIM_MAR_KEY_PRIMARY secret is not set" and stops. Nothing is signed or staged, and no other key is used. Pull
request builds never get the key: they make an unsigned MAR, check it, and say "Signing skipped" in their summary.

## 5. Release a version

Tags are `v<ESR version>-<Sadim build>`, for example `v153.9.0-1`; a release candidate adds `-rc<n>`, for example
`v153.9.0-1-rc1`. The ESR part must match `upstream.txt`. A Sadim-only respin of the same ESR raises the Sadim build
number; the version Firefox sees stays the ESR's, so add-ons and security advisories line up (firefox-engineering.md
7.4).

1. For a release with Sadim changes, set `draft` to `false`, the `date` and the `advisory` in
   `site/releases/<version>.json` (at most three steps, Arabic and English) and merge it before tagging: its presence
   makes the update open the update log once (`docs/RELEASE_ENGINEERING.md` section 5). A release with only Mozilla's
   fixes needs no notes file and opens nothing.
2. Tag the commit on `main` and push the tag: `git tag v153.9.0-1-rc1 <commit> && git push origin v153.9.0-1-rc1`.
3. `release.yml` checks the Safe Browsing key is set and the tag is on `main`, builds Windows and Linux on the `beta`
   channel for a `-rc` tag and on `release` otherwise, and waits for your approval of the `release` environment.
4. Approve it. The signing job writes the key to a file only it can read, signs each MAR (`scripts/sign-mar.sh sign`),
   verifies each against the committed `release_primary.der` (`scripts/sign-mar.sh verify`), writes
   `update-<target>.xml` and the new `channels.json` (`scripts/make-update-xml.py write`), deletes the key file, and
   stages a draft release with the packages, signed MARs, update files and `SHA256SUMS`, on the repository named by
   the variable `RELEASES_REPO` (with the token `RELEASES_TOKEN`) or on this one.
5. The update tests run (section 8): Linux on every tag, Windows on release candidates.
6. When they pass, run the smoke list on the Windows build (ten sites, an add-on install, the Wasl panel), then tag the
   same commit without `-rc` and repeat steps 3 to 5. Each tag is a browser build pair, so when nothing changed
   after the candidate, prefer releasing the candidate's build (`docs/RELEASE_ENGINEERING.md` section 8).
7. Publish the draft release. The MAR addresses in `update.xml` work from this moment.
8. Open a pull request that copies the draft's `channels.json` over `updates/channels.json`. The review is the
   second sign-off. Merging it deploys the Worker and the website's download list (`deploy-site.yml`).

**The repository is private.** GitHub serves a private repository's release files only to signed-in members, so
clients cannot download MARs from it. Either the repository becomes public before the first release, or the MARs
move to Cloudflare R2 (10 GB free, no egress fees; `docs/RESEARCH.md` section 4) and `--url` points there
`[CONFIRM]`.

## 6. The update server

`updates/worker/` is the Cloudflare Worker `sadimbrowser` on the free plan of the account `kimo` (subdomain `sqr`),
so the compiled host is `sadimbrowser.sqr.workers.dev` (owner, 2026-12-11). It also serves the website (`site/`) as
static assets. Nothing is deployed; `deploy-site.yml` deploys it from `main` once the owner turns it on
(`docs/DEPLOYMENT.md`). A custom domain later needs a new `patches/0030` and a release that ships it before the old
host goes away.

`updates/channels.json`:

```json
{
  "product": "Sadim",
  "channels": {
    "release": {
      "rollout": 25,
      "halt": false,
      "targets": {
        "WINNT_x86_64-msvc-x64": {
          "current": { "appVersion": "153.9.0", "displayVersion": "153.9.0-1", "buildID": "20261202012535",
                       "detailsURL": "https://...", "openURL": "https://...&from=%OLD_VERSION%&to=153.9.0-1",
                       "url": "https://.../sadim-153.9.0.en-US.win64.complete.mar",
                       "size": 97775940, "hashFunction": "sha512", "hashValue": "...",
                       "downloads": [{ "name": "sadim-153.9.0.ar.win64.installer.exe", "url": "https://...",
                                       "size": 81234567, "sha256": "..." }] },
          "previous": null
        }
      }
    }
  }
}
```

`scripts/make-update-xml.py write --channels` fills a target's `current` from the signed MAR and moves the old one to
`previous`; it refuses a release that is not newer. It never changes `rollout` or `halt`; `scripts/make-update-xml.py
rollout` does, through the Rollout workflow (section 7). `%LOCALE%` in `detailsURL` and `openURL` becomes `ar` or
`en-US`, so release notes can be Arabic and English. `openURL` makes Firefox open the update log once after the
update; `downloads` lists the installers the website offers.

Capacity: update checks are the only Worker requests an install makes, at most four a day, and the account's other
Workers share the same 100,000 a day. The budget and the levers: `docs/RELEASE_ENGINEERING.md` section 3. The Worker
keeps no logs and no state.

## 7. Staged rollout and rollback

`rollout` is the share of background checks offered the current release, rolled per check like Balrog's
`backgroundRate` (firefox-engineering.md 4.6 and 7.4):

| `rollout` | Background check | Check for updates (`force=1`) |
| --- | --- | --- |
| 100 | Current release | Current release |
| 1 to 99 | Current release for that share of checks, else the previous release if it is newer than the client, else nothing | Current release |
| 0 | Previous release if newer than the client, else nothing | Same: stopped for everyone |

Rollout 0 is stricter than Balrog, where `force=1` still gets the release: Sadim's 0 is the stop switch.

**Schedule**: 25 at publication, 100 after 48 hours if nothing is wrong. The exception is below.

**Mozilla's fixes only: 100 at once** (owner's decision, 2026-12-10). A release that changes nothing but the ESR
version (`upstream.txt` moved to Mozilla's next point release, no Sadim change since the last release) goes to
everyone as soon as the `dev` build of that bump passes: its pull request's builds and checks are green, it installs
and updates from the previous release, and the smoke list passes on it. Holding back Mozilla's security fixes helps
no one. The `channels.json` pull request for such a release sets `rollout` to 100:

```json
{
  "product": "Sadim",
  "channels": {
    "release": {
      "rollout": 100,
      "targets": {
        "WINNT_x86_64-msvc-x64": {
          "current": { "appVersion": "153.10.0", "displayVersion": "153.10.0-1", "buildID": "20261216090000", "...": "..." },
          "previous": { "appVersion": "153.9.0", "displayVersion": "153.9.0-1", "buildID": "20261202012535", "...": "..." }
        }
      }
    }
  }
}
```

A release with any Sadim change of its own, even alongside Mozilla's fixes, keeps the 25 then 100 schedule. With four checks a day, 25% leaves about 32%
of running installs not yet offered after one day ((0.75)^4) and about 10% after two ((0.75)^8).

**Stop a bad release**: at once, set `SADIM_HALT` on the Worker in Cloudflare's dashboard (`docs/DEPLOYMENT.md`, Stop
updates at once); every check on that channel gets an empty answer within seconds. Then, or instead when it can wait
for a review, run Actions, Rollout with `halt: on` (or `rollout: 0`, which still offers the previous release to installs
older than it) and merge its pull request. Lift the stop the same ways.

**Roll back** the users already on the bad build: build the last good source again as the **same version with a
newer build ID** and release it with the next Sadim build number. The client offers the same version when the build
ID differs (`UpdateService.sys.mjs:1956` to `1964`) and the updater refuses only a lower version
(`archivereader.cpp:164`); profiles also refuse to go back to an older version. Never publish an older version, and
never roll back past a Mozilla security fix: if the bad change is Mozilla's, wait for or backport Mozilla's dot
release. `tests/update/respin.py` makes exactly such a MAR (same files, newer build ID), which is also what the
update tests install. The running build ID is compiled into the binaries, so a respin changes it there too, and every
build sets `MOZ_BUILD_DATE` so that `application.ini`, which `update.xml` is written from, carries the same ID.

## 8. Tests

| What | Where | When | Ran on this change |
| --- | --- | --- | --- |
| update.xml from a MAR, channels.json rules, the Worker and the script agree byte for byte, sign and verify, refusals (no key, wrong key, small key, tampered or unsigned MAR, placeholder certificates) | `tests/update/test_*.py`, `updates/worker/test/` | Every pull request that touches them (`updates.yml`), a few minutes | Yes |
| The build makes an unsigned complete MAR with its channel ID and reads it back | "Update file" step in both build workflows | Every build | Yes |
| N to N+1 on Linux: unpack N, check a local copy of the Worker, download, stage, restart, come back as N+1 with the same profile | `tests/update/apply_update.py`, `release.yml` | Every release tag | In the sandbox only, on this branch's Linux build with a throwaway key (see the pull request) |
| N to N+1 on Windows | `tests/update/apply_update.py`, `release.yml` | Release candidates only (Windows minutes cost twice Linux ones) | No: needs the key and a candidate tag |

On a release the update tests use the real signed MARs and the committed certificates. A local run uses
`--replace-certs`, which swaps a throwaway test certificate into the copy's updater, as Mozilla's update-verify does
(`tools/update-verify/release/replace-updater-certs.py`). `scripts/make-mar-keys.sh` gives every certificate the same
size so the swap fits. Throwaway keys exist only in temporary folders and are never committed.

## 9. Rotate or replace a key

The updater accepts a MAR that verifies against the primary or the secondary certificate (`archivereader.cpp:89` to
`92`). That second slot is how a key changes without stranding installs.

- **Planned rotation**: make a new key pair offline. Ship a release whose `release_secondary.der` is the new
  certificate, signed as usual with the old primary. Wait until most installs run it (several release cycles), then
  move the new key into `release_primary.der` and `SADIM_MAR_KEY_PRIMARY`, and put a fresh offline key in the
  secondary slot.
- **The primary key leaked or was lost**: delete the secret at once. Sign the next release with the offline secondary
  key from a trusted machine (`SADIM_MAR_KEY_FILE=release_secondary.key.pem scripts/sign-mar.sh sign ...`); every
  install accepts it. That release ships a new primary certificate, after which the new primary goes into the secret.
- **Both keys lost**: no install can update again. Users must download and reinstall by hand.

## 10. Open decisions

- Decided 2026-12-11: the update host is `sadimbrowser.sqr.workers.dev`, the Worker `sadimbrowser` on the `kimo`
  account.
- `[CONFIRM]` Where MARs live while the repository is private: a public releases repository named by `RELEASES_REPO`
  (it needs a `main` branch for `--target main`, and a fine-grained token with Contents write on it as
  `RELEASES_TOKEN` in the `release` environment), or this repository once it is public (needed for SignPath anyway,
  `docs/RESEARCH.md` section 4), or Cloudflare R2.
- The manual download page (`app.update.url.manual`) and the release notes (`app.update.url.details`) are the website:
  `https://sadimbrowser.sqr.workers.dev/?lang=%LOCALE%` and `/update-log/?lang=%LOCALE%`.
- `[CONFIRM]` Tag format `v<ESR>-<n>` and the display version `153.9.0-1`.
