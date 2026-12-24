'use strict';
/* ---------- Module 5 ---------- */
/* the tree: each question has answers that lead to the next question, or to a test (in capitals) */
const TREE = {
  q: ['compare', 'relate', 'assoc'], groups: ['two', 'more'], pair: ['sep', 'same'], shape2: ['normal', 'skew'], shape3: ['normal', 'skew'], shapeP: ['normal', 'skew'], aim: ['strength', 'predict'], line: ['straight', 'bent'], cells: ['big', 'small'], unit: ['yes', 'no'],
  go: { q: { compare: 'groups', relate: 'aim', assoc: 'cells' }, groups: { two: 'pair', more: 'shape3' }, pair: { sep: 'shape2', same: 'shapeP' }, shape2: { normal: 'T', skew: 'MW' }, shape3: { normal: 'ANOVA', skew: 'KW' }, shapeP: { normal: 'PT', skew: 'PW' }, aim: { strength: 'line', predict: 'REG' }, line: { straight: 'PEARSON', bent: 'SPEARMAN' }, cells: { big: 'CHI', small: 'FISHER' } }
};
const CASES = { fert: 'T', hearts: 'PT', sites: 'KW', light: 'ANOVA', mass: 'REG', flowers: 'CHI', rare: 'FISHER', parasites: 'MW', depth: 'SPEARMAN' };
const TESTR = {
  T: ['plants <- tibble(group = rep(c("control", "fertilizer"), each = 15),', '                 height = c(rnorm(15, 12, 3), rnorm(15, 15, 3)))', 't.test(height ~ group, data = plants)'],
  PT: ['plants <- tibble(before = rnorm(15, 12, 3), after = before + rnorm(15, 1, 1))', 't.test(plants$after, plants$before, paired = TRUE)'],
  PW: ['plants <- tibble(before = rexp(15, 1 / 5), after = before + rexp(15, 1 / 2))', 'wilcox.test(plants$after, plants$before, paired = TRUE)'],
  MW: ['fish <- tibble(lake = rep(c("a", "b"), each = 15),', '               parasites = c(rexp(15, 1 / 5), rexp(15, 1 / 9)))', 'wilcox.test(parasites ~ lake, data = fish)'],
  ANOVA: ['plants <- tibble(light = rep(c("low", "medium", "high"), each = 20),', '                 growth = c(rnorm(20, 8, 2), rnorm(20, 11, 2), rnorm(20, 12, 2)))', 'model <- aov(growth ~ light, data = plants)', 'summary(model)', 'TukeyHSD(model)'],
  KW: ['traps <- tibble(site = rep(c("a", "b", "c"), each = 12),', '                count = c(rexp(12, 1 / 4), rexp(12, 1 / 9), rexp(12, 1 / 6)))', 'kruskal.test(count ~ site, data = traps)', 'pairwise.wilcox.test(traps$count, traps$site, p.adjust.method = "BH")'],
  PEARSON: ['fish <- tibble(length = rnorm(30, 25, 5), weight = 20 * length + rnorm(30, sd = 60))', 'cor.test(~ length + weight, data = fish)'],
  SPEARMAN: ['lake <- tibble(depth = runif(30, 1, 40), light = exp(-depth / 8 + rnorm(30, sd = 0.3)))', 'cor.test(~ depth + light, data = lake, method = "spearman")'],
  REG: ['fish <- tibble(length = runif(60, 15, 35), eggs = -50 + 15 * length + rnorm(60, sd = 40))', 'summary(lm(eggs ~ length, data = fish))'],
  CHI: ['flowers <- matrix(c(30, 10, 15, 25), nrow = 2, byrow = TRUE,', '                  dimnames = list(habitat = c("sunny", "shady"), colour = c("purple", "white")))', 'chisq.test(flowers)'],
  FISHER: ['flowers <- matrix(c(7, 1, 2, 6), nrow = 2, byrow = TRUE)', 'chisq.test(flowers)$expected   # below 5, so', 'fisher.test(flowers)']
};
EXP['5.1'] = {
  params: {}, acts: ['study', 'clear'],
  run(act, s) { if (act === 'init') s.m = { ans: {}, k: -1 }; if (act === 'clear') s.m = { ans: {}, k: -1 }; if (act === 'study') s.m = { ans: {}, k: (s.m.k + 1) % Object.keys(CASES).length }; },
  walk(s) { const o = []; let at = 'q'; while (TREE.go[at]) { o.push(at); const a = s.m.ans[at]; if (!a) return { o, leaf: null }; at = TREE.go[at][a]; } return { o, leaf: at }; },
  draw(s) {
    const X = k => T('exp.5.1.lab.' + k), { o, leaf } = EXP['5.1'].walk(s), c = s.m.k >= 0 ? Object.keys(CASES)[s.m.k] : null; let h = c ? `<div class="card"><p>${esc(X('case.' + c))}</p></div>` : '';
    h += '<ol class="tree">' + o.map(q => `<li><p>${esc(X('ask.' + q))}</p><div class="opts">${TREE[q].map(a => pick(q + ':' + a, X(`say.${q}.${a}`), s.m.ans[q] === a)).join('')}</div></li>`).join('') + '</ol>';
    if (leaf) h += `<div class="card leaf"><p><b>${esc(X('test.' + leaf))}</b></p><p>${esc(X('note.' + leaf))}</p>${c ? `<p class="${leaf === CASES[c] ? 'good' : 'bad'}">${esc(X(leaf === CASES[c] ? 'hit' : 'miss'))}</p>` : ''}</div>`; return h;
  },
  pick(s, v) { const [q, a] = v.split(':'), { o } = EXP['5.1'].walk(s), i = o.indexOf(q); o.slice(i).forEach(k => delete s.m.ans[k]); s.m.ans[q] = a; },
  read(s) { const { leaf, o } = EXP['5.1'].walk(s), X = k => T('exp.5.1.lab.' + k); return [['steps', String(o.filter(q => s.m.ans[q]).length)], ['test', leaf ? X('test.' + leaf) : '…', 'ink']]; },
  r(p, s) { const { leaf } = EXP['5.1'].walk(s); return leaf ? HEAD(12) + R(...TESTR[leaf]) : '# ' + T('exp.5.1.lab.first'); }
};

