/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * The rules of Sadim's home page (docs/research/home-page.md), shared by the parent feed (SadimHomeFeed.sys.mjs),
 * the page (SadimHome.mjs) and the tests (homepage/tests/). No browser API here, so Node runs it as is.
 */

/** Prayer time methods, by their adhan-js names; "auto" follows the city's country (methodFor). */
export const PRAYER_METHODS = [
  "auto",
  "UmmAlQura",
  "Egyptian",
  "MuslimWorldLeague",
  "NorthAmerica",
  "Karachi",
  "Dubai",
  "Qatar",
  "Kuwait",
  "MoonsightingCommittee",
  "Singapore",
  "Turkey",
  "Tehran",
];

/**
 * The settings the page may change: the pref behind each, its type and its allowed values. A value outside this list
 * never reaches a pref. Defaults (settings/prefs.js) are international for everyone, everywhere (owner, 2026-12-11):
 * search, shortcuts and the picture of the day; every other block is off. The regional ones share the
 * sadim.regional. branch with Settings, Regional, so one switch is one pref wherever it is shown.
 */
export const SETTINGS = {
  background: { pref: "sadim.home.background", type: "string", oneOf: ["daily", "plain", "sadim"], default: "plain" },
  clock: { pref: "sadim.home.clock", type: "boolean", default: false },
  stats: { pref: "sadim.home.stats", type: "boolean", default: false },
  weather: { pref: "sadim.home.weather", type: "boolean", default: false },
  units: { pref: "sadim.home.weather.units", type: "string", oneOf: ["c", "f"], default: "c" },
  news: { pref: "sadim.home.news", type: "boolean", default: false },
  city: { pref: "sadim.home.city", type: "city", default: "" },
  hijri: { pref: "sadim.regional.hijri.enabled", type: "boolean", default: false },
  prayer: { pref: "sadim.regional.prayer.enabled", type: "boolean", default: false },
  method: { pref: "sadim.regional.prayer.method", type: "string", oneOf: PRAYER_METHODS, default: "auto" },
  madhab: { pref: "sadim.regional.prayer.madhab", type: "string", oneOf: ["shafi", "hanafi"], default: "shafi" },
  ramadan: { pref: "sadim.regional.ramadan.enabled", type: "boolean", default: false },
  // One pref with Settings, Regional (#25, patches/0132): true is Arabic-Indic digits.
  digits: { pref: "sadim.regional.arabicIndicDigits", type: "boolean", default: false },
};

/** Firefox's own new tab prefs the panel also changes, relative to browser.newtabpage.activity-stream. */
export const FIREFOX_SETTINGS = {
  "feeds.topsites": { type: "boolean" },
  topSitesRows: { type: "number", oneOf: [1, 2, 3, 4] },
  showSponsoredTopSites: { type: "boolean" },
  // The Sadim mark above the search box; hidden by default (settings/prefs.js), so the page is the search and tiles.
  hideLogo: { type: "boolean" },
};

export function isValidFirefoxSetting(name, value) {
  const rule = Object.hasOwn(FIREFOX_SETTINGS, name) && FIREFOX_SETTINGS[name];
  return !!rule && typeof value === rule.type && (!rule.oneOf || rule.oneOf.includes(value));
}

/** The three layouts, as values of the settings they set; a mix of them is "custom". */
export const LAYOUTS = {
  focused: { background: "plain", clock: false, stats: false, weather: false, news: false },
  inspirational: { background: "daily", clock: false, stats: false, weather: false, news: false },
  informational: { background: "daily", clock: true, stats: true, weather: true, news: true },
};

export function layoutOf(values) {
  for (const [name, preset] of Object.entries(LAYOUTS)) {
    if (Object.entries(preset).every(([key, value]) => values[key] === value)) {
      return name;
    }
  }
  return "custom";
}

/** A city as stored: the GeoNames id, names in English and Arabic, country, coordinates and time zone. */
export function isCity(value) {
  return (
    !!value &&
    typeof value === "object" &&
    typeof value.id === "string" &&
    /^\d{1,10}$/.test(value.id) &&
    typeof value.en === "string" &&
    value.en.length <= 100 &&
    typeof value.ar === "string" &&
    value.ar.length <= 100 &&
    /^[A-Z]{2}$/.test(value.cc) &&
    Number.isFinite(value.lat) &&
    Math.abs(value.lat) <= 90 &&
    Number.isFinite(value.lon) &&
    Math.abs(value.lon) <= 180 &&
    typeof value.tz === "string" &&
    /^[A-Za-z_]+(\/[A-Za-z0-9_+-]+){0,2}$/.test(value.tz)
  );
}

