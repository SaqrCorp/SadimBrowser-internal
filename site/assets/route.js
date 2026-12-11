// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// The bare site (/), /download/ (Firefox's manual update address) and the
// pages Sadim opens after an update (/update-log/ and /update-log/<version>/)
// pick a language and move on in the browser, so all are static assets: a
// static asset request does not count toward Workers Free's 100,000 requests
// a day, a Worker request does (docs/DEPLOYMENT.md, Request budget). Without
// script both pages are a link in each language.

export const LANGS = ["ar", "en"];
const DEFAULT_LANG = "en";
// A Sadim version with notes (scripts/sadim-version.py): 153.9.0.1, 153.9.0.1b2.
const RELEASE = /^\d+\.\d+\.\d+\.\d+(?:b\d+)?$/;
// The version the profile last ran, %OLD_VERSION% in the address the updater
// opens: Sadim's application version (153.9.0.1, 153.9.0.1b2), or Firefox's
// for a profile that came from Firefox.
const PLATFORM = /^\d+(\.\d+){1,3}(?:[ab]\d+)?(?:esr)?$/;

// "ar", "ar-EG", "en-US" and the like to a site language, else null.
function siteLang(tag) {
  const primary = String(tag ?? "").trim().toLowerCase().split(/[-_]/)[0];
  return LANGS.includes(primary) ? primary : null;
}

// ?lang= first (Sadim fills it with its interface language), then the
// browser's languages in order, then English.
export function pickLang(params, languages = []) {
  return [params.get("lang"), ...languages].map(siteLang).find(Boolean) ?? DEFAULT_LANG;
}

// Where /?…, /download/?… and /update-log/[<version>/]?… go. `releases` lists
// the versions that have a page; `version` is the one in the address, else
// ?to=; an unknown version goes to the list of versions.
export function routeTarget(kind, search, languages, releases, version = "") {
  const params = new URLSearchParams(search);
  const lang = pickLang(params, languages);
  if (kind === "download") return `/${lang}/download/`;
  if (kind !== "update-log") return `/${lang}/`;
  const from = params.get("from") ?? "";
  const to = version || (params.get("to") ?? "");
  const query = PLATFORM.test(from) ? `?from=${from}` : "";
  const page = RELEASE.test(to) && releases.includes(to) ? `${to}/` : "";
  return `/${lang}/update-log/${page}${query}`;
}

if (typeof document !== "undefined") {
  const root = document.documentElement;
  const releases = (root.dataset.releases ?? "").split(" ").filter(Boolean);
  location.replace(routeTarget(root.dataset.route, location.search, navigator.languages ?? [], releases, root.dataset.version ?? ""));
}
