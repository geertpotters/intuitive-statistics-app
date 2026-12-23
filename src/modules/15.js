'use strict';
/* ---------- Module 15 ---------- */
/* the steps of a Kaplan-Meier curve up to the last observation */
const stairs = (k, key = 's') => { const o = [[0, 1]]; let y = 1; k.forEach(r => { o.push([r.t, y]); if (r[key] !== y) { y = r[key]; o.push([r.t, y]); } }); return o; };
const kmBand = (p, k, c) => { const P = a => a.map(v => p.sx(v[0]).toFixed(1) + ' ' + p.sy(v[1]).toFixed(1)), q = k.filter(r => r.s > 0), lo = stairs(q, 'lo'), hi = stairs(q, 'hi'); return q.length ? p.add(`<path class="band ${c}" d="M${P(hi).join('L')}L${P(lo.reverse()).join('L')}Z"/>`) : p; };
const ticks = (p, k, c) => { k.forEach(r => r.c && p.add(`<path class="line thin ${c}" d="M${p.sx(r.t).toFixed(1)} ${(p.sy(r.s) - 6).toFixed(1)}v12"/>`)); return p; };
const med = v => isFinite(v) ? f1(v) : '…';
const pcAxis = v => Math.round(v * 100) + '%', PC = [0, .25, .5, .75, 1];
EXP['15.1'] = {
  params: { how: { opts: ['drop', 'event', 'keep'], def: 'drop' }, mean: { min: 2, max: 30, step: 1, def: 8 }, end: { min: 4, max: 60, step: 2, def: 14 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 1500), { mean, end } = s.p, t = many(60, () => mean * gexp(g)).sort((a, b) => a - b), e = t.map(v => +(v <= end)), x = t.map(v => Math.min(v, end)), ok = x.filter((_, i) => e[i]);
    const K = { keep: S.km(x, e), event: S.km(x, x.map(() => 1)), drop: ok.length ? S.km(ok, ok.map(() => 1)) : [] }; s.m = { t, e, x, K, d: ok.length, avg: { keep: ok.length ? S.sum(x) / ok.length : NaN, event: S.mean(x), drop: ok.length ? S.mean(ok) : NaN } };
  },
  draw(s, w) {
    const L = labs('15.1'), { how, mean, end } = s.p, { e, x, K, d, avg } = s.m, [w1, w2] = halves(w), p = new Plot({ w: w1, h: 330, ml: 14, x: [0, end * 1.12], y: [-1, 60], mt: 36 }); p.axes({ xl: L('x'), yt: null }).text(4, 18, L('lanes'), 'axl'); p.v(end, 'drop');
    x.forEach((v, i) => { const y = 59 - i, off = how === 'drop' && !e[i]; p.path([[0, y], [v, y]], 'line thin ' + (off ? 'soft' : e[i] ? 'orange' : 'ink')); if (e[i]) p.dot(v, y, 2.5, 'pt orange'); else if (how === 'event') p.dot(v, y, 3.5, 'pt red'); else p.add(`<path class="line thin ink" d="M${(p.sx(v) + 2).toFixed(1)} ${(p.sy(y) - 2.5).toFixed(1)}l4 2.5l-4 2.5"/>`); });
    const q = new Plot({ w: w2, h: 330, x: [0, end * 1.12], y: [0, 1.02], mt: 36 }); q.axes({ xl: L('x'), yl: L('y'), yt: PC, fy: pcAxis }); q.fn(v => Math.exp(-v / mean), 'truth').path(stairs(K[how]), 'line ' + (how === 'keep' ? 'ink' : 'red'));
    const row = k => [(k === how ? '▸ ' : '') + L('h.' + k), med(S.kmMedian(K[k])), isFinite(avg[k]) ? f1(avg[k]) : '…', pct(k === 'keep' ? 1 - d / 60 : 0)];
    return wrap2(p.svg(L('lanes')), q.svg(L('y'))) + legend(['orange', L('ger')], ['line ink', L('cen')], ['line blue', L('true')]) + table([L('m'), L('med'), L('avg'), L('left')], [row('drop'), row('event'), row('keep'), [L('truth'), f1(mean * Math.LN2), f1(mean), pct(Math.exp(-end / mean))]], L('cap'));
  },
  read: s => [['d', `${s.m.d} / 60`, 'orange'], ['c', `${60 - s.m.d} / 60`, 'ink']],
  r: p => HEAD(61) + R('library(survival)', '', `seeds <- tibble(true_day = rexp(60, 1 / ${p.mean}),`, `                day = pmin(true_day, ${p.end}),             # what you saw`, `                germinated = as.integer(true_day <= ${p.end}))`, '', ...(p.how === 'drop' ? ['# wrong: throw away what did not germinate', 'survfit(Surv(day, germinated) ~ 1, data = filter(seeds, germinated == 1))', ''] : p.how === 'event' ? ['# wrong: pretend that everything germinated on the last day', 'survfit(Surv(day) ~ 1, data = seeds)', ''] : []), '# right: keep them, and say that you stopped looking', 'fit <- survfit(Surv(day, germinated) ~ 1, data = seeds)', 'fit', 'plot(fit, mark.time = TRUE, xlab = "Day", ylab = "Proportion not yet germinated")')
};

