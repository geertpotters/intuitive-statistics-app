'use strict';
/* ---------- Module 2 ---------- */
const LF = STORY.leaf, round2 = v => Math.round(v / LF.step) * LF.step, LU = ' ' + LF.unit, LU2 = LU + '²', LV = LF.sd ** 2;
const LEAVES = { sym: g => LF.mu + LF.sd * g.norm(), tail: g => LF.lo + LF.tail * gexp(g) };
const leafR = k => k === 'sym' ? `rnorm(n, mean = ${LF.mu}, sd = ${LF.sd})` : `${LF.lo} + rexp(n, rate = 1 / ${LF.tail})`;
EXP['2.1'] = {
  params: { sp: { opts: ['sym', 'tail'], def: 'sym' }, n: { vals: [3, 5, 9, 15, 25, 41], def: 15 } }, acts: ['twig', 'again'],
  run(act, s) {
    if (act === 'twig') { if (s.m.twig === undefined) { s.m.twig = s.m.d[0]; s.m.d[0] = LF.far; } else { s.m.d[0] = s.m.twig; s.m.twig = undefined; } return; }
    const g = S.rng(s.seed + 200); s.m = { d: many(s.p.n, () => hold(LEAVES[s.p.sp](g), ...LF.hold)), u: many(s.p.n, () => g.u()) };
  },
  draw(s, w) {
    const L = labs('2.1'), { d, u, twig } = s.m, far = twig !== undefined, p = s.m.P = new Plot({ w, h: 300, x: far ? LF.wide : LF.x, y: [0, 1], ml: 16, mr: 16, mt: 40, mb: 92 }), m = S.mean(d), q = S.median(d);
    p.add(`<path class="base thick" d="M${p.x0} ${p.y0}H${p.x1}"/>`);
    for (const v of niceTicks(...p.x, w < 480 ? 5 : 9)) p.text(p.sx(v), p.y0 + 20, String(v), 'tick', 'middle');
    const X = p.sx(m); p.add(`<path class="fulcrum" d="M${X.toFixed(1)} ${p.y0 + 2}l14 26h-28z"/>`).text(hold(X, 50, w - 50), p.y0 + 46, L('mean'), 'lab strong bg', 'middle');
    p.v(q, 'truth', p.y1 - 6).text(hold(p.sx(q), 50, w - 50), p.y1 - 14, L('median'), 'lab strong', 'middle');
    d.forEach((v, i) => grab(p, v, .12 + .8 * u[i], i, 'pt orange', L('leaf', { v: f0(v) })));
    return p.text((p.x0 + p.x1) / 2, p.h - 8, L('x'), 'axl', 'middle').svg(L('x'));
  },
  drag(s, id, x) { s.m.d[+id] = round2(hold(back(s.m.P, x, 0)[0], ...s.m.P.x)); },
  read: s => { const { d } = s.m, m = S.mean(d), q = S.median(d); return [['mean', f1(m) + LU, 'ink'], ['median', f1(q) + LU, 'blue'], ['gap', (m >= q ? '+' : '−') + f1(Math.abs(m - q)) + LU], ['sd', f1(S.sd(d)) + LU], ['iqr', f1(S.iqr(d)) + LU]]; },
  r: (p, s) => HEAD(1) + R(`n <- ${p.n}`, `leaves <- tibble(length_mm = ${leafR(p.sp)})`, ...(s && s.m.twig !== undefined ? [`leaves$length_mm[1] <- ${LF.far}   # the mislabelled twig`] : []), '', 'leaves |>', '  summarise(mean = mean(length_mm), median = median(length_mm),', '            sd = sd(length_mm), IQR = IQR(length_mm))', '',
    'ggplot(leaves, aes(length_mm, 0)) +', '  geom_jitter(width = 0, colour = "orange", size = 3) +', '  geom_vline(aes(xintercept = mean(length_mm))) +', '  geom_vline(aes(xintercept = median(length_mm)), colour = "blue") +', '  labs(x = "Leaf length (mm)", y = NULL)')
};

