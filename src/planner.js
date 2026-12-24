/* The power calculator: a design, its numbers, and the sample size that follows. The calculations are in plans.js.
   The texts are in lang/<code>-tools.js (plan); the numbers of a design get their label from plan.p.<name>. */
'use strict';
const PL = { k: 'two', v: {}, pw: 80, a: .05, loss: 0, own: '' };
const pT = (k, v) => T('plan.' + k, v), pE = (k, v) => esc(pT(k, v));
const PSEE = { two: ['18.1', '4.4'], paired: ['18.3', '5.1'], block: ['18.3', '10.3'], multi: ['18.3', '7.2'], main: ['18.3', '10.4'], inter: ['18.3', '13.1'], nested: ['18.4', '18.3', '10.2'], prop: ['5.4', '9.2'], count: ['9.5', '9.4'], surv: ['15.3', '15.2'], cor: ['3.1', '3.2'] };
const plNum = s => { const t = String(s).trim().replace(/[\s\u00a0]/g, '').replace(',', '.').replace('−', '-'); return t === '' ? NaN : Number(t); };
const plShow = v => neg(+(+v).toPrecision(3)), plBig = v => v < 1e4 ? shownN(Math.round(v)) : shownN(+v.toPrecision(3));
/* the numbers as typed; null when one of them is impossible */
const plVals = k => { const o = {}, bad = []; for (const [n, [d, lo, hi]] of Object.entries(PLANS[k].p)) { const raw = PL.v[k] && PL.v[k][n] !== undefined ? PL.v[k][n] : d, v = plNum(raw); if (!(v >= lo && v <= hi) || (n === 'd' && v === 0)) bad.push(n); if ((n === 'k' || n === 'm') && v !== Math.round(v)) bad.push(n); o[n] = v; } if (!bad.length && PLANS[k].bad && PLANS[k].bad(o)) bad.push(PLANS[k].bad(o)); return { o, bad }; };
const plR = (k, o, a, pw) => {
  const q = v => +(+v).toPrecision(6), end = `sig.level = ${a}, power = ${pw}`, t = (d, sd, extra = '', al = `sig.level = ${a}`) => `power.t.test(delta = ${d}, sd = ${sd}, ${al}, power = ${pw}${extra})`;
  return R(...({
    two: () => [t(q(Math.abs(o.d)), q(o.sd)), '# n is the number per group'],
    paired: () => [`sd_difference <- ${q(o.sd)} * sqrt(2 * (1 - ${q(o.r)}))`, t(q(Math.abs(o.d)), 'sd_difference', ', type = "paired"'), '# n is the number of pairs'],
    block: () => [`sd_within <- sqrt(${q(o.sd)}^2 - ${q(o.sb)}^2)      # what blocking leaves over`, t(q(Math.abs(o.d)), 'sqrt(2) * sd_within', ', type = "paired"'), '# n is the number of blocks'],
    multi: () => [t(q(Math.abs(o.d)), q(o.sd), '', `sig.level = ${a} / ${o.k}`), `# n is the number per group; there are ${o.k + 1} groups`],
    main: () => [`n <- ${t(q(Math.abs(o.d)), q(o.sd))}$n`, 'ceiling(n / 2)      # per cell: each level of a factor is spread over two cells'],
    inter: () => [t(q(Math.abs(o.d)), `sqrt(2) * ${q(o.sd)}`), '# n is the number per cell'],
    nested: () => [`sd_unit_mean <- sqrt(${q(o.sp)}^2 + ${q(o.ss)}^2 / ${o.m})`, t(q(Math.abs(o.d)), 'sd_unit_mean'), '# n is the number of pots, cages, or dishes per group'],
    prop: () => [`power.prop.test(p1 = ${q(o.p1)}, p2 = ${q(o.p2)}, ${end})`, '# n is the number per group'],
    count: () => [`z2 <- (qnorm(1 - ${a} / 2) + qnorm(${pw}))^2`, `z2 * (1 / ${q(o.m1)} + 1 / ${q(o.m2)} + 2 / ${q(o.th)}) / log(${q(o.m1)} / ${q(o.m2)})^2      # per group`],
    surv: () => [`z2 <- (qnorm(1 - ${a} / 2) + qnorm(${pw}))^2`, `events <- ceiling(4 * z2 / log(${q(o.hr)})^2)`, 'events', `ceiling(events / ${q(o.ev / 100)})      # subjects, both groups together`],
    cor: () => [`pwr::pwr.r.test(r = ${q(o.r)}, ${end})`]
  }[k]()));
};
PAGES.power = q => {
  const u = new URLSearchParams(q); if (PLANS[u.get('design')]) PL.k = u.get('design'); for (const n of Object.keys(PLANS[PL.k].p)) if (u.has(n)) (PL.v[PL.k] = PL.v[PL.k] || {})[n] = u.get(n); if ([80, 90, 95].includes(+u.get('power'))) PL.pw = +u.get('power'); if ([.1, .05, .01, .001].includes(+u.get('alpha'))) PL.a = +u.get('alpha'); if (u.has('loss')) PL.loss = u.get('loss'); if (u.has('own')) PL.own = u.get('own'); planPage();
};
function planPage() {
  const k = PL.k, X = PLANS[k], field = (n, v, lab, ph = '') => `<label>${lab}<input class="field" type="text" inputmode="decimal" autocomplete="off" data-plan="${n}" value="${esc(lang === 'en' ? v : String(v).replace('.', ','))}" placeholder="${ph}"></label>`, list = (n, a, now, f) => `<label>${pE(n)}<select data-plan="${n}">${a.map(v => `<option value="${v}"${v === now ? ' selected' : ''}>${esc(lang === 'en' ? f(v) : f(v).replace('.', ','))}</option>`).join('')}</select></label>`;
  document.title = pT('title'); $('main').innerHTML = `<div class="wrap"><h1>${pE('title')}</h1><p class="lead">${pE('lead')}</p><h2>${pE('design')}</h2><div class="opts">${Object.keys(PLANS).map(d => `<button type="button" class="opt${d === k ? ' on' : ''}" data-design="${d}" aria-pressed="${d === k}">${pE(`d.${d}.name`)}</button>`).join('')}</div>
    <p class="gap">${pE(`d.${k}.what`)}</p><div class="nums">${Object.keys(X.p).map(n => field(n, PL.v[k] && PL.v[k][n] !== undefined ? PL.v[k][n] : X.p[n][0], T(`plan.d.${k}.${n}`) === `plan.d.${k}.${n}` ? pE('p.' + n) : pE(`d.${k}.${n}`))).join('')}</div>
    <div class="nums">${list('power', [80, 90, 95], PL.pw, v => v + '%')}${list('alpha', [.1, .05, .01, .001], PL.a, v => String(v))}${field('loss', PL.loss, pE('loss'))}${field('own', PL.own, pE('own'), pE('any'))}</div><div id="plan" aria-live="polite"></div></div>`; planDraw();
}
function planDraw() {
  const k = PL.k, X = PLANS[k], { o, bad } = plVals(k), el = $('#plan'), loss = plNum(PL.loss === '' ? 0 : PL.loss), own = plNum(PL.own); document.querySelectorAll('[data-plan]').forEach(e => e.setAttribute('aria-invalid', bad.includes(e.dataset.plan) || (e.dataset.plan === 'loss' && !(loss >= 0 && loss < 95)) || (e.dataset.plan === 'own' && PL.own !== '' && !(own >= (X.lo || 2) && own <= 1e6)))); if (web) try { const u = new URLSearchParams({ design: k, ...Object.fromEntries(Object.keys(X.p).map(n => [n, isFinite(o[n]) ? o[n] : X.p[n][0]])), power: PL.pw, alpha: PL.a }); if (loss) u.set('loss', loss); if (PL.own) u.set('own', PL.own); history.replaceState(null, '', '#power?' + u); } catch (e) { /* not possible in every embedded view */ }
  if (bad.length || !(loss >= 0 && loss < 95)) { el.innerHTML = `<div class="card"><p class="bad">${pE(bad.includes('sb') ? 'badblock' : ['p2', 'm2', 'hr', 'r', 'd'].includes(bad[0]) && X.p[bad[0]] ? 'badsame' : 'bad')}</p></div>`; return; }
  const pw = PL.pw / 100, a = PL.a, raw = planN(k, o, pw, a); if (!(raw < 1e7)) { el.innerHTML = `<div class="card"><p class="bad">${pE('toomany')}</p></div>`; return; }
  const n = planUp(k, o, raw), c = X.count(n, o), begin = Math.ceil(n / (1 - loss / 100) - 1e-9), v = { ...Object.fromEntries(Object.entries(o).map(([q, x]) => [q, plShow(x)])), n: plBig(n), pw: PL.pw, a, g: k === 'multi' ? o.k + 1 : '', l: plShow(loss), b: plBig(begin), ...Object.fromEntries(Object.entries(c).map(([q, x]) => ['t' + q, plBig(x)])) };
  const mine = own >= (X.lo || 2) && own <= 1e6 ? own : 0, eff = mine ? planEff(k, o, mine, pw, a) : NaN, f = q => X.power(o, Math.max(X.lo || 2, q), a), [key, no] = X.eff(o), log = key === 'm2' || key === 'hr', scale = q => log ? no * (o[key] / no) ** q : no + (o[key] - no) * q, noise = ['sd', 'sb', 'sp', 'ss'].filter(q => q in o), need = p => plBig(planUp(k, p, planN(k, p, pw, a)));
  const lo = X.lo || 2, hi = Math.max(raw * 2.2, mine * 1.15, lo + 6), chart = w => { const P = new Plot({ w, h: 300, x: [0, hi], y: [0, 1.02], mt: 36 }), pts = many(46, i => { const q = lo + (hi - lo) * (i / 45) ** 1.6; return [q, f(q)]; }); P.axes({ xl: pT(`d.${k}.n`), yl: pT('power'), yt: [0, .2, .4, .6, .8, 1], fy: pcAxis, fx: shownN }).hl(pw, 'drop').path(pts, 'line blue').dot(raw, f(raw), 8, 'pt orange'); if (mine) P.dot(mine, f(mine), 8, 'pt hollow'); return P.svg(pT('power')); };
  el.innerHTML = `<section class="card"><p class="verdict">${pE(`d.${k}.ans`, v)}</p>${loss ? `<p>${pE(`lossy`, v)}</p>` : ''}${mine ? `<p><b>${pE('withown', { n: plBig(mine), pw: pct(f(mine)) })}</b> ${isFinite(eff) ? pE(`d.${k}.eff`, { e: plShow(eff), pw: PL.pw }) : pE('noeff', { pw: PL.pw })}</p>` : ''}</section>
    <div class="cols"><div><div class="figure"><div class="chart"></div>${legend(['orange', pT('needed')], ...(mine ? [['avgk', pT('mine')]] : []), ['drop', pT('wanted')])}</div></div><div>${table([pT('guess'), pT(`d.${k}.n`)], [[pT('asis'), plBig(n)], [pT('smaller'), need({ ...o, [key]: scale(.75) })], ...(noise.length ? [[pT('noisier'), need({ ...o, ...Object.fromEntries(noise.map(q => [q, o[q] * 1.25])) })]] : [])], pT('wrong'))}<p>${pE(`d.${k}.mind`)}</p></div></div>
    <div class="cols"><section><h2>${pE('report')}</h2><p>${pE('reporthow')}</p><p class="say" id="plansay">${pE(`d.${k}.say`, v)}${loss ? ' ' + pE('saylost', v) : ''}</p><button type="button" class="btn" data-copy="plansay">${pE('copysay')}</button></section>
    <section><h2>${pE('learn')}</h2><ul class="see">${PSEE[k].map(i => `<li><a href="${href(i)}">${i.replace('.', '.\u2060')} ${esc(T(`exp.${i}.title`))}</a></li>`).join('')}</ul><details class="code"><summary>${U('rcode')}</summary><pre id="rcode" tabindex="0">${esc(plR(k, o, a, pw))}</pre><button type="button" class="btn" data-copy="rcode">${U('copy')}</button></details></section></div>`;
  const box = $('.chart', el); box.innerHTML = chart(Math.max(260, Math.floor(box.clientWidth))); decimals(el);
}
document.addEventListener('input', e => { const n = e.target.dataset && e.target.dataset.plan; if (!n) return; const v = e.target.value; if (n === 'power') PL.pw = +v; else if (n === 'alpha') PL.a = +v; else if (n === 'loss' || n === 'own') PL[n] = v; else (PL.v[PL.k] = PL.v[PL.k] || {})[n] = v; planDraw(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-design]'); if (!b) return; const was = PL.v[PL.k] || {}; PL.k = b.dataset.design; const now = PL.v[PL.k] = PL.v[PL.k] || {}; for (const n of ['d', 'sd']) if (n in PLANS[PL.k].p && was[n] !== undefined) now[n] = was[n]; const y = scrollY; planPage(); scrollTo(0, y); $(`[data-design=${PL.k}]`).focus({ preventScroll: true }); });
addEventListener('resize', () => { if ($('#plan')) planDraw(); });
