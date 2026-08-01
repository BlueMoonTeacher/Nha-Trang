const CACHE = 'nha-trang-v2'
const SCOPE = self.registration.scope
const CORE = [
  SCOPE,
  new URL('manifest.webmanifest', SCOPE).href,
  new URL('icon.svg', SCOPE).href,
  new URL('icon-192.png', SCOPE).href,
  new URL('icon-512.png', SCOPE).href,
  new URL('icon-maskable-512.png', SCOPE).href,
]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(CORE)))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))))
  self.clients.claim()
})

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)
  if (url.origin !== location.origin) return

  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then((response) => {
      const copy = response.clone()
      caches.open(CACHE).then((cache) => cache.put(SCOPE, copy))
      return response
    }).catch(() => caches.match(SCOPE)))
    return
  }

  event.respondWith(caches.match(event.request).then((cached) => {
    const network = fetch(event.request).then((response) => {
      if (response.ok) caches.open(CACHE).then((cache) => cache.put(event.request, response.clone()))
      return response
    })
    return cached || network
  }))
})
