'use strict';
/* ---------- Module 14 ---------- */
const NREAD = [1, 1, 2, 3, 5, 8, 12, 20];
const tail = (est, se, df) => { const q = S.qt(.975, df); return { b: est, se, df, lo: est - q * se, hi: est + q * se, p: S.pt2(est / se, df) }; };
const rms = a => Math.sqrt(S.mean(a.map(v => v * v)));
/* one group of fish with several readings each; x = 0 control, 1 drug */
const school = (g, n, k, sa, sw, eff) => many(n, i => { const x = +(i >= n / 2), a = 120 + sa * g.norm() + eff * x; return { x, y: many(k, () => a + sw * g.norm()) }; });
const mixed = u => { const n = u.length, k = u[0].y.length, m = S.lmm(u), f = S.lm(u.flatMap(v => v.y), u.flatMap(v => v.y.map(() => v.x))); return { m, lm: tail(f.b[1], f.se[1], f.df), mm: tail(m.b1, m.se1, m.r > 0 ? n - 2 : n * k - 2) }; };
EXP['14.1'] = {
  params: { sa: { min: 0, max: 12, step: 1, def: 5 }, sw: { min: 1, max: 15, step: 1, def: 8 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 1400), { sa, sw } = s.p, make = h => { const t = NREAD.map(() => 120 + sa * h.norm()); return { t, u: t.map((a, i) => ({ x: 0, y: many(NREAD[i], () => a + sw * h.norm()) })) }; }, est = d => { const f = S.lmm(d.u, false); return { f, own: d.u.map(v => S.mean(v.y)), mix: f.ran.map(v => f.b0 + v) }; };
    const d = make(g), e = est(d), a = [], b = []; many(200, () => { const q = make(g), r = est(q); q.t.forEach((t, i) => { a.push(r.own[i] - t); b.push(r.mix[i] - t); }); }); s.m = { ...d, ...e, r1: rms(a), r2: rms(b) };
  },
  draw(s, w) {
    const L = labs('14.1'), { u, t, own, mix, f } = s.m, p = new Plot({ w, h: 360, x: [.4, 8.6], y: minmax([...u.flatMap(v => v.y), ...t]), mt: 36 }); p.axes({ xl: L('x'), yl: L('y'), xt: many(8, i => i + 1), fx: v => NREAD[v - 1], fy: neg }); p.hl(f.b0, 'drop');
    u.forEach((v, i) => { v.y.forEach((y, j) => p.dot(i + .82 + (v.y.length > 1 ? (j / (v.y.length - 1) - .5) * .22 : 0), y, 3, 'pt faint ink')); p.path([[i + 1.12, own[i]], [i + 1.12, mix[i]]], 'line orange').dot(i + 1.12, own[i], 6, 'pt blue').dot(i + 1.12, mix[i], 7, 'pt orange').path([[i + 1.24, t[i]], [i + 1.42, t[i]]], 'line fat ink'); });
    return p.svg(L('y')) + legend(['blue', L('own')], ['orange', L('mix')], ['line ink', L('true')], ['drop', L('all')]);
  },
  read: s => { const { f, own, mix, r1, r2 } = s.m, sh = i => Math.abs(own[i] - f.b0) < 1e-6 ? 0 : 1 - (mix[i] - f.b0) / (own[i] - f.b0); return [['one', pct(sh(0))], ['many', pct(sh(7))], ['r1', f1(r1), 'blue'], ['r2', f1(r2), 'orange']]; },
  r: p => HEAD(52) + R('library(lme4)', '', `readings <- c(${NREAD.join(', ')})     # per fish, very unequal`, `fish <- tibble(fish = factor(1:8), level = rnorm(8, 120, ${p.sa}), n = readings) |>`, `  mutate(heart_rate = map2(n, level, \\(n, l) rnorm(n, l, ${p.sw}))) |>`, '  unnest(heart_rate)', '', 'model <- lmer(heart_rate ~ 1 + (1 | fish), data = fish)', 'fixef(model)', '', 'fish |>', '  summarise(n = n(), own_mean = mean(heart_rate), .by = fish) |>', '  mutate(mixed_model = coef(model)$fish[, 1])     # pulled towards the overall mean')
};

