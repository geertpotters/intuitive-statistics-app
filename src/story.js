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
  trio: { k: 1, unit: 'cm' }, /* 5.2: the scale of the three groups */
  /* 6.3: a straight calibration line b0 + b1 x with standards at x, up to top; bend: how quickly it levels off above that */
  curve: { b0: .05, b1: .72, top: 1.2, bend: .45, x: [0, .2, .4, .6, .8, 1, 1.2], y: 1.15, dec: 3, c: { min: 0.1, max: 3, step: 0.1, def: 0.7 }, sd: { min: 0.005, max: 0.06, step: 0.005, def: 0.02 }, unit: 'mg/ml', sym: ['A', 'c'] },
  /* 6.5 and 6.7: y = 4 x^k over four decades of size, from 10^lo on; 6.7 predicts for a size (at) far above the data (from 10^from to top), where the law may bend at turn */
  size: { lo: -1, k: .75, fmt: null, pow: .75, bent: .55, turn: 100, from: 0, top: { vals: [5, 10, 20, 50, 100], def: 100 }, at: { vals: [50, 100, 1000, 10000, 70000, 500000, 4000000], def: 4000000 }, X: [-.1, 6.9], Y: 7.6, xn: 7 },
  three: null, /* 8.1: three groups of ten values; null is PlantGrowth */
  /* 11.2 and 11.3: four measurements of three kinds of 50 individuals (data, divisor per variable, units of the third variable); null is iris */
  flora: null,
  /* 12.2: names that a spreadsheet takes for a date, with their new name; names that it also damages or leaves alone; one to try */
  names: { risky: [['SEPT2', 'SEPTIN2'], ['MARCH1', 'MARCHF1'], ['DEC1', 'DELEC1']], rest: ['OCT4', '2310009E13', '00421', 'TP53', 'BRCA1'], try: 'SEPT9' },
  /* 12.3: the words in the table that is not tidy: two groups (a and b), the units in them, and what was measured in cm */
  messy: { group: 'soil', unit: 'plant', value: 'height', a: 'chalk', b: 'sand' },
  /* the exercises: units of the masses (1.a, 4.a), the lengths (2.a, 2.b), the calibration (6.d) and the five values (17.b) */
  units: { weight: 'g', length: 'mm', curve: 'mg/ml', zone: 'mm', row: 'P' },
  /* who or what is measured, as a column in the R code of the guide and of 14.c; what a treatment is given to, in the R code of the calculator */
  who: 'individual', nests: 'pots, cages, or dishes',
  examples: null /* the example tables of the page for own data; null: those in data.js */
};
