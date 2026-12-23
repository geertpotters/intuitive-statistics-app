'use strict';
/* ---------- Module 16 ---------- */
/* the skewed population of the chapter: gamma with shape 2 and rate 0.3 */
const GAM = { d: x => x <= 0 ? 0 : .09 * x * Math.exp(-.3 * x), p: x => x <= 0 ? 0 : 1 - Math.exp(-.3 * x) * (1 + .3 * x), q: p => S.root(GAM.p, p, 0, 200) };
const STAT = { median: { f: S.median, v: GAM.q(.5), r: 'median(x)' }, mean: { f: S.mean, v: 2 / .3, r: 'mean(x)' }, sd: { f: S.sd, v: Math.SQRT2 / .3, r: 'sd(x)' }, iqr: { f: a => S.quantile(a, .75) - S.quantile(a, .25), v: GAM.q(.75) - GAM.q(.25), r: 'IQR(x)' } };
const midCI = a => a.length > 1 ? [S.quantile(a, .025), S.quantile(a, .975)] : null;
const histo = (w, h, data, x, L, xl, cls, extra) => { const bw = (x[1] - x[0]) / 40, c = bins(data, x[0], bw), top = Math.max(6, topOf(c)), p = new Plot({ w, h, x, y: [0, top * 1.12], mt: 36 }); p.axes({ xl, yl: L('count'), fx: neg }); p.clip(() => bars(p, c, x[0], bw, cls)); if (extra) extra(p, c, bw); return p; };
EXP['16.1'] = {
  params: { stat: { opts: ['median', 'mean', 'sd', 'iqr'], def: 'median' }, n: { vals: [5, 10, 25, 50, 100], def: 25 } }, acts: ['one', 'many', 'again'],
  run(act, s) {
    const m = s.m, { stat, n } = s.p, f = STAT[stat].f; if (act === 'one' || act === 'many') { many(act === 'one' ? 1 : 1000, () => { m.last = many(n, () => Math.floor(m.g.u() * n)); m.b.push(f(m.last.map(i => m.x[i]))); }); if (m.b.length > 20000) m.b = m.b.slice(-20000); return; }
    const g = S.rng(s.seed + 1600); s.m = { g, x: many(n, () => Math.round(g.gamma(2) / .3 * 10) / 10).sort((a, b) => a - b), b: [], last: null };
  },
  draw(s, w) {
    const L = labs('16.1'), { x, b, last } = s.m, { f, v } = STAT[s.p.stat], hi = Math.max(20, ...x) * 1.03, strip = (cnt, yl, c) => { const top = Math.max(3, ...cnt), p = new Plot({ w, h: 60 + 22 * Math.min(top, 7), x: [0, hi], y: [.4, top + .6], ml: 14, mt: 30, mb: 26 }); p.axes({ yt: null }).text(4, 16, yl, 'axl'); x.forEach((q, i) => { for (let k = 1; k <= cnt[i]; k++) p.dot(q, k, 5, 'pt ' + c); }); return p.svg(yl); };
    const cnt = x.map((_, i) => last ? last.filter(j => j === i).length : 0), sp = Math.max(...x) - x[0], r = s.p.stat === 'median' || s.p.stat === 'mean' ? [Math.max(0, f(x) - sp * .45), f(x) + sp * .45] : [0, Math.max(f(x) * 2, v * 1.6)], c = midCI(b);
    return strip(x.map(() => 1), L('mine'), 'blue') + (last ? strip(cnt, L('res'), 'orange') : `<div class="card"><p>${esc(L('start'))}</p></div>`) + histo(w, 260, b, r, L, L('s.' + s.p.stat), 'orange', p => { p.v(f(x), 'line ink'); if (b.length >= 100) c.forEach(q => p.v(hold(q, ...r), 'drop')); }).svg(L('s.' + s.p.stat)) + legend(['orange', L('kb')], ['line ink', L('ko')], ['drop', L('kc')]);
  },
  read(s) { const { x, b } = s.m, { f, v } = STAT[s.p.stat], c = b.length >= 100 ? midCI(b) : null; return [['obs', f2(f(x)), 'ink'], ['b', shownN(b.length)], ['se', c ? f2(S.sd(b)) : '…'], ['ci', c ? iv(...c) : '…', 'orange'], ['true', f2(v)]]; },
  r: (p, s) => HEAD(70) + R(`x <- ${s && s.m.x && p.n <= 25 ? vec(s.m.x) : `rgamma(${p.n}, shape = 2, rate = 0.3)`}     # your only sample`.replace(/(.{70}[^,]*,) /g, '$1\n       '), STAT[p.stat].r, '', 'boot <- tibble(value = replicate(2000, {', '  x <- sample(x, replace = TRUE)     # just as many values, with replacement', '  ' + STAT[p.stat].r, '}))', '', 'sd(boot$value)                        # standard error', 'quantile(boot$value, c(0.025, 0.975)) # 95% interval', '', 'ggplot(boot, aes(value)) +', '  geom_histogram(bins = 40)')
};
const shownN = n => String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0');

