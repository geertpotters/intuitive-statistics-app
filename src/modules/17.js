'use strict';
/* ---------- Module 17 ---------- */
const GEN_A = [2, 3, 5, 6, 5, 3], ABC = ['A', 'B', 'C'], GCOL = ['blue', 'orange', 'ink'];
EXP['17.1'] = {
  params: { kind: { opts: ['level', 'shape'], def: 'level' }, up: { min: 0, max: 10, step: 0.5, def: 6 }, c: { vals: [-1, -0.75, -0.5, -0.25, 0.25, 0.5, 0.75, 1], def: -1 } }, acts: [],
  run(act, s) { const { kind, up, c } = s.p, G = [GEN_A, GEN_A.map(v => v + up), GEN_A.map(v => 4 + c * (v - 4))], d = (a, b) => kind === 'level' ? Math.sqrt(S.d2(a, b)) : 1 - S.cor(a, b), pr = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => [i, j, +d(G[i], G[j]).toFixed(6)]), low = Math.min(...pr.map(q => q[2])); s.m = { G, pr, low, best: pr.filter(q => q[2] < low + 1e-6) }; },
  draw(s, w) {
    const L = labs('17.1'), { G, pr, low } = s.m, p = new Plot({ w, h: 320, x: [.8, 6.4], y: [0, Math.max(9, ...G.flat()) * 1.06], mt: 36 }), dv = (i, j) => pr.find(q => q[0] === Math.min(i, j) && q[1] === Math.max(i, j))[2]; p.axes({ xl: L('x'), yl: L('y'), xt: [1, 2, 3, 4, 5, 6] });
    G.forEach((r, k) => { p.path(r.map((v, i) => [i + 1, v]), 'line ' + GCOL[k]); r.forEach((v, i) => p.dot(i + 1, v, 5, 'pt ' + GCOL[k])); }); const ys = G.map(r => p.sy(r[5]) + 5), o = [0, 1, 2].sort((a, b) => ys[a] - ys[b]); o.forEach((k, i) => { if (i && ys[k] - ys[o[i - 1]] < 16) ys[k] = ys[o[i - 1]] + 16; p.text(p.sx(6) + 10, ys[k], ABC[k], 'lab strong'); });
    return p.svg(L('y')) + table(['', ...ABC], ABC.map((n, i) => [n, ...ABC.map((_, j) => i === j ? '–' : { v: n2(dv(i, j)), c: dv(i, j) < low + 1e-6 ? 'on' : '' })]), L('cap.' + s.p.kind));
  },
  read: s => [['near', s.m.best.map(q => `${ABC[q[0]]} + ${ABC[q[1]]}`).join(', '), 'ink'], ...s.m.pr.map((q, i) => [['ab', 'ac', 'bc'][i], n2(q[2])])],
  r: p => R('library(tidyverse)', '', 'genes <- rbind(', `  A = ${vec(GEN_A)},`, `  B = ${vec(GEN_A.map(v => v + p.up))},`, `  C = ${vec(GEN_A.map(v => 4 + p.c * (v - 4)), 2)}`, ')', 'colnames(genes) <- 1:6                      # six time points', '', 'round(dist(genes), 2)                       # straight-line distance: levels', 'round(as.dist(1 - cor(t(genes))), 2)        # correlation distance: shapes', '', 'as_tibble(genes, rownames = "gene") |>', '  pivot_longer(-gene, names_to = "time", values_to = "expression") |>', '  ggplot(aes(time, expression, colour = gene, group = gene)) +', '  geom_line() +', '  geom_point()')
};

