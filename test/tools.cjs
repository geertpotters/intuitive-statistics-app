/* The exercises, the test guide, the page for own data, and the teaching mode. Every text must be complete, every right
   answer accepted, and every known mistake recognised. With a folder as argument it also writes the R code and the
   example data there, so that they can be run. Run after node build.mjs: [EDITION=mariners] node test/tools.cjs [language] [folder] */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const lang = process.argv[2] || 'en', dir = process.argv[3];
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1000, height: 900 }, locale: lang }), err = []; p.on('pageerror', e => err.push(e.stack)); p.on('console', m => m.type() === 'error' && err.push(m.text()));
  const home = 'file://' + path.resolve(__dirname, `../dist/site/${process.env.EDITION ? process.env.EDITION + '/' : ''}index.html`); await p.goto(home); await p.waitForTimeout(300);
  const bad = await p.evaluate(() => {
    const bad = {}, BAD = /undefined|NaN|\{\w+\}|\[object|Infinity|\b(guide|data|work|ex|exp|ui)\.\w+\./, note = (k, x) => { bad[k] = bad[k] || String(x).slice(0, 300); }, chk = (k, s) => { if (!s || BAD.test(s)) note(k, s); };
    /* exercises */
    for (let m = 1; m <= 19; m++) { PAGES.exercises('m=' + m); for (const id of exIds(m)) for (let i = 0; i < 80; i++) {
      const card = () => document.getElementById('ex-' + id), K = k => `${id} ${k}`; exNew(id); const q = W.now[id], opt = k => (q.lit && q.lit[k]) || exSay(id, q, 'o.' + k);
      for (const k of ['t', 'q', 'hint']) chk(K(k), exSay(id, q, k)); chk(K('ok'), exOK(id, q)); const traps = q.opts ? q.opts.filter(k => k !== q.ans) : Object.keys(q.traps || {}); for (const k of traps) if (!(q.w === 'why')) chk(K('w.' + k), exSay(id, q, 'w.' + k));
      if (q.opts) { if (!q.opts.includes(q.ans)) note(K('answer is no option'), q.ans); q.opts.forEach(k => chk(K('o.' + k), opt(k))); if (new Set(q.opts.map(opt)).size < q.opts.length) note(K('same option twice'), q.opts.map(opt)); } if (i > 9) continue;
      exDraw(id); chk(K('card'), card().innerText); const tol = q.tol !== undefined ? q.tol : Math.max(.005, Math.abs(q.ans) * .0101);
      for (const k of traps) { if (!q.opts && Math.abs(q.traps[k] - q.ans) <= tol) continue; exReply(id, q.opts ? k : String(+(+q.traps[k]).toPrecision(4))); if (W.now[id].done) note(K('mistake accepted: ' + k), q.traps && q.traps[k]); else if (!q.opts && !Object.keys(q.traps).some(t => card().querySelector('.reply').innerText.replace(/\u2060/g, '').replace(/(\d)\.(?=\d)/g, '$1,').includes(exSay(id, q, 'w.' + t).replace(/\u2060/g, '').replace(/(\d)\.(?=\d)/g, '$1,')))) note(K('mistake not recognised: ' + k), card().querySelector('.reply').innerText); }
      exReply(id, q.opts ? q.ans : String(+(+q.ans).toPrecision(5)).replace('.', ',')); if (!W.now[id].done) note(K('right answer refused'), q.ans); chk(K('end'), card().innerText);
    } }
    /* guide: every road to every method */
    const seen = new Set(), walk = (at, way) => { if (!GUIDE.go[at]) { seen.add(at); PAGES.guide('a=' + way.join('.')); chk('guide ' + way.join('.'), $('#guide').innerText); if (!$('#leaf')) note('guide ' + way.join('.'), 'no method'); return; } for (const a in GUIDE.go[at]) walk(GUIDE.go[at][a], [...way, a]); }; walk(GUIDE.start, []);
    for (const k in GUIDE.leaf) if (!seen.has(k)) note('guide ' + k, 'cannot be reached'); return bad;
  });
  for (const k in bad) console.log('FAIL', k, '|', bad[k]);
  /* power calculator: every design, with a loss, an own number, and other settings */
  const plan = await p.evaluate(() => { const o = []; let n = 0; for (const k in PLANS) for (const x of ['', '&loss=20&own=12', '&power=95&alpha=0.001&own=500']) { PL.loss = 0; PL.own = ''; PAGES.power('design=' + k + x); const t = $('main').innerText + $('#plan').innerHTML + $('#rcode').textContent, m = /.{0,50}(undefined|NaN|\{\w+\}|Infinity|\bplan\.\w+).{0,30}/.exec(t); n++; if (m || !$('.verdict')) o.push(k + x + ' ' + (m ? m[0] : 'no answer')); } PL.k = 'two'; PL.pw = 80; PL.a = .05; PL.loss = 0; PL.own = ''; planPage(); if (!/37/.test($('.verdict').innerText)) o.push('two groups should be 37'); return [n, o]; });
  plan[1].forEach(x => console.log('FAIL power', x)); if (plan[1].length) bad.power = 1; console.log(`${plan[0]} settings of the power calculator`);
  /* own data: every view of every example, with every setting */
  let n = 0; for (const ex of await p.evaluate(() => Object.keys(EXAMPLES))) {
    await p.evaluate(e => { DATA.d = null; location.hash = '#data'; dataPage(); }, ex); await p.waitForTimeout(50); await p.click(`[data-example="${ex}"]`); if (dir) fs.writeFileSync(path.join(dir, ex + '.csv'), await p.evaluate(e => EXAMPLES[e](), ex));
    for (const v of await p.$$eval('[data-view]:not(:disabled)', a => a.map(x => x.dataset.view))) {
      await p.click(`[data-view="${v}"]`); const look = async t => { const s = await p.evaluate(() => $('main').innerText + $('#rcode').textContent + $('#fig').innerHTML); n++; if (/undefined|NaN|\{\w+\}|\[object|Infinity/.test(s)) console.log('FAIL', ex, v, t, s.match(/.{60}(undefined|NaN|\{\w+\}|\[object|Infinity).{40}/s)?.[0]); const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (o > 0) console.log('FAIL too wide', ex, v, o); };
      await look('start'); if (dir) { fs.writeFileSync(path.join(dir, `${ex}-${v}.R`), await p.textContent('#rcode')); fs.writeFileSync(path.join(dir, `${ex}-${v}.txt`), await p.evaluate(() => $('.read, dl') ? $('dl').innerText : '')); }
      for (const a of await p.$$eval('[data-act]', x => x.map(y => y.dataset.act))) { await p.click(`[data-act="${a}"]`); await look(a); }
      for (const [nm, val] of await p.$$eval('#data input[type=radio], main input[type=radio]', x => x.map(y => [y.name, y.value]))) { await p.evaluate(([a, c]) => $(`input[name="${a}"][value="${c}"]`).click(), [nm, val]); await look(nm + '=' + val); }
    }
  }
  /* teaching mode: every experiment fits on a projector */
  await p.setViewportSize({ width: 1280, height: 720 }); const ids = await p.evaluate(() => { location.hash = '#1-1?teach=1'; return all(); }); for (const id of ids) { await p.evaluate(i => { location.hash = '#' + i.replace('.', '-') + '?teach=1'; }, id); await p.waitForTimeout(30); const o = await p.evaluate(() => ({ big: document.documentElement.classList.contains('big'), w: document.documentElement.scrollWidth - innerWidth, h: document.documentElement.scrollHeight - innerHeight, fig: $('#fig').getBoundingClientRect().bottom - innerHeight })); if (!o.big || o.w > 0 || o.fig > 2 || o.h > 0) console.log('note', id, JSON.stringify(o)); }
  console.log(`${lang}: ${Object.keys(bad).length} problems in texts and answers, ${n} views of own data, ${ids.length} experiments in teaching mode, script errors: ${err.length}`); err.slice(0, 5).forEach(e => console.log(e)); await b.close();
})();
