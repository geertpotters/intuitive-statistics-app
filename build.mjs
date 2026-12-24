/* Builds everything from src/. Run with: node build.mjs
   dist/site/        the website (GitHub Pages), works offline after the first visit
   dist/statistics-app.html   the whole app in one file, to open with a double click or to mail
   Every folder in src/editions/ is another edition: the same experiments with other stories.
   It becomes dist/site/<name>/ (the website address ends in /<name>/) and dist/<name>-app.html. */
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { fileURLToPath } from 'node:url';
const root = path.dirname(fileURLToPath(import.meta.url)), src = f => path.join(root, 'src', f), rd = f => fs.readFileSync(src(f), 'utf8');
const ALL = ['en', 'nl', 'fr', 'de', 'uk']; /* 'en' stays first; a language needs src/lang/<code>.js and src/lang/<code>-tools.js */
const G = { latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215', cyrillic: 'U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116', greek: 'U+0370-03FF' };
const out = (f, d) => { const p = path.join(root, 'dist', f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, d); };

function build({ id = '', title, short, langs: LANGS = ALL, cache, search = '' }) {
const own = f => id && fs.existsSync(src(`editions/${id}/${f}`)) ? [`editions/${id}/${f}`] : [], site_ = id ? `site/${id}/` : 'site/';
const EDT = l => id && fs.existsSync(src(`editions/${id}/text/${l}`)) ? fs.readdirSync(src(`editions/${id}/text/${l}`)).sort().map(f => rd(`editions/${id}/text/${l}/${f}`)) : [],
  needCyr = LANGS.includes('uk');
const fonts = [['Literata', 'literata', ['latin', 'cyrillic'], '200 900'], ['Commissioner', 'commissioner', ['latin', 'cyrillic', 'greek'], '100 900']]
  .flatMap(([n, f, subs, w]) => subs.filter(s => s !== 'cyrillic' || needCyr).map(s => `@font-face{font-family:${n};font-weight:${w};font-display:swap;unicode-range:${G[s]};src:url(data:font/woff2;base64,${fs.readFileSync(src(`fonts/${f}-${s}-wght-normal.woff2`)).toString('base64')}) format("woff2")}`)).join('');
const js = ['const LANG = {};', ...LANGS.flatMap(l => [`lang/${l}.js`, `lang/${l}-tools.js`]).map(rd), ...(id ? [rd('edition.js')] : []), ...own('texts.js').map(rd), ...LANGS.flatMap(EDT), ...['stats.js', 'models.js', 'cluster.js', 'plans.js', 'qr.js', 'plot.js', 'experiments.js', 'story.js', ...own('story.js')].map(rd), ...fs.readdirSync(src('modules')).sort().map(f => rd('modules/' + f)), ...own('experiments.js').map(rd), ...['app.js', 'teach.js', 'guide.js', 'data.js', 'exercises.js', 'planner.js', 'start.js'].map(rd)].join('\n').replace(/^'use strict';$/gm, '').replace(/<\/script/g, '<\\/script');
const page = (head, flags) => rd('index.template.html').replace(/(name="claude:search" content=")[^"]*/, (m, a) => search ? a + search : m).replace('<!--HEAD-->', () => head).replace('/*CSS*/', () => fonts + rd('style.css')).replace('/*JS*/', () => `'use strict';${flags}\n${js}`);
out(`${id || 'statistics'}-app.html`, page('', 'window.SINGLE=true;'));
const site = page('<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg"><link rel="apple-touch-icon" href="icon-192.png">', 'window.SW=true;');
out(site_ + 'index.html', site);
out(site_ + 'manifest.webmanifest', JSON.stringify({ name: title, short_name: short, start_url: './', scope: './', display: 'standalone', background_color: '#ffffff', theme_color: '#0c4a57', icons: [192, 512].map(s => ({ src: `icon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'any maskable' })) }, null, 1));
const v = crypto.createHash('sha1').update(site).digest('hex').slice(0, 10);
out(site_ + 'sw.js', `const V='${cache}-${v}',F=['./','index.html','manifest.webmanifest','icon.svg','icon-192.png','icon-512.png'];
addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting()))});
addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('${cache}-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
`);
out(site_ + '.nojekyll', '');
for (const f of ['icon.svg', 'icon-192.png', 'icon-512.png']) if (fs.existsSync(src(f))) out(site_ + f, fs.readFileSync(src(own(f)[0] || f)));
console.log('built', title, (site.length / 1024).toFixed(0), 'kB, version', v);
}

build({ title: 'Intuitive Statistics for Biologists', short: 'Statistics', cache: 'isb' });
for (const id of fs.readdirSync(src('editions'))) build({ id, ...JSON.parse(rd(`editions/${id}/edition.json`)) });
