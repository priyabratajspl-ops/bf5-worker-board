const CACHE_NAME = 'bf5-board-pwa-v1-r2';
const ASSETS = [
  './',
  './index.html',
  './manifest.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
```[cite: 23]

### Upload & Verification
* Because `index_final.html` is ~375 KB, downloading and uploading `index_final.html` (as `index.html`) and `sw_final.js` (as `sw.js`) directly to `priyabratajspl-ops/bf5-worker-board` is cleaner than pasting into a browser editor.
* After GitHub Pages finishes deploying, open the app on your PC and OnePlus Nord 2T, do a hard refresh (**Ctrl + Shift + R** on PC; clear site data / reload on mobile), and verify your **☁ Cloud** URL and PIN (`2623`) are set on both devices.