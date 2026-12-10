// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at http://mozilla.org/MPL/2.0/.

// Run: node --test features/tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { prefs } from './shim.mjs';

const { HIJRI_CALENDAR, SadimDates, formatDate, parsePublished, readerDate, readerShowsHijri } = await import(
  '../SadimDates.sys.mjs'
);

test('publication times parse; anything else is no date', () => {
  assert.equal(parsePublished('2026-12-10').dateOnly, true);
  assert.equal(parsePublished('2026-12-10T20:29:00Z').dateOnly, false);
  for (const bad of [null, undefined, '', '  ', 'yesterday', 42]) assert.equal(parsePublished(bad), null);
});

test('the reader adds the Hijri date when chosen or when the article is Arabic', () => {
  assert.equal(readerShowsHijri('ar', false), true);
  assert.equal(readerShowsHijri('ar-SA', false), true);
  assert.equal(readerShowsHijri('arn', false), false, 'Mapudungun is not Arabic');
  assert.equal(readerShowsHijri('en', false), false);
  assert.equal(readerShowsHijri(null, true), true);
});

test('10 December 2026 is 1 Rajab 1448 in Umm al-Qura', () => {
  const day = new Date('2026-12-10T12:00:00Z');
  assert.equal(formatDate(day, ['ar'], HIJRI_CALENDAR, true), '1 رجب 1448 هـ');
  assert.equal(formatDate(day, ['en-US'], HIJRI_CALENDAR, true), 'Rajab 1, 1448 AH');
  assert.equal(formatDate(day, ['ar-SA'], HIJRI_CALENDAR, true), '١ رجب ١٤٤٨ هـ', 'Saudi digits follow the region');
  assert.equal(formatDate(day, ['ar'], 'gregory', true), '10 ديسمبر 2026');
});

test('the reader date line', () => {
  const ar = readerDate('2026-12-10', { locales: ['ar'], articleLang: 'ar', hijriPref: false });
  assert.deepEqual(ar, { iso: '2026-12-10', gregorian: '10 ديسمبر 2026', hijri: '1 رجب 1448 هـ' });
  const en = readerDate('2026-12-10T08:00:00Z', { locales: ['en-US'], articleLang: 'en', hijriPref: false });
  assert.equal(en.hijri, null);
  assert.equal(en.iso, '2026-12-10T08:00:00.000Z');
  assert.equal(readerDate('not a date', { locales: ['en-US'], articleLang: 'ar', hijriPref: true }), null);
});

test('a date without a time keeps the day the site wrote, in any time zone', () => {
  // Midnight UTC is still 9 December west of Greenwich; the line must say the 10th.
  const line = readerDate('2026-12-10', { locales: ['en-US'], articleLang: 'en', hijriPref: true });
  assert.equal(line.gregorian, 'December 10, 2026');
  assert.equal(line.hijri, 'Rajab 1, 1448 AH');
});

test('showReaderDate adds one <time> before the reading time, and never throws', () => {
  const made = [];
  const meta = { prepend: (el) => made.push(el) };
  const doc = {
    querySelector: (sel) => (sel == '.reader-header .meta-data' ? meta : null),
    createElement: () => ({}),
    l10n: { setAttributes: (el, id, args) => Object.assign(el, { l10nId: id, l10nArgs: args }) },
  };
  prefs.set('sadim.dates.hijri', false);
  SadimDates.showReaderDate(doc, { publishedTime: '2026-12-10', lang: 'ar' });
  assert.equal(made.length, 1);
  assert.equal(made[0].className, 'sadim-reader-date');
  assert.equal(made[0].dateTime, '2026-12-10');
  assert.equal(made[0].l10nId, 'sadim-reader-published-hijri');
  assert.deepEqual(made[0].l10nArgs, { date: 'December 10, 2026', hijri: 'Rajab 1, 1448 AH' });

  SadimDates.showReaderDate(doc, { publishedTime: null, lang: 'ar' });
  assert.equal(made.length, 1, 'no date, no line');
  const logged = [];
  const { error } = console;
  console.error = (e) => logged.push(e);
  try {
    SadimDates.showReaderDate({}, { publishedTime: '2026-12-10' });
  } finally {
    console.error = error;
  }
  assert.equal(made.length, 1);
  assert.equal(logged.length, 1, 'a broken document is logged, not thrown');
});
