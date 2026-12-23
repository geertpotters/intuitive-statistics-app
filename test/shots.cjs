const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const f = 'file://' + path.resolve('dist/statistics-app.html'), errs = [];
  if (process.argv.includes('icons')) { const p = await b.newPage(); for (const s of [192, 512]) { await p.setViewportSize({ width: s, height: s }); await p.setContent(`<style>body{margin:0}svg{display:block;width:${s}px}</style>` + require('fs').readFileSync('src/icon.svg', 'utf8')); await p.screenshot({ path: `src/icon-${s}.png` }); } }
  const ids = ['', '1.1', '1.2', '1.3', '1.4', '9.1', '9.2', '9.3', '9.4', '9.5'];
  await Promise.all([['d', 1200, 'light'], ['m', 390, 'light'], ['k', 390, 'dark']].map(async ([n, w, cs]) => {
    const p = await b.newPage({ viewport: { width: w, height: 850 }, colorScheme: cs }); p.on('pageerror', e => errs.push(n + e)); p.on('console', m => m.type() === 'error' && errs.push(n + m.text()));
    for (const id of ids) {
      await p.goto(f + '#' + id.replace('.', '-')); await p.waitForTimeout(150);
      if (id === '1.2') { await p.click('[data-act=thousand]'); } if (id === '9.1') await p.click('[data-act=fit]'); if (id === '9.5') await p.click('[data-act=many]');
      if (id === '1.1') for (let i = 0; i < 8; i++) await p.click('[data-act=again]');
      if (id) await p.click('.opt');
      const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 0) errs.push(`${n} ${id} overflow ${o}`);
      await p.screenshot({ path: `/tmp/shots/${n}-${id || 'home'}.jpg`, type: 'jpeg', quality: 70, fullPage: true });
    }
  })); console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close();
})();
