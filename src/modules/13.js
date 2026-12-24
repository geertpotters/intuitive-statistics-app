'use strict';
/* ---------- Module 13 ---------- */
const WN = [[0, 0], [0, 1], [1, 0], [1, 1]];
const f3 = v => v < .001 ? '< 0.001' : v.toFixed(3);
const pcell = p => ({ v: f3(p), c: p < .05 ? 'hit' : '' });
/* four sets of values per combination of two factors, in one long list */
const crossed = c => { const a = [], b = [], y = []; c.forEach((d, i) => d.forEach(v => { a.push(WN[i][0]); b.push(WN[i][1]); y.push(v); })); return { a, b, y }; };
const interPlot = (w, h, m, y, L, { xf = 'b', pts = null, extra } = {}) => {
  const p = new Plot({ w, h, x: [-.35, 1.35], y, mt: 36 }); p.axes({ xl: '', yl: L('y'), xt: [0, 1], fx: v => L((xf === 'b' ? 'n' : 'w') + v), fy: neg }); const at = (l, x) => xf === 'b' ? l * 2 + x : x * 2 + l;
  if (pts) pts.forEach((d, i) => { const [a, b] = WN[i], [l, x] = xf === 'b' ? [a, b] : [b, a]; d.forEach((v, j) => p.dot(x + (l ? .1 : -.1) + ((j * 5) % 11 / 10 - .5) * .12, v, 3.5, 'pt faint ' + (l ? 'orange' : 'blue'))); });
  if (extra) extra(p); [0, 1].forEach(l => p.path([[0, m[at(l, 0)]], [1, m[at(l, 1)]]], 'line ' + (l ? 'orange' : 'blue'))); return p;
};
EXP['13.1'] = {
  params: { sd: { min: 0.5, max: 4, step: 0.5, def: 2 }, n: { vals: [4, 6, 10, 20, 40], def: 10 } }, acts: ['flip', 'one', 'par'],
  run(act, s) {
    const m = s.m, SET = { flip: [9, 13, 13, 9], one: [9, 9, 9, 14], par: [8, 11, 11, 14] }; if (SET[act]) m.mu = [...SET[act]]; else if (!m.mu) m.mu = [8, 11, 10, 15]; const g = S.rng(s.seed + 1300);
    m.e = many(4, () => { const z = many(s.p.n, () => g.norm()), a = S.mean(z), b = S.sd(z); return z.map(v => (v - a) / b * s.p.sd); });
  },
  fit(s) { const d = s.m.mu.map((v, i) => s.m.e[i].map(e => v + e)), c = crossed(d); return { d, t: S.twoway(c.y, c.a, c.b) }; },
  draw(s, w) {
    const L = labs('13.1'), { d, t } = EXP['13.1'].fit(s), mu = s.m.mu, p = s.m.P = interPlot(w, 330, mu, [0, 24], L, { pts: d }); mu.forEach((v, i) => grab(p, WN[i][1], v, String(i), 'pt ' + (WN[i][0] ? 'orange' : 'blue'), `${L('w' + WN[i][0])}, ${L('n' + WN[i][1])}: ${f1(v)}`, 11));
    return p.svg(L('y')) + legend(['line blue', L('w0')], ['line orange', L('w1')]) + table([L('src'), 'F', 'p'], [[L('w'), f2(t.I.a.F), pcell(t.I.a.p)], [L('n'), f2(t.I.b.F), pcell(t.I.b.p)], [L('ix'), f2(t.int.F), pcell(t.int.p)]], L('cap'));
  },
  drag(s, id, px, py) { s.m.mu[+id] = Math.round(hold(back(s.m.P, px, py)[1], 2, 22) * 10) / 10; },
  read(s) { const m = s.m.mu, a = m[1] - m[0], b = m[3] - m[2]; return [['e0', n1(a), 'blue'], ['e1', n1(b), 'orange'], ['avg', n1((a + b) / 2)], ['ix', n1(b - a), 'ink']]; },
  r: (p, s) => HEAD(51) + R('means <- tribble(~water, ~nutrient, ~mean,', ...(s && s.m.mu ? s.m.mu : [8, 11, 10, 15]).map((v, i) => `                 "${['low', 'high'][WN[i][0]]}", "${['poor', 'rich'][WN[i][1]]}", ${v}${i < 3 ? ',' : ')'}`), `plants <- means |>`, `  mutate(biomass = map(mean, \\(m) rnorm(${p.n}, m, ${p.sd}))) |>`, '  unnest(biomass) |>', '  mutate(water = fct_inorder(water), nutrient = fct_inorder(nutrient))', '', 'summary(aov(biomass ~ water * nutrient, data = plants))   # read the last effect first', '', 'ggplot(plants, aes(nutrient, biomass, colour = water, group = water)) +', '  stat_summary(fun = mean, geom = "line") +', '  stat_summary(fun = mean, geom = "point", size = 3)')
};

