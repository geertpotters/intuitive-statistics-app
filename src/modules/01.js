'use strict';
/* ---------- Module 1 ---------- */
const { mu: MU, sd: SD, unit: MU_UNIT } = STORY.one, ONE = z => MU + SD * z; /* ONE: from standard deviations to the scale of the story */
const LAKE = (() => { /* always the same 300 perch; the area of a drawn fish follows its weight */
  const g = S.rng(145), a = [];
  for (let i = 0; i < 300; i++) { const wt = Math.max(STORY.one.floor, ONE(g.norm())); a.push({ wt, len: 25 * Math.sqrt(wt / MU), u: g.u(), v: g.u(), d: g.u() < 0.5 ? 1 : -1 }); }
  return a;
})();
const LAKEMEAN = S.mean(LAKE.map(f => f.wt));
const lakeSvg = (w, h, caught) => {
  const cols = Math.round(Math.sqrt(300 * w / h / 1.7)), rows = Math.ceil(300 / cols), cw = w / cols, ch = h / rows;
  const k = Math.min(cw * 0.95 / 34, ch * 1.5 / 25);
  const pos = i => { const f = LAKE[i], r = Math.floor(i / cols); return [(i % cols + 0.5 + (r % 2 ? .22 : -.22) + (f.u - .5) * .4) * cw, (r + 0.5 + (f.v - .5) * .5) * ch]; };
  const one = (i, c) => STORY.glyph(...pos(i), LAKE[i].len * k, c, LAKE[i].d, T('exp.1.1.lab.fish', { v: f0(LAKE[i].wt) }));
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
    const p = new Plot({ w, h: 128, x: [ONE(-11 / 6), ONE(11 / 6)], ml: 14, mt: 34, mb: 44 });
    p.axes({ xl: T('exp.1.1.lab.x'), yt: null });
    s.m.hist.slice(0, -1).forEach(v => p.v(v, 'early', p.y1 + 14));
    p.v(LAKEMEAN, 'truth', p.y1 - 6).v(s.m.mean, 'cur', p.y1 - 6);
    const left = s.m.mean < LAKEMEAN, a = p.sx(LAKEMEAN), b = p.sx(s.m.mean);
    p.text(a + (left ? 6 : -6), 20, T('exp.1.1.lab.lake'), 'lab', left ? 'start' : 'end').text(b + (left ? -6 : 6), 20, T('exp.1.1.lab.catch'), 'lab strong', left ? 'end' : 'start');
    return lake + p.svg(T('exp.1.1.lab.x'));
  },
  read: s => [['pop', f0(LAKEMEAN) + ' ' + MU_UNIT, 'blue'], ['cur', f0(s.m.mean) + ' ' + MU_UNIT, 'orange'], ['off', (s.m.mean < LAKEMEAN ? '−' : '+') + f0(Math.abs(s.m.mean - LAKEMEAN)) + ' ' + MU_UNIT],
    ['range', `${f0(Math.min(...s.m.hist))} – ${f0(Math.max(...s.m.hist))} ${MU_UNIT}`]],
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
  params: { shape: { opts: ['normal', 'skew', 'two'], def: 'normal' }, sd: { min: STORY.one.sdMin, max: SD, step: STORY.one.sdStep, def: SD }, n: { vals: [1, 2, 3, 4, 5, 8, 10, 15, 20, 30, 40, 50, 80, 100], def: 30 } },
  acts: ['one', 'hundred', 'thousand', 'clear'],
  run(act, s) {
    if (act === 'init' || act === 'clear') { s.m.g = S.rng(s.seed); s.m.means = []; }
    if (act === 'clear') { s.m.last = []; return; }
    const k = { init: 1, one: 1, hundred: 100, thousand: 1000 }[act], f = SHAPES[s.p.shape];
    for (let t = 0; t < k && s.m.means.length < 20000; t++) {
      s.m.last = Array.from({ length: s.p.n }, () => MU + s.p.sd * f.draw(s.m.g));
      s.m.means.push(S.mean(s.m.last));
    }
  },
  draw(s, w) {
    const { sd, n, shape } = s.p, X = [ONE(-10 / 3), ONE(10 / 3)], st = SD / 60, se = sd / Math.sqrt(n), f = SHAPES[shape];
    const a = new Plot({ w, h: 190, x: X, ml: 14, mt: 34, mb: 28 });
    const d = v => f.dens((v - MU) / sd) / sd; let top = 0; for (let v = X[0]; v < X[1]; v += st) top = Math.max(top, d(v));
    a.y = [0, top * 1.05];
    const area = []; for (let v = X[0]; v <= X[1] + 1e-9; v += st) area.push([v, d(v)]);
    a.path([[X[0], 0], ...area, [X[1], 0]], 'area blue').axes({ yt: null }).text(14, 18, T('exp.1.2.lab.top'), 'lab strong');
    a.clip(p => s.m.last.forEach((v, i) => p.dot(v, top * (0.06 + 0.12 * (i % 4)), 5, 'pt orange')));
    if (s.m.last.length) a.v(S.mean(s.m.last), 'cur', a.y1);
    const b = new Plot({ w, h: 250, x: X, ml: 14, mt: 34, mb: 44 });
    const bw = Math.max(1, +(se / 2.5).toPrecision(1)), cnt = {}, N = s.m.means.length;
    for (const m of s.m.means) { const i = Math.floor((m - MU) / bw + .5); cnt[i] = (cnt[i] || 0) + 1; }
    const peak = S.dnorm(0, 0, se), hi = Math.max(peak, ...Object.values(cnt).map(c => N >= 30 ? c / N / bw : 0));
    b.y = [0, hi * 1.08];
    b.clip(p => { for (const i in cnt) {
      const lo = MU + (i - .5) * bw, y = N >= 30 ? cnt[i] / N / bw : cnt[i] * hi / 30, x0 = p.sx(lo), x1 = p.sx(lo + bw);
      p.add(`<rect class="bar orange" x="${(x0 + .5).toFixed(1)}" y="${p.sy(y).toFixed(1)}" width="${Math.max(.8, x1 - x0 - 1).toFixed(1)}" height="${(p.y0 - p.sy(y)).toFixed(1)}" data-tip="${esc(T('exp.1.2.lab.bar', { k: cnt[i], a: f0(lo), b: f0(lo + bw) }))}"/>`);
    } p.fn(v => S.dnorm(v, MU, se), 'line ink', MU - 4.5 * se, MU + 4.5 * se); });
    b.axes({ xl: T('exp.1.2.lab.x'), yt: null }).text(14, 18, T('exp.1.2.lab.bottom'), 'lab strong');
    const lx = b.sx(MU + 1.3 * se) + 8;
    b.text(lx, b.sy(S.dnorm(1.3 * se, 0, se)), T('exp.1.2.lab.theory'));
    return a.svg(T('exp.1.2.lab.top')) + b.svg(T('exp.1.2.lab.bottom'));
  },
  read: s => [['sdl', f0(s.p.sd) + ' ' + MU_UNIT, 'blue'], ['se', f1(s.p.sd / Math.sqrt(s.p.n)) + ' ' + MU_UNIT, 'ink'], ['sdm', s.m.means.length > 1 ? f1(S.sd(s.m.means)) + ' ' + MU_UNIT : '…', 'orange'], ['trips', String(s.m.means.length)]],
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
  /* the values are N(mu, sd); a preference of exp(k z) gives N(mu + sd k, sd) exactly */
  val: (s, w, i) => MU + SD * (w ? s.p.k + s.m.b[i] : s.m.a[i]),
  draw(s, w) {
    const p = new Plot({ w, h: Math.max(320, Math.round(w * .5)), x: [5, 5000], y: [ONE(-4 / 3), ONE(7 / 3)], logx: true, mt: 34, ml: 40, mr: 24 }), n = s.p.n;
    const pts = []; for (let v = 5; v <= n; v = Math.max(v + 1, Math.floor(v * 1.035))) pts.push(v); if (pts[pts.length - 1] !== n) pts.push(n);
    const funnel = (m, c) => { const u = [], l = []; for (let i = 0; i <= 60; i++) { const x = 5 * 1000 ** (i / 60), e = 1.96 * SD / Math.sqrt(x); u.push([x, m + e]); l.unshift([x, m - e]); } p.path([...u, ...l], 'band ' + c); };
    p.axes({ xl: T('exp.1.3.lab.x'), yl: T('exp.1.3.lab.y'), xt: [5, 50, 500, 5000] });
    p.clip(() => { funnel(MU, 'blue'); funnel(ONE(s.p.k), 'orange'); p.hl(MU, 'truth');
      p.path(pts.map(v => [v, this.val(s, 0, v)]), 'line blue').path(pts.map(v => [v, this.val(s, 1, v)]), 'line orange'); });
    p.dot(n, this.val(s, 0, n), 6, 'pt blue').dot(n, this.val(s, 1, n), 6, 'pt orange');
    p.text(p.x1, p.sy(MU) + 17, T('exp.1.3.lab.truth'), 'lab', 'end');
    p.add(`<g class="key"><circle class="pt blue" cx="${p.x1 - 118}" cy="${p.y1 + 8}" r="5"/><circle class="pt orange" cx="${p.x1 - 118}" cy="${p.y1 + 28}" r="5"/></g>`);
    p.text(p.x1 - 106, p.y1 + 13, T('exp.1.3.lab.fair')).text(p.x1 - 106, p.y1 + 33, T('exp.1.3.lab.sel'));
    return p.svg(T('exp.1.3.title'));
  },
  read(s) { return [['mu', `${MU} ${MU_UNIT}`], ['fair', f0(this.val(s, 0, s.p.n)) + ' ' + MU_UNIT, 'blue'], ['sel', f0(this.val(s, 1, s.p.n)) + ' ' + MU_UNIT, 'orange'], ['bias', '+' + f0(SD * s.p.k) + ' ' + MU_UNIT]]; },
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
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(T('exp.1.4.title'))}">${b}</svg>` + legend(['orange', T('exp.1.4.lab.shot')], ['avgk', T('exp.1.4.lab.mean')]);
  },
  read(s) {
    const p = this.pts(s), x = p.map(a => a[0]), y = p.map(a => a[1]);
    return [['verdict', T('exp.1.4.verdicts.' + ((s.p.sd > 1 ? 2 : 0) + (s.p.bias * Math.SQRT2 > 1 ? 1 : 0)))], ['off', f2(Math.hypot(S.mean(x), S.mean(y))), 'ink'], ['spread', f2(Math.sqrt((S.variance(x) + S.variance(y)) / 2)), 'orange']];
  },
  r: p => HEAD(1) + R(`bias <- ${p.bias}`, `spread <- ${p.sd}`, '', `shots <- tibble(x = rnorm(${p.n}, mean = bias, sd = spread),`, `                y = rnorm(${p.n}, mean = bias, sd = spread))`, '',
    'shots |>', '  summarise(off_target = sqrt(mean(x)^2 + mean(y)^2),   # accuracy', '            spread = sqrt((var(x) + var(y)) / 2))       # precision', '',
    'ggplot(shots, aes(x, y)) +', '  geom_point(colour = "orange", size = 3) +', '  annotate("point", x = 0, y = 0, shape = 3, size = 6) +', '  coord_equal(xlim = c(-6, 6), ylim = c(-6, 6))')
};
