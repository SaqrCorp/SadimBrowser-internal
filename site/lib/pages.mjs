// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// The website's pages as HTML strings, to docs/DESIGN.md, Website. Every
// page works without script; site.js only names the reader's system on the
// Download page, pages through a version's steps and names the version the
// reader updated from.
import { COPY } from "./copy.mjs";
import { CHANNELS, PLATFORMS } from "./downloads.mjs";
import { dirOf, esc, fill, otherLang } from "./html.mjs";

export const SITE = "https://sadimbrowser.sqr.workers.dev";
export const REPO_URL = "https://github.com/SaqrCorp/SadimBrowser";
// Proofs point at main, the branch the website is built from.
const source = (path) => (path ? `${REPO_URL}/blob/main/${path}` : REPO_URL);
const DEV_RELEASES = `${REPO_URL}/releases/tag/dev`;

// Every screenshot, with its size so nothing moves while it loads
// (site/assets/shots/README.md).
export const SHOTS = {
  page: { width: 1440, height: 900, small: 720 },
  wasl: { width: 840, height: 600 },
  sitepanel: { width: 840, height: 410 },
};

const icon = (assets, name) => assets.icons[name];

function arrowLink(assets, href, label, extra = "") {
  return `<a class="more" href="${esc(href)}"${extra}>${esc(label)}${icon(assets, "arrow-right")}</a>`;
}

function proof(assets, [label, path]) {
  return `<p class="proof">${arrowLink(assets, source(path), label)}</p>`;
}

// The hero's shot fills 7 of 12 columns from 1200 px (site.css, .hero).
const HERO_SIZES = "(min-width: 1440px) 737px, (min-width: 1200px) 52vw, calc(100vw - 40px)";

function shot(lang, assets, name, alt, { eager = false, sizes = "(min-width: 1440px) 1280px, calc(100vw - 40px)" } = {}) {
  const s = SHOTS[name];
  const urls = assets.shots[`${name}-${lang}`];
  const srcset = s.small ? ` srcset="${urls.small} ${s.small}w, ${urls.src} ${s.width}w" sizes="${sizes}"` : "";
  const load = eager ? ` fetchpriority="high"` : ` loading="lazy"`;
  return `<figure class="shot"><img src="${urls.src}"${srcset} width="${s.width}" height="${s.height}" alt="${esc(alt)}" decoding="async"${load}></figure>`;
}

const PAGES = [
  ["download", "/download/"],
  ["shield", "/shield/"],
  ["log", "/update-log/"],
  ["about", "/about/"],
];

