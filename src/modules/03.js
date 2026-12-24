'use strict';
/* ---------- Module 3 ---------- */
EXP['3.1'] = {
  params: { r: { min: -1, max: 1, step: 0.05, def: 0.8 }, b: { min: 0.2, max: 2, step: 0.1, def: 1 }, n: { vals: [10, 20, 50, 100, 200], def: 50 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 300), { r, b, n } = s.p; s.m.x = []; s.m.y = []; for (let i = 0; i < n; i++) { const x = g.norm(), e = g.norm(); s.m.x.push(hold(x, -3.4, 3.4)); s.m.y.push(hold(b * (r * x + Math.sqrt(1 - r * r) * e), -5.8, 5.8)); } },
  draw(s, w) {
    const L = labs('3.1'), { x, y } = s.m, p = s.m.P = new Plot({ w, h: Math.max(330, Math.round(w * .62)), x: [-3.5, 3.5], y: [-6, 6], mt: 34 }), f = S.ols(x, y);
    p.axes({ xl: L('x'), yl: L('y'), fx: neg, fy: neg }).add(`<path class="drop" d="M${p.sx(S.mean(x))} ${p.y0}V${p.y1}M${p.x0} ${p.sy(S.mean(y))}H${p.x1}"/>`); p.clip(() => p.fn(v => f.b0 + f.b1 * v, 'line blue'));
    x.forEach((v, i) => grab(p, v, y[i], i, 'pt orange', L('pt', { x: n1(v), y: n1(y[i]) }), s.p.n > 60 ? 5 : 7)); return p.svg(L('y'));
  },
  drag(s, id, px, py) { const [a, b] = back(s.m.P, px, py); s.m.x[+id] = hold(a, -3.4, 3.4); s.m.y[+id] = hold(b, -5.8, 5.8); },
  read: s => { const { x, y } = s.m, r = S.cor(x, y); return [['r', n2(r), 'ink'], ['slope', n2(S.ols(x, y).b1), 'blue'], ['mm', n2(S.cor(x.map(v => v * 1000), y))]]; },
  r: p => HEAD(1) + R(`r <- ${p.r}       # how tightly the points follow a line`, `steep <- ${p.b}   # how much y varies`, '', `cloud <- tibble(x = rnorm(${p.n}),`, `                y = steep * (r * x + sqrt(1 - r^2) * rnorm(${p.n})))`, '', 'cloud |>', '  summarise(r = cor(x, y),', '            slope = coef(lm(y ~ x))[2],', '            r_in_other_units = cor(1000 * x, y))', '', 'ggplot(cloud, aes(x, y)) +', '  geom_point(colour = "orange") +', '  geom_smooth(method = "lm", formula = y ~ x, se = FALSE)')
};

EXP['3.2'] = {
  params: { lo: STORY.hump.lo, hi: STORY.hump.hi, fit: { opts: ['line', 'curve'], def: 'line' } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 310), { x: HX, f: HF, sd: HS } = STORY.hump, all = many(HX[1] - HX[0] + 1, i => [HX[0] + i, HF(HX[0] + i) + HS * g.norm()]), lo = Math.min(s.p.lo, s.p.hi - 10), d = all.filter(v => v[0] >= lo && v[0] <= s.p.hi), x = d.map(v => v[0]), y = d.map(v => v[1]), c = S.mean(x), z = x.map(v => (v - c) / 10);
    s.m = { all, lo, x, y, c, r: S.cor(x, y), rho: S.cor(S.ranks(x), S.ranks(y)), f: s.p.fit === 'line' ? S.lm(y, z) : S.lm(y, z, z.map(v => v * v)) };
  },
  draw(s, w) {
    const L = labs('3.2'), { all, lo, x, y, c, f } = s.m, p = new Plot({ w, h: Math.max(320, Math.round(w * .5)), x: STORY.hump.X, y: STORY.hump.Y, mt: 34 });
    p.add(`<rect class="band soft" x="${p.sx(lo).toFixed(1)}" y="${p.y1}" width="${(p.sx(s.p.hi) - p.sx(lo)).toFixed(1)}" height="${p.y0 - p.y1}"/>`).axes({ xl: L('x'), yl: L('y'), yt: STORY.hump.yt, xt: STORY.hump.xt });
    all.forEach(([a, b]) => { if (a < lo || a > s.p.hi) p.dot(a, b, 3.5, 'pt ghost'); }); x.forEach((v, i) => p.dot(v, y[i], 4.5, 'pt orange', L('pt', { t: v, a: f0(y[i]) })));
    p.clip(() => p.fn(v => { const z = (v - c) / 10; return f.b[0] + f.b[1] * z + (f.b[2] || 0) * z * z; }, 'line blue', lo, s.p.hi)); return p.svg(L('y'));
  },
  read: s => [['r', n2(s.m.r), 'ink'], ['rho', n2(s.m.rho)], ['r2', f2(s.m.f.r2), 'blue'], ['win', `${s.m.lo} – ${s.p.hi} ${STORY.hump.unit}`]],
  r: p => HEAD(3) + R(`window <- c(${Math.min(p.lo, p.hi - 10)}, ${p.hi})   # degrees C`, 'enzyme <- tibble(temperature = 10:100) |>', '  mutate(activity = 100 * exp(-(temperature - 40)^2 / (2 * 9^2)) + rnorm(n(), sd = 3)) |>', '  filter(between(temperature, window[1], window[2]))', '', 'cor(enzyme$temperature, enzyme$activity)', 'cor(enzyme$temperature, enzyme$activity, method = "spearman")', '',
    `fit <- lm(activity ~ ${p.fit === 'line' ? 'temperature' : 'poly(temperature, 2)'}, data = enzyme)`, 'summary(fit)$r.squared', '', 'ggplot(enzyme, aes(temperature, activity)) +', '  geom_point(colour = "orange") +', '  geom_line(aes(y = fitted(fit)), colour = "blue")')
};

