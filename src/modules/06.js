'use strict';
/* ---------- Module 6 ---------- */
const fishEggs = (g, n, b1 = 15, sd = 40, b0 = -50) => { const x = many(n, () => Math.round((15 + 20 * g.u()) * 10) / 10); return { x, y: x.map(v => Math.max(0, Math.round(b0 + b1 * v + sd * g.norm()))) }; };
EXP['6.1'] = {
  params: { n: { vals: [4, 6, 8, 12, 20], def: 8 }, sq: { opts: ['yes', 'no'], def: 'yes' } }, acts: ['best', 'far', 'again'],
  run(act, s) {
    if (act === 'best') { const f = S.ols(s.m.x, s.m.y); s.m.l = f.b0 + f.b1 * 14; s.m.r = f.b0 + f.b1 * 41; s.m.best = true; return; }
    if (act === 'far') { if (s.m.x.length > s.m.n0) { s.m.x.pop(); s.m.y.pop(); } else { s.m.x.push(39.5); s.m.y.push(40); } s.m.best = false; return; }
    const key = s.seed + '/' + s.p.n; if (s.m.key === key) return; const g = S.rng(s.seed + 600); s.m = { key, ...fishEggs(g, s.p.n, 15, 60), n0: s.p.n, l: 260, r: 260, best: false };
  },
  draw(s, w) {
    const L = labs('6.1'), { x, y, l, r } = s.m, p = s.m.P = new Plot({ w, h: Math.max(340, Math.round(w * .62)), x: [13, 42], y: [-60, 620], mt: 36 }), at = v => l + (r - l) * (v - 14) / 27, kx = (p.x1 - p.x0) / 29, ky = (p.y0 - p.y1) / 680;
    p.axes({ xl: L('x'), yl: L('y') }); p.clip(() => { x.forEach((v, i) => { const e = y[i] - at(v), z = Math.abs(e) * ky; if (s.p.sq === 'yes') { const X = p.sx(v) - (v > 27 ? z : 0); p.add(`<rect class="sq" x="${X.toFixed(1)}" y="${p.sy(Math.max(y[i], at(v))).toFixed(1)}" width="${z.toFixed(1)}" height="${z.toFixed(1)}"/>`); } dash(p, v, y[i], v, at(v), 'line thin orange'); }); p.path([[13, at(13)], [42, at(42)]], 'line blue'); });
    x.forEach((v, i) => p.dot(v, y[i], 6, 'pt orange', L('pt', { x: f1(v), y: y[i] }))); grab(p, 14, l, 'l', 'pt blue', L('left', { v: f0(l) }), 10); grab(p, 41, r, 'r', 'pt blue', L('right', { v: f0(r) }), 10); return p.svg(L('y'));
  },
  drag(s, id, px, py) { s.m[id] = Math.round(hold(back(s.m.P, px, py)[1], -55, 615)); s.m.best = false; },
  read(s) { const { x, y, l, r } = s.m, b1 = (r - l) / 27, b0 = l - 14 * b1, f = S.ols(x, y), q = (a, b) => S.sum(x.map((v, i) => (y[i] - a - b * v) ** 2)), mine = q(b0, b1), best = q(f.b0, f.b1), L = labs('6.1'); return [['line', `${neg(f0(b0))} ${b1 < 0 ? '−' : '+'} ${f1(Math.abs(b1))} × ${L('len')}`, 'blue'], ['mine', f0(mine), 'orange'], ['over', mine < best * 1.0005 ? L('min') : L('more', { p: mine > 20 * best ? '> 1900' : f0(100 * (mine / best - 1)) })]]; },
  r: (p, s) => R('library(tidyverse)', '', `fish <- tibble(body_length = ${s ? vec(s.m.x) : 'c(20, 25, 30)'},`, `               clutch_size = ${s ? vec(s.m.y, 0) : 'c(250, 330, 400)'})`, '', 'fit <- lm(clutch_size ~ body_length, data = fish)', 'coef(fit)', 'sum(residuals(fit)^2)     # the smallest total any line can reach', '', 'fish <- mutate(fish, on_line = fitted(fit))', 'ggplot(fish, aes(body_length, clutch_size)) +', '  geom_segment(aes(xend = body_length, yend = on_line), colour = "orange") +', '  geom_point(size = 3) +', '  geom_smooth(method = "lm", formula = y ~ x, se = FALSE)')
};

