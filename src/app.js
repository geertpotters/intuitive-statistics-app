/* Navigation, controls and texts around the experiments. */
'use strict';
const dig = (o, path) => path.split('.').reduce((a, k) => a == null ? a : a[k], o);
let lang = 'en';
/* experiment keys contain a dot ("1.1"), so they are looked up as one step */
const find = (l, k) => { const m = /^exp\.(\d+\.\d+)\.(.+)$/.exec(k); return m ? dig(LANG[l].exp && LANG[l].exp[m[1]], m[2]) : dig(LANG[l], k); };
function T(k, v) {
  let t = find(lang, k); if (t === undefined) t = find('en', k); if (t === undefined) t = k;
  if (typeof t === 'string' && lang !== 'en') t = t.replace(/(\d)\.(?=\d)/g, '$1.\u2060'); /* see decimals() */
  return v && typeof t === 'string' ? t.replace(/\{(\w+)\}/g, (_, n) => v[n]) : t;
}
const U = (k, v) => esc(T('ui.' + k, v)), $ = (q, e = document) => e.querySelector(q);
const ids = m => all().filter(i => i.split('.')[0] === String(m));
const all = () => Object.keys(EXP).filter(i => /^\d/.test(i) && (!STORY.modules || STORY.modules.includes(+i.split('.')[0]))).sort((a, b) => a.split('.')[0] - b.split('.')[0] || a.split('.')[1] - b.split('.')[1]);
const href = id => '#' + id.replace('.', '-');
const web = /^https?:$/.test(location.protocol) && !window.SINGLE;
const has = k => STORY.pages.includes(k); /* does this edition have the page? */
const PAGES = {}; /* guide, data and exercises add themselves here */
let S0 = null; /* the experiment on screen: { id, p, seed, m } */

const defs = id => Object.fromEntries(Object.entries(EXP[id].params).map(([k, d]) => [k, d.def]));
function parse(id, q) { /* settings from the address, checked against the allowed values */
  const p = defs(id), u = new URLSearchParams(q);
  for (const [k, d] of Object.entries(EXP[id].params)) {
    if (!u.has(k)) continue; const raw = u.get(k), n = Number(raw);
    if (d.opts) { if (d.opts.includes(raw)) p[k] = raw; }
    else if (d.vals) { if (d.vals.includes(n)) p[k] = n; }
    else if (raw !== '' && isFinite(n)) p[k] = Math.min(d.max, Math.max(d.min, n));
  }
  const s = parseInt(u.get('seed'), 10); return { p, seed: s > 0 && s < 1e6 ? s : 1 };
}
const shown = v => String(typeof v === 'number' ? +v.toFixed(3) : v).replace('-', '−').replace(/^\d{4,}$/, d => d.replace(/\B(?=(\d{3})+$)/g, '\u00a0')).replace(/^(−?\d+)\.(?=\d+$)/, lang === 'en' ? '$1.' : '$1,');

