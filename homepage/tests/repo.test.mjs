/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// The pieces agree: every string the page asks for exists in English and Arabic, the defaults in settings/prefs.js
// match the rules, every icon the page uses is in lib/icons/, and nothing on the page animates on load.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { SCRIM, SETTINGS } from "../lib/SadimHomeRules.mjs";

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
  // By default the Sadim mark shows above the search box, and nothing shows under it: the shortcuts are off.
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

test("no animation except the panel's 150 ms opening, and none with reduced motion", () => {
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

test("the style sheet's tint is the one the contrast test checks", () => {
  assert.match(css, new RegExp(`--sadim-tint: rgb\\(${SCRIM.color.join(" ")} / ${SCRIM.alpha}\\);`));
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
