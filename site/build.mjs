// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// Builds Sadim's website into site/dist/ for Workers static assets
// (worker/wrangler.toml), to docs/DESIGN.md, Website. Node 24, no packages.
//
//   node site/build.mjs [out-dir]
//
// Pages, in Arabic and English: the landing page, Download (from
// updates/channels.json), the update log with one page per
// site/releases/<version>.json, SShield, Privacy and About; the bilingual
// 404; and /, /download/ and /update-log/[<version>/], which pick a language.
// Asset names carry a hash of their bytes, so they can be cached for a year.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { currentRelease, downloadsByPlatform } from "./lib/downloads.mjs";
import { LANGS } from "./lib/html.mjs";
import {
  aboutPage,
  downloadPage,
  homePage,
  logPage,
  notFoundPage,
  privacyPage,
  releasePage,
  routePage,
  SHOTS,
  shieldPage,
} from "./lib/pages.mjs";
import { loadReleases } from "./lib/releases.mjs";

const SITE_DIR = dirname(fileURLToPath(import.meta.url));
const REPO = dirname(SITE_DIR);
const FONTS = join(REPO, "theme/toolkit/themes/shared/sadim/fonts");

// The faces and ranges of theme/toolkit/themes/shared/sadim/tokens.css.
const LATIN = "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD";
const LATIN_EXT = "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF";
const ARABIC = "U+0600-06FF, U+0750-077F, U+0870-08FF, U+FB50-FDFF, U+FE70-FEFC";
// IBM Plex Sans Arabic's letters are 0.77 of Sora's x-height; 130% evens them (tokens.css).
const ARABIC_METRICS = "size-adjust: 130%; ascent-override: 75%; descent-override: 22%; line-gap-override: 0%;";
// Two weights only (docs/DESIGN.md, Website). font-display: optional with a
// preload of the page's main faces: a face that is late is skipped for that
// view instead of swapping in and moving the text.
const FACES = [
  ...[400, 600].flatMap((w) => [
    { family: "Sora", weight: w === 600 ? "600 700" : w, file: `sora-latin-${w}-normal.woff2`, range: LATIN },
    { family: "Sora", weight: w === 600 ? "600 700" : w, file: `sora-latin-ext-${w}-normal.woff2`, range: LATIN_EXT },
    { family: "IBM Plex Sans Arabic", weight: w === 600 ? "600 700" : w, file: `ibm-plex-sans-arabic-arabic-${w}-normal.woff2`, range: ARABIC, extra: ARABIC_METRICS },
  ]),
];
const PRELOAD = {
  ar: ["ibm-plex-sans-arabic-arabic-400-normal.woff2", "ibm-plex-sans-arabic-arabic-600-normal.woff2", "sora-latin-400-normal.woff2"],
  en: ["sora-latin-400-normal.woff2", "sora-latin-600-normal.woff2"],
};
// Saqr Icons the pages inline (scripts/sync-icons.mjs, SITE_ICONS).
const ICONS = ["arrow-right", "check", "download"];
const LICENCES = ["Sora-OFL.txt", "IBMPlexSansArabic-OFL.txt"];