const CELLS = { book: [4, 4, 6, 8], equal: [6, 6, 6, 6], skew: [2, 9, 9, 2] };
EXP['13.2'] = {
  params: { sizes: { opts: ['equal', 'book', 'skew'], def: 'book' }, ew: { min: 0, max: 5, step: 0.5, def: 2 }, en: { min: 0, max: 5, step: 0.5, def: 3 }, ix: { min: -5, max: 5, step: 0.5, def: 0 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 1310), z = many(4, () => many(9, () => 2 * g.norm())), { sizes, ew, en, ix } = s.p, d = CELLS[sizes].map((n, i) => z[i].slice(0, n).map(v => 10 + ew * WN[i][0] + en * WN[i][1] + ix * WN[i][0] * WN[i][1] + v)), c = crossed(d); s.m = { d, t: S.twoway(c.y, c.a, c.b) }; },
  draw(s, w) {
    const L = labs('13.2'), { d, t } = s.m, u = d.map(r => r.map((_, j) => ((j * 4) % 9) / 8)), p = strips(w, 270, d, WN.map(([a, b]) => `${L('w' + a)}, ${L('n' + b)}`), u, { yl: L('y'), cls: ['blue', 'blue', 'orange', 'orange'] }), row = (k, x) => [L(k), pcell(x.a.p), pcell(x.b.p)];
    return p.svg(L('y')) + table([L('type'), L('w'), L('n')], [row('t1', t.I), row('t1r', t.Irev), row('t2', t.II), row('t3', t.III)], L('cap'));
  },
  read(s) { const { d, t } = s.m, r = k => { const v = [t.I[k].p, t.Irev[k].p, t.II[k].p, t.III[k].p]; return [Math.min(...v), Math.max(...v)]; }, f = ([a, b]) => f3(a) === f3(b) ? f3(a) : `${f3(a)} – ${f3(b)}`; return [['n', d.map(v => v.length).join(', '), 'ink'], ['w', f(r('a'))], ['nu', f(r('b'))], ['ix', f3(t.int.p)]]; },
  r: p => { const [a, b, c, d] = CELLS[p.sizes]; return HEAD(51) + R('library(car)', '', `plants <- tibble(water = rep(c("low", "high"), c(${a + b}, ${c + d})),`, `                 nutrient = rep(c("poor", "rich", "poor", "rich"), c(${CELLS[p.sizes].join(', ')}))) |>`, `  mutate(biomass = 10 + ${p.ew} * (water == "high") + ${p.en} * (nutrient == "rich") +`, `           ${p.ix} * (water == "high" & nutrient == "rich") + rnorm(n(), sd = 2))`, 'count(plants, water, nutrient)      # equal numbers?', '', 'summary(aov(biomass ~ water * nutrient, data = plants))     # type I, water first', 'summary(aov(biomass ~ nutrient * water, data = plants))     # type I, nutrient first', 'Anova(lm(biomass ~ water * nutrient, data = plants), type = 2)', '', '# type III only makes sense with sum-to-zero coding', 'model <- lm(biomass ~ water * nutrient, data = plants,', '            contrasts = list(water = "contr.sum", nutrient = "contr.sum"))', 'Anova(model, type = 3)'); }
};

