/* One entry per experiment, in modules/<number>.js.
   params  what the learner can change (min/max/step, or vals for a fixed list, or opts for a choice)
   acts    the buttons
   run     draws new data; act is 'init' when the page opens or a setting changes, else the button
   draw    returns SVG for a figure of width w
   read    returns [key, value, colour class?] for the numbers next to the figure
   r       returns tidyverse code with the current settings
   drag    (optional) an element with data-grab was moved to pixel x, y of its drawing
   pick    (optional) a button with data-pick in the figure was pressed, or a text typed
   Later, a learner's own data (CSV) can replace what run() puts in s.m. */
'use strict';
const EXP = {};
const f0 = v => v.toFixed(0), f1 = v => v.toFixed(1), f2 = v => v.toFixed(2);
const pfmt = p => p < 0.001 ? '< 0.001' : p.toFixed(3);
const R = (...l) => l.join('\n');
const HEAD = seed => R('library(tidyverse)', `set.seed(${seed})`, '');
/* ---------- shared by the modules ---------- */
const neg = v => String(v).replace(/-/g, '−'), n1 = v => neg(f1(v)), n2 = v => neg(f2(v)), n3 = v => neg(v.toFixed(3));
const iv = (a, b, f = n2) => `${f(a)} – ${f(b)}`;
const CL = () => typeof lang !== 'undefined' && lang === 'fr' ? '\u00a0:' : ':'; /* French puts a space before a colon */
const labs = id => (k, v) => T(`exp.${id}.lab.${k}`, v);
const pct = v => (100 * v).toFixed(0) + '%';
const psay = p => p < 0.001 ? 'p < 0.001' : 'p = ' + p.toFixed(3);
const vec = (a, d = 1) => `c(${a.map(v => +(+v).toFixed(d)).join(', ')})`;
const gexp = g => -Math.log(1 - g.u());
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const legend = (...l) => `<p class="legend">${l.map(([c, t]) => `<span><span class="k ${c}"></span>${esc(t)}</span>`).join('')}</p>`;
const wrap2 = (...a) => `<div class="two">${a.join('')}</div>`;
const halves = w => w > 640 ? [Math.floor((w - 16) / 2), Math.floor((w - 16) / 2), true] : [w, w, false];
const minmax = (a, pad = 0.05) => { const lo = Math.min(...a), hi = Math.max(...a), d = (hi - lo || 1) * pad; return [lo - d, hi + d]; };
/* counts per bin; bars are drawn from the baseline of plot p */
const bins = (data, lo, bw) => { const c = {}; for (const v of data) { const i = Math.floor((v - lo) / bw + 1e-9); c[i] = (c[i] || 0) + 1; } return c; };
const topOf = c => Math.max(1, ...Object.values(c));
const bars = (p, c, lo, bw, cls, k = 1, from = null) => { for (const i in c) { const a = p.sx(lo + i * bw), b = p.sx(lo + (+i + 1) * bw), base = from ? p.sy((from[i] || 0) * k) : p.y0, y = base - (p.y0 - p.sy(c[i] * k)); p.add(`<rect class="bar ${cls}" x="${(a + .5).toFixed(1)}" y="${y.toFixed(1)}" width="${Math.max(.8, b - a - 1).toFixed(1)}" height="${Math.max(0, base - y).toFixed(1)}"/>`); } return p; };
/* horizontal boxplot with its middle at pixel y */
const boxplot = (p, data, y, h, cls = '') => {
  const q = [.25, .5, .75].map(v => S.quantile(data, v)), w = 1.5 * (q[2] - q[0]), inn = data.filter(v => v >= q[0] - w && v <= q[2] + w), X = v => p.sx(v).toFixed(1);
  p.add(`<path class="line ink thin" d="M${X(Math.min(...inn))} ${y}H${X(q[0])}M${X(q[2])} ${y}H${X(Math.max(...inn))}"/><rect class="box ${cls}" x="${X(q[0])}" y="${y - h / 2}" width="${Math.max(1, p.sx(q[2]) - p.sx(q[0])).toFixed(1)}" height="${h}"/><path class="line ink" d="M${X(q[1])} ${y - h / 2}V${y + h / 2}"/>`);
  data.filter(v => v < q[0] - w || v > q[2] + w).forEach(v => p.add(`<circle class="pt ink" cx="${X(v)}" cy="${y}" r="3.5"/>`)); return p;
};
/* an interval with its estimate, at height y of the plot */
const interval = (p, y, lo, hi, m, c, r = 6) => p.clip(() => p.path([[Math.max(lo, p.x[0] - 1e6), y], [hi, y]], 'line fat ' + c)).dot(Math.max(p.x[0], Math.min(p.x[1], m)), y, r, 'pt ' + c);
/* a figure with labelled intervals below each other; rows are [label, lo, hi, estimate, colour] */
const intervals = (w, xl, truth, rows, { x, fx = neg, logx = false } = {}) => { const n = rows.length, p = new Plot({ w, h: 60 + 42 * n, ml: 14, x: x || minmax([...rows.flatMap(r => [r[1], r[2]]), truth], .08), y: [.4, n + .75], mt: 12, logx }); p.axes({ xl, yt: null, fx, xt: logx ? [.01, .1, 1, 10, 100, 1000].filter(v => v >= x[0] && v <= x[1]) : undefined }).v(truth, 'truth'); rows.forEach((r, i) => { interval(p, n - i, ...r.slice(1, 5)); p.text(p.x0, p.sy(n - i) - 13, r[0], 'lab strong bg'); }); return p.svg(xl); };
const dash = (p, x1, y1, x2, y2, c = 'drop') => p.add(`<path class="${c}" d="M${p.sx(x1).toFixed(1)} ${p.sy(y1).toFixed(1)}L${p.sx(x2).toFixed(1)} ${p.sy(y2).toFixed(1)}"/>`);
/* a point that can be dragged or moved with the arrow keys */
const grab = (p, x, y, id, c, label, r = 8) => p.add(`<circle class="${c} grab" cx="${p.sx(x).toFixed(1)}" cy="${p.sy(y).toFixed(1)}" r="${r}" data-grab="${id}" tabindex="0" role="slider" aria-label="${esc(label)}" aria-valuetext="${esc(label)}"/>`);
const back = (p, px, py) => [p.x[0] + (px - p.x0) / (p.x1 - p.x0) * (p.x[1] - p.x[0]), p.y[0] + (p.y0 - py) / (p.y0 - p.y1) * (p.y[1] - p.y[0])];
const hold = (v, a, b) => Math.max(a, Math.min(b, v));
const table = (head, rows, cap = '') => `<div class="tbl"><table>${cap ? `<caption>${esc(cap)}</caption>` : ''}<thead><tr>${head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => i ? `<td${c && c.c ? ` class="${c.c}"` : ''}>${c && c.html !== undefined ? c.html : esc(c && c.v !== undefined ? c.v : c)}</td>` : `<th scope="row">${c && c.html !== undefined ? c.html : esc(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const pick = (v, text, on = false, cls = '') => `<button type="button" class="opt ${cls}${on ? ' on' : ''}" data-pick="${esc(v)}" aria-pressed="${on}">${esc(text)}</button>`;
if (typeof module !== 'undefined') module.exports = EXP;
