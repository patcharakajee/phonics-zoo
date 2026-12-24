// เก็บบทเรียนและเสียงไว้ในเครื่อง ให้เปิดได้แม้ไม่มีอินเทอร์เน็ต (ยกเว้นเพลง YouTube)
const V = 'latte-zoo-1164110302', F = ["a/bgm.mp3", "a/color.mp3", "a/ph.mp3", "a/say.mp3", "a/story.mp3", "a/talk.mp3", "a/ui.mp3", "a/words.mp3", "app.css", "app.js", "audio.js", "data.js", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "pics.js", "strokes.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(['./', ...F])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('latte-zoo-') && x !== V && x !== 'latte-zoo-fonts').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
  else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.host)) e.respondWith(caches.open('latte-zoo-fonts').then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
});