EXP['15.2'] = {
  params: { band: { opts: ['no', 'yes'], def: 'no' } }, acts: ['again', 'all'],
  run(act, s) { const m = s.m; if (act === 'all') { m.e = m.e.map(() => 1); return; } if (m.seed === s.seed && m.t) return; const g = S.rng(s.seed + 1510); m.seed = s.seed; m.t = many(10, () => hold(Math.round(2 * 6 * gexp(g)) / 2, .5, 14)).sort((a, b) => a - b); m.e = m.t.map((v, i) => +(v < 14 && i !== 4)); },
  draw(s, w) {
    const L = labs('15.2'), { t, e } = s.m, k = S.km(t, e), p = s.m.P = new Plot({ w, h: 250, x: [0, 14.6], y: [.3, 10.7], mt: 36 }); p.axes({ yt: many(10, i => i + 1), fy: v => 11 - v, yl: L('lanes'), xt: [0, 2, 4, 6, 8, 10, 12, 14] });
    t.forEach((v, i) => { p.path([[0, 10 - i], [v, 10 - i]], 'line ' + (e[i] ? 'orange' : 'ink')); grab(p, v, 10 - i, String(i), 'pt ' + (e[i] ? 'orange' : 'hollow'), `${L('seed', { n: i + 1 })}: ${L('day', { d: v })}`, 9); });
    const q = new Plot({ w, h: 270, x: [0, 14.6], y: [0, 1.03], mt: 36 }); q.axes({ xl: L('x'), yl: L('y'), yt: PC, fy: pcAxis, xt: [0, 2, 4, 6, 8, 10, 12, 14] }); if (s.p.band === 'yes') kmBand(q, k, 'soft'); q.path(stairs(k), 'line ink'); ticks(q, k, 'ink');
    return p.svg(L('lanes')) + `<p class="legend">${esc(L('tog'))}</p><div class="opts">${e.map((v, i) => pick(String(i), String(i + 1), !v, 'mini')).join('')}</div>` + q.svg(L('y')) + legend(['orange', L('ger')], ['empty', L('cen')]) + table([L('day0'), L('risk'), L('ev'), L('step'), L('s')], k.filter(r => r.d).map(r => [neg(r.t), String(r.r), String(r.d), `× ${r.r - r.d}/${r.r}`, pct(r.s)]), L('cap'));
  },
  drag(s, id, px) { s.m.t[+id] = Math.round(2 * hold(back(s.m.P, px, 0)[0], .5, 14)) / 2; },
  pick(s, v) { s.m.e[+v] = 1 - s.m.e[+v]; },
  read(s) { const { t, e } = s.m, k = S.km(t, e), l = k[k.length - 1]; return [['ev', String(S.sum(e)), 'orange'], ['cen', String(10 - S.sum(e))], ['med', isFinite(S.kmMedian(k)) ? f1(S.kmMedian(k)) : labs('15.2')('not')], ['end', pct(l.s), 'ink']]; },
  r: (p, s) => R('library(tidyverse)', 'library(survival)', '', `seeds <- tibble(day = ${s && s.m.t ? vec(s.m.t) : 'c(1, 2, 3.5, 5, 6, 7, 9, 11, 14, 14)'},`, `                germinated = ${s && s.m.e ? vec(s.m.e, 0) : 'c(1, 1, 1, 1, 0, 1, 1, 1, 0, 0)'})`, '', 'fit <- survfit(Surv(day, germinated) ~ 1, data = seeds)', 'summary(fit)       # the table under the graph', 'fit                # with the median', `plot(fit, conf.int = ${p.band === 'yes' ? 'TRUE' : 'FALSE'}, mark.time = TRUE,`, '     xlab = "Day", ylab = "Proportion not yet germinated")')
};

