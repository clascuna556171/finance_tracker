const CACHE_NAME = "hersavings-offline-v4";
const ASSETS = [
  "./",
  "./index.html"
];

// 1. INSTALL: Force the browser to save the HTML file immediately
self.addEventListener("install", (e) => {
  self.skipWaiting(); // Activate immediately, don't wait
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      // We only cache the CRITICAL file (the app itself)
      return cache.addAll(ASSETS);
    })
  );
});

// 2. ACTIVATE: Clean up old versions
self.addEventListener("activate", (e) => {
  e.waitUntil(
    clients.claim() // Take control of the page immediately
  );
});

// 3. FETCH: Intercept requests. If offline, serve the saved file.
self.addEventListener("fetch", (e) => {
  // Only handle requests for our own app
  if (e.request.mode === 'navigate') {
    e.respondWith(
      caches.match('./index.html').then((response) => {
        return response || fetch(e.request);
      }).catch(() => {
        // If both fail, try returning the cache one last time
        return caches.match('./index.html');
      })
    );
  } else {
    // For images/scripts, try cache first, then network
    e.respondWith(
      caches.match(e.request).then((response) => {
        return response || fetch(e.request);
      })
    );
  }
});