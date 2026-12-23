/* One entry per experiment.
   params  what the learner can change (min/max/step, or vals for a fixed list, or opts for a choice)
   acts    the buttons
   run     draws new data; act is 'init' when the page opens or a setting changes, else the button
   draw    returns SVG for a figure of width w
   read    returns [key, value, colour class?] for the numbers next to the figure
   r       returns tidyverse code with the current settings
   Later, a learner's own data (CSV) can replace what run() puts in s.m. */
'use strict';
const EXP = {};
const f0 = v => v.toFixed(0), f1 = v => v.toFixed(1), f2 = v => v.toFixed(2);
const pfmt = p => p < 0.001 ? '< 0.001' : p.toFixed(3);
const R = (...l) => l.join('\n');
const HEAD = seed => R('library(tidyverse)', `set.seed(${seed})`, '');

/* ---------- Module 1 ---------- */
const LAKE = (() => { /* always the same 300 perch; the area of a drawn fish follows its weight */
  const g = S.rng(145), a = [];
  for (let i = 0; i < 300; i++) { const wt = Math.max(60, 450 + 120 * g.norm()); a.push({ wt, len: 25 * Math.sqrt(wt / 450), u: g.u(), v: g.u(), d: g.u() < 0.5 ? 1 : -1 }); }
  return a;
})();
const LAKEMEAN = S.mean(LAKE.map(f => f.wt));
const lakeSvg = (w, h, caught) => {
  const cols = Math.round(Math.sqrt(300 * w / h / 1.7)), rows = Math.ceil(300 / cols), cw = w / cols, ch = h / rows;
  const k = Math.min(cw * 0.95 / 34, ch * 1.5 / 25);
  const pos = i => { const f = LAKE[i], r = Math.floor(i / cols); return [(i % cols + 0.5 + (r % 2 ? .22 : -.22) + (f.u - .5) * .4) * cw, (r + 0.5 + (f.v - .5) * .5) * ch]; };
  const one = (i, c) => fish(...pos(i), LAKE[i].len * k, c, LAKE[i].d, T('exp.1.1.lab.fish', { v: f0(LAKE[i].wt) }));
  let b = ''; for (let i = 0; i < 300; i++) if (!caught.has(i)) b += one(i, 'fish');
  for (const i of caught) b += one(i, 'fish caught');
  return b;
};
EXP['1.1'] = {
  params: { n: { min: 2, max: 100, step: 1, def: 30 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed), idx = LAKE.map((_, i) => i);
    for (let i = 0; i < s.p.n; i++) { const j = i + Math.floor(g.u() * (300 - i)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    s.m.caught = new Set(idx.slice(0, s.p.n));
    s.m.mean = S.mean(idx.slice(0, s.p.n).map(i => LAKE[i].wt));
    s.m.hist = act === 'again' ? [...s.m.hist, s.m.mean].slice(-60) : [s.m.mean];
  },
  draw(s, w) {
    const h = Math.round(Math.max(210, w * 0.42));
    const lake = `<svg class="lake" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(T('exp.1.1.title'))}">${lakeSvg(w, h, s.m.caught)}</svg>`;
    const p = new Plot({ w, h: 128, x: [230, 670], ml: 14, mt: 34, mb: 44 });
    p.axes({ xl: T('exp.1.1.lab.x'), yt: null });
    s.m.hist.slice(0, -1).forEach(v => p.v(v, 'early', p.y1 + 14));
    p.v(LAKEMEAN, 'truth', p.y1 - 6).v(s.m.mean, 'cur', p.y1 - 6);
    const left = s.m.mean < LAKEMEAN, a = p.sx(LAKEMEAN), b = p.sx(s.m.mean);
    p.text(a + (left ? 6 : -6), 20, T('exp.1.1.lab.lake'), 'lab', left ? 'start' : 'end').text(b + (left ? -6 : 6), 20, T('exp.1.1.lab.catch'), 'lab strong', left ? 'end' : 'start');
    return lake + p.svg(T('exp.1.1.lab.x'));
  },
  read: s => [['pop', f0(LAKEMEAN) + ' g', 'blue'], ['cur', f0(s.m.mean) + ' g', 'orange'], ['off', (s.m.mean < LAKEMEAN ? '−' : '+') + f0(Math.abs(s.m.mean - LAKEMEAN)) + ' g'],
    ['range', `${f0(Math.min(...s.m.hist))} – ${f0(Math.max(...s.m.hist))} g`]],
  r: p => HEAD(1) + R('lake <- rnorm(300, mean = 450, sd = 120)   # every perch, in grams', 'mean(lake)', '', `one_catch <- sample(lake, size = ${p.n})    # one cast of the net`, 'mean(one_catch)', '',
    '# cast the net twenty times', `catches <- tibble(trip = 1:20) |>`, `  mutate(mean_weight = map_dbl(trip, \\(i) mean(sample(lake, ${p.n}))))`, '',
    'ggplot(catches, aes(x = mean_weight, y = 0)) +', '  geom_point(colour = "orange", size = 3) +', '  geom_vline(xintercept = mean(lake), colour = "blue") +', '  labs(x = "Mean weight per catch (g)", y = NULL)')
};

const SHAPES = {
  normal: { draw: g => g.norm(), dens: z => S.dnorm(z), r: sd => `rnorm(20000, mean = 450, sd = ${sd})` },
  skew: { draw: g => (g.gamma(2) - 2) / Math.SQRT2, dens: z => { const x = z * Math.SQRT2 + 2; return x > 0 ? Math.SQRT2 * x * Math.exp(-x) : 0; }, r: sd => `450 + ${sd} * (rgamma(20000, shape = 2) - 2) / sqrt(2)` },
  two: { draw: g => (g.u() < .5 ? -.9 : .9) + Math.sqrt(.19) * g.norm(), dens: z => (S.dnorm(z, -.9, Math.sqrt(.19)) + S.dnorm(z, .9, Math.sqrt(.19))) / 2, r: sd => `450 + ${sd} * (sample(c(-0.9, 0.9), 20000, replace = TRUE) + rnorm(20000, sd = sqrt(0.19)))` }
};
EXP['1.2'] = {
  params: { shape: { opts: ['normal', 'skew', 'two'], def: 'normal' }, sd: { min: 40, max: 120, step: 10, def: 120 }, n: { vals: [1, 2, 3, 4, 5, 8, 10, 15, 20, 30, 40, 50, 80, 100], def: 30 } },
  acts: ['one', 'hundred', 'thousand', 'clear'],
  run(act, s) {
    if (act === 'init' || act === 'clear') { s.m.g = S.rng(s.seed); s.m.means = []; }
    if (act === 'clear') { s.m.last = []; return; }
    const k = { init: 1, one: 1, hundred: 100, thousand: 1000 }[act], f = SHAPES[s.p.shape];
    for (let t = 0; t < k && s.m.means.length < 20000; t++) {
      s.m.last = Array.from({ length: s.p.n }, () => 450 + s.p.sd * f.draw(s.m.g));
      s.m.means.push(S.mean(s.m.last));
    }
  },
  draw(s, w) {
    const { sd, n, shape } = s.p, X = [50, 850], se = sd / Math.sqrt(n), f = SHAPES[shape];
    const a = new Plot({ w, h: 190, x: X, ml: 14, mt: 34, mb: 28 });
    const d = v => f.dens((v - 450) / sd) / sd; let top = 0; for (let v = 50; v < 850; v += 2) top = Math.max(top, d(v));
    a.y = [0, top * 1.05];
    const area = []; for (let v = 50; v <= 850; v += 2) area.push([v, d(v)]);
    a.path([[50, 0], ...area, [850, 0]], 'area blue').axes({ yt: null }).text(14, 18, T('exp.1.2.lab.top'), 'lab strong');
    a.clip(p => s.m.last.forEach((v, i) => p.dot(v, top * (0.06 + 0.12 * (i % 4)), 5, 'pt orange')));
    if (s.m.last.length) a.v(S.mean(s.m.last), 'cur', a.y1);
    const b = new Plot({ w, h: 250, x: X, ml: 14, mt: 34, mb: 44 });
    const bw = Math.max(1, +(se / 2.5).toPrecision(1)), cnt = {}, N = s.m.means.length;
    for (const m of s.m.means) { const i = Math.floor((m - 450) / bw + .5); cnt[i] = (cnt[i] || 0) + 1; }
    const peak = S.dnorm(0, 0, se), hi = Math.max(peak, ...Object.values(cnt).map(c => N >= 30 ? c / N / bw : 0));
    b.y = [0, hi * 1.08];
    b.clip(p => { for (const i in cnt) {
      const lo = 450 + (i - .5) * bw, y = N >= 30 ? cnt[i] / N / bw : cnt[i] * hi / 30, x0 = p.sx(lo), x1 = p.sx(lo + bw);
      p.add(`<rect class="bar orange" x="${(x0 + .5).toFixed(1)}" y="${p.sy(y).toFixed(1)}" width="${Math.max(.8, x1 - x0 - 1).toFixed(1)}" height="${(p.y0 - p.sy(y)).toFixed(1)}" data-tip="${esc(T('exp.1.2.lab.bar', { k: cnt[i], a: f0(lo), b: f0(lo + bw) }))}"/>`);
    } p.fn(v => S.dnorm(v, 450, se), 'line ink', 450 - 4.5 * se, 450 + 4.5 * se); });
    b.axes({ xl: T('exp.1.2.lab.x'), yt: null }).text(14, 18, T('exp.1.2.lab.bottom'), 'lab strong');
    const lx = b.sx(450 + 1.3 * se) + 8;
    b.text(lx, b.sy(S.dnorm(1.3 * se, 0, se)), T('exp.1.2.lab.theory'));
    return a.svg(T('exp.1.2.lab.top')) + b.svg(T('exp.1.2.lab.bottom'));
  },
  read: s => [['sdl', f0(s.p.sd) + ' g', 'blue'], ['se', f1(s.p.sd / Math.sqrt(s.p.n)) + ' g', 'ink'], ['sdm', s.m.means.length > 1 ? f1(S.sd(s.m.means)) + ' g' : '…', 'orange'], ['trips', String(s.m.means.length)]],
  r: p => HEAD(1) + R(`lake <- ${SHAPES[p.shape].r(p.sd)}`, '', `trips <- tibble(trip = 1:2000) |>`, `  mutate(mean_weight = map_dbl(trip, \\(i) mean(sample(lake, ${p.n}))))`, '',
    'sd(lake)                 # how much the fish differ', 'sd(trips$mean_weight)    # how much the means differ', `sd(lake) / sqrt(${p.n})${' '.repeat(Math.max(1, 9 - String(p.n).length))}# the same, from the formula`, '',
    'ggplot(trips, aes(mean_weight)) +', '  geom_histogram(bins = 40, fill = "orange") +', '  labs(x = "Mean weight per trip (g)", y = "Number of trips")')
};

EXP['1.3'] = {
  params: { k: { min: 0, max: 1, step: 0.1, def: 0.5 }, n: { vals: [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000], def: 50 } }, acts: ['again'],
  run(act, s) {
    if (s.m.seed === s.seed) return; s.m.seed = s.seed; /* the sliders keep the same fish */
    const g = S.rng(s.seed), run = () => { let t = 0; const a = [0]; for (let i = 1; i <= 5000; i++) { t += g.norm(); a.push(t / i); } return a; };
    s.m.a = run(); s.m.b = run();
  },
  /* weights are N(450, 120); a preference of exp(k z) gives N(450 + 120k, 120) exactly */
  val: (s, w, i) => 450 + 120 * (w ? s.p.k + s.m.b[i] : s.m.a[i]),
  draw(s, w) {
    const p = new Plot({ w, h: Math.max(320, Math.round(w * .5)), x: [5, 5000], y: [290, 730], logx: true, mt: 34, ml: 40, mr: 24 }), n = s.p.n;
    const pts = []; for (let v = 5; v <= n; v = Math.max(v + 1, Math.floor(v * 1.035))) pts.push(v); if (pts[pts.length - 1] !== n) pts.push(n);
    const funnel = (m, c) => { const u = [], l = []; for (let i = 0; i <= 60; i++) { const x = 5 * 1000 ** (i / 60), e = 1.96 * 120 / Math.sqrt(x); u.push([x, m + e]); l.unshift([x, m - e]); } p.path([...u, ...l], 'band ' + c); };
    p.axes({ xl: T('exp.1.3.lab.x'), yl: T('exp.1.3.lab.y'), xt: [5, 50, 500, 5000] });
    p.clip(() => { funnel(450, 'blue'); funnel(450 + 120 * s.p.k, 'orange'); p.hl(450, 'truth');
      p.path(pts.map(v => [v, this.val(s, 0, v)]), 'line blue').path(pts.map(v => [v, this.val(s, 1, v)]), 'line orange'); });
    p.dot(n, this.val(s, 0, n), 6, 'pt blue').dot(n, this.val(s, 1, n), 6, 'pt orange');
    p.text(p.x1, p.sy(450) + 17, T('exp.1.3.lab.truth'), 'lab', 'end');
    p.add(`<g class="key"><circle class="pt blue" cx="${p.x1 - 118}" cy="${p.y1 + 8}" r="5"/><circle class="pt orange" cx="${p.x1 - 118}" cy="${p.y1 + 28}" r="5"/></g>`);
    p.text(p.x1 - 106, p.y1 + 13, T('exp.1.3.lab.fair')).text(p.x1 - 106, p.y1 + 33, T('exp.1.3.lab.sel'));
    return p.svg(T('exp.1.3.title'));
  },
  read(s) { return [['mu', '450 g'], ['fair', f0(this.val(s, 0, s.p.n)) + ' g', 'blue'], ['sel', f0(this.val(s, 1, s.p.n)) + ' g', 'orange'], ['bias', '+' + f0(120 * s.p.k) + ' g']]; },
  r: p => HEAD(1) + R('lake <- rnorm(20000, mean = 450, sd = 120)', `preference <- ${p.k}   # 0 = a fair net`, `n <- ${p.n}`, '',
    'fair <- sample(lake, n, replace = TRUE)', 'selective <- sample(lake, n, replace = TRUE,', '                    prob = exp(preference * (lake - 450) / 120))', '',
    'running <- tibble(caught = 1:n,', '                  fair = cummean(fair),', '                  selective = cummean(selective)) |>', '  pivot_longer(-caught, names_to = "net", values_to = "estimate")', '',
    'ggplot(running, aes(caught, estimate, colour = net)) +', '  geom_line() +', '  geom_hline(yintercept = mean(lake), linetype = "dashed") +', '  scale_x_log10() +', '  labs(x = "Fish caught", y = "Estimated mean weight (g)")')
};

EXP['1.4'] = {
  params: { bias: { min: 0, max: 3, step: 0.1, def: 1.8 }, sd: { min: 0.1, max: 2.5, step: 0.1, def: 0.3 }, n: { vals: [5, 10, 20, 50, 100, 200], def: 20 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed); s.m.z = Array.from({ length: s.p.n }, () => [g.norm(), g.norm()]); },
  pts: s => s.m.z.map(([a, b]) => [s.p.bias + a * s.p.sd, s.p.bias + b * s.p.sd]),
  draw(s, w) {
    const h = Math.min(w, 460), k = h / 2 / 6.2, X = v => (w / 2 + v * k).toFixed(1), Y = v => (h / 2 - v * k).toFixed(1), pts = this.pts(s);
    let b = ''; for (let r = 6; r >= 1; r--) b += `<circle class="ring r${r % 2}" cx="${X(0)}" cy="${Y(0)}" r="${r * k}"/>`;
    b += `<path class="truth" d="M${X(-.35)} ${Y(0)}H${X(.35)}M${X(0)} ${Y(-.35)}V${Y(.35)}"/>`;
    b += pts.map(p => `<circle class="pt orange" cx="${X(p[0])}" cy="${Y(p[1])}" r="${s.p.n > 50 ? 4 : 5.5}"/>`).join('');
    const m = [S.mean(pts.map(p => p[0])), S.mean(pts.map(p => p[1]))];
    b += `<circle class="avg" cx="${X(m[0])}" cy="${Y(m[1])}" r="9"/>`;
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(T('exp.1.4.title'))}">${b}</svg><p class="legend"><span class="k orange"></span>${esc(T('exp.1.4.lab.shot'))}<span class="k avgk"></span>${esc(T('exp.1.4.lab.mean'))}</p>`;
  },
  read(s) {
    const p = this.pts(s), x = p.map(a => a[0]), y = p.map(a => a[1]);
    return [['verdict', T('exp.1.4.verdicts.' + ((s.p.sd > 1 ? 2 : 0) + (s.p.bias * Math.SQRT2 > 1 ? 1 : 0)))], ['off', f2(Math.hypot(S.mean(x), S.mean(y))), 'ink'], ['spread', f2(Math.sqrt((S.variance(x) + S.variance(y)) / 2)), 'orange']];
  },
  r: p => HEAD(1) + R(`bias <- ${p.bias}`, `spread <- ${p.sd}`, '', `shots <- tibble(x = rnorm(${p.n}, mean = bias, sd = spread),`, `                y = rnorm(${p.n}, mean = bias, sd = spread))`, '',
    'shots |>', '  summarise(off_target = sqrt(mean(x)^2 + mean(y)^2),   # accuracy', '            spread = sqrt((var(x) + var(y)) / 2))       # precision', '',
    'ggplot(shots, aes(x, y)) +', '  geom_point(colour = "orange", size = 3) +', '  annotate("point", x = 0, y = 0, shape = 3, size = 6) +', '  coord_equal(xlim = c(-6, 6), ylim = c(-6, 6))')
};

/* ---------- Module 9 ---------- */
const DOSES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
EXP['9.1'] = {
  params: { b0: { min: -2, max: 8, step: 0.1, def: 2 }, b1: { min: -2, max: 0.5, step: 0.05, def: -0.2 }, n: { vals: [5, 10, 20, 50, 100, 200], def: 20 } }, acts: ['fit', 'again'],
  run(act, s) {
    if (act === 'fit') { s.m.show = !s.m.show; return; }
    const key = s.seed + '/' + s.p.n; if (s.m.key === key) return; s.m.key = key;
    const g = S.rng(s.seed + 40); s.m.y = DOSES.map(d => g.binom(s.p.n, S.logistic(3 - 0.6 * d)));
    s.m.fit = S.glm(DOSES, s.m.y, 'binomial', DOSES.map(() => s.p.n));
  },
  draw(s, w) {
    const p = new Plot({ w, h: Math.max(320, Math.round(w * .52)), x: [-.4, 10.4], y: [0, 1], mt: 34 }), L = k => T('exp.9.1.lab.' + k);
    const { b0, b1, n } = s.p, fit = s.m.fit, ld = -b0 / b1, lbl = [];
    p.axes({ xl: L('x'), yl: L('y'), xt: [0, 2, 4, 6, 8, 10], yt: [0, .25, .5, .75, 1] });
    p.clip(() => {
      if (b1 !== 0 && ld > -.4 && ld < 10.4) p.add(`<path class="drop" d="M${p.x0} ${p.sy(.5)}H${p.sx(ld).toFixed(1)}V${p.y0}"/>`);
      if (s.m.show && fit.ok) p.fn(x => S.logistic(fit.b0 + fit.b1 * x), 'line blue');
      p.fn(x => S.logistic(b0 + b1 * x), 'line orange');
    });
    DOSES.forEach((d, i) => p.dot(d, s.m.y[i] / n, 6.5, 'pt ink', T('exp.9.1.lab.pt', { d, a: s.m.y[i], n })));
    lbl.push(['orange', L('you')]); if (s.m.show && fit.ok) lbl.push(['blue', L('fit')]);
    return p.svg(T('exp.9.1.title')) + `<p class="legend">${lbl.map(l => `<span class="k line ${l[0]}"></span>${esc(l[1])}`).join('')}</p>`;
  },
  read(s) {
    const { b0, b1, n } = s.p, N = DOSES.map(() => n), f = s.m.fit, ld = -b0 / b1, L = (k, v) => T('exp.9.1.lab.' + k, v);
    const dv = (a, b) => S.devBinom(s.m.y, N, DOSES.map(d => Math.min(1 - 1e-12, Math.max(1e-12, S.logistic(a + b * d)))));
    const hid = v => s.m.show ? (f.ok ? v() : L('sep')) : L('hidden');
    return [['ld', b1 === 0 ? L('none') : ld < 0 || ld > 10 ? L('out', { v: f1(ld) }) : f2(ld), 'orange'], ['dev', f1(dv(b0, b1)), 'orange'], ['best', hid(() => f1(dv(f.b0, f.b1))), 'blue'],
      ['coef', hid(() => `${f2(f.b0)} / ${f2(f.b1)}`.replace('-', '−')), 'blue'], ['or', hid(() => f2(Math.exp(f.b1))), 'blue'], ['ldb', hid(() => f2(-f.b0 / f.b1)), 'blue']];
  },
  r: p => HEAD(1) + R(`cells <- tibble(dose = 0:10, n = ${p.n}) |>`, '  mutate(alive = rbinom(n(), size = n, prob = plogis(3 - 0.6 * dose)))', '',
    'fit <- glm(cbind(alive, n - alive) ~ dose, family = binomial, data = cells)', 'summary(fit)', 'exp(coef(fit)["dose"])            # odds ratio per unit of dose', '-coef(fit)[1] / coef(fit)[2]      # LD50', '',
    '# your own curve (orange) and the best fit (blue)', 'ggplot(cells, aes(dose, alive / n)) +', '  geom_point(size = 3) +', `  geom_function(fun = \\(x) plogis(${p.b0} + ${p.b1} * x), colour = "orange") +`,
    '  geom_function(fun = \\(x) plogis(coef(fit)[1] + coef(fit)[2] * x), colour = "blue") +', '  ylim(0, 1) +', '  labs(x = "Dose", y = "Proportion alive")')
};

const num = v => v >= 100 ? v.toFixed(0) : v >= 10 ? f1(v) : f2(v);
EXP['9.2'] = {
  params: { p: { min: 0.01, max: 0.99, step: 0.01, def: 0.75 }, b: { min: -3, max: 3, step: 0.1, def: 1 } }, acts: [],
  run(act, s) { const a = S.logit(s.p.p), b = a + s.p.b; s.m = { a, b, p2: S.logistic(b) }; },
  draw(s, w) {
    const h = 330, l = 26, r = w - 26, ys = [62, 172, 282], L = k => T('exp.9.2.lab.' + k);
    const X = [v => l + v * (r - l), v => l + Math.min(v, 10.6) / 10.6 * (r - l), v => l + (Math.max(-6, Math.min(6, v)) + 6) / 12 * (r - l)];
    let b = '';
    for (let e = -5; e <= 5; e++) { const x3 = X[2](e), o = Math.exp(e); b += `<path class="link" d="M${X[0](S.logistic(e)).toFixed(1)} ${ys[0]}L${X[1](o).toFixed(1)} ${ys[1]}L${x3.toFixed(1)} ${ys[2]}"/>`; }
    const tk = [[0, .25, .5, .75, 1], [0, 2, 4, 6, 8, 10], w < 480 ? [-6, -4, -2, 0, 2, 4, 6] : [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6]];
    ['p', 'odds', 'lo'].forEach((k, i) => {
      b += `<path class="base thick" d="M${l} ${ys[i]}H${r}"/><text class="lab strong bg" x="${l - 12}" y="${ys[i] - 24}">${esc(L(k))}</text>`;
      for (const v of tk[i]) b += `<path class="base" d="M${X[i](v).toFixed(1)} ${ys[i] - 5}v10"/><text class="tick bg" x="${X[i](v).toFixed(1)}" y="${ys[i] + 22}" text-anchor="middle">${String(v).replace('-', '−')}</text>`;
    });
    for (const [e, c] of [[s.m.a, 'blue'], [s.m.b, 'orange']]) {
      const P = [X[0](S.logistic(e)), X[1](Math.exp(e)), X[2](e)], far = Math.exp(e) > 10.6;
      b += `<path class="line ${c}" d="M${P.map((x, i) => x.toFixed(1) + ' ' + ys[i]).join('L')}"/>` + P.map((x, i) => `<circle class="pt ${c}" cx="${x.toFixed(1)}" cy="${ys[i]}" r="7.5"/>`).join('');
      if (far) b += `<text class="lab bg" x="${r + 12}" y="${ys[1] - 14}" text-anchor="end">${esc(L('off'))}</text>`;
    }
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(T('exp.9.2.title'))}">${b}</svg><p class="legend"><span class="k blue"></span>${esc(L('before'))}<span class="k orange"></span>${esc(L('after'))}</p>`;
  },
  read(s) { const m = s.m, g = v => f2(v).replace('-', '−'); return [['p', `${f2(s.p.p)} → ${m.p2 > .995 ? m.p2.toFixed(4) : m.p2 < .005 ? m.p2.toFixed(4) : f2(m.p2)}`], ['odds', `${num(Math.exp(m.a))} → ${num(Math.exp(m.b))}`], ['lo', `${g(m.a)} → ${g(m.b)}`], ['or', f2(Math.exp(s.p.b)), 'ink'], ['dp', (m.p2 >= s.p.p ? '+' : '−') + Math.abs(m.p2 - s.p.p).toFixed(3), 'ink']]; },
  r: p => R('library(tidyverse)', '', `p <- ${p.p}       # probability to start from`, `beta <- ${p.b}    # step in log-odds`, '',
    'tibble(moment = c("before", "after"),', '       log_odds = c(qlogis(p), qlogis(p) + beta)) |>', '  mutate(odds = exp(log_odds),', '         probability = plogis(log_odds))', '',
    'exp(beta)       # the odds ratio', '', '# the same step, from every starting point', 'tibble(start = seq(0.01, 0.99, 0.01)) |>', '  mutate(change = plogis(qlogis(start) + beta) - start) |>', '  ggplot(aes(start, change)) +', '  geom_line() +', '  labs(x = "Probability to start from", y = "Change in probability")')
};

