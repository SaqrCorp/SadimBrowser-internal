// Renders mockup pages to WebP: node tools/render.mjs <screen,...> [en-light,en-dark,ar-light,ar-dark]
// Needs playwright@1.61.1 (npm i playwright@1.61.1 in any folder, then run with NODE_PATH or from there) and Pillow.
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
const dir = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
const screens = process.argv[2].split(',');
const variants = (process.argv[3] || 'en-light,en-dark,ar-light,ar-dark').split(',');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
for (const s of screens) for (const v of variants) {
  const [lang, theme, extra] = v.split('-');
  const qs = `lang=${lang}&theme=${theme}${extra ? '&density=' + extra : ''}`;
  await page.goto(`file://${resolve(dir, s + '.html')}?${qs}`);
  await page.waitForSelector('html[data-ready]', { state: 'attached', timeout: 8000 }).catch(() => { throw new Error(s + ' ' + v + ': ' + errors.join(' | ')); });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${dir}/${s}-${v}.png` });
}
await browser.close();
execFileSync('python3', [fileURLToPath(new URL('to-webp.py', import.meta.url))], { stdio: 'inherit' });
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('ok', screens.join(','), variants.length);