function home() {
  S0 = null; document.title = T('ui.title');
  const row = n => { const k = ids(n), on = k.length, tag = on ? 'a' : 'div'; return `<li><${tag} class="mod${on ? ' on' : ''}"${on ? ` href="${href(k[0])}"` : ''}><b>${n}</b><span>${esc(T('modules.' + n))}</span><small>${on ? U('ready', { n: on }) : U('soon')}</small></${tag}></li>`; };
  const list = (a, b) => { let o = ''; for (let i = a; i <= b; i++) o += row(i); return `<ol>${o}</ol>`; };
  $('main').innerHTML = `<section class="hero"><div class="pond" aria-hidden="true"></div><div class="heroin"><h1>${U('title')}</h1><p>${U('intro')}</p><div class="opts"><a class="btn main" href="${href('1.1')}">${U('start')}</a>${has('power') ? `<a class="btn" href="#power">${U('plan')}</a>` : ''}</div></div></section>
    <section class="wrap parts"><div><h2>${U('part1')}</h2>${list(1, 8)}</div><div><h2>${U('part2')}</h2>${list(9, 19)}</div></section>`;
  pond();
}
function pond() {
  const e = $('.pond'); if (!e) return; const w = e.clientWidth, h = e.clientHeight, g = S.rng(5), n = Math.round(w * h / 5200); let b = '';
  for (let i = 0; i < n; i++) { const d = g.u(); b += STORY.glyph(g.u() * w, 20 + g.u() * (h - 40), 16 + d * 46 + g.u() * 14, i % 9 === 4 ? 'fish caught' : 'fish f' + (d > .6 ? 2 : 1), -1); }
  e.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${b}</svg>`;
}

function control(id, k) {
  const d = EXP[id].params[k], v = S0.p[k], name = esc(T(`exp.${id}.params.${k}`)), at = `p-${k}`;
  if (d.opts) return `<fieldset class="ctl"><legend>${name}</legend><div class="seg">${d.opts.map(o => `<label><input type="radio" name="${at}" data-k="${k}" value="${o}"${o === v ? ' checked' : ''}><span>${esc(T(`exp.${id}.opts.${k}.${o}`))}</span></label>`).join('')}</div></fieldset>`;
  const [a, b, st, x] = d.vals ? [0, d.vals.length - 1, 1, d.vals.indexOf(v)] : [d.min, d.max, d.step, v];
  return `<div class="ctl"><label for="${at}">${name}</label><output id="o-${k}" for="${at}">${shown(v)}</output><div class="rng"><button type="button" class="nud" data-nud="${k}" data-d="-1" aria-label="−, ${name}">−</button><input type="range" id="${at}" data-k="${k}" min="${a}" max="${b}" step="${st}" value="${x}" aria-valuetext="${shown(v)}"><button type="button" class="nud" data-nud="${k}" data-d="1" aria-label="+, ${name}">+</button></div></div>`;
}
function page(id, q) {
  const E = EXP[id], m = id.split('.')[0], X = k => T(`exp.${id}.${k}`), list = all(), at = list.indexOf(id), own = has('data') && ownFor(id), work = has('exercises') && exFor(m);
  S0 = { id, ...parse(id, q), m: {} }; document.title = `${id} ${X('title')}`;
  const step = (i, k, c) => list[i] ? `<a class="btn ${c}" href="${href(list[i])}">${U(k)}${CL()} ${esc(T(`exp.${list[i]}.tab`))}</a>` : '<span></span>';
  if (/(^|&)teach=1/.test(q)) BIG.on = true; BIG.ask = false; BIG.key = '';
  $('main').innerHTML = `<div class="wrap">${bar(id, list[at - 1], list[at + 1])}<p class="crumb">${U('module', { n: m })}${CL()} ${esc(T('modules.' + m))}</p>
    <nav class="tabs" aria-label="${U('module', { n: m })}">${ids(m).map(i => `<a href="${href(i)}"${i === id ? ' aria-current="page"' : ''}>${i} ${esc(T(`exp.${i}.tab`))}</a>`).join('')}</nav>
    <h1>${esc(X('title'))}</h1>${id.endsWith('.1') ? `<p class="lead">${esc(T('intro.' + m))}</p>` : ''}<p class="lead">${esc(X('lead'))}</p>
    <section class="predict"><h2>${U('predict')}</h2><p>${esc(X('q'))}</p><div class="opts">${X('o').map((o, i) => `<button type="button" class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div><p class="why" role="status"></p></section>
    <div class="lab-grid"><div><div class="figure" id="fig"></div></div><div class="panel"><div class="ctls">${Object.keys(E.params).map(k => control(id, k)).join('')}</div>
      ${E.acts.length ? `<div class="acts">${E.acts.map(a => `<button type="button" class="btn act" data-act="${a}">${esc(T(`exp.${id}.acts.${a}`))}</button>`).join('')}</div>` : ''}
      <dl id="reads"></dl></div></div>
    <div class="cols"><section><h2>${U('tryit')}</h2><ol class="tries">${X('tries').map(t => `<li>${esc(t)}</li>`).join('')}</ol></section>
      <section><details class="find"><summary>${U('finding')}</summary><p>${esc(X('find'))}</p></details>
      <details class="code"><summary>${U('rcode')}</summary><p>${U('rnote')}</p><pre id="rcode" tabindex="0"></pre><button type="button" class="btn" id="copy">${U('copy')}</button></details></section></div>
    <p class="tools"><button type="button" class="plain" id="reset">${U('reset')}</button><button type="button" class="plain" id="share">${U('share.title')}</button><button type="button" class="plain" id="bigon">${U('teach.open')}</button>${own ? `<a class="plain" href="#data?view=${own}">${U('withown')}</a>` : ''}${work ? `<a class="plain" href="#exercises?m=${m}">${U('work', { n: m })}</a>` : ''}${m === '18' && has('power') ? `<a class="plain" href="#power">${U('plan')}</a>` : ''}</p>
    <div class="steps">${step(at - 1, 'prev', '')}${step(at + 1, 'next', 'main')}</div></div>`;
  E.run('init', S0); marks(); paint();
  const tb = $('.tabs'), ac = $('.tabs [aria-current]'); tb.scrollLeft = ac.offsetLeft - tb.offsetLeft - 40;
}
function paint() {
  if (!S0) return; const E = EXP[S0.id], el = $('#fig');
  const f = document.activeElement, sel = f && el.contains(f) ? f.dataset.grab ? `[data-grab="${f.dataset.grab}"]` : f.dataset.pick ? `[data-pick="${CSS.escape(f.dataset.pick)}"]` : null : null;
  hideTip(); fitFigure(w => E.draw(S0, w));
  if (sel) { const g = $(sel, el); if (g) g.focus({ preventScroll: true }); }
  $('#reads').innerHTML = E.read(S0).map(([k, v, c]) => `<div><dt>${esc(T(`exp.${S0.id}.reads.${k}`))}</dt><dd class="${c || ''}">${esc(v)}</dd></div>`).join('');
  $('#rcode').textContent = E.r(S0.p, S0); decimals(el); decimals($('#reads')); corner(); fitPanel();
}
/* a decimal comma and the letters of units where the language uses them; R code keeps its own. A point that must stay (the number of an experiment) is marked in T() */
const UNITS = { uk: { g: 'г', kg: 'кг', mg: 'мг', mm: 'мм', cm: 'см', m: 'м', um: 'мкм', 'µm': 'мкм', 'mg/ml': 'мг/мл', 'mg/l': 'мг/л', 'mg/kg': 'мг/кг', t: 'т', min: 'хв', h: 'год', kn: 'вуз' } }, unit = u => (UNITS[lang] || {})[u] || u;
function decimals(el) {
  if (lang === 'en' || !el) return; const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) {
    const n = w.currentNode; if (!/\d/.test(n.data) || n.parentNode.closest('pre,code')) continue; let t = n.data.replace(/(\d)\.(?=\d)/g, '$1,');
    if (UNITS[lang]) t = t.replace(/(\d[\s\u00a0]?)(mg\/ml|mg\/l|mg\/kg|min|kg|kn|mg|mm|cm|µm|g|m|t|h)(?![A-Za-z/]| ?=)/g, (_, a, u) => a + unit(u)); if (t !== n.data) n.data = t;
  }
}
const addr = () => { const q = new URLSearchParams(S0.p); q.set('seed', S0.seed); if (BIG.on) q.set('teach', 1); return `${href(S0.id)}?${q}`; };
const keep = () => { if (web && EXP[S0.id] && /^\d/.test(S0.id)) try { history.replaceState(null, '', addr()); } catch (e) { /* not possible in every embedded view */ } };
let raf = 0;
function set(k, v) {
  if (S0.p[k] === v) return; S0.p[k] = v; const o = $('#o-' + k); if (o) { o.textContent = shown(v); $('#p-' + k).setAttribute('aria-valuetext', shown(v)); }
  cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { if (!S0) return; EXP[S0.id].run('init', S0); paint(); });
}
const fromSlider = e => { const d = EXP[S0.id].params[e.dataset.k]; return d.vals ? d.vals[+e.value] : +(+e.value).toFixed(4); };
async function copy(text, b) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
    const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch (x) { ok = false; } t.remove(); b.focus();
  }
  if (ok) { const o = b.textContent; b.textContent = T('ui.copied'); setTimeout(() => { b.textContent = o; }, 1500); }
}
document.addEventListener('input', e => { const t = e.target; if (S0 && t.dataset.k) set(t.dataset.k, t.type === 'radio' ? t.value : fromSlider(t)); });
document.addEventListener('change', e => { if (S0 && e.target.dataset.k) keep(); });
document.addEventListener('click', e => {
  const b = e.target.closest('#langb'), l = e.target.closest('[data-lang]'), m = $('#langs'); if (!m) return;
  if (l) { lang = l.dataset.lang; try { localStorage.setItem('lang', lang); } catch (x) { /* storage may be off */ } const y = scrollY, at = S0 && /^\d/.test(S0.id) ? [S0.id, addr().split('?')[1]] : null; frame(); if (at) { page(...at); marks(); keep(); } else route(false); scrollTo(0, y); $('#langb').focus({ preventScroll: true }); return; }
  m.hidden = !(b && m.hidden); $('#langb').setAttribute('aria-expanded', !m.hidden); if (!m.hidden) $('[aria-current]', m).focus();
});
document.addEventListener('keydown', e => { const m = $('#langs'); if (!m || m.hidden) return; if (e.key === 'Escape') { m.hidden = true; $('#langb').setAttribute('aria-expanded', false); $('#langb').focus(); } const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); const a = [...m.querySelectorAll('button')]; a[(a.indexOf(document.activeElement) + d + a.length) % a.length].focus(); } });
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !S0) return; const E = EXP[S0.id];
  if (b.dataset.nud) { const r = $('#p-' + b.dataset.nud); b.dataset.d > 0 ? r.stepUp() : r.stepDown(); set(b.dataset.nud, fromSlider(r)); keep(); }
  else if (b.dataset.pick !== undefined) { E.pick(S0, b.dataset.pick); paint(); }
  else if (b.dataset.act) { if (b.dataset.act === 'again') S0.seed++; E.run(b.dataset.act, S0); paint(); if (b.dataset.act === 'again') keep(); }
  else if (b.dataset.o) {
    const a = T(`exp.${S0.id}.a`), good = +b.dataset.o === a;
    document.querySelectorAll('.predict .opt').forEach((x, i) => { x.classList.toggle('yes', i === a); x.classList.toggle('no', x === b && !good); x.setAttribute('aria-pressed', x === b); });
    $('.why').innerHTML = `<b>${good ? U('right') : U('wrong')}</b> ${esc(T(`exp.${S0.id}.why`))}`;
  }
  else if (b.id === 'copy') copy($('#rcode').textContent, b);
  else if (b.id === 'reset') { const id = S0.id; try { history.replaceState(null, '', href(id)); } catch (x) { /* see keep() */ } if (EXP[id].own) dataPage(''); else page(id, ''); }
});
/* points that can be moved */
let held = null;
const move = (id, x, y) => { EXP[S0.id].drag(S0, id, x, y); cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); };
document.addEventListener('pointerdown', e => { const t = e.target.closest && e.target.closest('[data-grab]'); if (!t || !S0) return; e.preventDefault(); t.focus({ preventScroll: true }); const v = t.ownerSVGElement, r = v.getBoundingClientRect(); held = { id: t.dataset.grab, r, k: v.viewBox.baseVal.width / r.width, sy: scrollY }; });
document.addEventListener('pointermove', e => { if (held && S0) move(held.id, (e.clientX - held.r.left) * held.k, (e.clientY - held.r.top + scrollY - held.sy) * held.k); });
for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, () => { held = null; });
document.addEventListener('keydown', e => {
  const t = e.target, d = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] }[e.key]; if (!d || !S0 || !t.dataset || !t.dataset.grab) return;
  e.preventDefault(); move(t.dataset.grab, +t.getAttribute('cx') + d[0], +t.getAttribute('cy') + d[1]);
});
document.addEventListener('change', e => { if (S0 && e.target.dataset.type !== undefined) { EXP[S0.id].pick(S0, 'type:' + e.target.value); paint(); } });
/* the small label that appears on a point, a bar or a fish */
const tip = () => $('#tip'), hideTip = () => { tip().hidden = true; };
document.addEventListener('pointerover', e => { const t = e.target.closest && e.target.closest('[data-tip]'); t ? showTip(t) : hideTip(); });
document.addEventListener('pointerdown', e => { const t = e.target.closest && e.target.closest('[data-tip]'); t ? showTip(t) : hideTip(); });
function showTip(t) {
  const b = tip(), r = t.getBoundingClientRect(); b.textContent = t.dataset.tip; decimals(b); b.hidden = false;
  const w = b.offsetWidth, x = Math.min(innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2)), y = r.top - b.offsetHeight - 8;
  b.style.left = x + 'px'; b.style.top = (y < 4 ? r.bottom + 8 : y) + 'px';
}
addEventListener('scroll', hideTip, { passive: true });

