/* "Your data": read a CSV file on the device itself and show it in the experiments of the course.
   A view is an entry of EXP named own.<name>, with the same parts as an experiment (see experiments.js) and
     needs   the columns it asks for: num (numbers), grp (2 to 12 different values), bin (2 values), any, nums (3 or more columns); a ? makes it optional
     see     the experiments that explain it
     prep    (optional) makes s.d out of the chosen columns; without it s.d holds the columns of the complete rows
   Nothing is stored: the data are gone when the page is closed. */
'use strict';
const MISSING = /^(|na|n\/a|nan|null|\.|-)$/i;
function parseCSV(text) {
  text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim(); const sep1 = /^sep=(.)\n/i.exec(text); if (sep1) text = text.slice(sep1[0].length);
  const first = text.split('\n')[0].replace(/"[^"]*"/g, ''), n = c => first.split(c).length, sep = n('\t') > 1 ? '\t' : n(';') > 1 ? ';' : ',', rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i <= text.length; i++) { const c = text[i]; if (q && c !== undefined) { if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; } else if (c === '"' && !cell.trim()) { q = true; cell = ''; } else if (c === sep || c === '\n' || c === undefined) { row.push(cell.trim()); cell = ''; if (c !== sep) { if (row.some(v => v)) rows.push(row); row = []; } } else cell += c; }
  if (rows.length < 3) return { error: 'short' }; if (rows[0].length < 2 && rows[1].length > 1) return { error: 'head' }; if (rows.length > 20001 || rows[0].length > 200) return { error: 'big' };
  const comma = sep !== ',' && rows.slice(1).some(r => r.some(v => /^[-−]?\d+,\d+$/.test(v))) && !rows.slice(1).some(r => r.some(v => /^[-−]?\d+\.\d+$/.test(v))), num = v => Number((comma ? v.replace(',', '.') : v).replace('−', '-')), seen = {};
  const cols = rows[0].map((h, j) => { let name = h || 'column_' + (j + 1); if (seen[name]) name += '_' + ++seen[name]; else seen[name] = 1; const raw = rows.slice(1).map(r => MISSING.test(r[j] || '') ? null : r[j]), ok = raw.filter(v => v !== null), isNum = ok.length > 0 && ok.every(v => isFinite(num(v))), v = isNum ? raw.map(u => u === null ? null : num(u)) : raw, lev = [...new Set(v.filter(u => u !== null))]; lev.sort(isNum ? (a, b) => a - b : (a, b) => String(a).localeCompare(String(b), 'en', { numeric: true })); return { name, num: isNum, v, lev, miss: raw.length - ok.length }; }).filter(c => c.lev.length);
  return { cols, n: rows.length - 1, sep, comma, first: rows.slice(1, 6), head: rows[0] };
}
const DATA = { d: null, name: '', view: '', roles: {}, ex: '' };
const EXAMPLES = STORY.examples || {
  perch() { const g = S.rng(11), o = ['lake,sex,length_mm,weight_g,parasites,infected']; for (let i = 0; i < 72; i++) { const k = i % 3, len = 215 + 12 * k + 26 * g.norm(), w = 1.1e-5 * len ** 3.05 * Math.exp(.09 * g.norm()), p = g.negbin([3, 5, 9][k], 1.4); o.push([['Blue', 'Long', 'Mill'][k], g.u() < .5 ? 'female' : 'male', len.toFixed(0), w.toFixed(0), p, g.u() < S.logistic(-14 + .063 * len) ? 'yes' : 'no'].join()); } return o.join('\n'); },
  heart() { const g = S.rng(12), o = ['fish,treatment,reading,heart_rate']; for (let i = 0; i < 12; i++) { const a = 122 + 6 * g.norm() - (i > 5 ? 9 : 0); for (let j = 1; j <= 10; j++) o.push([`F${i + 1}`, i > 5 ? 'drug' : 'control', j, (a + 4 * g.norm()).toFixed(1)].join()); } return o.join('\n'); },
  seeds() { const g = S.rng(17), o = ['treatment,light,shoot_mm,seed_mass_mg,day,germinated']; for (let i = 0; i < 80; i++) { const p = i % 2, l = i % 4 > 1, m = 24 + 4 * g.norm(), t = (p ? 5 : 9) * gexp(g) + .3; o.push([p ? 'primed' : 'untreated', l ? 'light' : 'dark', (30 + (p ? 3 : 0) + (l ? 5 : 0) + (p && l ? 9 : 0) + .5 * (m - 24) + 5 * g.norm()).toFixed(1), m.toFixed(1), Math.min(14, t).toFixed(1), +(t <= 14)].join()); } return o.join('\n'); }
};
const oT = (k, v) => T('data.' + k, v), oE = (k, v) => esc(oT(k, v));
const cut = (t, n) => { t = String(t); return t.length > n ? t.slice(0, Math.max(1, n - 1)) + '…' : t; };
const g3 = v => !isFinite(v) ? '…' : v === 0 ? '0' : Math.abs(v) >= 1e5 || Math.abs(v) < 1e-3 ? neg(v.toExponential(2)) : neg(String(+v.toPrecision(Math.abs(v) >= 100 ? 4 : 3)));
const bt = n => /^[A-Za-z.][\w.]*$/.test(n) ? n : '`' + n + '`', rs = v => typeof v === 'number' ? String(v) : JSON.stringify(v);
const isPos = a => a.every(v => v > 0), COL6 = ['blue', 'orange', 'ink', 'purple', 'red', 'soft'], colOf = i => COL6[Math.min(i, 5)];
const note = t => `<p class="q">${esc(t)}</p>`;
const readR = () => { const f = JSON.stringify(DATA.name), { sep, comma } = DATA.d, l = comma ? ', locale = locale(decimal_mark = ",")' : ''; return R('library(tidyverse)', '', 'my_data <- ' + (sep === ',' ? `read_csv(${f})` : sep === '\t' ? `read_tsv(${f}${l})` : comma ? `read_csv2(${f})` : `read_delim(${f}, delim = ";")`)); };
const own = (id, o) => { EXP['own.' + id] = { own: true, acts: [], params: {}, run() {}, ...o }; };
const byGroup = (y, g, lev) => lev.map(l => y.filter((_, i) => g[i] === l));
const SCALE = { opts: ['raw', 'log'], def: 'raw' };
const splitG = s => { const keepL = s.c.g.lev.filter(l => s.d.g.filter(v => v === l).length > 1); s.lev = keepL.slice(0, 8); s.drop = s.c.g.lev.length - s.lev.length; };