EXP['14.2'] = {
  params: { sa: { min: 0, max: 12, step: 1, def: 6 }, k: { vals: [2, 5, 10, 20, 50], def: 10 }, eff: { min: -16, max: 0, step: 1, def: -8 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 1410), { sa, k, eff } = s.p, u = school(g, 12, k, sa, 4, eff); s.m = { u, ...mixed(u) }; let a = 0, b = 0; many(200, () => { const f = mixed(school(g, 12, k, sa, 4, 0)); a += f.lm.p < .05; b += f.mm.p < .05; }); s.m.fa = [a / 200, b / 200]; },
  draw(s, w) {
    const L = labs('14.2'), { u, lm, mm } = s.m, p = new Plot({ w, h: 300, x: [.3, 12.7], y: minmax(u.flatMap(v => v.y)), mt: 36 }); p.axes({ xl: L('x'), yl: L('y'), xt: many(12, i => i + 1), fy: neg }); u.forEach((v, i) => { const c = v.x ? 'orange' : 'blue', n = v.y.length; v.y.forEach((y, j) => p.dot(i + 1 + (j / (n - 1) - .5) * .5, y, 3, 'pt faint ' + c)); const m = S.mean(v.y); p.path([[i + .65, m], [i + 1.35, m]], 'line ' + c); });
    return p.svg(L('y')) + legend(['blue', L('c')], ['orange', L('d')]) + intervals(w, L('dx'), s.p.eff, [[L('lm'), lm.lo, lm.hi, lm.b, 'red'], [L('mm'), mm.lo, mm.hi, mm.b, 'ink']]);
  },
  read: s => { const { lm, mm, m, fa } = s.m; return [['lm', `${n1(lm.b)} ± ${f1(lm.se)} (${psay(lm.p)})`, 'red'], ['mm', `${n1(mm.b)} ± ${f1(mm.se)} (${psay(mm.p)})`, 'ink'], ['sd', `${f1(m.su)} / ${f1(m.sr)}`], ['fa', `${pct(fa[0])} / ${pct(fa[1])}`]]; },
  r: p => HEAD(52) + R('library(lmerTest)     # lme4, with p-values', '', `fish <- tibble(fish = factor(1:12), treatment = rep(c("control", "drug"), each = 6),`, `               level = rnorm(12, 120, ${p.sa})) |>`, `  mutate(heart_rate = map2(level, treatment, \\(l, t) rnorm(${p.k}, l + ${p.eff} * (t == "drug"), 4))) |>`, '  unnest(heart_rate)', '', '# wrong: every reading counts as a fish', 'summary(lm(heart_rate ~ treatment, data = fish))$coefficients', '', '# right: the model knows which readings belong together', 'model <- lmer(heart_rate ~ treatment + (1 | fish), data = fish)', 'summary(model)$coefficients', 'VarCorr(model)')
};

EXP['14.3'] = {
  params: { sa: { min: 0, max: 12, step: 1, def: 6 }, ss: { min: 0, max: 12, step: 1, def: 6 }, eff: { min: -16, max: 0, step: 1, def: -8 }, k: { vals: [2, 5, 10, 20, 50], def: 10 } }, acts: ['again'],
  fit(g, { sa, ss, eff, k }) {
    /* the means per fish and the variation within are enough; the latter is a chi-squared value (Wilson-Hilferty) */
    const m = many(10, () => { const a = 120 + sa * g.norm(), b = eff + ss * g.norm(); return [a, a + b].map(v => v + 4 / Math.sqrt(k) * g.norm()); }), d = m.map(r => r[1] - r[0]), b = S.mean(d), sd = S.sd(d), v0 = 20 * (k - 1), h = 2 / (9 * v0), s2 = 16 * (1 - h + g.norm() * Math.sqrt(h)) ** 3, ssw = s2 * v0;
    /* balanced data: the two mixed models have these exact solutions */
    const ssi = k / 2 * S.sum(d.map(v => (v - b) ** 2)), df1 = 20 * k - 11, one = tail(b, Math.sqrt((ssw + ssi) / df1 * 2 / (10 * k)), df1), v = Math.max(0, sd * sd - 2 * s2 / k), two = v > 0 ? tail(b, sd / Math.sqrt(10), 9) : one; return { m, d, one, two, sr: Math.sqrt(v) };
  },
  run(act, s) { const g = S.rng(s.seed + 1420), F = EXP['14.3'].fit; s.m = F(g, s.p); let a = 0, b = 0; many(400, () => { const f = F(g, { ...s.p, eff: 0 }); a += f.one.p < .05; b += f.two.p < .05; }); s.m.fa = [a / 400, b / 400]; },
  draw(s, w) {
    const L = labs('14.3'), { m, d, one, two } = s.m, [w1, w2] = halves(w), p = new Plot({ w: w1, h: 330, x: [-.2, 1.2], y: minmax(m.flat()), mt: 36 }); p.axes({ xl: '', yl: L('y'), xt: [0, 1], fx: v => L(v ? 'd' : 'c'), fy: neg }); m.forEach((r, i) => { const c = d[i] > 0 ? 'orange' : 'blue'; p.path([[0, r[0]], [1, r[1]]], 'line ' + c); r.forEach((v, j) => p.dot(j, v, 5, 'pt ' + c)); });
    return wrap2(p.svg(L('y')), intervals(w2, L('dx'), s.p.eff, [[L('one'), one.lo, one.hi, one.b, 'red'], [L('two'), two.lo, two.hi, two.b, 'ink']])) + legend(['line blue', L('down')], ['line orange', L('up')]);
  },
  read: s => { const { d, one, two, sr, fa } = s.m; return [['one', `${n1(one.b)} ± ${f1(one.se)}`, 'red'], ['two', `${n1(two.b)} ± ${f1(two.se)}`, 'ink'], ['sr', f1(sr)], ['range', `${n1(Math.min(...d))} … ${n1(Math.max(...d))}`], ['fa', `${pct(fa[0])} / ${pct(fa[1])}`]]; },
  r: p => HEAD(52) + R('library(lmerTest)', '', '# every fish is measured with and without the drug', `fish <- tibble(fish = factor(1:10), level = rnorm(10, 120, ${p.sa}), response = rnorm(10, ${p.eff}, ${p.ss})) |>`, '  expand_grid(treatment = c("control", "drug")) |>', `  mutate(heart_rate = map2(level + response * (treatment == "drug"), fish, \\(m, f) rnorm(${p.k}, m, 4))) |>`, '  unnest(heart_rate)', '', 'intercept <- lmer(heart_rate ~ treatment + (1 | fish), data = fish)', 'slope <- lmer(heart_rate ~ treatment + (1 + treatment | fish), data = fish)', 'summary(intercept)$coefficients', 'summary(slope)$coefficients', 'VarCorr(slope)      # how much do the responses differ?')
};

