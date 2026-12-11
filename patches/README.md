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
| `0140-arc-import-migrator.patch` | Adds `browser/components/migration/sadim` (the Arc importer from `arcimport/`, copied by `scripts/apply.sh`) to the build and lists `ArcProfileMigrator` in `MigrationUtils.sys.mjs` `MIGRATOR_MODULES`, so the import wizard offers Arc. ESR 153 has no Arc migrator; Firefox 162 does (bug 1869367). Linux is listed so tests and screenshots can use a copy of Arc's folder (`sadim.arcImport.dataDir`). Drop at the ESR 175 rebase in favour of Mozilla's, keeping Sadim's workspace resource (`docs/research/arc-import.md`) |
| `0141-arc-import-paths.patch` | Adds Arc's folders to `ChromeMigrationUtils.getDataPath`: the MSIX package folder on Windows (`TheBrowserCompany.Arc_ttt1ap7aakyb4`, a fixed name, since ESR 153 has no prefix matching) and `Application Support/Arc` on macOS. Drop at the ESR 175 rebase |
| `0142-arc-import-strings.patch` | Adds `browser/sadim/arc-import.ftl` to the import wizard's `Localization`, so the wizard can name Arc and Sadim's import strings in English and Arabic |