own('describe', {
  needs: { y: 'num' }, see: ['2.1', '2.5', '2.7', '2.4'], params: { bins: { min: 3, max: 60, step: 1, def: 15 }, scale: SCALE },
  run(a, s) { const log = s.p.scale === 'log' && isPos(s.d.y); s.m = { log, x: log ? s.d.y.map(Math.log10) : s.d.y }; },
  draw(s, w) {
    const { x, log } = s.m, n = s.c.y.name, xl = log ? `log10(${n})` : n, X = minmax(x, .06), lo = Math.min(...x), bw = ((Math.max(...x) - lo) || 1) * 1.0001 / s.p.bins, c = bins(x, lo, bw), a = new Plot({ w, h: 270, x: X, y: [0, topOf(c) * 1.08], mt: 34, mb: 14 }), m = S.mean(x), q = S.median(x);
    a.axes({ yl: oT('count'), xt: [] }); bars(a, c, lo, bw, 'orange').v(m, 'line ink', a.y1).v(q, 'truth', a.y1); const b = new Plot({ w, h: 100, x: X, y: [0, 1], mt: 6 }); boxplot(b, x, 28, 30).axes({ xl, yt: null, fx: neg });
    return a.svg(xl) + b.svg(xl) + legend(['line ink', oT('mean')], ['line blue', oT('median')]) + (s.p.scale === 'log' && !log ? note(oT('nolog')) : '');
  },
  read(s) { const x = s.d.y; return [['n', String(x.length)], ['mean', g3(S.mean(x)), 'ink'], ['median', g3(S.median(x)), 'blue'], ['sd', g3(S.sd(x))], ['iqr', g3(S.iqr(x))], ['range', `${g3(Math.min(...x))} – ${g3(Math.max(...x))}`]]; },
  r(p, s) { const y = bt(s.c.y.name); return R(readR(), '', 'my_data |>', `  summarise(mean = mean(${y}, na.rm = TRUE), median = median(${y}, na.rm = TRUE),`, `            sd = sd(${y}, na.rm = TRUE), IQR = IQR(${y}, na.rm = TRUE))`, '', `ggplot(my_data, aes(${y})) +`, `  geom_histogram(bins = ${p.bins}, fill = "orange")` + (p.scale === 'log' ? ' +\n  scale_x_log10()' : '')); }
});
own('compare', {
  needs: { y: 'num', g: 'grp' }, see: ['5.2', '5.3', '4.3', '4.1'], params: { scale: SCALE },
  run(a, s) { splitG(s); const log = s.p.scale === 'log' && isPos(s.d.y), y = log ? s.d.y.map(Math.log10) : s.d.y, gs = byGroup(y, s.d.g, s.lev), g = S.rng(3); s.m = { log, gs, raw: byGroup(s.d.y, s.d.g, s.lev), u: gs.map(d => d.map(() => g.u())) }; if (gs.length < 2) return; if (gs.length === 2) { s.m.t = S.welch(gs[1], gs[0]); s.m.w = S.wilcox(gs[0], gs[1]); } else { s.m.f = S.anova1(gs); s.m.k = S.kruskal(gs); if (gs.length < 6) s.m.tk = S.tukey(gs); } },
  draw(s, w) {
    const { gs, raw, u, log, t, tk } = s.m; if (gs.length < 2) return note(oT('fewgroups')); const yl = log ? `log10(${s.c.y.name})` : s.c.y.name, nm = s.lev.map(l => cut(l, Math.floor((w - 60) / gs.length / 8))), big = Math.max(...gs.map(g => g.length)) > 80;
    let h = strips(w, 330, gs, nm, u, { yl, r: big ? 3 : 4.5, cls: COL6 }).svg(yl) + note(oT('bar'));
    const rows = t ? [[`${s.lev[1]} − ${s.lev[0]}`, t.lo, t.hi, t.diff, 'ink']] : (tk || []).map(k => [`${s.lev[k.j]} − ${s.lev[k.i]}: ${psay(k.p)}`, k.lo, k.hi, k.d, k.p < .05 ? 'orange' : 'ink']); if (rows.length) h += intervals(w, oT('diff', { y: yl }), 0, rows);
    return h + table([s.c.g.name, 'n', oT('mean'), oT('sd'), oT('median')], raw.map((g, i) => [s.lev[i], String(g.length), g3(S.mean(g)), g3(S.sd(g)), g3(S.median(g))])) + (s.drop ? note(oT('dropped', { n: s.drop })) : '') + (s.p.scale === 'log' && !log ? note(oT('nolog')) : '');
  },
  read(s) { const { t, w, f, k } = s.m; return t ? [['diff', `${g3(t.diff)} (${iv(t.lo, t.hi, g3)})`, 'ink'], ['t', pfmt(t.p)], ['w', pfmt(w.p)]] : f ? [['f', `F = ${f2(f.F)}, ${psay(f.p)}`, 'ink'], ['k', pfmt(k.p)]] : []; },
  r(p, s) { const l = p.scale === 'log', y = l ? `log10(${bt(s.c.y.name)})` : bt(s.c.y.name), g = bt(s.c.g.name), f = `${y} ~ ${g}, data = my_data`; return R(readR() + ' |>', `  mutate(${g} = factor(${g}))`, '', ...(s.lev.length === 2 ? [`t.test(${f})        # the values`, `wilcox.test(${f})   # the ranks`] : [`model <- aov(${f})`, 'summary(model)', 'TukeyHSD(model)', `kruskal.test(${f})`]), '', `ggplot(my_data, aes(${g}, ${y})) +`, '  geom_jitter(width = 0.15, height = 0) +', '  stat_summary(fun = mean, geom = "crossbar", width = 0.6)'); }
});
own('shuffle', {
  needs: { y: 'num', g: 'bin' }, see: ['16.2', '4.2'], acts: ['one', 'many'],
  run(act, s) {
    if (act === 'init') { const [A, B] = byGroup(s.d.y, s.d.g, s.c.g.lev), all = [...A, ...B], g = S.rng(5); s.m = { g, n: A.length, all, u: all.map(() => g.u()), d: S.mean(B) - S.mean(A), p: [], sh: null, ok: A.length > 1 && B.length > 1 }; return; }
    const m = s.m, tot = S.sum(m.all), N = m.all.length; if (m.ok) many(act === 'one' ? 1 : 1000, () => { m.sh = S.shuffle(many(N, i => i), m.g); let a = 0; for (let i = 0; i < m.n; i++) a += m.all[m.sh[i]]; m.p.push((tot - a) / (N - m.n) - a / m.n); }); if (m.p.length > 20000) m.p = m.p.slice(-20000);
  },
  draw(s, w) {
    const m = s.m, L = oT, { lev } = s.c.g; if (!m.ok) return note(oT('fewgroups')); const [w1, w2] = halves(w), y = minmax(m.all), two = (ww, ix, t) => { const p = new Plot({ w: ww, h: 260, x: [.4, 2.6], y, mt: 36 }); p.axes({ yl: t, xt: [1, 2], fx: v => cut(lev[v - 1], 14), fy: neg }); [ix.slice(0, m.n), ix.slice(m.n)].forEach((q, k) => { q.forEach(i => p.dot(k + 1 + (m.u[i] - .5) * .4, m.all[i], 4.5, 'pt ' + (i < m.n ? 'blue' : 'orange'))); const v = S.mean(q.map(i => m.all[i])); p.path([[k + .68, v], [k + 1.32, v]], 'line ink'); }); return p.svg(t); };
    const D = Math.abs(m.d), sd = S.sd(m.all) * Math.sqrt(1 / m.n + 1 / (m.all.length - m.n)), r = Math.max(4.2 * sd, D * 1.15) || 1, bw = r / 20, far = m.p.filter(v => Math.abs(v) >= D - 1e-9), near = m.p.filter(v => Math.abs(v) < D - 1e-9), cn = bins(near, -r, bw), cf = bins(far, -r, bw), all = {}; for (const c of [cn, cf]) for (const i in c) all[i] = (all[i] || 0) + c[i];
    const p = new Plot({ w, h: 270, x: [-r, r], y: [0, Math.max(6, topOf(all)) * 1.12], mt: 36 }), dx = `${cut(lev[1], 18)} − ${cut(lev[0], 18)}`; p.axes({ xl: dx, yl: L('count'), fx: neg }); p.clip(() => { bars(p, cn, -r, bw, 'soft'); bars(p, cf, -r, bw, 'red', 1, cn); }); p.v(m.d, 'line ink').v(-m.d, 'drop');
    return wrap2(two(w1, many(m.all.length, i => i), L('yours')), m.sh ? two(w2, m.sh, L('shuffled')) : `<div class="card"><p>${esc(L('startshuffle'))}</p></div>`) + p.svg(dx) + legend(['line ink', L('observed')], ['red', L('farther')]);
  },
  read(s) { const m = s.m, k = m.p.filter(v => Math.abs(v) >= Math.abs(m.d) - 1e-9).length, N = m.p.length; return m.ok ? [['d', g3(m.d), 'ink'], ['k', shownN(N)], ['pp', N < 100 ? '…' : k ? (k / N).toFixed(3) : '< ' + (1 / N).toFixed(3), 'red']] : []; },
  r(p, s) { const y = bt(s.c.y.name), g = bt(s.c.g.name), [a, b] = s.c.g.lev; return R(readR() + ' |>', `  drop_na(${y}, ${g})`, '', 'difference <- function(group)', `  mean(my_data$${y}[group == ${rs(b)}]) - mean(my_data$${y}[group == ${rs(a)}])`, `observed <- difference(my_data$${g})`, `shuffled <- replicate(5000, difference(sample(my_data$${g})))`, '', 'observed', 'mean(abs(shuffled) >= abs(observed))      # permutation p-value', 'hist(shuffled)'); }
});
own('boot', {
  needs: { y: 'num' }, see: ['16.1', '16.3', '16.4'], params: { stat: { opts: ['median', 'mean', 'sd', 'iqr'], def: 'median' } }, acts: ['one', 'many'],
  run(act, s) { if (act === 'init') { s.m = { g: S.rng(6), b: [], x: [...s.d.y].sort((a, b) => a - b) }; return; } const { g, b, x } = s.m, f = STAT[s.p.stat].f, n = x.length; many(act === 'one' ? 1 : n > 2000 ? 100 : 1000, () => b.push(f(s.m.last = many(n, () => x[Math.floor(g.u() * n)])))); if (b.length > 20000) s.m.b = b.slice(-20000); },
  draw(s, w) {
    const { x, b, last } = s.m, f = STAT[s.p.stat].f, n = s.c.y.name, X = minmax(x, .05), g = S.rng(8), row = (a, t, c) => { const p = new Plot({ w, h: 104, x: X, y: [0, 1], mt: 30, mb: 26 }); p.axes({ yt: null, fx: neg }).text(4, 16, t, 'axl'); a.slice(0, 800).forEach(v => p.dot(v, .1 + .8 * g.u(), a.length > 100 ? 3 : 4.5, 'pt ' + c + (a.length > 60 ? ' faint' : ''))); return p.svg(t); };
    const o = f(x), c = midCI(b), R0 = b.length > 20 ? minmax([...b, o], .1) : [o - (X[1] - X[0]) / 4, o + (X[1] - X[0]) / 4];
    return row(x, oT('yoursx', { x: n }), 'blue') + (last ? row(last, oT('resample'), 'orange') : `<div class="card"><p>${esc(oT('startboot'))}</p></div>`) + histo(w, 260, b, R0, k => oT(k), oT('statof', { s: T('exp.own.boot.opts.stat.' + s.p.stat), x: n }), 'orange', p => { p.v(o, 'line ink'); if (b.length >= 100) c.forEach(q => p.v(hold(q, ...R0), 'drop')); }).svg(n) + legend(['line ink', oT('observed')], ['drop', oT('mid95')]);
  },
  read(s) { const { x, b } = s.m, c = b.length >= 100 ? midCI(b) : null; return [['obs', g3(STAT[s.p.stat].f(x)), 'ink'], ['b', shownN(b.length)], ['se', c ? g3(S.sd(b)) : '…'], ['ci', c ? iv(...c, g3) : '…', 'orange']]; },
  r(p, s) { const f = STAT[p.stat].r; return R(readR(), '', `x <- na.omit(my_data$${bt(s.c.y.name)})`, f, '', 'boot <- replicate(5000, {', '  x <- sample(x, replace = TRUE)     # just as many values, with replacement', '  ' + f, '})', '', 'sd(boot)                             # standard error', 'quantile(boot, c(0.025, 0.975))      # 95% interval', 'hist(boot)'); }
});
own('relate', {
  needs: { x: 'num', y: 'num' }, see: ['3.1', '6.2', '6.4', '6.5'], params: { scale: SCALE, show: { opts: ['line', 'resid'], def: 'line' } },
  run(a, s) { const log = s.p.scale === 'log' && isPos(s.d.x) && isPos(s.d.y), x = log ? s.d.x.map(Math.log10) : s.d.x, y = log ? s.d.y.map(Math.log10) : s.d.y, ok = x.length > 3 && S.sd(x) > 0 && S.sd(y) > 0; s.m = { log, x, y, ok }; if (ok) { s.m.f = S.lm(y, x); s.m.r = S.cor(x, y); s.m.rho = S.cor(S.ranks(x), S.ranks(y)); } },
  draw(s, w) {
    const { x, y, f, ok, log } = s.m; if (!ok) return note(oT('fewpoints')); const xl = log ? `log10(${s.c.x.name})` : s.c.x.name, yl = log ? `log10(${s.c.y.name})` : s.c.y.name, rr = x.length > 150 ? 3 : 5, warn = s.p.scale === 'log' && !log ? note(oT('nolog')) : '';
    if (s.p.show === 'line') { const p = new Plot({ w, h: Math.max(340, Math.round(w * .58)), x: minmax(x), y: minmax(y), ml: 58, mt: 36 }); p.axes({ xl, yl, fx: neg, fy: neg }); const mx = S.mean(x), sx = S.sum(x.map(v => (v - mx) ** 2)), q = S.qt(.975, f.df), se = v => q * f.s * Math.sqrt(1 / x.length + (v - mx) ** 2 / sx), P = many(41, i => p.x[0] + (p.x[1] - p.x[0]) * i / 40), at = v => f.b[0] + f.b[1] * v; p.clip(() => { p.path([...P.map(v => [v, at(v) + se(v)]), ...[...P].reverse().map(v => [v, at(v) - se(v)])], 'band blue').fn(at, 'line blue'); x.forEach((v, i) => p.dot(v, y[i], rr, 'pt orange')); }); return p.svg(yl) + warn; }
    const [w1, w2] = halves(w), b = new Plot({ w: w1, h: 300, ml: 58, x: minmax(f.fit), y: minmax(f.res), mt: 36 }), L = k => T('exp.6.4.lab.' + k); b.axes({ xl: L('fit'), yl: L('res'), fx: neg, fy: neg }).hl(0, 'line blue'); f.fit.forEach((v, i) => b.dot(v, f.res[i], rr - 1, 'pt orange')); return wrap2(b.svg(L('res')), qqPlot(w2, 300, f.res, L('q'), L('res')).svg(L('q'))) + note(oT('residkey')) + warn;
  },
  read(s) { const { f, ok, r, rho, x } = s.m; if (!ok) return []; const o = [['r', n2(r), 'ink'], ['rho', n2(rho)], ['slope', `${g3(f.b[1])} (${iv(...f.ci(1), g3)})`, 'blue'], ['int', g3(f.b[0])], ['p', pfmt(f.p[1])], ['r2', f2(f.r2)]]; if (s.p.show === 'resid') { if (x.length >= 12 && x.length <= 2000) o.push(['sw', pfmt(S.shapiro(f.res).p)]); o.push(['bp', pfmt(S.breusch(f.res, s.m.x).p)]); } return o; },
  r(p, s) { const l = v => p.scale === 'log' ? `log10(${bt(v)})` : bt(v), x = l(s.c.x.name), y = l(s.c.y.name); return R(readR(), '', `cor.test(~ ${x} + ${y}, data = my_data)`, `cor.test(~ ${x} + ${y}, data = my_data, method = "spearman")`, '', `model <- lm(${y} ~ ${x}, data = my_data)`, 'summary(model)', 'confint(model)', ...(p.show === 'resid' ? ['plot(model, which = 1:2)          # residuals', 'shapiro.test(residuals(model))    # normal errors?'] : []), '', `ggplot(my_data, aes(${x}, ${y})) +`, '  geom_point() +', '  geom_smooth(method = "lm", formula = y ~ x)'); }
});
own('counts', {
  needs: { g: 'grp', h: 'grp' }, see: ['5.4'],
  run(a, s) { const t = s.c.g.lev.map(l => s.c.h.lev.map(m => s.d.g.filter((v, i) => v === l && s.d.h[i] === m).length)), r = t.map(S.sum), c = s.c.h.lev.map((_, j) => S.sum(t.map(q => q[j]))), N = S.sum(r), ok = r.every(v => v) && c.every(v => v), e = r.map(u => c.map(v => u * v / N)); s.m = { t, r, ok, e }; if (!ok) return; if (r.length === 2 && c.length === 2) { s.m.X = S.chisq2(t); s.m.fi = S.fisher2(t); } else { const X = S.sum(t.flatMap((u, i) => u.map((v, j) => (v - e[i][j]) ** 2 / e[i][j]))); s.m.X = { X, p: S.pchiu(X, (r.length - 1) * (c.length - 1)) }; } },
  draw(s, w) {
    const { t, r, ok, e } = s.m; if (!ok) return note(oT('emptyrow')); const n = t.length, p = new Plot({ w, h: 70 + 52 * n, ml: Math.min(140, w * .3), x: [0, 1], y: [n, 0], mt: 10 }); p.axes({ xl: oT('share', { x: s.c.h.name }), yt: null, xt: PC, fx: pcAxis });
    t.forEach((q, i) => { let at = 0; p.text(p.x0 - 10, p.sy(i + .5) + 5, cut(s.lev0[i], Math.floor(p.ml / 8.5)), 'lab', 'end'); q.forEach((v, j) => { const a = p.sx(at / r[i]), b = p.sx((at += v) / r[i]); if (v) p.add(`<rect class="bar c${Math.min(j, 5)}" x="${a.toFixed(1)}" y="${(p.sy(i + .5) - 18).toFixed(1)}" width="${Math.max(.5, b - a - 1.5).toFixed(1)}" height="36" data-tip="${esc(`${s.c.h.lev[j]}: ${v} / ${r[i]}`)}"/>`); }); });
    return p.svg(s.c.h.name) + `<p class="legend">${s.c.h.lev.map((l, j) => `<span><span class="k c${Math.min(j, 5)}"></span>${esc(l)}</span>`).join('')}</p>` + table([s.c.g.name, ...s.c.h.lev], t.map((q, i) => [s.c.g.lev[i], ...q.map((v, j) => `${v} (${f1(e[i][j])})`)]), oT('expected'));
  },
  read(s) { const { ok, X, fi, e } = s.m; if (!ok) return []; const low = Math.min(...e.flat()); return [['x', f2(X.X), 'ink'], ['p', pfmt(X.p)], ...(fi !== undefined ? [['fi', pfmt(fi)]] : []), ['low', f1(low), low < 5 ? 'warn' : '']]; },
  r(p, s) { const a = bt(s.c.g.name), b = bt(s.c.h.name); return R(readR(), '', `counts <- table(my_data$${a}, my_data$${b})`, 'counts', 'test <- chisq.test(counts)', 'test', 'test$expected          # below about 5? Then use', 'fisher.test(counts)', '', `ggplot(my_data, aes(factor(${a}), fill = factor(${b}))) +`, '  geom_bar(position = "fill")'); }
});
const YES = /^(1|yes|y|true|t|ja|oui|так|dead|died|event|infected|present|positive|germinated)$/i;
const yesLevel = (c, turn) => { const i = c.lev.findIndex(v => YES.test(String(v))), k = i < 0 ? 1 : i; return c.lev[turn ? 1 - k : k]; };
own('yesno', {
  needs: { x: 'num', y: 'bin' }, see: ['9.1', '9.2', '9.3'], acts: ['turn'],
  run(act, s) { if (act === 'turn') s.turn = !s.turn; const yes = yesLevel(s.c.y, s.turn), y = s.d.y.map(v => +(v === yes)), x = s.d.x, mx = S.mean(x), sx = S.sd(x) || 1, f = S.glm(x.map(v => (v - mx) / sx), y, 'binomial', y.map(() => 1)), b1 = f.b1 / sx, se = f.se1 / sx; s.m = { yes, y, f, b1, se, b0: f.b0 - b1 * mx, ok: f.ok && Math.abs(f.b1) < 25 && f.se1 < 100, g: many(y.length, i => (i * 7 % 11) / 11) }; },
  draw(s, w) {
    const { x } = s.d, { y, yes, ok, b0, b1, g } = s.m, p = new Plot({ w, h: Math.max(330, Math.round(w * .52)), x: minmax(x), y: [-.12, 1.12], mt: 36 }); p.axes({ xl: s.c.x.name, yl: oT('chance', { y: `${s.c.y.name} = ${yes}` }), yt: PC, fy: pcAxis, fx: neg }); if (ok) p.clip(() => p.fn(v => S.logistic(b0 + b1 * v), 'line blue')); x.forEach((v, i) => p.dot(v, y[i] ? 1.02 + .08 * g[i] : -.02 - .08 * g[i], 4, 'pt faint orange'));
    const o = x.map((v, i) => [v, y[i]]).sort((a, b) => a[0] - b[0]), k = Math.max(2, Math.min(8, Math.floor(o.length / 8))); for (let i = 0; i < k; i++) { const q = o.slice(Math.floor(i * o.length / k), Math.floor((i + 1) * o.length / k)); if (q.length) p.dot(S.mean(q.map(v => v[0])), S.mean(q.map(v => v[1])), 6.5, 'pt ink', `${S.sum(q.map(v => v[1]))} / ${q.length}`); } return p.svg(s.c.y.name) + legend(['orange', oT('each')], ['ink', oT('slice')], ...(ok ? [['line blue', oT('curve')]] : [])) + (ok ? '' : note(oT('noconv')));
  },
  read(s) { const { ok, b0, b1, se } = s.m; if (!ok) return []; const h = -b0 / b1, o = [b1, b1 - 1.96 * se, b1 + 1.96 * se].map(Math.exp); return [['or', `${g3(o[0])} (${iv(o[1], o[2], g3)})`, 'blue'], ['p', pfmt(S.p2(b1 / se))], ['half', h >= Math.min(...s.d.x) && h <= Math.max(...s.d.x) ? g3(h) : oT('outside')]]; },
  r(p, s) { const x = bt(s.c.x.name); return R(readR() + ' |>', `  mutate(outcome = as.integer(${bt(s.c.y.name)} == ${rs(s.m.yes)}))`, '', `model <- glm(outcome ~ ${x}, family = binomial, data = my_data)`, 'summary(model)', `exp(cbind(odds_ratio = coef(model), confint.default(model)))   # per unit of ${s.c.x.name}`, '-coef(model)[1] / coef(model)[2]                                # half of them', '', `ggplot(my_data, aes(${x}, outcome)) +`, '  geom_jitter(width = 0, height = 0.03) +', '  geom_smooth(method = "glm", method.args = list(family = binomial), formula = y ~ x)'); }
});
own('survival', {
  needs: { t: 'num', e: 'bin', g: 'grp?' }, see: ['15.1', '15.2', '15.3', '15.4'], params: { band: { opts: ['no', 'yes'], def: 'yes' } }, acts: ['turn'],
  run(act, s) { if (act === 'turn') s.turn = !s.turn; const yes = yesLevel(s.c.e, s.turn), e = s.d.e.map(v => +(v === yes)), t = s.d.t, lev = s.c.g ? s.c.g.lev.filter(l => s.d.g.includes(l)).slice(0, 6) : [null], ks = lev.map(l => { const ix = many(t.length, i => i).filter(i => l === null || s.d.g[i] === l); return { l, n: ix.length, d: S.sum(ix.map(i => e[i])), k: S.km(ix.map(i => t[i]), ix.map(i => e[i])) }; }); s.m = { yes, ks, bad: t.some(v => v < 0) }; if (lev.length === 2 && ks.every(q => q.d)) { const z = s.d.g.map(v => +(v === lev[1])); s.m.lr = S.logrank(t, e, z); s.m.cx = S.cox(t, e, z); } },
  draw(s, w) {
    const { ks, bad, yes } = s.m; if (bad) return note(oT('negtime')); const p = new Plot({ w, h: Math.max(340, Math.round(w * .52)), x: [0, Math.max(...s.d.t) * 1.03], y: [0, 1.02], mt: 36 }); p.axes({ xl: s.c.t.name, yl: oT('without', { e: `${s.c.e.name} = ${yes}` }), yt: PC, fy: pcAxis }); dash(p, 0, .5, p.x[1], .5);
    if (s.p.band === 'yes' && ks.length < 4) ks.forEach((q, i) => kmBand(p, q.k, ks.length === 1 ? 'soft' : colOf(i))); ks.forEach((q, i) => { const c = ks.length === 1 ? 'ink' : colOf(i); p.path(stairs(q.k), 'line ' + c); ticks(p, q.k, c); });
    return p.svg(s.c.t.name) + (ks.length > 1 ? legend(...ks.map((q, i) => ['line ' + colOf(i), q.l])) : '') + table([s.c.g ? s.c.g.name : '', 'n', oT('events'), oT('medtime')], ks.map(q => [q.l === null ? oT('all') : q.l, String(q.n), String(q.d), isFinite(S.kmMedian(q.k)) ? g3(S.kmMedian(q.k)) : oT('notyet')])) + note(oT('tick'));
  },
  read(s) { const { ks, lr, cx } = s.m, o = [['ev', `${S.sum(ks.map(q => q.d))} / ${S.sum(ks.map(q => q.n))}`]]; if (lr) o.push(['lr', pfmt(lr.p), 'ink']); if (cx && cx.ok) { const h = [cx.b, cx.b - 1.96 * cx.se, cx.b + 1.96 * cx.se].map(Math.exp); o.push(['hr', `${g3(h[0])} (${iv(h[1], h[2], g3)})`]); } return o; },
  r(p, s) { const t = bt(s.c.t.name), g = s.c.g ? bt(s.c.g.name) : '1'; return R(readR().replace('library(tidyverse)', 'library(tidyverse)\nlibrary(survival)') + ' |>', `  mutate(event = as.integer(${bt(s.c.e.name)} == ${rs(s.m.yes)}))`, '', `fit <- survfit(Surv(${t}, event) ~ ${g}, data = my_data)`, 'fit', `plot(fit, conf.int = ${p.band === 'yes' ? 'TRUE' : 'FALSE'}, mark.time = TRUE)`, ...(s.c.g ? ['', `survdiff(Surv(${t}, event) ~ ${g}, data = my_data)     # log-rank test`, `cox <- coxph(Surv(${t}, event) ~ ${g}, ties = "breslow", data = my_data)`, 'exp(cbind(hazard_ratio = coef(cox), confint(cox)))'] : [])); }
});
own('repeat', {
  needs: { y: 'num', g: 'bin', id: 'any' }, see: ['14.2', '5.5', '14.1', '14.3'],
  run(a, s) {
    const { y, g, id } = s.d, lev = s.c.g.lev, ids = [...new Set(id)], U = ids.map(k => { const ix = many(y.length, i => i).filter(i => id[i] === k); return { k, y: lev.map(l => ix.filter(i => g[i] === l).map(i => y[i])) }; }), both = U.filter(u => u.y[0].length && u.y[1].length), gs = byGroup(y, g, lev), kind = !both.length ? 'between' : both.length === U.length ? 'within' : 'mix';
    s.m = { U, kind, lev, naive: gs.every(q => q.length > 1) ? S.welch(gs[1], gs[0]) : null }; const nn = lev.map((_, k) => U.filter(u => u.y[k].length).length);
    if (kind === 'between') { if (Math.min(...nn) < 2) return; const u = U.map(v => ({ x: v.y[1].length ? 1 : 0, y: v.y[1].length ? v.y[1] : v.y[0] })); if (u.every(v => v.y.length === 1)) { s.m.once = true; return; } const f = S.lmm(u); s.m.f = tail(f.b1, f.se1, U.length - 2); s.m.sd = [f.su, f.sr]; }
    else if (kind === 'within') { if (U.length < 3) return; const d = U.map(u => S.mean(u.y[1]) - S.mean(u.y[0])), se = S.sd(d) / Math.sqrt(d.length); s.m.f = tail(S.mean(d), se, d.length - 1); }
  },
  draw(s, w) {
    const { U, kind, lev, f, naive, once } = s.m, col = ['blue', 'orange'], n = U.length, yl = s.c.y.name; let h; if (n > 60 || once) return note(oT(once ? 'norepeat' : 'manyid', { n }));
    if (kind === 'within') { const p = new Plot({ w, h: 340, x: [.5, 2.5], y: minmax(s.d.y), mt: 36 }); p.axes({ yl, xt: [1, 2], fx: v => cut(lev[v - 1], 16), fy: neg }); U.forEach(u => { u.y.forEach((q, k) => q.forEach((v, j) => p.dot(k + 1 + (k ? .1 : -.1) + (k ? .02 : -.02) * (j % 6), v, 3, 'pt faint ' + col[k]))); p.path([[1, S.mean(u.y[0])], [2, S.mean(u.y[1])]], 'line thin ink'); }); h = p.svg(yl); }
    else { const O = [...U].sort((a, b) => (a.y[1].length > 0) - (b.y[1].length > 0)), p = new Plot({ w, h: 330, x: [.3, n + .7], y: minmax(s.d.y), mt: 36 }); p.axes({ xl: s.c.id.name, yl, xt: n * 34 < w ? many(n, i => i + 1) : [], fx: v => cut(O[v - 1].k, Math.max(2, Math.floor(w / n / 9))), fy: neg }); O.forEach((u, i) => u.y.forEach((q, k) => { if (!q.length) return; q.forEach((v, j) => p.dot(i + 1 + (q.length > 1 ? (j / (q.length - 1) - .5) * .5 : 0), v, 3, 'pt faint ' + col[k])); const m = S.mean(q); p.path([[i + .65, m], [i + 1.35, m]], 'line ' + col[k]); })); h = p.svg(yl) + legend(['blue', lev[0]], ['orange', lev[1]]); }
    if (f && naive) h += intervals(w, `${lev[1]} − ${lev[0]}`, 0, [[oT('naive'), naive.lo, naive.hi, naive.diff, 'red'], [oT('honest'), f.lo, f.hi, f.b, 'ink']]); return h + note(oT('k.' + kind)) + (f || kind === 'mix' ? '' : note(oT('fewid')));
  },
  read(s) { const { U, naive, f, sd } = s.m, o = [['n', `${s.d.y.length} / ${U.length}`]]; if (naive) o.push(['naive', psay(naive.p), 'red']); if (f) o.push(['honest', psay(f.p), 'ink'], ['est', `${g3(f.b)} (${iv(f.lo, f.hi, g3)})`]); if (sd) o.push(['sd', `${g3(sd[0])} / ${g3(sd[1])}`]); return o; },
  r(p, s) { const y = bt(s.c.y.name), g = bt(s.c.g.name), id = bt(s.c.id.name), k = s.m.kind; return R(readR().replace('library(tidyverse)', 'library(tidyverse)\nlibrary(lmerTest)     # lme4, with p-values'), '', `# wrong: every reading counts as one ${STORY.who}`, `t.test(${y} ~ ${g}, data = my_data)`, '', '# right: the model knows which readings belong together', `model <- lmer(${y} ~ ${g} + (1 | ${id}), data = my_data)`, 'summary(model)', ...(k === 'between' ? [] : ['', `# if ${STORY.who}s may also react differently`, `lmer(${y} ~ ${g} + (1 + ${g} | ${id}), data = my_data)`]), ...(k === 'within' ? ['', `# the same idea with one mean per ${STORY.who} and condition`, 'my_data |>', `  summarise(value = mean(${y}), .by = c(${id}, ${g})) |>`, `  pivot_wider(names_from = ${g}, values_from = value) |>`, `  with(t.test(${bt(String(s.m.lev[1]))}, ${bt(String(s.m.lev[0]))}, paired = TRUE))`] : [])); }
});
own('twoway', {
  needs: { y: 'num', g: 'bin', h: 'bin' }, see: ['13.1', '13.3', '10.4', '13.2'],
  run(a, s) { const A = s.d.g.map(v => +(v === s.c.g.lev[1])), B = s.d.h.map(v => +(v === s.c.h.lev[1])), c = WN.map(([i, j]) => s.d.y.filter((_, k) => A[k] === i && B[k] === j)); s.m = { c, ok: c.every(q => q.length > 1) }; if (s.m.ok) s.m.t = S.twoway(s.d.y, A, B); },
  draw(s, w) { const { c, ok } = s.m; if (!ok) return note(oT('emptycell')); const L = k => k === 'y' ? s.c.y.name : cut((k[0] === 'n' ? s.c.h : s.c.g).lev[+k[1]], 16), p = interPlot(w, 350, c.map(S.mean), minmax(s.d.y), L, { pts: c }); return p.svg(s.c.y.name) + legend(['line blue', `${s.c.g.name}${CL()} ${s.c.g.lev[0]}`], ['line orange', `${s.c.g.name}${CL()} ${s.c.g.lev[1]}`]) + table([`${s.c.g.name} / ${s.c.h.name}`, ...s.c.h.lev], [0, 1].map(i => [s.c.g.lev[i], ...[0, 1].map(j => `${g3(S.mean(c[i * 2 + j]))} (n = ${c[i * 2 + j].length})`)]), oT('means')) + (new Set(c.map(q => q.length)).size > 1 ? note(oT('unbalanced')) : ''); },
  read(s) { const t = s.m.t; if (!t) return []; const F = o => `F = ${f2(o.F)}, ${psay(o.p)}`; return [['int', F(t.int), 'ink'], ['a', F(t.II.a)], ['b', F(t.II.b)]]; },
  r(p, s) { const y = bt(s.c.y.name), a = bt(s.c.g.name), b = bt(s.c.h.name); return R(readR() + ' |>', `  mutate(${a} = factor(${a}), ${b} = factor(${b}))`, '', `model <- lm(${y} ~ ${a} * ${b}, data = my_data)`, 'car::Anova(model, type = 2)      # read the interaction first', `emmeans::emmeans(model, pairwise ~ ${a} | ${b})`, '', `ggplot(my_data, aes(${b}, ${y}, colour = ${a}, group = ${a})) +`, '  geom_point(position = position_dodge(0.2)) +', '  stat_summary(fun = mean, geom = "line")'); }
});
own('many', {
  needs: { v: 'nums', g: 'grp?' }, see: ['11.2', '11.1', '11.3', '11.4'], params: { sc: { opts: ['yes', 'no'], def: 'yes' } },
  run(a, s) { const M = s.d.v[0].map((_, i) => s.d.v.map(c => c[i])); s.m = { ok: M.length > 3 }; if (s.m.ok) s.m.pc = S.pca(M, s.p.sc === 'yes'); },
  draw(s, w) { const { ok, pc } = s.m; if (!ok) return note(oT('fewpoints')); const [w1, w2] = halves(w), lev = s.c.g ? s.c.g.lev : [], cls = i => s.c.g ? colOf(lev.indexOf(s.d.g[i])) : 'orange', sh = pc.share; return wrap2(scores(w1, 330, pc.score.map(r => [r[0], r[1] || 0]), [sh[0], sh[1] || 0], cls).svg('PCA'), scree(w2, 330, sh, oT('scree')).svg(oT('scree'))) + (lev.length ? legend(...lev.slice(0, 5).map((l, i) => [colOf(i), l]), ...(lev.length > 5 ? [['soft', oT('rest')]] : [])) : '') + table([oT('loadings'), 'PC1', 'PC2'], s.c.v.map((c, i) => [c.name, n2(pc.load[i][0]), n2(pc.load[i][1] || 0)])); },
  read(s) { const { ok, pc } = s.m; if (!ok) return []; const c = k => S.sum(pc.share.slice(0, k)); return [['p1', pct(pc.share[0]), 'orange'], ['p2', pct(c(2))], ['n', `${s.d.v[0].length} × ${s.d.v.length}`]]; },
  r(p, s) { return R(readR() + ' |>', `  drop_na(${[...s.c.v, ...(s.c.g ? [s.c.g] : [])].map(c => bt(c.name)).join(', ')})`, '', 'pca <- my_data |>', `  select(${s.c.v.map(c => bt(c.name)).join(', ')}) |>`.replace(/(.{60}[^,]*,) /g, '$1\n         '), `  prcomp(scale. = ${p.sc === 'yes' ? 'TRUE' : 'FALSE'})`, 'summary(pca)', 'pca$rotation[, 1:2]        # the loadings', '', 'as_tibble(pca$x) |>', ...(s.c.g ? [`  mutate(group = factor(my_data$${bt(s.c.g.name)})) |>`, '  ggplot(aes(PC1, PC2, colour = group)) +'] : ['  ggplot(aes(PC1, PC2)) +']), '  geom_point(size = 2.5)'); }
});
const VIEWS = Object.keys(EXP).filter(k => EXP[k].own).map(k => k.slice(4));
const ownFor = id => VIEWS.find(v => EXP['own.' + v].see[0] === id) || VIEWS.find(v => EXP['own.' + v].see.includes(id)) || null;