const LINKS = { normal: ['identity', e => e], binomial: ['logit', S.logistic], poisson: ['log', Math.exp] };
EXP['9.3'] = {
  params: { fam: { opts: ['normal', 'binomial', 'poisson'], def: 'poisson' }, b0: { min: -2, max: 2, step: 0.1, def: 0 }, b1: { min: -0.5, max: 0.5, step: 0.05, def: 0.4 }, x: { min: 0, max: 5, step: 0.1, def: 4 } }, acts: [],
  run(act, s) { s.m.eta = s.p.b0 + s.p.b1 * s.p.x; s.m.mu = LINKS[s.p.fam][1](s.m.eta); },
  draw(s, w) {
    const wide = w > 640, pw = wide ? Math.floor((w - 24) / 3) : Math.floor((w - 12) / 2), h = wide ? 270 : 205, { fam, b0, b1, x } = s.p, { eta, mu } = s.m, inv = LINKS[fam][1], L = k => T('exp.9.3.lab.' + k);
    const base = { w: pw, h, mt: 34, ml: 38, mr: 12 }, O = [];
    let p = new Plot({ ...base, x: [0, 5], y: [-5, 5] });
    O.push(p.axes({ xl: L('x'), xt: [0, 1, 2, 3, 4, 5], yt: [-4, -2, 0, 2, 4], fy: v => String(v).replace('-', '−') }).fn(v => b0 + b1 * v, 'line blue').add(`<path class="drop" d="M${p.sx(x)} ${p.y0}V${p.sy(eta)}H${p.x0}"/>`).dot(x, eta, 6.5, 'pt orange').text(2, 16, L('s1'), 'lab strong').svg(L('s1')));
    const yr = fam === 'normal' ? [-5, 5] : fam === 'binomial' ? [0, 1] : [0, Math.max(10, mu * 1.25)];
    p = new Plot({ ...base, x: [-5, 5], y: yr });
    p.axes({ xl: L('eta'), xt: [-4, -2, 0, 2, 4], fx: v => String(v).replace('-', '−'), fy: v => String(v).replace('-', '−') }).clip(() => p.fn(inv, 'line blue')).add(`<path class="drop" d="M${p.sx(eta)} ${p.y0}V${p.sy(mu)}H${p.x0}"/>`).dot(eta, mu, 6.5, 'pt orange').text(2, 16, `${L('s2')}: ${L(LINKS[fam][0])}`, 'lab strong');
    O.push(p.svg(L('s2')));
    if (fam === 'normal') { p = new Plot({ ...base, w: wide ? pw : w, ml: 14, x: [-8, 8], y: [0, .44] }); const a = []; for (let v = -8; v <= 8; v += .1) a.push([v, S.dnorm(v, mu, 1)]); p.path(a, 'area orange').axes({ xl: L('out.normal'), yt: null, fx: v => String(v).replace('-', '−') }); }
    else {
      const top = fam === 'binomial' ? 1 : Math.max(8, Math.ceil(mu + 4 * Math.sqrt(mu))), d = k => fam === 'binomial' ? (k ? mu : 1 - mu) : S.dpois(k, mu); let hi = 0; for (let k = 0; k <= top; k++) hi = Math.max(hi, d(k));
      p = new Plot({ ...base, w: wide ? pw : w, ml: 14, x: [-.6, top + .6], y: [0, fam === 'binomial' ? 1 : hi * 1.08] });
      const bw = Math.min(70, (p.sx(1) - p.sx(0)) * .86);
      for (let k = 0; k <= top; k++) p.add(`<rect class="bar orange" x="${(p.sx(k) - bw / 2).toFixed(1)}" y="${p.sy(d(k)).toFixed(1)}" width="${bw.toFixed(1)}" height="${(p.y0 - p.sy(d(k))).toFixed(1)}"/>`);
      p.axes({ xl: L('out.' + fam), yt: null, xt: fam === 'binomial' ? [0, 1] : niceTicks(0, top, 5), fx: v => fam === 'binomial' ? L(v ? 'yes' : 'no') : v });
    }
    O.push(p.text(2, 16, L('s3'), 'lab strong').svg(L('s3')));
    return `<div class="three">${O.join('')}</div>`;
  },
  read(s) { const { eta, mu } = s.m, g = v => f2(v).replace('-', '−'), fam = s.p.fam; return [['model', T('exp.9.3.models.' + fam), 'ink'], ['eta', g(eta), 'blue'], ['mu', g(mu), 'orange'], ['mean', T('exp.9.3.words.' + fam, { m: fam === 'binomial' ? (100 * mu).toFixed(0) : f1(mu).replace('-', '−') })]]; },
  r(p) {
    const y = { normal: 'rnorm(n(), mean = mu, sd = 1)', binomial: 'rbinom(n(), size = 1, prob = mu)', poisson: 'rpois(n(), lambda = mu)' }[p.fam], inv = { normal: 'eta', binomial: 'plogis(eta)', poisson: 'exp(eta)' }[p.fam], fam = { normal: 'gaussian', binomial: 'binomial', poisson: 'poisson' }[p.fam];
    return HEAD(1) + R('dat <- tibble(x = runif(500, 0, 5)) |>', `  mutate(eta = ${p.b0} + ${p.b1} * x,   # 1. linear predictor`, `         mu = ${inv},   # 2. through the link`, `         y = ${y})   # 3. chance`, '', `fit <- glm(y ~ x, family = ${fam}, data = dat)`, `coef(fit)   # close to ${p.b0} and ${p.b1}`, '', 'ggplot(dat, aes(x, y)) +', '  geom_jitter(height = 0.05, alpha = 0.3) +', '  geom_line(aes(y = mu), colour = "blue", linewidth = 1)');
  }
};

