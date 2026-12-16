/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// The pieces agree: every string the page asks for exists in English and Arabic, the defaults in settings/prefs.js
// match the rules, every icon the page uses is in lib/icons/, and nothing on the page animates on load.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { CARD, GLASS_FIELD, SETTINGS, contrast } from "../lib/SadimHomeRules.mjs";

const read = path => readFileSync(new URL(`../../${path}`, import.meta.url), "utf8");
const ids = ftl => new Set([...ftl.matchAll(/^([a-zA-Z][a-zA-Z0-9_-]*) *=/gm)].map(m => m[1]));
const en = ids(read("homepage/locales/en-US/newtab.ftl"));
const ar = ids(read("homepage/locales/ar/newtab.ftl"));
const page = read("homepage/lib/SadimHome.mjs");
// The style sheet without its comments, which name what it leaves out.
const css = read("homepage/lib/home.css").replace(/\/\*[\s\S]*?\*\//g, "");

test("English and Arabic have the same strings", () => {
  assert.deepEqual([...en].sort(), [...ar].sort());
});

test("every string the page and Settings use exists", () => {
  const literal = [...page.matchAll(/"(sadim-home-[a-z-]+)"/g)].map(m => m[1]).filter(id => id !== "sadim-home-ready");
  const templated = [...page.matchAll(/`(sadim-home-[a-z-]+)-\$\{/g)].map(m => m[1]);
  for (const id of literal) {
    assert.ok(en.has(id), id);
  }
  for (const prefix of templated) {
    assert.ok([...en].some(id => id.startsWith(`${prefix}-`)), prefix);
  }
  const settings = read("patches/0122-sadim-home-settings.patch");
  for (const [, id] of settings.matchAll(/l10nId: "(home-prefs-sadim-[a-z-]+)"/g)) {
    assert.ok(en.has(id), id);
  }
});

test("settings/prefs.js sets every home pref to the rules' default", () => {
  const prefs = read("settings/prefs.js");
  for (const [name, rule] of Object.entries(SETTINGS)) {
    const match = prefs.match(new RegExp(`^pref\\("${rule.pref.replaceAll(".", "\\.")}", (.+)\\);$`, "m"));
    assert.ok(match, `${rule.pref} is set`);
    const value = rule.type === "city" ? "" : rule.default;
    assert.equal(JSON.parse(match[1]), value, name);
  }
  // Sadim's own hero (owner, 2026-12-16): the plain mark over the panel; the shortcuts are one switch away.
  assert.match(prefs, /^pref\("browser\.newtabpage\.activity-stream\.hideLogo", false\);$/m);
  assert.match(prefs, /^pref\("browser\.newtabpage\.activity-stream\.feeds\.topsites", false\);$/m);
});

test("every icon the page names is a generated Saqr Icon", () => {
  const names = new Set([
    ...[...page.matchAll(/icon\("([a-z0-9-]+)"/g)].map(m => m[1]),
    ...[...page.matchAll(/\["([a-z0-9-]+)", "([a-z0-9-]+)"\]/g)].flatMap(m => [m[1], m[2]]),
    "navigation-2",
  ]);
  for (const name of names) {
    const file = new URL(`../lib/icons/${name}.svg`, import.meta.url);
    assert.ok(existsSync(file), name);
    assert.match(readFileSync(file, "utf8"), /Saqr Icons/);
  }
});

test("no animation but the panel's 150 ms opening, none with reduced motion; no gradient or shadow", () => {
  assert.doesNotMatch(css, /@keyframes|animation|box-shadow:\s*[^n]|gradient|scale\(/);
  const transitions = [...css.matchAll(/transition:([^;]+);/g)].map(m => m[1].trim());
  assert.deepEqual(transitions.filter(t => t !== "none"), ["opacity 150ms ease-out, translate 150ms ease-out"]);
  assert.match(css, /@media \(prefers-reduced-motion: no-preference\) \{\s*\.sadim-panel\.sadim-open \{\s*transition/);
});

test("the page never fetches: only the parent feed talks to the network", () => {
  assert.doesNotMatch(page, /\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon/);
});

test("no geolocation and no weather service but Nour, anywhere on the home page", () => {
  const code = path => read(path).replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
  const feed = code("homepage/lib/SadimHomeFeed.sys.mjs");
  for (const source of [code("homepage/lib/SadimHome.mjs"), feed, code("homepage/lib/SadimHomeRules.mjs")]) {
    assert.doesNotMatch(source, /geolocation|nsIGeolocation|getCurrentPosition|watchPosition|geo\.provider|api\.met\.no|ip-api|ipinfo|ipapi|geoip/i);
  }
  // The feed fetches only the picture (Commons), Nour's news and Nour's /here, and reads the weather plan's URL.
  assert.match(feed, /this\.fetch\(plan\.fetch\)/);
  const prefs = read("settings/prefs.js");
  assert.match(prefs, /^pref\("sadim\.home\.here\.endpoint", "https:\/\/search\.nourengine\.workers\.dev\/api\/v1\/here"\);$/m);
  assert.match(prefs, /^pref\("sadim\.home\.here\.testFile", ""\);$/m);
});

test("the hello says whether the tab is visible, so a preloaded hidden tab never asks for the weather", () => {
  assert.match(page, /visible: document\.visibilityState === "visible"/);
  assert.doesNotMatch(page, /send\(\{ kind: "hello" \}\)/);
  const feed = read("homepage/lib/SadimHomeFeed.sys.mjs");
  assert.match(feed, /s\.weather && visible \? this\.refreshWeather\(s\)/);
  // Private and Tor windows: clock only, nothing fetched.
  assert.match(feed, /permanentPrivateBrowsing/);
  assert.match(feed, /sadim\.tor\.window\.instance/);
  assert.match(read("components/tor/profile/tor-window-prefs.js"), /^user_pref\("sadim\.home\.weather", false\);$/m);
});

test("the hero's head: a greeting by the hour, the dates, the weather and the time; no shade, switches or tint over the picture", () => {
  assert.doesNotMatch(css, /\.sadim-background::(before|after)/);
  assert.doesNotMatch(css + page, /sadim-shade|sadim-switch/);
  for (const part of ["morning", "afternoon", "evening"]) {
    assert.ok(en.has(`sadim-home-greeting-${part}`), part);
  }
  assert.match(page, /el\("div", \{ class: "sadim-widgets" \}, lead, status, ramadan\)/);
  // No link on the head: the city is chosen in the customise panel
  assert.doesNotMatch(page, /sadim-home-weather-change/);
});

test("glass on the picture: the tints the contrast test checks, one blur, a thin light line, no shadow", () => {
  assert.match(css, new RegExp(`--sadim-card-tint: rgb\\(${CARD.color.join(" ")} / ${CARD.alpha}\\);`));
  assert.match(css, new RegExp(`--sadim-card-text-secondary: rgb\\(255 255 255 / ${CARD.secondary}\\);`));
  assert.match(css, /--sadim-glass-edge: rgb\(255 255 255 \/ 0\.22\);/);
  // Glass on every surface on the picture (owner, 2026-12-16): the hero's panel and the customise panel, one blur
  const blurs = [...css.matchAll(/backdrop-filter: ([^;]+);/g)].map(m => m[1]);
  assert.deepEqual(blurs, ["blur(var(--sadim-glass-blur)) saturate(1.4)", "blur(var(--sadim-glass-blur)) saturate(1.4)", "none"]);
  for (const rule of [...css.matchAll(/\{[^{}]*backdrop-filter: blur[^{}]*\}/g)].map(m => m[0])) {
    assert.match(rule, /background(-color)?: var\(--sadim-card-tint\);/);
    assert.match(rule, /(border-color|unfocused-border-color): var\(--sadim-glass-edge\);/);
  }
  // Every glass surface goes flat in high contrast
  assert.match(css, /@media \(forced-colors\)[\s\S]*backdrop-filter: none;/);
  const page = read("homepage/lib/SadimHome.mjs");
  // The head goes into Firefox's search wrapper right before the box, so the two are one panel
  assert.match(page, /inner\.before\(widgets\)/);
  // One control on first sight: the gear
  assert.match(page, /topbar\.append\(gear\)/);
});

test("one panel in Sadim's shapes: the head and the box share its width, radius 8 outside, the box 6 px in, no pill", () => {
  const head = css.slice(css.indexOf(".sadim-widgets {"), css.indexOf(".sadim-widgets p {"));
  assert.match(head, /border-start-start-radius: var\(--sadim-radius\);/);
  assert.match(head, /border-block-end: 0;/);
  assert.match(head, /border: 1px solid var\(--sadim-line\);/);
  assert.match(css, /:is\(\.sadim-widgets, \.search-inner-wrapper\) \{\s*box-sizing: border-box;\s*inline-size: min\(var\(--sadim-search\), 100%\);/);
  assert.match(css, /\.search-inner-wrapper \{\s*block-size: auto;\s*padding: var\(--sadim-inset\);/);
  assert.match(css, /--sadim-inset: 6px;/);
  assert.match(css, /--sadim-radius: 8px;/);
  assert.match(css, /--sadim-search: 600px;/);
  assert.match(css, new RegExp(`--sadim-glass-field: rgb\\(255 255 255 / ${GLASS_FIELD.fill}\\);`));
});

test("the search box: 52 px, Firefox's 6 px radius, focus a 1 px steel line with no ring", () => {
  const content = read("theme/toolkit/themes/shared/sadim/content.css");
  assert.match(content, /--content-search-handoff-ui-border-radius: 6px;/);
  assert.doesNotMatch(content, /--content-search-handoff-ui-border-radius: 26px;/);
  assert.match(content, /:is\(content-search-handoff-ui, \.search-inner-wrapper\) \{\s*block-size: 52px;/);
  assert.match(content, /--content-search-handoff-ui-border-width: 1px;/);
  assert.match(content, /--content-search-handoff-ui-fakefocus-border-color: light-dark\(#3a5a7a, #899caf\);/);
  assert.match(content, /--content-search-handoff-ui-fakefocus-box-shadow-inner: transparent;/);
  assert.match(css, /--content-search-handoff-ui-fakefocus-border-color: #a9b8c6;/);
});

test("the search box is a soft fill with no line at rest; the steel line shows only while focused, 3:1 or more", () => {
  const content = read("theme/toolkit/themes/shared/sadim/content.css");
  // No strong border on anything that highlights, text fields included (owner, 2026-12-16)
  const resting = [...(content + css).matchAll(/--content-search-handoff-ui-unfocused-border-color: ([^;]+);/g)].map(m => m[1]);
  assert.deepEqual([...new Set(resting)], ["transparent"]);
  assert.doesNotMatch(css, /--sadim-glass-field-edge/);
  const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  const [light, dark] = content
    .match(/--content-search-handoff-ui-background-color: light-dark\((#[0-9a-f]{6}), (#[0-9a-f]{6})\);/)
    .slice(1)
    .map(rgb);
  for (const [focus, fill] of [
    ["#3a5a7a", light],
    ["#899caf", dark],
  ]) {
    assert.ok(contrast(rgb(focus), fill) >= 3);
  }
});

test("the new tab's wordmark shows in both languages, plain: Sadim and «سديم» in the mark's one colour, never hidden", () => {
  const content = read("theme/toolkit/themes/shared/sadim/content.css");
  assert.match(content, /\.logo-and-wordmark \.wordmark::before \{\s*content: "Sadim";\s*color: var\(--newtab-wordmark-color\);/);
  assert.match(content, /:root:lang\(ar\) body\.activity-stream \.logo-and-wordmark \.wordmark::before \{\s*content: "سديم";/);
  assert.match(content, /--newtab-wordmark-color: light-dark\(#000000, #ffffff\);/);
  assert.doesNotMatch(content, /activity-stream[^{]*\.wordmark \{\s*display: none;/);
});

test("the private window's page has the plain mark and no wordmark (docs/design/IDENTITY.md row I30)", () => {
  const content = read("theme/toolkit/themes/shared/sadim/content.css");
  assert.match(content, /:root\.private \.logo-and-wordmark \.wordmark \{\s*display: none;/);
  const hidden = [...content.matchAll(/([^{}]*)\.wordmark \{\s*display: none;/g)].map((m) => m[1].trim());
  assert.deepEqual(hidden, [":root.private .logo-and-wordmark"]);
});

test("the Arabic search box says «ابحث في نور أو أدخل عنوانًا»", () => {
  const ftl = read("l10n/ar/browser/browser/newtab/newtab.ftl");
  assert.match(ftl, /^newtab-search-box-handoff-text = ابحث في \{ \$engine \} أو أدخل عنوانًا$/m);
  assert.match(ftl, /^    \.placeholder = ابحث في \{ \$engine \} أو أدخل عنوانًا$/m);
  assert.doesNotMatch(ftl, /ابحث بـ/);
});

test("Shortcuts and News switch on from the customise panel, not from the page", () => {
  const page = read("homepage/lib/SadimHome.mjs");
  assert.match(page, /toggle\("sadim-toggle-shortcuts"/);
  assert.match(page, /toggle\("sadim-toggle-news"/);
  assert.match(page, /const news = el\("section", \{ class: "sadim-news", id: "sadim-news" \}\);/);
  assert.doesNotMatch(page, /aria-pressed/);
});

test("the design system: sizes and spaces from the tokens on a 4 px grid, one type scale, no pills", () => {
  const tokens = css.slice(0, css.indexOf("/* The plain page"));
  for (const [, name, value] of tokens.matchAll(/--sadim-(space-\d+|type-[a-z-]+|radius[a-z-]*|icon|control): (\d+)px;/g)) {
    // Font sizes follow the scale; every line height, space and size sits on the grid
    if (!/^type-[a-z]+$/.test(name)) {
      assert.equal(Number(value) % 4, 0, name);
    }
  }
  const rules = css.slice(css.indexOf("/* The plain page"));
  // Outside the tokens, no font size, line height, gap, margin or padding is a raw length
  assert.doesNotMatch(rules, /(font-size|line-height|gap|margin[a-z-]*|padding[a-z-]*):[^;]*\d(px|rem|em)\b/);
  assert.doesNotMatch(css, /border-radius:\s*(999|100)\d*px/);
});
