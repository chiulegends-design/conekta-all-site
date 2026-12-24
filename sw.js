// Conekta · Service Worker (PWA offline-first leve, sem build e sem dependências)
const CACHE = "conekta-v3";

const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./assets/css/tokens.css?v=3",
  "./assets/css/base.css?v=3",
  "./assets/css/components.css?v=3",
  "./assets/css/screens.css?v=3",
  "./assets/css/landing.css?v=3",
  "./assets/js/main.js?v=3",
  "./assets/fonts/gabarito-latin-wght-normal.woff2",
  "./assets/fonts/manrope-latin-wght-normal.woff2",
  "./assets/img/favicon.svg?v=3",
  "./assets/img/app-icone.svg",
  "./assets/img/marca/conekta.svg",
  "./assets/img/marca/conekta-escuro.svg",
  "./assets/img/marca/simbolo-escuro.svg",
  "./assets/img/pwa/icon-192.png",
  "./assets/img/pwa/icon-512.png",
  "./assets/img/pwa/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegação HTML: rede primeiro para trazer copy novo, com cópia em cache offline
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request).then((hit) => hit || caches.match("./index.html"))),
    );
    return;
  }

  // Arquivos estáticos: cache primeiro com atualização em segundo plano
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
