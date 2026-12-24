/* The mariners edition: numbers, units and drawings. See src/story.js for what each entry does. */
'use strict';
Object.assign(STORY, {
  site: 'https://geertpotters.github.io/intuitive-statistics-app/mariners/', file: 'mariners',
  modules: [1, 2, 3, 4, 5, 9], pages: [], /* the modules whose stories are ready; the other pages still tell biological stories */
  /* a small container ship, drawn like the fish of the biology edition: bow to the left when dir = 1 */
  glyph: (x, y, len, c, dir = 1, tip = '') => { const s = len / 20; return `<g class="${c}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(s * dir).toFixed(3)} ${s.toFixed(3)})"${tip ? ` data-tip="${esc(tip)}"` : ''}><path d="M-12 0H11.5L10.5 4.2H-9.4Z"/><path d="M-7.5-.6V-3.4H-4.2V-.6ZM-3.7-.6V-4.8H-.4V-.6ZM.1-.6V-3.9H3.4V-.6Z"/><path d="M5-.6V-6.4H8.6V-.6Z"/><circle class="eye" cx="6.8" cy="-4.8" r=".7"/></g>`; },
  one: { mu: 390, sd: 60, sdMin: 20, sdStep: 5, floor: 180, unit: 'min' },
  yesno: { xs: [0, .5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5], xt: [0, 1, 2, 3, 4, 5], edge: .2, t0: 6, t1: -2, b0: { min: -2, max: 12, step: 0.1, def: 3 }, b1: { min: -5, max: 1, step: 0.1, def: -0.5 } },
  leaf: { mu: 32, sd: 4, lo: 24, tail: 7.5, far: 320, step: .5, unit: 't', hold: [10, 85], x: [8, 90], wide: [0, 335], near: [22, 42], x2: [17, 47], drag: [18.5, 45.5], three: 'c(29, 32, 36)' },
  hump: { x: [50, 100], f: v => 175 + .02 * (v - 75) ** 2, sd: .8, lo: { min: 50, max: 90, step: 5, def: 50 }, hi: { min: 60, max: 100, step: 5, def: 100 }, X: [49, 101], Y: [171, 191], xt: [50, 60, 70, 80, 90, 100], yt: [175, 180, 185, 190], unit: '%' },
  simpson: { x0: 20, k: 10 },
  grow: { mu: 30, unit: 't' },
  trio: { k: 5, unit: 'µm' }
});
