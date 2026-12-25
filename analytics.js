/* GoatCounter: public account identifier only. No learner answers or identifiers are sent. */
(() => {
  'use strict';
  const account = 'sankhipkate';
  const optKey = 'rio-analytics-optout';
  const opt = new URL(location.href).searchParams.get('analytics');
  let disabled = opt === 'off';
  try {
    if (opt === 'off') localStorage.setItem(optKey, '1');
    if (opt === 'on') localStorage.removeItem(optKey);
    disabled ||= localStorage.getItem(optKey) === '1';
  } catch {}
  const enabled = /^[a-z0-9][a-z0-9-]*$/.test(account) && !disabled && location.origin === 'https://sankhipkate.github.io' && location.pathname.startsWith('/espanol-rioplatense/') && window.top === window.self && !navigator.webdriver;
  let last = null;
  const inFlight = new Set();
  let referrer = '';
  try { const r = new URL(document.referrer); if (r.origin !== location.origin && /^(http|https):$/.test(r.protocol)) referrer = r.origin; } catch {}
  window.RIO_ANALYTICS = Object.freeze({ optedOut: disabled, view(hash, title) {
    if (!enabled || document.visibilityState === 'prerender' || !/^$|^#(?:reviews|[a-c][12](?:-\d{2,3}\/(?:lesson|practice|joke))?)$/.test(hash) || last === hash) return;
    last = hash;
    const url = new URL('https://'+account+'.goatcounter.com/count');
    url.searchParams.set('p', '/espanol-rioplatense/' + hash.replace(/^#/, ''));
    const tab = hash.split('/').pop();
    url.searchParams.set('t', title + (['lesson','practice','joke'].includes(tab) ? ' · ' + ({lesson:'Урок',practice:'Практика',joke:'Анекдот'})[tab] : ''));
    if (referrer) { url.searchParams.set('r', referrer); referrer = ''; }
    url.searchParams.set('rnd', String(Math.random()));
    const img = new Image(1,1);
    img.referrerPolicy = 'no-referrer';
    inFlight.add(img);
    img.onload = img.onerror = () => inFlight.delete(img);
    img.src = url.href;
  }});
})();
