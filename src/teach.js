/* Teaching mode (large display) and links with a QR code. */
'use strict';
const SITE = 'https://geertpotters.github.io/intuitive-statistics-app/';
const inApp = /; wv\)/.test(navigator.userAgent); /* the Android app cannot save files */
const BIG = { on: false, ask: false, qr: false, z: 1 };
/* the address of the experiment on screen with its settings; the app and the single file point to the website */
const shareUrl = ({ teach = false, lng = '' } = {}) => { const q = new URLSearchParams(S0.p); q.set('seed', S0.seed); if (lng) q.set('lang', lng); if (teach) q.set('teach', 1); return (web ? location.href.split('#')[0] : SITE) + href(S0.id) + '?' + q; };
function teach(on) { BIG.on = on; BIG.ask = BIG.qr = false; keep(); document.documentElement.classList.toggle('big', on); if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {}); marks(); scrollTo(0, 0); paint(); const f = $(on ? '#bigx' : '#bigon'); if (f) f.focus({ preventScroll: true }); }
const bar = (id, prev, next) => `<div class="tbar"><b>${id} ${esc(T(`exp.${id}.title`))}</b><span>
  <button type="button" class="btn" id="bigq" aria-pressed="false">${U('teach.ask')}</button><button type="button" class="btn" id="bigqr" aria-pressed="false">${U('teach.qr')}</button>${document.fullscreenEnabled ? `<button type="button" class="btn" id="bigf">${U('teach.full')}</button>` : ''}
  ${prev ? `<a class="btn" href="${href(prev)}" aria-label="${U('prev')}">‹</a>` : ''}${next ? `<a class="btn" href="${href(next)}" aria-label="${U('next')}">›</a>` : ''}<button type="button" class="btn" id="bigx">${U('teach.close')}</button></span></div><div id="corner" hidden></div>`;
function marks() {
  const r = document.documentElement.classList, a = $('#bigq'), b = $('#bigqr'); r.toggle('big', BIG.on && !!S0); r.toggle('asking', BIG.on && BIG.ask); if (!a) return;
  a.setAttribute('aria-pressed', BIG.ask); b.setAttribute('aria-pressed', BIG.qr); corner();
}
function corner() { const c = $('#corner'); if (!c) return; c.hidden = !(BIG.on && BIG.qr); if (!c.hidden) c.innerHTML = QR.svg(shareUrl(), 260) + `<p>${U('teach.scan')}</p>`; }
/* the figure is drawn smaller and enlarged as a whole, as far as the screen allows, so that its text becomes readable at a distance */
function fitFigure(draw) {
  const el = $('#fig'), box = el.parentNode; if (!BIG.on) { el.style.cssText = box.style.cssText = ''; el.innerHTML = draw(Math.max(280, Math.floor(el.clientWidth))); return; }
  const W = box.clientWidth, H = innerHeight - box.getBoundingClientRect().top - scrollY - 14, key = [S0.id, W, innerHeight].join(), at = z => { el.style.cssText = `width:${Math.floor(W / z)}px;transform-origin:0 0;transform:scale(${z})`; el.innerHTML = draw(Math.floor(W / z)); return el.offsetHeight * z; };
  let h = 0; if (BIG.key !== key) { BIG.key = key; BIG.z = Math.max(1, Math.min(2.6, W / 480)); } while ((h = at(BIG.z)) > H && BIG.z > .8) BIG.z = Math.max(.8, BIG.z - .1); if (h > H && BIG.z < 1) h = at(BIG.z = 1.0001); box.style.height = Math.ceil(h) + 'px';
}
/* the settings beside it: as large as fits; if even the normal size is too long, they scroll on their own */
function fitPanel() { const p = $('.panel'); if (!p) return; const key = [S0.id, BIG.on, BIG.ask, innerWidth, innerHeight].join(); if (p.dataset.fit === key) return; p.dataset.fit = key; p.style.cssText = ''; if (!BIG.on || BIG.ask || innerWidth < 900) return; let z = 1.4; const top = p.getBoundingClientRect().top + scrollY, room = () => (innerHeight - top - 12) / z; do { z -= .1; p.style.zoom = z; } while (z > .95 && p.scrollHeight > room()); p.style.maxHeight = Math.floor(room()) + 'px'; p.style.overflowY = 'auto'; }
function share() {
  let d = $('#sharebox'); if (!d) { d = document.createElement('dialog'); d.id = 'sharebox'; d.setAttribute('aria-labelledby', 'shareh'); document.body.append(d); d.addEventListener('click', e => { if (e.target === d) d.close(); }); }
  const L = Object.keys(LANG); d.innerHTML = `<h2 id="shareh">${U('share.title')}</h2><p>${U('share.what')}</p><div id="qrbox"></div><p class="url" id="url"></p>
    <label class="chk"><input type="checkbox" id="sbig">${U('share.big')}</label>${L.length > 1 ? `<label class="chk">${U('share.lang')} <select id="slang"><option value="">${U('share.own')}</option>${L.map(l => `<option value="${l}">${esc(LANG[l].name)}</option>`).join('')}</select></label>` : ''}
    <div class="opts"><button type="button" class="btn main" id="slink">${U('share.copy')}</button>${inApp ? '' : `<button type="button" class="btn" id="ssvg">${U('share.svg')}</button><button type="button" class="btn" id="spng">${U('share.png')}</button>`}<button type="button" class="btn" id="sx">${U('share.close')}</button></div>`;
  shareNow(); d.showModal();
}
const picked = () => shareUrl({ teach: $('#sbig').checked, lng: $('#slang') ? $('#slang').value : '' });
function shareNow() { const u = picked(); $('#qrbox').innerHTML = QR.svg(u, 230); $('#url').textContent = u; }
const save = (url, name) => { const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); };
function saveQR(kind) {
  const svg = QR.svg(picked(), 1200), name = `statistics-${S0.id.replace('.', '-')}.${kind}`, url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); if (kind === 'svg') return save(url, name);
  const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 1200; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(im, 0, 0, 1200, 1200); save(c.toDataURL('image/png'), name); }; im.src = url;
}
document.addEventListener('change', e => { if (e.target.id === 'sbig' || e.target.id === 'slang') shareNow(); });
const flip = k => { BIG[k] = !BIG[k]; marks(); paint(); };
const full = () => { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !S0) return;
  ({ bigon: () => teach(true), bigx: () => teach(false), bigq: () => flip('ask'), bigqr: () => flip('qr'), bigf: full, share, sx: () => $('#sharebox').close(), slink: () => copy($('#url').textContent, b), ssvg: () => saveQR('svg'), spng: () => saveQR('png') }[b.id] || (() => {}))();
});
/* Page Up and Page Down are what a presentation remote sends */
document.addEventListener('keydown', e => {
  if (!BIG.on || !S0 || e.ctrlKey || e.metaKey || e.altKey || /^(TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.type === 'text') return; const list = all(), i = list.indexOf(S0.id), go = j => { if (list[j]) location.hash = href(list[j]); };
  const f = { PageDown: () => go(i + 1), PageUp: () => go(i - 1), q: () => flip('ask'), c: () => flip('qr'), f: full, r: () => { const a = $('.act'); if (a) a.click(); }, Escape: () => { if (!document.fullscreenElement && !($('#sharebox') && $('#sharebox').open)) teach(false); } }[e.key]; if (f) { e.preventDefault(); f(); }
});
