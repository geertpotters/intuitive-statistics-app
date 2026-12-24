'use strict';
/* ---------- Module 4 ---------- */
const M1 = STORY.one, GR = STORY.grow, GU = ' ' + GR.unit;
EXP['4.1'] = {
  params: { n: { vals: [5, 10, 20, 30, 60, 120, 250], def: 30 }, level: { vals: [50, 80, 90, 95, 99], def: 95 } }, acts: ['again', 'many', 'clear'],
  run(act, s) {
    if (act === 'init' || act === 'clear') s.m = { t: 0, hit: 0, g: S.rng(s.seed + 400) }; const { n, level } = s.p, q = S.qt(1 - (1 - level / 100) / 2, n - 1), k = act === 'many' ? 10 : 1;
    for (let j = 0; j < k; j++) { s.m.c = many(100, () => { const d = many(n, () => M1.mu + M1.sd * s.m.g.norm()), m = S.mean(d), e = q * S.sd(d) / Math.sqrt(n); return [m, m - e, m + e]; }); s.m.t += 100; s.m.hit += s.m.c.filter(c => c[1] <= M1.mu && c[2] >= M1.mu).length; } s.m.wide = S.mean(s.m.c.map(c => c[2] - c[1]));
  },
  draw(s, w) {
    const L = labs('4.1'), half = Math.min(M1.sd * 400 / 120, Math.max(M1.sd / 2, 5 * M1.sd / Math.sqrt(s.p.n))), p = new Plot({ w, h: 560, x: [M1.mu - half, M1.mu + half], y: [101, 0], ml: 14, mt: 30 }); p.axes({ xl: L('x'), yt: null }).v(M1.mu, 'truth', p.y1).text(p.sx(M1.mu), 18, L('truth'), 'lab strong', 'middle');
    p.clip(() => s.m.c.forEach(([m, a, b], i) => { const ok = a <= M1.mu && b >= M1.mu; p.path([[a, i + 1], [b, i + 1]], 'line ' + (ok ? 'thin ink' : 'red')).dot(m, i + 1, ok ? 2 : 3.5, 'pt ' + (ok ? 'ink' : 'red')); })); return p.svg(L('x')) + legend(['line ink', L('hit')], ['line red', L('miss')]);
  },
  read: s => { const h = s.m.c.filter(c => c[1] <= M1.mu && c[2] >= M1.mu).length; return [['now', `${h} / 100`, 'ink'], ['all', `${(100 * s.m.hit / s.m.t).toFixed(1)}% (${s.m.t})`], ['wide', f0(s.m.wide) + ' ' + M1.unit]]; },
  r: p => HEAD(11) + R('studies <- tibble(study = 1:100) |>', `  mutate(fish = map(study, \\(i) rnorm(${p.n}, mean = ${M1.mu}, sd = ${M1.sd})),`, `         test = map(fish, \\(x) t.test(x, conf.level = ${p.level / 100})),`, '         mean = map_dbl(fish, mean),', '         lower = map_dbl(test, \\(t) t$conf.int[1]),', '         upper = map_dbl(test, \\(t) t$conf.int[2]),', `         catches = lower <= ${M1.mu} & upper >= ${M1.mu})`, '', 'mean(studies$catches)', '',
    'ggplot(studies, aes(mean, study, xmin = lower, xmax = upper, colour = catches)) +', '  geom_pointrange() +', `  geom_vline(xintercept = ${M1.mu}, linetype = "dashed")`)
};

