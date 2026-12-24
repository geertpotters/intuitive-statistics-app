/* What the experiments are about: numbers, units and little drawings that belong to a story and not to the statistics.
   These are the values of the biology edition. Another edition changes them in src/editions/<name>/story.js,
   which is loaded right after this file; its texts are in texts.js and its R code in experiments.js. */
'use strict';
const STORY = {
  site: 'https://geertpotters.github.io/intuitive-statistics-app/', file: 'statistics', /* links in QR codes, names of saved pictures */
  modules: null, pages: ['guide', 'data', 'exercises', 'power'], /* null: every module */
  glyph: (...a) => fish(...a),
  /* module 1: a population with a known mean and spread; floor is the smallest possible value */
  one: { mu: 450, sd: 120, sdMin: 40, sdStep: 10, floor: 60, unit: 'g' },
  /* 9.1: a yes/no outcome that depends on x, with true coefficients t0 and t1 */
  yesno: { xs: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], xt: [0, 2, 4, 6, 8, 10], edge: .4, t0: 3, t1: -.6, b0: { min: -2, max: 8, step: 0.1, def: 2 }, b1: { min: -2, max: 0.5, step: 0.05, def: -0.2 } },
  /* module 2: a measured length. A symmetrical kind (mu, sd), one with a tail (from lo on, mean of the tail), and an impossible value (far); the rest are the limits of the axes */
  leaf: { mu: 80, sd: 12, lo: 60, tail: 22, far: 500, step: 1, unit: 'mm', hold: [25, 235], x: [20, 240], wide: [0, 520], near: [50, 110], x2: [35, 125], drag: [40, 120], three: 'c(70, 80, 90)' },
  /* 3.2: a relation that is no straight line */
  hump: { x: [10, 100], f: v => 100 * Math.exp(-((v - 40) ** 2) / 162), sd: 3, lo: { min: 10, max: 80, step: 5, def: 10 }, hi: { min: 20, max: 100, step: 5, def: 70 }, X: [8, 102], Y: [-15, 115], xt: [10, 30, 50, 70, 90], yt: [0, 25, 50, 75, 100], unit: '°C' },
  simpson: { x0: 0, k: 1 }, /* 3.4: the scale of the horizontal axis */
  grow: { mu: 12, unit: 'cm' }, /* a mean with a standard deviation of 3 (modules 4, 18 and 19) */
  trio: { k: 1, unit: 'cm' } /* 5.2: the scale of the three groups */
};