/** Whether the page may set `name` to `value`. */
export function isValidSetting(name, value) {
  const rule = Object.hasOwn(SETTINGS, name) && SETTINGS[name];
  if (!rule) {
    return false;
  }
  if (rule.type === "city") {
    return value === "" || isCity(value);
  }
  if (typeof value !== rule.type) {
    return false;
  }
  return !rule.oneOf || rule.oneOf.includes(value);
}

/**
 * The calculation method a country's official timetable uses, for "auto". Each is the authority that country's
 * mosques follow (adhan-js METHODS.md); elsewhere the Muslim World League. The block always names the method.
 */
const METHOD_BY_COUNTRY = {
  SA: "UmmAlQura",
  YE: "UmmAlQura",
  EG: "Egyptian",
  SD: "Egyptian",
  LY: "Egyptian",
  SY: "Egyptian",
  LB: "Egyptian",
  IQ: "Egyptian",
  JO: "Egyptian",
  PS: "Egyptian",
  AE: "Dubai",
  QA: "Qatar",
  BH: "Qatar",
  OM: "Qatar",
  KW: "Kuwait",
  TR: "Turkey",
  IR: "Tehran",
  PK: "Karachi",
  IN: "Karachi",
  BD: "Karachi",
  AF: "Karachi",
  SG: "Singapore",
  MY: "Singapore",
  ID: "Singapore",
  BN: "Singapore",
  US: "NorthAmerica",
  CA: "NorthAmerica",
  GB: "MoonsightingCommittee",
};

export function methodFor(pref, countryCode) {
  if (pref && pref !== "auto") {
    return pref;
  }
  return METHOD_BY_COUNTRY[countryCode] || "MuslimWorldLeague";
}

/**
 * Wikimedia Commons' picture of the day. One request to the Action API for the file on Template:Potd/<date>, with
 * a 1920 px rendition and the credit the licence asks for. https://www.mediawiki.org/wiki/API:Imageinfo
 */
export const POTD_WIDTHS = [1920, 3840];

export function potdQueryURL(date, width = 1920) {
  const params = new URLSearchParams({
    action: "query",
    format: "json",
    formatversion: "2",
    generator: "images",
    titles: `Template:Potd/${date}`,
    prop: "imageinfo",
    iiprop: "url|mime|size|extmetadata",
    iiurlwidth: String(width),
    iiextmetadatafilter: "Artist|LicenseShortName|LicenseUrl|ObjectName",
    maxage: "3600",
  });
  return `https://commons.wikimedia.org/w/api.php?${params}`;
}

const RASTER = ["image/jpeg", "image/png", "image/webp"];

/** Text from the small HTML Commons uses for an author: tags dropped, entities decoded, spaces collapsed. */
export function plainText(html) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  return String(html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
      if (e[0] === "#") {
        const code = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : " ";
      }
      return named[e.toLowerCase()] ?? m;
    })
    .replace(/\s+/g, " ")
    .trim();
}

/** Drop the query string (Commons adds utm_ tags) and accept only Wikimedia's https hosts. */
export function cleanWikimediaURL(raw) {
  let url;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || !/(^|\.)wikimedia\.org$/.test(url.hostname)) {
    return null;
  }
  url.search = "";
  url.hash = "";
  return url.href;
}

/**
 * The picture of the day from an Action API answer, or null with the reason. Only a landscape raster image is
 * used: a portrait or a video crops badly behind the page, so the feed tries the day before.
 */
