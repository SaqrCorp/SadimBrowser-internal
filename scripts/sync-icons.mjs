#!/usr/bin/env node
// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.
/**
 * Regenerate theme/ from Saqr Icons: Sadim's replacements for the Firefox
 * toolbar icons the frame shows.
 *
 * The artwork lives in the Saqr Icons repository, not here. Like Wasl's
 * scripts/sync-icons.mjs, this reads the catalogue (metadata/icons.json) at one
 * pinned commit, checks that every name below is a real outline icon there and
 * fetches only those SVGs. A missing icon fails the run: no placeholder is ever
 * written.
 *
 * Each icon is written at the path of the Firefox file it replaces, under
 * theme/, with Saqr Icons' licence notices beside them, and scripts/apply.sh
 * copies the SVGs over the Firefox tree. Icons for Sadim's own features go to
 * theme/browser/themes/shared/sadim/icons/ and the tab layouts' icons to
 * theme/browser/themes/shared/sadim/tabs/; this script owns both and rewrites
 * them whole, and scripts/apply.sh copies them in as new files. Firefox
 * colours its icons through -moz-context-properties, so currentColor becomes
 * context-fill; the geometry (24 grid, 1.75 stroke, square caps) is unchanged.
 *
 * Usage: node scripts/sync-icons.mjs (needs network access to GitHub)
 * To move to a newer Saqr Icons release, change COMMIT and re-run.
 */
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

const COMMIT = 'c51c2452f5b4608e3c944fbc9781f37bc9731cf0';
const RAW = `https://raw.githubusercontent.com/SaqrCorp/icons.saqrtech.github.io/${COMMIT}`;
const OUTPUT = resolve(import.meta.dirname, '../theme');
const ADDON_OUTPUT = resolve(import.meta.dirname, '../extensions/wasl/extension/icons');
const FEATURE_ICONS = 'browser/themes/shared/sadim/icons';
const HOME_OUTPUT = resolve(import.meta.dirname, '../homepage/lib/icons');

/** Firefox source file -> the Saqr Icons name that replaces it. Sorted by path. */
const ICONS = {
  'browser/themes/shared/downloads/downloads.svg': 'download', // Downloads button
  'browser/themes/shared/icons/back.svg': 'arrow-left', // Back; Firefox mirrors it right to left
  'browser/themes/shared/icons/forward.svg': 'arrow-right', // Forward; mirrored right to left
  'browser/themes/shared/icons/home.svg': 'house', // Home button
  'browser/themes/shared/icons/menu-badged.svg': 'menu', // Menu button with a badge
  'browser/themes/shared/icons/menu.svg': 'menu', // Menu button
  'browser/themes/shared/icons/new-tab.svg': 'plus', // New tab toolbar button
  'browser/themes/shared/icons/tabs.svg': 'chevron-down', // List all tabs
  'browser/themes/shared/migration/progress-mask.svg': 'clock', // Import wizard: the still icon while a resource imports (patches/0145)
  'layout/style/res/close-12.svg': 'x', // Close tab
  'toolkit/themes/shared/extensions/extension.svg': 'puzzle', // Extensions button
  'toolkit/themes/shared/icons/close.svg': 'x', // Stop, and close buttons
  'toolkit/themes/shared/icons/plus.svg': 'plus', // New tab button in the tab strip
  'toolkit/themes/shared/icons/reload.svg': 'rotate-cw', // Reload; mirrored right to left
  'toolkit/themes/shared/icons/settings.svg': 'settings', // Settings' General section, the gear everywhere else
};

/**
 * The Wasl panel's icons (extensions/wasl/), written as <name>.svg in currentColor: the panel draws them as CSS
 * masks in its text colour. Sorted by name.
 */
