// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// Run: node --test (from updates/worker). Node 24, no packages.
import assert from "node:assert/strict";
import { test } from "node:test";
import channels from "../../channels.json" with { type: "json" };
import worker from "../src/index.js";
import { compareVersions, isNewer, respond, updateXml } from "../src/update.js";

const OLD = {
  appVersion: "153.8.0",
  displayVersion: "153.8.0-1",
  buildID: "20261117185949",
  detailsURL: "https://example.org/%LOCALE%/notes/153.8.0-1",
  url: "https://github.com/SaqrCorp/SadimBrowser/releases/download/v153.8.0-1/sadim-153.8.0.win64.complete.mar",
  size: 97775940,
  hashFunction: "sha512",
  hashValue: "aa",
};
const NEW = {
  ...OLD,
  appVersion: "153.9.0",
  displayVersion: "153.9.0-1",
  buildID: "20261202012535",
  detailsURL: "https://example.org/%LOCALE%/notes/153.9.0-1",
  url: "https://github.com/SaqrCorp/SadimBrowser/releases/download/v153.9.0-1/sadim-153.9.0.win64.complete.mar",
  hashValue: "bb",
};
const TARGET = "WINNT_x86_64-msvc-x64";

function config(rollout, slots = { current: NEW, previous: OLD }) {
  return { product: "Sadim", channels: { release: { rollout, targets: { [TARGET]: slots } } } };
}

function url({ version = "153.8.0", buildID = OLD.buildID, channel = "release", target = TARGET, locale = "en-US", product = "Sadim", force = false } = {}) {
  const os = encodeURIComponent("Windows_NT 10.0.0.0.19045.0 (x64)");
  const base = `https://sadim-updates.sqr.workers.dev/update/6/${product}/${version}/${buildID}/${target}/${locale}/${channel}/${os}/ISET:SSE4_2,MEM:16000/default/default/update.xml`;
  return force ? `${base}?force=1` : base;
}

async function check(cfg, opts = {}, random = () => 0.99) {
  const res = respond(new Request(url(opts)), cfg, random);
  return { status: res.status, type: res.headers.get("content-type"), body: await res.text() };
}

const offered = (body) => /<update /.exec(body) && /buildID="(\d+)"/.exec(body)[1];

test("versions compare numerically", () => {
  assert.equal(compareVersions("153.10.0", "153.9.0"), 1);
  assert.equal(compareVersions("153.9", "153.9.0"), 0);
  assert.equal(compareVersions("140.17.0", "153.9.0"), -1);
  assert.throws(() => compareVersions("153.9.0esr", "153.9.0"));
});

test("same version with a newer build ID is an update; older never", () => {
  const respin = { ...NEW, buildID: "20261203000000" };
  assert.equal(isNewer(respin, "153.9.0", NEW.buildID), true);
  assert.equal(isNewer(NEW, "153.9.0", NEW.buildID), false);
  assert.equal(isNewer(OLD, "153.9.0", "20200101000000"), false);
});

test("an older client at rollout 100 gets the current release", async () => {
  const r = await check(config(100));
  assert.equal(r.status, 200);
  assert.match(r.type, /^text\/xml/);
  assert.equal(offered(r.body), NEW.buildID);
});

test("the current build and anything newer get no update", async () => {
  assert.equal((await check(config(100), { version: "153.9.0", buildID: NEW.buildID })).body, updateXml(null));
  assert.equal((await check(config(100), { version: "153.10.0", buildID: "20270101000000" })).body, updateXml(null));
});

test("unknown channel, target or product gets an empty <updates/>", async () => {
  for (const opts of [{ channel: "nightly" }, { channel: "release-cck-x" }, { channel: "__proto__" }, { target: "Darwin_aarch64-gcc3" }, { product: "Firefox" }]) {
    const r = await check(config(100), opts);
    assert.equal(r.status, 200);
    assert.equal(r.body, '<?xml version="1.0" encoding="UTF-8"?>\n<updates/>\n');
  }
});

test("staged rollout: a background check rolls the dice, the previous release is the fallback", async () => {
  const cfg = config(25);
  assert.equal(offered((await check(cfg, {}, () => 0.10)).body), NEW.buildID);
  // 0.30 * 100 = 30, not under 25: the previous release, which this client has, so nothing.
  assert.equal(offered((await check(cfg, { version: "153.8.0", buildID: OLD.buildID }, () => 0.30)).body), null);
  // A client older than the previous release gets the previous one.
  assert.equal(offered((await check(cfg, { version: "153.7.0", buildID: "20261020000000" }, () => 0.30)).body), OLD.buildID);
});

test("Check for updates (force=1) bypasses the dice", async () => {
  assert.equal(offered((await check(config(25), { force: true }, () => 0.99)).body), NEW.buildID);
  assert.equal(offered((await check(config(1), { force: true }, () => 0.99)).body), NEW.buildID);
});

test("rollout 0 stops the current release even for Check for updates", async () => {
  assert.equal(offered((await check(config(0), { force: true }, () => 0)).body), null);
  assert.equal(offered((await check(config(0), { version: "153.7.0", buildID: "20261020000000", force: true }, () => 0)).body), OLD.buildID);
});

test("the details URL follows the client's locale, English otherwise", async () => {
  assert.match((await check(config(100), { locale: "ar" })).body, /detailsURL="https:\/\/example.org\/ar\/notes/);
  assert.match((await check(config(100), { locale: "fr" })).body, /detailsURL="https:\/\/example.org\/en-US\/notes/);
});

test("update.xml has Mozilla's shape with the MAR's size and hash", () => {
  assert.equal(
    updateXml(NEW),
    '<?xml version="1.0" encoding="UTF-8"?>\n<updates>\n' +
      '  <update appVersion="153.9.0" buildID="20261202012535" detailsURL="https://example.org/en-US/notes/153.9.0-1" displayVersion="153.9.0-1" type="minor">\n' +
      `    <patch type="complete" URL="${NEW.url}" hashFunction="sha512" hashValue="bb" size="97775940"/>\n` +
      "  </update>\n</updates>\n",
  );
  assert.match(updateXml({ ...NEW, url: "https://x/a?b=1&c=2" }), /URL="https:\/\/x\/a\?b=1&amp;c=2"/);
});

test("anything else: 404, 405, 400; HEAD has no body", async () => {
  assert.equal(respond(new Request("https://h/"), config(100)).status, 404);
  assert.equal(respond(new Request(url(), { method: "POST" }), config(100)).status, 405);
  assert.equal(respond(new Request(url({ locale: "%E0%A4%A" })), config(100)).status, 400);
  const head = respond(new Request(url(), { method: "HEAD" }), config(100));
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
});

test("malformed version or build ID gets nothing", async () => {
  assert.equal(offered((await check(config(100), { version: "abc" })).body), null);
  assert.equal(offered((await check(config(100), { buildID: "123" })).body), null);
});

test("the committed channels.json serves dev and release through the Worker entry", async () => {
  assert.deepEqual(Object.keys(channels.channels).sort(), ["dev", "release"]);
  for (const name of ["dev", "release"]) {
    const res = await worker.fetch(new Request(url({ channel: name, target: "Linux_x86_64-gcc3" })));
    assert.equal(res.status, 200);
    assert.match(await res.text(), /<updates/);
  }
});
