/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/**
 * Sadim's home page blocks, in the parent process: the picture of the day, the weather, the tracker count, the
 * news list and the city search. Registered as the activity-stream feed "sadimhome" (patches/0120); the page
 * (SadimHome.mjs) talks to it with SADIM_HOME actions and gets SADIM_HOME_STATE back.
 *
 * Network rules (docs/research/home-page.md, section 7): nothing is fetched for a block that is off; every request
 * is anonymous (no cookies sent or kept, no referrer) and names Sadim in its User-Agent, as Wikimedia's and MET
 * Norway's terms ask; the picture is fetched at most once a day and kept in the profile, so opening a new tab sends
 * nothing; weather follows MET's Expires header and never runs more than every 30 minutes.
 */

import {
  actionCreators as ac,
  actionTypes as at,
} from "resource://newtab/common/Actions.mjs";
import {
  LAYOUTS,
  MS_PER_BLOCKED,
  SETTINGS,
  isCity,
  isValidFirefoxSetting,
  isValidSetting,
  metURL,
  parseMet,
  parsePotd,
  potdDates,
  potdQueryURL,
  searchCities,
} from "resource://newtab/data/sadim/SadimHomeRules.mjs";

const lazy = {};
ChromeUtils.defineESModuleGetters(lazy, {
  clearTimeout: "resource://gre/modules/Timer.sys.mjs",
  setTimeout: "resource://gre/modules/Timer.sys.mjs",
});
ChromeUtils.defineLazyGetter(lazy, "TrackingDBService", () =>
  Cc["@mozilla.org/tracking-db-service;1"].getService(Ci.nsITrackingDBService)
);

const ACTION = "SADIM_HOME";
const STATE = "SADIM_HOME_STATE";
const CITIES_URL = "resource://newtab/data/sadim/cities.json";
const NEWS_PREF = "sadim.home.news.endpoint";
const CONTACT_PREF = "sadim.home.contact";
// The picture kept in the profile and the day Commons was last asked; outside the observed settings.
const IMAGE_PREF = "sadim.home.daily.image";
const CHECKED_PREF = "sadim.home.daily.checked";
const OBSERVED = [...new Set(Object.values(SETTINGS).map(rule => rule.pref))];
const DAY = 86400000;
const WEATHER_MIN_INTERVAL = 30 * 60000;
// After the browser starts, wait before the first daily fetch, so it never competes with the first window.
const STARTUP_DELAY = 15000;
const WALLPAPER_PREFIX = "sadim-daily-";

/** A setting's value from its pref, or the default when the pref is missing or invalid. */
function readSetting(name) {
  const rule = SETTINGS[name];
  const { pref } = rule;
  try {
    if (rule.type === "boolean") {
      return Services.prefs.getBoolPref(pref, rule.default);
    }
    const raw = Services.prefs.getStringPref(pref, "");
    if (rule.type === "city") {
      const city = raw ? JSON.parse(raw) : "";
      return isCity(city) ? city : "";
    }
    return isValidSetting(name, raw) ? raw : rule.default;
  } catch (e) {
    return rule.default;
  }
}

function writeSetting(name, value) {
  const { pref } = SETTINGS[name];
  if (SETTINGS[name].type === "boolean") {
    Services.prefs.setBoolPref(pref, value);
  } else if (SETTINGS[name].type === "city") {
    Services.prefs.setStringPref(pref, value ? JSON.stringify(value) : "");
  } else {
    Services.prefs.setStringPref(pref, value);
  }
}

export class SadimHomeFeed {
  constructor() {
    this.image = null;
    this.weather = null;
    this.weatherKey = "";
    this.weatherFetchedAt = 0;
    this.weatherExpires = 0;
    this.news = null;
    this.newsFetchedAt = 0;
    this.cities = null;
    this.timer = null;
    this.onPrefChange = this.onPrefChange.bind(this);
  }

  get userAgent() {
    const contact = Services.prefs.getStringPref(CONTACT_PREF, "");
    return `Sadim/${Services.appinfo.version}${contact ? ` (${contact})` : ""}`;
  }

  settings() {
    return Object.fromEntries(Object.keys(SETTINGS).map(name => [name, readSetting(name)]));
  }

  init() {
    for (const pref of OBSERVED) {
      Services.prefs.addObserver(pref, this.onPrefChange);
    }
    this.image = this.storedImage();
    this.timer = lazy.setTimeout(() => this.refresh(), STARTUP_DELAY);
  }

  uninit() {
    for (const pref of OBSERVED) {
      Services.prefs.removeObserver(pref, this.onPrefChange);
    }
    lazy.clearTimeout(this.timer);
  }

