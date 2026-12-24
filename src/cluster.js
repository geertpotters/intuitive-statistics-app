/* Grouping: k-means, trees, and ways to judge the groups. A matrix is a list of rows. */
'use strict';
Object.assign(S, {
  d2: (a, b) => { let s = 0; for (let j = 0; j < a.length; j++) s += (a[j] - b[j]) ** 2; return s; },
  nearest: (X, C) => X.map(x => { let b = 0, m = Infinity; C.forEach((c, j) => { const d = S.d2(x, c); if (d < m) { m = d; b = j; } }); return b; }),
  centres: (X, grp, C) => C.map((c, j) => { const own = X.filter((_, i) => grp[i] === j); return own.length ? c.map((_, q) => S.mean(own.map(r => r[q]))) : c; }),
  within: (X, grp, C) => S.sum(X.map((x, i) => S.d2(x, C[grp[i]]))),
  drawCentres: (X, k, g) => S.shuffle(S.range(X.length), g).slice(0, k).map(i => [...X[i]]),
  kmeans(X, k, g, starts = 10) { /* the best of several starts */
    let best = null; const n = X.length, p = X[0].length;
    for (let s = 0; s < starts; s++) {
      const C = S.drawCentres(X, k, g), grp = new Int32Array(n).fill(-1);
      for (let it = 0; it < 60; it++) {
        let moved = false; const cnt = new Array(k).fill(0), sum = C.map(() => new Array(p).fill(0));
        for (let i = 0; i < n; i++) { let b = 0, m = Infinity; for (let j = 0; j < k; j++) { let d = 0; for (let q = 0; q < p; q++) { const v = X[i][q] - C[j][q]; d += v * v; } if (d < m) { m = d; b = j; } } if (grp[i] !== b) { grp[i] = b; moved = true; } cnt[b]++; for (let q = 0; q < p; q++) sum[b][q] += X[i][q]; }
        if (!moved) break; for (let j = 0; j < k; j++) if (cnt[j]) for (let q = 0; q < p; q++) C[j][q] = sum[j][q] / cnt[j];
      }
      const w = S.within(X, grp, C); if (!best || w < best.w - 1e-12) best = { grp: [...grp], C, w };
    }
    return best;
  },
  distances: X => X.map(a => X.map(b => Math.sqrt(S.d2(a, b)))),
  /* agglomerative tree by the rule of Lance and Williams; nodes 0..n-1 are the leaves, node n+i is merge i. As hclust() in R */
  hclust(X, link) {
    const n = X.length, w = link === 'ward', D = S.distances(X).map(r => r.map(v => w ? v * v : v)), at = S.range(n), size = new Array(n).fill(1), live = new Set(at), merges = [];
    while (live.size > 1) {
      let a = -1, b = -1, m = Infinity; for (const i of live) for (const j of live) if (i < j && D[i][j] < m) { m = D[i][j]; a = i; b = j; }
      for (const q of live) if (q !== a && q !== b) { const x = D[a][q], y = D[b][q], A = size[a], B = size[b], Q = size[q]; D[a][q] = D[q][a] = link === 'single' ? Math.min(x, y) : link === 'complete' ? Math.max(x, y) : link === 'average' ? (A * x + B * y) / (A + B) : ((A + Q) * x + (B + Q) * y - Q * m) / (A + B + Q); }
      merges.push({ a: at[a], b: at[b], h: w ? Math.sqrt(m) : m }); at[a] = n + merges.length - 1; size[a] += size[b]; live.delete(b);
    }
    return merges;
  },
  cutree(merges, k) { /* group of every leaf, numbered in the order of the leaves */
    const n = merges.length + 1, up = S.range(2 * n - 1), top = i => { while (up[i] !== i) i = up[i]; return i; }; merges.slice(0, n - k).forEach((m, i) => { up[m.a] = up[m.b] = n + i; }); const seen = []; return S.range(n).map(i => { const t = top(i); if (!seen.includes(t)) seen.push(t); return seen.indexOf(t); });
  },
  /* agreement between two groupings, corrected for chance (Hubert and Arabie) */
  rand(a, b) { const c2 = v => v * (v - 1) / 2, t = {}, x = {}, y = {}; a.forEach((v, i) => { const k = v + ',' + b[i]; t[k] = (t[k] || 0) + 1; x[v] = (x[v] || 0) + 1; y[b[i]] = (y[b[i]] || 0) + 1; }); const f = o => S.sum(Object.values(o).map(c2)), T = f(t), A = f(x), B = f(y), e = A * B / c2(a.length), m = (A + B) / 2; return m === e ? 1 : (T - e) / (m - e); },
  silhouette(D, grp) { const ks = [...new Set(grp)]; return grp.map((g, i) => { const m = {}; let own = 0; for (const k of ks) { let s = 0, n = 0; for (let j = 0; j < grp.length; j++) if (grp[j] === k && j !== i) { s += D[i][j]; n++; } if (k === g) own = n; m[k] = n ? s / n : 0; } if (!own) return 0; const a = m[g], b = Math.min(...ks.filter(k => k !== g).map(k => m[k])); return (b - a) / Math.max(a, b); }); },
  /* gap statistic as clusGap() in R: log of the summed distances within groups, against a structureless cloud in a box along the principal axes */
  spreadIn(D, grp) { const k = Math.max(...grp) + 1, s = new Array(k).fill(0), n = new Array(k).fill(0); for (let i = 0; i < grp.length; i++) { n[grp[i]]++; for (let j = 0; j < i; j++) if (grp[i] === grp[j]) s[grp[i]] += D[i][j]; } return S.sum(s.map((v, j) => n[j] ? v / n[j] : 0)); },
  gap(X, K, g, B = 20, starts = 3) {
    const P = S.pca(X, false), sc = X.map(r => P.load[0].map((_, c) => S.sum(r.map((v, j) => (v - P.mu[j]) * P.load[j][c])))), lo = sc[0].map((_, c) => Math.min(...sc.map(r => r[c]))), hi = sc[0].map((_, c) => Math.max(...sc.map(r => r[c])));
    const W = Y => { const D = S.distances(Y); return S.range(K).map(i => Math.log(S.spreadIn(D, i ? S.kmeans(Y, i + 1, g, starts).grp : Y.map(() => 0)))); }, own = W(X), ref = S.range(B).map(() => W(X.map(() => lo.map((l, c) => l + (hi[c] - l) * g.u()))));
    const gap = own.map((v, i) => S.mean(ref.map(r => r[i])) - v), se = own.map((_, i) => { const r = ref.map(q => q[i]); return S.sd(r) * Math.sqrt((B - 1) / B) * Math.sqrt(1 + 1 / B); });
    let top = gap.findIndex((v, i) => i === K - 1 || gap[i + 1] <= v), k = gap.findIndex(v => v >= gap[top] - se[top]) + 1; return { gap, se, k };
  }
});
if (typeof module !== 'undefined') module.exports = S;