EXP['15.3'] = {
  params: { a: { min: 2, max: 20, step: 1, def: 8 }, b: { min: 2, max: 20, step: 1, def: 5 }, n: { vals: [10, 20, 40, 60, 100, 200], def: 60 }, end: { min: 4, max: 40, step: 2, def: 14 } }, acts: ['again', 'many'],
  make(g, { a, b, n, end }) { const T = many(2 * n, i => (i < n ? a : b) * gexp(g)), z = T.map((_, i) => +(i < n)); return { t: T.map(v => Math.min(v, end)), e: T.map(v => +(v <= end)), z }; },
  run(act, s) {
    const E = EXP['15.3'], C = s.m.c; if (act === 'many') { const g = S.rng(s.seed * 100 + C.n + 3); many(100, () => { const d = E.make(g, s.p); C.k += S.logrank(d.t, d.e, d.z).p < .05; C.n++; }); return; }
    const d = E.make(S.rng(s.seed + 1520), s.p), cut = k => S.km(d.t.filter((_, i) => d.z[i] === k), d.e.filter((_, i) => d.z[i] === k)); s.m = { ka: cut(1), kb: cut(0), lr: S.logrank(d.t, d.e, d.z), cx: S.cox(d.t, d.e, d.z), c: { n: 0, k: 0 } };
  },
  draw(s, w) {
    const L = labs('15.3'), { ka, kb, cx } = s.m, p = new Plot({ w, h: Math.max(320, Math.round(w * .48)), x: [0, s.p.end * 1.03], y: [0, 1.02], mt: 36 }); p.axes({ xl: L('x'), yl: L('y'), yt: PC, fy: pcAxis }); dash(p, 0, .5, s.p.end, .5); kmBand(p, ka, 'blue'); kmBand(p, kb, 'orange'); p.path(stairs(ka), 'line blue').path(stairs(kb), 'line orange'); ticks(p, ka, 'blue'); ticks(p, kb, 'orange');
    return p.svg(L('y')) + legend(['line blue', L('a')], ['line orange', L('b')]) + (cx.ok ? intervals(w, L('hr'), hold(s.p.b / s.p.a, .06, 16), [[L('est'), ...[cx.b - 1.96 * cx.se, cx.b + 1.96 * cx.se, cx.b].map(v => hold(Math.exp(v), .051, 19)), 'ink']], { x: [.05, 20], logx: true, fx: v => v }) : '');
  },
  read(s) { const { ka, kb, lr, cx, c } = s.m, h = cx.ok ? [cx.b, cx.b - 1.96 * cx.se, cx.b + 1.96 * cx.se].map(Math.exp) : null; return [['ma', med(S.kmMedian(ka)), 'blue'], ['mb', med(S.kmMedian(kb)), 'orange'], ['lr', pfmt(lr.p), 'ink'], ['hr', h ? `${f2(h[0])} (${iv(h[1], h[2])})` : '…'], ['pw', c.n ? `${pct(c.k / c.n)} (${c.n})` : '…']]; },
  r: p => HEAD(61) + R('library(survival)', '', `seeds <- tibble(treatment = rep(c("primed", "untreated"), each = ${p.n}),`, `                true_day = c(rexp(${p.n}, 1 / ${p.b}), rexp(${p.n}, 1 / ${p.a})),`, `                day = pmin(true_day, ${p.end}),`, `                germinated = as.integer(true_day <= ${p.end}))`, '', 'fit <- survfit(Surv(day, germinated) ~ treatment, data = seeds)', 'plot(fit, col = c("orange", "blue"), xlab = "Day", ylab = "Proportion not yet germinated")', '', 'survdiff(Surv(day, germinated) ~ treatment, data = seeds)     # log-rank test', 'cox <- coxph(Surv(day, germinated) ~ treatment, data = seeds)', 'exp(cbind(hazard_ratio = coef(cox), confint(cox)))            # untreated against primed')
};