/* clouds to be grouped; iris is shown on its first two principal components */
const irisPC = () => { const P = S.pca(irisRows()); return P.score.map(r => [r[0], r[1]]); };
const CLOUD = {
  round: g => many(120, i => [[0, 0], [5, 1], [2, 5]][i % 3].map(v => v + .8 * g.norm())),
  iris: () => irisPC(),
  sizes: g => [...many(100, () => [2.2 * g.norm(), 2.2 * g.norm()]), ...many(12, () => [6.5 + .35 * g.norm(), 2 + .35 * g.norm()]), ...many(12, () => [6.5 + .35 * g.norm(), -2 + .35 * g.norm()])],
  long: g => many(120, i => [3.2 * g.norm(), (i % 3) * 2.6 + .35 * g.norm()])
};
const dotsBy = (w, h, X, grp, C, extra) => { const p = new Plot({ w, h, ml: 10, mr: 10, mt: 10, mb: 10, x: minmax([...X, ...(C || [])].map(r => r[0]), .06), y: minmax([...X, ...(C || [])].map(r => r[1]), .06) }); if (extra) extra(p); X.forEach((r, i) => p.dot(r[0], r[1], 4.5, 'pt ' + (grp[i] < 0 ? 'soft' : 'c' + grp[i]))); if (C) C.forEach((c, j) => { p.dot(c[0], c[1], 12, 'pt c' + j); p.dot(c[0], c[1], 4.5, 'pt hollow'); }); return p; };
EXP['17.2'] = {
  params: { data: { opts: ['round', 'iris', 'sizes', 'long'], def: 'iris' }, k: { min: 2, max: 6, step: 1, def: 3 } }, acts: ['step', 'run', 'start'],
  run(act, s) {
    if (act === 'init') { const g = S.rng(s.seed + 1720), X = CLOUD[s.p.data](g); s.m = { X, g, tot: 0, log: [] }; act = 'start'; }
    const m = s.m, step = () => { if (m.done) return; if (m.turn === 'assign') { const n = S.nearest(m.X, m.C), ch = n.filter((v, i) => v !== m.grp[i]).length; m.grp = n; m.n++; if (!ch) { m.done = true; m.log.push(S.within(m.X, m.grp, m.C)); } else m.turn = 'move'; } else { m.C = S.centres(m.X, m.grp, m.C); m.turn = 'assign'; } };
    if (act === 'start') Object.assign(m, { C: S.drawCentres(m.X, s.p.k, m.g), grp: m.X.map(() => -1), turn: 'assign', n: 0, done: false }); else if (act === 'step') step(); else { if (m.done) this.run('start', s); while (!m.done) step(); }
  },
  draw(s, w) { const L = labs('17.2'), m = s.m; return dotsBy(w, Math.min(420, Math.round(w * .85)), m.X, m.grp, m.C, p => { if (m.grp[0] >= 0) m.X.forEach((r, i) => dash(p, r[0], r[1], ...m.C[m.grp[i]], 'link')); }).svg(L('pic')) + `<p class="legend">${esc(L(m.done ? 'done' : m.n ? m.turn : 'begin'))}</p>`; },
  read(s) { const m = s.m, has = m.grp[0] >= 0; return [['n', String(m.n)], ['size', has ? many(s.p.k, j => m.grp.filter(v => v === j).length).sort((a, b) => b - a).join(', ') : '…'], ['w', has ? f1(S.within(m.X, m.grp, m.C)) : '…', 'orange'], ['log', m.log.length ? `${f1(Math.min(...m.log))} (${m.log.length})` : '…', 'ink']]; },
  r: p => (p.data === 'iris' ? R('library(tidyverse)', 'set.seed(75)', '', 'measured <- iris |>', '  select(where(is.numeric)) |>', '  scale()                                  # four measurements, no species') : HEAD(75) + R(...{ round: ['measured <- tibble(x = rep(c(0, 5, 2), 40) + rnorm(120, sd = 0.8),', '                   y = rep(c(0, 1, 5), 40) + rnorm(120, sd = 0.8))'], sizes: ['measured <- tibble(x = c(rnorm(100, sd = 2.2), rnorm(24, 6.5, 0.35)),', '                   y = c(rnorm(100, sd = 2.2), rnorm(12, 2, 0.35), rnorm(12, -2, 0.35)))'], long: ['measured <- tibble(x = rnorm(120, sd = 3.2),', '                   y = rep(c(0, 2.6, 5.2), 40) + rnorm(120, sd = 0.35))'] }[p.data])) + '\n\n' + R(`groups <- kmeans(measured, centers = ${p.k}, nstart = 25)     # the best of 25 starts`, 'groups$size', 'groups$tot.withinss', ...(p.data === 'iris' ? ['table(groups$cluster, iris$Species)      # only now look at the species'] : ['', 'ggplot(measured, aes(x, y, colour = factor(groups$cluster))) +', '  geom_point()']))
};

