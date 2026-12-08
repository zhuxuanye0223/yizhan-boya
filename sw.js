/* 一站博雅 PWA: keep authentication and user content network-only. */
const CACHE = 'yizhan-public-assets-v15';
const ASSETS = [
  '/campus-hero-1.jpg', '/campus-hero-2.jpg', '/yanyuan-hero.jpg',
  '/logo-intro.gif', '/yizhan-logo.png', '/icon-192.png', '/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(Promise.all([
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))),
    self.clients.claim()
  ]));
});
self.addEventListener('fetch', e => {
  const req=e.request;
  if(req.method !== 'GET') return;
  const url = new URL(req.url);
  if(url.origin !== self.location.origin) return;
  if(!ASSETS.includes(url.pathname)) return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(response => {
    if(response.ok) caches.open(CACHE).then(cache => cache.put(req,response.clone()));
    return response;
  })));
});