EXP['16.2'] = {
  params: { b: { min: 2, max: 16, step: 1, def: 8 }, shape: { opts: ['skew', 'normal'], def: 'skew' }, n: { vals: [4, 6, 10, 15, 25], def: 15 } }, acts: ['one', 'many', 'again'],
  run(act, s) {
    const m = s.m, { b, shape, n } = s.p; if (act === 'one' || act === 'many') { many(act === 'one' ? 1 : 1000, () => { m.sh = S.shuffle(many(2 * n, i => i), m.g); let a = 0; for (let i = 0; i < n; i++) a += m.all[m.sh[i]]; m.p.push((m.tot - 2 * a) / n); }); if (m.p.length > 20000) m.p = m.p.slice(-20000); return; }
    const g = S.rng(s.seed + 1610), mk = v => many(n, () => shape === 'skew' ? v * gexp(g) : v + 3 * g.norm()), A = mk(5), B = mk(b), all = [...A, ...B]; s.m = { g, A, B, all, tot: S.sum(all), d: S.mean(B) - S.mean(A), p: [], sh: null, t: S.welch(B, A), w: S.wilcox(A, B), u: many(2 * n, () => g.u()) };
  },
  ext: m => m.p.filter(v => Math.abs(v) >= Math.abs(m.d) - 1e-9).length,
  draw(s, w) {
    const L = labs('16.2'), { n } = s.p, m = s.m, [w1, w2] = halves(w), y = minmax(m.all), two = (ww, idx, title) => { const p = new Plot({ w: ww, h: 250, x: [.4, 2.6], y, mt: 36 }); p.axes({ yl: title, xt: [1, 2], fx: v => L(v === 1 ? 'a' : 'b'), fy: neg }); [0, 1].forEach(k => { const ix = idx.slice(k * n, k * n + n); ix.forEach(i => p.dot(k + 1 + (m.u[i] - .5) * .4, m.all[i], 5, 'pt ' + (i < n ? 'blue' : 'orange'))); const v = S.mean(ix.map(i => m.all[i])); p.path([[k + .68, v], [k + 1.32, v]], 'line ink'); }); return p.svg(title); };
    const sd = S.sd(m.all) * Math.sqrt(2 / n), r = Math.max(4.2 * sd, Math.abs(m.d) * 1.15), bw = r / 20, D = Math.abs(m.d), far = m.p.filter(v => Math.abs(v) >= D - 1e-9), near = m.p.filter(v => Math.abs(v) < D - 1e-9), cn = bins(near, -r, bw), cf = bins(far, -r, bw), all = {}; for (const c of [cn, cf]) for (const i in c) all[i] = (all[i] || 0) + c[i];
    const p = new Plot({ w, h: 270, x: [-r, r], y: [0, Math.max(6, topOf(all)) * 1.12], mt: 36 }); p.axes({ xl: L('dx'), yl: L('count'), fx: neg }); p.clip(() => { bars(p, cn, -r, bw, 'soft'); bars(p, cf, -r, bw, 'red', 1, cn); }); p.v(m.d, 'line ink').v(-m.d, 'drop');
    return wrap2(two(w1, many(2 * n, i => i), L('real')), m.sh ? two(w2, m.sh, L('shuf')) : `<div class="card"><p>${esc(L('start'))}</p></div>`) + p.svg(L('dx')) + legend(['line ink', L('ko')], ['red', L('kf')]);
  },
  read(s) { const m = s.m, k = EXP['16.2'].ext(m), N = m.p.length; return [['d', n2(m.d), 'ink'], ['k', shownN(N)], ['pp', N < 100 ? '…' : k ? (k / N).toFixed(3) : '< ' + (1 / N).toFixed(3), 'red'], ['pt', pfmt(m.t.p)], ['pw', pfmt(m.w.p)]]; },
  r: p => { const g = v => p.shape === 'skew' ? `rexp(${p.n}, 1 / ${v})` : `rnorm(${p.n}, ${v}, 3)`; return HEAD(71) + R(`a <- ${g(5)}`, `b <- ${g(p.b)}`, 'observed <- mean(b) - mean(a)', 'observed', '', 'values <- c(a, b)', 'shuffled <- tibble(difference = replicate(5000, {', '  new <- sample(values)              # the labels mean nothing', `  mean(new[${p.n + 1}:${2 * p.n}]) - mean(new[1:${p.n}])`, '}))', 'mean(abs(shuffled$difference) >= abs(observed))     # permutation p-value', '', 't.test(b, a)$p.value', 'wilcox.test(b, a)$p.value', '', 'ggplot(shuffled, aes(difference)) +', '  geom_histogram(bins = 40) +', '  geom_vline(xintercept = observed)'); }
};

