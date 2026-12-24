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
  yesno: { xs: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], xt: [0, 2, 4, 6, 8, 10], edge: .4, t0: 3, t1: -.6, b0: { min: -2, max: 8, step: 0.1, def: 2 }, b1: { min: -2, max: 0.5, step: 0.05, def: -0.2 } }
};