const WORLDS = { xy: [[0, 1]], yx: [[1, 0]], z: [[2, 0], [2, 1]], luck: [] };
EXP['3.3'] = {
  params: { world: { opts: ['xy', 'yx', 'z', 'luck'], def: 'z' }, how: { opts: ['see', 'hold', 'give'], def: 'see' } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 320), n = 20, { world, how } = s.p, v = () => many(n, () => g.norm()), a = .92, mix = p => p.map(u => a * u + Math.sqrt(1 - a * a) * g.norm()), z = how === 'hold' ? many(n, () => .4) : v(); let x, y;
    if (world === 'z') { x = how === 'give' ? v() : mix(z); y = mix(z); } else if (world === 'xy') { x = v(); y = x.map(u => .72 * u + .69 * g.norm()); } else if (world === 'yx') { y = v(); x = how === 'give' ? v() : y.map(u => .72 * u + .69 * g.norm()); }
    else { x = v(); y = v(); if (how === 'see' && act === 'init' && s.seed === 1) for (let i = 0; i < 1200; i++) { const q = v(); if (S.cor(x, q) > S.cor(x, y)) y = q; } }
    s.m = { x, y, z, f: S.lm(y, x), r: S.cor(x, y) };
  },
  draw(s, w) {
    const L = labs('3.3'), { x, y, z, f } = s.m, { world, how } = s.p, [w1, w2] = halves(w), h = 250, P = [[70, 190], [w1 - 70, 190], [w1 / 2, 60]];
    const arrow = (i, j) => { const [a, b] = P[i], [c, d] = P[j], l = Math.hypot(c - a, d - b), u = (c - a) / l, v = (d - b) / l, e = i === 2 ? 34 : 62, x2 = c - u * (j === 2 ? 34 : i === 2 ? 34 : 62), y2 = d - v * (j === 2 ? 34 : i === 2 ? 34 : 62); return `<path class="line ink" d="M${a + u * e} ${b + v * e}L${x2} ${y2}M${x2 - 10 * u + 6 * v} ${y2 - 10 * v - 6 * u}L${x2} ${y2}L${x2 - 10 * u - 6 * v} ${y2 - 10 * v + 6 * u}"/>`; };
    let b = ''; WORLDS[world].forEach(([i, j]) => { const cut = how === 'give' && j === 0; b += cut ? `<path class="drop" d="M${P[i][0]} ${P[i][1]}L${P[j][0]} ${P[j][1]}"/><text class="lab strong bg" x="${(P[i][0] + P[j][0]) / 2}" y="${(P[i][1] + P[j][1]) / 2}" text-anchor="middle">${esc(L('cut'))}</text>` : arrow(i, j); });
    ['nx', 'ny', 'nz'].forEach((k, i) => { b += `<text class="lab strong bg" x="${P[i][0]}" y="${P[i][1] + 5}" text-anchor="middle">${esc(L(k))}</text>`; });
    if (how === 'hold') b += `<text class="lab bg" x="${P[2][0]}" y="${P[2][1] - 18}" text-anchor="middle">${esc(L('held'))}</text>`; if (how === 'give') b += `<text class="lab bg" x="${P[0][0]}" y="${P[0][1] + 27}" text-anchor="middle">${esc(L('coin'))}</text>`; if (world === 'luck') b += `<text class="lab bg" x="${w1 / 2}" y="135" text-anchor="middle">${esc(L('none'))}</text>`;
    const p = new Plot({ w: w2, h: 300, x: [-3, 3], y: [-3, 3], mt: 34 }); p.axes({ xl: L(how === 'give' ? 'xgive' : 'x'), yl: L('y'), xt: [], yt: [] }); p.clip(() => p.fn(v => f.b[0] + f.b[1] * v, 'line blue')); x.forEach((v, i) => p.dot(hold(v, -2.9, 2.9), hold(y[i], -2.9, 2.9), 5 + 1.6 * hold(z[i], -1.5, 2.5), 'pt orange'));
    return wrap2(`<svg viewBox="0 0 ${w1} ${h}" width="${w1}" height="${h}" role="img" aria-label="${esc(T('exp.3.3.opts.world.' + world))}">${b}</svg>`, p.svg(L('y'))) + `<p class="legend">${esc(L('size'))}</p>`;
  },
  read: s => [['r', n2(s.m.r), 'ink'], ['p', pfmt(s.m.f.p[1])], ['say', labs('3.3')(s.p.how === 'give' ? (s.m.f.p[1] < .05 ? 'yes' : 'no') : 'open')]],
  r(p) {
    const how = p.how, z = how === 'hold' ? 'rep(0.4, n)' : 'rnorm(n)', c = 'sqrt(1 - 0.92^2) * rnorm(n)';
    const L = { z: [`       storks = ${how === 'give' ? 'rnorm(n),   # we decide' : `0.92 * rurality + ${c},`}`, `       births = 0.92 * rurality + ${c})`], xy: ['       storks = rnorm(n),', '       births = 0.72 * storks + 0.69 * rnorm(n))'], yx: how === 'give' ? ['       births = rnorm(n),', '       storks = rnorm(n))   # we decide'] : ['       births = rnorm(n),', '       storks = 0.72 * births + 0.69 * rnorm(n))'], luck: ['       storks = rnorm(n),', '       births = rnorm(n))'] }[p.world];
    return HEAD(1) + R(how === 'hold' ? 'n <- 20   # regions, all equally rural' : 'n <- 20   # regions', `regions <- tibble(rurality = ${z}) |>`, '  mutate(' + L[0].trim(), '         ' + L[1].trim(), '', 'cor.test(~ storks + births, data = regions)', '', 'ggplot(regions, aes(storks, births, size = rurality)) +', '  geom_point(colour = "orange")');
  }
};

