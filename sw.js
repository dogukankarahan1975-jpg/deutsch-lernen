// sw.js – Service Worker: speichert die App auf dem Gerät, damit sie offline läuft.
// WICHTIG: Bei jeder Änderung an Dateien VERSION erhöhen (z. B. 1.0.1).
const VERSION = '1.0.0';
const CACHE = `deutsch-lernen-${VERSION}`;
const ASSETS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/app.css',
  'js/app.js',
  'js/analysis.js',
  'js/ctx.js',
  'js/curriculum.js',
  'js/dialogue.js',
  'js/errors.js',
  'js/exercises.js',
  'js/placement.js',
  'js/speech.js',
  'js/srs.js',
  'js/store.js',
  'js/text.js',
  'js/ui.js',
  'js/views-main.js',
  'js/views-more.js',
  'js/voice-ui.js',
  'js/words-ui.js',
  'content/dictionary.json',
  'content/units.json',
  'content/placement.json',
  'content/dialogues.json',
  'content/texts.json',
  'content/writing.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('deutsch-lernen-') && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // nur eigene Dateien
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (req.mode === 'navigate') {
      const cached = await cache.match('index.html');
      try {
        const fresh = await fetch(req);
        return fresh.ok ? fresh : cached || fresh;
      } catch {
        return cached || Response.error();
      }
    }
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      return await fetch(req);
    } catch {
      return Response.error();
    }
  })());
});
