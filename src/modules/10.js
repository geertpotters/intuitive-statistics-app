'use strict';
/* ---------- Module 10 ---------- */
EXP['10.1'] = {
  params: { lay: { opts: ['week', 'random', 'block'], def: 'week' }, eff: { min: 0, max: 3, step: 0.25, def: 1 }, bat: { min: -4, max: 4, step: 0.5, def: 2 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 1000), t = many(24, i => +(i >= 12)), m = s.m, key = s.p.lay + s.seed, moved = m.key === key; m.e = many(24, () => g.norm()); m.t = t; m.key = key;
    if (moved) { /* keep the tubes that were moved by hand */ } else if (s.p.lay === 'week') m.run = t.map(v => 1 - v); else if (s.p.lay === 'random') { const r = S.shuffle(many(24, i => +(i >= 12)), g); m.run = r; } else m.run = t.map((_, i) => i % 2); EXP['10.1'].fit(s);
  },
  fit(s) { const m = s.m, { eff, bat } = s.p; m.y = m.t.map((v, i) => 10 + eff * v + bat * m.run[i] + m.e[i]); m.one = S.lm(m.y, m.t); const c = new Set(m.t.map((v, i) => v + '' + m.run[i])), runs = new Set(m.run).size; m.state = runs === 1 ? 'single' : c.size === 2 ? 'stuck' : 'ok'; m.two = m.state === 'ok' ? S.lm(m.y, m.t, m.run) : m.state === 'single' ? m.one : null; },
  draw(s, w) {
    const L = labs('10.1'), m = s.m, box = r => `<div class="runbox"><p><b>${esc(L('run', { n: r + 1 }))}</b></p><div class="tubes">${m.t.map((v, i) => m.run[i] === r ? `<button type="button" class="tube ${v ? 'orange' : 'blue'}" data-pick="${i}" aria-label="${esc(L(v ? 'at' : 'ac', { n: i + 1 }))}"></button>` : '').join('')}</div></div>`;
    const p = new Plot({ w, h: 300, x: [.4, 2.6], y: minmax(m.y), mt: 36 }); p.axes({ xl: '', yl: L('y'), xt: [1, 2], fx: v => L('run', { n: v }), fy: neg }); m.y.forEach((v, i) => p.dot(m.run[i] + 1 + (m.t[i] ? .14 : -.14) + ((i * 7) % 12 / 11 - .5) * .2, v, 6, 'pt ' + (m.t[i] ? 'orange' : 'blue')));
    return `<div class="two">${box(0)}${box(1)}</div><p class="legend">${esc(L('hint'))}</p>` + p.svg(L('y')) + legend(['blue', L('c')], ['orange', L('t')]);
  },
  pick(s, v) { s.m.run[+v] = 1 - s.m.run[+v]; EXP['10.1'].fit(s); },
  read(s) { const m = s.m, f = v => `${n1(v.b[1])} (${iv(...v.ci(1), n1)})`, L = labs('10.1'); return [['true', f1(s.p.eff), 'ink'], ['one', f(m.one), 'orange'], ['two', m.two ? f(m.two) : L('stuck')], ['say', L('v.' + (m.state !== 'ok' ? m.state : Math.abs(S.mean(m.run.filter((_, i) => m.t[i])) - S.mean(m.run.filter((_, i) => !m.t[i]))) < .05 ? 'even' : 'uneven'))]]; },
  r: (p, s) => HEAD(51) + R('samples <- tibble(treatment = rep(0:1, each = 12),', s ? `                  run = ${vec(s.m.run, 0)},` : '                  run = 1 - treatment,', `                  value = 10 + ${p.eff} * treatment + ${p.bat} * run + rnorm(24))`, 'count(samples, treatment, run)      # is every treatment present in every run?', '', 'coef(lm(value ~ treatment, data = samples))', 'coef(lm(value ~ treatment + run, data = samples))   # NA: impossible to separate', '', '# a layout by lot, per block of two samples', 'samples |> mutate(run = sample(rep(1:2, 6)), .by = treatment)')
};