EXP['14.4'] = {
  params: { su: { min: 0, max: 4, step: 0.5, def: 2 }, eff: { min: 0, max: 4, step: 0.5, def: 2 } }, acts: ['again', 'many'],
  make: (g, su, eff) => many(10, i => { const x = +(i > 4), p = S.logistic(-1 + eff * x + su * g.norm()), o = many(5, () => +(g.u() < p)); return { x, n: 5, k: S.sum(o), o }; }),
  run(act, s) {
    const E = EXP['14.4'], { su, eff } = s.p; if (act === 'many') { const g = S.rng(s.seed * 100 + s.m.c.n + 7); many(100, () => { const f = S.glmm(E.make(g, su, eff)), z = S.p2(f.glm.b1 / f.glm.se1); if (!f.ok) { s.m.c.x++; return; } s.m.c.n++; s.m.c.a += z < .05; s.m.c.b += f.p < .05; }); return; }
    const u = E.make(S.rng(s.seed + 1430), su, eff), f = S.glmm(u), G = f.glm, dv = S.sum(u.map(v => { const p = S.logistic(G.b0 + G.b1 * v.x), t = (a, b) => a ? a * Math.log(a / b) : 0; return 2 * (t(v.k, 5 * p) + t(5 - v.k, 5 * (1 - p))); })); s.m = { u, f, G, p1: S.p2(G.b1 / G.se1), disp: dv / 8, c: { n: 0, a: 0, b: 0, x: 0 } };
  },
  draw(s, w) {
    const L = labs('14.4'), { u, f, G } = s.m, h = 236, p = new Plot({ w, h, ml: 14, x: [0, 10], y: [0, 5.6], mt: 30, mb: 30 }); p.axes({ yt: null, xt: [] }); u.forEach((v, i) => { p.text(p.sx(i + .5), p.y0 + 20, String(i + 1), 'tick', 'middle'); v.o.forEach((o, j) => p.dot(i + .5, 4.9 - j, Math.min(12, (p.x1 - p.x0) / 26), o ? 'pt ' + (v.x ? 'orange' : 'blue') : 'pt empty')); }); p.v(5, 'drop').text(p.sx(2.5), 18, L('c'), 'lab strong', 'middle').text(p.sx(7.5), 18, L('t'), 'lab strong', 'middle');
    const E = (b, se) => [b - 1.96 * se, b + 1.96 * se, b].map(v => hold(Math.exp(v), .011, 900)); return p.svg(L('pic')) + legend(['ink', L('yes')], ['empty', L('no')]) + (f.ok ? intervals(w, L('or'), Math.max(.011, Math.exp(s.p.eff)), [[L('glm'), ...E(G.b1, G.se1), 'red'], [L('glmm'), ...E(f.b1, f.se1), 'ink']], { x: [.01, 1000], logx: true, fx: v => v }) : `<div class="card"><p>${esc(L('fail'))}</p></div>`);
  },
  read(s) { const { f, G, p1, disp, c } = s.m, o = v => { const e = Math.exp(v); return e > 99 ? '> 99' : e.toFixed(1); }; return [['glm', f.ok ? `${o(G.b1)} (${psay(p1)})` : '…', 'red'], ['glmm', f.ok ? `${o(f.b1)} (${psay(f.p)})` : '…', 'ink'], ['su', f.ok ? f1(f.su) : '…'], ['disp', f1(disp)], ['many', c.n ? `${pct(c.a / c.n)} / ${pct(c.b / c.n)} (${c.n})` : '…']]; },
  r: p => HEAD(55) + R('library(lme4)', '', `flies <- tibble(subject = factor(1:10), treated = rep(0:1, each = 5), level = rnorm(10, -1, ${p.su})) |>`, '  expand_grid(trial = 1:5) |>', `  mutate(success = rbinom(n(), 1, plogis(level + ${p.eff} * treated)))`, '', '# 50 independent outcomes? No, 10 subjects', 'summary(glm(success ~ treated, data = flies, family = binomial))$coefficients', '', 'model <- glmer(success ~ treated + (1 | subject), data = flies, family = binomial)', 'summary(model)$coefficients', 'VarCorr(model)')
};

