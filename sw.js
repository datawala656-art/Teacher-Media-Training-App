// Offline support: app shell is cached on install; videos/photos are cached when the teacher
// taps "Download for offline use" (cache 'takmil-media-v1'). Range requests are answered from cache.
const SHELL = 'takmil-shell-v3', MEDIA = 'takmil-media-v1';
const FILES = ['/', '/assets/style.css', '/assets/app.js', '/assets/content.js', '/manifest.webmanifest', '/media/icon-192.png', '/media/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== SHELL && x !== MEDIA).map(x => caches.delete(x)))).then(() => self.clients.claim())));
async function fromCache(req, cached) {
  const range = req.headers.get('range');
  if (!range) return cached;
  const buf = await cached.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range) || [], size = buf.byteLength;
  let s = m[1] ? +m[1] : 0, e = m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (!m[1] && m[2]) { s = Math.max(size - +m[2], 0); e = size - 1; }
  return new Response(buf.slice(s, e + 1), {status: 206, headers: {'Content-Type': cached.headers.get('Content-Type') || 'video/mp4', 'Content-Range': `bytes ${s}-${e}/${size}`, 'Content-Length': String(e - s + 1), 'Accept-Ranges': 'bytes'}});
}
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/api/')) return;
  if (u.pathname.startsWith('/media/') && u.pathname !== '/media/icon-192.png' && u.pathname !== '/media/icon-512.png') {
    e.respondWith((async () => { const c = await caches.open(MEDIA), hit = await c.match(u.pathname); return hit ? fromCache(req, hit) : fetch(req); })());
    return;
  }
  e.respondWith(fetch(req).then(r => { if (r.ok) { const cp = r.clone(); caches.open(SHELL).then(c => c.put(req, cp)); } return r; })
    .catch(async () => (await caches.match(req, {ignoreSearch: true})) || (req.mode === 'navigate' ? caches.match('/') : Response.error())));
});