EXP['3.4'] = {
  params: { gap: { min: -8, max: 8, step: 0.5, def: 5 }, dose: { min: 0, max: 8, step: 0.5, def: 6 }, slope: { min: -1.5, max: 1.5, step: 0.1, def: 0.9 }, view: { opts: ['pool', 'split'], def: 'pool' } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 330), { gap, dose, slope } = s.p, G = (d, r) => many(80, () => { const e = g.norm(); return [d + e, r + slope * e + g.norm()]; }); s.m = { a: G(2, 8), b: G(2 + dose, 8 - gap) }; for (const k of ['a', 'b']) s.m[k].forEach(v => { v[0] = STORY.simpson.x0 + STORY.simpson.k * v[0]; }); },
  draw(s, w) {
    const L = labs('3.4'), { a, b } = s.m, all = [...a, ...b], p = new Plot({ w, h: Math.max(330, Math.round(w * .56)), x: minmax(all.map(v => v[0])), y: minmax(all.map(v => v[1])), mt: 34 }), split = s.p.view === 'split', ln = (d, c) => { const f = S.ols(d.map(v => v[0]), d.map(v => v[1])), x = d.map(v => v[0]); p.fn(v => f.b0 + f.b1 * v, c, Math.min(...x), Math.max(...x)); };
    p.axes({ xl: L('x'), yl: L('y'), fx: neg, fy: neg }); a.forEach(v => p.dot(...v, 4.5, split ? 'pt blue' : 'pt ghost')); b.forEach(v => p.dot(...v, 4.5, split ? 'pt orange' : 'pt ghost')); if (split) { ln(a, 'line blue'); ln(b, 'line orange'); } else ln(all, 'line ink');
    return p.svg(L('y')) + (split ? legend(['blue', L('mild')], ['orange', L('severe')]) : '');
  },
  read: s => { const c = d => S.cor(d.map(v => v[0]), d.map(v => v[1])), hid = v => s.p.view === 'split' ? n2(v) : labs('3.4')('hid'); return [['all', n2(c([...s.m.a, ...s.m.b])), 'ink'], ['mild', hid(c(s.m.a)), 'blue'], ['severe', hid(c(s.m.b)), 'orange']]; },
  r: p => HEAD(7) + R('make_group <- function(severity, dose_centre, recovery_centre) {', '  tibble(severity, dose = rnorm(80, dose_centre, 1)) |>', `    mutate(recovery = recovery_centre + ${p.slope} * (dose - dose_centre) + rnorm(80))`, '}', 'patients <- bind_rows(make_group("Mild", 2, 8),', `                      make_group("Severe", ${2 + p.dose}, ${8 - p.gap}))`, '',
    'cor(patients$dose, patients$recovery)                               # pooled', 'patients |> summarise(r = cor(dose, recovery), .by = severity)      # split', '', 'ggplot(patients, aes(dose, recovery)) +', '  geom_point(aes(colour = severity)) +', '  geom_smooth(aes(colour = severity), method = "lm", formula = y ~ x, se = FALSE) +', '  geom_smooth(method = "lm", formula = y ~ x, se = FALSE, colour = "black", linetype = "dashed")')
};
