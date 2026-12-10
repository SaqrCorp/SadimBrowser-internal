// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// A local stand-in for the update Worker, for update tests and screenshots:
// the Worker's own code (updates/worker/src/update.js) on 127.0.0.1, plus the
// MAR files from one folder.
//
// Usage: node tests/update/serve.mjs <channels.json> <mar-folder> [--delay-ms N]
// Prints "listening <port>" and one "request <path>?<query>" line per request.
// --delay-ms holds every update check that long (the About dialog's
// "Checking for updates" state, for screenshots).
import { createReadStream, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { basename, join } from "node:path";
import { respond } from "../../updates/worker/src/update.js";

const [configPath, marDir, ...rest] = process.argv.slice(2);
if (!configPath || !marDir) {
  console.error("usage: node tests/update/serve.mjs <channels.json> <mar-folder> [--delay-ms N]");
  process.exit(2);
}
const delayAt = rest.indexOf("--delay-ms");
const delayMs = delayAt >= 0 ? Number(rest[delayAt + 1]) : 0;

const server = createServer(async (req, res) => {
  console.log(`request ${req.url}`);
  const url = new URL(req.url, "http://127.0.0.1");
  if (url.pathname.startsWith("/mar/")) {
    const file = join(marDir, basename(decodeURIComponent(url.pathname)));
    try {
      const { size } = statSync(file);
      res.writeHead(200, { "content-type": "application/octet-stream", "content-length": size });
      createReadStream(file).pipe(res);
    } catch {
      res.writeHead(404).end();
    }
    return;
  }
  if (delayMs) await new Promise((r) => setTimeout(r, delayMs));
  // Read on every request, so a test can change the offer between checks.
  const config = JSON.parse(readFileSync(configPath, "utf8"));
  const answer = respond(new Request(new URL(req.url, "http://127.0.0.1"), { method: req.method }), config);
  res.writeHead(answer.status, Object.fromEntries(answer.headers));
  res.end(Buffer.from(await answer.arrayBuffer()));
});

server.listen(0, "127.0.0.1", () => {
  console.log(`listening ${server.address().port}`);
});
