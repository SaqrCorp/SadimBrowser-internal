---
name: fingerprinting-protection
description: SShield's "Fingerprinting protection" switch, off by default, with browsing unchanged (owner, 2026-12-18), and SaqrCorp/SadimBrowser #131's answers, which become the owner's decisions when this file merges with or after #131; on, it only adds Gecko fingerprinting protection targets, never privacy.resistFingerprinting or a target in NEVER, so sites read made-up device details while phone or computer, language, time zone, region and country stay real; one per-site off in the site panel, added by #131 answering his request; no connection.
---

# Fingerprinting protection: off by default, only adds, never changes how sites work

**Rule.** The owner asked on 2026-12-18 for a fingerprinting protection switch, off by default, that leaves browsing
unchanged (his words under Why). Everything else here is SaqrCorp/SadimBrowser #131's answer, the per-site off
included. Merge this file with or after SaqrCorp/SadimBrowser #131: merging it records #131's answers as the owner's
decisions.

SShield has a "Fingerprinting protection" switch in Settings («تمويه البصمة الرقمية», `[CONFIRM]` native
review), `sadim.shield.fingerprinting`, false by default. On, it only adds Gecko fingerprinting protection (FPP)
targets to `privacy.fingerprintingProtection.overrides` and `privacy.baselineFingerprintingProtection.overrides`: 11
targets, seven in both modes and Strict's four defaults in Standard, so Standard gets exactly Strict's set.

- It never uses `privacy.resistFingerprinting`, never adds a target in `NEVER` (62 targets: phone or computer,
  language and formats, time zone, user agent and platform, display and accessibility settings, `navigator.onLine`,
  and what calls, video, games and heavy pages need) and never takes off a target Firefox turns on. Turning it off
  takes out only what it added. WebGL's vendor stays real.
- It makes no connection: Mozilla's exception list (Remote Settings `fingerprinting-protection-overrides`) is read
  from the profile only.
- The site panel has one switch that turns it off for a site, shown only while the protection is on (#131's
  addition, not part of the owner's request): a permission
  (`sadim-shield-fingerprinting`, DENY, on the registrable domain) written as Gecko exceptions that repeat Mozilla's,
  so a site turned off reads exactly what it reads with the switch off.
- It does nothing in the Tor window, which uses `privacy.resistFingerprinting`.

**Why.** The owner's words, 2026-12-18 ("it" is SShield):

> "make it also in sadim have something called fingerprinting protoction (off by default) make it not affecting the
> browsingof the user when its on, it just tricks sites and any tracker that is not spotted yet to not be able to
> indeify the user who is and track on the web it gives fake device data for fringerprinting wtithout afecting
> features of the site that depends on if u are on phone or desktiop or specfic region or country etc"

`privacy.resistFingerprinting` changes the language, the time zone, the user agent and window sizes, which breaks that
rule. Pixel noise in canvas reads broke Google Maps, Meet and SoundCloud in Firefox (Mozilla bugs 1882761, 1852541,
2010274), and a constant or random WebGL vendor broke map libraries and raised CAPTCHA rates (2055176, 2056780).
SaqrCorp/SadimBrowser #131 (2026-12-18), answering the owner's request of that day, changes the rule in
`docs/research/privacy-security.md` section 6 that the site panel has no per-site fingerprinting menu ("a per-site
menu is a way to break a site without knowing it"): its one per-site switch is a way to fix a site, not a menu of
protections, and keeps his rule that browsing must not change. The owner asked for the switch, not for the per-site
off.

**How to apply.** Built in SaqrCorp/SadimBrowser #131 (2026-12-18): `components/sadimshield/SadimShieldFingerprintRules.sys.mjs`
(`ADDITIONS`, `NEVER`, the exceptions), `SadimShieldFingerprinting.sys.mjs`, the site panel and Settings rows,
`tests/shield/fingerprinting.test.mjs`, `docs/SHIELD.md` section 13, `docs/SECURITY.md` R8.7 and the research in
`docs/research/2026-12-18-fingerprinting-protection.md` there; not ported to this repository yet. At every ESR rebase,
re-read `RFPTargets.inc` and the two defaults files (a new target joins `ADDITIONS` only if it changes nothing a site
needs), the format of Mozilla's exception records (ESR 153 does not check it) and `WebGLVendorSanitize` (ESR 153's
buckets match neither Firefox release nor Nightly). Adding a target from `NEVER`, turning the switch on by default,
adding random values of Sadim's own or using `privacy.resistFingerprinting` needs the owner. The constant WebGL
renderer is still the owner's call `[CONFIRM]`: Cover Your Tracks rates "Mesa~Mozilla" rarer than a software renderer.