/* fifteen isolates of three strains, and their inhibition zones for six antibiotics (mm) */
const ZONES = [[24, 22, 26, 20, 18, 25], [12, 21, 25, 8, 17, 24], [11, 10, 14, 9, 18, 12]], STRAIN = [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 2, 2, 2, 2], LINK = { ward: 'ward.D2', complete: 'complete', average: 'average', single: 'single' };
EXP['17.3'] = {
  params: { k: { min: 1, max: 6, step: 1, def: 3 }, sd: { min: 0.5, max: 8, step: 0.5, def: 1.5 }, link: { opts: ['ward', 'complete', 'average', 'single'], def: 'ward' } }, acts: ['flip', 'again'],
  run(act, s) {
    if (act !== 'flip') { const g = S.rng(s.seed + 1730), Z = STRAIN.map(t => ZONES[t].map(v => v + s.p.sd * g.norm())), H = S.hclust(Z, s.p.link); Object.assign(s.m, { H, g2: s.m.g2 || S.rng(99), fl: H.map(() => false) }); } else s.m.fl = s.m.H.map(() => s.m.g2.u() < .5);
    const { H, fl } = s.m, n = 15, leaves = i => i < n ? [i] : (fl[i - n] ? [H[i - n].b, H[i - n].a] : [H[i - n].a, H[i - n].b]).flatMap(leaves); s.m.order = leaves(2 * n - 2); s.m.grp = S.cutree(H, s.p.k); let b = 0, at = 1; for (let k = 2; k <= 6; k++) { const v = H[n - k].h - H[n - k - 1].h; if (v > b) { b = v; at = k; } } s.m.jump = [at, b];
  },
  draw(s, w) {
    const L = labs('17.3'), { H, order, grp } = s.m, { k } = s.p, n = 15, top = H[n - 2].h, p = new Plot({ w, h: 380, x: [-.7, n - .3], y: [0, top * 1.06], mt: 36, mb: 62 }), at = {}, col = {}; p.axes({ yl: L('y'), xt: [] });
    order.forEach((l, i) => { at[l] = [i, 0]; col[l] = grp[l]; }); const cut = k === 1 ? top * 1.04 : (H[n - k].h + H[n - k - 1].h) / 2;
    H.forEach((m, i) => { const a = at[m.a], b = at[m.b], own = m.h < cut; at[n + i] = [(a[0] + b[0]) / 2, m.h]; col[n + i] = own ? col[m.a] : -1; for (const [q, c] of [[a, col[m.a]], [b, col[m.b]]]) p.path([[q[0], q[1]], [q[0], m.h]], c < 0 ? 'line thin' : 'line lc' + c); p.path([[a[0], m.h], [b[0], m.h]], own ? 'line lc' + col[m.a] : 'line thin'); });
    p.hl(cut, 'drop'); order.forEach((l, i) => { p.text(p.sx(i), p.y0 + 18, String(l + 1), 'tick', 'middle'); p.text(p.sx(i), p.y0 + 36, ABC[STRAIN[l]], 'lab strong', 'middle'); }); p.text(p.x0, p.y0 + 56, L('low'), 'axl'); return p.svg(L('y')) + legend(['drop', L('cut')]);
  },
  read(s) { const { grp, jump } = s.m, k = s.p.k; return [['size', many(k, j => grp.filter(v => v === j).length).sort((a, b) => b - a).join(', '), 'ink'], ['jump', String(jump[0])], ['ok', f2(S.rand(grp, STRAIN)), 'orange']]; },
  r: p => R('set.seed(76)', 'typical <- rbind(                          # zones (mm) of three strains', ...ZONES.map((z, i) => `  ${vec(z)}${i < 2 ? ',' : ''}`), ')', 'strain <- rep(1:3, times = c(6, 5, 4))', `zones <- typical[strain, ] + rnorm(15 * 6, sd = ${p.sd})`, 'rownames(zones) <- paste("isolate", 1:15)', '', `tree <- hclust(dist(zones), method = "${LINK[p.link]}")`, 'plot(tree, xlab = "", sub = "")', ...(p.k > 1 ? [`rect.hclust(tree, k = ${p.k}, border = "steelblue")`] : []), '', `table(cutree(tree, k = ${p.k}), strain)`)
};

