// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// Run: node --test site/tests/*.test.mjs (Node 24, no packages).
import assert from "node:assert/strict";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { buildSite } from "../build.mjs";
import { COPY } from "../lib/copy.mjs";
import { currentRelease, downloadsByPlatform } from "../lib/downloads.mjs";
import { esc, fill } from "../lib/html.mjs";
import { compareReleases, compareVersions, loadReleases, validateRelease } from "../lib/releases.mjs";
import { pickLang, routeTarget } from "../assets/route.js";
import { firstPlatform, platformOf } from "../assets/site.js";

const SITE = fileURLToPath(new URL("..", import.meta.url));
const REPO = join(SITE, "..");
const tmp = mkdtempSync(join(tmpdir(), "sadim-site-"));
after(() => rmSync(tmp, { recursive: true, force: true }));

const CHANNELS = JSON.parse(readFileSync(join(REPO, "updates/channels.json"), "utf8"));
const RELEASES = loadReleases(join(SITE, "releases"));
const LANG_PAGES = ["", "download/", "update-log/", "shield/", "privacy/", "about/"];

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

function build(name, options = {}) {
  const out = buildSite({ out: join(tmp, name), ...options });
  const read = (path) => readFileSync(join(out, path), "utf8");
  return { out, read, list: files(out).map((f) => relative(out, f)) };
}

const download = (name, size = 98_000_000) => ({
  name,
  url: `https://github.com/SaqrCorp/SadimBrowser/releases/download/v153.10.0.1/${name}`,
  size,
  sha256: "ab".repeat(32),
});

// channels.json with current versions: { release: { windows: [version, files], linux: … }, beta: … }.
function withChannels(byChannel) {
  const config = structuredClone(CHANNELS);
  const targets = { windows: "WINNT_x86_64-msvc-x64", linux: "Linux_x86_64-gcc3" };
  for (const [channel, platforms] of Object.entries(byChannel)) {
    config.channels[channel] = { halt: false, targets: {} };
    for (const [platform, [displayVersion, downloads]] of Object.entries(platforms)) {
      config.channels[channel].targets[targets[platform]] = { current: { displayVersion, downloads }, previous: null };
    }
  }
  return config;
}

const WINDOWS = [
  download("sadim-153.10.0.1.en-US.win64.installer.exe"),
  download("sadim-153.10.0.1.en-US.win64.zip", 120_000_000),
  download("sadim-153.10.0.1.ar.win64.installer.exe"),
];
const LINUX = [download("sadim-153.10.0.1.en-US.linux-x86_64.tar.xz")];

const release = (overrides = {}) => ({
  version: "153.10.0.1",
  esr: "153.10.0",
  draft: false,
  date: "2027-01-12",
  advisory: "https://www.mozilla.org/en-US/security/advisories/mfsa2027-03/",
  summary: { ar: "ملخص", en: "Summary" },
  steps: [
    { title: { ar: "أ", en: "A" }, body: { ar: "نص", en: "Text" }, where: { ar: "هنا", en: "Here" } },
    { title: { ar: "ب", en: "B" }, body: { ar: "نص", en: "Text" }, where: { ar: "هنا", en: "Here" } },
  ],
  changes: { new: [{ ar: "جديد", en: "New thing" }], fixed: [{ ar: "إصلاح", en: "A fix" }] },
  ...overrides,
});

test("both languages have the same strings and placeholders", () => {
  const shape = (value) =>
    Array.isArray(value)
      ? value.map(shape)
      : value && typeof value === "object"
        ? Object.fromEntries(Object.keys(value).sort().map((k) => [k, shape(value[k])]))
        : typeof value;
  assert.deepEqual(shape(COPY.ar), shape(COPY.en));
  for (const [key, value] of Object.entries(COPY.en)) {
    const placeholders = (s) => JSON.stringify(s).match(/\{\w+\}/g)?.sort() ?? [];
    assert.deepEqual(placeholders(COPY.ar[key]), placeholders(value), key);
  }
});

