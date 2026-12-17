/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

/*
 * SShield's weekly count, the number on the new tab's SShield card (owner,
 * 2026-12-17; docs/SHIELD.md section 7.1). No browser API here, so Node tests
 * it (tests/shield/week.test.mjs); SadimShield.sys.mjs keeps the count in
 * memory and writes it to WEEK_FILE in the profile about once a minute and at
 * shutdown.
 *
 * What it keeps: per ISO week, four numbers (ads, trackers, harmful pages,
 * other), for this week and last week only. No address, site, rule, list or
 * time of day. A private or Tor window's requests are never counted.
 */

export const WEEK_FILE = "sadim-shield-week.json";
export const WEEK_VERSION = 1;
export const FLUSH_MS = 60 * 1000;
export const WEEK_KEYS = Object.freeze(["ads", "trackers", "harmful", "other"]);

const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK_NAME = /^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$/;

/** An empty record: { version, weeks: { "2026-W51": { ads, trackers, harmful, other } } }. */
export function emptyWeeks() {
  return { version: WEEK_VERSION, weeks: {} };
}

/**
 * The ISO 8601 week of a time, on the device's own calendar day: "2026-W51".
 * Weeks start on Monday; week 1 holds the year's first Thursday.
 */
export function isoWeek(ms) {
  const local = new Date(ms);
  // The calendar day as UTC midnight, so daylight saving cannot shift it.
  const day = Date.UTC(local.getFullYear(), local.getMonth(), local.getDate());
  const weekday = new Date(day).getUTCDay() || 7;
  // The Thursday of this week decides the year.
  const thursday = new Date(day + (4 - weekday) * DAY_MS);
  const year = thursday.getUTCFullYear();
  const week = Math.floor((thursday - Date.UTC(year, 0, 1)) / (7 * DAY_MS)) + 1;
  return `${year}-W${String(week).padStart(2, "0")}`;
}

/** The week before the one ms falls in. */
export function previousWeek(ms) {
  return isoWeek(ms - 7 * DAY_MS);
}

/**
 * Whether one SShield action counts: a request it blocked or replaced with a
 * stand-in, never one it only rewrote or allowed, and never in a private or
 * Tor window.
 */
export function countable(note, { isPrivate = false, isTor = false } = {}) {
  if (isPrivate || isTor || !note || typeof note != "object") {
    return false;
  }
  return note.action == "block" || note.action == "redirect";
}

/** The weekly key a list category counts under. */
export function weekKey(category) {
  return WEEK_KEYS.includes(category) && category != "other" ? category : "other";
}

/** Adds n to one key of one week, in place. Returns data. */
export function addCount(data, week, category, n = 1) {
  if (!WEEK_NAME.test(week) || !Number.isSafeInteger(n) || n <= 0) {
    return data;
  }
  const counts = (data.weeks[week] ??= Object.fromEntries(WEEK_KEYS.map(k => [k, 0])));
  const key = weekKey(category);
  counts[key] = Math.min(Number.MAX_SAFE_INTEGER, counts[key] + n);
  return data;
}

/** Adds every count in from into into, in place. Returns into. */
export function mergeWeeks(into, from) {
  for (const [week, counts] of Object.entries(from.weeks)) {
    for (const key of WEEK_KEYS) {
      addCount(into, week, key, counts[key] ?? 0);
    }
  }
  return into;
}

/** Drops every week but the one ms falls in and the one before, in place. Returns data. */
export function keepWeeks(data, ms) {
  const keep = new Set([isoWeek(ms), previousWeek(ms)]);
  for (const week of Object.keys(data.weeks)) {
    if (!keep.has(week)) {
      delete data.weeks[week];
    }
  }
  return data;
}

/**
 * The saved file's text, checked: only week names, only the four keys, only
 * whole numbers of zero or more. Anything else is an empty record.
 */
export function parseWeeks(text) {
  const data = emptyWeeks();
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    return data;
  }
  if (!raw || raw.version != WEEK_VERSION || !raw.weeks || typeof raw.weeks != "object") {
    return data;
  }
  for (const [week, counts] of Object.entries(raw.weeks)) {
    if (!WEEK_NAME.test(week) || !counts || typeof counts != "object") {
      continue;
    }
    for (const key of WEEK_KEYS) {
      const n = counts[key];
      if (Number.isSafeInteger(n) && n > 0) {
        addCount(data, week, key, n);
      }
    }
  }
  return data;
}

/**
 * What the new tab shows for the week ms falls in: ads and trackers together,
 * and harmful pages apart. Null when SShield blocked nothing this week, so the
 * card never says zero.
 */
export function weekTotals(data, ms) {
  const counts = data.weeks[isoWeek(ms)];
  const blocked = (counts?.ads ?? 0) + (counts?.trackers ?? 0);
  const harmful = counts?.harmful ?? 0;
  return blocked > 0 || harmful > 0 ? { blocked, harmful } : null;
}
