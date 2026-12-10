// Cambiá la versión cada vez que publiques cambios, así los celulares bajan la versión nueva.
const VERSION = "v3";
const CACHE = "judo-evaluaciones-" + VERSION;
const FILES = [
  "./", "index.html", "app.js", "grades.js", "style.css", "criteria.css", "ajustes.css", "fonts.css",
  "fonts/DMSans-latin-1.woff2", "fonts/DMSans-latin-ext-0.woff2", "fonts/Manrope-latin-3.woff2", "fonts/Manrope-latin-ext-2.woff2",
  "judo-logo.webp", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "icons/apple-touch-icon.png"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("judo-evaluaciones-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  // Archivos propios: primero la copia guardada, así anda sin internet.
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request))
  );
});
