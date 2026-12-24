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
/* the experiments: the R code behind every setting, and settings at random (nothing may crash or give NaN) */
const ED = process.env.EDITION ? `editions/${process.env.EDITION}/` : '';
const vm = require('vm'), path = require('path'), src = path.join(__dirname, '../src'), rd = f => fs.readFileSync(path.join(src, f), 'utf8'); const ctx = { console }; vm.createContext(ctx);
vm.runInContext('var LANG={};' + rd('lang/en.js') + (ED ? rd('lang/en-tools.js') : '') + 'var T=(k,v)=>{const m=/^exp\\.(\\d+\\.\\d+)\\.(.+)$/.exec(k);let t=(m?m[2]:k).split(".").reduce((a,q)=>a==null?a:a[q],m?LANG.en.exp[m[1]]:LANG.en);if(t===undefined){MISS.add(k);return k}return v&&typeof t==="string"?t.replace(/\\{(\\w+)\\}/g,(_,n)=>v[n]):t};var MISS=new Set();'
  + (ED ? ['edition.js', ED + 'texts.js', ...fs.readdirSync(path.join(src, ED + 'text/en')).sort().map(f => ED + 'text/en/' + f)].map(rd).join('\n') : '') + ['stats.js', 'models.js', 'cluster.js', 'plans.js', 'plot.js', 'experiments.js', 'story.js', ...(ED ? [ED + 'story.js'] : []), ...fs.readdirSync(path.join(src, 'modules')).sort().map(f => 'modules/' + f), ...(ED ? [ED + 'experiments.js'] : [])].map(rd).join('\n').replace(/^'use strict';$/gm, '') + ';for(const k in EXP)if(STORY.modules&&!STORY.modules.includes(+k.split(".")[0]))delete EXP[k];globalThis.EXP=EXP;globalThis.MISS=MISS;globalThis.TX=T', ctx);
const only = process.argv[3] && new RegExp('^(' + process.argv[3] + ')\\.'), IDS = Object.keys(ctx.EXP).filter(id => !only || only.test(id)); let bad = 0; const fail = (id, p, m) => { if (bad++ < 15) console.log(id, JSON.stringify(p), m); }, h = S.rng(9), one = a => a[Math.floor(h.u() * a.length)];
const look = (E, s) => { const o = [350, 900].map(w => E.draw(s, w)).join('') + JSON.stringify(E.read(s)) + E.r(s.p, s); const m = /.{0,60}(NaN|Infinity|undefined).{0,30}/.exec(o); if (m) throw Error(m[0]); return o; };
for (const id of IDS) {
  const E = ctx.EXP[id], d = Object.fromEntries(Object.entries(E.params).map(([k, v]) => [k, v.def])), sets = [d], end = i => Object.fromEntries(Object.entries(E.params).map(([k, v]) => [k, v.opts ? v.def : v.vals ? v.vals[i ? v.vals.length - 1 : 0] : i ? v.max : v.min]));
  for (const [k, v] of Object.entries(E.params)) if (v.opts) v.opts.forEach(o => o !== v.def && sets.push({ ...d, [k]: o }));
  sets.push(end(0), end(1)); sets.forEach((p, i) => { const s = { p, seed: 1, m: {} }; try { E.run('init', s); fs.writeFileSync(`${out}/exp-${id}-${i}.R`, E.r(p, s) + '\n'); } catch (e) { fail(id, p, e.stack.slice(0, 300)); } });
  for (const k of ['tab', 'title', 'lead', 'q', 'o', 'a', 'why', 'tries', 'find']) ctx.TX(`exp.${id}.${k}`); for (const a of E.acts) ctx.TX(`exp.${id}.acts.${a}`); for (const [k, v] of Object.entries(E.params)) { ctx.TX(`exp.${id}.params.${k}`); (v.opts || []).forEach(o => ctx.TX(`exp.${id}.opts.${k}.${o}`)); }
  const t0 = Date.now(); let runs = 0;
  for (let t = 0; t < 60; t++) {
    const p = Object.fromEntries(Object.entries(E.params).map(([k, v]) => [k, v.opts ? one(v.opts) : v.vals ? one(v.vals) : +(v.min + Math.round(h.u() * (v.max - v.min) / v.step) * v.step).toFixed(4)])), s = { p, seed: 1 + t, m: {} };
    try {
      E.run('init', s); let o = look(E, s); runs++; E.read(s).forEach(r => ctx.TX(`exp.${id}.reads.${r[0]}`));
      for (const a of E.acts) if (t % 20 === 0 || !/many|thousand/.test(a)) { if (a === 'again') s.seed++; E.run(a, s); o = look(E, s); }
      if (E.drag) for (let i = 0; i < 6; i++) { const g = [...o.matchAll(/data-grab="([^"]+)"/g)]; if (!g.length) break; E.drag(s, one(g)[1], h.u() * 1000 - 50, h.u() * 500 - 50); o = look(E, s); }
      if (E.pick) for (let i = 0; i < 8; i++) { const g = [...o.matchAll(/data-pick="([^"]*)"/g)]; if (!g.length) break; E.pick(s, one(g)[1]); o = look(E, s); }
    } catch (e) { fail(id, p, e.stack.slice(0, 400)); }
  }
  const ms = (Date.now() - t0) / 60; if (ms > 400) console.log(id, 'slow:', ms.toFixed(0), 'ms per setting');
}
console.log('random settings that failed:', bad); if (ctx.MISS.size) { console.log('texts missing in en.js:', [...ctx.MISS].join(' ')); bad++; } if (bad) process.exitCode = 1;
