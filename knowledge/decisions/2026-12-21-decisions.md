# Decisions, 2026-12-21

Each entry: the decision, the reason, and where the evidence is. Where the owner decided it
himself, his words are kept in his own language.

## 1. Glass is `filter: blur()`, not `backdrop-filter`

**Decision.** The glass effect is implemented with `filter: blur(var(--sadim-glass-blur))
saturate(1.15)` (`glass.css:103`, with the blur radius at `:50`), not with `backdrop-filter`.

**Reason.** Gecko on our base cannot blur the browser chrome over page content.
`backdrop-filter` on ESR 153 cannot read content below the chrome/content boundary, so a
`backdrop-filter` in the chrome samples nothing and the surface stays transparent. The
upstream fix is Bugzilla 2079476, fixed in milestone **161**, behind a pref; the ESR 153
tracking column is blank. That is also why the glass surface reads faint rather than frosted.

**Evidence.** The bug's own tracking flags (`firefox161` fixed, `esr153` blank), checked
against live Bugzilla in the independent audit; the rule itself in the tree.

**Consequence.** Any future "make the glass stronger" request is a Gecko question, not a CSS
one, until the base moves past 161.

## 2. The panel width cap is an inline style, not a CSS rule

**Decision.** The sidebar panel's maximum width comes from
`SIDEBAR_MAXIMUM_WIDTH = "75vw"` in
`browser/components/sidebar/SidebarState.sys.mjs:62`, written as an inline `max-width` on
the panel element.

**Reason.** It is where the value lives; a CSS rule elsewhere would fight it and lose. The
fix for a narrower panel is therefore a one-constant patch, `75vw` -> `55vw`, not a
stylesheet change.

**Evidence.** The constant, read in the tree.

## 3. One shield, and it is SShield's, on the right of the address field

**Decision.** SShield keeps its own button at the end of the address field with its own
panel. Firefox's tracking-protection icon in the identity box is hidden. What goes is the
duplicate, not SShield.

**Reason (the owner's, in his words).** «ليه shield متكرر هنا في اتنين» and «بص الshield بتاع
brave مش متكرر ازاي ومتنظم إزاي». Brave keeps one shield; the site button beside it is the
page's information, not its protection.

**Evidence.** The rule and its comment are in `urlbar.css:48-57`, and the comment records
the reasoning: Firefox draws its own icon beside the site button on every http and https page,
so two shields stood a few pixels apart; nothing is lost with it, because Firefox's content
blocking keeps its switch, its count and its "See all" list in the site panel, and the site
button keeps the connection and the lock. The hide rule is
`#tracking-protection-icon-container { display: none; }`.

**What stays.** Firefox's content-blocking row and count inside the site panel stay beside
SShield's section on purpose: Firefox refreshes those two when that panel opens and cannot
be asked to refresh them in ours (`components/sadimshield/content/panel.js`). Removing them
would be a change to SShield's lane against a documented reason, so it is the owner's call,
not a tidy-up.

## 4. Focus mode takes Zen's standard, and ships off

**Decision.** Focus mode follows Zen's behaviour and is **off by default**:
`settings/prefs.js:812` reads `pref("sadim.focus.enabled", false)`.

**Reason (the owner's).** With focus mode on, Sadim's own toolbar and tabs are hidden, so
images of Sadim do not show Sadim. The earlier "on by default" clause of 2026-12-20 is gone
from the comment, deliberately.

**Evidence.** The pref and the rewritten comment above it.

## 5. The SShield pin moves to `3015e75`

**Decision.** SadimBrowser's SShield pin moves from `68d1e78` to `3015e75` (SShield-Extended
main, after v28 was applied there). The pin update is its own commit, separate from the v28
work.

**Reason.** The shield tests on `527fffa` failed because the pin was behind upstream main.
That is a stale pin, not a broken shield.

## 6. Scriptlets move into the build

**Decision.** SShield's scriptlets ship inside the build rather than being fetched.

**Evidence.** Recorded as a decision of the day; the commit is in the tree. The source audit
confirms the bundle is size-capped, address-checked and Ed25519-verified before use, which is
what makes shipping them in the package safe. *(Detail of the commit is not quoted here - if
you need it, read the tree; this entry is thinner than the others and says so.)*

## 7. Wasl's permission is wider than its job, on purpose

**Decision.** `extensions/wasl/extension/manifest.json:16-22` keeps `<all_urls>` and `tabs`.

**Reason.** The panel lives in an extension page, where `activeTab` grants nothing, so the
wide grant is a design consequence of where the panel lives, not a slip. A page is still read
only on an attach gesture.

**What would change it.** Moving the panel behind a browser-action gesture would let the
manifest drop to `activeTab` plus optional host permissions. Recorded here so that a later
contributor narrows it deliberately rather than "fixing" it and breaking the panel.

## 8. MSIX stays a draft until Partner Center exists

**Decision.** The MSIX packaging PR stays a draft.

**Reason.** `identity.json` carries `CN=REPLACE-FROM-PARTNER-CENTER`, and `make-msix.py`
refuses to pack while it does. Nothing in the branch can ship a wrong package, but nothing
can produce a right one either until the owner has the two values Partner Center assigns.
The work is not lost: five commits hold `AppxManifest.xml.in`, `identity.json`,
`scripts/make-msix.py`, `.github/workflows/msix.yml` and the `release.yml` hook.

## 9. A documentation-only change ships nothing

**Decision.** Keep `paths-ignore: docs/**` in `.github/workflows/ci.yml`.

**Reason.** A change to documentation only ships nothing, so it runs no CI and, through CI,
no deploy. The merge of `docs/CAPACITY.md` was correct to leave production untouched.