EXP['10.2'] = {
  params: { wells: { vals: [1, 2, 3, 4, 6, 8, 12, 24], def: 8 }, sa: { min: 0, max: 4, step: 0.25, def: 2 }, sw: { min: 0.25, max: 4, step: 0.25, def: 1 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 1010), { wells, sa, sw } = s.p; s.m.d = many(24 / wells, () => { const a = 20 + sa * g.norm(); return many(wells, () => a + sw * g.norm()); }); s.m.real = k => Math.sqrt(sa * sa * k / 24 + sw * sw / 24); s.m.claim = Math.sqrt((sa * sa + sw * sw) / 24); },
  draw(s, w) {
    const L = labs('10.2'), { d, real, claim } = s.m, [w1, w2] = halves(w), a = d.length, p = new Plot({ w: w1, h: 300, x: [.3, a + .7], y: minmax([...d.flat(), 14, 26]), mt: 36 }); p.axes({ xl: L('x'), yl: L('y'), xt: a <= 12 ? many(a, i => i + 1) : [1, 6, 12, 18, 24] });
    d.forEach((r, i) => { r.forEach((v, j) => p.dot(i + 1 + (r.length > 1 ? (j / (r.length - 1) - .5) * .5 : 0), v, 4, 'pt blue')); const m = S.mean(r); p.path([[i + .65, m], [i + 1.35, m]], 'line ink'); });
    const ws = EXP['10.2'].params.wells.vals, q = new Plot({ w: w2, h: 300, x: [0, 25], y: [0, Math.max(real(24), claim) * 1.12], mt: 36 }); q.axes({ xl: L('wx'), yl: L('se'), xt: [1, 4, 8, 12, 24] }).path(ws.map(k => [k, real(k)]), 'line ink').path(ws.map(k => [k, claim]), 'line red'); ws.forEach(k => q.dot(k, real(k), 4, 'pt ink')); q.dot(s.p.wells, real(s.p.wells), 8, 'pt orange').dot(s.p.wells, claim, 6, 'pt red');
    return wrap2(p.svg(L('y')), q.svg(L('se'))) + legend(['line ink', L('kreal')], ['line red', L('kclaim')]);
  },
  read: s => [['a', String(24 / s.p.wells)], ['real', f2(s.m.real(s.p.wells)), 'ink'], ['claim', f2(s.m.claim), 'red'], ['k', labs('10.2')('times', { k: f1(s.m.real(s.p.wells) / s.m.claim) })]],
  r: p => HEAD(53) + R(`wells <- ${p.wells}               # per animal`, 'animals <- 24 / wells', `plate <- tibble(animal = 1:animals, level = rnorm(animals, 20, ${p.sa})) |>`, `  mutate(ct = map(level, \\(m) rnorm(wells, m, ${p.sw}))) |>`, '  unnest(ct)', '', '# what you think you know: 24 values', 'sd(plate$ct) / sqrt(nrow(plate))', '', '# what you do know: one value per animal', 'per_animal <- plate |> summarise(ct = mean(ct), .by = animal)', p.wells < 24 ? 'sd(per_animal$ct) / sqrt(nrow(per_animal))' : 'nrow(per_animal)   # one animal: nobody can tell')
};

EXP['10.3'] = {
  params: { lay: { opts: ['block', 'random'], def: 'block' }, inc: { opts: ['no', 'yes'], def: 'no' }, day: { min: 0, max: 5, step: 0.5, def: 3 }, eff: { min: 0, max: 3, step: 0.25, def: 1 } }, acts: ['again'],
  run(act, s) {
    const g = S.rng(s.seed + 1020), day = many(24, i => Math.floor(i / 8)), t = s.p.lay === 'block' ? day.map((_, i) => i % 2) : S.shuffle(many(24, i => i % 2), g), sh = [0, 1, -.7].map(v => v * s.p.day), y = t.map((v, i) => 12 + s.p.eff * v + sh[day[i]] + g.norm());
    s.m = { day, t, y, one: S.lm(y, t), two: S.lm(y, t, day.map(v => +(v === 1)), day.map(v => +(v === 2))) };
  },
  draw(s, w) {
    const L = labs('10.3'), { day, t, one, two } = s.m, inc = s.p.inc === 'yes', y = inc ? s.m.y.map((v, i) => v - (day[i] ? two.b[1 + day[i]] : 0)) : s.m.y, p = new Plot({ w, h: 310, x: [.4, 3.6], y: minmax(s.m.y), mt: 36 }); p.axes({ xl: '', yl: L(inc ? 'yadj' : 'y'), xt: [1, 2, 3], fx: v => L('d', { n: v }), fy: neg }); const u = many(24, i => ((i * 5) % 8) / 7);
    y.forEach((v, i) => p.dot(day[i] + 1 + (t[i] ? .16 : -.16) + (u[i] - .5) * .18, v, 6, 'pt ' + (t[i] ? 'orange' : 'blue'))); [0, 1, 2].forEach(d => [0, 1].forEach(k => { const v = y.filter((_, i) => day[i] === d && t[i] === k); if (v.length) p.path([[d + 1 + (k ? .03 : -.29), S.mean(v)], [d + 1 + (k ? .29 : -.03), S.mean(v)]], 'line ' + (k ? 'orange' : 'blue')); }));
    const q = new Plot({ w, h: 150, ml: 14, x: minmax([...one.ci(1), ...two.ci(1), 0, s.p.eff], .08), y: [0, 3], mt: 26 }); q.axes({ xl: L('bx'), yt: null, fx: neg }).v(s.p.eff, 'truth'); interval(q, 2, ...one.ci(1), one.b[1], inc ? 'ink' : 'orange'); interval(q, .9, ...two.ci(1), two.b[1], inc ? 'orange' : 'ink'); q.text(q.x0, q.sy(2) - 14, L('without'), 'lab strong bg').text(q.x0, q.sy(.9) - 14, L('with'), 'lab strong bg');
    return p.svg(L('y')) + legend(['blue', L('c')], ['orange', L('t')]) + q.svg(L('bx'));
  },
  read(s) { const f = v => `${n2(v.b[1])} (${iv(...v.ci(1))})`, { one, two, t, day } = s.m; return [['one', f(one)], ['two', f(two)], ['s', `${f1(one.s)} / ${f1(two.s)}`], ['n', [0, 1, 2].map(d => t.filter((v, i) => v && day[i] === d).length + ' / 8').join(', ')]]; },
  r: p => HEAD(54) + R('plates <- tibble(day = rep(1:3, each = 8),', p.lay === 'block' ? '                 treatment = as.vector(replicate(3, sample(rep(0:1, 4)))),   # by lot, within each day' : '                 treatment = sample(rep(0:1, 12)),                         # by lot, days ignored', `                 value = 12 + ${p.eff} * treatment + ${p.day} * c(0, 1, -0.7)[day] + rnorm(24)) |>`, '  mutate(day = factor(day))', 'count(plates, day, treatment)', '', 'confint(lm(value ~ treatment, data = plates))["treatment", ]         # day ignored', 'confint(lm(value ~ treatment + day, data = plates))["treatment", ]   # day in the model', '', 'ggplot(plates, aes(day, value, colour = factor(treatment))) +', '  geom_point(position = position_dodge(0.4))')
};

