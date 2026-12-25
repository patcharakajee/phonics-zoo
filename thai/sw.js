// เก็บบทเรียนและเสียงไว้ในเครื่อง ให้เปิดได้แม้ไม่มีอินเทอร์เน็ต (ยกเว้นเพลง YouTube)
// ไฟล์ที่ไม่เปลี่ยนจะคัดลอกจากรุ่นเดิมในเครื่อง ไม่ดาวน์โหลดซ้ำ
const V = 'latte-thai-9c8318018d', M = {"a/bgm.mp3": "a8fa4a4dbc515d2d", "a/g.mp3": "1fc7acc37fa1c07a", "a/s1.mp3": "e7a65a86509ac95c", "a/s2.mp3": "3f4c6eee44e1a36b", "a/s3.mp3": "57e47209abf3f2c7", "a/t1.mp3": "a3dd1edede92d099", "a/t2.mp3": "e67786a2e4cd629e", "a/t3.mp3": "291229e0c79f739c", "a/ui.mp3": "22cc67afb9271f9b", "a/w1.mp3": "67a5c2ca581e4894", "a/w2.mp3": "6376ef123e3876c2", "a/w3.mp3": "0ff5568d4f782cb9", "a/y1.mp3": "3bab4648bb28b6ea", "a/y2.mp3": "ef0ce683c0787b10", "a/y3.mp3": "6ea50ef850d9a167", "app.css": "41867f175122b192", "app.js": "ad1ffdbd343feca9", "art.js": "7221674645d612ab", "audio.js": "81e488414f2ef2a2", "data.js": "eec93c9108e2f6d5", "icon-180.png": "a295f4a92906049c", "icon-192.png": "1dd45df38b119cbe", "icon-512.png": "a1231b7e23269fd6", "index.html": "6827c9e49515a49f", "levels.js": "3a3960e6c160a66b", "manifest.webmanifest": "b369317f99c8c3ea", "pics.js": "a40bb1a254db6a54", "songs.js": "f52d0591188beb17", "strokes.js": "7064175ce1197f83"};
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V), ks = (await caches.keys()).filter(k => k.startsWith('latte-thai-') && k !== V && k !== 'latte-thai-fonts'), L = Object.keys(M);
  const one = async f => {
    for (const k of ks) { const r = await (await caches.open(k)).match(f); if (r && await hex(await r.clone().arrayBuffer()) === M[f]) return c.put(f, r); }
    const r = await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw new Error(f); await c.put(f, r);
  };
  await Promise.all([...Array(5)].map(async () => { while (L.length) await one(L.shift()); }));
  await c.put('./', (await c.match('index.html')).clone()); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('latte-thai-') && x !== V && x !== 'latte-thai-fonts').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
  else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.host)) e.respondWith(caches.open('latte-thai-fonts').then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
});
