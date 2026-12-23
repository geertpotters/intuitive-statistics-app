/* Statistical functions. No text and no drawing in this file. */
'use strict';
const S = {
  /* seeded generator (mulberry32), so a setting can be repeated exactly */
  rng(seed) {
    let a = (seed * 2654435761) >>> 0, spare = null;
    const u = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const norm = () => {
      if (spare !== null) { const z = spare; spare = null; return z; }
      let x, y, r;
      do { x = 2 * u() - 1; y = 2 * u() - 1; r = x * x + y * y; } while (r >= 1 || r === 0);
      const f = Math.sqrt(-2 * Math.log(r) / r);
      spare = y * f; return x * f;
    };
    const gamma = k => { /* Marsaglia and Tsang */
      if (k < 1) return gamma(k + 1) * Math.pow(1 - u(), 1 / k);
      const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d);
      for (;;) {
        const x = norm(), v = Math.pow(1 + c * x, 3);
        if (v > 0 && Math.log(1 - u()) < 0.5 * x * x + d - d * v + d * Math.log(v)) return d * v;
      }
    };
    const pois = m => { /* Knuth, in pieces of at most 30 */
      let k = 0;
      while (m > 0) {
        const part = Math.min(m, 30); m -= part;
        const L = Math.exp(-part); let p = 1 - u();
        while (p > L) { k++; p *= 1 - u(); }
      }
      return k;
    };
    const binom = (n, p) => { let k = 0; for (let i = 0; i < n; i++) if (u() < p) k++; return k; };
    const negbin = (m, theta) => pois(gamma(theta) * m / theta);
    return { u, norm, gamma, pois, binom, negbin };
  },
  mean: x => x.reduce((a, b) => a + b, 0) / x.length,
  variance(x) { const m = S.mean(x); return x.reduce((a, b) => a + (b - m) * (b - m), 0) / (x.length - 1); },
  sd: x => Math.sqrt(S.variance(x)),
  dnorm: (x, m = 0, s = 1) => Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI)),
  lgamma(x) { /* Lanczos, g = 7 */
    if (x < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * x)) - S.lgamma(1 - x);
    x -= 1;
    const g = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
      -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    let a = g[0]; const t = x + 7.5;
    for (let i = 1; i < 9; i++) a += g[i] / (x + i);
    return 0.5 * Math.log(2 * Math.PI) + (x + 0.5) * Math.log(t) - t + Math.log(a);
  },
  dpois: (k, m) => Math.exp(k * Math.log(m) - m - S.lgamma(k + 1)),
  /* two-sided p-value of a z statistic; series near zero, continued fraction in the tail */
  p2(z) {
    z = Math.abs(z);
    if (z < 3) {
      let t = z, s = z;
      for (let i = 1; i < 200; i++) { t *= z * z / (2 * i + 1); s += t; if (t < 1e-17 * s) break; }
      return Math.max(0, 1 - 2 * s * S.dnorm(z));
    }
    let f = z;
    for (let i = 100; i > 0; i--) f = z + i / f;
    return 2 * S.dnorm(z) / f;
  },
  /* 97.5% point of Student's t (Cornish-Fisher expansion), good from about 8 degrees of freedom */
  t975(v) {
    const z = 1.959963984540054, z2 = z * z;
    return z + z * (z2 + 1) / (4 * v) + z * ((5 * z2 + 16) * z2 + 3) / (96 * v ** 2) + z * (((3 * z2 + 19) * z2 + 17) * z2 - 15) / (384 * v ** 3);
  },
  logistic: e => 1 / (1 + Math.exp(-e)),
  logit: p => Math.log(p / (1 - p)),
  /* GLM with one predictor, fitted by iteratively reweighted least squares.
     family 'binomial': y successes out of n; family 'poisson': y counts */
  glm(x, y, family, n) {
    const bin = family === 'binomial', N = x.length;
    let eta = y.map((v, i) => bin ? S.logit((v + 0.5) / (n[i] + 1)) : Math.log(v + 0.1));
    let b0 = 0, b1 = 0, v0 = 0, v1 = 0, ok = false;
    for (let it = 0; it < 60; it++) {
      let sw = 0, sx = 0, sxx = 0, sz = 0, sxz = 0;
      for (let i = 0; i < N; i++) {
        const m = bin ? S.logistic(eta[i]) : Math.exp(eta[i]);
        const w = Math.max(1e-12, bin ? n[i] * m * (1 - m) : m);
        const z = eta[i] + (bin ? (y[i] - n[i] * m) : (y[i] - m)) / w;
        sw += w; sx += w * x[i]; sxx += w * x[i] * x[i]; sz += w * z; sxz += w * x[i] * z;
      }
      const D = sw * sxx - sx * sx, c1 = (sw * sxz - sx * sz) / D, c0 = (sz - c1 * sx) / sw;
      v0 = sxx / D; v1 = sw / D;
      const change = Math.abs(c0 - b0) + Math.abs(c1 - b1);
      b0 = c0; b1 = c1; eta = x.map(v => b0 + b1 * v);
      if (!isFinite(b0 + b1)) break;
      if (change < 1e-9) { ok = true; break; }
    }
    return { b0, b1, se0: Math.sqrt(v0), se1: Math.sqrt(v1), ok };
  },
  devBinom(y, n, mu) {
    const t = (a, b) => a === 0 ? 0 : a * Math.log(a / b);
    return 2 * y.reduce((s, v, i) => s + t(v, n[i] * mu[i]) + t(n[i] - v, n[i] * (1 - mu[i])), 0);
  },
  ols(x, y) {
    const mx = S.mean(x), my = S.mean(y); let a = 0, b = 0;
    x.forEach((v, i) => { a += (v - mx) * (y[i] - my); b += (v - mx) ** 2; });
    return { b1: a / b, b0: my - a / b * mx };
  },
  /* two groups of counts: Poisson and negative binomial estimates of the log rate ratio.
     With a group as only predictor the fitted means are the group means, whatever theta is. */
  twoCounts(a, b) {
    const ma = S.mean(a), mb = S.mean(b);
    if (ma === 0 || mb === 0) return null;
    const est = Math.log(mb / ma), seP = Math.sqrt(1 / (ma * a.length) + 1 / (mb * b.length));
    const ll = lt => { const th = Math.exp(lt); let s = 0;
      for (const [d, m] of [[a, ma], [b, mb]]) {
        s += d.length * (th * Math.log(th / (th + m)) - S.lgamma(th));
        for (const y of d) s += S.lgamma(th + y) + y * Math.log(m / (th + m));
      } return s; };
    let lo = -4, hi = 9; const g = (Math.sqrt(5) - 1) / 2;
    let c = hi - g * (hi - lo), d = lo + g * (hi - lo), fc = ll(c), fd = ll(d);
    while (hi - lo > 1e-5) {
      if (fc > fd) { hi = d; d = c; fd = fc; c = hi - g * (hi - lo); fc = ll(c); }
      else { lo = c; c = d; fc = fd; d = lo + g * (hi - lo); fd = ll(d); }
    }
    const theta = Math.exp((lo + hi) / 2);
    const seN = Math.sqrt((1 / ma + 1 / theta) / a.length + (1 / mb + 1 / theta) / b.length);
    /* residual deviance of the Poisson model over its degrees of freedom: near 1 when Poisson fits */
    const dv = (d, m) => 2 * d.reduce((s, y) => s + (y ? y * Math.log(y / m) : 0) - (y - m), 0);
    const disp = (dv(a, ma) + dv(b, mb)) / (a.length + b.length - 2);
    return { est, seP, seN, theta, disp, pP: S.p2(est / seP), pN: S.p2(est / seN) };
  }
};
if (typeof module !== 'undefined') module.exports = S;
