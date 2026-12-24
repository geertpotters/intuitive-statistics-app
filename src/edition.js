/* Helpers for the editions in src/editions/, loaded before their own files. */
'use strict';
/* adds the texts of an edition to those of a language; a text that is not given stays as it was */
const merge = (a, b) => { for (const k in b) a[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge(a[k], b[k]) : a[k] = b[k]; return a; };
/* replaces words in all texts of a, whatever their depth: a list of [word, new word], used in that order */
const swap = (a, words) => { for (const k in a) a[k] = typeof a[k] === 'string' ? words.reduce((t, [x, y]) => t.split(x).join(y), a[k]) : a[k] && typeof a[k] === 'object' ? swap(a[k], words) : a[k]; return a; };
/* after words have changed, the continuation lines and the comments of R code line up again as they did before */
const realign = (was, now) => {
  const A = was.split('\n'), B = now.split('\n'); if (A.length !== B.length) return now; let open = []; const gap = l => /^(.*?\S)(\s+)#/.exec(l);
  A.forEach((a, i) => {
    const ind = a.length - a.trimStart().length, top = open[open.length - 1]; let b = B[i]; if (ind > 2 && top && ind === top[1]) b = ' '.repeat(top[2]) + b.trimStart(); B[i] = b; let q = '';
    const scan = (l, f) => { q = ''; for (let j = 0; j < l.length; j++) { const c = l[j]; if (q) { if (c === q) q = ''; } else if (c === '"' || c === "'") q = c; else if (c === '#') break; else if ('({['.includes(c)) f(1, j); else if (')}]'.includes(c)) f(0, j); } };
    const pa = [], pb = []; scan(a, (o, j) => pa.push([o, j])); scan(b, (o, j) => pb.push([o, j])); pa.forEach(([o, j], k) => { if (o) open.push([i, j + 1, pb[k] ? pb[k][1] + 1 : j + 1]); else open.pop(); });
  });
  const want = {}; A.forEach((a, i) => { const m = gap(a), n = gap(B[i]); if (m && n && m[2].length > 1) { const c = m[0].length; want[c] = Math.max(want[c] || 0, n[1].length + Math.min(3, m[2].length)); } });
  return B.map((b, i) => { const m = gap(A[i]), n = gap(b); return m && n && m[2].length > 1 ? n[1].padEnd(want[m[0].length]) + b.slice(n[0].length - 1) : b; }).join('\n');
};
/* the R code of these experiments in the words of the edition: a list of [word, new word]; the first word that fits wins */
const reword = (ids, words) => {
  const esc_ = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), W = words.map(([a]) => (/^\w/.test(a) ? '(?<![\\w.])' : '') + esc_(a) + (/\w$/.test(a) ? '(?!\\w)' : '')), re = new RegExp(W.map(w => `(${w})`).join('|'), 'g');
  ids.split(' ').forEach(id => { const old = EXP[id].r; EXP[id].r = (p, s) => { const was = old(p, s); return realign(was, was.replace(re, (...m) => words[m.slice(1, words.length + 1).findIndex(v => v !== undefined)][1])); }; });
};
