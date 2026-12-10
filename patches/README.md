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
| `0090-sadim-features.patch` | Builds Sadim's feature folder (`features/`, copied to `browser/components/sadimfeatures` by `scripts/apply.sh`), runs `SadimFeatures.init` for every window at delayed startup (Fluent, styles, the F2 key), and adds Sadim's address bar actions from `QuickActionsLoaderDefault.load()`. Firefox's provider has no other way to add actions from outside it. `[CONFIRM]` F2 |
| `0091-sadim-reader.patch` | Links Sadim's reader styles (`theme/toolkit/themes/shared/sadim/reader.css`) and Fluent file in `aboutReader.html`, registers the stylesheet in `desktop-jar.inc.mn`, and shows the publication date (with the Hijri date) from `AboutReader._showContent()`. Readability already extracts the date; Firefox does not show it |
| `0092-sadim-hijri-dates.patch` | When `sadim.dates.hijri` is on, `MozDateTimeFormat` in `mozIntl.sys.mjs` uses the Umm al-Qura calendar unless the caller asks for another, and skips the OS date pattern, which is Gregorian. The downloads list's month and day go through mozIntl instead of `toLocaleString`, so they follow the setting. Fluent `DATETIME()` (sidebar history, Firefox View) is C++ and stays Gregorian |
| `0093-sadim-settings-dates.patch` | Adds the Dates group (`features/sadim-dates.mjs`) to Settings, Languages: one group id in `preferences.js` and one import in `config/languages.mjs` |
| `0094-sadim-feature-styles.patch` | Registers `features.css` and the feature icons (`theme/browser/themes/shared/sadim/icons/`) in `browser/themes/shared/jar.inc.mn`. Applies after `0002`, at the end of the file |