EXP['6.2'] = {
  params: { b1: { min: 0, max: 25, step: 1, def: 15 }, sd: { min: 10, max: 150, step: 10, def: 40 }, n: { vals: [10, 20, 40, 60, 120, 250], def: 60 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 610), d = fishEggs(g, s.p.n, s.p.b1, s.p.sd, 355 - 27 * s.p.b1); Object.assign(s.m, d, { f: S.lm(d.y, d.x) }); s.m.row = s.m.row || 'slope'; },
  draw(s, w) {
    const L = labs('6.2'), { x, y, f, row } = s.m, hi = Math.max(...y, 100) * 1.05, p = new Plot({ w, h: Math.max(320, Math.round(w * .5)), x: row === 'int' ? [-1, 36] : [14, 36], y: [row === 'int' ? Math.min(-60, f.b[0] * 1.2) : 0, Math.max(hi, f.b[0] * 1.05)], mt: 36 }), at = v => f.b[0] + f.b[1] * v, m = S.mean(y);
    p.axes({ xl: L('x'), yl: L('y'), fy: neg }); p.clip(() => {
      if (row === 's') p.path([[14, at(14) - f.s], [36, at(36) - f.s], [36, at(36) + f.s], [14, at(14) + f.s]], 'area blue');
      if (row === 'r2') { p.hl(m, 'line ink dash'); x.forEach((v, i) => dash(p, v, at(v), v, y[i], 'line thin orange')); }
      if (row === 'se') { const c = S.mean(x), q = S.qt(.975, f.df); for (const k of [-1, 1]) p.path([[14, S.mean(y) + (f.b[1] + k * q * f.se[1]) * (14 - c)], [36, S.mean(y) + (f.b[1] + k * q * f.se[1]) * (36 - c)]], 'line thin blue'); }
      p.fn(at, 'line blue'); x.forEach((v, i) => p.dot(v, y[i], 5, 'pt orange', L('pt', { x: v, y: y[i] })));
      if (row === 'slope') p.path([[24, at(24)], [25, at(24)]], 'line ink').path([[25, at(24)], [25, at(25)]], 'line fat ink');
    }); if (row === 'int') p.dot(0, f.b[0], 9, 'pt blue');
    const cell = (v, k) => ({ html: pick(k, v, row === k, 'mini') });
    return p.svg(L('y')) + `<p class="q" role="status">${esc(L('say.' + row, { b: n1(f.b[1]), a: n1(f.b[0]), lo: n1(f.ci(1)[0]), hi: n1(f.ci(1)[1]), se: f2(f.se[1]), t: n1(f.t[1]), s: f0(f.s), r: pct(f.r2) }))}</p>`
      + table(['', 'Estimate', 'Std. Error', 't value', 'Pr(>|t|)'], [['(Intercept)', cell(n2(f.b[0]), 'int'), f2(f.se[0]), n2(f.t[0]), pfmt(f.p[0])], ['body_length', cell(n2(f.b[1]), 'slope'), cell(f2(f.se[1]), 'se'), cell(n2(f.t[1]), 't'), cell(pfmt(f.p[1]), 't')]], L('cap'))
      + `<div class="opts">${pick('s', 'Residual standard error: ' + f2(f.s), row === 's', 'mini')}${pick('r2', 'Multiple R-squared: ' + f.r2.toFixed(3), row === 'r2', 'mini')}</div>`;
  },
  pick(s, v) { s.m.row = v; },
  read: s => [['slope', `${n1(s.m.f.b[1])} (${iv(...s.m.f.ci(1), n1)})`, 'blue'], ['s', f0(s.m.f.s)], ['r2', f2(s.m.f.r2)]],
  r: p => HEAD(31) + R(`fish <- tibble(body_length = round(runif(${p.n}, 15, 35), 1),`, `               clutch_size = pmax(0, round(${355 - 27 * p.b1} + ${p.b1} * body_length + rnorm(${p.n}, sd = ${p.sd}))))`, '', 'fit <- lm(clutch_size ~ body_length, data = fish)', 'summary(fit)', 'confint(fit)', '', 'ggplot(fish, aes(body_length, clutch_size)) +', '  geom_point() +', '  geom_smooth(method = "lm", formula = y ~ x)')
};