EXP['4.2'] = {
  params: { d: { min: -5, max: 5, step: 0.1, def: 2 }, sd: { min: 1, max: 6, step: 0.5, def: 3 }, n: { vals: [3, 5, 10, 15, 20, 30, 50, 100], def: 20 } }, acts: [],
  run(act, s) { const { d, sd, n } = s.p, se = sd * Math.sqrt(2 / n), v = 2 * n - 2, q = S.qt(.975, v) * se; s.m = { se, v, t: d / se, p: S.pt2(d / se, v), lo: d - q, hi: d + q }; },
  draw(s, w) {
    const L = labs('4.2'), { se, v } = s.m, d = s.p.d, X = [-8, 8], dn = u => S.dt(u / se, v) / se, a = new Plot({ w, h: 250, x: X, y: [0, dn(0) * 1.08], ml: 14, mt: 44, mb: 28 }), part = (l, h) => { const q = many(121, i => { const u = l + (h - l) * i / 120; return [u, dn(u)]; }); return [[l, 0], ...q, [h, 0]]; }, e = Math.abs(d);
    a.path(part(-8, 8), 'area blue').path(part(-8, -e), 'area red').path(part(e, 8), 'area red').axes({ yt: null, fx: neg }).v(d, 'cur', a.y1 - 6).text(14, 18, L('null'), 'lab strong').text(hold(a.sx(d), 60, w - 60), 38, L('obs'), 'lab', 'middle');
    const b = new Plot({ w, h: 112, x: X, y: [0, 1], ml: 14, mt: 28, mb: 44 }); b.axes({ xl: L('x'), yt: null, fx: neg }).v(0, 'truth', b.y1 - 4); interval(b, .5, s.m.lo, s.m.hi, d, 'orange', 7); b.text(14, 16, L('ci'), 'lab strong'); return a.svg(L('null')) + b.svg(L('ci'));
  },
  read: s => [['se', f2(s.m.se) + GU], ['t', n2(s.m.t)], ['p', pfmt(s.m.p), 'red'], ['ci', `${n2(s.m.lo)} – ${n2(s.m.hi)}${GU}`, 'orange'], ['zero', labs('4.2')(s.m.lo <= 0 && s.m.hi >= 0 ? 'in' : 'out')]],
  r: p => R('library(tidyverse)', '', `difference <- ${p.d}   # cm`, `sd <- ${p.sd}`, `n <- ${p.n}            # plants per group`, '', 'se <- sd * sqrt(2 / n)', 'df <- 2 * n - 2', 't <- difference / se', '2 * pt(-abs(t), df)                          # the p-value', 'difference + c(-1, 1) * qt(0.975, df) * se   # the 95% interval', '',
    'ggplot() +', '  geom_function(fun = \\(x) dt(x / se, df) / se) +', '  geom_vline(xintercept = difference, colour = "orange") +', '  xlim(-8, 8) +', '  labs(x = "Difference in height (cm), if nothing is going on", y = NULL)')
};

EXP['4.3'] = {
  params: { d: { min: 0, max: 3, step: 0.02, def: 0.1 }, n: { vals: [10, 30, 100, 300, 1000, 3000, 10000, 30000, 100000], def: 100 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 420), { d, n } = s.p, v = 2 * n - 2, sd = 3 * Math.sqrt(2 * g.gamma(v / 2) / v), diff = d + 3 * Math.sqrt(2 / n) * g.norm(), se = sd * Math.sqrt(2 / n), q = S.qt(.975, v) * se; s.m = { diff, sd, p: S.pt2(diff / se, v), lo: diff - q, hi: diff + q }; },
  draw(s, w) {
    const L = labs('4.3'), { diff, lo, hi } = s.m, a = new Plot({ w, h: 210, x: [GR.mu - 12, GR.mu + 15], y: [0, .145], ml: 14, mt: 30, mb: 44 }), ar = m => many(136, i => [GR.mu - 12 + i / 5, S.dnorm(GR.mu - 12 + i / 5, m, 3)]); a.path(ar(GR.mu), 'area blue').path(ar(GR.mu + s.p.d), 'area orange soft').axes({ xl: L('x'), yt: null }).text(14, 16, L('plants'), 'lab strong');
    const k = Math.max(.12, Math.abs(lo), Math.abs(hi)) * 1.1, b = new Plot({ w, h: 120, x: [-k, k], y: [0, 1], ml: 14, mt: 30, mb: 44 }); b.axes({ xl: L('dx'), yt: null, fx: neg }).v(0, 'truth', b.y1); interval(b, .5, lo, hi, diff, 'orange', 7); b.text(14, 16, L('zoom'), 'lab strong');
    return a.svg(L('plants')) + legend(['blue', L('a')], ['orange', L('b')]) + b.svg(L('zoom'));
  },
  read: s => { const { diff, p, lo, hi, sd } = s.m; return [['p', p < 1e-4 ? p < 1e-300 ? '< 1e-300'.replace('-', '−') : p.toExponential(1).replace('-', '−') : p.toFixed(4), 'ink'], ['diff', n2(diff) + GU, 'orange'], ['ci', `${n2(lo)} – ${n2(hi)}${GU}`], ['rel', n1(100 * diff / GR.mu) + '%'], ['over', pct(S.pnorm(diff / sd / Math.SQRT2))]]; },
  r: p => HEAD(5) + R(`n <- ${p.n}`, 'plants <- tibble(group = rep(c("a", "b"), each = n),', `                 height = c(rnorm(n, mean = ${GR.mu}, sd = 3),`, `                            rnorm(n, mean = ${+(GR.mu + p.d).toFixed(2)}, sd = 3)))`, '', 'result <- t.test(height ~ group, data = plants)', 'result$p.value       # is it real?', 'result$estimate      # how big is it?', 'result$conf.int', '', 'ggplot(plants, aes(height, fill = group)) +', '  geom_density(alpha = 0.5)')
};

