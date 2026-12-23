'use strict';
/* ---------- Module 7 ---------- */
EXP['7.1'] = {
  params: { a: { min: 90, max: 110, step: 1, def: 100 }, b: { min: 90, max: 110, step: 1, def: 103 }, from: { min: 0, max: 99, step: 1, def: 0 } }, acts: [],
  run(act, s) { const { a, b, from } = s.p; s.m.from = Math.min(from, a - 1, b - 1); },
  draw(s, w) {
    const L = labs('7.1'), { a, b } = s.p, from = s.m.from, [w1, w2] = halves(w), one = (W, lo, t) => { const top = Math.max(a, b), p = new Plot({ w: W, h: 330, ml: 52, x: [0, 2], y: [lo, lo + (top - lo) * 1.06], mt: 40 }), bw = Math.min(110, (p.x1 - p.x0) / 3); p.axes({ xl: '', yt: niceTicks(lo, lo + (top - lo) * 1.06, 5).filter(v => v >= lo), xt: [.5, 1.5], fx: v => L(v < 1 ? 'c' : 't') }).text(4, 18, t, 'lab strong');
      [a, b].forEach((v, i) => { const X = p.sx(i + .5), y = p.sy(v); p.add(`<rect class="bar ${i ? 'orange' : 'blue'}" x="${(X - bw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${Math.max(1, p.y0 - y).toFixed(1)}"/>`); p.text(X, y - 6, String(v), 'lab bg', 'middle'); }); return p.svg(t); };
    return wrap2(one(w1, from, L('yours', { v: from })), one(w2, 0, L('zero')));
  },
  read(s) { const { a, b } = s.p, f = s.m.from, r = (b - f) / (a - f); return [['real', (b >= a ? '+' : '−') + f1(Math.abs(100 * (b / a - 1))) + '%', 'ink'], ['look', labs('7.1')('times', { k: r >= 1 ? f2(r) : f2(r) }), 'orange'], ['lie', b === a ? '1.0' : f1(Math.abs((r - 1) / (b / a - 1)))]]; },
  r: p => R('library(tidyverse)', '', `yield <- tibble(group = c("control", "treated"), value = c(${p.a}, ${p.b}))`, '', 'ggplot(yield, aes(group, value, fill = group)) +', '  geom_col() +', `  coord_cartesian(ylim = c(${Math.min(p.from, p.a - 1, p.b - 1)}, NA))   # leave this out for bars`, '', '# points do not need a zero, because they are read by their position', 'ggplot(yield, aes(group, value)) +', '  geom_point(size = 4)')
};

EXP['7.2'] = {
  params: { m: { vals: [1, 2, 5, 10, 20, 40, 60, 100], def: 20 }, a: { vals: [0.001, 0.01, 0.05, 0.1], def: 0.05 } }, acts: ['again', 'many', 'clear'],
  run(act, s) { if (act === 'init' || act === 'clear') s.m = { t: 0, hit: 0, g: S.rng(s.seed + 720) }; for (let i = act === 'many' ? 500 : 1; i--;) { s.m.p = many(s.p.m, () => s.m.g.u()); s.m.t++; if (Math.min(...s.m.p) < s.p.a) s.m.hit++; } },
  draw(s, w) {
    const L = labs('7.2'), { m, a } = s.p, cols = Math.min(m, w < 480 ? 5 : 10), cw = w / Math.max(cols, 5), ch = 54, h = Math.ceil(m / cols) * ch + 6; let b = '';
    s.m.p.forEach((v, i) => { const x = (i % cols) * cw + 3, y = Math.floor(i / cols) * ch + 3, hit = v < a; b += `<rect class="cell ${hit ? 'hit' : ''}" x="${x.toFixed(1)}" y="${y}" width="${(cw - 6).toFixed(1)}" height="${ch - 6}" rx="4"/><text class="lab ${hit ? 'strong inv' : ''}" x="${(x + cw / 2 - 3).toFixed(1)}" y="${y + 29}" text-anchor="middle">${v < .001 ? '<.001' : v.toFixed(3)}</text>`; });
    const p = new Plot({ w, h: 230, x: [1, 100], y: [0, 1], mt: 36 }); p.axes({ xl: L('x'), yl: L('y'), xt: [1, 20, 40, 60, 80, 100], fy: v => pct(v) }).fn(v => 1 - (1 - a) ** v, 'line blue').dot(m, 1 - (1 - a) ** m, 7, 'pt orange');
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(L('pic'))}">${b}</svg>` + p.svg(L('y'));
  },
  read: s => [['now', String(s.m.p.filter(v => v < s.p.a).length), 'red'], ['th', pct(1 - (1 - s.p.a) ** s.p.m), 'orange'], ['obs', `${pct(s.m.hit / s.m.t)} (${s.m.t})`], ['exp', String(+(s.p.a * s.p.m).toPrecision(2))]],
  r: p => HEAD(41) + R(`screen <- tibble(test = 1:${p.m}) |>`, '  mutate(p = map_dbl(test, \\(i) t.test(rnorm(20), rnorm(20))$p.value))   # nothing is real', '', `sum(screen$p < ${p.a})`, `1 - (1 - ${p.a})^${p.m}      # the chance of at least one false alarm`, '', 'tibble(tests = 1:100) |>', `  mutate(chance = 1 - (1 - ${p.a})^tests) |>`, '  ggplot(aes(tests, chance)) +', '  geom_line()')
};