const CV = STORY.curve;
EXP['6.3'] = {
  params: { c: CV.c, world: { opts: ['line', 'flat'], def: 'flat' }, sd: CV.sd }, acts: ['again', 'show'],
  abs: (c, w) => w === 'line' || c <= CV.top ? CV.b0 + CV.b1 * c : CV.b0 + CV.b1 * CV.top + CV.b1 * CV.bend * (1 - Math.exp(-(c - CV.top) / CV.bend)),
  run(act, s) {
    if (act === 'show') { s.m.show = !s.m.show; return; } const g = S.rng(s.seed + 620), A = EXP['6.3'].abs, x = CV.x.flatMap(v => [v, v]), y = x.map(v => A(v, 'line') + s.p.sd * g.norm()), f = S.lm(y, x), a = A(s.p.c, s.p.world) + s.p.sd * g.norm();
    Object.assign(s.m, { x, y, f, a, est: (a - f.b[0]) / f.b[1], top: Math.max(...y) }); if (act === 'again') s.m.show = false;
  },
  draw(s, w) {
    const L = labs('6.3'), { x, y, f, a, est, show } = s.m, X = Math.max(CV.top * 1.25, est * 1.1, show ? s.p.c * 1.08 : 0), p = new Plot({ w, h: Math.max(330, Math.round(w * .55)), x: [-CV.top / 24, X], y: [0, Math.max(CV.y, a * 1.1)], mt: 36 });
    p.add(`<rect class="band blue" x="${p.sx(0).toFixed(1)}" y="${p.y1}" width="${(p.sx(CV.top) - p.sx(0)).toFixed(1)}" height="${p.y0 - p.y1}"/>`).axes({ xl: L('x'), yl: L('y') });
    p.clip(() => { if (show) p.fn(v => EXP['6.3'].abs(v, s.p.world), 'line ink dash', 0, X); p.fn(v => f.b[0] + f.b[1] * v, 'line blue', 0, CV.top).fn(v => f.b[0] + f.b[1] * v, 'line thin blue', CV.top, X); p.add(`<path class="line thin orange" d="M${p.x0} ${p.sy(a)}H${p.sx(est)}V${p.y0}"/>`); });
    x.forEach((v, i) => p.dot(v, y[i], 6, 'pt blue', L('std', { c: v, a: y[i].toFixed(CV.dec) }))); p.dot(est, a, 7, 'pt orange'); if (show) p.dot(s.p.c, a, 7, 'pt ink'); return p.svg(L('y')) + legend(['blue', L('kstd')], ['orange', L('kest')], ...(show ? [['ink', L('ktrue')], ['dash line', L('kcurve')]] : []));
  },
  read(s) { const L = labs('6.3'), { f, a, est, top, show } = s.m; return [['eq', `${CV.sym[0]} = ${neg(f.b[0].toFixed(CV.dec))} + ${f.b[1].toFixed(CV.dec)} × ${CV.sym[1]}`, 'blue'], ['a', a.toFixed(CV.dec)], ['est', f2(est) + ' ' + CV.unit, 'orange'], ['true', show ? `${s.p.c.toFixed(1)} ${CV.unit}` : L('hid'), 'ink'], ['in', L(a > top ? 'out' : 'ok')]]; },
  r: p => HEAD(32) + R('standards <- tibble(protein = rep(seq(0, 1.2, by = 0.2), each = 2),             # mg/ml', `                    absorbance = 0.05 + 0.72 * protein + rnorm(14, sd = ${p.sd}))`, '', 'fit <- lm(absorbance ~ protein, data = standards)', 'summary(fit)          # the intercept is the blank', '', '# from absorbance back to concentration', `unknown <- ${EXP['6.3'].abs(p.c, p.world).toFixed(3)}`, '(unknown - coef(fit)[1]) / coef(fit)[2]', 'unknown > max(standards$absorbance)   # TRUE? Then dilute and measure again', '', 'ggplot(standards, aes(protein, absorbance)) +', '  geom_point(size = 3) +', '  geom_smooth(method = "lm", formula = y ~ x)')
};