const NCOV = [5, 8, 12, 20, 30, 50];
EXP['16.3'] = {
  params: { stat: { opts: ['mean', 'median'], def: 'mean' }, n: { vals: NCOV, def: 5 } }, acts: ['go', 'clear'],
  run(act, s) {
    const m = s.m, { stat, n } = s.p, { f, v } = STAT[stat]; if (!m.log || act === 'clear') { m.log = { mean: {}, median: {} }; m.g = S.rng(s.seed + 1620); m.last = null; m.at = ''; } if (m.at !== stat + n) { m.last = null; m.at = stat + n; } if (act !== 'go') return;
    const tot = m.log[stat][n] || (m.log[stat][n] = { n: 0, k: 0 }), g = m.g; m.last = many(100, () => { const x = many(n, () => g.gamma(2) / .3).sort((p, q) => p - q), b = new Float64Array(400), c = new Uint16Array(n); for (let i = 0; i < 400; i++) { let t = 0; if (stat === 'mean') { for (let j = 0; j < n; j++) t += x[Math.floor(g.u() * n)]; b[i] = t / n; } else { /* count how often each value is drawn, and walk to the middle */ c.fill(0); for (let j = 0; j < n; j++) c[Math.floor(g.u() * n)]++; const lo = (n + 1) >> 1, hi = (n >> 1) + 1; let k = 0, j = -1; while (k < lo) k += c[++j]; t = x[j]; while (k < hi) k += c[++j]; b[i] = (t + x[j]) / 2; } } b.sort(); const lo = S.quantile([...b], .025), hi = S.quantile([...b], .975); return [lo, hi, f(x), lo <= v && v <= hi]; }); m.last.forEach(r => { tot.n++; tot.k += r[3]; });
  },
  draw(s, w) {
    const L = labs('16.3'), { stat, n } = s.p, { log, last } = s.m, v = STAT[stat].v, [w1, w2] = halves(w), q = new Plot({ w: w2, h: 340, x: [2, 53], y: [.5, 1.01], mt: 36 }); q.axes({ xl: L('nx'), yl: L('cov'), xt: [5, 12, 20, 30, 50], yt: [.5, .6, .7, .8, .9, 1], fy: pcAxis }).hl(.95, 'truth');
    for (const [k, c] of [['median', 'blue'], ['mean', 'orange']]) { const o = NCOV.filter(i => log[k][i]).map(i => [i, Math.max(.5, log[k][i].k / log[k][i].n)]); q.path(o, 'line thin ' + c); o.forEach(r => q.dot(...r, k === stat && r[0] === n ? 8 : 5, 'pt ' + c)); }
    let a = `<div class="card"><p>${esc(L('start'))}</p></div>`; if (last) { const p = new Plot({ w: w1, h: 340, ml: 14, x: [0, 20], y: [0, 41], mt: 36 }); p.axes({ xl: L('x'), yt: null }).text(4, 18, L('last'), 'axl'); p.clip(() => last.slice(0, 40).forEach((r, i) => { p.path([[r[0], 40 - i], [r[1], 40 - i]], 'line ' + (r[3] ? 'soft' : 'red')).dot(r[2], 40 - i, 2.5, 'pt ' + (r[3] ? 'soft' : 'red')); })); p.v(v, 'truth'); a = p.svg(L('last')); }
    return wrap2(a, q.svg(L('cov'))) + legend(['orange', L('mean')], ['blue', L('median')], ['line red', L('miss')], ['line blue', L('true')]);
  },
  read(s) { const { stat, n } = s.p, c = s.m.log[stat][n], l = s.m.last; return [['cov', c ? pct(c.k / c.n) : '…', 'orange'], ['k', c ? String(c.n) : '0'], ['w', l ? f1(S.mean(l.map(r => r[1] - r[0]))) : '…'], ['true', f2(STAT[stat].v)]]; },
  r: p => HEAD(72) + R(p.stat === 'mean' ? 'truth <- 2 / 0.3                                   # the true mean' : 'truth <- qgamma(0.5, shape = 2, rate = 0.3)         # the true median', '', 'catches <- function(n) {', '  x <- rgamma(n, shape = 2, rate = 0.3)', `  boot <- replicate(500, ${p.stat}(sample(x, replace = TRUE)))`, '  between(truth, quantile(boot, 0.025), quantile(boot, 0.975))', '}', '', `mean(replicate(300, catches(${p.n})))     # should be close to 0.95`)
};

