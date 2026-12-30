// Zorgt dat de app ook zonder internet opent. Een nieuwe versie is er bij de volgende keer openen.
const CACHE = 'mijn-training-8749696ae90a', FILES = ["./", "manifest.webmanifest", "icoon-180.png", "icoon-192.png", "icoon-512.png", "letters/bebas-neue-latin-400-normal.woff2", "letters/dm-sans-latin-400-italic.woff2", "letters/dm-sans-latin-400-normal.woff2", "letters/dm-sans-latin-500-normal.woff2", "letters/dm-sans-latin-600-normal.woff2", "letters/dm-sans-latin-700-normal.woff2"];
self.addEventListener('install', ev => ev.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', ev => ev.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mijn-training-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', ev => {
  if (ev.request.method !== 'GET' || new URL(ev.request.url).origin !== location.origin) return;
  ev.respondWith(caches.open(CACHE).then(c => c.match(ev.request.mode === 'navigate' ? './' : ev.request)).then(r => r || fetch(ev.request)));
});
