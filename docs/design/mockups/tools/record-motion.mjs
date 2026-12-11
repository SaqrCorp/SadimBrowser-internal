// node tools/record-motion.mjs <demo,...> [en-light,ar-dark,en-light-reduced]
// Steps through DEMO.steps in motion.html; pauses each animation and captures it at 60 fps, then writes an animated
// WebP (Pillow, tools/webp-frames.py) to motion/<demo>-<variant>.webp.
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
const dir = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
const out = `${dir}/motion`; mkdirSync(out, { recursive: true });
const [demos, variants] = [process.argv[2].split(','), (process.argv[3] || 'en-light,ar-dark,en-light-reduced').split(',')];
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 948 } });
const errs = []; page.on('pageerror', (e) => errs.push(e.message));
for (const demo of demos) for (const v of variants) {
  const [lang, theme, motion] = v.split('-');
  await page.goto(`file://${dir}/motion.html?demo=${demo}&lang=${lang}&theme=${theme}&motion=${motion || 'full'}`);
  await page.waitForSelector('html[data-ready]', { state: 'attached' });
  await page.evaluate(() => document.fonts.ready);
  const tmp = `${tmpdir()}/sadim-motion/${demo}-${v}`; rmSync(tmp, { recursive: true, force: true }); mkdirSync(tmp, { recursive: true });
  const frames = []; // [file, ms]
  let f = 0;
  const shot = async (ms) => { const p = `${tmp}/${String(f++).padStart(4, '0')}.png`; await page.screenshot({ path: p }); frames.push([p, ms]); };
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  await shot(0);
  const n = await page.evaluate(() => DEMO.steps.length);
  const log = [];
  for (let i = 0; i < n; i++) {
    const r = await page.evaluate((i) => {
      const s = DEMO.steps[i];
      if (!s.act) return { hold: s.hold };
      s.act();
      document.body.getBoundingClientRect();
      const a = document.getAnimations();
      a.forEach((x) => x.pause());
      window.__a = a;
      const end = Math.max(0, ...a.map((x) => x.effect.getComputedTiming().endTime));
      return { end, list: a.map((x) => `${x.transitionProperty || x.animationName} ${x.effect.getComputedTiming().duration}ms`) };
    }, i);
    if (r.hold !== undefined) { frames[frames.length - 1][1] += r.hold; continue; }
    log.push(r.list.join(', ') || 'instant');
    if (r.end > 0) {
      const steps = Math.ceil(r.end / (1000 / 60));
      for (let k = 1; k <= steps; k++) {
        await page.evaluate((t) => window.__a.forEach((x) => (x.currentTime = Math.min(t, x.effect.getComputedTiming().endTime))), (k * 1000) / 60);
        await shot(k % 3 === 0 ? 16 : 17);
      }
      await page.evaluate(() => window.__a.forEach((x) => x.finish()));
    } else await shot(0);
  }
  // Merge zero-length frames into the next one.
  const keep = frames.filter((x, i) => x[1] > 0 || i === frames.length - 1);
  const file = `${out}/${demo}-${v}.webp`;
  writeFileSync(`${tmp}/list.json`, JSON.stringify({ frames: keep, file }));
  execFileSync('python3', [fileURLToPath(new URL('webp-frames.py', import.meta.url)), `${tmp}/list.json`], { stdio: 'inherit' });
  console.log(demo, v, keep.length, 'frames;', log.join(' | '));
}
await browser.close();
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
