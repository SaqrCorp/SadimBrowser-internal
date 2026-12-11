// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// Sadim's update server logic: answers Firefox's update check with an
// update.xml built from updates/channels.json. No state, no storage, no
// logging. docs/RELEASING-UPDATES.md and docs/research/firefox-engineering.md
// sections 4.1 to 4.3, 7.3 and 7.4 describe the rules.

// The client's URL (build/application.ini.in, patches/0030):
// /update/6/PRODUCT/VERSION/BUILD_ID/BUILD_TARGET/LOCALE/CHANNEL/OS_VERSION/
// SYSTEM_CAPABILITIES/DISTRIBUTION/DISTRIBUTION_VERSION/update.xml
// Each value is URI-encoded, so none holds a slash.
const UPDATE_PATH = /^\/update\/6\/([^/]+)\/([^/]+)\/([^/]+)\/([^/]+)\/([^/]+)\/([^/]+)\/(?:[^/]*\/){4}update\.xml$/;

// The locales Sadim ships; %LOCALE% in a details URL becomes the client's
// locale when it is one of these, else the first. Same list as
// scripts/make-update-xml.py.
export const LOCALES = ["en-US", "ar"];

const XML_HEAD = '<?xml version="1.0" encoding="UTF-8"?>\n';

function parseVersion(version) {
  const parts = version.split(".").map((p) => {
    if (!/^\d+$/.test(p)) throw new Error(`bad version ${version}`);
    return Number(p);
  });
  return parts;
}

export function compareVersions(a, b) {
  const pa = parseVersion(a);
  const pb = parseVersion(b);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return Math.sign(d);
  }
  return 0;
}

// True when `release` updates a client at `version` and `buildID`: a higher
// version, or the same version with a newer build ID (a respin or a rollback,
// firefox-engineering.md 4.3 and 7.4). Never an older version.
export function isNewer(release, version, buildID) {
  const order = compareVersions(release.appVersion, version);
  if (order) return order > 0;
  return BigInt(release.buildID) > BigInt(buildID);
}

function attr(value) {
  return `"${String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")}"`;
}

// The update.xml for one release, or <updates/> for null. Byte for byte what
// scripts/make-update-xml.py writes (tests/update/test_make_update_xml.py).
//
// A release with an openURL asks Firefox to open that page once per profile
// after the update (actions="showURL"; BrowserContentHandler.sys.mjs
// getPostUpdateOverridePage). Firefox fills %OLD_VERSION% itself and formats
// nothing else, so %LOCALE% is filled here. Without openURL no page opens.
export function updateXml(release, locale = LOCALES[0]) {
  if (!release) return `${XML_HEAD}<updates/>\n`;
  const lang = LOCALES.includes(locale) ? locale : LOCALES[0];
  const showURL = typeof release.openURL === "string";
  const update = [
    ...(showURL ? [["actions", "showURL"]] : []),
    ["appVersion", release.appVersion],
    ["buildID", release.buildID],
    ["detailsURL", release.detailsURL.replaceAll("%LOCALE%", lang)],
    ["displayVersion", release.displayVersion],
    ...(showURL ? [["openURL", release.openURL.replaceAll("%LOCALE%", lang)]] : []),
    ["type", "minor"],
  ];
  const patch = [
    ["type", "complete"],
    ["URL", release.url],
    ["hashFunction", release.hashFunction],
    ["hashValue", release.hashValue],
    ["size", release.size],
  ];
  const attrs = (list) => list.map(([k, v]) => `${k}=${attr(v)}`).join(" ");
  return `${XML_HEAD}<updates>\n  <update ${attrs(update)}>\n    <patch ${attrs(patch)}/>\n  </update>\n</updates>\n`;
}

// Which release, if any, to offer one update check.
//
// rollout is the share of background checks offered the current release,
// decided per check like Balrog's backgroundRate: 100 offers it to every
// check; 1 to 99 to that share of background checks and to every
// "Check for updates" (force=1); 0 stops it for everyone, the switch for a
// bad release. A check not offered the current release gets the previous one
// when that is still an update for it, else nothing.
export function chooseRelease(slots, client, rollout, force, random) {
  const { current, previous } = slots;
  if (current && isNewer(current, client.version, client.buildID)) {
    const offered = rollout >= 100 || (rollout > 0 && (force || random() * 100 < rollout));
    if (offered) return current;
  }
  if (previous && isNewer(previous, client.version, client.buildID)) return previous;
  return null;
}

function xmlResponse(body, method) {
  return new Response(method === "HEAD" ? null : body, {
    status: 200,
    headers: {
      "content-type": "text/xml; charset=utf-8",
      // The client bypasses caches (UpdateService.sys.mjs); so must anything in between.
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

// The channels the owner has stopped from the Worker's SADIM_HALT variable,
// without a deploy: "all", or channel names separated by commas.
export function haltedChannels(value = "") {
  const names = value.split(",").map((name) => name.trim()).filter(Boolean);
  return { all: names.includes("all"), names: new Set(names) };
}

function isHalted(name, channel, halted) {
  return channel.halt === true || halted.all || halted.names.has(name);
}

// One update check. A halted channel offers nothing at all, not even the
// previous release: the switch for a release that must not spread further.
export function respond(request, config, { random = Math.random, halted = haltedChannels() } = {}) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed\n", { status: 405, headers: { allow: "GET, HEAD" } });
  }
  const url = new URL(request.url);
  const match = UPDATE_PATH.exec(url.pathname);
  if (!match) return new Response("Not found\n", { status: 404 });

  let fields;
  try {
    fields = match.slice(1, 7).map(decodeURIComponent);
  } catch {
    return new Response("Bad request\n", { status: 400 });
  }
  const [product, version, buildID, target, locale, channelName] = fields;
  const empty = xmlResponse(updateXml(null), request.method);

  if (product !== config.product) return empty;
  if (!/^\d+(\.\d+)*$/.test(version) || !/^\d{14}$/.test(buildID)) return empty;
  const channel = Object.hasOwn(config.channels, channelName) ? config.channels[channelName] : undefined;
  if (!channel || !Object.hasOwn(channel.targets, target)) return empty;
  if (isHalted(channelName, channel, halted)) return empty;

  const force = url.searchParams.get("force") === "1";
  const release = chooseRelease(channel.targets[target], { version, buildID }, channel.rollout, force, random);
  return xmlResponse(updateXml(release, locale), request.method);
}
