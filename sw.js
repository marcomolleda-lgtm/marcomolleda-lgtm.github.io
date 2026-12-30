// Service worker de desactivación para la raíz de marcomolleda-lgtm.github.io
// Quita el service worker antiguo del conversor (que controlaba todas las carpetas)
// y borra solo sus cachés (las de Scentic empiezan por "perfumes-" y no se tocan).
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('conversor')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate(c.url));
  })());
});
