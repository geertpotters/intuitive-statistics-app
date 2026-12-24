'use strict';
/* ---------- Module 9 ---------- */
const DOSES = STORY.yesno.xs;
EXP['9.1'] = {
  params: { b0: STORY.yesno.b0, b1: STORY.yesno.b1, n: { vals: [5, 10, 20, 50, 100, 200], def: 20 } }, acts: ['fit', 'again'],
  run(act, s) {
    if (act === 'fit') { s.m.show = !s.m.show; return; }
    const key = s.seed + '/' + s.p.n; if (s.m.key === key) return; s.m.key = key;
    const g = S.rng(s.seed + 40); s.m.y = DOSES.map(d => g.binom(s.p.n, S.logistic(STORY.yesno.t0 + STORY.yesno.t1 * d)));
    s.m.fit = S.glm(DOSES, s.m.y, 'binomial', DOSES.map(() => s.p.n));
  },
  draw(s, w) {
    const YN = STORY.yesno, p = new Plot({ w, h: Math.max(320, Math.round(w * .52)), x: [-YN.edge, YN.xs[YN.xs.length - 1] + YN.edge], y: [0, 1], mt: 34 }), L = k => T('exp.9.1.lab.' + k);
    const { b0, b1, n } = s.p, fit = s.m.fit, ld = -b0 / b1, lbl = [];
    p.axes({ xl: L('x'), yl: L('y'), xt: YN.xt, yt: [0, .25, .5, .75, 1] });
    p.clip(() => {
      if (b1 !== 0 && ld > p.x[0] && ld < p.x[1]) p.add(`<path class="drop" d="M${p.x0} ${p.sy(.5)}H${p.sx(ld).toFixed(1)}V${p.y0}"/>`);
      if (s.m.show && fit.ok) p.fn(x => S.logistic(fit.b0 + fit.b1 * x), 'line blue');
      p.fn(x => S.logistic(b0 + b1 * x), 'line orange');
    });
    DOSES.forEach((d, i) => p.dot(d, s.m.y[i] / n, 6.5, 'pt ink', T('exp.9.1.lab.pt', { d, a: s.m.y[i], n })));
    lbl.push(['orange', L('you')]); if (s.m.show && fit.ok) lbl.push(['blue', L('fit')]);
    return p.svg(T('exp.9.1.title')) + legend(...lbl.map(l => ['line ' + l[0], l[1]]));
  },
  read(s) {
    const { b0, b1, n } = s.p, N = DOSES.map(() => n), f = s.m.fit, ld = -b0 / b1, L = (k, v) => T('exp.9.1.lab.' + k, v);
    const dv = (a, b) => S.devBinom(s.m.y, N, DOSES.map(d => Math.min(1 - 1e-12, Math.max(1e-12, S.logistic(a + b * d)))));
    const hid = v => s.m.show ? (f.ok ? v() : L('sep')) : L('hidden');
    return [['ld', b1 === 0 ? L('none') : ld < 0 || ld > DOSES[DOSES.length - 1] ? L('out', { v: f1(ld) }) : f2(ld), 'orange'], ['dev', f1(dv(b0, b1)), 'orange'], ['best', hid(() => f1(dv(f.b0, f.b1))), 'blue'],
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
    return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(T('exp.9.2.title'))}">${b}</svg>` + legend(['blue', L('before')], ['orange', L('after')]);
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
    p.axes({ xl: L('eta'), xt: [-4, -2, 0, 2, 4], fx: v => String(v).replace('-', '−'), fy: v => String(v).replace('-', '−') }).clip(() => p.fn(inv, 'line blue')).add(`<path class="drop" d="M${p.sx(eta)} ${p.y0}V${p.sy(mu)}H${p.x0}"/>`).dot(eta, mu, 6.5, 'pt orange').text(2, 16, `${L('s2')}${CL()} ${L(LINKS[fam][0])}`, 'lab strong');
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
    return O.join('') + legend(['line ink', L(nor ? 'fnor' : 'fpois')]);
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