const LIGHT3 = ['low', 'medium', 'high'], TRI = ['blue', 'orange', 'ink'];
/* groups next to each other, one dot per value, with the mean or the median */
const strips = (w, h, gs, names, u, { yl, y, mid = S.mean, tag, mt = 36, r = 4.5, cls = TRI } = {}) => {
  const p = new Plot({ w, h, x: [.4, gs.length + .6], y: y || minmax(gs.flat()), mt }); p.axes({ xl: '', yl, xt: gs.map((_, i) => i + 1), fx: v => names[v - 1], fy: neg });
  gs.forEach((g, i) => { g.forEach((v, j) => p.dot(i + 1 + (u[i][j] - .5) * .42, v, r, 'pt ' + cls[i % cls.length], tag && tag(i, j))); if (g.length) p.path([[i + .68, mid(g)], [i + 1.32, mid(g)]], 'line ink'); }); return p;
};
const TK = STORY.trio.k, KM = d => ({ min: 4 * TK, max: 16 * TK, step: TK / 2, def: d * TK });
EXP['5.2'] = {
  params: { a: KM(8), b: KM(11), c: KM(12), sd: { min: TK / 2, max: 6 * TK, step: TK / 2, def: 2 * TK }, n: { vals: [3, 5, 10, 20, 40, 80], def: 20 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 510), { a, b, c, sd, n } = s.p; s.m.d = [a, b, c].map(m => many(n, () => m + sd * g.norm())); s.m.u = s.m.d.map(d => d.map(() => g.u())); s.m.f = S.anova1(s.m.d); s.m.t = S.tukey(s.m.d); },
  draw(s, w) {
    const L = labs('5.2'), nm = LIGHT3.map(k => L(k)), [w1, w2] = halves(w), a = strips(w1, 320, s.m.d, nm, s.m.u, { yl: L('y') }), all = s.m.t.flatMap(t => [t.lo, t.hi, 0]), p = new Plot({ w: w2, h: 320, x: minmax(all, .08), y: [0, 3], ml: 14, mt: 36 });
    p.axes({ xl: L('dx'), yt: null, fx: neg }).v(0, 'truth'); s.m.t.forEach((t, i) => { const y = 2.35 - i; interval(p, y, t.lo, t.hi, t.d, t.p < .05 ? 'orange' : 'ink'); p.text(p.x0 + 2, p.sy(y) - 16, `${nm[t.j]} − ${nm[t.i]}: ${psay(t.p)}`, 'lab strong bg'); });
    return wrap2(a.svg(L('y')), p.svg(L('dx'))) + legend(['line orange', L('sig')], ['line ink', L('ns')]);
  },
  read: s => [['f', f2(s.m.f.F), 'ink'], ['p', pfmt(s.m.f.p)], ...s.m.t.map((t, i) => [['ba', 'ca', 'cb'][i], `${n1(t.d)} ${STORY.trio.unit} (${iv(t.lo, t.hi, n1)})`])],
  r: p => HEAD(12) + R(`plants <- tibble(light = rep(c("low", "medium", "high"), each = ${p.n}),`, `                 growth = c(rnorm(${p.n}, ${p.a}, ${p.sd}), rnorm(${p.n}, ${p.b}, ${p.sd}), rnorm(${p.n}, ${p.c}, ${p.sd}))) |>`, '  mutate(light = fct_inorder(light))', '', 'model <- aov(growth ~ light, data = plants)', 'summary(model)      # is there a difference somewhere?', 'TukeyHSD(model)     # where is it?', '', 'ggplot(plants, aes(light, growth)) +', '  geom_jitter(width = 0.15) +', '  labs(x = "Light", y = "Growth (cm)")')
};