EXP['2.2'] = {
  params: { n: { vals: [3, 4, 5, 6, 8], def: 5 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 210); s.m = { d: many(s.p.n, () => round2(hold(LF.mu + LF.sd * g.norm(), ...LF.near))) }; },
  draw(s, w) {
    const L = labs('2.2'), { d } = s.m, m = S.mean(d), sd = S.sd(d), span = LF.x2[1] - LF.x2[0], k = (w - 32) / span, tall = Math.max(60, ...d.map(v => Math.abs(v - m) * k)), p = s.m.P = new Plot({ w, h: Math.round(tall + 84), x: LF.x2, y: [0, 1], ml: 16, mr: 16, mt: 34, mb: 48 });
    [...d].sort((a, b) => Math.abs(b - m) - Math.abs(a - m)).forEach(v => { const z = Math.abs(v - m) * k; p.add(`<rect class="sq" x="${p.sx(Math.min(v, m)).toFixed(1)}" y="${(p.y0 - z).toFixed(1)}" width="${z.toFixed(1)}" height="${z.toFixed(1)}"/>`); });
    const z = sd * k; p.add(`<rect class="sq avgsq" x="${p.sx(m).toFixed(1)}" y="${(p.y0 - z).toFixed(1)}" width="${z.toFixed(1)}" height="${z.toFixed(1)}"/>`);
    p.axes({ xl: L('x'), yt: null }).v(m, 'line ink', p.y1).text(p.sx(m), p.y1 - 10, L('mean', { m: f1(m) }), 'lab strong', 'middle');
    d.forEach((v, i) => grab(p, v, 0, i, 'pt orange', L('leaf', { v })));
    return p.svg(L('x')) + legend(['orange', L('sq')], ['dash', L('avg')]);
  },
  drag(s, id, x) { s.m.d[+id] = round2(hold(back(s.m.P, x, 0)[0], ...LF.drag)); },
  read: s => { const { d } = s.m, m = S.mean(d), q = S.sum(d.map(v => (v - m) ** 2)); return [['dev', d.map(v => (v > m ? '+' : '') + n1(v - m)).join('  ')], ['sum', '0'], ['ss', f0(q) + LU2, 'orange'], ['var', f1(q / (d.length - 1)) + LU2], ['sd', f1(Math.sqrt(q / (d.length - 1))) + LU, 'ink']]; },
  r: (p, s) => R('library(tidyverse)', '', `leaves <- tibble(length_mm = ${s ? vec(s.m.d, LF.step < 1 ? 1 : 0) : LF.three}) |>`, '  mutate(deviation = length_mm - mean(length_mm),', '         squared = deviation^2)', 'leaves', '',
    'leaves |>', '  summarise(sum_of_deviations = sum(deviation),        # always zero', '            variance = sum(squared) / (n() - 1),       # square millimetres', '            sd = sqrt(variance))                       # millimetres again', '', 'var(leaves$length_mm)   # the same, in one step', 'sd(leaves$length_mm)')
};

