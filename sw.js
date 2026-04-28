self.addEventListener('install', event => {
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(clients.claim());
});

self.addEventListener('fetch', event => {
  // Pass-through fetch for now; PWA requires a fetch handler to be installable.
  event.respondWith(fetch(event.request).catch(() => new Response("Offline Mode")));
});