EXP['14.5'] = {
  params: { n: { vals: [1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20], def: 1 }, c: { min: 0, max: 20, step: 1, def: 4 }, sa: { min: 0, max: 12, step: 1, def: 6 } }, acts: ['again'],
  k: (n, c) => Math.min(50, Math.floor(100 / n - c)),
  half: (n, c, sa) => { const k = EXP['14.5'].k(n, c); return k < 1 || n < 2 ? null : S.qt(.975, 2 * n - 2) * Math.sqrt(2 * (sa * sa + 16 / k) / n); },
  run(act, s) { const { n, c, sa } = s.p, k = Math.max(0, EXP['14.5'].k(n, c)); s.m = { k, u: k ? school(S.rng(s.seed + 1440), 2 * n, k, sa, 4, -8) : [] }; },
  draw(s, w) {
    const L = labs('14.5'), { n, c, sa } = s.p, { u, k } = s.m, [w1, w2] = halves(w), E = EXP['14.5'], ns = EXP['14.5'].params.n.vals, pts = ns.map(v => [v, E.half(v, c, sa)]).filter(v => v[1] !== null); let a = `<div class="card"><p>${esc(L('over'))}</p></div>`;
    if (k) { const p = new Plot({ w: w1, h: 320, x: [0, 2 * n + 1], y: minmax([...u.flatMap(v => v.y), 105, 130]), mt: 36 }); p.axes({ xl: L('x'), yl: L('y'), xt: n > 6 ? [1, n, 2 * n] : many(2 * n, i => i + 1), fy: neg }); u.forEach((v, i) => v.y.forEach((y, j) => p.dot(i + 1 + (k > 1 ? (j / (k - 1) - .5) * .5 : 0), y, n > 6 ? 3 : 4, 'pt ' + (v.x ? 'orange' : 'blue')))); a = p.svg(L('y')); }
    const q = new Plot({ w: w2, h: 320, x: [0, 21], y: [0, 40], mt: 36 }); q.axes({ xl: L('nx'), yl: L('hw'), xt: [1, 5, 10, 15, 20] }); q.hl(8, 'truth').text(q.x1, q.sy(8) - 7, L('eff'), 'lab bg', 'end'); q.clip(() => q.path(pts, 'line ink')); pts.forEach(v => v[1] <= 40 && q.dot(...v, v[0] === n ? 8 : 4, 'pt ' + (v[0] === n ? 'orange' : 'ink')));
    return wrap2(a, q.svg(L('hw'))) + legend(['blue', L('c')], ['orange', L('d')]);
  },
  read(s) { const { n, c, sa } = s.p, { k } = s.m, h = EXP['14.5'].half(n, c, sa), L = labs('14.5'); return [['k', k ? String(k) : L('none')], ['tot', String(k * n)], ['df', String(2 * n - 2), 'ink'], ['hw', h === null ? L('nocalc') : '± ' + f1(h), 'orange'], ['pw', h === null ? L('nocalc') : pct(S.power(n, 8, Math.sqrt(sa * sa + 16 / k)))]]; },
  r: p => { const k = Math.max(1, EXP['14.5'].k(p.n, p.c)); return HEAD(52) + R(`budget <- 100     # per group; one reading costs 1, one fish costs ${p.c}`, '', 'plans <- tibble(fish = c(1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20)) |>', `  mutate(readings = pmin(50, floor(budget / fish - ${p.c}))) |>`, '  filter(readings >= 1) |>', `  mutate(se = sqrt(2 * (${p.sa}^2 + 4^2 / readings) / fish),`, '         half_width = if_else(fish > 1, qt(0.975, pmax(1, 2 * fish - 2)) * se, NA))', 'plans', '', `# your plan: ${p.n} fish per group, ${k} readings each`, ...(p.n > 1 ? [`power.t.test(n = ${p.n}, delta = 8, sd = sqrt(${p.sa}^2 + 4^2 / ${k}))`] : ['# one fish per group: 0 degrees of freedom, so there is nothing to calculate'])); }
};