EXP['13.3'] = {
  params: { within: { opts: ['water', 'nutrient'], def: 'water' }, adj: { opts: ['none', 'tukey'], def: 'tukey' }, e: { min: 0, max: 5, step: 0.5, def: 1 }, ix: { min: -6, max: 6, step: 0.5, def: 3 }, n: { vals: [3, 5, 8, 12, 20], def: 8 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 1320), { e, ix, n } = s.p, d = many(2, a => many(3, b => many(n, () => 10 + 1 * a + (e + ix * a) * b / 2 + 2 * g.norm()))), y = d.flat(2), A = [], b1 = [], b2 = []; d.forEach((r, a) => r.forEach((c, b) => c.forEach(() => { A.push(a); b1.push(+(b === 1)); b2.push(+(b === 2)); })));
    const df = 6 * n - 6, rss = S.sum(d.flat().map(c => S.variance(c) * (n - 1))), F = (S.lm(y, A, b1, b2).rss - rss) / 2 / (rss / df), m = d.map(r => r.map(S.mean)); s.m = { d, m, df, ms: rss / df, F, p: S.pfu(F, 2, df) };
    const se = Math.sqrt(2 * s.m.ms / n), tk = s.p.adj === 'tukey', con = (k, d0, lab) => { const t = Math.abs(d0) / se, q = tk && k > 2 ? S.qtukey(.95, k, df) / Math.SQRT2 : S.qt(.975, df); return { lab, d: d0, lo: d0 - q * se, hi: d0 + q * se, p: tk && k > 2 ? S.ptukeyu(t * Math.SQRT2, k, df) : S.pt2(t, df) }; };
    s.m.c = s.p.within === 'water' ? [0, 1].flatMap(a => [[0, 1], [0, 2], [1, 2]].map(([i, j]) => con(3, m[a][j] - m[a][i], [a, j, i]))) : [0, 1, 2].map(b => con(2, m[1][b] - m[0][b], [b]));
  },
  draw(s, w) {
    const L = labs('13.3'), { d, m, c } = s.m, [w1, w2] = halves(w), p = new Plot({ w: w1, h: 320, x: [-.4, 2.4], y: minmax(d.flat(2)), mt: 36 }); p.axes({ xl: L('nx'), yl: L('y'), xt: [0, 1, 2], fx: v => L('n' + v), fy: neg });
    d.forEach((r, a) => { r.forEach((v, b) => v.forEach((y, j) => p.dot(b + (a ? .12 : -.12) + ((j * 5) % 11 / 10 - .5) * .14, y, 3.5, 'pt faint ' + (a ? 'orange' : 'blue')))); p.path(m[a].map((v, b) => [b, v]), 'line ' + (a ? 'orange' : 'blue')); m[a].forEach((v, b) => p.dot(b, v, 7, 'pt ' + (a ? 'orange' : 'blue'))); });
    const name = l => s.p.within === 'water' ? `${L('w' + l[0])}${CL()} ${L('n' + l[1])} − ${L('n' + l[2])}` : `${L('n' + l[0])}: ${L('w1')} − ${L('w0')}`, q = new Plot({ w: w2, h: 70 + 42 * c.length, ml: 14, x: minmax([...c.flatMap(v => [v.lo, v.hi]), 0], .08), y: [.4, c.length + .8], mt: 20 }); q.axes({ xl: L('dx'), yt: null, fx: neg }).v(0, 'truth');
    c.forEach((v, i) => { const y = c.length - i; interval(q, y, v.lo, v.hi, v.d, v.p < .05 ? 'orange' : 'ink'); q.text(q.x0, q.sy(y) - 13, `${name(v.lab)}, ${psay(v.p)}`, 'lab strong bg'); });
    return wrap2(p.svg(L('y')), q.svg(L('dx'))) + legend(['line blue', L('w0')], ['line orange', L('w1')]);
  },
  read: s => [['ix', f3(s.m.p), 'ink'], ['k', String(s.m.c.length)], ['sig', String(s.m.c.filter(v => v.p < .05).length), 'orange'], ['df', String(s.m.df)]],
  r: p => HEAD(51) + R('library(emmeans)', '', `plants <- expand_grid(water = c("low", "high"), nutrient = c("none", "half", "full"), plant = 1:${p.n}) |>`, '  mutate(water = fct_inorder(water), nutrient = fct_inorder(nutrient), dose = (as.integer(nutrient) - 1) / 2,', `         biomass = 10 + (water == "high") + (${p.e} + ${p.ix} * (water == "high")) * dose + rnorm(n(), sd = 2))`, '', 'model <- aov(biomass ~ water * nutrient, data = plants)', 'summary(model)      # the interaction first', `emmeans(model, pairwise ~ ${p.within === 'water' ? 'nutrient | water' : 'water | nutrient'}, adjust = "${p.adj}")`, '', `emmip(model, water ~ nutrient, CIs = TRUE)`)
};