const qqPlot = (w, h, res, xl, yl) => { const a = [...res].sort((x, y) => x - y), n = a.length, q = a.map((_, i) => S.qnorm((i + 1 - (n > 10 ? .5 : .375)) / (n + (n > 10 ? 0 : .25)))), k = (S.quantile(a, .75) - S.quantile(a, .25)) / 1.349, c = (S.quantile(a, .75) + S.quantile(a, .25)) / 2, p = new Plot({ w, h, x: minmax(q), y: minmax(a), mt: 36 }); p.axes({ xl, yl, fx: neg, fy: neg }); p.clip(() => p.fn(v => c + k * v, 'line blue')); a.forEach((v, i) => p.dot(q[i], v, 3.5, 'pt orange')); return p; };
EXP['6.4'] = {
  params: { curve: { min: 0, max: 1, step: 0.1, def: 0 }, fan: { min: 0, max: 1, step: 0.1, def: 0 }, skew: { min: 0, max: 1, step: 0.1, def: 0 }, n: { vals: [20, 40, 80, 150, 300, 1000], def: 80 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 630), { curve, fan, skew, n } = s.p, x = many(n, () => 10 * g.u()), k = skew ? .9 * skew : 0, e = many(n, () => { const z = g.norm(); return k ? (Math.exp(k * z) - Math.exp(k * k / 2)) / Math.sqrt((Math.exp(k * k) - 1) * Math.exp(k * k)) : z; });
    const y = x.map((v, i) => 5 + 2 * v + curve * .45 * ((v - 5) ** 2 - 8.3) + 2 * (1 - fan + fan * v / 5) * e[i]), f = S.lm(y, x); s.m = { x, y, f, sw: S.shapiro(f.res), bp: S.breusch(f.res, x) };
  },
  draw(s, w) {
    const L = labs('6.4'), { x, y, f } = s.m, [w1, w2] = halves(w), r = s.p.n > 200 ? 2.5 : 4, a = new Plot({ w: w1, h: 250, x: [0, 10], y: minmax(y), mt: 36 }), b = new Plot({ w: w2, h: 250, x: minmax(f.fit), y: minmax(f.res), mt: 36 });
    a.axes({ xl: L('x'), yl: L('y'), fy: neg }); a.fn(v => f.b[0] + f.b[1] * v, 'line blue'); x.forEach((v, i) => a.dot(v, y[i], r, 'pt orange')); b.axes({ xl: L('fit'), yl: L('res'), fx: neg, fy: neg }).hl(0, 'line blue'); f.fit.forEach((v, i) => b.dot(v, f.res[i], r, 'pt orange'));
    const o = f.fit.map((v, i) => [v, f.res[i]]).sort((u, v) => u[0] - v[0]), k = 6, m = many(k, i => o.slice(Math.floor(i * o.length / k), Math.floor((i + 1) * o.length / k))).map(q => [S.mean(q.map(v => v[0])), S.mean(q.map(v => v[1]))]); b.path(m, 'line ink');
    return wrap2(a.svg(L('y')), b.svg(L('res'))) + wrap2(qqPlot(w1, 250, f.res, L('q'), L('res')).svg(L('q')), `<div class="card"><p>${esc(L('key'))}</p></div>`);
  },
  read: s => [['b', `${n2(s.m.f.b[1])} (${iv(...s.m.f.ci(1))})`, 'blue'], ['sw', pfmt(s.m.sw.p)], ['bp', pfmt(s.m.bp.p)]],
  r: p => HEAD(33) + R(`dat <- tibble(x = runif(${p.n}, 0, 10),`, p.skew ? `              e = as.numeric(scale(rlnorm(${p.n}, 0, ${+(.9 * p.skew).toFixed(2)}))),        # skewed errors` : `              e = rnorm(${p.n}),`, `              y = 5 + 2 * x + ${+(p.curve * .45).toFixed(3)} * ((x - 5)^2 - 8.3) + 2 * (1 - ${p.fan} + ${p.fan} * x / 5) * e)`, 'fit <- lm(y ~ x, data = dat)', '', 'dat <- mutate(dat, fitted = fitted(fit), residual = residuals(fit))', 'ggplot(dat, aes(fitted, residual)) + geom_point() + geom_hline(yintercept = 0)', 'ggplot(dat, aes(sample = residual)) + geom_qq() + geom_qq_line()', '', 'shapiro.test(residuals(fit))               # normal errors?', 'fit2 <- lm(residual^2 ~ x, data = dat)     # Breusch-Pagan: equal spread?', 'pchisq(nrow(dat) * summary(fit2)$r.squared, df = 1, lower.tail = FALSE)', '# or, with the package lmtest: bptest(fit)')
};

