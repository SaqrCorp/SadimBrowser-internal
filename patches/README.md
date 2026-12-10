# Patches to Firefox

Each patch changes Firefox's source and must be carried over on every rebase,
so the set stays small (`docs/ARCHITECTURE.md` section 1). `scripts/apply.sh`
applies them in name order with `patch -p1`; one that no longer applies fails
the build.

| Patch | Reason |
| --- | --- |
| `0001-app-vendor.patch` | Firefox hardcodes `MOZ_APP_VENDOR` as Mozilla in `browser/moz.configure`, and configure rejects a different value from a mozconfig. The vendor names the profile folder (`%APPDATA%\SaqrTech\Sadim` on Windows), so Sadim never shares Mozilla's folder. `[CONFIRM]` the spelling without a space, chosen to keep paths plain |
| `0002-sadim-theme.patch` | Registers Sadim's theme files (`theme/**/sadim/`, copied in by `scripts/apply.sh`) in Firefox's jar manifests and imports them: `tokens.css` from `tokens-platform.css` (the frame) and `tokens-brand.css` (Firefox's pages and the new tab), `content.css` from `tokens-brand.css`, `browser.css` from `browser-shared.css`. Imports and manifest lines, not edits to Firefox's styles, so a rebase touches only those lines |
| `0003-wasl-provider.patch` | Adds Wasl to the chatbot sidebar's provider map in `GenAI.sys.mjs`, with its name in Arabic and English and the Wasl mark. A custom provider address would work without a patch but shows no name or icon. `[CONFIRM]` the address `https://wasl.sqr.workers.dev/` |
| `0004-l10n-sadim-branding.patch` | Adds `browser/branding/sadim` to `browser/locales/l10n.toml`, the list of files the multi-locale build merges for each locale. Without it the Arabic `brand.properties` that `scripts/apply.sh` puts in `l10n-base` never reaches the merge directory and packaging Arabic fails ("File brand.properties not found", Windows run 48462894858) |
| `0110-sadim-sponsored-topsites.patch` | `TopSitesFeed.sys.mjs` asks Sadim's module (`sponsored/SadimSponsored.sys.mjs`, copied in by `scripts/apply.sh`) for its one sponsored shortcut in place of Mozilla's sponsored list, so Firefox's own code places and draws it, and passes the shortcut's menu choices to the module; `Actions.mjs` gains the `SADIM_SPONSORED` action. It also stops Firefox's frecency-boosted sponsors (Remote Settings collection `newtab-frecency-boosted-sponsors`, whose sponsors' icons download) unless share of voice is on, which Sadim never sets. `docs/MONETIZATION.md` |
| `0111-sadim-sponsored-newtab.patch` | The new tab's built bundle (`activity-stream.bundle.js`, checked in by Mozilla and not rebuilt here): Sadim's tile gets its own menu (why this ad, hide this sponsor, fewer like this, turn off) and loses its `aria-label`, so screen readers also hear the "Sponsored" label |
| `0112-sadim-sponsored-settings.patch` | Settings, Home: one switch for Sadim's sponsored shortcut in place of Firefox's "Support Firefox" group and its link to Mozilla's page, shown only when a list address or test file is set |
| `0113-sadim-sponsored-style.patch` | Registers `theme/toolkit/themes/shared/sadim/sponsored.css` in the jar manifest and imports it from `tokens-brand.css` after `patches/0002`'s lines |
