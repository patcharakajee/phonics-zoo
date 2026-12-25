// เก็บบทเรียนและเสียงไว้ในเครื่อง ให้เปิดได้แม้ไม่มีอินเทอร์เน็ต (ยกเว้นเพลง YouTube)
// ไฟล์ที่ไม่เปลี่ยนจะคัดลอกจากรุ่นเดิมในเครื่อง ไม่ดาวน์โหลดซ้ำ
const V = 'latte-zoo-7efa880a40', M = {"a/bgm.mp3": "40e1348c19114bcc", "a/color.mp3": "88147299332d8c72", "a/ph.mp3": "00eda89b69888503", "a/s2.mp3": "9790d8173851830c", "a/s3.mp3": "5adf8f4f003d174a", "a/say.mp3": "9c312e6381996328", "a/story.mp3": "29a7bbd6dabbcfde", "a/t2.mp3": "6be19cf30f41970c", "a/t3.mp3": "c46f849a95bb7e16", "a/talk.mp3": "3dde1f1380f92089", "a/ui.mp3": "7ed9e8f9a4e4b3cf", "a/w2.mp3": "a304663fe769ce66", "a/w3.mp3": "004afe31a74e0bc6", "a/words.mp3": "a467dec03fcd5b3b", "a/y2.mp3": "967e9e99cc555b5f", "a/y3.mp3": "25d71f51f46b11c1", "app.css": "416a6248b2d376e5", "app.js": "5eff49eef1de75f4", "audio.js": "6c973b06f8de7d32", "data.js": "ff9e55d4e95f0fac", "icon-180.png": "751790125f1d0aca", "icon-192.png": "f5f2a26b2d6b79f1", "icon-512.png": "d8d7bdaa1d65ce8d", "index.html": "1269cac3e377b1c3", "levels.js": "94e3fbca885296e8", "manifest.webmanifest": "cd142ee1aee9e41a", "pics.js": "a09a2d0e50c6f140", "strokes.js": "e966b8036da3aec0"};
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('');
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(V), ks = (await caches.keys()).filter(k => k.startsWith('latte-zoo-') && k !== V && k !== 'latte-zoo-fonts'), L = Object.keys(M);
  const one = async f => {
    for (const k of ks) { const r = await (await caches.open(k)).match(f); if (r && await hex(await r.clone().arrayBuffer()) === M[f]) return c.put(f, r); }
    const r = await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw new Error(f); await c.put(f, r);
  };
  await Promise.all([...Array(5)].map(async () => { while (L.length) await one(L.shift()); }));
  await c.put('./', (await c.match('index.html')).clone()); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('latte-zoo-') && x !== V && x !== 'latte-zoo-fonts').map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
  else if (/fonts\.(googleapis|gstatic)\.com$/.test(u.host)) e.respondWith(caches.open('latte-zoo-fonts').then(async c => (await c.match(e.request)) || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; })));
});
