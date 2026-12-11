/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// The page may change only known settings to allowed values; the data sources are parsed defensively.
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  LAYOUTS,
  SCRIM,
  SETTINGS,
  cleanWikimediaURL,
  conditionOf,
  contrast,
  isValidFirefoxSetting,
  isValidSetting,
  layoutOf,
  metURL,
  over,
  parseMet,
  parsePotd,
  plainText,
  potdDates,
  searchCities,
  timeSavedMinutes,
} from "../lib/SadimHomeRules.mjs";

const defaults = Object.fromEntries(Object.entries(SETTINGS).map(([k, v]) => [k, v.default]));

test("defaults are international: only the picture of the day is on", () => {
  assert.equal(defaults.background, "daily");
  for (const name of ["clock", "stats", "weather", "news", "hijri", "prayer", "ramadan"]) {
    assert.equal(defaults[name], false, name);
  }
  assert.equal(defaults.digits, "latn");
  assert.equal(defaults.city, "");
  assert.equal(layoutOf(defaults), "inspirational");
});

test("layouts never turn on a regional block", () => {
  for (const preset of Object.values(LAYOUTS)) {
    for (const name of ["hijri", "prayer", "ramadan", "digits", "city"]) {
      assert.equal(name in preset, false);
    }
  }
  assert.equal(layoutOf({ ...defaults, ...LAYOUTS.focused }), "focused");
  assert.equal(layoutOf({ ...defaults, ...LAYOUTS.informational }), "informational");
  assert.equal(layoutOf({ ...defaults, clock: true }), "custom");
});

test("only known settings and allowed values pass", () => {
  assert.ok(isValidSetting("clock", true));
  assert.ok(!isValidSetting("clock", "true"));
  assert.ok(!isValidSetting("background", "https://example.com/x.jpg"));
  assert.ok(!isValidSetting("__proto__", {}));
  assert.ok(!isValidSetting("toString", true));
  assert.ok(!isValidSetting("method", "Mars"));
  assert.ok(isValidSetting("city", ""));
  assert.ok(isValidSetting("city", { id: "1", en: "A", ar: "ا", cc: "SA", lat: 1, lon: 2, tz: "Asia/Riyadh" }));
  assert.ok(!isValidSetting("city", { id: "1", en: "A", ar: "ا", cc: "SA", lat: 91, lon: 2, tz: "Asia/Riyadh" }));
  assert.ok(!isValidSetting("city", { id: "1", en: "A", ar: "ا", cc: "SA", lat: 1, lon: 2, tz: "../../x" }));
  assert.ok(isValidFirefoxSetting("topSitesRows", 2));
  assert.ok(!isValidFirefoxSetting("topSitesRows", 9));
  assert.ok(!isValidFirefoxSetting("browser.sadim.sponsored.listURL", "https://x"));
});

test("text on the picture meets 4.5:1 over a white picture", () => {
  const worst = over(SCRIM.color, SCRIM.alpha, [255, 255, 255]);
  assert.ok(contrast([255, 255, 255], worst) >= 4.5);
});

const potd = (info, title = "File:Example.jpg") => ({ query: { pages: [{ title, imageinfo: [info] }] } });
const goodInfo = {
  mime: "image/jpeg",
  width: 4000,
  height: 2500,
  thumburl: "https://upload.wikimedia.org/x/1920px-Example.jpg",
  descriptionurl: "https://commons.wikimedia.org/wiki/File:Example.jpg?utm_source=x",
  extmetadata: {
    Artist: { value: '<a href="//x">Jane &amp; Doe</a>' },
    LicenseShortName: { value: "CC BY-SA 4.0" },
    LicenseUrl: { value: "https://creativecommons.org/licenses/by-sa/4.0" },
    ObjectName: { value: "A <b>lake</b>" },
  },
};

test("the picture of the day keeps its credit and drops tracking tags", () => {
  const { image } = parsePotd(potd(goodInfo));
  assert.equal(image.title, "A lake");
  assert.equal(image.author, "Jane & Doe");
  assert.equal(image.licence, "CC BY-SA 4.0");
  assert.equal(image.pageURL, "https://commons.wikimedia.org/wiki/File:Example.jpg");
  assert.equal(image.imageURL, "https://upload.wikimedia.org/x/1920px-Example.jpg");
});

test("portraits, videos, foreign hosts and missing licences are refused", () => {
  assert.equal(parsePotd(potd({ ...goodInfo, width: 1000, height: 1500 })).reason, "not-landscape");
  assert.equal(parsePotd(potd({ ...goodInfo, mime: "video/webm" })).reason, "not-raster");
  assert.equal(parsePotd(potd({ ...goodInfo, thumburl: "https://evil.example/x.jpg" })).reason, "no-credit");
  assert.equal(parsePotd(potd({ ...goodInfo, extmetadata: {} })).reason, "no-credit");
  assert.equal(parsePotd({}).reason, "no-file");
  assert.equal(cleanWikimediaURL("http://upload.wikimedia.org/x"), null);
  assert.equal(cleanWikimediaURL("https://wikimedia.org.evil.example/x"), null);
  assert.equal(plainText("&#x26;&lt;b&gt;"), "&<b>");
});

test("Commons is asked about today first, then the days before, in UTC", () => {
  assert.deepEqual(potdDates(Date.parse("2026-12-11T23:30:00Z"), 3), ["2026-12-11", "2026-12-10", "2026-12-09"]);
});

test("MET gets two decimals and its answer becomes one reading", () => {
  assert.equal(
    metURL({ lat: 24.68773, lon: 46.72185 }),
    "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=24.69&lon=46.72"
  );
  const series = [0, 1, 2, 3].map(h => ({
    time: new Date(Date.UTC(2026, 11, 11, 10 + h)).toISOString(),
    data: {
      instant: { details: { air_temperature: 20 + h } },
      next_1_hours: { summary: { symbol_code: h ? "rain" : "partlycloudy_night" } },
    },
  }));
  const reading = parseMet({ properties: { timeseries: series } }, Date.UTC(2026, 11, 11, 10, 30));
  assert.deepEqual(reading, { temp: 20, condition: "partly", night: true, high: 23, low: 20 });
  assert.equal(parseMet({}, 0), null);
  assert.equal(conditionOf("heavyrainandthunder"), "thunder");
  assert.equal(conditionOf("lightsleet_day"), "snow");
  assert.equal(conditionOf("unknown"), "cloudy");
});

test("time saved is 50 ms a tracker, in whole minutes", () => {
  assert.equal(timeSavedMinutes(0), 0);
  assert.equal(timeSavedMinutes(1200), 1);
  assert.equal(timeSavedMinutes(12000), 10);
});

test("city search folds accents and Arabic letter forms, larger cities first", () => {
  const rows = [
    [1, "São Paulo", "ساو باولو", "BR", -23.5, -46.6, "America/Sao_Paulo", 12000000],
    [2, "Alexandria", "الإسكندرية", "EG", 31.2, 29.9, "Africa/Cairo", 5000000],
    [3, "Saint Paul", "سانت بول", "US", 44.9, -93.1, "America/Chicago", 300000],
  ];
  assert.equal(searchCities(rows, "sao paulo")[0].en, "São Paulo");
  assert.equal(searchCities(rows, "الاسكندريه")[0].en, "Alexandria");
  assert.deepEqual(searchCities(rows, "al").map(c => c.en), ["Alexandria"]);
  assert.deepEqual(searchCities(rows, "paul").map(c => c.en), ["São Paulo", "Saint Paul"]);
  assert.deepEqual(searchCities(rows, "s"), []);
});
