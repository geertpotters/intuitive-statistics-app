/* A small SVG plot: scales, axes, marks. Colours come from CSS classes. */
'use strict';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const niceTicks = (a, b, n) => {
  const raw = (b - a) / n, p = 10 ** Math.floor(Math.log10(raw)), f = raw / p;
  const st = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p, t = [];
  for (let v = Math.ceil(a / st - 1e-9) * st; v <= b + st * 1e-9; v += st) t.push(Math.round(v / st) * st);
  return t.map(v => +v.toPrecision(10));
};
class Plot {
  constructor(o) {
    Object.assign(this, { ml: 46, mr: 14, mt: 12, mb: 44, x: [0, 1], y: [0, 1] }, o);
    this.b = ''; this.x0 = this.ml; this.x1 = this.w - this.mr; this.y0 = this.h - this.mb; this.y1 = this.mt;
  }
  sx(v) { const [a, b] = this.x, f = this.logx ? Math.log(v / a) / Math.log(b / a) : (v - a) / (b - a); return this.x0 + f * (this.x1 - this.x0); }
  sy(v) { const [a, b] = this.y; return this.y0 - (v - a) / (b - a) * (this.y0 - this.y1); }
  add(s) { this.b += s; return this; }
  axes({ xl, yl, xt, yt, fx = v => v, fy = v => v, grid = true } = {}) {
    xt = xt || niceTicks(...this.x, Math.max(3, Math.floor((this.x1 - this.x0) / 75)));
    if (yt !== null) {
      yt = yt || niceTicks(...this.y, Math.max(3, Math.floor((this.y0 - this.y1) / 50)));
      for (const v of yt) {
        const y = this.sy(v).toFixed(1);
        if (grid) this.b += `<path class="grid" d="M${this.x0} ${y}H${this.x1}"/>`;
        this.b += `<text class="tick" x="${this.x0 - 8}" y="${y}" dy=".35em" text-anchor="end">${esc(fy(v))}</text>`;
      }
    }
    this.b += `<path class="base" d="M${this.x0} ${this.y0}H${this.x1}"/>`;
    const room = xt.length > 1 ? Math.abs(this.sx(xt[1]) - this.sx(xt[0])) / 7.4 : 99;
    for (const v of xt) { /* a long "dry, poor" goes on two lines where there is no room */
      const t = String(fx(v)), k = t.indexOf(', '), two = !xl && k > 0 && xt.some(q => String(fx(q)).length > room), x = this.sx(v).toFixed(1);
      (two ? [t.slice(0, k + 1), t.slice(k + 2)] : [t]).forEach((q, i) => { this.b += `<text class="tick" x="${x}" y="${this.y0 + 17 + 15 * i}" text-anchor="middle">${esc(q)}</text>`; });
    }
    if (xl) this.b += `<text class="axl" x="${(this.x0 + this.x1) / 2}" y="${this.y0 + 36}" text-anchor="middle">${esc(xl)}</text>`;
    if (yl) this.b += `<text class="axl" x="${this.x0 - this.ml + 4}" y="${this.y1 - 16}">${esc(yl)}</text>`;
    return this;
  }
  path(pts, c) { return pts.length ? this.add(`<path class="${c}" d="M${pts.map(p => this.sx(p[0]).toFixed(1) + ' ' + this.sy(p[1]).toFixed(1)).join('L')}"/>`) : this; }
  fn(f, c, a = this.x[0], b = this.x[1], n = 120) {
    const p = []; for (let i = 0; i <= n; i++) { const x = this.logx ? a * (b / a) ** (i / n) : a + (b - a) * i / n; p.push([x, f(x)]); }
    return this.path(p, c);
  }
  dot(x, y, r, c, tip) { return this.add(`<circle class="${c}" cx="${this.sx(x).toFixed(1)}" cy="${this.sy(y).toFixed(1)}" r="${r}"${tip ? ` data-tip="${esc(tip)}"` : ''}/>`); }
  v(x, c, a = this.y1, b = this.y0) { return this.add(`<path class="${c}" d="M${this.sx(x).toFixed(1)} ${a}V${b}"/>`); }
  hl(y, c) { return this.add(`<path class="${c}" d="M${this.x0} ${this.sy(y).toFixed(1)}H${this.x1}"/>`); }
  text(px, py, s, c = 'lab', anchor = 'start') { return this.add(`<text class="${c}" x="${px.toFixed(1)}" y="${py.toFixed(1)}" text-anchor="${anchor}">${esc(s)}</text>`); }
  svg(label) { return `<svg viewBox="0 0 ${this.w} ${this.h}" width="${this.w}" height="${this.h}" role="img" aria-label="${esc(label || '')}"><clipPath id="c${this.id = ++Plot.n}"><rect x="${this.x0}" y="${this.y1 - 8}" width="${this.x1 - this.x0}" height="${this.y0 - this.y1 + 8}"/></clipPath>${this.b.replace(/CLIP/g, 'url(#c' + this.id + ')')}</svg>`; }
  clip(f) { this.b += '<g clip-path="CLIP">'; f(this); this.b += '</g>'; return this; }
}
Plot.n = 0;
const fish = (x, y, len, c, dir = 1, tip = '') => {
  const s = len / 20;
  return `<g class="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s * dir).toFixed(3)} ${s.toFixed(3)})"${tip ? ` data-tip="${esc(tip)}"` : ''}><path d="M-10 0C-5-6 4-5 7-.6L12-4.6C11-1.5 11 1.5 12 4.6L7 .6C4 5-5 6-10 0Z"/><circle class="eye" cx="-6" cy="-1" r=".9"/></g>`;
};
