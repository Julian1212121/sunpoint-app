// Keeps the app working without signal. The newest version always wins when there is one.
const CACHE = 'sunpoint-d3831988e9'
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-apple.png']
addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())))
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('sunpoint-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => clients.claim())))
addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return
  const saved = () => caches.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then((r) => (r.ok ? r : saved().then((c) => c ?? r))).catch(async () => (await saved()) ?? Response.error()))
})