const ringOf = (k, sep) => k === 1 ? [[0, 0]] : k === 2 ? [[-sep / 2, 0], [sep / 2, 0]] : many(k, i => { const r = sep / 2 / Math.sin(Math.PI / k), a = 2 * Math.PI * i / k + .5; return [r * Math.cos(a), r * Math.sin(a)]; });
EXP['17.4'] = {
  params: { t: { min: 1, max: 5, step: 1, def: 3 }, sep: { min: 0, max: 8, step: 0.5, def: 5 }, k: { min: 2, max: 6, step: 1, def: 3 } }, acts: ['again'],
  run(act, s) { const key = [s.p.t, s.p.sep, s.seed].join(); if (s.m.key !== key) { const g = S.rng(s.seed + 1740), c = ringOf(s.p.t, s.p.sep), X = many(90, i => c[i % s.p.t].map(v => v + g.norm())), D = S.distances(X), fit = many(5, i => S.kmeans(X, i + 2, g, 10)); s.m = { key, X, fit, sil: fit.map(f => S.mean(S.silhouette(D, f.grp))), gap: S.gap(X, 6, g, 25, 4) }; } },
  draw(s, w) {
    const L = labs('17.4'), { X, fit, sil, gap } = s.m, [w1, w2] = halves(w), k = s.p.k, f = fit[k - 2], bs = sil.indexOf(Math.max(...sil)) + 2, a = new Plot({ w: w2, h: 190, x: [.6, 6.4], y: [0, 1], mt: 36 }), y = minmax([...gap.gap.map((v, i) => v + gap.se[i]), ...gap.gap.map((v, i) => v - gap.se[i])], .08), b = new Plot({ w: w2, h: 210, x: [.6, 6.4], y, mt: 36 });
    a.axes({ yl: L('sil'), xt: [1, 2, 3, 4, 5, 6], yt: [0, .5, 1] }).path(sil.map((v, i) => [i + 2, Math.max(0, v)]), 'line thin'); sil.forEach((v, i) => a.dot(i + 2, Math.max(0, v), i + 2 === bs ? 8 : 5, 'pt ' + (i + 2 === bs ? 'orange' : 'ink'))); a.text(a.sx(1), a.sy(.06), '?', 'lab strong', 'middle');
    b.axes({ xl: L('k'), yl: L('gap'), xt: [1, 2, 3, 4, 5, 6], fy: neg }).path(gap.gap.map((v, i) => [i + 1, v]), 'line thin'); gap.gap.forEach((v, i) => { b.path([[i + 1, v - gap.se[i]], [i + 1, v + gap.se[i]]], 'line thin'); b.dot(i + 1, v, i + 1 === gap.k ? 8 : 5, 'pt ' + (i + 1 === gap.k ? 'orange' : 'ink')); });
    return wrap2(dotsBy(w1, 390, X, f.grp, f.C).svg(L('pic')), `<div>${a.svg(L('sil'))}${b.svg(L('gap'))}</div>`) + legend(['orange', L('best')]);
  },
  read(s) { const { sil, gap } = s.m; return [['true', String(s.p.sep ? s.p.t : 1), 'blue'], ['sil', String(sil.indexOf(Math.max(...sil)) + 2), 'orange'], ['gap', String(gap.k), 'orange'], ['own', f2(sil[s.p.k - 2])]]; },
  r: p => HEAD(77) + R('library(cluster)', '', `true <- ${p.t}                                 # number of real groups`, `angle <- 2 * pi * (1:90 %% true) / true`, `radius <- ${p.t === 1 ? 0 : `${p.sep} / (2 * sin(pi / true))`}`, 'measured <- cbind(radius * cos(angle), radius * sin(angle)) + rnorm(180)', '', '# silhouette: 2 groups or more', 'map_dbl(2:6, \\(k) {', '  groups <- kmeans(measured, k, nstart = 25)$cluster', '  mean(silhouette(groups, dist(measured))[, "sil_width"])', '})', '', '# gap statistic: 1 group is possible as well', 'gap <- clusGap(measured, kmeans, K.max = 6, B = 100, nstart = 25)', 'maxSE(gap$Tab[, "gap"], gap$Tab[, "SE.sim"])', '', 'plot(measured, col = kmeans(measured, ' + p.k + ', nstart = 25)$cluster, asp = 1)')
};