EXP['2.3'] = {
  params: { n: { vals: [2, 3, 4, 5, 7, 10, 15, 20, 30, 50], def: 5 } }, acts: ['one', 'hundred', 'thousand', 'clear'],
  run(act, s) {
    if (act === 'init' || act === 'clear') s.m = { g: S.rng(s.seed + 220), t: 0, a: 0, trail: [] };
    if (act === 'clear') return; const k = { init: 1, one: 1, hundred: 100, thousand: 1000 }[act], n = s.p.n, m = s.m;
    for (let i = 0; i < k && m.t < 20000; i++) { const v = S.variance(many(n, () => LF.mu + LF.sd * m.g.norm())); m.a += v; m.t++; m.last = v; if (m.t < 50 || m.t % Math.ceil(m.t / 60) === 0 || i === k - 1) m.trail.push([m.t, m.a / m.t]); }
  },
  draw(s, w) {
    const L = labs('2.3'), { trail } = s.m, k = (s.p.n - 1) / s.p.n, top = Math.min(LV * 500 / 144, Math.max(LV * 240 / 144, ...trail.map(v => v[1] * 1.08))), p = new Plot({ w, h: Math.max(310, Math.round(w * .46)), x: [1, Math.max(100, s.m.t)], logx: true, y: [0, top], mt: 34 });
    p.axes({ xl: L('x'), yl: L('y'), xt: [1, 10, 100, 1000, 10000].filter(v => v <= Math.max(100, s.m.t)) }).hl(LV, 'line ink dash');
    p.clip(() => p.path(trail.map(([x, y]) => [x, y * k]), 'line orange').path(trail, 'line blue'));
    if (trail.length) { const [x, y] = trail[trail.length - 1]; p.clip(() => p.dot(x, y * k, 6, 'pt orange').dot(x, y, 6, 'pt blue')); }
    return p.svg(L('y')) + legend(['line orange', L('n')], ['line blue', L('n1')], ['dash line', L('truth')]);
  },
  read: s => { const a = s.m.t ? s.m.a / s.m.t : NaN, k = (s.p.n - 1) / s.p.n, u = v => s.m.t ? f1(v) + LU2 : '…'; return [['truth', LV + LU2, 'ink'], ['n', u(a * k), 'orange'], ['n1', u(a), 'blue'], ['short', pct(1 / s.p.n)], ['t', String(s.m.t)]]; },
  r: p => HEAD(1) + R(`n <- ${p.n}`, '', 'samples <- tibble(sample = 1:5000) |>', `  mutate(leaves = map(sample, \\(i) rnorm(n, mean = ${LF.mu}, sd = ${LF.sd})),`, '         divide_by_n = map_dbl(leaves, \\(x) sum((x - mean(x))^2) / n),', '         divide_by_n_minus_1 = map_dbl(leaves, var))', '',
    'samples |>', `  summarise(across(starts_with("divide"), mean))   # the true variance is ${LV}`)
};

EXP['2.4'] = {
  params: { n: { vals: [5, 10, 20, 50, 100, 200, 500, 1000], def: 50 }, out: { min: 0, max: 5, step: 1, def: 0 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 230), all = many(1000, () => LF.mu + LF.sd * g.norm()); s.m.at = many(34, i => Math.round(5 * 200 ** (i / 33))).filter((v, i, a) => !i || v !== a[i - 1]); if (!s.m.at.includes(s.p.n)) s.m.at.push(s.p.n); s.m.at.sort((a, b) => a - b);
    s.m.c = s.m.at.map(n => { const d = [...many(Math.min(s.p.out, n), () => LF.far), ...all.slice(0, Math.max(0, n - s.p.out))]; return [Math.max(...d) - Math.min(...d), S.sd(d), S.iqr(d)]; }); s.m.now = s.m.c[s.m.at.indexOf(s.p.n)];
  },
  draw(s, w) {
    const L = labs('2.4'), { at, c, now } = s.m, p = new Plot({ w, h: Math.max(320, Math.round(w * .48)), x: [5, 1000], logx: true, y: [0, Math.max(LF.mu * 1.25, ...c.flat()) * 1.05], mt: 34 }), C = ['orange', 'ink', 'blue'];
    p.axes({ xl: L('x'), yl: L('y'), xt: [5, 10, 50, 100, 500, 1000] }).v(s.p.n, 'drop'); C.forEach((k, j) => p.path(at.map((n, i) => [n, c[i][j]]), 'line ' + k).dot(s.p.n, now[j], 6, 'pt ' + k));
    return p.svg(L('y')) + legend(['line orange', L('range')], ['line ink', L('sd')], ['line blue', L('iqr')]);
  },
  read: s => [['range', f0(s.m.now[0]) + LU, 'orange'], ['sd', f1(s.m.now[1]) + LU, 'ink'], ['iqr', f1(s.m.now[2]) + LU, 'blue']],
  r: p => HEAD(1) + R('n <- c(5, 10, 20, 50, 100, 200, 500, 1000)', `outliers <- ${p.out}   # mislabelled twigs of ${LF.far} mm`, `leaves <- rnorm(1000, mean = ${LF.mu}, sd = ${LF.sd})`, '',
    'spread <- tibble(n) |>', `  mutate(x = map(n, \\(k) c(rep(${LF.far}, outliers), leaves[seq_len(max(0, k - outliers))])),`, '         range = map_dbl(x, \\(v) diff(range(v))),', '         sd = map_dbl(x, sd),', '         IQR = map_dbl(x, IQR))', '',
    'spread |>', '  pivot_longer(range:IQR, names_to = "measure", values_to = "mm") |>', '  ggplot(aes(n, mm, colour = measure)) +', '  geom_line() +', '  scale_x_log10() +', '  labs(x = "Number of leaves", y = "Spread (mm)")')
};

