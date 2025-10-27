const CACHE_NAME = 'princess-pwa-v3';
const APP_SHELL = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.webmanifest',
  './assets/icons/ic_app_heart.svg'
];

self.addEventListener('install', (event)=>{
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache)=> cache.addAll(APP_SHELL))
  );
});

self.addEventListener('activate', (event)=>{
  event.waitUntil(
    caches.keys().then((keys)=> Promise.all(keys.map((k)=> k !== CACHE_NAME && caches.delete(k))))
  );
});

self.addEventListener('fetch', (event)=>{
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith(
    caches.match(req).then((cached)=> cached || fetch(req).then((res)=>{
      const copy = res.clone();
      caches.open(CACHE_NAME).then((cache)=> cache.put(req, copy)).catch(()=>{});
      return res;
    }).catch(()=> cached))
  );
});
