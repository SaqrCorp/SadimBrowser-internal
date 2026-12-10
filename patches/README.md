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
| `0060-sadim-tor-build.patch` | Adds `sadimtor` (the Private window with Tor, `components/tor/`, copied in by `scripts/apply.sh`) to `browser/components/moz.build`, and `@RESPATH@/browser/tor/*` to `package-manifest.in` so the bundled tor, its libraries and lyrebird are packaged as files, not in the omni jar |
| `0061-sadim-tor-menu.patch` | Adds the `Tools:SadimTorWindow` command, its shortcut (Alt+Shift+N, Cmd+Option+N on macOS), the File menu item and the main menu button to `browser.xhtml`, next to the private window ones, and links `sadimTor.ftl`. The items are hidden when a build has no tor |
| `0062-sadim-tor-settings.patch` | Lists the `sadimTor` group in the privacy pane's group order in `preferences.js`, after `ipprotection`; the group itself is registered by `TorPreferences.sys.mjs` when the pane loads |
