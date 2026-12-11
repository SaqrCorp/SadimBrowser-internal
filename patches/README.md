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
| `0150-sadim-tabs.patch` | Builds Sadim's tab layouts (`tabs/`, copied to `browser/components/sadimtabs/` by `scripts/apply.sh`): `DIRS` in `browser/components/moz.build`, `SadimTabs.init` in the `browser-window-delayed-startup` category of `BrowserComponents.manifest`, and the Settings items imported in `preferences/main.js` after `tabs-browsing.mjs`. Three lines that register Sadim's own files; nothing of Firefox's changes |
| `0151-sadim-tabs-new-tab-space.patch` | A new tab (Ctrl+T, the new tab button) opens in the window's space: `BrowserCommands.openTab` takes the container from `gBrowser.sadimSpaceUserContextId`, which `SadimSpaces.sys.mjs` sets. No pref or event reaches that call, so it needs a patch (`docs/research/tab-layouts.md` section 5) |
