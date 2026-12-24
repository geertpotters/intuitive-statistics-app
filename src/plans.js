/* Power and sample size for the usual designs. An entry of PLANS has
     p      its numbers: { name: [starting value, smallest, largest] }
     power  (p, n, a) => the power with n units per group (or pairs, blocks, pots, subjects...)
     eff    [the number that is the effect, its value for "no effect", its most extreme value]
     count  (n, p) => what you have to buy or measure in all: { name: number }
   No text and no drawing in this file. */
'use strict';
Object.assign(S, {
  powerL(L, v, a = 0.05) { const c = S.qt(1 - a / 2, v); return S.overScale(s => 1 - S.pnorm(c * s - L), v, 120); },
  /* the smallest n (not yet rounded) for which the power f(n) is high enough */
  solveN(f, target, lo = 2) { if (f(lo) >= target) return lo; let hi = lo * 2; while (f(hi) < target) { hi *= 2; if (hi > 1e7) return NaN; } lo = hi / 2; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; f(m) < target ? lo = m : hi = m; } return hi; }
});
const PLANS = (() => {
  const z = a => S.qnorm(1 - a / 2), T2 = (d, sd, n, a) => S.powerL(Math.abs(d) / sd * Math.sqrt(n / 2), 2 * n - 2, a), T1 = (d, sd, n, a) => S.powerL(Math.abs(d) / sd * Math.sqrt(n), n - 1, a), D = [2, 1e-6, 1e6], SD = [3, 1e-6, 1e6], far = p => ['d', 0, 30 * (p.sd || p.ss + p.sp)];
  return {
    two: { p: { d: D, sd: SD }, power: (p, n, a) => T2(p.d, p.sd, n, a), eff: far, count: n => ({ all: 2 * n }) },
    paired: { p: { d: D, sd: SD, r: [.7, -.95, .99] }, power: (p, n, a) => T1(p.d, p.sd * Math.sqrt(2 * (1 - p.r)), n, a), eff: far, count: n => ({ meas: 2 * n }) },
    block: { p: { d: D, sd: SD, sb: [2, 0, 1e6] }, bad: p => p.sb >= p.sd ? 'sb' : '', power: (p, n, a) => T1(p.d, Math.sqrt(2 * (p.sd ** 2 - p.sb ** 2)), n, a), eff: far, count: n => ({ all: 2 * n }) },
    multi: { p: { d: D, sd: SD, k: [2, 1, 50] }, power: (p, n, a) => T2(p.d, p.sd, n, a / p.k), eff: far, count: (n, p) => ({ all: (p.k + 1) * n }) },
    main: { p: { d: D, sd: SD }, power: (p, n, a) => T2(p.d, p.sd, 2 * n, a), eff: far, lo: 1.5, count: n => ({ all: 4 * n }) },
    inter: { p: { d: D, sd: SD }, power: (p, n, a) => T2(p.d, Math.SQRT2 * p.sd, n, a), eff: far, count: n => ({ all: 4 * n }) },
    nested: { p: { d: D, sp: [1.5, 0, 1e6], ss: [2.6, 1e-6, 1e6], m: [5, 1, 1000] }, power: (p, n, a) => T2(p.d, Math.sqrt(p.sp ** 2 + p.ss ** 2 / p.m), n, a), eff: far, count: (n, p) => ({ pots: 2 * n, all: 2 * n * p.m }) },
    prop: { p: { p1: [.7, .001, .999], p2: [.85, .001, .999] }, bad: p => p.p1 === p.p2 ? 'p2' : '', power: (p, n, a) => { const m = (p.p1 + p.p2) / 2; return S.pnorm((Math.sqrt(n) * Math.abs(p.p1 - p.p2) - z(a) * Math.sqrt(2 * m * (1 - m))) / Math.sqrt(p.p1 * (1 - p.p1) + p.p2 * (1 - p.p2))); }, eff: p => ['p2', p.p1, p.p2 > p.p1 ? .9999 : .0001], count: n => ({ all: 2 * n }) },
    count: { p: { m1: [10, .001, 1e6], m2: [6, .001, 1e6], th: [2, .01, 1e6] }, bad: p => p.m1 === p.m2 ? 'm2' : '', power: (p, n, a) => S.pnorm(Math.abs(Math.log(p.m1 / p.m2)) * Math.sqrt(n / (1 / p.m1 + 1 / p.m2 + 2 / p.th)) - z(a)), eff: p => ['m2', p.m1, p.m2 > p.m1 ? p.m1 * 1e4 : p.m1 / 1e4], count: n => ({ all: 2 * n }) },
    /* n counts the subjects of both groups together; only those with an event carry information */
    surv: { p: { hr: [.5, .01, 100], ev: [60, 1, 100] }, bad: p => p.hr === 1 ? 'hr' : '', power: (p, n, a) => S.pnorm(Math.sqrt(n * p.ev / 100) / 2 * Math.abs(Math.log(p.hr)) - z(a)), eff: p => ['hr', 1, p.hr > 1 ? 1e4 : 1e-4], count: (n, p) => ({ events: Math.floor(n * p.ev / 100 + 1e-9) }) },
    cor: { p: { r: [.3, -.99, .99] }, bad: p => p.r === 0 ? 'r' : '', power: (p, n, a) => { const r = Math.abs(p.r), t = S.qt(1 - a / 2, n - 2), c = Math.atanh(Math.sqrt(t * t / (t * t + n - 2))), q = Math.atanh(r) + r / (2 * (n - 1)); return S.pnorm((q - c) * Math.sqrt(n - 3)) + S.pnorm((-q - c) * Math.sqrt(n - 3)); }, eff: p => ['r', 0, p.r < 0 ? -.9999 : .9999], lo: 4, count: () => ({}) }
  };
})();
/* the number of units for a wanted power */
const planN = (k, p, pw = .8, a = .05) => S.solveN(n => PLANS[k].power(p, n, a), pw, PLANS[k].lo || 2);
/* the smallest effect that n units can show with that power (NaN when no effect is large enough) */
const planEff = (k, p, n, pw = .8, a = .05) => {
  const [key, no, max] = PLANS[k].eff(p), at = q => key === 'm2' || key === 'hr' ? no * (max / no) ** q : no + (max - no) * q, f = q => PLANS[k].power({ ...p, [key]: at(q) }, n, a);
  let v = 1; while (v <= 80 && !(f(v / 80) >= pw)) v++; if (v > 80) return NaN; let u = (v - 1) / 80; v /= 80; for (let i = 0; i < 40; i++) { const m = (u + v) / 2; f(m) < pw ? u = m : v = m; } return at(v);
};
/* what you really take: whole units (for survival: enough subjects for a whole number of events) */
const planUp = (k, p, n) => k === 'surv' ? Math.ceil(Math.ceil(n * p.ev / 100 - 1e-6) / (p.ev / 100) - 1e-9) : Math.ceil(n - 1e-6);
if (typeof module !== 'undefined') module.exports = { PLANS, planN, planEff, planUp };
