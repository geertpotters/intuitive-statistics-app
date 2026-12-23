/* Writes test data and the results of src/stats.js, to be compared with R (test/check.R),
   and one R script per experiment and setting, to check that the code shown in the app runs. */
const fs = require('fs'), S = require('../src/stats.js'); const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
let rows = ['case,kind,x,n,y'], res = ['case,name,value']; const g = S.rng(3);
const put = (c, o) => { for (const k in o) res.push(`${c},${k},${o[k]}`); };
for (let c = 1; c <= 12; c++) {
  const x = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], n = x.map(() => [10, 20, 100][c % 3]), y = x.map((d, i) => g.binom(n[i], S.logistic(3 - .6 * d)));
  x.forEach((d, i) => rows.push(`b${c},binomial,${d},${n[i]},${y[i]}`)); const f = S.glm(x, y, 'binomial', n);
  put('b' + c, { b0: f.b0, b1: f.b1, se0: f.se0, se1: f.se1, dev: S.devBinom(y, n, x.map(d => S.logistic(f.b0 + f.b1 * d))) });
  const X = [], Y = []; for (let d = 0; d < 6; d++) for (let i = 0; i < 5; i++) { X.push(d); Y.push(g.pois(2 * [.8, 1, 1.5, 2][c % 4] ** d)); }
  X.forEach((d, i) => rows.push(`p${c},poisson,${d},1,${Y[i]}`)); const p = S.glm(X, Y, 'poisson'); put('p' + c, { b0: p.b0, b1: p.b1, se0: p.se0, se1: p.se1 });
  const th = [.5, 1, 2, 5][c % 4], a = [], b = []; for (let i = 0; i < 12; i++) { a.push(g.negbin(10, th)); b.push(g.negbin(18, th)); }
  a.forEach(v => rows.push(`n${c},nb,0,1,${v}`)); b.forEach(v => rows.push(`n${c},nb,1,1,${v}`)); const t = S.twoCounts(a, b); put('n' + c, { est: t.est, seP: t.seP, seN: t.seN, theta: t.theta, disp: t.disp, pP: t.pP, pN: t.pN });
}
const mv = (n, f, m, v) => { const a = Array.from({ length: 200000 }, f); console.log(n.padEnd(14), 'mean', S.mean(a).toFixed(3), 'expected', m, ' variance', S.variance(a).toFixed(3), 'expected', v); };
mv('normal', () => g.norm(), 0, 1); mv('gamma(2)', () => g.gamma(2), 2, 2); mv('gamma(0.5)', () => g.gamma(.5), .5, .5); mv('poisson(70)', () => g.pois(70), 70, 70); mv('poisson(3)', () => g.pois(3), 3, 3); mv('negbin(10,2)', () => g.negbin(10, 2), 10, 60); mv('binom(20,.3)', () => g.binom(20, .3), 6, 4.2);
fs.writeFileSync(out + '/data.csv', rows.join('\n')); fs.writeFileSync(out + '/res.csv', res.join('\n'));
fs.writeFileSync(out + '/p.csv', 'z,p\n' + [0, .3, 1, 1.96, 2.9, 3.1, 5].map(z => z + ',' + S.p2(z)).join('\n'));
fs.writeFileSync(out + '/t.csv', 'v,t\n' + [8, 10, 20, 58, 118].map(v => v + ',' + S.t975(v)).join('\n'));
const vm = require('vm'), rd = f => fs.readFileSync(__dirname + '/../src/' + f, 'utf8'); const ctx = { console }; vm.createContext(ctx);
vm.runInContext('var T=k=>k;' + rd('stats.js') + rd('plot.js') + rd('experiments.js') + ';globalThis.EXP=EXP', ctx);
for (const id in ctx.EXP) { const E = ctx.EXP[id], d = Object.fromEntries(Object.entries(E.params).map(([k, v]) => [k, v.def])), sets = [d];
  for (const [k, v] of Object.entries(E.params)) if (v.opts) v.opts.forEach(o => o !== v.def && sets.push({ ...d, [k]: o }));
  sets.push(Object.fromEntries(Object.entries(E.params).map(([k, v]) => [k, v.opts ? v.def : v.vals ? v.vals[0] : v.min])));
  sets.push(Object.fromEntries(Object.entries(E.params).map(([k, v]) => [k, v.opts ? v.def : v.vals ? v.vals[v.vals.length - 1] : v.max])));
  sets.forEach((p, i) => fs.writeFileSync(`${out}/exp-${id}-${i}.R`, E.r(p) + '\n')); }
/* settings at random: nothing may crash or give NaN */
let bad = 0; const h = S.rng(9);
for (const id in ctx.EXP) for (let t = 0; t < 150; t++) { const E = ctx.EXP[id], p = {}; for (const [k, v] of Object.entries(E.params)) p[k] = v.opts ? v.opts[Math.floor(h.u() * v.opts.length)] : v.vals ? v.vals[Math.floor(h.u() * v.vals.length)] : +(v.min + Math.round(h.u() * (v.max - v.min) / v.step) * v.step).toFixed(4);
  const s = { p, seed: 1 + t, m: {} }; try { E.run('init', s); for (const a of E.acts) if (t % 25 === 0 || a !== 'many') { if (a === 'again') s.seed++; E.run(a, s); const o = E.draw(s, 350) + JSON.stringify(E.read(s)); if (/NaN|Infinity|undefined/.test(o)) throw Error('NaN after ' + a); } if (/NaN|Infinity|undefined/.test(E.draw(s, 350) + JSON.stringify(E.read(s)))) throw Error('NaN'); } catch (e) { if (bad++ < 12) console.log(id, JSON.stringify(p), e.message); } }
console.log('random settings that failed:', bad);
