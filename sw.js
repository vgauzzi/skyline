const files = ["app.webmanifest","apple.png","assets/ibm-plex-mono-latin-500-normal-D2yMuP1p.woff2","assets/index-B78HcIOb.js","assets/index-O-KA7I65.css","assets/manrope-cyrillic-wght-normal-CxyjsQmI.woff2","assets/manrope-extra-wght-normal-3zZWPSWo.woff2","assets/manrope-greek-wght-normal-v5EedjdI.woff2","assets/manrope-latin-ext-wght-normal-pZew50i2.woff2","assets/manrope-latin-wght-normal-DJf-PKTH.woff2","assets/manrope-vietnamese-wght-normal-DbIfQeFN.woff2","assets/maplibre-gl-D_ioB0a3.js","assets/maplibre-gl-worker-nLUNR9hF.js","credits.txt","icon-192.png","icon-512.png","icon.svg","index.html"]
const prefix = 'skyline-' + self.registration.scope + '-'
const name = prefix + 'c7588bc4ad20'
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(name)
      .then((c) => c.addAll(files.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith(prefix) && k !== name).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  )
})
self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.cache === 'no-store' || req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return
  const path = new URL(req.url).pathname.slice(new URL(self.registration.scope).pathname.length)
  const file = path === '' ? 'index.html' : path
  if (files.includes(file))
    event.respondWith(
      caches
        .open(name)
        .then((c) => c.match(file))
        .then((res) => res || fetch(req)),
    )
})
