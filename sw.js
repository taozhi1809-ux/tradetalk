const CACHE = "tradetalk-github-v1";
const ROOT = new URL("./", self.location).href;
const ASSETS = [ROOT, new URL("index.html", ROOT).href, new URL("manifest.webmanifest", ROOT).href, new URL("app-icon-192.png", ROOT).href, new URL("app-icon-512.png", ROOT).href];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS))));
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone();
    caches.open(CACHE).then(cache => cache.put(event.request, copy));
    return response;
  }).catch(() => caches.match(ROOT))));
});
