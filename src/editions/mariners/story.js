/* The mariners edition: numbers, units and drawings. See src/story.js for what each entry does. */
'use strict';
Object.assign(STORY, {
  site: 'https://geertpotters.github.io/intuitive-statistics-app/mariners/', file: 'mariners',
  modules: [1, 2, 3, 4, 5, 6, 7, 8, 9], pages: [], /* the modules whose stories are ready; the other pages still tell biological stories */
  /* a small container ship, drawn like the fish of the biology edition: bow to the left when dir = 1 */
  glyph: (x, y, len, c, dir = 1, tip = '') => { const s = len / 20; return `<g class="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s * dir).toFixed(3)} ${s.toFixed(3)})"${tip ? ` data-tip="${esc(tip)}"` : ''}><path d="M-12 0H11.5L10.5 4.2H-9.4Z"/><path d="M-7.5-.6V-3.4H-4.2V-.6ZM-3.7-.6V-4.8H-.4V-.6ZM.1-.6V-3.9H3.4V-.6Z"/><path d="M5-.6V-6.4H8.6V-.6Z"/><circle class="eye" cx="6.8" cy="-4.8" r=".7"/></g>`; },
  one: { mu: 390, sd: 60, sdMin: 20, sdStep: 5, floor: 180, unit: 'min' },
  yesno: { xs: [0, .5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5], xt: [0, 1, 2, 3, 4, 5], edge: .2, t0: 6, t1: -2, b0: { min: -2, max: 12, step: 0.1, def: 3 }, b1: { min: -5, max: 1, step: 0.1, def: -0.5 } },
  leaf: { mu: 32, sd: 4, lo: 24, tail: 7.5, far: 320, step: .5, unit: 't', hold: [10, 85], x: [8, 90], wide: [0, 335], near: [22, 42], x2: [17, 47], drag: [18.5, 45.5], three: 'c(29, 32, 36)' },
  hump: { x: [50, 100], f: v => 175 + .02 * (v - 75) ** 2, sd: .8, lo: { min: 50, max: 90, step: 5, def: 50 }, hi: { min: 60, max: 100, step: 5, def: 100 }, X: [49, 101], Y: [171, 191], xt: [50, 60, 70, 80, 90, 100], yt: [175, 180, 185, 190], unit: '%' },
  simpson: { x0: 20, k: 10 },
  grow: { mu: 30, unit: 't' },
  trio: { k: 5, unit: 'µm' },
  curve: { b0: 4, b1: 1, top: 12, bend: 4.5, x: [0, 2, 4, 6, 8, 10, 12], y: 20, dec: 2, c: { min: 1, max: 30, step: 1, def: 7 }, sd: { min: 0.05, max: 0.6, step: 0.05, def: 0.2 }, unit: 'm', sym: ['I', 'h'] },
  size: { lo: 1, k: .65, fmt: v => String(+(+v).toPrecision(3)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' t', pow: .67, bent: .5, turn: 1000, from: 1, top: { vals: [50, 100, 200, 500, 1000], def: 1000 }, at: { vals: [500, 1000, 5000, 20000, 60000, 200000, 400000], def: 400000 }, X: [.9, 5.9], Y: 5.6, xn: 5 },
  three: { data: [[6.27, 5.05, 4.41, 4.59, 4.87, 4.76, 5.66, 3.94, 5.27, 5.28], [5.44, 4.95, 5.75, 5.33, 5.05, 5.33, 5.15, 6.12, 4.87, 5.74], [4.75, 4.63, 4.69, 3.9, 5.11, 4.85, 3.99, 4.88, 4.58, 4.22]], names: ['Standard', 'Treatment 1', 'Treatment 2'], x: [-1.6, 1.2], unit: 'mm' }
});