const ADDON_ICONS = ['arrow-up', 'file-text', 'info', 'loader', 'log-out', 'paperclip', 'square', 'square-pen', 'x'];
/** Icons for Sadim's own features (features/), new files in Firefox's tree. Sorted by name. */
for (const name of [
  'app-window', // Address bar action: end split view
  'book-open-text', // Address bar action: reader view
  'calendar-days', // Address bar action: Hijri date settings
  'columns-2', // Address bar action: split view
  'copy-x', // Address bar action: close duplicate tabs
  'globe', // Address bar action: language settings; the Settings Regional group (#19 and #25)
  'house', // Address bar action: home settings
  'languages', // Address bar action: translate this page
  'panel-left', // Address bar actions: tabs in the sidebar; mirrored right to left
  'panel-top', // Address bar action: tabs above the address bar
  'scan-search', // Address bar action: search open tabs
  'search', // Address bar action: search settings
  'shield', // Address bar action: privacy settings
  'shield-half', // Address bar action: new Tor window
]) {
  ICONS[`${FEATURE_ICONS}/${name}.svg`] = name;
}

/**
 * The home page's icons (homepage/, the new tab's blocks), in currentColor for CSS masks: the customise button, the
 * privacy card, the weather conditions, the picture's info button and the qibla needle. Sorted by name.
 */
const HOME_ICONS = [
  'cloud',
  'cloud-fog',
  'cloud-lightning',
  'cloud-moon',
  'cloud-rain',
  'cloud-snow',
  'cloud-sun',
  'info',
  'moon',
  'navigation-2',
  'settings',
  'shield-check',
  'sun',
];


/**
 * Icons for the tab layouts (tabs/), new files in Firefox's tree that tabs/jar.mn registers. Spaces show the
 * container icon Firefox stores for them, drawn with the Saqr Icon beside it here (tabs/SadimTabsModel.sys.mjs).
 * None points a direction, so none mirrors. Sorted by name.
 */
const TABS_ICONS = 'browser/themes/shared/sadim/tabs';
for (const name of [
  'apple', // Space icon: Firefox's "fruit"
  'briefcase', // Space icon: "briefcase"
  'circle', // Space icon: "circle"
  'circle-dollar-sign', // Space icon: "dollar"
  'fence', // Space icon: "fence"
  'fingerprint-pattern', // Space icon: "fingerprint"
  'folder', // A collapsed tab group in the sidebar
  'folder-open', // An open tab group in the sidebar
  'gift', // Space icon: "gift"
  'house', // The main space
  'paw-print', // Space icon: "pet"
  'plane', // Space icon: "vacation"
  'plus', // Add a space
  'shopping-cart', // Space icon: "cart"
  'sofa', // Space icon: "chill"
  'trees', // Space icon: "tree"
  'utensils', // Space icon: "food"
]) {
  ICONS[`${TABS_ICONS}/${name}.svg`] = name;
}
async function get(path) {
  const res = await fetch(`${RAW}/${path}`);
  if (!res.ok) throw new Error(`Saqr Icons ${COMMIT.slice(0, 7)} has no ${path} (HTTP ${res.status})`);
  return res;
}

function inner(svg, name) {
  const m = /<svg\b[^>]*>([\s\S]*?)<\/svg>/.exec(svg);
  if (!m) throw new Error(`${name}.svg is not an SVG`);
  const body = m[1].replace(/\s*\n\s*/g, '').trim();
  if (/<script|on[a-z]+=/i.test(body)) throw new Error(`${name}.svg contains script`);
  return body;
}

const catalogue = await (await get('metadata/icons.json')).json();
const outline = new Map(catalogue.filter((i) => i.style === 'outline').map((i) => [i.id, i]));
const names = [...new Set([...Object.values(ICONS), ...ADDON_ICONS, ...HOME_ICONS])].sort();
const unknown = names.filter((n) => !outline.has(n));
if (unknown.length) throw new Error(`not in the Saqr Icons catalogue: ${unknown.join(', ')}`);

const bodies = new Map(
  await Promise.all(names.map(async (n) => [n, inner(await (await get(`icons/${outline.get(n).file}`)).text(), n)])),
);

