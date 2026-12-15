// يعمل الكتاب دون إنترنت: كلُّ ملفٍّ يُحفظ في الذاكرة المؤقتة ويُقدَّم منها
const CACHE = 'sci7-v7';
const CORE = ['./js/pen.js', './', './index.html', './manifest.webmanifest', './play.css', './fonts/tajawal.css', './js/app.js', './js/data.js', './js/kit.js', './js/lessonapp.js', './js/chapx7.js', './js/nafes7.js', './js/practice.js', './js/play.js', './js/sims9.js', './js/sims7.js', './js/sims7a.js', './js/sims7b.js', './js/sims7c.js', './js/lessons7.js', './js/models4.js', './js/models6a.js', './js/models7.js', './js/models9.js', './js/three.module.min.js', './js/addons/controls/OrbitControls.js', './js/offline.js', './precache.json'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => Promise.allSettled(CORE.map(u => c.add(u)))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(CACHE.replace(/v\d+$/, '')) && k !== CACHE && k !== 'sci7-v1').map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
    if (res && res.ok && new URL(r.url).origin === location.origin) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  }).catch(() => r.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