/* which columns fit a role */
const fits = (c, kind) => ({ num: c.num && c.lev.length > 2, grp: c.lev.length > 1 && c.lev.length < 13, bin: c.lev.length === 2, any: c.lev.length > 1 && c.lev.length * 1.5 <= c.v.length - c.miss && (!c.num || c.lev.every(Number.isInteger)), nums: c.num && c.lev.length > 2 }[kind.replace('?', '')]);
/* 1, 2, 3, ... is probably the number of a row or a reading, so not the first choice */
const isIndex = c => c.num && c.lev.length > 2 && c.lev.every((v, i) => v === c.lev[0] + i) && new Set(c.lev.map(v => c.v.filter(u => u === v).length)).size === 1;
function choose(view) { /* the first columns that fit, each used once; null if the data do not allow this view */
  const o = {}, used = new Set(), N = EXP['own.' + view].needs, cs = DATA.d.cols, early = k => ({ bin: 0, grp: 1, any: 2, num: 3, nums: 4 }[k.replace('?', '')]);
  for (const [r, k] of Object.entries(N).sort((a, b) => early(a[1]) - early(b[1]))) {
    if (k.startsWith('nums')) { o[r] = cs.map((_, i) => i).filter(i => fits(cs[i], k)).slice(0, 60); if (o[r].length < 3) return null; continue; }
    const c = cs.map((_, i) => i).filter(i => fits(cs[i], k) && !used.has(i)).sort((a, b) => k === 'num' ? isIndex(cs[a]) - isIndex(cs[b]) : k.startsWith('grp') ? (cs[a].lev.length > 6) - (cs[b].lev.length > 6) : 0), i = k === 'grp?' ? c.find(j => !cs[j].num) : k === 'bin' && (r === 'e' || r === 'y') ? c.find(j => cs[j].lev.some(v => YES.test(String(v)))) ?? c[0] : k === 'any' ? c.find(j => cs[j].lev.length > 2) ?? c[0] : r === 't' ? c.find(j => /day|time|dag|week|month|hour|maand|uur|jour|tag|zeit|день|час/i.test(cs[j].name)) ?? c[0] : r === 'g' || r === 'h' ? c.find(j => !cs[j].num) ?? c[0] : c[0];
    if (i === undefined) { if (k.endsWith('?')) { o[r] = -1; continue; } return null; } o[r] = i; used.add(i);
  }
  if (view === 'relate') { const c = cs.map((_, i) => i).filter(i => fits(cs[i], 'num')).sort((a, b) => isIndex(cs[a]) - isIndex(cs[b])); if (c.length > 1) { o.x = c[0]; o.y = c[1]; } } return o;
}
function take() { /* the chosen columns, without the rows that miss a value */
  const cs = DATA.d.cols, ro = DATA.roles[DATA.view], pick1 = {}, flat = []; for (const r in ro) { if (Array.isArray(ro[r])) { pick1[r] = ro[r].map(i => cs[i]); flat.push(...pick1[r]); } else if (ro[r] >= 0) { pick1[r] = cs[ro[r]]; flat.push(cs[ro[r]]); } }
  const ok = many(DATA.d.n, i => i).filter(i => flat.every(c => c.v[i] !== null)), d = {}, c = {}; for (const r in pick1) { const q = pick1[r]; if (Array.isArray(q)) { d[r] = q.map(k => ok.map(i => k.v[i])); c[r] = q; } else { d[r] = ok.map(i => q.v[i]); c[r] = { ...q, lev: q.lev.filter(l => d[r].includes(l)) }; } } return { d, c, lost: DATA.d.n - ok.length };
}
function dataPage(msg = '') {
  S0 = null; document.title = oT('title'); const D = DATA.d, w = $('main');
  const head = `<h1>${oE('title')}</h1><p class="lead">${oE('lead')}</p>`;
  if (!D) {
    w.innerHTML = `<div class="wrap">${head}<div class="load"><label class="btn main filebtn">${oE('file')}<input type="file" id="csv" accept=".csv,.tsv,.txt,text/csv,text/plain,text/tab-separated-values"></label><p class="bad" role="alert">${msg ? oE('err.' + msg) : ''}</p>
      <details><summary>${oE('paste')}</summary><p>${oE('pastehow')}</p><textarea id="paste" class="field" rows="8" aria-label="${oE('paste')}" spellcheck="false"></textarea><p><button type="button" class="btn" id="usepaste">${oE('use')}</button></p></details></div>
      <h2>${oE('noown')}</h2><div class="opts">${Object.keys(EXAMPLES).map(k => `<button type="button" class="opt" data-example="${k}">${oE('example.' + k)}</button>`).join('')}</div><h2 class="gap">${oE('howto')}</h2><ul class="tries">${oT('how').map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`; return;
  }
  const can = VIEWS.filter(v => DATA.roles[v]); if (!can.includes(DATA.view)) DATA.view = can[0] || ''; const v = DATA.view, E = EXP['own.' + v];
  const cap = `<div class="fileline"><p><b>${esc(DATA.ex ? oT('example.' + DATA.ex) : DATA.name)}</b>${CL()} ${oE('size', { n: shownN(D.n), k: D.cols.length })}</p><span>${DATA.ex && !inApp ? `<button type="button" class="plain" id="savecsv">${oE('savecsv')}</button>` : ''}<button type="button" class="plain" id="otherdata">${oE('otherdata')}</button></span></div>
    <details class="peek"><summary>${oE('peek')}</summary>${table(D.cols.slice(0, 12).map(c => c.name), [D.cols.slice(0, 12).map(c => oT(c.num ? 'isnum' : 'iscat')), ...many(Math.min(6, D.n), i => D.cols.slice(0, 12).map(c => c.v[i] === null ? '–' : String(c.v[i])))])}<p>${oE('peekwhy')}</p></details>`;
  if (!E) { w.innerHTML = `<div class="wrap">${head}${cap}${note(oT('noview'))}</div>`; return; }
  const ro = DATA.roles[v], sel = (r, k) => k.startsWith('nums') ? `<fieldset class="ctl cols3"><legend>${esc(T(`exp.own.${v}.roles.${r}`))}</legend>${D.cols.map((c, i) => fits(c, k) ? `<label class="chk"><input type="checkbox" data-role="${r}" value="${i}"${ro[r].includes(i) ? ' checked' : ''}>${esc(c.name)}</label>` : '').join('')}</fieldset>`
    : `<label class="role"><span>${esc(T(`exp.own.${v}.roles.${r}`))}</span><select data-role="${r}">${k.endsWith('?') ? `<option value="-1">${oE('none')}</option>` : ''}${D.cols.map((c, i) => fits(c, k) ? `<option value="${i}"${ro[r] === i ? ' selected' : ''}>${esc(c.name)}</option>` : '').join('')}</select></label>`;
  const { d, c, lost } = take(); S0 = { id: 'own.' + v, p: { ...defs('own.' + v), ...(DATA.p && DATA.p[v]) }, seed: 1, m: {}, d, c, lev0: c.g ? c.g.lev : [], turn: DATA.turn };
  w.innerHTML = `<div class="wrap">${head}${cap}<h2 class="gap">${oE('ask')}</h2><div class="opts views">${VIEWS.map(k => `<button type="button" class="opt${k === v ? ' on' : ''}" data-view="${k}" aria-pressed="${k === v}"${DATA.roles[k] ? '' : ` disabled title="${esc(T(`exp.own.${k}.need`))}"`}>${esc(T(`exp.own.${k}.tab`))}</button>`).join('')}</div>
    <h2 class="gap" id="viewh" tabindex="-1">${esc(T(`exp.own.${v}.title`))}</h2><p>${esc(T(`exp.own.${v}.lead`))}</p><div class="roles">${Object.entries(E.needs).map(([r, k]) => sel(r, k)).join('')}</div>${lost ? note(oT('lost', { n: lost })) : ''}
    <div class="lab-grid"><div><div class="figure" id="fig"></div></div><div class="panel"><div class="ctls">${Object.keys(E.params).map(k => control('own.' + v, k)).join('')}</div>${E.acts.length ? `<div class="acts">${E.acts.map(a => `<button type="button" class="btn act" data-act="${a}">${esc(T(`exp.own.${v}.acts.${a}`))}</button>`).join('')}</div>` : ''}<dl id="reads"></dl></div></div>
    <div class="cols"><section><h2>${oE('mind')}</h2><p>${esc(T(`exp.own.${v}.mind`))}</p><p><a href="#guide">${oE('toguide')}</a></p></section><section><h2>${oE('learn')}</h2><ul class="see">${E.see.map(i => `<li><a href="${href(i)}">${i} ${esc(T(`exp.${i}.title`))}</a></li>`).join('')}</ul>
      <details class="code"><summary>${U('rcode')}</summary><pre id="rcode" tabindex="0"></pre><button type="button" class="btn" id="copy">${U('copy')}</button></details></section></div></div>`;
  E.run('init', S0); paint();
}
PAGES.data = q => { const v = new URLSearchParams(q).get('view'); if (VIEWS.includes(v) && (!DATA.d || DATA.roles[v])) DATA.view = v; dataPage(); };
function load(text, name, ex = '') { const d = parseCSV(text); if (d.error || !d.cols) { DATA.d = null; dataPage(d.error || 'short'); return; } Object.assign(DATA, { d, name, ex, text, turn: false, p: {}, roles: {} }); for (const v of VIEWS) { const c = choose(v); if (c) DATA.roles[v] = c; } dataPage(); scrollTo(0, 0); }
async function loadFile(f) { if (/\.(xlsx?|ods|numbers)$/i.test(f.name)) { dataPage('excel'); return; } if (f.size > 2e7) { dataPage('big'); return; } let b; try { b = await f.arrayBuffer(); } catch (e) { dataPage('read'); return; } let t = new TextDecoder().decode(b); if (t.includes('\uFFFD')) t = new TextDecoder('windows-1252').decode(b); load(t, f.name); }
document.addEventListener('change', e => {
  const t = e.target; if (t.id === 'csv' && t.files[0]) { loadFile(t.files[0]); return; } if (!t.dataset.role || !DATA.d) return; const r = DATA.roles[DATA.view], k = t.dataset.role, y = scrollY;
  if (t.type === 'checkbox') { const a = [...document.querySelectorAll(`[data-role="${k}"]:checked`)].map(x => +x.value); if (a.length < 3) { t.checked = true; return; } r[k] = a; } else { const old = r[k]; r[k] = +t.value; for (const o in r) if (o !== k && r[o] === r[k] && r[k] >= 0) { const kind = EXP['own.' + DATA.view].needs[o]; r[o] = old >= 0 && fits(DATA.d.cols[old], kind) ? old : kind.endsWith('?') ? -1 : DATA.d.cols.findIndex((c, i) => i !== r[k] && fits(c, kind)); if (r[o] < 0 && !kind.endsWith('?')) { r[o] = r[k]; } } }
  DATA.p[DATA.view] = S0 ? S0.p : undefined; const v = t.value; dataPage(); scrollTo(0, y); const f = [...document.querySelectorAll(`[data-role="${k}"]`)].find(x => x.type !== 'checkbox' || x.value === v); if (f) f.focus({ preventScroll: true });
});
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.example) load(EXAMPLES[b.dataset.example](), b.dataset.example + '.csv', b.dataset.example);
  else if (b.dataset.view) { if (S0) DATA.p[DATA.view] = S0.p; DATA.view = b.dataset.view; const y = scrollY; dataPage(); scrollTo(0, y); $(`[data-view=${DATA.view}]`).focus({ preventScroll: true }); }
  else if (b.id === 'usepaste') load($('#paste').value, 'my_data.csv'); else if (b.id === 'otherdata') { DATA.d = null; dataPage(); }
  else if (b.id === 'savecsv') save('data:text/csv;charset=utf-8,' + encodeURIComponent(DATA.text), DATA.name);
});
