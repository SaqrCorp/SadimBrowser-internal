/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/. */

// SShield's weekly count (components/sadimshield/SadimShieldWeek.sys.mjs), the
// number on the new tab's SShield card: docs/SHIELD.md section 7.1.

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  WEEK_FILE,
  FLUSH_MS,
  emptyWeeks,
  isoWeek,
  previousWeek,
  countable,
  weekKey,
  addCount,
  mergeWeeks,
  keepWeeks,
  parseWeeks,
  weekTotals,
} from "../../components/sadimshield/SadimShieldWeek.sys.mjs";

const root = new URL("../../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
// Noon on the device's own calendar day, so the time zone the tests run in cannot move the day
const day = (y, m, d) => new Date(y, m - 1, d, 12).getTime();

test("only a block or a stand-in counts, never a rewrite or an allow", () => {
  assert.equal(countable({ action: "block", category: "ads" }), true);
  assert.equal(countable({ action: "redirect", category: "ads" }), true);
  assert.equal(countable({ action: "rewrite", category: "trackers" }), false);
  assert.equal(countable({ action: "allow", category: "fixes" }), false);
  assert.equal(countable(null), false);
  assert.equal(countable("block"), false);
});

test("a private or Tor window's requests are never counted", () => {
  const note = { action: "block", category: "trackers" };
  assert.equal(countable(note, { isPrivate: true }), false);
  assert.equal(countable(note, { isTor: true }), false);
  assert.equal(countable(note, { isPrivate: false, isTor: false }), true);
});

test("ads, trackers and harmful keep their own numbers; annoyances, fixes and the unknown go to other", () => {
  for (const key of ["ads", "trackers", "harmful"]) {
    assert.equal(weekKey(key), key);
  }
  for (const key of ["annoyances", "fixes", undefined, null, "constructor", "__proto__", "other"]) {
    assert.equal(weekKey(key), "other");
  }
  const data = emptyWeeks();
  addCount(data, "2026-W51", "ads");
  addCount(data, "2026-W51", "trackers", 2);
  addCount(data, "2026-W51", "annoyances");
  addCount(data, "2026-W51", "fixes");
  assert.deepEqual(data.weeks["2026-W51"], { ads: 1, trackers: 2, harmful: 0, other: 2 });
});

test("addCount refuses a bad week name or a bad number", () => {
  const data = emptyWeeks();
  addCount(data, "2026-W54", "ads");
  addCount(data, "2026-W00", "ads");
  addCount(data, "example.com", "ads");
  addCount(data, "2026-W51", "ads", 0);
  addCount(data, "2026-W51", "ads", -3);
  addCount(data, "2026-W51", "ads", 1.5);
  addCount(data, "2026-W51", "ads", Number.NaN);
  assert.deepEqual(data.weeks, {});
});

test("ISO weeks on the device's calendar day, across the year's end", () => {
  assert.equal(isoWeek(day(2026, 12, 17)), "2026-W51");
  // 2026 has 53 weeks: its 1 January is a Thursday
  assert.equal(isoWeek(day(2026, 12, 28)), "2026-W53");
  assert.equal(isoWeek(day(2027, 1, 3)), "2026-W53");
  assert.equal(isoWeek(day(2027, 1, 4)), "2027-W01");
  // Monday starts the week, Sunday ends it
  assert.equal(isoWeek(day(2026, 12, 13)), "2026-W50");
  assert.equal(isoWeek(day(2026, 12, 14)), "2026-W51");
  assert.equal(isoWeek(day(2026, 1, 1)), "2026-W01");
  assert.equal(isoWeek(day(2025, 12, 29)), "2026-W01");
  assert.equal(previousWeek(day(2027, 1, 4)), "2026-W53");
});

test("only this week and last week are kept", () => {
  const data = emptyWeeks();
  for (const week of ["2026-W49", "2026-W50", "2026-W51", "2026-W52"]) {
    addCount(data, week, "ads");
  }
  keepWeeks(data, day(2026, 12, 17));
  assert.deepEqual(Object.keys(data.weeks).sort(), ["2026-W50", "2026-W51"]);
  // A new week: last week's numbers stay, this week starts with none
  keepWeeks(data, day(2026, 12, 21));
  assert.deepEqual(Object.keys(data.weeks), ["2026-W51"]);
  assert.equal(weekTotals(data, day(2026, 12, 21)), null);
});

test("no zero: nothing blocked this week is null, so the card does not show", () => {
  const now = day(2026, 12, 17);
  assert.equal(weekTotals(emptyWeeks(), now), null);
  const data = emptyWeeks();
  addCount(data, "2026-W51", "other", 40);
  addCount(data, "2026-W50", "ads", 9);
  assert.equal(weekTotals(data, now), null);
  addCount(data, "2026-W51", "harmful");
  assert.deepEqual(weekTotals(data, now), { blocked: 0, harmful: 1 });
  addCount(data, "2026-W51", "ads", 1200);
  addCount(data, "2026-W51", "trackers", 40);
  assert.deepEqual(weekTotals(data, now), { blocked: 1240, harmful: 1 });
});

test("what is saved merges with what is still in memory", () => {
  const saved = emptyWeeks();
  addCount(saved, "2026-W51", "ads", 3);
  const pending = emptyWeeks();
  addCount(pending, "2026-W51", "ads", 2);
  addCount(pending, "2026-W51", "harmful");
  const merged = mergeWeeks(mergeWeeks(emptyWeeks(), saved), pending);
  assert.deepEqual(merged.weeks["2026-W51"], { ads: 5, trackers: 0, harmful: 1, other: 0 });
  // The originals are untouched
  assert.equal(saved.weeks["2026-W51"].ads, 3);
});

test("parseWeeks keeps only week names, the four keys and whole numbers", () => {
  assert.deepEqual(parseWeeks("not json"), emptyWeeks());
  assert.deepEqual(parseWeeks("null"), emptyWeeks());
  assert.deepEqual(parseWeeks(JSON.stringify({ version: 2, weeks: { "2026-W51": { ads: 1 } } })), emptyWeeks());
  const parsed = parseWeeks(
    JSON.stringify({
      version: 1,
      weeks: {
        "2026-W51": { ads: 4, trackers: -1, harmful: 1.5, other: "9", host: "example.com" },
        "example.com": { ads: 7 },
        "__proto__": { ads: 7 },
        "2026-W50": null,
      },
    })
  );
  assert.deepEqual(parsed, { version: 1, weeks: { "2026-W51": { ads: 4, trackers: 0, harmful: 0, other: 0 } } });
});

test("SadimShield counts through these rules, skips private and Tor windows, and writes about once a minute and at shutdown", () => {
  const shield = read("components/sadimshield/SadimShield.sys.mjs");
  assert.equal(WEEK_FILE, "sadim-shield-week.json");
  assert.equal(FLUSH_MS, 60000);
  assert.match(shield, /const isPrivate = channel\.loadInfo\.originAttributes\.privateBrowsingId > 0;/);
  assert.match(shield, /const TOR_PREF = "sadim\.tor\.window\.instance";/);
  assert.match(shield, /if \(countable\(note, \{ isPrivate, isTor \}\)\) \{\s*addCount\(this\.#pending, isoWeek\(Date\.now\(\)\), note\.category\);/);
  assert.match(shield, /setInterval\(\(\) => this\.flushWeek\(\), FLUSH_MS\)/);
  assert.match(shield, /quit\(\) \{[\s\S]*?this\.flushWeek\(\);/);
  // Outside SShield's own folder, so Reset and a new list never wipe the week; nothing goes to a crash report
  assert.doesNotMatch(shield, /annotateCrashReport|CrashReporter/);
  assert.match(read("components/sadimshield/moz.build"), /"SadimShieldWeek\.sys\.mjs"/);
});