EXP['7.3'] = {
  params: { real: { vals: [0, 50, 100, 200, 500, 1000, 2000], def: 200 }, d: { min: 0.5, max: 5, step: 0.1, def: 2.2 }, n: { vals: [3, 4, 5, 6, 8, 12, 20], def: 8 }, how: { opts: ['raw', 'bonf', 'bh'], def: 'raw' } }, acts: ['again'],
  run(act, s) {
    const { real, d, n } = s.p, key = [s.seed, real, d, n].join(); if (s.m.key === key) return; const g = S.rng(s.seed + 730), v = 2 * n - 2, M = 10000, se = Math.sqrt(2 / n), D = [], P = [], cap = 40, tab = many(4001, i => S.pt2(i / 100, v));
    for (let i = 0; i < M; i++) { const sd = Math.sqrt(2 * g.gamma(v / 2) / v), diff = (i < real ? (i % 2 ? d : -d) : 0) + se * g.norm(), t = Math.abs(diff / (sd * se)); D.push(diff); let q; if (t >= cap) q = S.pt2(t, v); else { const j = Math.floor(t * 100), f = t * 100 - j; q = Math.exp(Math.log(tab[j]) * (1 - f) + Math.log(tab[j + 1]) * f); } P.push(q); }
    const bh = S.bh(P); s.m = { key, D, P, bh, hit: { raw: i => P[i] < .05, bonf: i => P[i] * M < .05, bh: i => bh[i] < .05 } };
  },
  draw(s, w) {
    const L = labs('7.3'), { D, P } = s.m, { real, how, d } = s.p, hit = s.m.hit[how], ly = P.map(v => -Math.log10(Math.max(v, 1e-14))), X = Math.max(4, d + 2.2), p = new Plot({ w, h: Math.max(340, Math.round(w * .55)), x: [-X, X], y: [0, Math.max(6, Math.max(...ly) * 1.04)], mt: 36 }); let grey = '', cut = Infinity;
    p.axes({ xl: L('x'), yl: L('y'), fx: neg }); for (let i = real; i < 10000; i++) { if (hit(i)) cut = Math.min(cut, ly[i]); if (Math.abs(D[i]) < X && (i % 4 === 0 || ly[i] > 1.3)) grey += `M${p.sx(D[i]).toFixed(0)} ${p.sy(ly[i]).toFixed(0)}h0`; }
    for (let i = 0; i < real; i++) if (hit(i)) cut = Math.min(cut, ly[i]); p.add(`<path class="dust" d="${grey || 'M0 0'}"/>`); for (let i = 0; i < real; i++) if (Math.abs(D[i]) < X) p.dot(D[i], ly[i], 3, 'pt orange thinring'); for (let i = real; i < 10000; i++) if (hit(i) && Math.abs(D[i]) < X) p.dot(D[i], ly[i], 3, 'pt red thinring'); if (cut < Infinity) p.hl(cut, 'line ink dash');
    const row = k => { let a = 0, b = 0; for (let i = 0; i < 10000; i++) if (s.m.hit[k](i)) i < real ? a++ : b++; return [L(k), a, real - a, b, a + b ? pct(b / (a + b)) : '–'].map((v, j) => j && k === how ? { v, c: 'on' } : v); };
    return p.svg(L('y')) + legend(['orange', L('kreal')], ['red', L('kfalse')], ['dash line', L('kcut')]) + table(['', L('tp'), L('fn'), L('fp'), L('fdr')], ['raw', 'bonf', 'bh'].map(row), L('cap'));
  },
  read(s) { let a = 0, b = 0; for (let i = 0; i < 10000; i++) if (s.m.hit[s.p.how](i)) i < s.p.real ? a++ : b++; return [['found', String(a + b), 'ink'], ['true', `${a} / ${s.p.real}`, 'orange'], ['false', String(b), 'red']]; },
  r: p => HEAD(42) + R('genes <- 10000', `real <- ${p.real}     # genes that truly change`, `n <- ${p.n}`, `effect <- rep(c(-${p.d}, ${p.d}, 0), times = c(real / 2, real / 2, genes - real))`, '', 'results <- tibble(gene = 1:genes, truth = gene <= real) |>', '  mutate(control = map(gene, \\(i) rnorm(n)),', '         tumour = map(gene, \\(i) rnorm(n, mean = effect[i])),', '         p = map2_dbl(control, tumour, \\(a, b) t.test(a, b, var.equal = TRUE)$p.value),', '         bonferroni = p.adjust(p, method = "bonferroni"),', '         bh = p.adjust(p, method = "BH"))', '', 'results |>', '  pivot_longer(c(p, bonferroni, bh), names_to = "method", values_to = "value") |>', '  summarise(true_finds = sum(value < 0.05 & truth),', '            false_finds = sum(value < 0.05 & !truth), .by = method)')
};