EXP['5.3'] = {
  params: { k: { opts: ['two', 'three'], def: 'two' }, shape: { opts: ['skew', 'normal'], def: 'skew' }, n: { vals: [5, 8, 12, 15, 25, 40], def: 15 }, out: { opts: ['no', 'yes'], def: 'no' } }, acts: ['again', 'many'],
  gen(s, g, out) { const { shape, n, k } = s.p, d = (k === 'two' ? [5, 9] : [5, 9, 6]).map(m => many(n, () => shape === 'skew' ? m * gexp(g) : m + 4 * g.norm())); if (out) d[0][0] = 100; return d; },
  test: d => { const two = d.length === 2; return two ? [S.welch(...d).p, S.wilcox(...d).p] : [S.anova1(d).p, S.kruskal(d).p]; },
  run(act, s) {
    const E = EXP['5.3'], out = s.p.out === 'yes'; if (act === 'many') { const g = S.rng(s.seed + 9530), k = [0, 0]; for (let i = 0; i < 500; i++) E.test(E.gen(s, g, out)).forEach((p, j) => { if (p < .05) k[j]++; }); s.m.many = k.map(v => v / 500); return; }
    if (act === 'init') s.m.many = null; const g = S.rng(s.seed + 530), d = E.gen(s, g, out), rk = S.ranks(d.flat()); s.m.d = d; s.m.u = d.map(x => x.map(() => g.u())); let at = 0; s.m.rk = d.map(x => rk.slice(at, at += x.length)); s.m.p = E.test(d);
    if (d.length === 3) s.m.pw = S.bh([[0, 1], [0, 2], [1, 2]].map(([i, j]) => S.wilcox(d[i], d[j]).p));
  },
  draw(s, w) { const L = labs('5.3'), [w1, w2] = halves(w), nm = ['a', 'b', 'c'].map(k => L(k)); return wrap2(strips(w1, 310, s.m.d, nm, s.m.u, { yl: L('y') }).svg(L('y')), strips(w2, 310, s.m.rk, nm, s.m.u, { yl: L('rank') }).svg(L('rank'))) + `<p class="legend">${esc(L('line'))}</p>`; },
  read(s) { const two = s.m.d.length === 2, L = labs('5.3'), m = s.m.many; return [[two ? 't' : 'f', pfmt(s.m.p[0]), 'blue'], [two ? 'w' : 'kw', pfmt(s.m.p[1]), 'orange'], ...(two ? [] : [['pw', s.m.pw.map((v, i) => `${['A–B', 'A–C', 'B–C'][i]} ${pfmt(v)}`).join(', ')]]), ['many', m ? `${pct(m[0])} / ${pct(m[1])}` : L('press')]]; },
  r(p) {
    const two = p.k === 'two', ms = two ? [5, 9] : [5, 9, 6], gen = m => p.shape === 'skew' ? `rexp(n, 1 / ${m})` : `rnorm(n, ${m}, 4)`;
    return HEAD(two ? 13 : 14) + R(`n <- ${p.n}`, `traps <- tibble(site = rep(c(${ms.map((_, i) => `"${'ABC'[i]}"`).join(', ')}), each = n),`, `                count = c(${ms.map(gen).join(', ')}))`, ...(p.out === 'yes' ? ['traps$count[1] <- 100   # one extreme value'] : []), '',
      ...(two ? ['t.test(count ~ site, data = traps)        # uses the values', 'wilcox.test(count ~ site, data = traps)   # uses the ranks'] : ['summary(aov(count ~ site, data = traps))   # uses the values', 'kruskal.test(count ~ site, data = traps)   # uses the ranks', 'pairwise.wilcox.test(traps$count, traps$site, p.adjust.method = "BH")']), '', 'traps |>', '  mutate(rank = rank(count)) |>', '  ggplot(aes(site, rank)) +', '  geom_jitter(width = 0.1, height = 0)');
  }
};