  onPrefChange() {
    // Several prefs change together when a layout is picked; send one state after them.
    if (this.prefChangePending) {
      return;
    }
    this.prefChangePending = true;
    Services.tm.dispatchToMainThread(async () => {
      this.prefChangePending = false;
      await this.refresh();
      this.broadcast();
    });
  }

  /** Fetch what the blocks that are on need and is due; true when something new arrived. Never throws. */
  async refresh() {
    const s = this.settings();
    const changed = await Promise.all([
      s.background === "daily" ? this.refreshImage() : false,
      s.weather && s.city ? this.refreshWeather(s.city) : false,
      s.news ? this.refreshNews() : false,
    ]);
    return changed.some(Boolean);
  }

  async state() {
    const s = this.settings();
    const as = name => `browser.newtabpage.activity-stream.${name}`;
    const out = {
      settings: s,
      firefox: {
        mark: !Services.prefs.getBoolPref(as("hideLogo"), true),
        topsites: Services.prefs.getBoolPref(as("feeds.topsites"), true),
        rows: Services.prefs.getIntPref(as("topSitesRows"), 1),
        sponsored: Services.prefs.getBoolPref(as("showSponsoredTopSites"), false),
        // The sponsored switch shows only when there is a list to show from (PR 24's rule in Settings too).
        sponsoredAvailable:
          !!Services.prefs.getStringPref("browser.sadim.sponsored.listURL", "") ||
          !!Services.prefs.getStringPref("browser.sadim.sponsored.testFile", ""),
      },
      image: null,
      stats: null,
      weather: null,
      news: null,
    };
    if (s.background === "daily") {
      out.image = this.image;
    }
    if (s.stats) {
      out.stats = await this.stats();
    }
    if (s.weather && s.city && this.weatherKey === s.city.id) {
      out.weather = this.weather;
    }
    if (s.news) {
      out.news = this.news;
    }
    return out;
  }

  async reply(target) {
    // Due work runs in the background; the page gets what is ready now and the rest when it arrives.
    this.refresh().then(changed => changed && this.broadcast());
    this.store.dispatch(ac.OnlyToOneContent({ type: STATE, data: await this.state() }, target));
  }

  async broadcast() {
    this.store.dispatch(ac.BroadcastToContent({ type: STATE, data: await this.state() }));
  }

  // The picture of the day.