test("every page exists in Arabic and English with its language, direction and current link", () => {
  const site = build("pages");
  for (const lang of ["ar", "en"]) {
    for (const path of [...LANG_PAGES, ...RELEASES.map((r) => `update-log/${r.version}/`)]) {
      const html = site.read(`${lang}/${path}index.html`);
      const page = `${lang}/${path}`;
      assert.match(html, new RegExp(`<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">`), page);
      assert.ok(html.includes(`<link rel="canonical" href="https://sadimbrowser.sqr.workers.dev/${lang}/${path}">`), page);
      for (const l of ["ar", "en"]) {
        assert.ok(html.includes(`hreflang="${l}" href="https://sadimbrowser.sqr.workers.dev/${l}/${path}"`), page);
      }
      assert.ok(html.includes(`<a class="lang" href="/${lang === "ar" ? "en" : "ar"}/${path}"`), page);
      assert.equal([...html.matchAll(/<h1\b/g)].length, 1, page);
      assert.match(html, /<main id="main" tabindex="-1">/, page);
    }
    assert.match(site.read(`${lang}/download/index.html`), /aria-current="page">[^<]+<\/a>/);
    assert.doesNotMatch(site.read(`${lang}/index.html`), /aria-current/);
  }
  for (const path of ["404.html", "_headers", "robots.txt", "index.html", "download/index.html", "update-log/index.html"]) {
    assert.ok(site.list.includes(path), path);
  }
});

