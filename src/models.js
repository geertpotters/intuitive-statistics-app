/* The statistical methods of the course, checked against R in test/. No text and no drawing in this file. */
'use strict';
Object.assign(S, {
  sum: x => x.reduce((a, b) => a + b, 0),
  range: n => Array.from({ length: n }, (_, i) => i),
  /* quantile as in R (type 7) */
  quantile(x, p) { const a = [...x].sort((u, v) => u - v), h = (a.length - 1) * p, i = Math.floor(h); return a[i] + (h - i) * ((a[i + 1] ?? a[i]) - a[i]); },
  median: x => S.quantile(x, 0.5),
  iqr: x => S.quantile(x, 0.75) - S.quantile(x, 0.25),
  ranks(x) { /* ties share the average rank */
    const o = x.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0]), r = [];
    for (let i = 0; i < o.length;) { let j = i; while (j < o.length && o[j][0] === o[i][0]) j++; for (let k = i; k < j; k++) r[o[k][1]] = (i + j + 1) / 2; i = j; }
    return r;
  },
  cor(x, y) { const a = S.mean(x), b = S.mean(y); let u = 0, v = 0, w = 0; x.forEach((q, i) => { u += (q - a) * (y[i] - b); v += (q - a) ** 2; w += (y[i] - b) ** 2; }); return v && w ? u / Math.sqrt(v * w) : 0; },
  shuffle(x, g) { const a = [...x]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(g.u() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  resample: (x, g) => x.map(() => x[Math.floor(g.u() * x.length)]),

  /* distributions */
  pnorm: z => z > 0 ? 1 - S.p2(z) / 2 : S.p2(z) / 2,
  qnorm(p) { return S.root(S.pnorm, p, -9, 9); },
  root(f, target, lo, hi) { for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; f(m) < target ? lo = m : hi = m; } return (lo + hi) / 2; },
  pbeta(x, a, b) { /* incomplete beta, continued fraction */
    if (x <= 0) return 0; if (x >= 1) return 1;
    if (x > (a + 1) / (a + b + 2)) return 1 - S.pbeta(1 - x, b, a);
    const front = Math.exp(S.lgamma(a + b) - S.lgamma(a) - S.lgamma(b) + a * Math.log(x) + b * Math.log(1 - x)) / a, tiny = 1e-300;
    let c = 1, d = 1 - (a + b) * x / (a + 1); d = 1 / (Math.abs(d) < tiny ? tiny : d); let h = d;
    for (let m = 1; m < 400; m++) {
      let n = m * (b - m) * x / ((a + 2 * m - 1) * (a + 2 * m));
      d = 1 / (1 + n * d || tiny); c = 1 + n / c || tiny; h *= d * c;
      n = -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 2 * m + 1));
      d = 1 / (1 + n * d || tiny); c = 1 + n / c || tiny; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-15) break;
    }
    return front * h;
  },
  /* p-values: two-sided for t, upper tail for F and chi-square */
  pt2: (t, v) => S.pbeta(v / (v + t * t), v / 2, 0.5),
  pt: (t, v) => t > 0 ? 1 - S.pt2(t, v) / 2 : S.pt2(t, v) / 2,
  dt: (t, v) => Math.exp(S.lgamma((v + 1) / 2) - S.lgamma(v / 2) - (v + 1) / 2 * Math.log(1 + t * t / v)) / Math.sqrt(v * Math.PI),
  qt: (p, v) => p < 0.5 ? -S.qt(1 - p, v) : S.root(t => S.pt(t, v), p, 0, v < 2 ? 1e5 : 500),
  pfu: (f, a, b) => f <= 0 ? 1 : S.pbeta(b / (b + a * f), b / 2, a / 2),
  pchiu(x, k) { /* upper incomplete gamma */
    if (x <= 0) return 1; const a = k / 2, z = x / 2, f = Math.exp(a * Math.log(z) - z - S.lgamma(a));
    if (z < a + 1) { let t = 1 / a, s = t; for (let i = 1; i < 1000; i++) { t *= z / (a + i); s += t; if (t < s * 1e-16) break; } return 1 - f * s; }
    let b = z + 1 - a, c = 1e300, d = 1 / b, h = d;
    for (let i = 1; i < 1000; i++) { const n = -i * (i - a); b += 2; d = 1 / (n * d + b); c = b + n / c; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-15) break; }
    return f * h;
  },
  simpson(f, a, b, n) { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; },
  /* density of s/sigma with v degrees of freedom */
  dscale: (s, v) => s <= 0 ? 0 : Math.exp(v / 2 * Math.log(v / 2) - S.lgamma(v / 2) + Math.log(2) + (v - 1) * Math.log(s) - v * s * s / 2),
  overScale(f, v, n = 60) { const w = 6 / Math.sqrt(2 * v); return S.simpson(s => S.dscale(s, v) * f(s), Math.max(1e-9, 1 - w), 1 + w * 1.4, n); },
  /* studentised range (Tukey), upper tail */
  ptukeyu(q, k, v) {
    if (q <= 0) return 1;
    const P = S.TAB || (S.TAB = Array.from({ length: 3201 }, (_, i) => S.pnorm(-16 + i / 100))), ph = z => { const t = (z + 16) * 100; if (t <= 0) return 0; if (t >= 3200) return 1; const i = Math.floor(t); return P[i] + (t - i) * (P[i + 1] - P[i]); };
    const W = w => k * S.simpson(z => S.dnorm(z) * (ph(z) - ph(z - w)) ** (k - 1), -7, 7, 100);
    return Math.max(0, 1 - S.overScale(s => W(q * s), v));
  },
  qtukey(p, k, v) { /* by the Illinois rule; the same quantile is often asked again */
    const key = [p, k, v].join(), C = S.QT || (S.QT = {}); if (C[key]) return C[key]; const f = q => S.ptukeyu(q, k, v) - (1 - p); let side = 0, a = 0, fa = p, b = 5, fb = f(5); while (fb > 0) { a = b; fa = fb; b *= 2; fb = f(b); }
    for (let i = 0; i < 40 && b - a > 1e-7; i++) { const c = (a * fb - b * fa) / (fb - fa), fc = f(c); if (Math.abs(fc) < 1e-10) { a = b = c; break; } if (fc > 0) { a = c; fa = fc; fb = side === 1 ? fb / 2 : fb; side = 1; } else { b = c; fb = fc; fa = side === -1 ? fa / 2 : fa; side = -1; } }
    return C[key] = (a + b) / 2;
  },
  /* power of a two-sample t-test with n per group, as power.t.test() */
  power(n, d, sd, a = 0.05) { const v = 2 * n - 2, c = S.qt(1 - a / 2, v), L = d / sd * Math.sqrt(n / 2); return S.overScale(s => 1 - S.pnorm(c * s - L), v, 120); },
  powerN(d, sd, pw = 0.8, a = 0.05) { let lo = 2, hi = 1e6; if (S.power(2, d, sd, a) >= pw) return 2; while (hi / lo > 1.00001) { const m = Math.sqrt(lo * hi); S.power(m, d, sd, a) < pw ? lo = m : hi = m; } return hi; },

  /* tests */
  welch(a, b, level = 0.95) {
    const u = S.variance(a) / a.length, w = S.variance(b) / b.length, se = Math.sqrt(u + w), diff = S.mean(a) - S.mean(b), df = (u + w) ** 2 / (u * u / (a.length - 1) + w * w / (b.length - 1)), q = S.qt(1 - (1 - level) / 2, df), t = diff / se;
    return { diff, se, df, t, p: S.pt2(t, df), lo: diff - q * se, hi: diff + q * se };
  },
  /* Mann-Whitney: exact without ties below 50 per group, otherwise normal with correction, as wilcox.test() */
  wilcox(a, b) {
    const n = a.length, m = b.length, all = [...a, ...b], r = S.ranks(all), W = S.sum(r.slice(0, n)) - n * (n + 1) / 2, ties = new Set(all).size < all.length;
    if (!ties && n < 50 && m < 50) {
      const key = n + ',' + m, C = S.WC || (S.WC = {}); let c = C[key];
      if (!c) { /* number of ways to reach each W: coefficients of the Gaussian binomial */
        c = new Float64Array(n * m + 1); c[0] = 1; let top = 0;
        for (let i = 1; i <= n; i++) { top += m; for (let j = n * m; j >= m + i; j--) c[j] -= c[j - m - i]; for (let j = i; j <= n * m; j++) c[j] += c[j - i]; }
        const s = S.sum([...c]); for (let i = 0; i <= n * m; i++) c[i] = c[i] / s; C[key] = c;
      }
      let lo = 0; const w = Math.min(W, n * m - W); for (let i = 0; i <= w; i++) lo += c[i]; return { W, p: Math.min(1, 2 * lo) };
    }
    const cnt = {}; r.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; }); const N = n + m, T = S.sum(Object.values(cnt).map(t => t ** 3 - t)), z = W - n * m / 2;
    const sd = Math.sqrt(n * m / 12 * (N + 1 - T / (N * (N - 1)))); return { W, p: sd ? Math.min(1, S.p2((z - Math.sign(z) * .5) / sd)) : 1 };
  },
  anova1(gs) {
    const all = gs.flat(), m = S.mean(all), N = all.length, k = gs.length, ssb = S.sum(gs.map(g => g.length * (S.mean(g) - m) ** 2)), ssw = S.sum(gs.map(g => S.variance(g) * (g.length - 1))), F = ssb / (k - 1) / (ssw / (N - k));
    return { F, df1: k - 1, df2: N - k, ssb, ssw, ms: ssw / (N - k), p: S.pfu(F, k - 1, N - k) };
  },
  tukey(gs) { /* every pair (j minus i) with corrected interval and p */
    const a = S.anova1(gs), k = gs.length, q = S.qtukey(.95, k, a.df2), o = [];
    for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) { const d = S.mean(gs[j]) - S.mean(gs[i]), se = Math.sqrt(a.ms / 2 * (1 / gs[i].length + 1 / gs[j].length)); o.push({ i, j, d, lo: d - q * se, hi: d + q * se, p: S.ptukeyu(Math.abs(d) / se, k, a.df2) }); }
    return o;
  },
  kruskal(gs) {
    const all = gs.flat(), r = S.ranks(all), N = all.length; let at = 0, H = 0; gs.forEach(g => { H += S.sum(r.slice(at, at + g.length)) ** 2 / g.length; at += g.length; });
    const cnt = {}; r.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; }); H = (12 * H / (N * (N + 1)) - 3 * (N + 1)) / (1 - S.sum(Object.values(cnt).map(t => t ** 3 - t)) / (N ** 3 - N));
    return { H, p: S.pchiu(H, gs.length - 1) };
  },
  chisq2(t) { /* 2 x 2 table [[a,b],[c,d]], with the correction of Yates */
    const r = t.map(S.sum), c = [t[0][0] + t[1][0], t[0][1] + t[1][1]], N = r[0] + r[1], e = r.map(u => c.map(v => u * v / N)), y = Math.min(.5, Math.abs(t[0][0] - e[0][0])), part = t.map((u, i) => u.map((v, j) => (Math.abs(v - e[i][j]) - y) ** 2 / e[i][j]));
    const X = S.sum(part.flat()); return { X, e, part, p: S.pchiu(X, 1) };
  },
  fisher2(t) { const [[a, b], [c, d]] = t, r = a + b, k = a + c, N = r + c + d, lc = (n, j) => S.lgamma(n + 1) - S.lgamma(j + 1) - S.lgamma(n - j + 1), P = x => Math.exp(lc(k, x) + lc(N - k, r - x) - lc(N, r)), p0 = P(a); let s = 0; for (let x = Math.max(0, r + k - N); x <= Math.min(r, k); x++) if (P(x) <= p0 * (1 + 1e-7)) s += P(x); return Math.min(1, s); },
  bh(p) { const o = p.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]), m = p.length, r = []; let low = 1; o.forEach(([v, i], k) => { low = Math.min(low, v * m / (m - k)); r[i] = low; }); return r; },
  shapiro(x) { /* Royston 1995, for 12 values or more */
    const n = x.length, a = [...x].sort((u, v) => u - v), m = a.map((_, i) => S.qnorm((i + 1 - .375) / (n + .25))), mm = S.sum(m.map(v => v * v)), u = 1 / Math.sqrt(n), poly = (c, t) => c.reduceRight((s, v) => s * t + v, 0);
    const w1 = poly([m[n - 1] / Math.sqrt(mm), .221157, -.147981, -2.07119, 4.434685, -2.706056], u), w2 = poly([m[n - 2] / Math.sqrt(mm), .042981, -.293762, -1.752461, 5.682633, -3.582633], u);
    const phi = (mm - 2 * m[n - 1] ** 2 - 2 * m[n - 2] ** 2) / (1 - 2 * w1 * w1 - 2 * w2 * w2), w = m.map(v => v / Math.sqrt(phi)); w[n - 1] = w1; w[n - 2] = w2; w[0] = -w1; w[1] = -w2;
    const av = S.mean(a), W = S.sum(a.map((v, i) => v * w[i])) ** 2 / S.sum(a.map(v => (v - av) ** 2)), l = Math.log(n), mu = poly([-1.5861, -.31082, -.083751, .0038915], l), sg = Math.exp(poly([-.4803, -.082676, .0030302], l));
    return { W, p: 1 - S.pnorm((Math.log(1 - W) - mu) / sg) };
  },

  /* linear model: X without intercept column is given as a list of columns */
  solve(A, B) { /* Gauss-Jordan with pivoting; returns the inverse of A times B */
    const n = A.length, M = A.map((r, i) => [...r, ...B[i]]);
    for (let i = 0; i < n; i++) { let p = i; for (let j = i + 1; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; const d = M[i][i]; for (let k = i; k < M[i].length; k++) M[i][k] /= d; for (let j = 0; j < n; j++) if (j !== i) { const f = M[j][i]; if (f) for (let k = i; k < M[i].length; k++) M[j][k] -= f * M[i][k]; } }
    return M.map(r => r.slice(n));
  },
  eye: n => S.range(n).map(i => S.range(n).map(j => +(i === j))),
  lm(y, ...cols) {
    const X = [y.map(() => 1), ...cols], k = X.length, n = y.length, dot = (a, b) => { let s = 0; for (let i = 0; i < n; i++) s += a[i] * b[i]; return s; };
    const V = S.solve(X.map(a => X.map(b => dot(a, b))), S.eye(k)), xy = X.map(a => dot(a, y)), b = V.map(r => S.sum(r.map((v, i) => v * xy[i])));
    const fit = y.map((_, i) => S.sum(b.map((v, j) => v * X[j][i]))), res = y.map((v, i) => v - fit[i]), rss = dot(res, res), df = n - k, s2 = rss / df, my = S.mean(y), tss = S.sum(y.map(v => (v - my) ** 2)), se = b.map((_, i) => Math.sqrt(V[i][i] * s2)), t = b.map((v, i) => v / se[i]), r2 = 1 - rss / tss, F = (tss - rss) / (k - 1) / s2;
    return { b, se, t, p: t.map(v => S.pt2(v, df)), V, fit, res, rss, tss, df, s: Math.sqrt(s2), r2, adj: 1 - (1 - r2) * (n - 1) / df, F, pF: S.pfu(F, k - 1, df), ci(i) { const q = S.qt(.975, df); return [b[i] - q * se[i], b[i] + q * se[i]]; } };
  },
  breusch(res, x) { const f = S.lm(res.map(v => v * v), x), BP = res.length * f.r2; return { BP, p: S.pchiu(BP, 1) }; },
  hat(x) { const m = S.mean(x), s = S.sum(x.map(v => (v - m) ** 2)); return x.map(v => 1 / x.length + (v - m) ** 2 / s); },

  /* two crossed factors a and b (0/1 per observation): sums of squares of type I, II and III */
  twoway(y, a, b) {
    const s = v => v.map(u => u ? 1 : -1), A = s(a), B = s(b), AB = A.map((v, i) => v * B[i]), full = S.lm(y, A, B, AB), r = (...c) => c.length ? S.lm(y, ...c).rss : full.tss, both = r(A, B);
    const T = (ss, df = 1) => { const F = ss / df / (full.rss / full.df); return { ss, F, p: S.pfu(F, df, full.df) }; }, tr = a.map((v, i) => v * b[i]), int = T(both - full.rss);
    return { full, int, I: { a: T(full.tss - r(A)), b: T(r(A) - both) }, Irev: { b: T(full.tss - r(B)), a: T(r(B) - both) }, II: { a: T(r(B) - both), b: T(r(A) - both) },
      III: { a: T(r(B, AB) - full.rss), b: T(r(A, AB) - full.rss) }, IIItr: { a: T(r(b, tr) - full.rss), b: T(r(a, tr) - full.rss) } };
  },

  /* principal components of a table (rows are samples); works through the smaller of the two cross products */
  pca(M, scale = true) {
    const n = M.length, p = M[0].length, mu = S.range(p).map(j => S.mean(M.map(r => r[j]))), sd = S.range(p).map(j => scale ? S.sd(M.map(r => r[j])) || 1 : 1), Z = M.map(r => r.map((v, j) => (v - mu[j]) / sd[j]));
    const wide = p > n, k = wide ? n : p, C = S.range(k).map(() => new Array(k).fill(0));
    for (let i = 0; i < k; i++) for (let j = i; j < k; j++) { let s = 0; if (wide) for (let q = 0; q < p; q++) s += Z[i][q] * Z[j][q]; else for (let q = 0; q < n; q++) s += Z[q][i] * Z[q][j]; C[i][j] = C[j][i] = s / (n - 1); }
    const { val, vec } = S.eigen(C), K = Math.min(k, wide ? n - 1 : p), sdev = val.slice(0, K).map(v => Math.sqrt(Math.max(0, v)));
    let load, score; const top = Math.min(K, 4);
    if (wide) { score = S.range(n).map(i => S.range(top).map(c => vec[i][c] * sdev[c] * Math.sqrt(n - 1))); load = S.range(p).map(j => S.range(top).map(c => { let s = 0; for (let i = 0; i < n; i++) s += Z[i][j] * vec[i][c]; return s / (sdev[c] * Math.sqrt(n - 1)); })); }
    else { load = vec.map(r => r.slice(0, top)); score = Z.map(r => S.range(top).map(c => S.sum(r.map((v, j) => v * vec[j][c])))); }
    const tot = S.sum(val.map(v => Math.max(0, v))); return { sdev, share: sdev.map(v => v * v / tot), load, score, mu, sd };
  },
  eigen(A) { /* symmetric matrix, Jacobi rotations */
    const n = A.length, a = A.map(r => [...r]), v = S.eye(n);
    for (let sweep = 0; sweep < 30; sweep++) {
      let off = 0, dia = 0; for (let i = 0; i < n; i++) { dia += a[i][i] ** 2; for (let j = i + 1; j < n; j++) off += a[i][j] ** 2; } if (off < 1e-20 * dia) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) { if (!a[p][q]) continue; const th = (a[q][q] - a[p][p]) / (2 * a[p][q]), t = (th < 0 ? -1 : 1) / (Math.abs(th) + Math.sqrt(th * th + 1)), c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const x = a[k][p], y = a[k][q]; a[k][p] = c * x - s * y; a[k][q] = s * x + c * y; } for (let k = 0; k < n; k++) { const x = a[p][k], y = a[q][k]; a[p][k] = c * x - s * y; a[q][k] = s * x + c * y; } for (let k = 0; k < n; k++) { const x = v[k][p], y = v[k][q]; v[k][p] = c * x - s * y; v[k][q] = s * x + c * y; } }
    }
    const o = S.range(n).sort((i, j) => a[j][j] - a[i][i]); return { val: o.map(i => a[i][i]), vec: v.map(r => o.map(i => r[i])) };
  },

  min1(f, lo, hi, n = 60) { const g = (Math.sqrt(5) - 1) / 2; let c = hi - g * (hi - lo), d = lo + g * (hi - lo), fc = f(c), fd = f(d); for (let i = 0; i < n; i++) if (fc < fd) { hi = d; d = c; fd = fc; c = hi - g * (hi - lo); fc = f(c); } else { lo = c; c = d; fc = fd; d = lo + g * (hi - lo); fd = f(d); } return (lo + hi) / 2; },
  /* random intercept per unit, REML, as lmer(y ~ x + (1 | unit)). units: list of { x, y: [readings] };
     x is a property of the unit. Without x (all equal) only the mean is estimated. */
  lmm(units, withX = true) {
    const N = S.sum(units.map(u => u.y.length)), k = withX ? 2 : 1, st = units.map(u => ({ n: u.y.length, m: S.mean(u.y), x: u.x || 0 })), ssw = S.sum(units.map((u, i) => S.sum(u.y.map(v => (v - st[i].m) ** 2))));
    const at = r => { /* r = variance between units / variance within units */
      let a = 0, b = 0, c = 0, d = 0, e = 0, ld = 0; st.forEach(({ n, m, x }) => { const w = n / (1 + n * r); a += w; b += w * x; c += w * x * x; d += w * m; e += w * x * m; ld += Math.log(1 + n * r); });
      const D = withX ? a * c - b * b : a, b1 = withX ? (a * e - b * d) / D : 0, b0 = withX ? (d - b1 * b) / a : d / a, q = ssw + S.sum(st.map(({ n, m, x }) => n / (1 + n * r) * (m - b0 - b1 * x) ** 2)), s2 = q / (N - k);
      return { b0, b1, s2, se0: Math.sqrt(s2 * (withX ? c / D : 1 / a)), se1: withX ? Math.sqrt(s2 * a / D) : 0, dev: (N - k) * Math.log(s2) + ld + Math.log(D) };
    };
    const lr = S.min1(l => at(Math.exp(l)).dev, -14, 9), r = at(Math.exp(lr)).dev < at(0).dev - 1e-9 ? Math.exp(lr) : 0, o = at(r), t2 = r * o.s2;
    return { ...o, r, su: Math.sqrt(t2), sr: Math.sqrt(o.s2), ran: st.map(({ n, m, x }) => n * r / (1 + n * r) * (m - o.b0 - o.b1 * x)) };
  },
  nelder(f, x0, step, it = 220) {
    const n = x0.length; let P = [x0, ...x0.map((_, i) => x0.map((v, j) => v + (i === j ? step : 0)))].map(x => [f(x), x]);
    for (let t = 0; t < it; t++) { P.sort((a, b) => a[0] - b[0]); if (P[n][0] - P[0][0] < 1e-10) break; const c = x0.map((_, j) => S.sum(P.slice(0, n).map(p => p[1][j])) / n), go = k => { const x = c.map((v, j) => v + k * (P[n][1][j] - v)); return [f(x), x]; }; let r = go(-1);
      if (r[0] < P[0][0]) { const e = go(-2); P[n] = e[0] < r[0] ? e : r; } else if (r[0] < P[n - 1][0]) P[n] = r; else { const q = go(r[0] < P[n][0] ? -.5 : .5); if (q[0] < Math.min(r[0], P[n][0])) P[n] = q; else P = P.map((p, i) => { if (!i) return p; const x = p[1].map((v, j) => (v + P[0][1][j]) / 2); return [f(x), x]; }); } }
    return P.sort((a, b) => a[0] - b[0])[0];
  },
  /* yes/no data with a random intercept per subject (Laplace approximation), as glmer(..., binomial).
     subj: list of { x, k successes, n trials } */
  glmm(subj) {
    const x = subj.map(s => s.x), g = S.glm(x, subj.map(s => s.k), 'binomial', subj.map(s => s.n)), clean = v => Math.max(-6, Math.min(6, v));
    const dev = ([b0, b1, th]) => { const s = Math.abs(th); let d = 0; for (const { x, k, n } of subj) { const e = b0 + b1 * x; let u = 0; for (let i = 0; i < 50; i++) { const p = S.logistic(e + s * u), st = (s * (k - n * p) - u) / (s * s * n * p * (1 - p) + 1); u += st; if (Math.abs(st) < 1e-10) break; } const z = e + s * u, p = S.logistic(z), l1 = z > 30 ? z : Math.log(1 + Math.exp(z)); d += -2 * (k * z - n * l1) + u * u + Math.log(s * s * n * p * (1 - p) + 1); } return d; };
    let best = S.nelder(dev, [clean(g.b0), clean(g.b1), .8], .5); best = S.nelder(dev, best[1], .1);
    const v = best[1], h = 1e-3, H = S.range(3).map(i => S.range(3).map(j => { const q = (a, b) => { const w = [...v]; w[i] += a * h; w[j] += b * h; return dev(w); }; return (q(1, 1) - q(1, -1) - q(-1, 1) + q(-1, -1)) / (4 * h * h) / 2; }));
    const s = Math.abs(v[2]), K = s < .02 ? 2 : 3, C = S.solve(H.slice(0, K).map(r => r.slice(0, K)), S.eye(K)), se = Math.sqrt(C[1][1]); return { b0: v[0], b1: v[1], su: s, se1: se, p: S.p2(v[1] / se), ok: se > 0 && isFinite(se) && Math.abs(v[1]) < 12, glm: g };
  },

  /* time to event: t = days, e = 1 event or 0 censored */
  km(t, e) {
    const u = [...new Set(t)].sort((a, b) => a - b); let s = 1, v = 0; const o = [];
    for (const at of u) { let r = 0, d = 0, c = 0; t.forEach((x, i) => { if (x >= at) r++; if (x === at) e[i] ? d++ : c++; }); if (d) { s *= 1 - d / r; v += r > d ? d / (r * (r - d)) : 0; } const w = Math.exp(1.959964 * Math.sqrt(v)); o.push({ t: at, r, d, c, s, lo: s / w, hi: Math.min(1, s * w) }); }
    return o;
  },
  kmMedian(k) { const i = k.findIndex(r => r.s <= .5 + 1e-9); if (i < 0) return NaN; if (Math.abs(k[i].s - .5) < 1e-9) { const n = k.slice(i + 1).find(r => r.d); return n ? (k[i].t + n.t) / 2 : k[i].t; } return k[i].t; },
  logrank(t, e, g) {
    const u = [...new Set(t.filter((_, i) => e[i]))]; let O = 0, E = 0, V = 0; for (const at of u) { let r = 0, r1 = 0, d = 0, d1 = 0; t.forEach((x, i) => { if (x >= at) { r++; r1 += g[i]; } if (x === at && e[i]) { d++; d1 += g[i]; } }); O += d1; E += d * r1 / r; if (r > 1) V += d * r1 / r * (1 - r1 / r) * (r - d) / (r - 1); }
    const X = V ? (O - E) ** 2 / V : 0; return { X, p: S.pchiu(X, 1) };
  },
  cox(t, e, g) { /* one 0/1 covariate; no ties expected in simulated times */
    const ev = t.map((x, i) => [x, g[i], e[i]]).filter(r => r[2]).map(([x, z]) => { let a = 0, b = 0; t.forEach((y, j) => { if (y >= x) g[j] ? b++ : a++; }); return [z, a, b]; }); let b = 0, I = 0;
    for (let k = 0; k < 40; k++) { let U = 0; I = 0; for (const [z, n0, n1] of ev) { const p = n1 * Math.exp(b) / (n0 + n1 * Math.exp(b)); U += z - p; I += p * (1 - p); } if (!I) return { ok: false }; const s = Math.max(-1, Math.min(1, U / I)); b += s; if (Math.abs(s) < 1e-10) break; }
    const se = 1 / Math.sqrt(I); return { b, se, p: S.p2(b / se), ok: Math.abs(b) < 8 && isFinite(se) };
  }
});
if (typeof module !== 'undefined') module.exports = S;
