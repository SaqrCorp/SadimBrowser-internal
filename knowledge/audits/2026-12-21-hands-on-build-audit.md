# Hands-on audit of the dev 2.5 build, 2026-12-21

A real build (`527fffa`) driven through a real window: panels opened, menus fired, the
address bar measured. This is the audit that separates "the code says so" from "the build
does so", and it is also the one that produced the day's best example of an instrument
lying.

## What was driven

- Menus and menu items fire in this harness, which is what makes the negative results below
  trustworthy: the same session that failed to open a panel opened menus.
- The SShield chip sits in the address field at the expected place (`#sadim-shield-button`,
  about 34x34 at the field's end).
- The trust panel that the chip is supposed to open is `#trustpanel-popup`, per
  `privacy/chrome/sitePanel.js`, which hooks `popupshowing` on it.

## Findings

### The SShield chip produced no panel

Two hit-test clicks on `#sadim-shield-button` produced no panel, in a session where the same
harness fired menu items. That is a build-level observation with the instrument validated in
the same run.

**Its limit, stated plainly:** no stock control was obtained. In stock 153.9 the identity
chip measures zero width and there is no identity-popup element in the document, so the same
test could not be run against stock. Until it is, this is "the chip did nothing in this
build", not "the chip is broken".

### The glass surface does not blur

The SShield panel is translucent and page text reads through it, legibly. That is
`backdrop-filter` sampling nothing, and it is the same root cause as the glass decision:
Gecko on ESR 153 cannot read content across the chrome/content boundary. It is worth
recording that the defect and the design decision are one thing, because they will otherwise
be chased twice.

### The measurement that lied

An earlier reading said `#identity-box` was 0 px wide, and that was taken as evidence about
our code. It is not. On a build where init does not throw and the shield button is present,
`#identity-box` also measures 0 px, and `#page-action-buttons` measures 0 px too, with the
urlbar at 600 px. A zero-width identity box is therefore a property of this fork's address
bar in this environment (headless), not a symptom of the init crash.

A second bad instrument in the same run: `features.css` does not appear in
`document.styleSheets` because it is loaded as an author sheet through
`loadSheetUsingURIString`, so a `sheetCount` check for it proves nothing. That check was
discarded rather than reported.

**Why this is in the archive.** The honest version of an audit includes the instruments that
failed, or the next person rebuilds them and trusts them.

## What this audit could not settle

- Whether the chip is broken or simply not wired in this branch: needs a stock comparison
  where the identity chip is actually shown, or a static read of the button's handler.
- Anything needing a second build: the rows waiting on a build are listed in
  [OPEN.md](../OPEN.md).