EXP['4.4'] = {
  params: { d: { min: 0.5, max: 6, step: 0.5, def: 2 }, sd: { min: 1, max: 6, step: 0.5, def: 3 }, n: { min: 3, max: 150, step: 1, def: 15 }, a: { vals: [0.001, 0.01, 0.05, 0.1, 0.2], def: 0.05 } }, acts: [],
  run(act, s) { const { d, sd, n, a } = s.p, se = sd * Math.sqrt(2 / n); s.m = { se, c: S.qt(1 - a / 2, 2 * n - 2) * se, pw: S.power(n, d, sd, a), need: Math.ceil(S.powerN(d, sd, .8, a) - 1e-6) }; },
  draw(s, w) {
    const L = labs('4.4'), { se, c, pw } = s.m, { d, n } = s.p, v = 2 * n - 2, lo = -4 * se, hi = d + 4 * se, h0 = u => S.dt(u / se, v) / se, h1 = u => S.dt((u - d) / se, v) / se, p = new Plot({ w, h: Math.max(330, Math.round(w * .5)), x: [lo, hi], y: [0, h0(0) * 1.1], ml: 14, mt: 58 });
    const part = (f, l, h) => h <= l ? [] : [[l, 0], ...many(100, i => { const u = l + (h - l) * i / 99; return [u, f(u)]; }), [h, 0]];
    p.path(part(h1, lo, Math.min(hi, c)), 'area orange').path(part(h1, c, hi), 'area blue').path(part(h0, c, hi), 'area red').path(part(h0, lo, Math.max(lo, -c)), 'area red').fn(h0, 'line ink').fn(h1, 'line blue').axes({ xl: L('x'), yt: null, fx: neg }); p.v(c, 'line ink dash', p.y1 - 4);
    p.text(p.sx(0), p.y1 - 34, L('h0'), 'lab strong', 'middle').text(hold(p.sx(d), 90, w - 70), p.y1 - 14, L('h1'), 'lab strong', 'middle'); return p.svg(L('x')) + legend(['red', L('alpha')], ['orange', L('beta')], ['blue', L('power')]);
  },
  read: s => [['alpha', String(s.p.a), 'red'], ['beta', pct(1 - s.m.pw), 'orange'], ['power', pct(s.m.pw), 'blue'], ['need', `${s.m.need}`, 'ink']],
  r: p => R('library(tidyverse)', '', '# the power of this study', `power.t.test(n = ${p.n}, delta = ${p.d}, sd = ${p.sd}, sig.level = ${p.a})`, '', '# the number of plants per group for a power of 80%', `power.t.test(delta = ${p.d}, sd = ${p.sd}, sig.level = ${p.a}, power = 0.80)`, '', '# power for a range of sample sizes', 'tibble(n = 3:150) |>', `  mutate(power = map_dbl(n, \\(k) power.t.test(n = k, delta = ${p.d}, sd = ${p.sd}, sig.level = ${p.a})$power)) |>`, '  ggplot(aes(n, power)) +', '  geom_line() +', '  geom_hline(yintercept = 0.8, linetype = "dashed")')
};

