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
| `0130-sadim-langpack-branding.patch` | Language packs from addons.mozilla.org carry Mozilla's branding ("À propos de Firefox", "Firefox Labs"). `Langpack.startup()` points the pack's `branding` chrome package at Sadim's English branding and registers Sadim's `brand.ftl` and `brandings.ftl` for the pack's languages after the pack's own, so Sadim's names win (`docs/research/international.md` section 2) |
| `0131-sadim-region-from-locale.patch` | `Region.init()` takes the home region from the system's locale (else the app locale's likely region) instead of asking Mozilla's location service, and sets it on the default branch so it follows the system until the user picks one. With `browser.region.network.url` empty, Sadim makes no location request |
| `0132-sadim-arabic-digits.patch` | An ar-EG or ar-SA system locale gives an Arabic interface Arabic-Indic digits in dates and numbers. `GetRegionalPrefsLocales` returns the app locale (`ar`, Western digits) unless `sadim.regional.arabicIndicDigits` is on. Read at start |
| `0133-sadim-franco-arabic.patch` | Lists `UrlbarProviderArabizi` (Franco-Arabic help, `international/browser/components/urlbar/sadim/`) among the address bar's providers and its folder in the build. The provider does nothing until `sadim.regional.francoArabic.enabled` is on |
| `0134-sadim-settings-regional.patch` | Imports `international/browser/components/preferences/sadim/regional.mjs` at the end of `languages.mjs`, after any other import, and adds its folder to the build. The module adds its switches to the Regional group and registers the group only when #19's `features/sadim-regional.mjs` has not |
| `if-absent/0137-sadim-regional-group-id.patch` | Lists `sadimRegional` among the Languages pane's group ids in `preferences.js`. `scripts/apply.sh` applies it after the loop above, only when no earlier patch (#19's `0093`) listed the id, so either can land first |
| `0135-sadim-arabic-dictionary.patch` | Packages Mozilla's Arabic dictionary (Ayaspell, copied from the Arabic translations by `scripts/apply.sh`) in every build; the multi-locale build otherwise packages only the en-US dictionary |
| `0136-sadim-arabic-font.patch` | Installs IBM Plex Sans Arabic in `<app>/fonts`, which Firefox loads as bundled fonts on Windows and Linux, for `font.name-list.*.ar` |
