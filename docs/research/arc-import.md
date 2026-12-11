# Import from Arc

Status: the migrator, its option in Firefox's import wizard, and unit tests against fixtures. Checked on 2026-12-11.
The wizard keeps Firefox's look until `docs/design/SYSTEM.md` exists. The first run (#18) has no import step yet, so
Arc is offered from Settings, Import data. Nothing here has run against a real Arc install; see section 8.

## 1. Why now

Arc stops working on 2026-12-22. The Browser Company's farewell page (https://arc.net/, "A farewell to Arc",
read 2026-12-11) says: "On December 22, 2026, Arc for macOS and Windows will stop working, and you will no longer be
able to sign in to your Arc account", accounts are deactivated that day and personal data is deleted within 30 days,
and "As of December 22, 2026, we will no longer be able to identify or retrieve Arc user data for data requests."
Arc's own export (macOS: Arc, Settings, Advanced, Export Data; Windows: Settings, Advanced, "Export Spaces and tabs",
Export Data) saves a list of links. Dia imports spaces, Favorites, pinned tabs and folders directly. `docs/RESEARCH.md`
line 59 records the shutdown.

Arc's data stays on the computer after the 22nd: the importer reads local files and needs no Arc account or server.
Whether Arc deletes its local files when it stops working is not known (UNVERIFIED).

## 2. Where Arc keeps its data