EXP['9.4'] = {
  params: { l0: { min: 1, max: 15, step: 0.5, def: 3 }, l1: { min: 1, max: 15, step: 0.5, def: 8 }, n: { min: 5, max: 60, step: 1, def: 30 }, model: { opts: ['poisson', 'normal'], def: 'poisson' } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 70), { l0, l1, n } = s.p; do s.m.d = [l0, l1].map(l => Array.from({ length: n }, () => g.pois(l))); while (s.m.d.some(d => S.mean(d) === 0));
    const Y = s.m.d.flat(), X = Y.map((_, i) => i < n ? 0 : 1); s.m.fit = S.glm(X, Y, 'poisson');
    s.m.sd = Math.sqrt((S.variance(s.m.d[0]) + S.variance(s.m.d[1])) / 2); /* one spread for both groups, as lm() assumes */
  },
  draw(s, w) {
    const { model, l0, l1, n } = s.p, { d, sd } = s.m, L = k => T('exp.9.4.lab.' + k), nor = model === 'normal', big = Math.max(l0, l1);
    const lo = nor ? Math.min(-.6, Math.floor(Math.min(...d.map(S.mean)) - 3 * sd)) : -.6, hi = Math.max(...d.flat(), Math.ceil(big + 3.5 * Math.sqrt(big))) + .6;
    const tab = d.map(g => { const c = {}; g.forEach(y => { c[y] = (c[y] || 0) + 1; }); return c; }), dens = (i, k) => nor ? S.dnorm(k, S.mean(d[i]), sd) : S.dpois(k, S.mean(d[i]));
    let top = Math.max(...tab.flatMap(c => Object.values(c))) / n; for (const i of [0, 1]) for (let k = 0; k <= hi; k++) top = Math.max(top, dens(i, k));
    const O = [0, 1].map(i => {
      const p = new Plot({ w, h: i ? 214 : 182, x: [lo, hi], y: [0, top * 1.08], ml: 14, mt: 34, mb: i ? 44 : 26 }), bw = Math.max(2, (p.sx(1) - p.sx(0)) * .82);
      for (const k in tab[i]) p.add(`<rect class="bar ${i ? 'orange' : 'blue'}" x="${(p.sx(+k) - bw / 2).toFixed(1)}" y="${p.sy(tab[i][k] / n).toFixed(1)}" width="${bw.toFixed(1)}" height="${(p.y0 - p.sy(tab[i][k] / n)).toFixed(1)}" data-tip="${esc(T('exp.9.4.lab.pt', { y: k, k: tab[i][k] }))}"/>`);
      p.axes({ xl: i ? L('x') : null, yt: null, xt: niceTicks(Math.max(lo, nor ? lo : 0), hi, w < 480 ? 5 : 8), fx: v => String(v).replace('-', '−') });
      if (nor) p.fn(k => dens(i, k), 'line ink');
      else { const q = []; for (let k = 0; k <= hi; k++) q.push([k, dens(i, k)]); p.path(q, 'line ink'); q.forEach(v => p.dot(...v, 3.5, 'pt ink')); }
      return p.text(14, 18, L(i ? 'm' : 'c'), 'lab strong').svg(L(i ? 'm' : 'c'));
    });
    return O.join('') + `<p class="legend"><span class="k line ink"></span>${esc(L(nor ? 'fnor' : 'fpois'))}</p>`;
  },
  read(s) {
    const { l0, l1, n, model } = s.p, { d, fit, sd } = s.m, g = v => f1(v).replace('-', '−'), mv = y => `${f1(S.mean(y))} / ${f1(S.variance(y))}`, e = 1.96 * fit.se1, diff = S.mean(d[1]) - S.mean(d[0]), q = S.t975(2 * n - 2) * sd * Math.sqrt(2 / n);
    return [['truth', f2(l1 / l0)], model === 'normal' ? ['diff', `${g(diff)} (${g(diff - q)} – ${g(diff + q)})`, 'ink'] : ['rr', `${f2(Math.exp(fit.b1))} (${f2(Math.exp(fit.b1 - e))} – ${f2(Math.exp(fit.b1 + e))})`, 'ink'], ['lo', mv(d[0]), 'blue'], ['hi', mv(d[1]), 'orange']];
  },
  r: p => HEAD(1) + R(`genomes <- tibble(group = rep(c("Control", "Mutagen"), each = ${p.n})) |>`, `  mutate(mutations = rpois(n(), lambda = if_else(group == "Mutagen", ${p.l1}, ${p.l0})))`, '', 'genomes |>', '  summarise(mean = mean(mutations), variance = var(mutations), .by = group)', '',
    ...(p.model === 'normal' ? ['fit <- lm(mutations ~ group, data = genomes)', 'cbind(difference = coef(fit), confint(fit))   # so many more'] : ['fit <- glm(mutations ~ group, family = poisson, data = genomes)', 'exp(cbind(rate_ratio = coef(fit), confint.default(fit)))   # so many times as many', 'deviance(fit) / df.residual(fit)   # near 1: no overdispersion']), '',
    'ggplot(genomes, aes(mutations, fill = group)) +', '  geom_bar() +', '  facet_wrap(~ group, ncol = 1) +', '  labs(x = "Mutations per genome", y = "Number of genomes")')
};