export function parsePotd(json) {
  const page = json?.query?.pages?.find(p => p?.imageinfo?.[0]);
  const info = page?.imageinfo?.[0];
  if (!info) {
    return { image: null, reason: "no-file" };
  }
  if (!RASTER.includes(info.mime)) {
    return { image: null, reason: "not-raster" };
  }
  if (!(info.width >= info.height * 1.2)) {
    return { image: null, reason: "not-landscape" };
  }
  const meta = info.extmetadata ?? {};
  const imageURL = cleanWikimediaURL(info.thumburl || info.url);
  const pageURL = cleanWikimediaURL(info.descriptionurl);
  const licenceURL = String(meta.LicenseUrl?.value ?? "");
  const image = {
    title: plainText(meta.ObjectName?.value) || String(page.title ?? "").replace(/^File:/, ""),
    author: plainText(meta.Artist?.value).slice(0, 120),
    licence: plainText(meta.LicenseShortName?.value).slice(0, 60),
    licenceURL: /^https:\/\/[^\s"<>]+$/.test(licenceURL) ? licenceURL : "",
    pageURL,
    imageURL,
  };
  if (!image.imageURL || !image.pageURL || !image.licence) {
    return { image: null, reason: "no-credit" };
  }
  return { image, reason: null };
}

/** Dates to try, newest first: today and the six days before, as YYYY-MM-DD in UTC (Commons' day). */
export function potdDates(now, days = 7) {
  const out = [];
  for (let i = 0; i < days; i++) {
    out.push(new Date(now - i * 86400000).toISOString().slice(0, 10));
  }
  return out;
}

/**
 * MET Norway's Locationforecast 2.0. Coordinates are cut to two decimals (about 1 km): MET asks for at most four,
 * and fewer decimals tell MET less about where the user is. https://api.met.no/doc/locationforecast/HowTO
 */
export function metURL(city) {
  const lat = Math.round(city.lat * 100) / 100;
  const lon = Math.round(city.lon * 100) / 100;
  return `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`;
}

/** MET's symbol codes (https://api.met.no/weatherapi/weathericon/2.0/documentation) as Sadim's conditions. */
export function conditionOf(symbol) {
  const s = String(symbol ?? "").replace(/_(day|night|polartwilight)$/, "");
  if (s === "clearsky" || s === "fair") return s === "fair" ? "partly" : "clear";
  if (s === "partlycloudy") return "partly";
  if (s === "cloudy") return "cloudy";
  if (s === "fog") return "fog";
  if (s.includes("thunder")) return "thunder";
  if (s.includes("snow") || s.includes("sleet")) return "snow";
  if (s.includes("rain")) return "rain";
  return "cloudy";
}

/** Now and the next 24 hours from a Locationforecast answer: temperature, condition, day or night, high and low. */
export function parseMet(json, now) {
  const series = json?.properties?.timeseries;
  if (!Array.isArray(series) || !series.length) {
    return null;
  }
  const at = t => Date.parse(t.time);
  const current = series.filter(t => at(t) <= now).pop() ?? series[0];
  const temp = current?.data?.instant?.details?.air_temperature;
  if (!Number.isFinite(temp)) {
    return null;
  }
  const symbol =
    current.data.next_1_hours?.summary?.symbol_code ?? current.data.next_6_hours?.summary?.symbol_code ?? "";
  const day = series
    .filter(t => at(t) >= at(current) && at(t) < at(current) + 86400000)
    .map(t => t.data?.instant?.details?.air_temperature)
    .filter(Number.isFinite);
  return {
    temp,
    condition: conditionOf(symbol),
    night: /_night$|_polartwilight$/.test(symbol),
    high: Math.max(...day),
    low: Math.min(...day),
  };
}

export function toFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

/**
 * Time saved by blocking trackers: each blocked request is counted as 50 ms of loading the page did not do. This is
 * the per-item figure Brave publishes for its own counter (docs/research/home-page.md, section 6); it is an
 * estimate, and the card says so. UNVERIFIED for Sadim: its own 50-site benchmark found no load time saved per
 * blocked request (docs/research/protection-benchmark.md section 4); whether the card keeps it is [CONFIRM].
 */
export const MS_PER_BLOCKED = 50;

export function timeSavedMinutes(blocked) {
  return Math.round((blocked * MS_PER_BLOCKED) / 60000);
}

/** WCAG 2.2 relative luminance of an sRGB colour given as [r, g, b] in 0 to 255. */
export function luminance([r, g, b]) {
  const lin = c => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** A colour laid over another at an opacity. */
export function over(top, alpha, bottom) {
  return top.map((c, i) => c * alpha + bottom[i] * (1 - alpha));
}

/**
 * The scrim behind text on the picture: Saqr ink at this opacity, with white text only. The worst case is a white
 * picture: ink at 0.62 over white gives 5.0:1, above WCAG's 4.5:1 (homepage/tests/rules.test.mjs).
 */
export const SCRIM = { color: [20, 23, 29], alpha: 0.62 };

/** City search: case, Latin accents and Arabic letter forms folded, so "sao paulo" finds "São Paulo". */
export function fold(text) {
  return String(text)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

/**
 * Up to `limit` cities whose English or Arabic name starts with the query (then contains it), larger cities first.
 * `cities` is the list from cities.json: [id, en, ar, cc, lat, lon, tz, population].
 */
export function searchCities(cities, query, limit = 8) {
  const q = fold(query);
  if (q.length < 2) {
    return [];
  }
  const scored = [];
  for (const row of cities) {
    const names = [fold(row[1]), fold(row[2])];
    let score = -1;
    if (names.some(n => n === q)) score = 3;
    else if (names.some(n => n.startsWith(q))) score = 2;
    else if (names.some(n => n.includes(` ${q}`))) score = 1;
    if (score >= 0) {
      scored.push([score, row[7], row]);
    }
  }
  scored.sort((a, b) => b[0] - a[0] || b[1] - a[1]);
  return scored.slice(0, limit).map(([, , row]) => cityFromRow(row));
}

export function cityFromRow(row) {
  return { id: String(row[0]), en: row[1], ar: row[2] || row[1], cc: row[3], lat: row[4], lon: row[5], tz: row[6] };
}