EXP['13.4'] = {
  params: { code: { opts: ['treat', 'sum'], def: 'treat' }, base: { opts: ['poor', 'rich'], def: 'poor' }, ix: { min: -5, max: 5, step: 0.5, def: 4 }, n: { vals: [4, 6, 8, 12, 20], def: 8 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 1330), { ix, n } = s.p, d = WN.map(([a, b]) => many(n, () => 10 + 3 * b + ix * a * b + 2 * g.norm())), c = crossed(d); s.m = { d, m: d.map(S.mean), t: S.twoway(c.y, c.a, c.b), f: S.twoway(c.y, c.a, c.b.map(v => 1 - v)) }; },
  now(s) { const { m, t, f } = s.m, g = [m[2] - m[0], m[3] - m[1]]; return s.p.code === 'sum' ? { d: (g[0] + g[1]) / 2, x: t.III.a, at: null } : s.p.base === 'poor' ? { d: g[0], x: t.IIItr.a, at: 0 } : { d: g[1], x: f.IIItr.a, at: 1 }; },
  draw(s, w) {
    const L = labs('13.4'), { d, m, t, f } = s.m, k = EXP['13.4'].now(s), gap = [[0, m[0], m[2]], [1, m[1], m[3]], [.5, (m[0] + m[1]) / 2, (m[2] + m[3]) / 2]], at = k.at === null ? 2 : k.at;
    const p = interPlot(w, 320, m, minmax(d.flat()), L, { pts: d }); m.forEach((v, i) => p.dot(WN[i][1], v, 7, 'pt ' + (WN[i][0] ? 'orange' : 'blue'))); p.path([[gap[at][0], gap[at][1]], [gap[at][0], gap[at][2]]], 'line fat ink'); [1, 2].forEach(j => p.dot(gap[at][0], gap[at][j], 6, 'pt ink'));
    const row = (l, x, on) => [(on ? '▸ ' : '') + L(l), f2(x.F), pcell(x.p)]; const c = s.p.code, b = s.p.base;
    return p.svg(L('y')) + legend(['line blue', L('w0')], ['line orange', L('w1')], ['line ink', L('gap')]) + table([L('cod'), 'F', 'p'], [row('c1', t.IIItr.a, c === 'treat' && b === 'poor'), row('c2', f.IIItr.a, c === 'treat' && b === 'rich'), row('c3', t.III.a, c === 'sum')], L('cap'));
  },
  read(s) { const L = labs('13.4'), k = EXP['13.4'].now(s); return [['ask', L(k.at === null ? 'avg' : 'at' + k.at), 'ink'], ['d', n1(k.d)], ['p', f3(k.x.p), 'orange'], ['ix', f3(s.m.t.int.p)]]; },
  r: p => HEAD(51) + R('library(car)', '', `plants <- expand_grid(water = c("low", "high"), nutrient = c("poor", "rich"), plant = 1:${p.n}) |>`, `  mutate(water = fct_relevel(water, "low"), nutrient = fct_relevel(nutrient, "${p.base}"),`, `         biomass = 10 + 3 * (nutrient == "rich") + ${p.ix} * (water == "high" & nutrient == "rich") +`, '           rnorm(n(), sd = 2))', '', `options(contrasts = c("${p.code === 'sum' ? 'contr.sum' : 'contr.treatment'}", "contr.poly"))${p.code === 'sum' ? '' : '     # the default in R'}`, 'Anova(aov(biomass ~ water * nutrient, data = plants), type = 3)', '', '# this one asks for the effect of water, averaged over the nutrient levels', 'options(contrasts = c("contr.sum", "contr.poly"))', 'Anova(aov(biomass ~ water * nutrient, data = plants), type = 3)', 'options(contrasts = c("contr.treatment", "contr.poly"))   # back to the default')
};