EXP['9.5'] = {
  params: { th: { vals: [0.5, 1, 2, 3, 5, 10, 20, 50, 100], def: 2 }, rr: { min: 1, max: 3, step: 0.1, def: 1.5 }, n: { min: 4, max: 60, step: 1, def: 40 } }, acts: ['again', 'many'],
  study: (p, g) => { const a = [], b = []; for (let i = 0; i < p.n; i++) { a.push(g.negbin(8, p.th)); b.push(g.negbin(8 * p.rr, p.th)); } return [a, b]; },
  run(act, s) {
    if (act === 'many') {
      const g = S.rng(s.seed + 900); let a = 0, b = 0, k = 0;
      while (k < 500) { const r = S.twoCounts(...this.study(s.p, g)); if (!r) continue; k++; if (r.pP < .05) a++; if (r.pN < .05) b++; }
      s.m.many = { a: a / 5, b: b / 5 }; return;
    }
    if (act === 'init') s.m.many = null;
    const g = S.rng(s.seed + 90); do s.m.d = this.study(s.p, g); while (!(s.m.f = S.twoCounts(...s.m.d))); s.m.j = s.m.d.map(d => d.map(() => g.u()));
  },
  draw(s, w) {
    const wide = w > 640, [a, b] = s.m.d, f = s.m.f, L = k => T('exp.9.5.lab.' + k), w1 = wide ? Math.round(w * .42) : w, w2 = wide ? w - w1 - 16 : w;
    const p = new Plot({ w: w1, h: 300, x: [-.5, 1.5], y: [0, Math.max(10, ...a, ...b) * 1.06], mt: 34, mb: 30 });
    p.axes({ yl: L('y'), xt: [0, 1], fx: v => L(v ? 't' : 'c') });
    [a, b].forEach((d, i) => { d.forEach((y, j) => p.dot(i + (s.m.j[i][j] - .5) * .5, y, 5, 'pt ghost', T('exp.9.5.lab.pt', { y }))); const m = p.sy(S.mean(d)); p.add(`<path class="line ink" d="M${p.sx(i - .32)} ${m}H${p.sx(i + .32)}"/>`); });
    const q = new Plot({ w: w2, h: wide ? 300 : 210, x: [1 / 8, 8], logx: true, y: [0, 2], ml: 14, mt: 34 });
    q.axes({ xl: L('x'), yt: null, xt: [.125, .25, .5, 1, 2, 4, 8], fx: v => ({ .125: '⅛', .25: '¼', .5: '½' }[v] || v) }).v(1, 'truth');
    q.text(q.sx(1), 20, L('nodiff'), 'lab', 'middle');
    [['p', f.seP, 1.4, 'orange'], ['nb', f.seN, .5, 'blue']].forEach(([k, se, y, c]) => {
      const lo = Math.exp(f.est - 1.96 * se), hi = Math.exp(f.est + 1.96 * se);
      q.clip(() => q.path([[lo, y], [hi, y]], 'line fat ' + c)).dot(Math.min(8, Math.max(.125, Math.exp(f.est))), y, 7.5, 'pt ' + c).text(q.x0, q.sy(y) - 16, L(k), 'lab strong bg');
    });
    return `<div class="two">${p.svg(L('y'))}${q.svg(L('x'))}</div>`;
  },
  read(s) {
    const f = s.m.f, m = s.m.many, L = (k, v) => T('exp.9.5.lab.' + k, v);
    return [['pP', pfmt(f.pP), 'orange'], ['pN', pfmt(f.pN), 'blue'], ['disp', f2(f.disp), 'orange'], ['se', `${f2(f.seP)} / ${f2(f.seN)}`], ['th', f.theta > 1000 ? L('big') : f1(f.theta)], ['many', m ? L('share', { a: m.a.toFixed(0), b: m.b.toFixed(0) }) : L('notyet'), 'ink']];
  },
  r: p => HEAD(1) + R(`plates <- tibble(group = rep(c("control", "treated"), each = ${p.n})) |>`, `  mutate(mu = if_else(group == "treated", 8 * ${p.rr}, 8),`, `         colonies = rnbinom(n(), size = ${p.th}, mu = mu))   # size is theta`, '',
    'fit_poisson <- glm(colonies ~ group, family = poisson, data = plates)', 'fit_nb <- MASS::glm.nb(colonies ~ group, data = plates)', '',
    'deviance(fit_poisson) / df.residual(fit_poisson)   # well above 1: overdispersed', 'summary(fit_poisson)$coefficients   # compare the standard errors', 'summary(fit_nb)$coefficients', 'fit_nb$theta', '',
    'ggplot(plates, aes(group, colonies)) +', '  geom_jitter(width = 0.1, height = 0) +', '  labs(x = NULL, y = "Colonies per plate")')
};
if (typeof module !== 'undefined') module.exports = EXP;