| Platform | Folder | Source |
| --- | --- | --- |
| Windows | `%LOCALAPPDATA%\Packages\TheBrowserCompany.Arc_ttt1ap7aakyb4\LocalCache\Local\Arc\` | The package family name is in Arc's "How To Set Arc Group Policies" article (https://resources.arc.net/hc/en-us/articles/22353769256471-How-To-Set-Arc-Group-Policies, Wayback copy; the live page is behind a bot check); the folder below it from Firefox's migrator (section 4) and the exporters (section 5) |
| macOS | `~/Library/Application Support/Arc/` | Firefox's migrator; ivnvxd/arc-export |

Each folder holds:

- `StorableSidebar.json`: spaces, pinned tabs, folders and Favorites (section 3).
- `StorableArchiveItems.json`: archived tabs. `StorableWindows.json`: open windows. Neither is imported.
- `User Data\`: a normal Chromium user data folder (`Local State`, `Default`, `Profile N`). Profiles are named in
  `Local State`, `profile.info_cache`.

Passwords and cookies are encrypted the Chromium way. On macOS the key is the Keychain item with service
"Arc Safe Storage" and account "Arc" (Firefox's migrator). On Windows Chromium uses DPAPI with a `v10` prefix and,
from Chrome 127, app-bound `v20` values; Firefox ESR 153's `ChromeWindowsLoginCrypto.sys.mjs` reads only `v10`
(line 22). Which one Arc for Windows writes is UNVERIFIED.

## 3. The sidebar file

`StorableSidebar.json` is Swift's `Codable` output. Swift dictionaries are written as flat arrays that alternate a
key and a value. Read from Firefox's parser, the exporters' parsers and the samples in their tests:

- `sidebar.containers` pairs a marker with a container: `{"global": {}}` is the user's sidebar,
  `{"littleBrowser": {"_0": …}}` is Little Arc. Little Arc can come first (seen in Windows samples), so the parser
  looks for `global` rather than taking index 1.
- A container has `spaces`, `items` and `topAppsContainerIDs` (each profile's Favorites container, as
  `[{"default": true}, id, {"custom": {"_0": {"directoryBasename": "Profile 1"}}}, id]`).
- A space has `id`, `title` (may be null), `profile` (`{"default": true}` or
  `{"custom": {"_0": {"directoryBasename": "Profile 1"}}}`), `containerIDs` (`["pinned", id, "unpinned", id]`) or,
  in newer files, `newContainerIDs` (`[{"pinned": {}}, id, {"unpinned": {"_0": {…}}}, id]`), and `customInfo`:
  - `iconType`: `{"emoji_v2": "🎸"}`, `{"emoji": 127928}` (a code point) or `{"icon": "<name>"}` (Arc's own icon
    names, not published; UNVERIFIED).
  - `windowTheme`: `background.single._0.style.color._0` with `blendedSingleColor` or `blendedGradient`, colours as
    extended sRGB floats (`red`, `green`, `blue`, `alpha`; may fall outside 0 to 1), and
    `primaryColorPalette.midTone`.
- An item has `id`, `parentID`, `childrenIds`, `title` (the user's title or null) and `data`, one of `tab`
  (`savedURL`, `savedTitle`, `timeLastActiveAt`), `list` (a folder), `itemContainer` (a section or Favorites),
  `splitView`, `easel` and `arcDocument` (a note).

`arcimport/tests/sidebar-builder.mjs` writes files of this shape; section 7 lists what the fixtures cover.

## 4. Firefox's Arc migrator, and ESR 153

Mozilla added an Arc migrator in bug 1869367 (https://bugzilla.mozilla.org/show_bug.cgi?id=1869367), commit
5c25eab23f51, Firefox 162:

- `browser/components/migration/ArcMigrationUtils.sys.mjs` (357 lines at mozilla-central c2d0c09e, 2026-12-10)
  parses the sidebar and turns Favorites and spaces into bookmarks.
- `ArcProfileMigrator` (`ChromeProfileMigrator.sys.mjs` line 1448 at c2d0c09e) extends the Chromium migrator: key
  `arc`, Keychain "Arc Safe Storage", the sidebar as the BOOKMARKS resource in place of Chromium's `Bookmarks` file
  (Arc's is empty or stale), registered in `MigrationUtils.sys.mjs` `MIGRATOR_MODULES` (line 77) and in
  `ChromeMigrationUtils.sys.mjs` (lines 356 to 384) with a `TheBrowserCompany.Arc_` prefix match on Windows.

ESR 153.9.0 has none of it: no Arc file in `browser/components/migration/`, no Arc entry in `MIGRATOR_MODULES`
(`MigrationUtils.sys.mjs` lines 51 to 124), no Arc folder in `ChromeMigrationUtils.getDataPath`'s `SUB_DIRECTORIES`
(line 272), which also has no prefix matching. ESR 175 (2027-06-29) will carry Mozilla's version.

Zen (`zen-browser/desktop` 137e73850, `src/zen/migration/ZenMigrationUtils.sys.mjs`, MPL-2.0) subclasses the same
utilities to keep space icons and colours for its own workspaces. Sadim follows that pattern.

Licence: all three are MPL-2.0, the same as Sadim, so `arcimport/ArcMigrationUtils.sys.mjs` is Mozilla's file with
only its import path changed.

## 5. Other exporters

Read for the file format and edge cases. None of their code is copied.

| Project | Licence | What it does |
| --- | --- | --- |
| ivnvxd/arc-export | MIT | Pinned tabs to a bookmarks HTML file, macOS and Windows |
| Thinkscape/arc-to-zen | MIT | Spaces to Zen workspaces |
| rafcabezas/arc2zen | MIT | Spaces to Zen workspaces |
| AdamEXu/arc-alive | MIT | Keeps Arc's data readable after the shutdown |
| krystianslowik/arkt | MIT | Exporter with a synthetic sidebar fixture |
| samfriedmaan, husnainfareed and dharminnagar arc-bookmarks-exporter | MIT | Pinned tabs to bookmarks |
| MrFa1n/ArcBookmarksConverter | Apache-2.0 | Pinned tabs to bookmarks |
| Physton/arc-bookmarks | MIT | Pinned tabs to bookmarks |
| raycast/extensions, `extensions/arc` | MIT | Reads spaces and tabs for Raycast |

## 6. Mapping

Sadim has no workspace object. PR #19 deferred workspaces because tab groups and profiles cover separate sets of
tabs (`docs/research/unique-features.md` section 7 on `iiGreenFOXYT/unique-features`), and Arc's 2025 letter to
members said 5.52% of daily users used more than one space. So a space becomes the closest things Firefox has: a
container for its identity and cookies, and pinned tabs and tab groups for its sidebar.

| Arc | Sadim |
| --- | --- |
| Space | A container with the space's name, colour and icon. A container of that name is reused, Firefox's own Work and Personal included; it keeps its colour and icon, and the space's tab groups take that colour |
| Top-level pinned tab | A pinned tab in that container, not loaded until selected. Pinned with `pinTab` after `addTab`: ESR 153 unpins a lazy tab opened with `pinned` |
| Top-level folder | A collapsed tab group in the space's colour, every tab inside it in order (nested folders flattened) |
| Every folder, at any depth | A bookmark folder on the toolbar, under a folder per space (Mozilla's behaviour) |
| Favorites | Bookmarks at the start of the toolbar (Mozilla's behaviour) |
| Space with no title | «Space N» / «المساحة N» (`sadim-arc-untitled-space`) |
| Space with nothing pinned | A container only, so the name and colour survive |
| Split view | Its tabs, side by side in order |
| History, passwords, cookies, form data, extensions | Through Firefox's Chromium migrator, per Arc profile |

Colour: the space's colour (gradient's first colour, else the single colour, else the mid tone) goes to the nearest
hue among the nine colours that are both container and tab group colours in ESR 153: yellow, orange, red, pink,
purple, blue, cyan, green, gray. Violet is a container colour only, so it is left out. Saturation under 0.18 or value
under 0.15 is gray. `SadimArcMapping.sys.mjs` `WORKSPACE_COLORS` holds the hex values Firefox draws.

Icon: an emoji or an Arc icon name goes through a table to one of Firefox's 13 container icons (a briefcase for 💼 or
"laptop", a tree for 🌱, a paw for 🐶, and so on); anything else is `circle`. The container icon is Firefox's, not a
Saqr Icons icon: the container icons are a fixed set in Firefox, and replacing them is the icon work in M2.

Not imported: unpinned (Today) tabs, which Arc archives on its own after a set time; Little Arc; Easels and
notes (`easel`, `arcDocument`; Easels live in Arc's Firestore cache, not this file); the archive; open windows;
`arc://` pages; Boosts; Arc's Chromium `Bookmarks` file.