/* a study in which nothing happens, and all the ways to look at it */
const nothing = (g, n) => many(2 * n, i => ({ t: i % 2, sp: Math.floor(i / 2) % 2, plot: Math.floor(i / 4) % 3, mon: g.pick3 ? 0 : Math.floor(g.u() * 3), y: many(3, () => 10 + 3 * g.norm()) }));
const tpool = (a, b) => { const n = a.length, m = b.length; if (n < 3 || m < 3) return 1; const v = (S.variance(a) * (n - 1) + S.variance(b) * (m - 1)) / (n + m - 2), t = (S.mean(a) - S.mean(b)) / Math.sqrt(v * (1 / n + 1 / m)); return S.pt2(t, n + m - 2); };
const LOOKS = ['all', 'var', 'sp', 'plot', 'mon', 'out'];
const search = (d, steps) => {
  const o = [], go = (key, y, f) => { const sub = d.filter(f), a = sub.filter(r => !r.t).map(r => r.y[y]), b = sub.filter(r => r.t).map(r => r.y[y]); o.push({ key, p: tpool(a, b), y }); }, any = () => true; go(['all'], 0, any);
  if (steps > 0) for (const y of [1, 2]) go(['var', y], y, any); const ys = steps > 0 ? [0, 1, 2] : [0];
  if (steps > 1) for (const y of ys) for (const k of [0, 1]) go(['sp', k, y], y, r => r.sp === k); if (steps > 2) for (const y of ys) for (const k of [0, 1, 2]) go(['plot', k, y], y, r => r.plot === k); if (steps > 3) for (const y of ys) for (const k of [0, 1, 2]) go(['mon', k, y], y, r => r.mon === k);
  if (steps > 4) for (const y of ys) { const clean = k => { const v = d.filter(r => r.t === k).map(r => r.y[y]), m = S.mean(v), q = S.sd(v); return v.filter(u => Math.abs(u - m) < 1.5 * q); }; o.push({ key: ['out', y], p: tpool(clean(0), clean(1)), y }); } return o;
};
EXP['7.4'] = {
  params: { steps: { min: 0, max: 5, step: 1, def: 0 }, n: { vals: [15, 30, 60], def: 30 } }, acts: ['again', 'many'],
  run(act, s) { if (act === 'many') { const g = S.rng(s.seed + 9740); let k = 0; for (let i = 0; i < 500; i++) if (search(nothing(g, s.p.n), s.p.steps).some(o => o.p < .05)) k++; s.m.many = k / 500; return; } if (act === 'init') s.m.many = null; s.m.o = search(nothing(S.rng(s.seed + 740), s.p.n), s.p.steps); },
  draw(s, w) {
    const L = labs('7.4'), { o } = s.m, p = new Plot({ w, h: Math.max(330, Math.round(w * .5)), ml: 50, x: [.3, Math.max(8, o.length) + .7], y: [0, 1.02], mt: 36 }); let low = 1; const best = o.map((v, i) => [i + 1, low = Math.min(low, v.p)]), name = v => { const [k, a, b] = v.key; return L('name.' + k, { a: a === undefined ? '' : k === 'var' || k === 'out' ? L('y' + a) : a + 1, b: b === undefined ? '' : L('y' + b) }); };
    p.add(`<rect class="band blue" x="${p.x0}" y="${p.sy(.05)}" width="${p.x1 - p.x0}" height="${p.y0 - p.sy(.05)}"/>`).axes({ xl: L('x'), yl: L('y'), yt: [.05, .25, .5, .75, 1], xt: niceTicks(1, Math.max(8, o.length), 6).filter(v => v % 1 === 0 && v > 0) }); p.path(best.flatMap(([i, v], j) => j ? [[i, best[j - 1][1]], [i, v]] : [[i, v]]), 'line ink');
    o.forEach((v, i) => p.dot(i + 1, v.p, 5.5, 'pt ' + (v.p < .05 ? 'red' : 'soft'), `${name(v)}: ${psay(v.p)}`)); const top = o.reduce((a, b) => b.p < a.p ? b : a); return p.svg(L('y')) + `<div class="card"><p>${esc(L(top.p < .05 ? 'paper' : 'nopaper', { t: name(top), p: psay(top.p) }))}</p></div>`;
  },
  read: s => [['tests', String(s.m.o.length)], ['low', pfmt(Math.min(...s.m.o.map(v => v.p))), 'ink'], ['sig', String(s.m.o.filter(v => v.p < .05).length), 'red'], ['many', s.m.many == null ? labs('7.4')('press') : pct(s.m.many)]],
  r: p => HEAD(43) + R(`n <- ${p.n}   # plants per group; the treatment does nothing at all`, 'plants <- expand_grid(plant = 1:n, treatment = c("no", "yes")) |>', '  mutate(species = plant %% 2, plot = plant %% 3, month = sample(1:3, n(), replace = TRUE),', '         height = rnorm(n(), 10, 3), leaves = rnorm(n(), 10, 3), seeds = rnorm(n(), 10, 3)) |>', '  pivot_longer(height:seeds, names_to = "trait")', '', 'p_of <- \\(d) t.test(value ~ treatment, data = d, var.equal = TRUE)$p.value', 'looks <- bind_rows(', '  plants |> nest(.by = trait) |> mutate(slice = "all plants"),', '  plants |> nest(.by = c(trait, species)) |> mutate(slice = paste("species", species)),', '  plants |> nest(.by = c(trait, plot)) |> mutate(slice = paste("plot", plot))) |>', '  mutate(p = map_dbl(data, p_of))', '', 'looks |> select(trait, slice, p) |> arrange(p)     # now tell a story about the first row', 'min(p.adjust(looks$p, method = "bonferroni"))      # the honest version')
};

