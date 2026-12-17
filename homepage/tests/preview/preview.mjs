/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// Stands in for what Firefox gives SadimHome.mjs: document.l10n with the strings from homepage/locales/, the
// RPMSendAsyncMessage and RPMAddMessageListener channel, and SadimHomeFeed's answer, here a fixed state from the
// address: ?lang=en|ar&theme=light|dark&state=default|sample|total|full.
//   default: what a fresh profile shows: Today and the Headlines offer. SShield has blocked nothing yet, so the feed
//   sends no count and its card does not show (it never says zero); there is nothing to resume yet.
//   sample: SShield's count for this week and Where you left off with sample data, and the Headlines offer.
//   total: the same with SShield's count for all time (sadim.home.shield.period "all").
//   full: sample with Headlines on.

const query = new URLSearchParams(location.search);
const lang = query.get("lang") === "ar" ? "ar" : "en";
const dark = query.get("theme") === "dark";
const shown = query.get("state") ?? "default";
const full = shown === "full";
const total = shown === "total";
const sample = shown === "sample" || total || full;
const ar = lang === "ar";
const root = document.documentElement;
root.lang = ar ? "ar" : "en-US";
root.dir = ar ? "rtl" : "ltr";
root.toggleAttribute("lwt-newtab-brighttext", dark);

const fluent = text => {
  const messages = {};
  for (const [, id, value] of text.matchAll(/^([a-zA-Z][\w-]*) = (.*)$/gm)) {
    messages[id] = value;
  }
  return messages;
};
const strings = fluent(await (await fetch(`/homepage/locales/${ar ? "ar" : "en-US"}/newtab.ftl`)).text());
document.l10n = { ready: Promise.resolve(), formatValues: async keys => keys.map(({ id }) => strings[id] ?? id) };

// The search box: Firefox's placeholder with Nour, and Nour's mark in the colour scheme the box is drawn in.
const firefox = ar ? fluent(await (await fetch("/l10n/ar/browser/browser/newtab/newtab.ftl")).text()) : {};
const handoff = document.querySelector("content-search-handoff-ui");
handoff.querySelector(".text").textContent = (firefox["newtab-search-box-handoff-text"] ?? "Search with { $engine } or enter address").replace(
  /\{ \$engine \}/,
  ar ? "نور" : "Nour"
);
const nour = await (await fetch("/search/nour.svg")).text();
const markIn = fill => `data:image/svg+xml,${encodeURIComponent(nour.replace(/<style>.*<\/style>/, `<style>g{fill:${fill}}</style>`))}`;

const picture = {
  url: "/docs/design/mockups/assets/images/potd-nilgiris.jpg",
  title: "Vegetables Tea Fields Nilgiris",
  author: "Timothy A. Gonsalves",
  licence: "CC BY-SA 4.0",
  licenceURL: "https://creativecommons.org/licenses/by-sa/4.0/",
  pageURL: "https://commons.wikimedia.org/wiki/File:Vegetables_Tea_Fields_Nilgiris_Nov25_A7CR_09820-4_HDR1.jpg",
};
const stories = ar
  ? [
      { title: "مصر تفتح أولى محطات الخط الرابع للركاب", url: "https://example.com/1", site: "رويترز" },
      { title: "تحسين عرض الخطوط العربية في المتصفحات", url: "https://example.com/2", site: "بي بي سي عربي" },
      { title: "موسم الشاي في جبال نيلجيري يبدأ مبكرًا", url: "https://example.com/3", site: "الجزيرة نت" },
    ]
  : [
      { title: "Egypt opens Line 4's first stations to riders", url: "https://example.com/1", site: "Reuters" },
      { title: "Arabic fonts get better hinting in browsers", url: "https://example.com/2", site: "BBC News" },
      { title: "Tea season starts early in the Nilgiri hills", url: "https://example.com/3", site: "The Hindu" },
    ];
// Where you left off, as the feed sends it (SadimHomeRules.mjs resumeItems): newest first, no address.
const hours = n => Date.now() - n * 3600000;
const resume = ar
  ? [
      { id: "later-0", kind: "later", title: "مترو القاهرة", host: "ar.wikipedia.org", at: hours(1) },
      { id: "closed-1", kind: "closed", title: "IBM Plex Sans Arabic: designing for two scripts", host: "www.youtube.com", at: hours(2) },
      { id: "closed-2", kind: "closed", title: "الخصائص المنطقية في CSS", host: "developer.mozilla.org", at: hours(26) },
    ]
  : [
      { id: "later-0", kind: "later", title: "CSS logical properties and values", host: "developer.mozilla.org", at: hours(1) },
      { id: "closed-1", kind: "closed", title: "Cairo Metro", host: "en.wikipedia.org", at: hours(2) },
      { id: "closed-2", kind: "closed", title: "IBM Plex Sans Arabic: designing for two scripts", host: "www.youtube.com", at: hours(26) },
    ];
const state = {
  settings: {
    background: "daily",
    clock: true,
    shield: true,
    shieldPeriod: total ? "all" : "week",
    weather: true,
    units: "c",
    news: full,
    newsOffer: true,
    resume: true,
    city: "",
    hijri: false,
    prayer: false,
    method: "auto",
    madhab: "shafi",
    ramadan: false,
    digits: false,
  },
  firefox: { mark: true, topsites: false, rows: 1, sponsored: false, sponsoredAvailable: false },
  image: picture,
  // As SadimShield.count() sends it: ads and trackers together, dangerous pages apart; null with nothing blocked.
  shield: total ? { blocked: 18472, harmful: 9, period: "all" } : sample ? { blocked: 1240, harmful: 2, period: "week" } : null,
  weather: { temp: 17, condition: "partly", night: false },
  here: { name: ar ? "القاهرة" : "Cairo", picked: false },
  news: full ? stories : null,
  resume: sample ? resume : [],
  private: false,
};

const listeners = [];
window.RPMAddMessageListener = (name, listener) => listeners.push(listener);
window.RPMSendAsyncMessage = (name, message) => {
  if (message.type === "SADIM_HOME" && message.data.kind === "hello") {
    setTimeout(() => listeners.forEach(listener => listener({ data: { type: "SADIM_HOME_STATE", data: state } })));
  }
};

await import("/homepage/lib/SadimHome.mjs");
await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
const scheme = getComputedStyle(handoff).colorScheme;
handoff.querySelector(".engine").src = markIn(scheme === "dark" || (scheme !== "light" && dark) ? "#fff" : "#000");
await document.fonts.ready;
root.dataset.ready = "";
