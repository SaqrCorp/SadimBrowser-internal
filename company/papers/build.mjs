// Renders the papers in this folder to PDF with Playwright's Chromium.
// Run from a folder where playwright@1.61.1 is installed (it is not a dependency of this repository):
//   npm install playwright@1.61.1 && node <repo>/company/papers/build.mjs
// Before printing it numbers the [n] references in order of first use, writes the Sources list from
// sources.json, writes Arabic-Indic digits in Arabic text (not in code, links or .ltr), and refuses
// any page that contains an em or en dash.

import { readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(join(process.cwd(), 'noop.js'));
const { chromium } = require('playwright');

const here = dirname(fileURLToPath(import.meta.url));
const sources = JSON.parse(readFileSync(join(here, 'sources.json'), 'utf8'));
const papers = [
  'investor-memo.en', 'investor-memo.ar', 'cofounder-brief.en', 'cofounder-brief.ar',
  'feasibility-study.en', 'feasibility-study.ar', 'revenue-strategy.en', 'revenue-strategy.ar',
  'keep-running.en', 'keep-running.ar',
];
const only = process.argv.slice(2);

const browser = await chromium.launch();
const page = await browser.newPage();
let failed = false;

for (const name of papers) {
  if (only.length && !only.includes(name)) continue;
  await page.goto(pathToFileURL(join(here, `${name}.html`)).href, { waitUntil: 'load' });
  const report = await page.evaluate((sources) => {
    const lang = document.documentElement.lang;
    const ar = lang === 'ar';
    const months = ar
      ? ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
      : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const order = [];
    const missing = [];
    for (const cite of document.querySelectorAll('cite[data-s]')) {
      const nums = [];
      for (const key of cite.dataset.s.split(/\s+/)) {
        if (!sources[key]) { missing.push(key); continue; }
        if (!order.includes(key)) order.push(key);
        nums.push(order.indexOf(key) + 1);
      }
      cite.textContent = `[${nums.join(ar ? '، ' : ', ')}]`;
    }
    const list = document.querySelector('ol.sources');
    for (const [i, key] of order.entries()) {
      const s = sources[key];
      const [y, m, d] = s.read.split('-').map(Number);
      const li = document.createElement('li');
      const n = document.createElement('span');
      n.className = 'n';
      n.textContent = `[${i + 1}]`;
      const body = document.createElement('span');
      body.append(`${ar ? s.ar : s.en}. `);
      const ref = document.createElement('span');
      ref.className = 'ref ltr';
      for (const [j, part] of s.ref.split(' ; ').entries()) {
        if (j) ref.append(' ; ');
        const isUrl = part.startsWith('https://');
        const el = document.createElement(isUrl ? 'a' : 'span');
        if (isUrl) el.href = part;
        el.textContent = part;
        ref.append(el);
      }
      const when = s.read === '2026-12-15' ? '' : ar ? ` اطُّلع عليه ${d} ${months[m - 1]} ${y}.` : ` Read ${d} ${months[m - 1]} ${y}.`;
      body.append(ref, `.${when}`);
      li.append(n, body);
      list.append(li);
    }
    if (ar) {
      // A number joined to Latin letters (D14, 120B, nDCG@10, MPL-2.0) is an identifier and keeps its digits.
      const map = (t) =>
        t.replace(/[0-9]+(?:[.,][0-9]+)*(?:\s?%)?/g, (num, at) => {
          if (/[A-Za-z@\-_/.]/.test(t[at - 1] || '') || /[A-Za-z]/.test(t[at + num.length] || '')) return num;
          return num
            .replace(/\./g, '٫')
            .replace(/,/g, '٬')
            .replace(/\s?%/, '٪')
            .replace(/[0-9]/g, (c) => '٠١٢٣٤٥٦٧٨٩'[c]);
        });
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const skip = 'code, a, .ltr, .code, [lang="en"], style, script';
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (/[0-9]/.test(node.data) && !node.parentElement.closest(skip)) node.data = map(node.data);
      }
    }
    const text = document.body.innerText;
    return { missing, sources: order.length, dashes: (text.match(/[\u2013\u2014]/g) || []).length };
  }, sources);
  await page.evaluate(() => document.fonts.ready);
  const out = join(here, 'pdf', `${name}.pdf`);
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  const pdf = readFileSync(out, 'latin1');
  const pages = (pdf.match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`${name}: ${pages} pages, ${report.sources} sources, ${Math.round(statSync(out).size / 1024)} KB`);
  if (report.missing.length) { console.error(`  unknown sources: ${report.missing.join(', ')}`); failed = true; }
  if (report.dashes) { console.error(`  ${report.dashes} em or en dashes`); failed = true; }
}

await browser.close();
process.exit(failed ? 1 : 0);
