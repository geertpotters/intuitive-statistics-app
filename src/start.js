/* Everything is loaded: choose the language and open the page. */
'use strict';
/* the language chosen earlier, or else the first one of the device that the app knows */
lang = (navigator.languages || []).map(l => l.slice(0, 2).toLowerCase()).find(l => LANG[l]) || 'en';
try { const l = localStorage.getItem('lang'); if (l && LANG[l]) lang = l; } catch (e) { /* storage may be off */ }
last = innerWidth; frame(); route();
if (web && 'serviceWorker' in navigator && window.SW) navigator.serviceWorker.register('sw.js').catch(() => {});