const SZ = STORY.size, mass = SZ.fmt || (v => v >= 1e6 ? +(v / 1e6).toFixed(0) + ' t' : v >= 1000 ? +(v / 1000).toFixed(1) + ' kg' : v < 1 ? v + ' g' : +v.toFixed(0) + ' g');
EXP['6.5'] = {
  params: { scale: { opts: ['raw', 'log'], def: 'raw' }, k: { min: 0.4, max: 1.2, step: 0.05, def: SZ.k }, sd: { min: 0, max: 0.5, step: 0.05, def: 0.15 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 640), x = many(60, () => 10 ** (SZ.lo + 4 * g.u())), y = x.map(v => 4 * v ** s.p.k * Math.exp(s.p.sd * g.norm())), X = x.map(Math.log10), Y = y.map(Math.log10); s.m = { x, y, X, Y, raw: S.lm(y, x), log: S.lm(Y, X) }; },
  draw(s, w) {
    const L = labs('6.5'), log = s.p.scale === 'log', { x, y, X, Y } = s.m, f = s.m[s.p.scale], [w1, w2] = halves(w), a = log ? X : x, b = log ? Y : y, tk = many(5, i => SZ.lo + i), ly = minmax(Y, .08);
    const p = new Plot({ w: w1, h: 320, ml: 56, mr: SZ.lo > 0 ? 30 : 14, x: log ? [SZ.lo - .15, SZ.lo + 4.15] : [-.02 * 10 ** (SZ.lo + 4), 1.02 * 10 ** (SZ.lo + 4)], y: log ? ly : [0, Math.max(...y) * 1.08], mt: 36 }), o = log ? { xt: tk, fx: v => String(10 ** v), yt: many(8, i => i - 2).filter(v => v >= ly[0] && v <= ly[1]), fy: v => String(+(10 ** v).toPrecision(1)) } : {}; p.axes({ xl: L(log ? 'xl' : 'x'), yl: L(log ? 'yl' : 'y'), ...o });
    p.clip(() => { p.fn(v => f.b[0] + f.b[1] * v, 'line blue'); a.forEach((v, i) => p.dot(v, b[i], 4.5, 'pt orange', L('pt', { m: +x[i].toPrecision(2), r: +y[i].toPrecision(2) }))); });
    const q = new Plot({ w: w2, h: 320, ml: 56, mr: p.mr, x: p.x, y: minmax(f.res, .1), mt: 36 }); q.axes({ xl: L(log ? 'xl' : 'x'), yl: L('res'), fy: neg, xt: o.xt, fx: o.fx }).hl(0, 'line blue'); a.forEach((v, i) => q.dot(v, f.res[i], 4.5, 'pt orange')); return wrap2(p.svg(L('y')), q.svg(L('res')));
  },
  read(s) { const f = s.m[s.p.scale], log = s.p.scale === 'log'; return [['b', `${n2(f.b[1])} (${iv(...f.ci(1))})`, 'blue'], ['r2', f.r2.toFixed(3)], log ? ['dbl', '× ' + f2(2 ** f.b[1])] : ['neg', `${f.fit.filter(v => v < 0).length ? L65('neg') : n1(f.b[0])}`]]; },
  r: p => HEAD(21) + R('mammals <- tibble(mass = 10^runif(60, -1, 3),                     # 0.1 g to 1 kg', `                  rate = 4 * mass^${p.k} * exp(rnorm(60, sd = ${p.sd})))`, '', p.scale === 'log' ? 'fit <- lm(log10(rate) ~ log10(mass), data = mammals)' : 'fit <- lm(rate ~ mass, data = mammals)      # a straight line on the raw scale', 'coef(fit)', 'confint(fit)', '', 'ggplot(mammals, aes(mass, rate)) +', '  geom_point() +', ...(p.scale === 'log' ? ['  scale_x_log10() +', '  scale_y_log10() +'] : []), '  geom_smooth(method = "lm", formula = y ~ x) +', '  labs(x = "Body mass (g)", y = "Metabolic rate")')
};
const L65 = k => T('exp.6.5.lab.' + k);