EXP['15.4'] = {
  params: { why: { opts: ['random', 'sick'], def: 'sick' }, q: { min: 0, max: 80, step: 5, def: 40 }, n: { vals: [20, 50, 100, 500], def: 100 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 1530), { why, q, n } = s.p, T = many(n, () => 10 * gexp(g)), f = q / 100, u = T.map(() => g.u()), v = T.map(() => g.u()), C = T.map((t, i) => why === 'sick' ? (u[i] < f ? t * (.75 + .2 * v[i]) : 1e9) : f ? -Math.log(1 - v[i]) * 10 * (1 - f) / f : 1e9);
    const x = T.map((t, i) => Math.min(t, C[i], 28)), e = T.map((t, i) => +(t <= C[i] && t <= 28)); s.m = { k: S.km(x, e), full: S.km(T.map(t => Math.min(t, 28)), T.map(t => +(t <= 28))), out: T.filter((t, i) => C[i] < t && C[i] < 28).length };
  },
  draw(s, w) {
    const L = labs('15.4'), { k, full } = s.m, p = new Plot({ w, h: Math.max(330, Math.round(w * .5)), x: [0, 28.6], y: [0, 1.02], mt: 36 }); p.axes({ xl: L('x'), yl: L('y'), yt: PC, fy: pcAxis, xt: [0, 7, 14, 21, 28] }); kmBand(p, k, 'soft'); p.path(stairs(full), 'line blue').path(stairs(k), 'line ink'); ticks(p, k, 'ink'); return p.svg(L('y')) + legend(['line blue', L('full')], ['line ink', L('est')]);
  },
  read(s) { const { k, full, out } = s.m, at = a => { let v = 1; a.forEach(r => { if (r.t <= 14) v = r.s; }); return pct(v); }; return [['out', `${out} / ${s.p.n}`], ['mt', med(S.kmMedian(full)), 'blue'], ['me', med(S.kmMedian(k)), 'ink'], ['st', at(full), 'blue'], ['se', at(k), 'ink']]; },
  r: p => HEAD(62) + R('library(survival)', '', `animals <- tibble(death = rexp(${p.n}, 1 / 10),`, ...(p.why === 'sick' ? [`                  sick_leave = rbinom(${p.n}, 1, ${p.q / 100}) == 1,`, `                  removed = if_else(sick_leave, death * runif(${p.n}, 0.75, 0.95), Inf),   # just before death`] : [`                  removed = ${p.q ? `rexp(${p.n}, ${(p.q / (100 - p.q) / 10).toFixed(4)})` : 'Inf'},          # has nothing to do with their health`]), '                  day = pmin(death, removed, 28),', '                  died = as.integer(death <= removed & death <= 28))', '', 'survfit(Surv(day, died) ~ 1, data = animals)                               # what you report', 'survfit(Surv(pmin(death, 28), as.integer(death <= 28)) ~ 1, data = animals)  # what really happened')
};