EXP['16.4'] = {
  params: { cut: { min: 0, max: 80, step: 5, def: 50 }, n: { vals: [10, 25, 100, 400], def: 25 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 1630), { cut, n } = s.p, c = cut / 100, x = many(n, () => GAM.q(c + (1 - c) * Math.min(.9999, g.u()))), b = many(1000, () => S.median(S.resample(x, g))); s.m = { x, ci: midCI(b), est: S.median(x), lim: c ? GAM.q(c) : 0, u: x.map(() => g.u()) }; },
  draw(s, w) {
    const L = labs('16.4'), { x, ci, est, lim, u } = s.m, v = STAT.median.v, p = new Plot({ w, h: 320, ml: 14, x: [0, 26], y: [-.05, .125], mt: 26 }); p.axes({ xl: L('x'), yt: null }); const area = (a, b, c) => { const o = many(81, i => { const q = a + (b - a) * i / 80; return [q, GAM.d(q)]; }); p.add(`<path class="area ${c}" d="M${p.sx(a).toFixed(1)} ${p.sy(0).toFixed(1)}L${o.map(q => p.sx(q[0]).toFixed(1) + ' ' + p.sy(q[1]).toFixed(1)).join('L')}L${p.sx(b).toFixed(1)} ${p.sy(0).toFixed(1)}Z"/>`); };
    if (lim > 0) area(0, lim, 'red'); area(lim, 26, 'orange soft'); p.fn(GAM.d, 'line ink'); p.clip(() => x.forEach((q, i) => p.dot(q, -.008 - u[i] * .034, s.p.n > 100 ? 2.5 : 4, 'pt orange'))); p.v(v, 'truth');
    return p.svg(L('pic')) + legend(['orange', L('in')], ...(lim ? [['red', L('out')]] : []), ['line blue', L('true')]) + intervals(w, L('ix'), v, [[L('ci', { n: s.p.n }), ...ci, est, v >= ci[0] && v <= ci[1] ? 'ink' : 'red']], { x: [2, 20] });
  },
  read(s) { const { ci, est } = s.m, v = STAT.median.v; return [['true', f1(v), 'blue'], ['est', f1(est), 'orange'], ['ci', iv(...ci, f1)], ['ok', labs('16.4')(v >= ci[0] && v <= ci[1] ? 'yes' : 'no'), 'ink']]; },
  r: p => HEAD(73) + R('population <- rgamma(20000, shape = 2, rate = 0.3)', 'median(population)                      # the truth', '', `# the ${p.cut}% smallest values never reach your sample`, `reachable <- population[population >= quantile(population, ${p.cut / 100})]`, `x <- sample(reachable, ${p.n})`, '', 'boot <- replicate(2000, median(sample(x, replace = TRUE)))', 'median(x)', 'quantile(boot, c(0.025, 0.975))         # narrow, tidy, and wrong')
};