function layout(lang, { title, description, path, body, assets, current = "", script = false }) {
  const t = COPY[lang];
  const other = otherLang(lang);
  const alt = (l) => `/${l}${path}`;
  const nav = PAGES.map(
    ([key, href]) => `<a href="/${lang}${href}"${key === current ? ' aria-current="page"' : ""}>${esc(t.nav[key])}</a>`,
  ).join("\n");
  const foot = [
    ...PAGES.map(([key, href]) => [`/${lang}${href}`, t.nav[key]]),
    [`/${lang}/privacy/`, t.footerPrivacy],
    [REPO_URL, t.footerSource],
  ]
    .map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`)
    .join("\n");
  return `<!doctype html>
<html lang="${lang}" dir="${dirOf(lang)}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${alt(lang)}">
<link rel="alternate" hreflang="ar" href="${SITE}${alt("ar")}">
<link rel="alternate" hreflang="en" href="${SITE}${alt("en")}">
<link rel="alternate" hreflang="x-default" href="${SITE}${alt("en")}">
<link rel="icon" href="${assets.icon}" type="image/svg+xml">
${assets.preload[lang]}<link rel="stylesheet" href="${assets.css}">
</head>
<body>
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="bar">
<div class="wrap bar-inner">
<a class="brand" href="/${lang}/"><span class="mark" aria-hidden="true"></span>${esc(t.name)}</a>
<nav class="nav" aria-label="${esc(t.navLabel)}">
${nav}
</nav>
<a class="lang" href="${alt(other)}" lang="${other}" hreflang="${other}">${esc(t.switchLang)}</a>
</div>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<footer class="foot">
<div class="wrap foot-inner">
<p class="foot-brand"><span class="mark" aria-hidden="true"></span>${esc(t.name)} <span class="muted">${esc(t.by)}</span></p>
<ul class="foot-links">
${foot}
</ul>
<p class="foot-note">${esc(t.footer)}</p>
</div>
</footer>
${script ? `<script type="module" src="${assets.js}"></script>\n` : ""}</body>
</html>
`;
}

function pageHead(title, lead, extra = "") {
  return `<div class="wrap page-head">
<h1>${esc(title)}</h1>
${lead ? `<p class="lead">${esc(lead)}</p>\n` : ""}${extra}</div>`;
}

// A heading in columns 1 to 4 and its content in 5 to 12.
function row(heading, content, { level = 2, id = "" } = {}) {
  const hid = id ? ` id="${id}"` : "";
  return `<div class="row">
<h${level} class="row-title"${hid}>${heading}</h${level}>
<div class="row-body">
${content}
</div>
</div>`;
}

// ---------------------------------------------------------------- Landing

// Until the first release the hero offers no download: its action follows the update log, and the version link
// names the planned version as planned.
function heroActions(lang, assets, current, releases) {
  const t = COPY[lang];
  if (current) {
    return `<a class="button" href="/${lang}/download/">${icon(assets, "download")}${esc(t.downloadCta)}</a>
${arrowLink(assets, `/${lang}/update-log/${current}/`, fill(t.whatsNewLink, { version: current }))}`;
  }
  const planned = releases.find((r) => r.draft)?.version;
  return `<a class="button" href="/${lang}/update-log/">${esc(t.followCta)}</a>
${planned ? arrowLink(assets, `/${lang}/update-log/${planned}/`, fill(t.upcomingLink, { version: planned })) : ""}`;
}

export function homePage(lang, { current, releases, assets }) {
  const t = COPY[lang];
  const status = current ? "" : `<p class="status">${esc(t.notReleasedShort)}</p>\n`;
  const [lead, ...rest] = t.features;
  const list = rest
    .map(
      (f) => `<li>
<h3>${esc(f.title)}</h3>
<p>${esc(f.body)}</p>
${proof(assets, f.proof)}
</li>`,
    )
    .join("\n");
  const body = `<section class="wrap hero">
<div class="hero-text">
<h1 class="display">${esc(t.heroTitle)}</h1>
<p class="lead">${esc(t.heroLead)}</p>
<div class="actions">
${heroActions(lang, assets, current, releases)}
</div>
${status}</div>
${shot(lang, assets, "page", t.heroAlt, { eager: true, sizes: HERO_SIZES })}
</section>
<section class="wrap section" aria-labelledby="features">
<h2 class="section-title" id="features">${esc(t.featuresTitle)}</h2>
<div class="split">
<div class="split-text">
<h3>${esc(lead.title)}</h3>
<p>${esc(lead.body)}</p>
${proof(assets, lead.proof)}
</div>
${shot(lang, assets, lead.shot, lead.alt)}
</div>
<ul class="features">
${list}
</ul>
</section>
<section class="wrap section" aria-labelledby="protect">
<div class="split">
<div class="split-text">
<h2 id="protect">${esc(t.protectTitle)}</h2>
<p>${esc(t.protectBody)}</p>
<p class="proof">${arrowLink(assets, `/${lang}/shield/`, t.protectLink)}</p>
</div>
${shot(lang, assets, "sitepanel", t.siteAlt)}
</div>
</section>
<section class="wrap section">
${row(esc(t.updatesTitle), `<p>${esc(t.updatesBody)}</p>
<p class="proof">${arrowLink(assets, `/${lang}/update-log/`, t.updatesLink)}</p>
${proof(assets, t.updatesProof)}`, { id: "updates" })}
</section>
<section class="wrap section closing">
<p class="statement">${esc(t.closingTitle)}</p>
<p class="proof">${arrowLink(assets, REPO_URL, t.closingLink)}</p>
</section>`;
  return layout(lang, { title: t.title, description: t.description, path: "/", body, assets });
}

// ---------------------------------------------------------------- Download

const megabytes = (bytes) => (bytes / 1e6).toFixed(1);

// The installer in the page's language comes first.
function fileOrder(lang) {
  const first = lang === "ar" ? "installerAr" : "installerEn";
  return (a, b) => (b.label === first) - (a.label === first);
}

function fileItem(lang, f) {
  const t = COPY[lang];
  return `<li>
<a href="${esc(f.url)}">${esc(t.files[f.label])}</a> <span class="muted">${esc(fill(t.size, { size: megabytes(f.size) }))}</span>
<details><summary>${esc(t.checksum)}</summary><code dir="ltr">${esc(f.sha256)}</code></details>
</li>`;
}

function channelBody(lang, assets, platform, channel, entry) {
  const t = COPY[lang];
  if (channel === "dev") return `<p class="proof">${arrowLink(assets, DEV_RELEASES, t.devLink)}</p>`;
  if (!entry) return `<p class="muted">${esc(t.channelEmpty)}</p>`;
  const files = [...entry.files].sort(fileOrder(lang));
  const main = channel === "release" ? files.shift() : null;
  const button = main
    ? `<p><a class="button" href="${esc(main.url)}">${icon(assets, "download")}${esc(fill(t.downloadFor, { platform: t.platformShort[platform] }))}</a> <span class="muted">${esc(fill(t.fileAndSize, { file: t.files[main.label], size: fill(t.size, { size: megabytes(main.size) }) }))}</span></p>
<details><summary>${esc(t.checksum)}</summary><code dir="ltr">${esc(main.sha256)}</code></details>\n`
    : "";
  return `<p class="meta">${esc(fill(t.version, { version: entry.version }))} · <a href="/${lang}/update-log/${esc(entry.version)}/">${esc(t.notesLink)}</a></p>
${button}${files.length ? `<ul class="files">\n${files.map((f) => fileItem(lang, f)).join("\n")}\n</ul>` : ""}`;
}

export function downloadPage(lang, { downloads, assets }) {
  const t = COPY[lang];
  // Links to each system's section; site.js turns them into buttons that show one section (aria-pressed, with a
  // check mark), the reader's system first. A phone, or a system Sadim has no build for, keeps both shown.
  const switcher = `<div class="switch" role="group" aria-label="${esc(t.platformsLabel)}">
${PLATFORMS.map(({ key }) => `<a href="#${key}" data-platform="${key}"><span class="pressed-mark">${icon(assets, "check")}</span>${esc(t.platformShort[key])}</a>`).join("\n")}
</div>
<p class="detected" data-detect${Object.entries(t.detected).map(([k, v]) => ` data-${k}="${esc(v)}"`).join("")}></p>
`;
  const platforms = PLATFORMS.map(({ key }) => {
    const channels = CHANNELS.map((channel) => {
      const [name, about] = t.channels[channel];
      return row(
        `${esc(name)}`,
        `<p class="muted">${esc(about)}</p>\n${channelBody(lang, assets, key, channel, downloads[key][channel])}`,
        { level: 3 },
      );
    }).join("\n");
    const note = key === "windows" ? `<p class="note">${esc(t.unsigned)}</p>\n` : "";
    return `<section class="wrap section platform" id="${key}" data-platform-section aria-labelledby="${key}-title">
<h2 class="section-title" id="${key}-title">${esc(t.platforms[key])}</h2>
${channels}
${note}</section>`;
  }).join("\n");
  const verify = `<section class="wrap section">
${row(esc(t.verifyTitle), `<p>${esc(t.verifyBody)}</p>
<p>${esc(t.verifyWindows)}</p>
<pre dir="ltr" tabindex="0"><code>Get-FileHash .\\sadim-*.installer.exe -Algorithm SHA256</code></pre>
<p>${esc(t.verifyLinux)}</p>
<pre dir="ltr" tabindex="0"><code>sha256sum sadim-*.linux-x86_64.tar.xz</code></pre>
<p class="proof">${arrowLink(assets, source(t.installProof), t.installLink)}</p>
<p class="muted">${esc(t.testBuilds)}</p>`, { id: "verify" })}
</section>`;
  const body = `${pageHead(t.downloadTitle, t.downloadLead, switcher)}
${platforms}
${verify}`;
  return layout(lang, {
    title: `${t.downloadTitle}: ${t.name}`,
    description: t.downloadLead,
    path: "/download/",
    body,
    assets,
    current: "download",
    script: true,
  });
}

// ---------------------------------------------------------------- Update log

function releaseMeta(lang, release) {
  const t = COPY[lang];
  const when = release.draft ? t.planned : fill(t.released, { date: release.date });
  return `${when} · ${t.channelName[release.channel]} · ${fill(t.basedOn, { esr: release.esr })}`;
}

function updatedFrom(lang) {
  return `<p class="from" data-updated-from data-template="${esc(COPY[lang].updatedFrom)}" hidden></p>`;
}

export function logPage(lang, { releases, assets }) {
  const t = COPY[lang];
  const items = releases
    .map(
      (r) => `<li class="row">
<div class="row-title">
<h2 class="version"><a href="/${lang}/update-log/${r.version}/"><bdi dir="ltr">${esc(r.version)}</bdi></a></h2>
<p class="meta">${esc(releaseMeta(lang, r))}</p>
</div>
<div class="row-body">
<p>${esc(r.summary[lang])}</p>
<p class="proof">${arrowLink(assets, `/${lang}/update-log/${r.version}/`, fill(t.whatsNew, { version: r.version }))}</p>
</div>
</li>`,
    )
    .join("\n");
  const empty = releases.some((r) => !r.draft) ? "" : `<p class="muted">${esc(t.logEmpty)}</p>\n`;
  const body = `${pageHead(t.logTitle, t.logIntro, `${updatedFrom(lang)}\n${empty}`)}
<section class="wrap section">
<ol class="log">
${items}
</ol>
</section>`;
  return layout(lang, {
    title: `${t.logTitle}: ${t.name}`,
    description: t.logIntro,
    path: "/update-log/",
    body,
    assets,
    current: "log",
    script: true,
  });
}

export function releasePage(lang, { release, assets }) {
  const t = COPY[lang];
  const heading = fill(t.whatsNew, { version: release.version });
  const steps = release.steps
    .map(
      (s, i) => `<li class="step" id="step-${i + 1}">
<h3 tabindex="-1">${esc(s.title[lang])}</h3>
<p>${esc(s.body[lang])}</p>
<p class="muted">${esc(fill(t.where, { where: s.where[lang] }))}</p>
</li>`,
    )
    .join("\n");
  const walkthrough = `<section class="wrap section walkthrough" data-walkthrough data-step-of="${esc(t.stepOf)}" aria-labelledby="start">
${row(esc(t.startHere), `<ol class="steps">
${steps}
</ol>
<div class="controls" hidden>
<button type="button" data-back>${esc(t.back)}</button>
<span data-count aria-live="polite"></span>
<button type="button" data-next>${esc(t.next)}</button>
<button type="button" class="quiet" data-all>${esc(t.showAll)}</button>
</div>`, { id: "start" })}
</section>`;
  const groups = Object.entries(release.changes)
    .map(([group, items]) => row(esc(t.groups[group]), `<ul class="changes">\n${items.map((i) => `<li>${esc(i[lang])}</li>`).join("\n")}\n</ul>`))
    .join("\n");
  const security = release.advisory
    ? row(esc(t.securityTitle), `<p>${esc(fill(t.securityBody, { esr: release.esr }))}</p>
<p class="proof">${arrowLink(assets, release.advisory, t.advisory)}</p>`)
    : "";
  const notice = release.draft ? `<p class="note">${esc(t.draftNotice)}</p>\n` : "";
  const head = `<div class="wrap page-head">
${notice}<h1 class="version-title"><span class="name">${esc(t.name)}</span> <bdi dir="ltr">${esc(release.version)}</bdi></h1>
<p class="meta">${esc(releaseMeta(lang, release))}</p>
${updatedFrom(lang)}
<p class="lead">${esc(release.summary[lang])}</p>
</div>`;
  const body = `${head}
${walkthrough}
${groups || security ? `<section class="wrap section">\n${groups}\n${security}\n</section>\n` : ""}<section class="wrap section">
<p class="proof">${arrowLink(assets, `/${lang}/update-log/`, t.allVersions)}</p>
</section>`;
  return layout(lang, {
    title: `${heading}: ${t.name}`,
    description: release.summary[lang],
    path: `/update-log/${release.version}/`,
    body,
    assets,
    current: "log",
    script: true,
  });
}

// ---------------------------------------------------------------- SShield, privacy, about

export function shieldPage(lang, { assets }) {
  const t = COPY[lang];
  const on = t.shieldOn.map(([name, what]) => `<li><h3>${esc(name)}</h3><p>${esc(what)}</p></li>`).join("\n");
  const body = `${pageHead(t.shieldTitle, t.shieldLead)}
<section class="wrap section">
${row(esc(t.shieldOnTitle), `<ul class="ruled">
${on}
</ul>
${proof(assets, t.shieldOnProof)}`)}
</section>
<section class="wrap section">
<div class="split">
<div class="split-text">
<h2>${esc(t.siteTitle)}</h2>
<p>${esc(t.siteBody)}</p>
${proof(assets, t.siteProof)}
</div>
${shot(lang, assets, "sitepanel", t.siteAlt)}
</div>
</section>
<section class="wrap section">
${row(esc(t.shieldMoreTitle), `${t.shieldMore.map((p) => `<p>${esc(p)}</p>`).join("\n")}
${proof(assets, t.shieldMoreProof)}`)}
</section>`;
  return layout(lang, { title: `${t.shieldTitle}: ${t.name}`, description: t.shieldLead, path: "/shield/", body, assets, current: "shield" });
}

export function privacyPage(lang, { assets }) {
  const t = COPY[lang];
  const rows = t.privacyRows
    .map(([host, why]) => `<tr><td><code dir="ltr">${esc(host)}</code></td><td>${esc(why)}</td></tr>`)
    .join("\n");
  const body = `${pageHead(t.privacyTitle, t.privacyLead)}
<section class="wrap section">
<div class="table-wrap">
<table>
<thead><tr><th scope="col">${esc(t.privacyHead[0])}</th><th scope="col">${esc(t.privacyHead[1])}</th></tr></thead>
<tbody>
${rows}
</tbody>
</table>
</div>
${proof(assets, t.privacyProof)}
</section>
<section class="wrap section">
${row(esc(t.crashTitle), `<p>${esc(t.crashBody)}</p>
${proof(assets, t.crashProof)}`)}
${row(esc(t.siteDataTitle), `<p>${esc(t.siteDataBody)}</p>`)}
</section>`;
  return layout(lang, { title: `${t.privacyTitle}: ${t.name}`, description: t.privacyLead, path: "/privacy/", body, assets });
}

export function aboutPage(lang, { assets }) {
  const t = COPY[lang];
  const rows = t.aboutRows.map(([h, p]) => row(esc(h), `<p>${esc(p)}</p>`)).join("\n");
  const body = `${pageHead(t.aboutTitle, t.aboutLead)}
<section class="wrap section">
${rows}
${row(esc(t.reportTitle), `<p class="proof">${arrowLink(assets, `${REPO_URL}/issues`, t.reportBug)}</p>
<p class="proof">${arrowLink(assets, source(".github/SECURITY.md"), t.reportSecurity)}</p>
${proof(assets, t.aboutProof)}`)}
<p class="foot-note">${esc(t.trademark)}</p>
</section>`;
  return layout(lang, { title: `${t.aboutTitle}: ${t.name}`, description: t.aboutLead, path: "/about/", body, assets, current: "about" });
}

// ---------------------------------------------------------------- Pages without a language

const LANG_ORDER = ["ar", "en"];

// A page with one block per language, for addresses that have no language.
function bilingualPage({ title, block, assets, head = "", attrs = "" }) {
  return `<!doctype html>
<html lang="ar" dir="rtl"${attrs}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light dark">
<meta name="robots" content="noindex">
<title>${esc(title("ar"))} | ${esc(title("en"))}</title>
<link rel="icon" href="${assets.icon}" type="image/svg+xml">
<link rel="stylesheet" href="${assets.css}">
${head}</head>
<body>
<main id="main" class="wrap bilingual">
<p class="brand"><span class="mark" aria-hidden="true"></span>${esc(COPY.ar.name)} · ${esc(COPY.en.name)}</p>
${LANG_ORDER.map((lang) => `<section lang="${lang}" dir="${dirOf(lang)}">\n${block(lang, COPY[lang])}\n</section>`).join("\n")}
</main>
</body>
</html>
`;
}

export function notFoundPage({ assets }) {
  return bilingualPage({
    assets,
    title: (lang) => COPY[lang].notFoundTitle,
    block: (lang, t) => `<h1>${esc(t.notFoundTitle)}</h1>
<p>${esc(t.notFoundBody)}</p>
<p class="proof">${arrowLink(assets, `/${lang}/`, t.home)}</p>`,
  });
}

// /, /download/, /update-log/ and /update-log/<version>/: route.js sends the
// reader on in their language (?lang=, else the browser's); without script,
// a link in each language.
export function routePage(kind, { releases, assets, version = "" }) {
  const versions = releases.map((r) => r.version).join(" ");
  const path = { home: "", download: "download/", "update-log": `update-log/${version ? `${version}/` : ""}` }[kind];
  const label = (t) => ({ home: t.name, download: t.downloadTitle, "update-log": t.logTitle })[kind];
  return bilingualPage({
    assets,
    attrs: ` data-route="${kind}"${kind === "update-log" ? ` data-releases="${esc(versions)}"` : ""}${version ? ` data-version="${esc(version)}"` : ""}`,
    head: `<script type="module" src="${assets.route}"></script>\n`,
    title: (lang) => label(COPY[lang]),
    block: (lang, t) => `<h1>${esc(label(t))}</h1>
<p class="proof">${arrowLink(assets, `/${lang}/${path}`, label(t))}</p>`,
  });
}
