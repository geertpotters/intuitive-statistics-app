'use strict';
/* ---------- Module 12 ---------- */
EXP['12.1'] = {
  params: { set: { opts: ['no', 'yes'], def: 'no' }, seed: { min: 1, max: 200, step: 1, def: 123 }, extra: { opts: ['no', 'yes'], def: 'no' } }, acts: ['go', 'clear'],
  run(act, s) {
    if (!s.m.free || act === 'clear') s.m = { free: S.rng(s.seed + 1200), log: [] }; if (act !== 'go') return; const { set, seed, extra } = s.p, g = set === 'yes' ? S.rng(seed + 50000) : s.m.free; if (extra === 'yes') g.u();
    const a = many(12, () => 10 + 3 * g.norm()), b = many(12, () => 12 + 3 * g.norm()); s.m.log.unshift({ set, seed, extra, a, d: S.mean(b) - S.mean(a), p: S.welch(b, a).p }); s.m.log.length = Math.min(8, s.m.log.length);
  },
  draw(s) { const L = labs('12.1'), { log } = s.m; if (!log.length) return `<div class="card"><p>${esc(L('start'))}</p></div>`; return table([L('run'), L('seed'), L('first'), L('diff'), 'p'], log.map((r, i) => { const same = log.some((q, j) => j !== i && q.d === r.d); return [(i ? L('ago', { n: i }) : L('now')) + (r.extra === 'yes' ? ' *' : ''), r.set === 'yes' ? r.seed : L('none'), r.a.slice(0, 3).map(f2).join('  '), { v: n3(r.d), c: same ? 'hit' : '' }, pfmt(r.p)]; }), L('cap')) + `<p class="legend">${esc(L('key'))}</p>`; },
  read(s) { const l = s.m.log, L = labs('12.1'); return [['n', String(l.length)], ['same', l.length < 2 ? '…' : L(l[0].d === l[1].d ? 'yes' : 'no'), 'ink']]; },
  r: p => R('library(tidyverse)', ...(p.set === 'yes' ? [`set.seed(${p.seed})     # delete this line and run the script twice`] : ['# no set.seed(): run this script twice and compare']), ...(p.extra === 'yes' ? ['runif(1)          # one extra random number shifts everything that follows'] : []), '', 'mice <- tibble(group = rep(c("control", "treated"), each = 12),', '               weight = c(rnorm(12, 10, 3), rnorm(12, 12, 3)))', 't.test(weight ~ group, data = mice)', '', 'sessionInfo()     # also record which versions you used')
};

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], MRE = /^(JAN|FEB|MARCH|MAR|APRIL|APR|MAY|JUNE|JUN|JULY|JUL|AUG|SEPT|SEP|OCT|NOV|DEC)[- ]?(\d{1,2})$/i;
/* what a spreadsheet with its usual settings makes of a typed text (year 2026) */
const sheet = t => {
  const m = MRE.exec(t.trim()); if (m) { const k = MON.findIndex(v => v.toUpperCase() === m[1].slice(0, 3).toUpperCase()), d = +m[2], last = new Date(Date.UTC(2026, k + 1, 0)).getUTCDate(); if (d >= 1 && d <= last) return { show: `${d}-${MON[k]}`, raw: String(Math.round((Date.UTC(2026, k, d) - Date.UTC(1899, 11, 30)) / 864e5)), kind: 'date' }; }
  if (/^\d+(\.\d+)?E[+-]?\d{1,2}$/i.test(t)) { const v = Number(t).toExponential(2).toUpperCase(); return { show: v, raw: v, kind: 'num' }; } if (/^0\d+$/.test(t)) return { show: String(+t), raw: String(+t), kind: 'num' }; return { show: t, raw: t, kind: 'ok' };
};
EXP['12.2'] = {
  params: { how: { opts: ['general', 'late', 'text'], def: 'general' }, new: { opts: ['old', 'new'], def: 'old' } }, acts: ['clear'],
  run(act, s) { if (act === 'clear' || !s.m.mine) s.m.mine = []; const N = { SEPT2: 'SEPTIN2', MARCH1: 'MARCHF1', DEC1: 'DELEC1' }; s.m.list = [...['SEPT2', 'MARCH1', 'DEC1'].map(g => s.p.new === 'new' ? N[g] : g), 'OCT4', '2310009E13', '00421', 'TP53', 'BRCA1', ...s.m.mine]; },
  out(s, t) { const v = sheet(t); return s.p.how === 'text' ? t : s.p.how === 'late' ? v.raw : v.show; },
  draw(s) { const L = labs('12.2'), rows = s.m.list.map(t => { const o = EXP['12.2'].out(s, t), k = sheet(t).kind; return [t, { v: o, c: o === t ? '' : 'hit' }, o === t ? L('ok') : L(k)]; }); return table([L('typed'), L('cell'), L('what')], rows, L('cap')) + `<p class="field"><label for="gene">${esc(L('own'))}</label> <input id="gene" data-type type="text" maxlength="24" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="SEPT9"></p>`; },
  pick(s, v) { const t = v.replace(/^type:/, '').trim(); if (t) { s.m.mine = [...s.m.mine, t].slice(-6); EXP['12.2'].run('add', s); } },
  read: s => { const bad = s.m.list.filter(t => EXP['12.2'].out(s, t) !== t).length; return [['bad', `${bad} / ${s.m.list.length}`, bad ? 'red' : 'ink']]; },
  r: () => R('library(tidyverse)', '', '# a file as it comes from the laboratory', 'write_lines(c("gene,count", "SEPT2,31", "MARCH1,7", "2310009E13,12", "00421,5"), "genes.csv")', '', '# read it without passing through a spreadsheet, and say that genes are text', 'genes <- read_csv("genes.csv", col_types = cols(gene = col_character(), count = col_double()))', 'genes', '', '# check for names that have already been turned into dates or numbers', 'genes |> filter(str_detect(gene, "^\\\\d+-[A-Z][a-z]{2}$|^\\\\d\\\\.\\\\d+E\\\\+\\\\d+$"))', 'unlink("genes.csv")')
};