EXP['6.6'] = {
  params: { r: { min: -0.9, max: 0.9, step: 0.1, def: 0.6 }, b: { min: 0, max: 8, step: 0.5, def: 3 }, z: { min: 0, max: 3, step: 0.25, def: 2 }, inc: { opts: ['no', 'yes'], def: 'no' }, n: { vals: [20, 40, 80, 200, 500], def: 80 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 650), { r, b, z, n } = s.p, t = many(n, () => g.norm()), size = t.map(v => 50 + 10 * (r * v + Math.sqrt(1 - r * r) * g.norm())), y = t.map((v, i) => z * size[i] + b * v + 8 * g.norm()); s.m = { t, size, y, one: S.lm(y, t), two: S.lm(y, t, size) }; },
  draw(s, w) {
    const L = labs('6.6'), { t, size, y, one, two } = s.m, inc = s.p.inc === 'yes', yy = inc ? y.map((v, i) => v - two.b[2] * (size[i] - 50)) : y, f = inc ? S.lm(yy, t) : one, [w1, w2] = halves(w), p = new Plot({ w: w1, h: 320, x: [-3.3, 3.3], y: minmax(y), mt: 36 }), rk = S.ranks(size);
    p.axes({ xl: L('x'), yl: L(inc ? 'yadj' : 'y'), fx: neg, fy: neg }); p.clip(() => p.fn(v => f.b[0] + f.b[1] * v, 'line blue')); t.forEach((v, i) => { const q = rk[i] / size.length; p.dot(hold(v, -3.2, 3.2), yy[i], 5, 'pt ' + (q < 1 / 3 ? 'blue' : q < 2 / 3 ? 'ghost' : 'orange')); });
    const q = new Plot({ w: w2, h: 320, x: minmax([...one.ci(1), ...two.ci(1), s.p.b, 0], .1), y: [0, 3], ml: 14, mt: 36 }); q.axes({ xl: L('bx'), yt: null, fx: neg }).v(s.p.b, 'truth', q.y1).text(hold(q.sx(s.p.b), 40, w2 - 40), q.y1 - 10, L('truth'), 'lab strong', 'middle');
    [[one, 2, 'without'], [two, 1, 'with']].forEach(([m, yv, k]) => { interval(q, yv, ...m.ci(1), m.b[1], (k === 'with') === inc ? 'orange' : 'ink'); q.text(q.x0 + 2, q.sy(yv) - 18, L(k), 'lab strong bg'); }); return wrap2(p.svg(L('y')) , q.svg(L('bx'))) + legend(['blue', L('small')], ['ghost', L('mid')], ['orange', L('large')]);
  },
  read: s => [['true', f1(s.p.b)], ['one', `${n1(s.m.one.b[1])} (${iv(...s.m.one.ci(1), n1)})`], ['two', `${n1(s.m.two.b[1])} (${iv(...s.m.two.ci(1), n1)})`], ['size', n2(s.m.two.b[2])]],
  r: p => HEAD(22) + R(`n <- ${p.n}`, 'dat <- tibble(treatment = rnorm(n),', `              body_size = 50 + 10 * (${p.r} * treatment + sqrt(1 - ${p.r}^2) * rnorm(n)),`, `              response = ${p.z} * body_size + ${p.b} * treatment + rnorm(n, sd = 8))`, '', '# without body size', 'confint(lm(response ~ treatment, data = dat))', '', '# with body size held constant', 'fit <- lm(response ~ treatment + body_size, data = dat)', 'summary(fit)', 'confint(fit)', '', 'ggplot(dat, aes(treatment, response, colour = body_size)) +', '  geom_point()')
};