EXP['5.4'] = {
  params: { a: { min: 0, max: 60, step: 1, def: 30 }, b: { min: 0, max: 60, step: 1, def: 10 }, c: { min: 0, max: 60, step: 1, def: 15 }, d: { min: 0, max: 60, step: 1, def: 25 } }, acts: [],
  run(act, s) { const { a, b, c, d } = s.p, t = [[a, b], [c, d]]; s.m.ok = a + b > 0 && c + d > 0 && a + c > 0 && b + d > 0; s.m.t = t; if (s.m.ok) { s.m.x = S.chisq2(t); s.m.f = S.fisher2(t); } },
  draw(s, w) {
    const L = labs('5.4'); if (!s.m.ok) return `<div class="card"><p>${esc(L('empty'))}</p></div>`;
    const { t, x } = s.m, cw = Math.min(200, (w - 90) / 2), ch = 150, h = ch * 2 + 50, x0 = 84, mx = Math.max(...t.flat(), ...x.e.flat()), k = (Math.min(cw, ch) - 46) / 2 / Math.sqrt(mx); let b = '';
    [0, 1].forEach(i => { b += `<text class="lab strong" x="4" y="${40 + ch * (i + .5)}">${esc(L('r' + i))}</text><text class="lab strong" x="${x0 + cw * (i + .5)}" y="22" text-anchor="middle">${esc(L('c' + i))}</text>`; });
    t.forEach((r, i) => r.forEach((v, j) => { const cx = x0 + cw * (j + .5), cy = 34 + ch * (i + .5) - 12, e = x.e[i][j]; b += `<rect class="cell" x="${x0 + cw * j + 3}" y="${34 + ch * i + 3}" width="${cw - 6}" height="${ch - 6}"/><circle class="pt ${j ? 'ghost' : 'purple'}" cx="${cx}" cy="${cy}" r="${(k * Math.sqrt(v)).toFixed(1)}"/><circle class="ring" cx="${cx}" cy="${cy}" r="${(k * Math.sqrt(e)).toFixed(1)}"/><text class="lab bg" x="${cx}" y="${34 + ch * (i + 1) - 14}" text-anchor="middle">${v} (${f1(e)})</text>`; }));
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(L('pic'))}">${b}</svg><p class="legend">${esc(L('key'))}</p>` + table(['', L('c0'), L('c1')], [0, 1].map(i => [L('r' + i), ...[0, 1].map(j => f2(x.part[i][j]))]), L('part'));
  },
  read: s => s.m.ok ? [['share', `${pct(s.m.t[0][0] / S.sum(s.m.t[0]))} / ${pct(s.m.t[1][0] / S.sum(s.m.t[1]))}`], ['x', f2(s.m.x.X), 'ink'], ['p', pfmt(s.m.x.p)], ['fish', pfmt(s.m.f)], ['low', f1(Math.min(...s.m.x.e.flat())) + (Math.min(...s.m.x.e.flat()) < 5 ? ' ' + labs('5.4')('shaky') : '')]] : [],
  r: p => R('library(tidyverse)', '', `flowers <- matrix(c(${p.a}, ${p.b},`, `                    ${p.c}, ${p.d}), nrow = 2, byrow = TRUE,`, '                  dimnames = list(habitat = c("sunny", "shady"), colour = c("purple", "white")))', '', ...(p.a + p.b && p.c + p.d && p.a + p.c && p.b + p.d ? ['test <- chisq.test(flowers)', 'test', 'test$expected        # below about 5? then use', 'fisher.test(flowers)', ''] : ['# a row or a column is empty, so there is nothing to test', '']), 'as_tibble(as.table(flowers)) |>', '  ggplot(aes(habitat, n, fill = colour)) +', '  geom_col(position = "fill") +', '  labs(y = "Share of the plants")')
};

