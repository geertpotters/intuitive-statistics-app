/* Presses every button of every experiment once, on a phone screen, and walks through 8.1. */
const { chromium } = require('playwright'), path = require('path'), lang = process.argv[2] || 'en';
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 390, height: 850 }, hasTouch: true, locale: lang }), f = 'file://' + path.resolve(`dist/${process.env.EDITION || 'statistics'}-app.html`), err = []; let id = '', n = 0; p.on('pageerror', e => err.push(id + ' ' + e.message)); await p.goto(f);
  for (id of await p.evaluate(() => all())) {
    await p.goto(f + '#' + id.replace('.', '-')); await p.waitForTimeout(60); const slow = [];
    for (const sel of ['.act', '[data-pick]', '.nud', '.ctls input[type=radio]']) for (let i = 0; i < await p.locator(sel).count(); i++) { const t = await p.evaluate(async ([s, i]) => { const e = document.querySelectorAll(s)[i], t = performance.now(); e.click(); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); return performance.now() - t; }, [sel, i]); n++; if (t > 700) slow.push(`${sel} ${i}: ${Math.round(t)} ms`); }
    const w = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, /NaN|undefined|Infinity/.exec(document.querySelector('main').innerText)]); if (w[0] > 0) err.push(id + ' too wide: ' + w[0]); if (w[1]) err.push(id + ' ' + w[1]); if (slow.length) console.log('slow', id, slow.join(', '));
  }
  const has = i => p.evaluate(i => all().includes(i), i);
  if (await has('8.1')) { id = '8.1'; await p.goto('about:blank'); await p.goto(f + '#8-1'); for (let k = 0; k < 7; k++) { await p.click(`[data-pick=a${await p.evaluate(k => GOOD8[k], k)}]`); if (k < 6) await p.click('[data-pick=next]'); } if (!/7 \/ 7.*7 \/ 7/s.test(await p.innerText('#reads'))) err.push('8.1 does not end at 7 / 7'); }
  if (await has('12.2')) { id = '12.2'; await p.goto(f + '#12-2'); await p.fill('#gene', 'SEPT9'); await p.press('#gene', 'Enter'); if (!/9-Sep/.test(await p.innerText('#fig'))) err.push('12.2 typed name'); }
  console.log(`${n} buttons`); console.log(err.length ? err.join('\n') : 'no errors'); await b.close();
})();
