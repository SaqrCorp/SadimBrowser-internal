// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// The download lists, read from updates/channels.json, where release.yml
// records every installer of a beta or a release with its size and SHA-256
// (scripts/make-update-xml.py --download). New installs get a channel's
// current version; halting a channel stops updates, not downloads. Dev builds
// are not in channels.json: the page links their rolling GitHub release.
import { compareVersions } from "./releases.mjs";

export const PLATFORMS = [
  { key: "windows", target: "WINNT_x86_64-msvc-x64" },
  { key: "linux", target: "Linux_x86_64-gcc3" },
];

// The channels the page lists, in order. Dev has no files of its own here.
export const CHANNELS = ["release", "beta", "dev"];

// File name to the copy key of its label, in the order the page lists them.
const KINDS = [
  [/\.ar\.win64\.installer\.exe$/, "installerAr"],
  [/\.en-US\.win64\.installer\.exe$/, "installerEn"],
  [/\.win64\.zip$/, "portable"],
  [/\.linux-x86_64\.tar\.xz$/, "linuxPackage"],
];

function kindOf(name) {
  const kind = KINDS.find(([pattern]) => pattern.test(name));
  if (!kind) throw new Error(`channels.json: no label for the download ${name}`);
  return kind[1];
}

const order = (label) => KINDS.findIndex(([, key]) => key === label);

// { windows: { release: { version, files }, beta: … }, linux: … }: a channel
// with no current version for a platform is left out. Each platform names its
// own version: a respin may reach one platform first. The version is the one
// release.yml wrote as displayVersion (153.9.0.1, 153.9.0.1b2).
export function downloadsByPlatform(channels) {
  const out = {};
  for (const { key, target } of PLATFORMS) {
    out[key] = {};
    for (const channel of CHANNELS) {
      const current = channels.channels?.[channel]?.targets?.[target]?.current;
      if (!current?.downloads?.length) continue;
      const files = current.downloads
        .map((file) => ({ ...file, label: kindOf(file.name) }))
        .sort((a, b) => order(a.label) - order(b.label));
      out[key][channel] = { version: current.displayVersion, files };
    }
  }
  return out;
}

// The newest release-channel version on any platform, for the landing page's
// link to its notes; null before the first release.
export function currentRelease(byPlatform) {
  const versions = PLATFORMS.map(({ key }) => byPlatform[key]?.release?.version).filter(Boolean);
  return versions.sort(compareVersions)[0] ?? null;
}