const pseudo = (g, { fish, read, sf }, d) => [0, d].map(m => many(fish, () => { const a = 150 + m + sf * g.norm(); return many(read, () => a + 5 * g.norm()); }));
EXP['5.5'] = {
  params: { fish: { vals: [1, 2, 3, 5, 8, 12, 20], def: 1 }, read: { vals: [1, 2, 5, 10, 30, 60, 120], def: 120 }, sf: { min: 0, max: 15, step: 1, def: 6 } }, acts: ['again', 'many'],
  tests(d, p) { const f = d.map(g => g.map(S.mean)), ok = p.fish > 1; return [d.flat(2).length > 2 && p.fish * p.read > 1 ? S.welch(d[1].flat(), d[0].flat()).p : null, ok ? S.welch(f[1], f[0]).p : null]; },
  run(act, s) {
    const E = EXP['5.5']; if (act === 'many') { const g = S.rng(s.seed + 9550), k = [0, 0]; for (let i = 0; i < 500; i++) E.tests(pseudo(g, s.p, 0), s.p).forEach((p, j) => { if (p !== null && p < .05) k[j]++; }); s.m.many = k.map(v => v / 500); return; }
    if (act === 'init') s.m.many = null; const g = S.rng(s.seed + 550); s.m.d = pseudo(g, s.p, 0); s.m.p = E.tests(s.m.d, s.p); s.m.u = g.u();
  },
  draw(s, w) {
    const L = labs('5.5'), { d } = s.m, all = d.flat(2), p = new Plot({ w, h: Math.max(330, Math.round(w * .5)), x: [0, 2], y: minmax(all), mt: 36 }), n = s.p.fish, g = S.rng(4); p.axes({ xl: '', yl: L('y'), xt: [.5, 1.5], fx: v => L(v < 1 ? 'c' : 't') });
    d.forEach((gr, i) => { gr.forEach((r, j) => { const x = i + (j + .5) / n * .9 + .05; r.forEach(v => p.dot(x + (g.u() - .5) * .55 * .9 / n, v, s.p.read > 30 ? 2.2 : 3.2, 'pt ' + (i ? 'orange' : 'blue') + ' faint')); const m = S.mean(r), hw = Math.min(.3, .32 / n + .02); p.path([[x - hw, m], [x + hw, m]], 'line ink'); }); });
    return p.svg(L('y')) + `<p class="legend">${esc(L('key'))}</p>`;
  },
  read(s) { const L = labs('5.5'), v = p => p === null ? L('none') : pfmt(p), m = s.m.many, ok = s.m.p[1] !== null; return [['naive', v(s.m.p[0]), 'red'], ['fair', v(s.m.p[1]), 'ink'], ['n', `${s.p.fish * s.p.read} / ${s.p.fish}`], ['m1', m ? pct(m[0]) : L('press'), 'red'], ['m2', m ? ok ? pct(m[1]) : L('none') : L('press'), 'ink']]; },
  r: p => HEAD(15) + R(`fish_per_group <- ${p.fish}`, `readings <- ${p.read}`, 'zebrafish <- tibble(fish = 1:(2 * fish_per_group),', '                    group = rep(c("control", "drug"), each = fish_per_group),', `                    own_rate = rnorm(2 * fish_per_group, mean = 150, sd = ${p.sf})) |>`, '  mutate(heart_rate = map(own_rate, \\(m) rnorm(readings, mean = m, sd = 5))) |>', '  unnest(heart_rate)      # the drug does nothing', '',
    p.fish * p.read > 1 ? 't.test(heart_rate ~ group, data = zebrafish)      # wrong: every reading counts as a fish' : '# one reading per group: nothing to test', '', 'per_fish <- zebrafish |>', '  summarise(heart_rate = mean(heart_rate), .by = c(fish, group))', p.fish > 1 ? 't.test(heart_rate ~ group, data = per_fish)       # one value per fish' : 'per_fish      # one fish per group: no test can be done')
};
