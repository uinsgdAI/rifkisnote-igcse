// Self-unregistering cleanup Service Worker so any legacy SW on this domain
// releases stale cached HTML/assets immediately without returning text/html.
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      try {
        const names = await caches.keys();
        await Promise.all(
          names
            .filter((name) => !name.startsWith('rifkisnote-pdf-bytes'))
            .map((name) => caches.delete(name))
        );
      } catch {
        // ignore cache errors
      }
      await self.registration.unregister();
      const clients = await self.clients.matchAll({ type: 'window' });
      for (const client of clients) {
        client.navigate(client.url);
      }
    })()
  );
});
