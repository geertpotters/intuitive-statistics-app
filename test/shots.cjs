const { chromium } = require('playwright'); const path = require('path'), lang = (process.argv.find(a => a.startsWith('lang=')) || 'lang=en').slice(5), dir = '/tmp/shots' + (process.env.EDITION ? '-' + process.env.EDITION : '') + (lang === 'en' ? '' : '-' + lang), own = process.env.EDITION ? `src/editions/${process.env.EDITION}/` : 'src/'; /* [EDITION=mariners] node test/shots.cjs [lang=nl] [1,2] [icons] */
(async () => {
  const b = await chromium.launch(); const f = 'file://' + path.resolve(`dist/${process.env.EDITION || 'statistics'}-app.html`), errs = [];
  if (process.argv.includes('icons')) { const p = await b.newPage(); for (const s of [192, 512]) { await p.setViewportSize({ width: s, height: s }); await p.setContent(`<style>body{margin:0}svg{display:block;width:${s}px}</style>` + require('fs').readFileSync(own + 'icon.svg', 'utf8')); await p.screenshot({ path: `${own}icon-${s}.png` }); } }
  const only = process.argv.find(a => /^\d[\d,|]*$/.test(a)), q = await b.newPage(); await q.goto(f); const ids = ['', ...(await q.evaluate(() => all()))].filter(i => !only || only.split(',').includes(i.split('.')[0])); require('fs').mkdirSync(dir, { recursive: true });
  await Promise.all([['d', 1200, 'light'], ['m', 390, 'light'], ['k', 390, 'dark']].map(async ([n, w, cs]) => {
    const p = await b.newPage({ viewport: { width: w, height: 850 }, colorScheme: cs, locale: lang }); p.on('pageerror', e => errs.push(n + e)); p.on('console', m => m.type() === 'error' && errs.push(n + m.text()));
    for (const id of ids) {
      await p.goto(f + '#' + id.replace('.', '-')); await p.waitForTimeout(150);
      if (id === '1.2') { await p.click('[data-act=thousand]'); } if (id === '9.1') await p.click('[data-act=fit]'); if (id === '9.5') await p.click('[data-act=many]');
      if (id === '1.1') for (let i = 0; i < 8; i++) await p.click('[data-act=again]');
      if (id) await p.click('.predict .opt'); const g = p.locator('[data-grab]').first(); if (await g.count()) { await g.focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowUp'); }
      if (id) { const bad = await p.evaluate(() => { const o = []; document.querySelectorAll('#fig svg').forEach(s => { const r = s.getBoundingClientRect(), t = [...s.querySelectorAll('text')].map(e => [e.textContent, e.getBoundingClientRect()]).filter(v => v[1].width); t.forEach(([a, x], i) => { if (x.left < r.left - 2 || x.right > r.right + 2 || x.top < r.top - 3 || x.bottom > r.bottom + 3) o.push('outside: ' + a); t.slice(i + 1).forEach(([c, y]) => { if (Math.min(x.right, y.right) - Math.max(x.left, y.left) > 2 && Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 5) o.push('overlap: ' + a + ' | ' + c); }); }); }); return o.slice(0, 5); }); bad.forEach(m => errs.push(`${n} ${id} ${m}`)); }
      const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 0) errs.push(`${n} ${id} overflow ${o}`);
      await p.screenshot({ path: `${dir}/${n}-${id || 'home'}.jpg`, type: 'jpeg', quality: 70, fullPage: true });
    }
  })); console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close();
})();
