// 화면은 최신 것을 먼저, 그림과 글꼴처럼 큰 파일은 저장해 둔 것을 먼저 쓴다.
const V = '30', NAME = 'love-ondo-v' + V;
const q = f => f + '?v=' + V;
const CORE = ['./', 'index.html', 'privacy.html', 'terms.html', q('app.css'), q('app.js'), q('eros.js'), q('tarot.js'), q('juyeok.js'), q('peerjs.min.js'), q('qrcode.js'), 'three.module.min.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/pretendard.woff2', 'fonts/hahmlet.woff2', 'art/sky.webp', 'art/angel.webp', 'art/clouds.webp'];
const MORE = Array.from({ length: 10 }, (_, i) => `film/${i + 1}.webp`);
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(async c => { await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))); await Promise.allSettled(MORE.map(u => c.add(u))); })); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('love-ondo-') && k !== NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  const keep = r => { if (r.ok) { const c = r.clone(); caches.open(NAME).then(k => k.put(e.request, c)); } return r; };
  if (e.request.mode === 'navigate') return e.respondWith(fetch(e.request).then(keep).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./'))));
  e.respondWith(caches.open(NAME).then(c => c.match(e.request)).then(r => r || fetch(e.request).then(keep).catch(() => caches.match(e.request, { ignoreSearch: true }))));
});