EXP['7.5'] = {
  params: { d: { min: 0, max: 20, step: 1, def: 8 }, n: { vals: [4, 8, 16, 32, 64, 128, 256], def: 4 }, need: { min: 2, max: 15, step: 1, def: 5 } }, acts: ['again', 'many'],
  run(act, s) {
    const { d, n } = s.p; if (act === 'many') { s.m.pw = d ? S.power(n, d, 10) : .05; s.m.many = 1; return; } if (act === 'init') s.m.many = 0; const g = S.rng(s.seed + 753); s.m.a = many(n, () => 140 + 10 * g.norm()); s.m.b = many(n, () => 140 - d + 10 * g.norm()); s.m.t = S.welch(s.m.a, s.m.b); s.m.ua = many(n, () => g.u()); s.m.ub = many(n, () => g.u());
  },
  draw(s, w) {
    const L = labs('7.5'), { a, b, t, ua, ub } = s.m, p = new Plot({ w, h: 250, ml: 14, x: [-28, 38], y: [0, 1], mt: 44, mb: 48 }); p.clip(() => p.add(`<rect class="band blue" x="${p.sx(s.p.need).toFixed(1)}" y="${p.y1}" width="${(p.x1 - p.sx(s.p.need)).toFixed(1)}" height="${p.y0 - p.y1}"/>`)); p.axes({ xl: L('x'), yt: null, fx: neg }).v(0, 'truth').text(p.sx(0), p.y1 - 10, L('zero'), 'lab strong', 'end').text(p.x1, p.y1 - 26, L('need'), 'lab', 'end'); interval(p, .5, t.lo, t.hi, t.diff, 'orange', 8); p.dot(s.p.d, .16, 5, 'pt ink');
    return strips(w, 230, [a, b], [L('c'), L('t')], [ua, ub], { yl: L('y') }).svg(L('y')) + p.svg(L('x')) + legend(['orange', L('ki')], ['ink', L('kt')]);
  },
  read(s) { const { t } = s.m, L = labs('7.5'), sig = t.p < .05, big = t.hi >= s.p.need; return [['p', pfmt(t.p), 'ink'], ['diff', `${n1(t.diff)} (${iv(t.lo, t.hi, n1)})`, 'orange'], ['say', L(sig ? t.lo >= s.p.need ? 'v1' : big ? 'v2' : 'v3' : big ? 'v4' : 'v5')], ['pw', s.m.many ? pct(s.m.pw) : L('press')]]; },
  r: p => HEAD(44) + R(`patients <- tibble(group = rep(c("control", "treated"), each = ${p.n}),`, `                   pressure = c(rnorm(${p.n}, 140, 10), rnorm(${p.n}, ${140 - p.d}, 10)))`, '', 'result <- t.test(pressure ~ group, data = patients)', 'result$p.value', `result$conf.int     # does it contain ${p.need} mm Hg? Then you cannot rule out an effect that matters`, '', ...(p.d ? [`power.t.test(n = ${p.n}, delta = ${p.d}, sd = 10)$power`] : ['# without a true effect, 5% of the studies raise a false alarm']))
};