function frame() {
  document.documentElement.lang = lang; const L = Object.keys(LANG);
  $('header').innerHTML = `<div class="wrap"><a class="name" href="#home">${U('title')}</a><nav aria-label="${U('menu')}">${['home', 'guide', 'data', 'exercises'].filter(k => k === 'home' || has(k)).map(k => `<a href="#${k}" data-nav="${k}">${U('nav.' + k)}</a>`).join('')}</nav>${L.length > 1 ? `<div class="lang"><button type="button" id="langb" aria-expanded="false" aria-controls="langs"><span lang="${lang}">${esc(LANG[lang].name)}</span></button><div id="langs" hidden>${L.map(l => `<button type="button" lang="${l}" data-lang="${l}"${l === lang ? ' aria-current="true"' : ''}>${esc(LANG[l].name)}</button>`).join('')}</div></div>` : ''}</div>`;
  $('footer').innerHTML = `<div class="wrap"><p>${U('simulated')} ${U('offline')}</p></div>`;
}
let here = '';
function route(e) {
  const [name, q] = location.hash.slice(1).split('?'), path = name.replace('-', '.');
  const l = new URLSearchParams(q).get('lang'); if (e !== false && l && LANG[l] && l !== lang) { lang = l; frame(); }
  if (all().includes(path)) page(path, q || ''); else if (PAGES[path] && has(path)) { S0 = null; PAGES[path](q || ''); } else home();
  marks(); if (here !== path) scrollTo(0, 0); here = path; document.querySelectorAll('[data-nav]').forEach(a => { const on = a.dataset.nav === (path === 'power' ? 'guide' : PAGES[path] ? path : 'home'); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
}
addEventListener('hashchange', route);
/* the keyboard of a phone also resizes the page; drawing again would remove the field and close the keyboard */
const typing = () => document.activeElement.matches('[type=text], textarea');
let last = 0; addEventListener('resize', () => { if (innerWidth === last && (!BIG.on || typing())) return; last = innerWidth; S0 ? paint() : pond(); });