  storedImage() {
    try {
      const raw = Services.prefs.getStringPref(IMAGE_PREF, "");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  async refreshImage() {
    const today = new Date().toISOString().slice(0, 10);
    const checked = Services.prefs.getStringPref(CHECKED_PREF, "");
    if (checked === today || this.imageInFlight) {
      return false;
    }
    this.imageInFlight = true;
    try {
      // Mark the day as checked first: whatever happens, Commons is asked at most once a day.
      Services.prefs.setStringPref(CHECKED_PREF, today);
      for (const date of potdDates(Date.now())) {
        if (this.image?.date === date) {
          return false;
        }
        const response = await this.fetch(potdQueryURL(date));
        const { image } = parsePotd(await response.json());
        if (image) {
          await this.saveImage({ ...image, date });
          return true;
        }
      }
    } catch (e) {
      console.error("Sadim home: picture of the day", e);
    } finally {
      this.imageInFlight = false;
    }
    return false;
  }

  /** Keep the picture in the profile and serve it as moz-newtab-wallpaper://, so a new tab loads nothing remote. */
  async saveImage(image) {
    const response = await this.fetch(image.imageURL);
    const type = response.headers.get("content-type") ?? "";
    if (!/^image\/(jpeg|png|webp)$/.test(type)) {
      throw new Error(`unexpected ${type}`);
    }
    const bytes = new Uint8Array(await response.arrayBuffer());
    const dir = PathUtils.join(PathUtils.profileDir, "wallpaper");
    await IOUtils.makeDirectory(dir, { ignoreExisting: true });
    const name = WALLPAPER_PREFIX + image.date.replaceAll("-", "");
    const path = PathUtils.join(dir, name);
    await IOUtils.write(path, bytes, { tmpPath: `${path}.tmp` });
    for (const old of await IOUtils.getChildren(dir)) {
      if (PathUtils.filename(old).startsWith(WALLPAPER_PREFIX) && old !== path) {
        await IOUtils.remove(old, { ignoreAbsent: true });
      }
    }
    this.image = { ...image, url: `moz-newtab-wallpaper://${name}` };
    delete this.image.imageURL;
    Services.prefs.setStringPref(IMAGE_PREF, JSON.stringify(this.image));
  }

  // Weather.

  async refreshWeather(city) {
    const now = Date.now();
    const due =
      this.weatherKey !== city.id ||
      (now >= this.weatherExpires && now - this.weatherFetchedAt >= WEATHER_MIN_INTERVAL);
    if (!due || this.weatherInFlight) {
      return false;
    }
    this.weatherInFlight = true;
    try {
      const response = await this.fetch(metURL(city));
      const weather = parseMet(await response.json(), now);
      this.weatherKey = city.id;
      this.weatherFetchedAt = now;
      this.weatherExpires = Date.parse(response.headers.get("expires")) || now + WEATHER_MIN_INTERVAL;
      this.weather = weather && { ...weather, updated: now };
      return true;
    } catch (e) {
      console.error("Sadim home: weather", e);
      return false;
    } finally {
      this.weatherInFlight = false;
    }
  }

  // News from Nour: today's stories in the interface language, nothing when Nour has none.

  async refreshNews() {
    const endpoint = Services.prefs.getStringPref(NEWS_PREF, "");
    const now = Date.now();
    if (!endpoint.startsWith("https://") || now - this.newsFetchedAt < WEATHER_MIN_INTERVAL || this.newsInFlight) {
      return false;
    }
    this.newsInFlight = true;
    try {
      const lang = Services.locale.appLocaleAsBCP47.startsWith("ar") ? "ar" : "en";
      const url = new URL(endpoint);
      url.searchParams.set("q", lang === "ar" ? "أخبار" : "news");
      url.searchParams.set("type", "news");
      url.searchParams.set("recent", "day");
      url.searchParams.set("lang", lang);
      url.searchParams.set("limit", "6");
      const json = await (await this.fetch(url.href)).json();
      this.news = (json?.results ?? [])
        .filter(r => r?.collection === "news" && /^https:\/\//.test(r.url) && r.title)
        .map(r => ({ title: String(r.title).slice(0, 200), url: r.url, site: String(r.site ?? ""), date: r.date }));
      this.newsFetchedAt = now;
      return true;
    } catch (e) {
      console.error("Sadim home: news", e);
      return false;
    } finally {
      this.newsInFlight = false;
    }
  }

  // Trackers blocked in the last seven days, from the log about:protections reads.

  async stats() {
    try {
      const to = Date.now();
      const rows = await lazy.TrackingDBService.getEventsByDateRange(to - 7 * DAY, to);
      let blocked = 0;
      for (const row of rows) {
        blocked += row.getResultByName("count");
      }
      return { blocked, msPerBlocked: MS_PER_BLOCKED };
    } catch (e) {
      console.error("Sadim home: tracker count", e);
      return null;
    }
  }

  // City search, on the device.

  async searchCities(query) {
    if (!this.cities) {
      this.cities = await (await fetch(CITIES_URL)).json();
    }
    return searchCities(this.cities, String(query ?? "").slice(0, 60));
  }

  fetch(url) {
    return fetch(url, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
      headers: { "User-Agent": this.userAgent, "Api-User-Agent": this.userAgent },
    }).then(response => {
      if (!response.ok) {
        throw new Error(`${response.status} from ${new URL(url).host}`);
      }
      return response;
    });
  }

  async onAction(action) {
    if (action.type === at.INIT) {
      this.init();
      return;
    }
    if (action.type === at.UNINIT) {
      this.uninit();
      return;
    }
    if (action.type !== ACTION) {
      return;
    }
    const { kind } = action.data ?? {};
    const target = action.meta?.fromTarget;
    switch (kind) {
      case "hello":
        if (target) {
          await this.reply(target);
        }
        break;
      case "set": {
        const { name, value } = action.data;
        if (isValidSetting(name, value)) {
          writeSetting(name, value);
        }
        break;
      }
      case "firefox": {
        // Firefox's own shortcut switches, written the way its customise panel writes them.
        const { name, value } = action.data;
        if (isValidFirefoxSetting(name, value)) {
          this.store.dispatch(ac.SetPref(name, value));
          await this.broadcast();
        }
        break;
      }
      case "layout": {
        const preset = LAYOUTS[action.data.layout];
        if (preset) {
          for (const [name, value] of Object.entries(preset)) {
            writeSetting(name, value);
          }
        }
        break;
      }
      case "cities":
        if (target) {
          const results = await this.searchCities(action.data.query);
          this.store.dispatch(
            ac.OnlyToOneContent({ type: STATE, data: { cities: results, query: action.data.query } }, target)
          );
        }
        break;
      case "protections":
        action._target?.window?.openTrustedLinkIn("about:protections", "tab");
        break;
    }
  }
}