EXP['4.5'] = {
  params: { d: { min: 0, max: 4, step: 0.5, def: 2 }, n: { vals: [5, 10, 15, 20, 37, 60, 100], def: 15 } }, acts: ['again', 'many'],
  run(act, s) {
    const one = g => S.welch(many(s.p.n, () => 12 + 3 * g.norm()), many(s.p.n, () => 12 + s.p.d + 3 * g.norm())).p; if (act === 'many') { const g = S.rng(s.seed + 9430); let k = 0; for (let i = 0; i < 1000; i++) if (one(g) < .05) k++; s.m.many = k / 1000; return; }
    if (act === 'init') s.m.many = null; const g = S.rng(s.seed + 430); s.m.p = many(30, () => one(g));
  },
  draw(s, w) {
    const L = labs('4.5'), Y = v => 5 + Math.log10(Math.max(1e-5, v)), p = new Plot({ w, h: Math.max(340, Math.round(w * .5)), x: [.3, 30.7], y: [0, 5], ml: 58, mt: 34 }), tk = [1e-5, 1e-4, .001, .01, .1, 1];
    p.add(`<rect class="band blue" x="${p.x0}" y="${p.sy(Y(.05))}" width="${p.x1 - p.x0}" height="${p.y0 - p.sy(Y(.05))}"/>`).axes({ xl: L('x'), yl: L('y'), xt: [1, 10, 20, 30], yt: tk.map(Y), fy: v => tk.map(String)[Math.round(v)].replace('0.00001', '10⁻⁵').replace('1e-5', '10⁻⁵').replace('0.0001', '10⁻⁴') });
    p.path(s.m.p.map((v, i) => [i + 1, Y(v)]), 'line thin soft'); s.m.p.forEach((v, i) => p.dot(i + 1, Y(v), 6, 'pt ' + (v < .05 ? 'blue' : 'orange'), L('pt', { i: i + 1, p: v < .001 ? '< 0.001' : v.toFixed(3) }))); p.text(p.x1, p.sy(Y(.05)) - 8, '0.05', 'lab strong bg', 'end'); return p.svg(L('y'));
  },
  read: s => [['sig', `${s.m.p.filter(v => v < .05).length} / 30`, 'blue'], ['span', `${pfmt(Math.min(...s.m.p))} – ${pfmt(Math.max(...s.m.p))}`], ['pw', s.p.d ? pct(S.power(s.p.n, s.p.d, 3)) : '5%', 'ink'], ['many', s.m.many == null ? labs('4.5')('press') : pct(s.m.many)]],
  r: p => HEAD(9) + R(`run_once <- function(n = ${p.n}) {`, `  a <- rnorm(n, mean = ${GR.mu}, sd = 3)`, `  b <- rnorm(n, mean = ${GR.mu + p.d}, sd = 3)   # the same truth, every single time`, '  t.test(a, b)$p.value', '}', 'dance <- tibble(study = 1:30, p = map_dbl(study, \\(i) run_once()))', '', 'mean(dance$p < 0.05)', p.d ? `power.t.test(n = ${p.n}, delta = ${p.d}, sd = 3)$power` : '# without an effect, 5% of the studies raise a false alarm', '', 'ggplot(dance, aes(study, p)) +', '  geom_line() +', '  geom_point() +', '  geom_hline(yintercept = 0.05, linetype = "dashed") +', '  scale_y_log10()')
};
