// WYRMSAGA — Service Worker (doc 15 §5)
// Estrategia: app-shell + assets con cache-first; navegación network-first con fallback offline.
const VERSION = 'wyrmsaga-v1.0.3'
const SHELL = `${VERSION}-shell`
const ASSETS = `${VERSION}-assets`

const CORE = [
  '/',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/art/ui/LOGO_01.png',
  '/art/ui/KEY_01.png',
  '/art/ui/LOAD_01.png',
  '/art/ui/LOAD_02.png',
]

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(SHELL).then((c) => c.addAll(CORE)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (e) => {
  const req = e.request
  if (req.method !== 'GET') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin) return
  // no interferir con la API en vivo
  if (url.pathname.startsWith('/api/')) return
  if (url.pathname.startsWith('/_next/webpack-hmr')) return
  if (url.pathname.startsWith('/props/')) {
    // GLB: cache-first
    e.respondWith(cacheFirst(req, ASSETS))
    return
  }
  if (url.pathname.startsWith('/art/')) {
    // arte 2D: cache-first (lazy, todo el arte termina cacheado → offline)
    e.respondWith(cacheFirst(req, ASSETS))
    return
  }
  if (req.mode === 'navigate') {
    // navegación: red primero; sin red → shell cacheado
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone()
          caches.open(SHELL).then((c) => c.put(req, copy))
          return res
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('/')))
    )
    return
  }
  // resto de estáticos (_next/static…): stale-while-revalidate
  e.respondWith(
    caches.match(req).then(
      (cached) =>
        cached ||
        fetch(req).then((res) => {
          if (res.ok) {
            const copy = res.clone()
            caches.open(ASSETS).then((c) => c.put(req, copy))
          }
          return res
        })
    )
  )
})

async function cacheFirst(req, cacheName) {
  const cached = await caches.match(req)
  if (cached) return cached
  try {
    const res = await fetch(req)
    if (res.ok) {
      const cache = await caches.open(cacheName)
      cache.put(req, res.clone())
    }
    return res
  } catch {
    return new Response('', { status: 504 })
  }
}