EXP['17.5'] = {
  params: { data: { opts: ['iris', 'cloud'], def: 'iris' }, k: { min: 2, max: 6, step: 1, def: 2 } }, acts: ['one', 'many', 'again'],
  run(act, s) {
    if (act === 'init' || act === 'again') { const g = S.rng(s.seed + 1750), X = s.p.data === 'iris' ? (() => { const M = irisRows(), c = S.range(4).map(j => M.map(r => r[j])), m = c.map(S.mean), d = c.map(S.sd); return M.map(r => r.map((v, j) => (v - m[j]) / d[j])); })() : many(150, () => many(4, () => g.norm())); s.m = { g, X, P: S.pca(X, false).score.map(r => [r[0], r[1]]), a: [], last: null }; act = 'one'; }
    const m = s.m, n = 150, k = s.p.k; many(act === 'one' ? 1 : 50, () => { const [A, B] = [0, 1].map(() => { const ix = S.shuffle(S.range(n), m.g).slice(0, 120), f = S.kmeans(ix.map(i => m.X[i]), k, m.g, 6), o = new Array(n).fill(-1); ix.forEach((i, j) => { o[i] = f.grp[j]; }); return o; }), both = S.range(n).filter(i => A[i] >= 0 && B[i] >= 0); m.a.push(S.rand(both.map(i => A[i]), both.map(i => B[i]))); m.last = [A, B, both]; });
    /* the same colours on both sides, as far as possible */
    const [A, B, both] = m.last, map = {}, left = new Set(S.range(k)); const cnt = []; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) cnt.push([i, j, both.filter(q => A[q] === i && B[q] === j).length]); cnt.sort((x, y) => y[2] - x[2]).forEach(([i, j]) => { if (map[j] === undefined && left.has(i)) { map[j] = i; left.delete(i); } }); m.last = [A, B.map(v => v < 0 ? -1 : map[v]), both]; if (m.a.length > 5000) m.a = m.a.slice(-5000);
  },
  draw(s, w) {
    const L = labs('17.5'), m = s.m, h2 = w > 640 ? (w - 16) / 2 : (w - 12) / 2, one = (o, t) => { const p = new Plot({ w: Math.floor(h2), h: w > 640 ? 280 : 190, ml: 6, mr: 6, mt: 30, mb: 6, x: minmax(m.P.map(r => r[0])), y: minmax(m.P.map(r => r[1])) }); p.text(6, 16, t, 'lab strong'); m.P.forEach((r, i) => p.dot(r[0], r[1], w > 640 ? 4.5 : 3.2, o[i] < 0 ? 'pt empty' : 'pt c' + o[i])); return p.svg(t); };
    const c = bins(m.a.map(v => hold(v, -.099, .9999)), -.1, .05), q = new Plot({ w, h: 190, x: [-.1, 1.02], y: [0, Math.max(4, topOf(c)) * 1.1], mt: 36 }); q.axes({ xl: L('x'), yl: L('n'), xt: [0, .25, .5, .75, 1] }); bars(q, c, -.1, .05, 'soft'); q.v(S.mean(m.a), 'cur'); return wrap2(one(m.last[0], L('a')), one(m.last[1], L('b'))) + q.svg(L('x')) + legend(['empty', L('out')], ['line orange', L('mean')]);
  },
  read: s => [['last', n2(s.m.a[s.m.a.length - 1])], ['mean', n2(S.mean(s.m.a)), 'orange'], ['n', String(s.m.a.length)], ['real', labs('17.5')('real.' + s.p.data), 'ink']],
  r: p => R('library(tidyverse)', 'library(mclust)                             # for adjustedRandIndex()', 'set.seed(79)', '', p.data === 'iris' ? 'measured <- scale(iris[, 1:4])' : 'measured <- matrix(rnorm(150 * 4), ncol = 4)     # no groups at all', '', 'one_check <- function(k) {', '  s1 <- sample(150, 120)', '  s2 <- sample(150, 120)', '  g1 <- kmeans(measured[s1, ], k, nstart = 10)$cluster', '  g2 <- kmeans(measured[s2, ], k, nstart = 10)$cluster', '  both <- intersect(s1, s2)', '  adjustedRandIndex(g1[match(both, s1)], g2[match(both, s2)])', '}', '', `mean(replicate(100, one_check(${p.k})))`)
};