// Start clean, except Sadim's hand-written theme files under any sadim/ folder.
for (const entry of await readdir(OUTPUT, { recursive: true, withFileTypes: true }).catch(() => [])) {
  const file = resolve(entry.parentPath, entry.name);
  if (entry.isFile() && !file.split('/').includes('sadim')) await rm(file);
}
// The feature and tab layout icon folders are this script's, so they are rewritten whole.
await rm(resolve(OUTPUT, FEATURE_ICONS), { recursive: true, force: true });
await rm(resolve(OUTPUT, TABS_ICONS), { recursive: true, force: true });
for (const [path, name] of Object.entries(ICONS)) {
  const size = path.endsWith('-12.svg') ? 12 : 16;
  const own = path.startsWith(FEATURE_ICONS) || path.startsWith(TABS_ICONS);
  const role = own ? `for Sadim's ${path}` : `replacing Firefox's ${path}`;
  const out = `<!-- Saqr Icons "${name}" at ${COMMIT.slice(0, 7)}, ${role}.
   - Generated by scripts/sync-icons.mjs. Do not edit by hand.
   - Icons provided by Saqr Icons (https://icons.sqr.workers.dev/), based on Lucide (https://lucide.dev/).
   - Licensed under CC BY 4.0 and ISC. See docs/ICON-LICENSES.md. -->
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="context-fill" stroke-opacity="context-fill-opacity" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${bodies.get(name).replaceAll('currentColor', 'context-fill')}</svg>
`;
  const file = resolve(OUTPUT, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, out);
}
// The notices travel with the artwork: Saqr Tech's CC BY 4.0, Lucide's ISC and Feather's MIT.
for (const notice of ['LICENSE-CC-BY-4.0', 'LICENSE-LUCIDE', 'NOTICE']) {
  await writeFile(resolve(OUTPUT, notice), await (await get(notice)).text());
}
// The Wasl panel's icons, with the same notices. Its own files there (the Wasl mark, wasl.svg and wasl-16.svg) stay.
for (const entry of await readdir(ADDON_OUTPUT, { withFileTypes: true }).catch(() => [])) {
  if (entry.isFile() && !['wasl.svg', 'wasl-16.svg'].includes(entry.name)) await rm(resolve(ADDON_OUTPUT, entry.name));
}
await mkdir(ADDON_OUTPUT, { recursive: true });
for (const name of ADDON_ICONS) {
  await writeFile(
    resolve(ADDON_OUTPUT, `${name}.svg`),
    `<!-- Saqr Icons "${name}" at ${COMMIT.slice(0, 7)}, for the Wasl panel.
   - Generated by scripts/sync-icons.mjs. Do not edit by hand.
   - Icons provided by Saqr Icons (https://icons.sqr.workers.dev/), based on Lucide (https://lucide.dev/).
   - Licensed under CC BY 4.0 and ISC. See docs/ICON-LICENSES.md. -->
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${bodies.get(name)}</svg>
`,
  );
}
for (const notice of ['LICENSE-CC-BY-4.0', 'LICENSE-LUCIDE', 'NOTICE']) {
  await writeFile(resolve(ADDON_OUTPUT, notice), await (await get(notice)).text());
}
console.log(`wrote ${ADDON_ICONS.length} icons to extensions/wasl/extension/icons/`);
// The home page's icons, with the same notices.
await rm(HOME_OUTPUT, { recursive: true, force: true });
await mkdir(HOME_OUTPUT, { recursive: true });
for (const name of HOME_ICONS) {
  await writeFile(
    resolve(HOME_OUTPUT, `${name}.svg`),
    `<!-- Saqr Icons "${name}" at ${COMMIT.slice(0, 7)}, for the home page.
   - Generated by scripts/sync-icons.mjs. Do not edit by hand.
   - Icons provided by Saqr Icons (https://icons.sqr.workers.dev/), based on Lucide (https://lucide.dev/).
   - Licensed under CC BY 4.0 and ISC. See docs/ICON-LICENSES.md. -->
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="square" stroke-linejoin="miter">${bodies.get(name)}</svg>
`,
  );
}
for (const notice of ['LICENSE-CC-BY-4.0', 'LICENSE-LUCIDE', 'NOTICE']) {
  await writeFile(resolve(HOME_OUTPUT, notice), await (await get(notice)).text());
}
console.log(`wrote ${HOME_ICONS.length} icons to homepage/lib/icons/`);
console.log(`wrote ${Object.keys(ICONS).length} files (${names.length} icons) from Saqr Icons ${COMMIT.slice(0, 7)} to theme/`);