const PEAKS = { one: [g => 50 + 8 * g.norm(), 'rnorm(150, 50, 8)'], skew: [g => 30 + 15 * gexp(g), '30 + rexp(150, rate = 1 / 15)'], two: [(g, i) => (i % 2 ? 70 : 30) + 4 * g.norm(), 'c(rnorm(75, 30, 4), rnorm(75, 70, 4))'] };
EXP['2.5'] = {
  params: { shape: { opts: ['one', 'skew', 'two'], def: 'one' }, bins: { min: 2, max: 60, step: 1, def: 20 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 240); s.m.d = many(150, i => PEAKS[s.p.shape][0](g, i)); },
  draw(s, w) {
    const L = labs('2.5'), { d } = s.m, x = s.p.shape === 'skew' ? [20, 130] : [10, 90], o = { w, x, ml: 14, mr: 14 }, lo = Math.min(...d), bw = (Math.max(...d) - lo) * 1.0001 / s.p.bins, c = bins(d, lo, bw);
    const a = new Plot({ ...o, h: 200, y: [0, topOf(c) * 1.05], mt: 30, mb: 12 }); a.clip(() => bars(a, c, lo, bw, 'orange')); a.axes({ yt: null, xt: [] }).text(14, 18, L('hist'), 'lab strong');
    const b = new Plot({ ...o, h: 84, mt: 30, mb: 8 }); b.clip(() => boxplot(b, d, 52, 34)); b.text(14, 18, L('box'), 'lab strong');
    const h = .9 * Math.min(S.sd(d), S.iqr(d) / 1.34) * 150 ** -.2, den = many(121, i => { const v = x[0] + (x[1] - x[0]) * i / 120; return [v, S.mean(d.map(u => S.dnorm(v, u, h)))]; }), top = Math.max(...den.map(v => v[1]));
    const v = new Plot({ ...o, h: 168, y: [-1.1, 1.1], mt: 30, mb: 44 }); v.path([...den.map(q => [q[0], q[1] / top]), ...den.reverse().map(q => [q[0], -q[1] / top])], 'area blue'); v.clip(() => boxplot(v, d.filter(u => Math.abs(u) < 1e9), v.sy(0), 14)); v.axes({ xl: L('x'), yt: null }).text(14, 18, L('violin'), 'lab strong');
    return a.svg(L('hist')) + b.svg(L('box')) + v.svg(L('violin'));
  },
  read: s => { const q = [0, .25, .5, .75, 1].map(v => f0(S.quantile(s.m.d, v))); return [['five', q.join(' · ')], ['mean', f1(S.mean(s.m.d))], ['near', String(s.m.d.filter(v => Math.abs(v - S.median(s.m.d)) < 5).length) + ' / 150']]; },
  r: p => HEAD(1) + R(`leaves <- tibble(value = ${PEAKS[p.shape][1]})`, '', 'summary(leaves$value)', '', 'ggplot(leaves, aes(value)) +', `  geom_histogram(bins = ${p.bins}, fill = "orange")`, '', 'ggplot(leaves, aes(value, "")) +', '  geom_violin(fill = "grey85") +', '  geom_boxplot(width = 0.12, outlier.shape = NA) +', '  labs(x = "Value", y = NULL)')
};

