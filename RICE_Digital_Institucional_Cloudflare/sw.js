const CACHE_NAME = "rice-digital-2026-v4";
const APP_SHELL = [
  "./", "./index.html", "./manifest.webmanifest",
  "./assets/logo.png", "./assets/logo-192.png", "./assets/logo-512.png",
  "./assets/rice-app-icon-192.png", "./assets/rice-app-icon-512.png",
  "./assets/rice-app-icon-maskable-192.png", "./assets/rice-app-icon-maskable-512.png",
  "./assets/apple-touch-icon.png", "./assets/favicon.png"
];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_SHELL.map(async path => {
      try { const response = await fetch(path, {cache:"reload"}); if (response.ok) await cache.put(path, response); }
      catch (error) { /* A single optional asset must not block installation. */ }
    }));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("rice-digital-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  // Navigation: network first, then cached app shell. This avoids stale launch paths.
  if (request.mode === "navigate") {
    event.respondWith((async () => {
      try { const response = await fetch(request); if (response.ok) { const cache = await caches.open(CACHE_NAME); await cache.put("./index.html", response.clone()); } return response; }
      catch (error) { return (await caches.match("./index.html")) || Response.error(); }
    })());
    return;
  }
  // Same-origin files: cache first, then network; cache successful responses lazily.
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok) { const cache = await caches.open(CACHE_NAME); await cache.put(request, response.clone()); }
      return response;
    } catch (error) {
      return (await caches.match(request)) || Response.error();
    }
  })());
});