EXP['17.6'] = {
  params: { test: { opts: ['same', 'other'], def: 'same' }, d: { min: 0, max: 2, step: 0.25, def: 0 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 1760), { test, d } = s.p, N = 200, X = many(N, i => many(50, j => g.norm() + (j % 5 === 0 && i % 2 ? d : 0))), f = S.kmeans(test === 'same' ? X : X.map(r => r.slice(0, 25)), 2, g, 10), use = S.range(50).filter(j => test === 'same' || j > 24), p = use.map(j => S.welch(X.filter((_, i) => !f.grp[i]).map(r => r[j]), X.filter((_, i) => f.grp[i]).map(r => r[j])).p), q = S.bh(p), b = p.indexOf(Math.min(...p)); s.m = { X, grp: f.grp, use, p, hit: q.map(v => v < .05), b, u: many(N, () => g.u()) };
  },
  draw(s, w) {
    const L = labs('17.6'), { X, grp, use, p, hit, b, u } = s.m, [w1, w2] = halves(w), ly = p.map(v => -Math.log10(Math.max(1e-300, v))), P = new Plot({ w: w1, h: 320, x: [-1, 51], y: [0, Math.max(4, ...ly) * 1.08], mt: 36 }); P.axes({ xl: L('gene'), yl: L('p'), xt: [1, 10, 20, 30, 40, 50] });
    if (s.p.test === 'other') P.add(`<rect class="cell" x="${P.sx(.3).toFixed(1)}" y="${P.y1}" width="${(P.sx(25.5) - P.sx(.3)).toFixed(1)}" height="${P.y0 - P.y1}"/>`).text(P.sx(13), (P.y0 + P.y1) / 2, L('made'), 'lab', 'middle'); P.hl(-Math.log10(.05), 'drop'); use.forEach((j, i) => P.dot(j + 1, ly[i], 5, 'pt ' + (hit[i] ? 'red' : 'soft'), `${L('gene')} ${j + 1}, ${psay(p[i])}`));
    const v = X.map(r => r[use[b]]), q = new Plot({ w: w2, h: 320, x: [.4, 2.6], y: minmax(v), mt: 36 }); q.axes({ yl: L('best', { j: use[b] + 1 }), xt: [1, 2], fx: k => L('g', { k }), fy: neg }); v.forEach((y, i) => q.dot(grp[i] + 1 + (u[i] - .5) * .5, y, 3.5, 'pt ' + (grp[i] ? 'orange' : 'blue'))); [0, 1].forEach(k => { const m = S.mean(v.filter((_, i) => grp[i] === k)); q.path([[k + .65, m], [k + 1.35, m]], 'line ink'); }); return wrap2(P.svg(L('p')), q.svg(L('best', { j: use[b] + 1 }))) + legend(['red', L('hit')], ['soft', L('not')], ['drop', 'p = 0.05']);
  },
  read(s) { const { hit, p, use } = s.m; return [['hit', String(hit.filter(Boolean).length), 'orange'], ['min', p[s.m.b] < 1e-4 ? '< 0.0001' : p[s.m.b].toFixed(4)], ['true', String(s.p.d ? use.filter(j => j % 5 === 0).length : 0), 'blue'], ['n', String(use.length)]]; },
  r: p => R('library(tidyverse)', 'set.seed(83)', '', '# 200 cells, 50 genes', 'cells <- matrix(rnorm(200 * 50), nrow = 200)', ...(p.d ? [`cells[101:200, seq(1, 50, by = 5)] <- cells[101:200, seq(1, 50, by = 5)] + ${p.d}   # two real types`] : ['# no structure at all']), '', p.test === 'same' ? 'groups <- kmeans(cells, centers = 2, nstart = 25)$cluster' : 'groups <- kmeans(cells[, 1:25], centers = 2, nstart = 25)$cluster     # made with genes 1-25', `p <- apply(${p.test === 'same' ? 'cells' : 'cells[, 26:50]'}, 2, \\(gene) t.test(gene ~ groups)$p.value)${p.test === 'same' ? '' : '     # tested on genes 26-50'}`, '', 'sum(p.adjust(p, method = "BH") < 0.05)      # "marker genes"', 'min(p)')
};