EXP['6.7'] = {
  params: { top: SZ.top, at: SZ.at, model: { opts: ['line', 'power'], def: 'line' }, world: { opts: ['holds', 'bends'], def: 'bends' } }, acts: ['again'],
  truth: (v, w) => 4 * (w === 'bends' && v > SZ.turn ? SZ.turn ** SZ.pow * (v / SZ.turn) ** SZ.bent : v ** SZ.pow),
  run(act, s) { const g = S.rng(s.seed + 660), x = many(50, () => 10 ** (SZ.from + (Math.log10(s.p.top) - SZ.from) * g.u())), y = x.map(v => 4 * v ** SZ.pow * Math.exp(.12 * g.norm())), pw = s.p.model === 'power', f = pw ? S.lm(y.map(Math.log10), x.map(Math.log10)) : S.lm(y, x), at = v => pw ? 10 ** (f.b[0] + f.b[1] * Math.log10(v)) : f.b[0] + f.b[1] * v; s.m = { x, y, f, at, pred: at(s.p.at), true: EXP['6.7'].truth(s.p.at, s.p.world) }; },
  draw(s, w) {
    const L = labs('6.7'), { x, y, at, pred } = s.m, lg = Math.log10, X = SZ.X, p = new Plot({ w, h: Math.max(340, Math.round(w * .55)), ml: 62, x: X, y: [0, SZ.Y], mt: 36 }), P = f => many(120, i => { const u = X[0] + (X[1] - X[0]) * i / 119, v = f(10 ** u); return v > 0 ? [u, lg(v)] : null; }).filter(Boolean);
    p.add(`<rect class="band blue" x="${p.sx(SZ.from).toFixed(1)}" y="${p.y1}" width="${(p.sx(lg(s.p.top)) - p.sx(SZ.from)).toFixed(1)}" height="${p.y0 - p.y1}"/>`).axes({ xl: L('x'), yl: L('y'), xt: many(SZ.xn, i => SZ.from + i), fx: v => mass(10 ** v), yt: [0, 2, 4, 6].filter(v => v <= SZ.Y), fy: v => ['1', '', '100', '', '10⁴', '', '10⁶'][v] });
    p.clip(() => p.path(P(v => EXP['6.7'].truth(v, s.p.world)), 'line ink dash').path(P(at), 'line blue')); x.forEach((v, i) => p.dot(lg(v), Math.max(0, lg(y[i])), 4, 'pt orange')); p.v(lg(s.p.at), 'drop'); if (pred > 0) p.dot(lg(s.p.at), lg(pred), 8, 'pt blue'); p.dot(lg(s.p.at), lg(s.m.true), 8, 'pt ink');
    return p.svg(L('y')) + legend(['orange', L('data')], ['line blue', L('fit')], ['dash line', L('truth')]);
  },
  read(s) { const nice = v => v < 0 ? '−' + nice(-v) : v < 1 ? f2(v) : String(+v.toPrecision(3)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '), k = s.m.pred / s.m.true, L = labs('6.7'); return [['r2', s.m.f.r2.toFixed(3)], ['pred', nice(s.m.pred), 'blue'], ['true', nice(s.m.true), 'ink'], ['off', k >= 1.05 ? L('high', { k: k < 10 ? f1(k) : f0(k) }) : k <= .95 ? L('low', { k: 1 / k < 10 ? f1(1 / k) : f0(1 / k) }) : L('close')], ['in', L(s.p.at <= s.p.top ? 'inside' : 'outside', { k: nice(s.p.at / s.p.top) })]]; },
  r: p => HEAD(34) + R(`mammals <- tibble(mass = 10^runif(50, 0, log10(${p.top})),        # from 1 g to ${p.top} g`, '                  rate = 4 * mass^0.75 * exp(rnorm(50, sd = 0.12)))', '', p.model === 'power' ? 'fit <- lm(log10(rate) ~ log10(mass), data = mammals)' : 'fit <- lm(rate ~ mass, data = mammals)', 'summary(fit)$r.squared', '', `new <- tibble(mass = ${p.at.toLocaleString('en', { useGrouping: false })})`, p.model === 'power' ? '10^predict(fit, new)          # R answers, whatever you ask' : 'predict(fit, new)             # R answers, whatever you ask', '', 'ggplot(mammals, aes(mass, rate)) +', '  geom_point() +', '  scale_x_log10() +', '  scale_y_log10()')
};
