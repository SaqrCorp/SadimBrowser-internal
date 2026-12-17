/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Captures the shipped new tab (homepage/lib/) in index.html's stand-in at 1366x768 and checks its contrast over the
// picture with the mockups' check-contrast.mjs. Run from a folder where playwright@1.61.1 is installed (it is not a
// dependency of this repository):
//   node <repo>/homepage/tests/preview/render.mjs <outdir> [en-light,ar-dark,...] [default,sample,total,full]
// Writes <outdir>/<state>-<lang>-<theme>.png, prints each page's lowest contrast and the cards' sizes, and exits 1 when
// a text run is below AA. Not a build: README.md lists what the stand-in leaves out.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { measure, report } from "../../../docs/design/mockups/tools/check-contrast.mjs";

const { chromium } = createRequire(resolve(process.cwd(), "noop.js"))("playwright");
const repo = fileURLToPath(new URL("../../../", import.meta.url));
const [out = ".", variantList = "en-light,ar-dark", stateList = "default,sample,total,full"] = process.argv.slice(2);

// The chrome:// addresses scripts/apply.sh and the patches give these files, mapped back to the repository
const CHROME = [
  ["chrome://newtab/content/sadim/", "/homepage/lib/"],
  ["chrome://global/skin/sadim/sadim-mark", "/brand/sadim/sadim-mark"],
  ["chrome://global/skin/sadim/", "/theme/toolkit/themes/shared/sadim/"],
];
const TYPES = {
  ".html": "text/html",
  ".css": "text/css",
  ".mjs": "text/javascript",
  ".js": "text/javascript",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".woff2": "font/woff2",
  ".ftl": "text/plain",
  ".json": "application/json",
};
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname));
  try {
    let body = await readFile(join(repo, path));
    if (/\.(css|mjs)$/.test(path)) {
      body = CHROME.reduce((text, [from, to]) => text.replaceAll(from, to), body.toString());
    }
    res.writeHead(200, { "content-type": TYPES[extname(path)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise(ok => server.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${server.address().port}/homepage/tests/preview/index.html`;

const browser = await chromium.launch();
let failures = 0;
for (const state of stateList.split(",")) {
  for (const variant of variantList.split(",")) {
    const [lang, theme] = variant.split("-");
    const context = await browser.newContext({
      // PREVIEW_HEIGHT=680: what a 1366 by 768 screen leaves the page under the browser's frame.
      viewport: { width: 1366, height: Number(process.env.PREVIEW_HEIGHT) || 768 },
      deviceScaleFactor: 1,
      colorScheme: theme,
      timezoneId: "Africa/Cairo",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    await page.clock.setFixedTime(new Date("2026-12-16T09:41:00+02:00"));
    await page.goto(`${base}?lang=${lang}&theme=${theme}&state=${state}`);
    await page.waitForSelector("html[data-ready]", { state: "attached", timeout: 10000 });
    await page.screenshot({ path: join(out, `${state}-${lang}-${theme}.png`) });
    const cards = await page.evaluate(() =>
      [...document.querySelectorAll(".sadim-card")].map(card => {
        const r = card.getBoundingClientRect();
        return `${card.className.replace("sadim-card ", "")} ${Math.round(r.width)}x${Math.round(r.height)}`;
      })
    );
    const name = `${state} ${variant}`;
    failures += report(name, await measure(page, ".sadim-widgets, .sadim-card, .sadim-news, content-search-handoff-ui", ".sadim-icon, content-search-handoff-ui img"));
    console.log(`  cards: ${cards.join(", ") || "none"}`);
    if (errors.length) {
      console.log(`  page errors: ${errors.join("; ")}`);
      failures++;
    }
    await context.close();
  }
}
await browser.close();
server.close();
process.exit(failures ? 1 : 0);