Limits: one import opens at most `sadim.arcImport.maxTabs` tabs (500), in sidebar order; the bookmarks hold every
tab regardless. Tabs open lazily, but each still costs memory. After a restart Firefox loads restored pinned tabs at once
(`browser.sessionstore.restore_pinned_tabs_on_demand` is false in `firefox.js`), so an import's pinned tabs stay
unloaded only until then. Lazy tabs show a generic page icon until they load; favicons come with phase 2.

Importing again: containers are reused by name, and each imported tab carries a session value (space, group, URL), so a
second import opens only what is no longer open. Bookmarks are added again, as in every Firefox import.

Startup: a first-run import runs before the first window. The workspaces then open in the first window
(`browser-delayed-startup-finished`), and the import reports success without waiting for it.

## 7. What is built

| File | Does |
| --- | --- |
| `arcimport/ArcMigrationUtils.sys.mjs` | Mozilla's parser, unchanged but for its import path; delete at the ESR 175 rebase |
| `arcimport/SadimArcMigrationUtils.sys.mjs` | Adds colour and icon, the `newContainerIDs` fallback, untitled names in the interface language, and a reader that says ok, missing or corrupt |
| `arcimport/SadimArcMapping.sys.mjs` | Section 6 as pure functions: colours, icons, counts, the preview summary, the workspace plan |
| `arcimport/SadimArcWorkspaces.sys.mjs` | Opens the plan in a window: containers, lazy pinned tabs, collapsed tab groups |
| `arcimport/ArcProfileMigrator.sys.mjs` | The migrator: Chromium data, the sidebar as bookmarks, the SESSION resource for workspaces, `getArcSummary` for the preview |
| `patches/0140` to `0142` | Register the migrator, Arc's folders, and the strings file |
| `patches/0143`, `0144` | The wizard's "Spaces and pinned tabs" checkbox, its counts and its result line |
| `patches/0145` | The wizard's loading icon held still (a Saqr Icons clock), and its one off-grid margin |
| `l10n/ar/browser/browser/migrationWizard.ftl` | The wizard's result lines in Arabic, which Mozilla's Arabic lacks at ESR 153.9.0 |
| `settings/prefs.js` | `browser.migrate.arc.enabled`, `sadim.arcImport.dataDir` (a stand-in folder for tests and screenshots), `sadim.arcImport.maxTabs` |

Tests: `node arcimport/tests/make-fixtures.mjs` writes the fixtures; `node --test 'arcimport/tests/*.test.mjs'` runs
15 tests in Node with stubs for Firefox's modules (`arcimport/tests/shim.mjs`). The fixture is Arc's Windows folder
with six spaces in two profiles: Little Arc first, a folder four deep, Arabic titles, an untitled space using only
`newContainerIDs`, an empty space, a split view, an Easel and an `arc://` page. Other tests build 30 spaces, a missing
file, a corrupt file and a non-Arc JSON file.

The modules were also run in stock Firefox ESR 153.9.0 for Linux (build 20261202012535) through Marionette, against
the same fixture. That run found two defects the Node stubs hid, both fixed with tests that now catch them: the lazy
module getters needed named exports, and a lazy tab opened with `pinned` comes back unpinned in ESR 153.

### In the import wizard

Settings, Import data, opens Firefox's import wizard. With Arc chosen, the list of data gets one more checkbox,
"Spaces and pinned tabs" («المساحات والتبويبات المثبتة»), after Bookmarks. It uses the SESSION resource type, which
Firefox otherwise shows only when resetting a profile, and shows only for Arc. The wizard's line that sums up the
selected data names the counts before anything is imported, for example "Bookmarks, history and 5 spaces (14 pinned
tabs, 7 folders)". While importing and when done, the progress page uses Firefox's own icons and header, with a
line under "Spaces and pinned tabs": "5 spaces: 7 pinned tabs, 3 tab groups", "Already open from an earlier
import", the tab limit, or "Could not open the spaces".

Nothing here is new visual design: the checkbox, summary line, progress icons and header are Firefox's, with Sadim's
theme tokens. No animation is added, and one is removed: Firefox spins a gradient ring in an endless 1 s loop while a
resource imports; Sadim shows a still clock instead (`docs/design/SYSTEM.md`, Motion).

Not built: a first-run entry (the first run in #18 has no import step) and a preview that lists each space by name.

## 8. UNVERIFIED

- Whether Arc for Windows encrypts with `v10` (which ESR 153 reads) or app-bound `v20` (which it does not).
- Arc's icon names for `iconType.icon`.
- Whether Arc removes its local files on or after 2026-12-22.
- Whether `TheBrowserCompany.Arc_ttt1ap7aakyb4` is the only package family name (Mozilla matches the prefix).
- Whether ESR 175's `migrationWizard.ftl` defines `migration-wizard-migrator-display-name-arc`; if so, drop Sadim's
  at the rebase.
- Reuse rights for Arc's help-centre images (now 404 on the live site) and for `https://arc.net/farewell/og.png`.
  Phase 2 credits any Arc image it shows next to Sadim's screens and uses none in the product.
- Nothing has run against a real Arc install.