const FIXES = ['fill', 'miss', 'unit', 'long'], WIDE = [['chalk', 1, 4.1, 6.8, 9.9], ['chalk', 2, 3.8, 6.1, null], ['sand', 3, 2.9, 4.4, 6.0], ['sand', 4, 3.3, 5.2, 7.1]];
EXP['12.3'] = {
  params: {}, acts: ['reset'],
  run(act, s) { s.m = { on: {} }; },
  table(s) {
    const o = s.m.on, L = labs('12.3'), val = (v, x) => v === null ? (o.miss ? 'NA' : L('dead')) : x || o.unit ? v.toFixed(1) : (v === 6.1 ? '61 mm' : v.toFixed(1) + ' cm'), soil = (r, i) => o.fill || !i || WIDE[i - 1][0] !== r[0] ? r[0] : ''; const days = [7, 14, 21];
    if (o.long) return [['soil', 'plant', 'day', o.unit ? 'height_cm' : 'height'], WIDE.flatMap((r, i) => days.map((d, j) => [j && !o.fill ? '' : soil(r, i), String(r[1]), String(d), val(r[2 + j])]))];
    return [['soil', 'plant', ...days.map(d => o.unit ? `day_${d}_cm` : `day ${d}`)], WIDE.map((r, i) => [soil(r, i), String(r[1]), ...days.map((_, j) => val(r[2 + j]))])];
  },
  draw(s, w) {
    const L = labs('12.3'), [h, rows] = EXP['12.3'].table(s), o = s.m.on, all = FIXES.every(k => o[k]), bad = v => v === '' || /cm|mm/.test(v) || v === L('dead');
    let fig = ''; if (all) { const p = new Plot({ w, h: 260, x: [5, 23], y: [0, 11], mt: 36 }); p.axes({ xl: L('day'), yl: L('height'), xt: [7, 14, 21] }); WIDE.forEach(r => { const d = [[7, r[2]], [14, r[3]], [21, r[4]]].filter(v => v[1] !== null), c = r[0] === 'sand' ? 'orange' : 'blue'; p.path(d, 'line ' + c); d.forEach(v => p.dot(...v, 5, 'pt ' + c)); }); fig = p.svg(L('height')) + legend(['blue', L('chalk')], ['orange', L('sand')]); }
    return `<div class="opts col">${FIXES.map(k => pick(k, L('fix.' + k), !!o[k], 'mini')).join('')}</div>` + table(h, rows.map(r => r.map((v, i) => i ? { v, c: bad(v) ? 'miss' : '' } : v || { html: '<span class="blank">?</span>' })), L('cap')) + (all ? fig : `<div class="card"><p>${esc(L('todo', { n: FIXES.filter(k => !o[k]).length }))}</p></div>`);
  },
  pick(s, v) { s.m.on[v] = !s.m.on[v]; },
  read(s) { const o = s.m.on, L = labs('12.3'), [, rows] = EXP['12.3'].table(s); return [['rows', `${rows.length} × ${rows[0].length}`], ['obs', L(o.long ? 'one' : 'three')], ['plot', L(FIXES.every(k => o[k]) ? 'can' : 'cannot'), 'ink']]; },
  r: () => R('library(tidyverse)', '', 'messy <- tribble(', '  ~soil,   ~plant, ~`day 7`, ~`day 14`, ~`day 21`,', '  "chalk", 1,      "4.1 cm", "6.8 cm",  "9.9 cm",', '  NA,      2,      "3.8 cm", "61 mm",   "dead?",', '  "sand",  3,      "2.9 cm", "4.4 cm",  "6.0 cm",', '  NA,      4,      "3.3 cm", "5.2 cm",  "7.1 cm")', '', 'tidy <- messy |>', '  fill(soil) |>                                              # every row complete', '  pivot_longer(starts_with("day"), names_to = "day", names_prefix = "day ",', '               names_transform = as.integer, values_to = "text") |>   # one row per measurement', '  mutate(number = parse_number(text, na = "dead?"),           # missing is NA', '         height_cm = if_else(str_detect(text, "mm"), number / 10, number)) |>   # one unit', '  select(soil, plant, day, height_cm)', 'tidy', '', 'ggplot(tidy, aes(day, height_cm, colour = soil, group = plant)) +', '  geom_line() +', '  geom_point()')
};
