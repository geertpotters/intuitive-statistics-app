'use strict';
/* ---------- Module 8 ---------- */
/* PlantGrowth, a data set that comes with R: dried weight (g) of 30 plants */
const PLANTS = STORY.three ? STORY.three.data : [[4.17, 5.58, 5.18, 6.11, 4.5, 4.61, 5.17, 4.53, 5.33, 5.14], [4.81, 4.17, 4.41, 3.59, 5.87, 3.83, 6.03, 4.89, 4.32, 4.69], [6.31, 5.12, 5.54, 5.5, 5.37, 5.29, 4.92, 6.15, 5.8, 5.26]];
const PNAMES = STORY.three ? STORY.three.names : ['ctrl', 'trt1', 'trt2'], GOOD8 = [1, 0, 2, 1, 0, 2, 1];
EXP['8.1'] = {
  params: {}, acts: ['restart'],
  run(act, s) { s.m = { step: 0, ans: [], f: S.anova1(PLANTS), t: S.tukey(PLANTS) }; },
  figure(s, w) {
    const L = labs('8.1'), k = s.m.step, u = PLANTS.map(g => g.map((_, i) => ((i * 7) % 10) / 9)), dots = W => strips(W, 280, PLANTS, PNAMES, u, { yl: L('y') });
    if (k === 1) { const p = new Plot({ w, h: 260, x: [3, 60], y: [0, 1], mt: 36 }); p.axes({ xl: L('n'), yl: L('pw'), xt: [10, 20, 30, 40, 50, 60], fy: pct }).hl(.8, 'line ink dash'); [[.5, 'orange'], [1, 'blue']].forEach(([d, c]) => p.path(many(39, i => [3 + i * 1.5, S.power(3 + i * 1.5, d, .6)]), 'line ' + c).dot(10, S.power(10, d, .6), 6, 'pt ' + c)); return p.svg(L('pw')) + legend(['line orange', L('d5')], ['line blue', L('d10')]); }
    if (k === 2) return dots(w).svg(L('y')) + table(['', 'n', L('mean'), L('median'), 'SD'], PLANTS.map((g, i) => [PNAMES[i], 10, f2(S.mean(g)), f2(S.median(g)), f2(S.sd(g))]));
    if (k === 3) { const [w1, w2] = halves(w), res = PLANTS.map(g => g.map(v => v - S.mean(g))); return wrap2(strips(w1, 280, res, PNAMES, u, { yl: L('res') }).hl(0, 'line blue').svg(L('res')), qqPlot(w2, 280, res.flat(), L('q'), L('res')).svg(L('q'))); }
    if (k === 4) { const f = s.m.f; return dots(w).svg(L('y')) + table(['', 'Df', 'Sum Sq', 'Mean Sq', 'F', 'Pr(>F)'], [['group', 2, f2(f.ssb), f2(f.ssb / 2), f2(f.F), f.p.toFixed(4)], ['residuals', 27, f2(f.ssw), f2(f.ms), '', '']]); }
    if (k >= 5) { const p = new Plot({ w, h: 250, ml: 14, x: STORY.three ? STORY.three.x : [-1.3, 1.8], y: [0, 3], mt: 20 }); p.axes({ xl: L('dx'), yt: null, fx: neg }).v(0, 'truth'); s.m.t.forEach((t, i) => { interval(p, 2.3 - i, t.lo, t.hi, t.d, t.p < .05 ? 'orange' : 'ink'); p.text(p.x0, p.sy(2.3 - i) - 16, `${PNAMES[t.j]} − ${PNAMES[t.i]}: ${n2(t.d)} ${STORY.three ? STORY.three.unit : 'g'}, ${psay(t.p)}`, 'lab strong bg'); }); return p.svg(L('dx')); }
    return '';
  },
  draw(s, w) {
    const L = labs('8.1'), k = s.m.step, a = s.m.ans[k], done = a === GOOD8[k];
    return `<ol class="pipe">${many(7, i => `<li class="${i < k || (i === k && done) ? 'done' : i === k ? 'now' : ''}">${esc(L('name.' + (i + 1)))}</li>`).join('')}</ol>` + EXP['8.1'].figure(s, w)
      + `<p class="q">${esc(L('ask.' + (k + 1)))}</p><div class="opts col">${[0, 1, 2].map(i => pick('a' + i, L(`say.${k + 1}.${i}`), a === i)).join('')}</div>`
      + (a === undefined ? '' : `<div class="card" role="status"><p><b class="${done ? 'good' : 'bad'}">${esc(L(done ? 'good' : 'bad'))}</b> ${esc(L(`back.${k + 1}.${a}`))}</p>${done && k < 6 ? pick('next', L('next', { t: L('name.' + (k + 2)) }), false, 'mini') : ''}</div>`);
  },
  pick(s, v) { if (v === 'next') s.m.step = Math.min(6, s.m.step + 1); else { s.m.ans[s.m.step] = +v[1]; if (s.m.first === undefined) s.m.first = {}; if (s.m.first[s.m.step] === undefined) s.m.first[s.m.step] = +v[1]; } },
  read: s => [['step', `${s.m.step + 1} / 7`, 'ink'], ['first', `${Object.entries(s.m.first || {}).filter(([k, v]) => v === GOOD8[k]).length} / 7`]],
  r: () => R('library(tidyverse)', '# PlantGrowth is part of R', '', '# 3. explore', 'PlantGrowth |>', '  summarise(n = n(), mean = mean(weight), median = median(weight), sd = sd(weight), .by = group)', 'ggplot(PlantGrowth, aes(group, weight)) +', '  geom_boxplot(outlier.shape = NA) +', '  geom_jitter(width = 0.12) +', '  labs(x = "Group", y = "Dried weight (g)")', '', '# 4. check', 'model <- aov(weight ~ group, data = PlantGrowth)', 'plot(model, which = 1)', 'plot(model, which = 2)', '', '# 5. test', 'summary(model)', '', '# 6. interpret', 'TukeyHSD(model)')
};