EXP['10.4'] = {
  params: { ge: { min: -4, max: 4, step: 0.5, def: 2 }, dr: { min: -5, max: 5, step: 0.5, def: -3 }, ix: { min: -5, max: 5, step: 0.5, def: 3 }, sd: { min: 0.5, max: 4, step: 0.5, def: 1.5 }, n: { vals: [3, 5, 8, 15, 30], def: 15 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 1030), { ge, dr, ix, sd, n } = s.p, a = [], b = [], y = []; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < n; k++) { a.push(i); b.push(j); y.push(10 + ge * i + dr * j + ix * i * j + sd * g.norm()); } s.m = { a, b, y, f: S.twoway(y, a, b), c: (i, j) => y.filter((_, k) => a[k] === i && b[k] === j) }; },
  draw(s, w) {
    const L = labs('10.4'), { a, b, y, c } = s.m, p = new Plot({ w, h: Math.max(330, Math.round(w * .5)), x: [-.35, 1.35], y: minmax(y), mt: 36 }); p.axes({ xl: '', yl: L('y'), xt: [0, 1], fx: v => L('b' + v), fy: neg });
    y.forEach((v, i) => p.dot(b[i] + (a[i] ? .09 : -.09) + ((i * 5) % 11 / 10 - .5) * .12, v, 3.5, 'pt faint ' + (a[i] ? 'orange' : 'blue'))); [0, 1].forEach(i => { const m = [0, 1].map(j => S.mean(c(i, j))); p.path([[0, m[0]], [1, m[1]]], 'line ' + (i ? 'orange' : 'blue')); m.forEach((v, j) => p.dot(j, v, 8, 'pt ' + (i ? 'orange' : 'blue'))); });
    return p.svg(L('y')) + legend(['line blue', L('a0')], ['line orange', L('a1')]);
  },
  read(s) { const { c, f } = s.m, e = i => S.mean(c(i, 1)) - S.mean(c(i, 0)); return [['e0', n1(e(0)), 'blue'], ['e1', n1(e(1)), 'orange'], ['avg', n1((e(0) + e(1)) / 2)], ['ix', `${n1(e(1) - e(0))} (${psay(f.int.p)})`, 'ink']]; },
  r: p => HEAD(50) + R(`cells <- expand_grid(genotype = c("WT", "mutant"), treatment = c("vehicle", "drug"), rep = 1:${p.n}) |>`, '  mutate(genotype = fct_inorder(genotype), treatment = fct_inorder(treatment),', `         expression = 10 + ${p.ge} * (genotype == "mutant") + ${p.dr} * (treatment == "drug") +`, `           ${p.ix} * (genotype == "mutant" & treatment == "drug") + rnorm(n(), sd = ${p.sd}))`, '', 'summary(aov(expression ~ genotype * treatment, data = cells))', '', 'cells |>', '  summarise(mean = mean(expression), .by = c(genotype, treatment)) |>', '  ggplot(aes(treatment, mean, colour = genotype, group = genotype)) +', '  geom_line() +', '  geom_point(size = 3)')
};
