// node tools/frame-times.mjs, with a display (DISPLAY=:91 under Xvfb): the table in SYSTEM.md section 5.7.
// Plays each demo's motion steps in real time, CPU throttled 4x, and records requestAnimationFrame deltas while the
// animations run. Prints a Markdown table: median, p95 and frames over 16.7 ms x 1.5 (dropped).
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
const demos = ['sidebar', 'wasl', 'wasl&panel=width', 'htabs', 'later'];
const RUNS = 10;
const browser = await chromium.launch({ headless: false, args: ['--disable-extensions'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 948 } });
const page = await ctx.newPage();
const cdp = await ctx.newCDPSession(page);
await cdp.send('Performance.enable');
const metric = async (n) => (await cdp.send('Performance.getMetrics')).metrics.find((m) => m.name === n).value;
const ver = browser.version();
const rows = [];
for (const lang of ['en', 'ar']) for (const demo of demos) {
  const all = [];
  let animCount = 0, frames = 0, layouts = 0;
  for (let r = 0; r < RUNS; r++) {
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    await page.goto(`file://${dir}/motion.html?demo=${demo}&lang=${lang}&theme=${lang === 'ar' ? 'dark' : 'light'}`);
    await page.waitForSelector('html[data-ready]', { state: 'attached' });
    await page.evaluate(() => document.fonts.ready);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const l0 = await metric('LayoutCount');
    const d = await page.evaluate(async () => {
      const out = [];
      for (const s of DEMO.steps) {
        if (!s.act) continue;
        await new Promise((r) => requestAnimationFrame(r));
        s.act();
        document.body.getBoundingClientRect();
        const anims = document.getAnimations();
        if (!anims.length) continue;
        const deltas = [];
        let last = performance.now();
        await new Promise((res) => {
          const tick = (now) => {
            deltas.push(now - last); last = now;
            if (anims.every((a) => a.playState === 'finished')) return res();
            requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
        out.push(...deltas.slice(1));
        await new Promise((r) => setTimeout(r, 150));
      }
      return out;
    });
    layouts += (await metric('LayoutCount')) - l0;
    all.push(...d); frames += d.length;
  }
  all.sort((a, b) => a - b);
  const q = (p) => all[Math.min(all.length - 1, Math.floor(p * all.length))].toFixed(1);
  const dropped = all.filter((x) => x > 25).length;
  rows.push(`| ${demo.replace('&panel=width', ' (width)')} | ${lang} | ${all.length} | ${(layouts / RUNS).toFixed(0)} | ${q(0.5)} | ${q(0.95)} | ${all[all.length - 1].toFixed(1)} | ${dropped} |`);
}
console.log(`Chromium ${ver}, headed on Xvfb, CPU throttled 4x, ${RUNS} runs each\n`);
console.log('| Demo | Lang | Frames | Layouts per run | Median ms | p95 ms | Max ms | Over 25 ms |\n| --- | --- | --- | --- | --- | --- | --- | --- |');
console.log(rows.join('\n'));
await browser.close();
