/* [EDITION=mariners] node test/site.cjs
   The website version: offline after the first visit, shared settings, back button, copying R code. */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs');
const ED = process.env.EDITION, URL0 = 'http://localhost:8123/' + (ED ? ED + '/' : ''), [A, B, TOP] = ED ? [30, 35, 60] : [60, 70, 120]; /* spreads that the slider of 1.2 knows */
(async () => {
  const srv = http.createServer((q, r) => { const f = 'dist/site' + q.url.split('?')[0].replace(/\/$/, '/index.html'); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.setHeader('content-type', { html: 'text/html', js: 'text/javascript', svg: 'image/svg+xml', png: 'image/png' }[f.split('.').pop()] || 'application/json'); r.end(fs.readFileSync(f)); }).listen(8123);
  const b = await chromium.launch(), c = await b.newContext({ permissions: ['clipboard-read', 'clipboard-write'] }), p = await c.newPage(), ok = (n, v) => console.log(v ? 'ok  ' : 'FAIL', n), err = []; p.on('pageerror', e => err.push(e));
  await p.goto(URL0); await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(400);
  await p.goto(`${URL0}#1-2?sd=${A}&n=20&shape=two&seed=4`); ok('settings from a link', await p.textContent('#o-n') === '20' && await p.isChecked('input[value=two]'));
  await p.click('[data-nud=n][data-d="1"]'); ok('slider button', await p.textContent('#o-n') === '30'); ok('address follows', p.url().includes('n=30'));
  await p.focus('#p-sd'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(60); ok('keyboard on slider', await p.textContent('#o-sd') === String(B));
  await p.click('#share'); await p.check('#sbig'); await p.click('#slink'); const l = await p.evaluate(() => navigator.clipboard.readText()); ok('copied link', l.includes('#1-2?') && l.includes('sd=' + B) && l.includes('teach=1')); await p.click('#sx');
  await p.goto(l); ok('link opens teaching mode', await p.evaluate(b => document.documentElement.classList.contains('big') && $('#o-sd').textContent === String(b), B)); await p.keyboard.press('PageDown'); await p.waitForTimeout(60); ok('remote control: next', p.url().includes('#1-3')); await p.keyboard.press('Escape'); await p.goto(`${URL0}#1-2?sd=${B}&n=30`);
  if (!ED) { fs.writeFileSync('/tmp/semicolon.csv', '\ufeffgroep;gewicht\na;1,5\na;2,5\na;3,1\nb;4,5\nb;5,5\nb;NA\nb;6,2\n'); await p.goto(URL0 + '#data'); await p.setInputFiles('#csv', '/tmp/semicolon.csv'); await p.waitForSelector('#rcode', { state: 'attached' }); await p.click('[data-view=compare]'); ok('own file with decimal commas', (await p.textContent('#reads')).includes('3.03') && (await p.textContent('#rcode')).includes('read_csv2')); await p.goto(`${URL0}#1-2?sd=${B}&n=30`); }
  await p.click('.code summary'); await p.click('#copy'); ok('copied R code', new RegExp(`sd = ${B}|${B} \\*`).test(await p.evaluate(() => navigator.clipboard.readText())));
  await p.goto(URL0 + '#1-2?n=abc&sd=999&shape=<b>'); ok('nonsense in a link is ignored', await p.textContent('#o-sd') === String(TOP) && await p.textContent('#o-n') === "30");
  await p.click('.steps .main'); ok('next', p.url().includes('#1-3')); await p.goBack(); ok('back', p.url().includes('#1-2'));
  await c.setOffline(true); srv.close(); srv.closeAllConnections(); await p.reload(); ok('offline reload', await p.isVisible('#fig svg')); ok('no script errors', !err.length); await b.close();
})();