EXP['8.2'] = {
  params: { d: { min: 0, max: 2, step: 0.05, def: 0.4 }, n: { vals: [4, 8, 15, 30, 60, 150, 500, 2000], def: 60 }, need: { min: 0.1, max: 1.5, step: 0.05, def: 0.8 } }, acts: ['again'],
  run(act, s) { const g = S.rng(s.seed + 820), { d, n } = s.p, v = 2 * n - 2, sd = Math.sqrt(2 * g.gamma(v / 2) / v), se = sd * Math.sqrt(2 / n), diff = d + Math.sqrt(2 / n) * g.norm(), q = S.qt(.975, v) * se; s.m = { diff, lo: diff - q, hi: diff + q, p: S.pt2(diff / se, v) }; const m = s.m, k = s.p.need; m.v = m.lo >= k ? 'yes' : m.hi < k ? (m.p < .05 && m.diff > 0 ? 'small' : 'no') : m.p < .05 && m.diff > 0 ? 'maybe' : 'dark'; },
  draw(s, w) {
    const L = labs('8.2'), { diff, lo, hi, v } = s.m, k = s.p.need, p = new Plot({ w, h: 250, ml: 14, x: [-1.2, 3], y: [0, 1], mt: 48, mb: 46 }); p.add(`<rect class="band blue" x="${p.sx(k).toFixed(1)}" y="${p.y1}" width="${(p.x1 - p.sx(k)).toFixed(1)}" height="${p.y0 - p.y1}"/>`).axes({ xl: L('x'), yt: null, fx: neg }).v(0, 'truth').text(p.sx(0), p.y1 - 10, L('zero'), 'lab strong', 'middle').text(p.x1, p.y1 - 28, L('need'), 'lab strong', 'end'); interval(p, .5, lo, hi, diff, 'orange', 8);
    return p.svg(L('x')) + `<div class="card"><p><b>${esc(L('v.' + v))}</b></p><p>${esc(L('w.' + v))}</p></div>` + table(['', L('small'), L('large')], [[L('sig'), { v: L('v.small'), c: v === 'small' ? 'on' : '' }, { v: `${L('v.yes')} / ${L('v.maybe')}`, c: v === 'yes' || v === 'maybe' ? 'on' : '' }], [L('ns'), { v: L('v.no'), c: v === 'no' ? 'on' : '' }, { v: L('v.dark'), c: v === 'dark' ? 'on' : '' }]], L('cap'));
  },
  read: s => [['p', pfmt(s.m.p), 'ink'], ['diff', `${n2(s.m.diff)} (${iv(s.m.lo, s.m.hi)})`, 'orange'], ['real', L82(s.m.p < .05 ? 'yes' : 'cannot')], ['big', L82(s.m.lo >= s.p.need ? 'yes' : s.m.hi < s.p.need ? 'nope' : 'cannot')]],
  r: p => HEAD(52) + R(`relevant <- ${p.need}      # t/ha, decided before the trial`, `trial <- tibble(fertilizer = rep(c("new", "old"), each = ${p.n}),`, `                yield = c(rnorm(${p.n}, ${+(6 + p.d).toFixed(2)}, 1), rnorm(${p.n}, 6, 1)))`, '', 'result <- t.test(yield ~ fertilizer, data = trial)', 'result$p.value                 # is it real?', 'result$conf.int                # how large can it be?', 'result$conf.int[1] >= relevant # certainly large enough?', 'result$conf.int[2] < relevant  # certainly too small?')
};
const L82 = k => T('exp.8.2.lab.' + k);
