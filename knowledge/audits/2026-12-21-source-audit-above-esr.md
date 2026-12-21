# Audit of Sadim's own source, above Firefox ESR

**Date:** 2026-12-21. **Read against:** the tree on the remote at `f61d99a`, with Firefox
`153.9.0esr` applied locally. Nothing was changed in the repository.
**Published copy:** https://files.instinct.com/uycqnfst4o4d-sadim-source-audit-7-findings

Every file Sadim adds or changes on top of Firefox ESR 153.9.0, read against the tree.
Seven findings: one would fail a check today, the rest are hardening and tidying.

## Fails a check today

### The names check fails on this head

`features/locales/ar/features.ftl:456`, the Shortcuts group's Arabic description, names
Firefox ("صفحات فايرفوكس نفسها"). `scripts/check-names.sh` exits 1 on it; `origin/main`
passes the same script. `security.yml` runs it, so the static check is red on
`fix/first-run-welcome`.

Fix: reword the string so Sadim speaks in its own name, or add the phrase to `ALLOWED`
with its reason if the owner wants Firefox named there.

## Hardening: nothing is broken, each is worth doing

### The Wasl add-on asks for every site

`extensions/wasl/extension/manifest.json:16-22` asks for `<all_urls>` and `tabs`. A page is
read only on an attach gesture, but the grant covers every site all the time, and this is
the one Sadim component that holds page text and the Saqr ID token. The panel lives in an
extension page, where `activeTab` grants nothing, so this is a design consequence rather
than a slip.

Fix: keep it only while attach stays the only reader; moving the panel behind a
browser-action gesture would let it drop to `activeTab` plus optional host permissions.

### Four pref reads carry a default the build contradicts

`SadimEnergySaver.sys.mjs:44`, `SadimQuickActions.sys.mjs:420`, `LanguageOffer.sys.mjs:64`
and `privacy/chrome/sitePanel.js:117` each read `getBoolPref(name, false)` while
`settings/prefs.js` ships `true`. The pref exists, so behaviour is right and the argument is
dead: the line reads as if the feature ships off.

Fix: pass the shipped value, or drop the argument and let `prefs.js` decide.

### SShield keeps every rule's text in memory, always

`SadimShield.sys.mjs:145` sets `debug: true` with no switch, so the site panel can name the
rule that acted. The comment puts the cost at about 5 MB more, paid in every process that
compiles the engine.

Fix: gate it on the site panel being open, or on a pref.

### Read later's list can load empty and stay empty

`SadimReadLater.sys.mjs:118` catches a failed `_load()` and logs it, leaving the saved set
empty. Every already-saved page then offers Save and looks unsaved until restart, and
saving it again rewrites the file.

Fix: retry on the next `popupshowing`, or treat the list as unknown and hide the item rather
than offering Save.

### The update log writes its own lines in code, not Fluent

`SadimShieldRules.sys.mjs:548-580` builds the English and Arabic update notes by hand. It is
deliberate and the Arabic plurals are right, but the text sits outside the l10n files, so the
en/ar shape check and the id check never see it, and a third language means code.

Fix: move it to the component's `.ftl` when those strings next change.

## Tidying, before the merge

### A probe commit and its revert are on the head

`f61d99a` reverts `df4cbf7` ("a one-line probe on a built path"). The tree is right; the
pull request's history carries the experiment.

Fix: squash them out before the merge, or name them in the PR body.

## Checked, nothing found

- **Patches:** all 108 apply to a pristine `153.9.0esr` with no fuzz, no rejects and no
  `.orig` left beside a file. Then `apply.sh`'s remaining steps (components, theme, icons,
  installer, first run, locked prefs) ran to the end.
- **Prefs:** `check-prefs.py` reports all 290 names exist in the pinned source, and all 275
  defaults in `settings/prefs.js` are read somewhere. No dead switch.
- **Build integrity:** every module in the tree is listed by a `moz.build`, a `jar.mn` or a
  patch, and no listed file is missing. Nothing is in the tree that nothing packages.
- **Strings:** every l10n id used from code resolves in en-US, and the en/ar shape tests pass
  (206).
- **Suites:** security 66 (1 skipped), defaults 31, search 6, identity 206, launch 8, rebase
  35, release 22, shield 168, appearance 36, vpn 18, warnings 5, performance 18, features
  147, tabs 71, arcimport 22, tor 23, homepage 90, sponsored 24, wasl 86, site 75. All pass
  on this head.
- **Page to chrome:** no Sadim patch adds a window actor, a `contentaccessible` package,
  `exportFunction` or `wrappedJSObject`. The three Sadim window actors read the frame's
  address from their own manager, not from the child, and page code is only ever injected as
  a function, never a string.
- **Remote data:** no `innerHTML`, `insertAdjacentHTML` or `document.write` in browser code.
  The news feed, the sponsored list and the SShield bundle each cap size, check the address
  and verify an Ed25519 signature before anything is used.
- **Wasl:** the panel port is checked by add-on id and exact page address; there is no
  `externally_connectable`, no `onMessageExternal` and no content script; the token goes only
  to the server that issued it, with no redirects and no cookies; the PKCE verifier and state
  stay in memory.
- **Server code:** every statement in the Worker and in `sync/` is parameterised, and tokens
  are checked by shape before use.

## The check that is red is not running in CI

The pull request's checks on this head are CodeQL and a review bot: no repository workflow
has run. So the names failure, the suites and the patch series were all verified by hand
here, not by GitHub. (Still true on 2026-12-21. If it changes, date the change in the
README.)

## Could not be tested here

- Anything that needs the built browser: the window actors' behaviour, CSS in a real window,
  the Windows installer.
- The first-run hook. The tree's patch `0032` calls `firstWindowPage()` with three arguments;
  the packaged `BrowserContentHandler` in the last build calls it with two. A build is what
  settles it.
- The suites that need packages this sandbox does not have: `tests/bench`, the Python half of
  `tests/performance`, and the two MAR tests in `tests/update` on Python 3.10.
- A compile. The patches were applied and the result read, not built.

## Why this document matters beyond its findings

Two of its seven findings are separately indexed here rather than buried: the red check is an
open item with an owner in [OPEN.md](../OPEN.md), and the Wasl permission is a decision in
[decisions/2026-12-21-decisions.md](../decisions/2026-12-21-decisions.md), because a wider
grant with a documented reason is a thing a later contributor will otherwise "fix" wrongly.