const X123 = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];
const ANSC = { 1: [X123, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]], 2: [X123, [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74]], 3: [X123, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]], 4: [[8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8], [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89]] };
EXP['2.6'] = {
  params: { set: { opts: ['1', '2', '3', '4'], def: '1' }, see: { opts: ['no', 'yes'], def: 'no' } }, acts: [],
  run(act, s) { if (s.m.set === s.p.set) return; s.m = { set: s.p.set, x: [...ANSC[s.p.set][0]], y: [...ANSC[s.p.set][1]] }; },
  draw(s, w) {
    const L = labs('2.6'), { x, y } = s.m; if (s.p.see === 'no') return `<div class="card"><p>${esc(L('hidden'))}</p></div>`;
    const p = s.m.P = new Plot({ w, h: Math.max(320, Math.round(w * .55)), x: [2, 20], y: [0, 14], mt: 20 }), f = S.ols(x, y); p.axes({ xl: 'x', yl: 'y' }); p.clip(() => p.fn(v => f.b0 + f.b1 * v, 'line blue'));
    x.forEach((v, i) => grab(p, v, y[i], i, 'pt orange', L('pt', { x: f1(v), y: f1(y[i]) }))); return p.svg(L('pic'));
  },
  drag(s, id, px, py) { const [a, b] = back(s.m.P, px, py); s.m.x[+id] = hold(a, 2.5, 19.5); s.m.y[+id] = hold(b, .4, 13.6); },
  read: s => { const { x, y } = s.m, f = S.ols(x, y); return [['mx', f2(S.mean(x))], ['my', f2(S.mean(y))], ['sx', f2(S.sd(x))], ['sy', f2(S.sd(y))], ['r', n2(S.cor(x, y)), 'ink'], ['line', `y = ${n2(f.b0)} + ${n2(f.b1)}x`, 'blue']]; },
  r: p => R('library(tidyverse)', '', '# the four data sets are part of R', 'quartet <- anscombe |>', '  pivot_longer(everything(), names_to = c(".value", "set"),', '               names_pattern = "(.)(.)")', '', 'quartet |>', '  summarise(mean_x = mean(x), mean_y = mean(y), sd_x = sd(x), sd_y = sd(y),', '            correlation = cor(x, y), .by = set)', '',
    `ggplot(filter(quartet, set == "${p.set}"), aes(x, y)) +`, '  geom_point(size = 3) +', '  geom_smooth(method = "lm", formula = y ~ x, se = FALSE)   # and now all four: + facet_wrap(~ set)')
};

EXP['2.7'] = {
  params: { sd: { min: 0.1, max: 1.6, step: 0.1, def: 1 }, scale: { opts: ['raw', 'log'], def: 'raw' } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 260); s.m.d = many(500, () => Math.exp(2 + s.p.sd * g.norm())); },
  draw(s, w) {
    const L = labs('2.7'), log = s.p.scale === 'log', d = log ? s.m.d.map(Math.log10) : s.m.d, lo = log ? Math.floor(Math.min(...d) * 5) / 5 : 0, hi = Math.max(...d) * 1.0001, bw = (hi - lo) / 40, c = bins(d, lo, bw), p = new Plot({ w, h: Math.max(320, Math.round(w * .5)), x: [lo, hi], y: [0, topOf(c) * 1.05], ml: 40, mt: 54 });
    bars(p, c, lo, bw, 'orange').axes({ xl: L(log ? 'xlog' : 'x'), yl: null, fx: neg }).v(S.mean(d), 'line ink', p.y1).v(S.median(d), 'truth', p.y1);
    const m = p.sx(S.mean(d)), q = p.sx(S.median(d)); p.text(hold(m + 6, 0, w - 60), p.y1 - 10, L('mean'), 'lab strong').text(hold(q, 60, w - 60), p.y1 - 32, L('median'), 'lab strong', 'middle'); return p.svg(L('x'));
  },
  read: s => { const log = s.p.scale === 'log', d = log ? s.m.d.map(Math.log10) : s.m.d, m = S.mean(d); return [['mean', f2(m), 'ink'], ['median', f2(S.median(d)), 'blue'], ['below', pct(d.filter(v => v < m).length / 500)], ['top', pct(S.sum([...s.m.d].sort((a, b) => b - a).slice(0, 25)) / S.sum(s.m.d))]]; },
  r: p => HEAD(1) + R('genes <- tibble(gene = 1:500,', `                expression = rlnorm(500, meanlog = 2, sdlog = ${p.sd})) |>`, '  mutate(log_expression = log10(expression))', '', 'genes |>', '  summarise(across(-gene, list(mean = mean, median = median)))', '', `ggplot(genes, aes(${p.scale === 'log' ? 'log_expression' : 'expression'})) +`, '  geom_histogram(bins = 40, fill = "orange") +', '  labs(y = "Number of genes")')
};
