// Measures WCAG 2 contrast of the new tab's text over the real rendered picture:
//   node tools/check-contrast.mjs [screen,...] [en-light,ar-dark,...]
// For each text run on the new tab's cards and search box it renders the page once with every glyph hidden (the
// fills, blur and picture stay), then reads every background pixel under the run and composites the run's own colour
// over it. The worst pixel counts, not the average. Body text needs 4.5:1, large text (24 px, or 18.66 px bold) 3:1.
// Needs playwright@1.61.1 (as render.mjs). Exit 1 on any failure. homepage/tests/preview/render.mjs imports measure()
// to check the shipped new tab the same way.
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

/**
 * The worst contrast of every text run inside `scope` on the page as it is now drawn. `hide` names the pictures and
 * icons inside it to hide with the glyphs. Leaves the page with its glyphs hidden: reload it before the next capture.
 */
export async function measure(page, scope, hide) {
  const runs = await page.evaluate((scope) => {
    const out = [];
    for (const root of document.querySelectorAll(scope)) {
      const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n; n = walk.nextNode()) {
        const text = n.textContent.trim();
        if (!text) continue;
        const el = n.parentElement, cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none') continue;
        const r = document.createRange(); r.selectNodeContents(n);
        // Text cut off by an ellipsis or an overflow clip is not drawn: keep only the part inside every clipping box
        let clip = [0, 0, innerWidth, innerHeight];
        for (let a = el; a && a !== document.body; a = a.parentElement) {
          if (getComputedStyle(a).overflow === 'visible') continue;
          const b = a.getBoundingClientRect();
          clip = [Math.max(clip[0], b.left), Math.max(clip[1], b.top), Math.min(clip[2], b.right), Math.min(clip[3], b.bottom)];
        }
        const rects = [...r.getClientRects()]
          .map((b) => [Math.max(b.left, clip[0]), Math.max(b.top, clip[1]), Math.min(b.right, clip[2]), Math.min(b.bottom, clip[3])])
          .map(([l, t, rr, bb]) => [l, t, rr - l, bb - t])
          .filter(([, , w, h]) => w > 1 && h > 1);
        if (rects.length) out.push({ text: text.slice(0, 40), color: cs.color, size: parseFloat(cs.fontSize), weight: parseInt(cs.fontWeight, 10), rects });
      }
    }
    return out;
  }, scope);
  // The same page with no glyphs: what each run actually sits on
  await page.addStyleTag({ content: `${scope.split(',').map((x) => x + ' *').join(',')}, ${scope} { color: transparent !important; -webkit-text-fill-color: transparent !important; } ${hide} { visibility: hidden !important; }` });
  await page.waitForTimeout(100);
  const shot = (await page.screenshot()).toString('base64');
  const result = await page.evaluate(async ({ shot, runs }) => {
    const img = new Image(); img.src = `data:image/png;base64,${shot}`; await img.decode();
    const c = new OffscreenCanvas(img.width, img.height), g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, img.width, img.height).data;
    const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    const lum = (r, gg, b) => 0.2126 * lin(r) + 0.7152 * lin(gg) + 0.0722 * lin(b);
    const parse = (s) => { const m = s.match(/[\d.]+/g).map(Number); return { r: m[0], g: m[1], b: m[2], a: m.length > 3 ? m[3] : 1 }; };
    return runs.map((run) => {
      const col = parse(run.color);
      let worst = Infinity;
      for (const [x, y, w, h] of run.rects) {
        for (let yy = Math.max(0, Math.floor(y)); yy < Math.min(img.height, Math.ceil(y + h)); yy++)
          for (let xx = Math.max(0, Math.floor(x)); xx < Math.min(img.width, Math.ceil(x + w)); xx++) {
            const i = (yy * img.width + xx) * 4, br = px[i], bg = px[i + 1], bb = px[i + 2];
            const tl = lum(col.a * col.r + (1 - col.a) * br, col.a * col.g + (1 - col.a) * bg, col.a * col.b + (1 - col.a) * bb);
            const bl = lum(br, bg, bb);
            const cr = (Math.max(tl, bl) + 0.05) / (Math.min(tl, bl) + 0.05);
            if (cr < worst) worst = cr;
          }
      }
      const large = run.size >= 24 || (run.size >= 18.66 && run.weight >= 700);
      return { ...run, worst: Math.round(worst * 100) / 100, need: large ? 3 : 4.5 };
    });
  }, { shot, runs });
  return result;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { createRequire } = await import('node:module');
  const { chromium } = createRequire(resolve(process.cwd(), 'noop.js'))('playwright');
  const dir = process.env.MOCKUPS || fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
  const screens = (process.argv[2] || 'newtab,newtab-on,newtab-sidebar').split(',');
  const variants = (process.argv[3] || 'en-light,en-dark,ar-light,ar-dark').split(',');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 });
  let failures = 0;
  for (const s of screens) for (const v of variants) {
    const [lang, theme] = v.split('-');
    await page.emulateMedia({ colorScheme: theme });
    await page.goto(`file://${resolve(dir, 'everywhere.html')}?screen=${s}&lang=${lang}&theme=${theme}`);
    await page.waitForSelector('html[data-ready]', { state: 'attached', timeout: 8000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(200);
    const result = await measure(page, '.home .hcard, .home .search', '.home .ic, .home .search img, .home .hcard img');
    failures += report(`${s} ${v}`, result);
  }
  await browser.close();
  process.exit(failures ? 1 : 0);
}

/** Prints one line per page and one per failing run; returns the number of failures. */
export function report(name, result) {
  const bad = result.filter((r) => r.worst < r.need);
  const low = result.reduce((m, r) => (r.worst < m.worst ? r : m), { worst: Infinity, text: '' });
  console.log(`${name}: ${result.length} runs, worst ${low.worst.toFixed(2)}:1 "${low.text}"${bad.length ? `, ${bad.length} below AA` : ''}`);
  for (const r of bad) console.log(`  FAIL ${r.worst}:1 < ${r.need} "${r.text}" (${r.size}px, ${r.color})`);
  return bad.length;
}
