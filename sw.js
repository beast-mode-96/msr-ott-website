// Static shell only. Never cache authorization, API responses, media, or range requests.
const CACHE = 'msr-ott-v2';
const SHELL = ['./', 'index.html', 'theme.css', 'app.js?v=2', 'manifest.webmanifest', 'icon.svg', 'privacy.html', 'help.html'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('msr-ott-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
 const req=e.request;
 if (req.method !== 'GET' || req.headers.has('range') || req.headers.has('authorization') || !SHELL.includes(req.url)) return;
 e.respondWith(fetch(req).then(res => {
   if (!res.ok) {
     return caches.open(CACHE).then(c => c.match(req.url).then(cached => cached || Response.error()));
   }
   return res;
 }).catch(() => caches.open(CACHE).then(c => c.match(req.url).then(cached => cached || Response.error()))));
});
