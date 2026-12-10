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
| `0070-sadim-vpn-component.patch` | Adds Sadim's VPN component (`vpn/`, copied to `browser/components/sadimvpn` by `scripts/apply.sh`) to the build: one `DIRS` entry in `browser/components/moz.build`, three startup categories in `BrowserComponents.manifest` (the channel filter at `browser-before-ui-startup`, so no restored tab loads before its rule is known; the toolbar button at `browser-first-window-ready`; shutdown), and the WireGuard bridge and its licence in `package-manifest.in`, so they ship next to the browser |
| `0071-sadim-vpn-neterror.patch` | Firefox shows its "Couldn't connect to VPN" error page only while its own IP Protection is on. The patch also shows it while `sadim.vpn.active` is true (`aboutNetErrorHelpers.mjs`), and lets about:neterror and about:certerror read that one pref (`RemotePageAccessManager`). Without it, a blocked page in a VPN scope reads "The proxy server is refusing connections" and points at a network administrator |
| `0072-sadim-vpn-settings.patch` | Adds the VPN section to Settings: `sadimVpn` in `CONFIG_PANES`, its strings and a nav button in `preferences.xhtml`. Only subpanes get a nav button automatically, and a top-level section is where users look for a VPN |
