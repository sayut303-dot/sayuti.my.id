// SayutiHub Service Worker — cache ringan + offline fallback
const CACHE_VERSION = 'sayutihub-v5';

// Inti saja. CSS/JS memakai URL ber-versi (?v=) sehingga cukup di-cache saat dipakai;
// ini mencegah SW menyajikan aset lama setelah deploy.
const PRECACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/logo.svg',
  '/icons/icon-192.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_VERSION);
    // allSettled: satu berkas gagal tidak membatalkan seluruh instalasi
    await Promise.allSettled(
      PRECACHE.map((url) => cache.add(new Request(url, { cache: 'reload' })))
    );
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

function isCacheable(request, url) {
  if (request.method !== 'GET') return false;
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  // Jangan simpan APK / arsip besar di Cache Storage
  if (/\.(apk|zip|exe|msi|7z|rar)$/i.test(url.pathname)) return false;
  return true;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (!isCacheable(request, url)) return;

  // Halaman: jaringan dulu supaya pembaruan langsung terlihat, cache sebagai cadangan offline
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) {
          const cache = await caches.open(CACHE_VERSION);
          cache.put(request, fresh.clone());
        }
        return fresh;
      } catch (error) {
        const cached = (await caches.match(request)) || (await caches.match('/index.html'));
        return cached || Response.error();
      }
    })());
    return;
  }

  // Aset statis: tampilkan dari cache (instan) sambil memperbarui di latar belakang
  const revalidate = fetch(request)
    .then((response) => {
      if (response && (response.ok || response.type === 'opaque')) {
        caches.open(CACHE_VERSION).then((cache) => cache.put(request, response.clone()));
      }
      return response;
    })
    .catch(() => null);

  // waitUntil dipanggil sinkron, sebelum ada await
  event.waitUntil(revalidate);

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(request);
    if (cached) return cached;
    const fresh = await revalidate;
    return fresh || Response.error();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});