test("the site loads nothing from another origin and has no inline script or style", () => {
  const site = build("origin");
  for (const path of site.list.filter((p) => p.endsWith(".html"))) {
    const html = site.read(path);
    assert.doesNotMatch(html, /<script(?![^>]*\ssrc="\/assets\/)/, path);
    assert.doesNotMatch(html, /\sstyle=|<style|\son[a-z]+=/, path);
    for (const [tag] of html.matchAll(/<(?:script|img|link)\b[^>]*>/g)) {
      if (/rel="(?:alternate|canonical)"/.test(tag)) continue;
      assert.doesNotMatch(tag, /(?:src|href|srcset)="(?:https?:)?\/\//, `${path}: ${tag}`);
    }
  }
  assert.match(site.read("_headers"), /Content-Security-Policy: default-src 'none'; script-src 'self'/);
});

test("assets are named by their hash, every reference resolves and pictures have their size", () => {
  const site = build("assets");
  const css = site.list.find((p) => /^assets\/site\.[0-9a-f]{10}\.css$/.test(p));
  assert.ok(css);
  const styles = site.read(css);
  for (const [, url] of styles.matchAll(/url\("([^"]+)"\)/g)) assert.ok(site.list.includes(url.slice(1)), url);
  assert.equal([...styles.matchAll(/@font-face \{/g)].length, 6);
  assert.equal([...styles.matchAll(/font-display: optional/g)].length, 6);
  assert.match(styles, /IBM Plex Sans Arabic[^}]*size-adjust: 130%/);
  for (const path of site.list.filter((p) => p.endsWith(".html"))) {
    const html = site.read(path);
    for (const [, url] of html.matchAll(/(?:src|href)="(\/assets\/[^"]+)"/g)) {
      assert.ok(site.list.includes(url.slice(1)), `${path}: ${url}`);
    }
    for (const [, list] of html.matchAll(/srcset="([^"]+)"/g)) {
      for (const entry of list.split(",")) assert.ok(site.list.includes(entry.trim().split(" ")[0].slice(1)), `${path}: ${entry}`);
    }
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
      assert.match(img, /width="\d+" height="\d+"/, `${path}: ${img}`);
      assert.match(img, /alt="[^"]+"/, `${path}: ${img}`);
    }
  }
  // The first picture loads at once; the rest wait until they are near.
  const home = site.read("ar/index.html");
  assert.match(home, /<img src="\/assets\/shots\/page-ar-1440\.[0-9a-f]{10}\.webp"[^>]*fetchpriority="high"/);
  assert.equal([...home.matchAll(/loading="lazy"/g)].length, 2);
  assert.ok(site.list.includes("assets/fonts/Sora-OFL.txt"));
  assert.ok(site.list.includes("assets/fonts/IBMPlexSansArabic-OFL.txt"));
});

test("icons are Saqr Icons, inlined and hidden from screen readers", () => {
  const site = build("icons");
  const html = site.read("en/index.html");
  const icons = [...html.matchAll(/<svg\b[^>]*>/g)].map(([tag]) => tag);
  assert.ok(icons.length > 5);
  for (const tag of icons) {
    assert.match(tag, /aria-hidden="true"/);
    assert.match(tag, /stroke-width="1\.75"/);
    assert.match(tag, /stroke-linecap="square"/);
  }
  for (const name of ["arrow-right", "download"]) {
    assert.match(readFileSync(join(SITE, `assets/icons/${name}.svg`), "utf8"), /Saqr Icons "/);
  }
});

test("no Saqr Tech colour, dash, hype word or other browser's name in what the site serves", () => {
  const site = build("words");
  const served = site.list.filter((p) => /\.(html|css|js)$/.test(p)).map((p) => [p, site.read(p)]);
  for (const [path, body] of served) {
    assert.doesNotMatch(body, /daa842|c0902f|8a6420|14171d|535b68/i, path);
    assert.doesNotMatch(body, /[\u2013\u2014]/, path);
    assert.doesNotMatch(body, /\b(revolutionary|world-class|next-generation|game-changing|blazing|seamless)\b/i, path);
    assert.doesNotMatch(body, /\b(Chrome|Edge|Brave|Opera|Vivaldi|Safari|Arc|DuckDuckGo)\b/, path);
    const code = body.replace(/\/\*[\s\S]*?\*\//g, "");
    assert.doesNotMatch(code, /gradient|box-shadow|text-shadow|border-radius: (?!2px|var\(--radius\))/, path);
  }
});

test("before a release the site says so and offers no file", () => {
  const site = build("none", { channels: CHANNELS });
  for (const lang of ["ar", "en"]) {
    const home = site.read(`${lang}/index.html`);
    assert.ok(home.includes(esc(COPY[lang].notReleasedShort)));
    const page = site.read(`${lang}/download/index.html`);
    assert.doesNotMatch(page, /\.exe"|\.tar\.xz"|\.zip"/);
    // Release and beta say they are empty, on both systems; dev links its GitHub release.
    assert.equal(page.split(esc(COPY[lang].channelEmpty)).length - 1, 4);
    assert.equal([...page.matchAll(/href="https:\/\/github\.com\/SaqrCorp\/SadimBrowser\/releases\/tag\/dev"/g)].length, 2);
  }
});

test("the download page lists each channel's files with size and checksum, the page's language first", () => {
  const channels = withChannels({
    release: { windows: ["153.10.0.1", WINDOWS], linux: ["153.10.0.1", LINUX] },
    beta: { windows: ["153.11.0.1b1", WINDOWS] },
  });
  const site = build("release", { channels });
  const ar = site.read("ar/download/index.html");
  const en = site.read("en/download/index.html");
  // The release's main button is the installer in the page's language.
  assert.match(ar, /<a class="button" href="[^"]+\.ar\.win64\.installer\.exe">/);
  assert.match(en, /<a class="button" href="[^"]+\.en-US\.win64\.installer\.exe">/);
  assert.match(en, /<a class="button" href="[^"]+\.linux-x86_64\.tar\.xz">/);
  assert.ok(en.indexOf(".en-US.win64.installer.exe") < en.indexOf(".ar.win64.installer.exe"));
  assert.ok(en.indexOf(".ar.win64.installer.exe") < en.indexOf(".win64.zip"));
  assert.match(en, /98\.0 MB/);
  assert.ok(ar.includes("\u2066120.0\u2069 م.ب"));
  assert.ok(ar.includes("نزّل لويندوز</a> <span class=\"muted\">المثبّت بالعربية، \u206698.0\u2069 م.ب</span>"));
  // Every file has its checksum: 3 + 1 for release, 3 for beta.
  assert.equal([...en.matchAll(/<code dir="ltr">(ab){32}<\/code>/g)].length, 7);
  assert.ok(en.includes(fill(COPY.en.version, { version: "153.11.0.1b1" })));
  assert.ok(en.includes(esc(COPY.en.unsigned)));
  assert.equal(en.split(esc(COPY.en.channelEmpty)).length - 1, 1);
  // The home page links the current release's notes and no longer says there is none.
  const home = site.read("en/index.html");
  assert.ok(home.includes(`href="/en/update-log/153.10.0.1/"`));
  assert.ok(!home.includes(esc(COPY.en.notReleasedShort)));
});

test("a download with a name the page cannot label stops the build", () => {
  const bad = withChannels({ release: { windows: ["153.10.0.1", [download("sadim.msi")]] } });
  assert.throws(() => downloadsByPlatform(bad), /no label for the download sadim\.msi/);
  assert.deepEqual(downloadsByPlatform({ channels: {} }), { windows: {}, linux: {} });
});

test("the current release is the newest by version, not by spelling", () => {
  const byPlatform = { windows: { release: { version: "153.9.0.2" } }, linux: { release: { version: "153.10.0.1" } } };
  assert.equal(currentRelease(byPlatform), "153.10.0.1");
  assert.equal(currentRelease({ windows: {}, linux: {} }), null);
  assert.deepEqual(["153.9.0.1", "153.9.0.1b2", "153.10.0.1", "153.9.0.2"].sort(compareVersions), [
    "153.10.0.1",
    "153.9.0.2",
    "153.9.0.1",
    "153.9.0.1b2",
  ]);
});

test("the update log lists versions newest first and each version pages its steps", () => {
  const releases = [release(), release({ version: "153.9.0.2", esr: "153.9.0", date: "2026-12-20", changes: undefined }), release({ version: "153.10.0.1b1", draft: false })]
    .map((r) => validateRelease(r))
    .sort(compareReleases);
  const site = build("log", { releases });
  const log = site.read("en/update-log/index.html");
  assert.ok(log.indexOf(">153.10.0.1<") < log.indexOf(">153.10.0.1b1<"));
  assert.ok(log.indexOf(">153.10.0.1b1<") < log.indexOf(">153.9.0.2<"));
  assert.ok(log.includes(esc(COPY.en.channelName.beta)));
  assert.ok(!log.includes(esc(COPY.en.logEmpty)));
  const page = site.read("ar/update-log/153.10.0.1/index.html");
  assert.equal([...page.matchAll(/<li class="step" id="step-\d">/g)].length, 2);
  assert.match(page, /data-step-of="الخطوة \{n\} من \{total\}"/);
  assert.match(page, /<div class="controls" hidden>/);
  assert.match(page, /href="https:\/\/www\.mozilla\.org\/en-US\/security\/advisories\/mfsa2027-03\/"/);
  assert.ok(page.includes(esc(COPY.ar.groups.new)) && page.includes(esc(COPY.ar.groups.fixed)));
  assert.ok(!page.includes(`>${esc(COPY.ar.groups.changed)}<`));
  // The version keeps its order in a right-to-left heading.
  assert.match(page, /<bdi dir="ltr">153\.10\.0\.1<\/bdi><\/h1>/);
  assert.match(page, /<script type="module" src="\/assets\/site\.[0-9a-f]{10}\.js"><\/script>/);
  assert.ok(site.list.includes("update-log/153.10.0.1b1/index.html"));
});

test("a planned version says it is not released and has no security section", () => {
  const site = build("draft");
  const page = site.read("en/update-log/153.9.0.1/index.html");
  assert.ok(page.includes(esc(COPY.en.draftNotice)));
  assert.ok(page.includes(esc(COPY.en.planned)));
  assert.doesNotMatch(page, new RegExp(esc(COPY.en.securityTitle)));
  assert.ok(site.read("en/update-log/index.html").includes(esc(COPY.en.logEmpty)));
});

test("release notes are checked before anything is built", () => {
  assert.doesNotThrow(() => validateRelease(release()));
  assert.equal(validateRelease(release()).channel, "release");
  assert.equal(validateRelease(release({ version: "153.10.0.1b2" })).channel, "beta");
  const bad = [
    [{ version: "153.10.0" }, /version/],
    [{ version: "153.10.0-1" }, /version/],
    [{ version: "153.10.0.1a1" }, /version/],
    [{ esr: "153.9.0" }, /esr must be 153\.10\.0/],
    [{ draft: "no" }, /draft/],
    [{ date: null }, /date/],
    [{ draft: true }, /date/],
    [{ advisory: "https://example.org/" }, /advisory/],
    [{ advisory: null }, /security advisory/],
    [{ summary: { en: "only English" } }, /summary: needs ar/],
    [{ steps: [] }, /steps must be a list of 1 to 3/],
    [{ steps: Array(4).fill(release().steps[0]) }, /steps must be a list of 1 to 3/],
    [{ steps: [{ title: { ar: "أ", en: "A" }, body: { ar: " ", en: "B" }, where: { ar: "هنا", en: "Here" } }] }, /steps\[0\]\.body: needs ar/],
    [{ changes: { removed: [{ ar: "أ", en: "A" }] } }, /changes\.removed is not one of/],
    [{ changes: { new: [] } }, /changes\.new must be a list/],
    [{ changes: { new: [{ en: "A" }] } }, /changes\.new\[0\]: needs ar/],
  ];
  for (const [overrides, message] of bad) assert.throws(() => validateRelease(release(overrides)), message);
});

test("the committed release notes are valid and named for their version", () => {
  assert.ok(RELEASES.length >= 1);
  for (const r of RELEASES) assert.ok(r.steps.length > 0);
});

test("addresses without a language are static pages that route in the browser", () => {
  const site = build("route");
  const versions = RELEASES.map((r) => r.version).join(" ");
  const pages = {
    "index.html": [/data-route="home">/, /href="\/ar\/"[\s\S]*href="\/en\/"/],
    "download/index.html": [/data-route="download">/, /href="\/ar\/download\/"[\s\S]*href="\/en\/download\/"/],
    "update-log/index.html": [new RegExp(`data-route="update-log" data-releases="${versions.replaceAll(".", "\\.")}">`), /href="\/ar\/update-log\/"[\s\S]*href="\/en\/update-log\/"/],
  };
  const [first] = RELEASES;
  pages[`update-log/${first.version}/index.html`] = [
    new RegExp(`data-version="${first.version.replaceAll(".", "\\.")}">`),
    new RegExp(`href="/en/update-log/${first.version.replaceAll(".", "\\.")}/"`),
  ];
  for (const [path, patterns] of Object.entries(pages)) {
    const html = site.read(path);
    assert.match(html, /<html lang="ar" dir="rtl"/, path);
    assert.match(html, /<script type="module" src="\/assets\/route\.[0-9a-f]{10}\.js"><\/script>/, path);
    assert.match(html, /<meta name="robots" content="noindex">/, path);
    for (const pattern of patterns) assert.match(html, pattern, path);
  }
});

test("language: ?lang= wins, then the browser's languages in order, then English", () => {
  const p = (q) => new URLSearchParams(q);
  assert.equal(pickLang(p("lang=ar"), ["en"]), "ar");
  assert.equal(pickLang(p("lang=ar-EG"), []), "ar");
  assert.equal(pickLang(p("lang=de"), ["ar-SA", "en"]), "ar");
  assert.equal(pickLang(p(""), ["fr-FR", "fr", "ar", "en"]), "ar");
  assert.equal(pickLang(p(""), ["fr", "de"]), "en");
  assert.equal(pickLang(p(""), []), "en");
});

test("the addresses the updater opens go to that version's page, else to the list", () => {
  const releases = ["153.9.0.1", "153.10.0.1", "153.10.0.2b1"];
  const cases = [
    ["?lang=ar&from=153.9.0.1&to=153.10.0.1", "", "/ar/update-log/153.10.0.1/?from=153.9.0.1"],
    ["?to=153.10.0.1", "", "/en/update-log/153.10.0.1/"],
    ["?lang=en&from=153.9.0esr", "153.10.0.1", "/en/update-log/153.10.0.1/?from=153.9.0esr"],
    ["?lang=ar&from=153.10.0.1", "153.10.0.2b1", "/ar/update-log/153.10.0.2b1/?from=153.10.0.1"],
    ["?lang=en&from=153.9.0.1&to=153.11.0.1", "", "/en/update-log/?from=153.9.0.1"],
    ["?lang=en&from=%OLD_VERSION%", "153.10.0.1", "/en/update-log/153.10.0.1/"],
    ["?lang=en&from=153.9.0.1&to=../../etc", "", "/en/update-log/?from=153.9.0.1"],
    ["?lang=en&from=1%22onload&to=153.10.0", "", "/en/update-log/"],
    ["?lang=en&from=//evil.example&to=//evil.example", "", "/en/update-log/"],
  ];
  for (const [search, version, target] of cases) {
    assert.equal(routeTarget("update-log", search, ["en"], releases, version), target, `${version} ${search}`);
  }
  assert.equal(routeTarget("home", "?lang=ar-EG", ["en"], releases), "/ar/");
  assert.equal(routeTarget("home", "", ["ar"], releases), "/ar/");
  // Firefox's manual update address: app.update.url.manual, ?lang=%LOCALE%.
  assert.equal(routeTarget("download", "?lang=ar", ["en"], releases), "/ar/download/");
  assert.equal(routeTarget("download", "?lang=fr", ["fr"], releases), "/en/download/");
});

test("the download page names the reader's system from what the browser reports", () => {
  const cases = [
    ["Win32", "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:153.0) Gecko/20100101 Firefox/153.0", "windows"],
    ["Windows", "", "windows"],
    ["Linux x86_64", "Mozilla/5.0 (X11; Linux x86_64; rv:153.0) Gecko/20100101 Firefox/153.0", "linux"],
    ["Linux armv8l", "Mozilla/5.0 (Android 14; Mobile; rv:153.0) Gecko/153.0 Firefox/153.0", "phone"],
    ["Linux armv81", "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Mobile Safari/537.36", "phone"],
    ["MacIntel", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:153.0) Gecko/20100101 Firefox/153.0", "other"],
    ["Darwin", "", "other"],
    ["iPhone", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)", "phone"],
    ["", "Mozilla/5.0 (X11; CrOS x86_64 16000.0.0)", "other"],
    [undefined, undefined, "other"],
  ];
  for (const [platform, ua, key] of cases) assert.equal(platformOf(platform, ua), key, `${platform} ${ua}`);
  // The section shown first: the address's, else the reader's system, else both (null).
  const keys = ["windows", "linux"];
  assert.equal(firstPlatform("#linux", "windows", keys), "linux");
  assert.equal(firstPlatform("", "linux", keys), "linux");
  assert.equal(firstPlatform("#verify", "windows", keys), "windows");
  assert.equal(firstPlatform("", "phone", keys), null);
  assert.equal(firstPlatform("", "other", keys), null);
});

test("the download page's switch: links without script, one section per system, a check mark for the pressed one", () => {
  const site = build("switch");
  for (const lang of ["ar", "en"]) {
    const html = site.read(`${lang}/download/index.html`);
    const t = COPY[lang];
    assert.match(html, new RegExp(`<div class="switch" role="group" aria-label="${t.platformsLabel}">`));
    for (const key of ["windows", "linux"]) {
      assert.match(html, new RegExp(`<a href="#${key}" data-platform="${key}"><span class="pressed-mark"><svg aria-hidden="true"`));
      assert.match(html, new RegExp(`<section class="wrap section platform" id="${key}" data-platform-section `));
    }
    for (const key of ["windows", "linux", "phone", "other"]) assert.ok(html.includes(`data-${key}="${esc(t.detected[key])}"`), key);
  }
  const css = readFileSync(join(SITE, "assets/site.css"), "utf8");
  assert.match(css, /\.switch \[aria-pressed="true"\] \.pressed-mark \{\s*display: inline-flex;/);
});

test("before the first release the hero offers no download and names the planned version as planned", () => {
  const site = build("hero");
  for (const lang of ["ar", "en"]) {
    const t = COPY[lang];
    const hero = site.read(`${lang}/index.html`).match(/<section class="wrap hero">([\s\S]*?)<\/section>/)[1];
    assert.doesNotMatch(hero, /\/download\//);
    assert.ok(hero.includes(`<a class="button" href="/${lang}/update-log/">${esc(t.followCta)}`));
    const planned = RELEASES.find((r) => r.draft)?.version;
    if (planned) assert.ok(hero.includes(esc(fill(t.upcomingLink, { version: planned }))));
    assert.ok(!hero.includes(esc(fill(t.whatsNewLink, { version: planned ?? "" }))));
  }
});

test("the feature is called SShield in both languages, isolated and untranslated in Arabic", () => {
  const site = build("sshield");
  assert.equal(COPY.en.nav.shield, "SShield");
  assert.equal(COPY.en.shieldTitle, "SShield");
  assert.equal(COPY.ar.nav.shield, "\u2066SShield\u2069");
  assert.equal(COPY.ar.shieldTitle, "\u2066SShield\u2069");
  for (const lang of ["ar", "en"]) {
    const t = COPY[lang];
    for (const key of ["shieldLead", "protectTitle", "protectLink"]) assert.match(t[key], /SShield/, `${lang} ${key}`);
    assert.doesNotMatch(JSON.stringify([t.nav, t.shieldTitle, t.protectTitle, t.protectLink]), /Protection|الحماية|Sadim Shield/);
    assert.match(site.read(`${lang}/shield/index.html`), /<title>[^<]*SShield[^<]*<\/title>/);
  }
});

test("fill refuses a missing value", () => {
  assert.equal(fill("{a} and {b}", { a: 1, b: 2 }), "1 and 2");
  assert.throws(() => fill("{a}", {}), /no value for \{a\}/);
});