const HEADERS = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/assets/*
  Cache-Control: public, max-age=31536000, immutable
`;

function hashed(name, bytes) {
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 10);
  const dot = name.lastIndexOf(".");
  return `${name.slice(0, dot)}.${hash}${name.slice(dot)}`;
}

function write(out, path, content) {
  const file = join(out, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, content);
}

// Copies one asset under /assets/ with a hashed name; returns its address.
function asset(out, name, bytes) {
  const file = hashed(name, bytes);
  write(out, `assets/${file}`, bytes);
  return `/assets/${file}`;
}

function buildAssets(out) {
  const mark = asset(out, "sadim-mark-white.svg", readFileSync(join(REPO, "brand/sadim/sadim-mark-white.svg")));
  const icon = asset(out, "sadim-tile-small.svg", readFileSync(join(REPO, "brand/sadim/sadim-tile-small.svg")));
  const urls = {};
  const faces = FACES.map((face) => {
    const url = asset(out, `fonts/${face.file}`, readFileSync(join(FONTS, face.file)));
    urls[face.file] = url;
    const extra = face.extra ? `\n  ${face.extra}` : "";
    return `@font-face {\n  font-family: "${face.family}";\n  font-weight: ${face.weight};\n  font-display: optional;\n  src: url("${url}") format("woff2");\n  unicode-range: ${face.range};${extra}\n}`;
  });
  const preload = Object.fromEntries(
    Object.entries(PRELOAD).map(([lang, files]) => [
      lang,
      files.map((f) => `<link rel="preload" href="${urls[f]}" as="font" type="font/woff2" crossorigin>\n`).join(""),
    ]),
  );
  // Inlined, so an icon costs no request; aria-hidden, since every icon sits
  // beside its words.
  const icons = Object.fromEntries(
    ICONS.map((name) => {
      const svg = readFileSync(join(SITE_DIR, "assets/icons", `${name}.svg`), "utf8");
      const tag = svg.slice(svg.indexOf("<svg"));
      return [name, tag.trim().replace("<svg ", '<svg aria-hidden="true" focusable="false" ')];
    }),
  );
  const shots = {};
  for (const name of Object.keys(SHOTS)) {
    for (const lang of LANGS) {
      const file = (size) => `shots/${name}-${lang}${size ? `-${size}` : ""}.webp`;
      const big = SHOTS[name].small ? file(SHOTS[name].width) : file();
      shots[`${name}-${lang}`] = {
        src: asset(out, big, readFileSync(join(SITE_DIR, "assets", big))),
        small: SHOTS[name].small ? asset(out, file(SHOTS[name].small), readFileSync(join(SITE_DIR, "assets", file(SHOTS[name].small)))) : null,
      };
    }
  }
  for (const licence of LICENCES) write(out, `assets/fonts/${licence}`, readFileSync(join(FONTS, licence)));
  const css = readFileSync(join(SITE_DIR, "assets/site.css"), "utf8").replace('url("sadim-mark-white.svg")', `url("${mark}")`);
  if (!css.includes(mark)) throw new Error("site.css no longer masks sadim-mark-white.svg");
  return {
    icon,
    icons,
    shots,
    preload,
    css: asset(out, "site.css", `${faces.join("\n")}\n\n${css}`),
    js: asset(out, "site.js", readFileSync(join(SITE_DIR, "assets/site.js"))),
    route: asset(out, "route.js", readFileSync(join(SITE_DIR, "assets/route.js"))),
  };
}

export function buildSite({
  out = join(SITE_DIR, "dist"),
  channels = JSON.parse(readFileSync(join(REPO, "updates/channels.json"), "utf8")),
  releases = loadReleases(join(SITE_DIR, "releases")),
} = {}) {
  rmSync(out, { recursive: true, force: true });
  const assets = buildAssets(out);
  const downloads = downloadsByPlatform(channels);
  const current = currentRelease(downloads);
  for (const lang of LANGS) {
    write(out, `${lang}/index.html`, homePage(lang, { downloads, current, releases, assets }));
    write(out, `${lang}/download/index.html`, downloadPage(lang, { downloads, assets }));
    write(out, `${lang}/update-log/index.html`, logPage(lang, { releases, assets }));
    for (const release of releases) {
      write(out, `${lang}/update-log/${release.version}/index.html`, releasePage(lang, { release, assets }));
    }
    write(out, `${lang}/shield/index.html`, shieldPage(lang, { assets }));
    write(out, `${lang}/privacy/index.html`, privacyPage(lang, { assets }));
    write(out, `${lang}/about/index.html`, aboutPage(lang, { assets }));
  }
  write(out, "index.html", routePage("home", { releases, assets }));
  write(out, "download/index.html", routePage("download", { releases, assets }));
  write(out, "update-log/index.html", routePage("update-log", { releases, assets }));
  // The address in each update's details and the page Firefox opens after it
  // (release.yml): /update-log/<version>/, without a language.
  for (const release of releases) {
    write(out, `update-log/${release.version}/index.html`, routePage("update-log", { releases, assets, version: release.version }));
  }
  write(out, "404.html", notFoundPage({ assets }));
  write(out, "_headers", HEADERS);
  write(out, "robots.txt", "User-agent: *\nAllow: /\n");
  return out;
}

if (process.argv[1] && basename(process.argv[1]) === "build.mjs") {
  const out = buildSite(process.argv[2] ? { out: process.argv[2] } : {});
  console.log(`Built ${out}`);
}
