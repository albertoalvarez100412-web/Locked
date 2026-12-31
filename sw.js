/* Guarda LOCKED en el dispositivo para poder abrirla sin conexión.
   Con conexión se usa siempre la versión más nueva; la guardada solo entra
   si la red falla o tarda más de tres segundos. No guarda datos personales:
   esos viven en el localStorage de la página. */
const STORE = 'locked-1', HOME = './';
const FILES = [HOME, 'manifest.webmanifest', 'iconos/180.png', 'iconos/192.png', 'iconos/512.png', 'iconos/512-recorte.png'];
const pathOf = file => new URL(file, self.registration.scope).pathname;

self.addEventListener('install', e => e.waitUntil(caches.open(STORE).then(store => store.addAll(FILES)).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(names => Promise.all(names.filter(n => n.startsWith('locked-') && n !== STORE).map(n => caches.delete(n))))
  .then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const { method, url, mode } = e.request, { origin, pathname } = new URL(url);
  if (method !== 'GET' || origin !== self.location.origin) return;
  const page = mode === 'navigate' && [pathOf(HOME), pathOf('index.html')].includes(pathname);
  const file = page ? HOME : FILES.slice(1).find(f => pathOf(f) === pathname);
  if (file) e.respondWith(serve(e, file));                    // lo demás, como si este archivo no existiera
});

async function serve(e, file) {
  const store = await caches.open(STORE), kept = await store.match(file);
  const fresh = fetch(file, { cache: 'no-cache' }).then(res => {
    if (res.ok) e.waitUntil(store.put(file, res.clone()));
    else if (kept) throw new Error(`respuesta ${res.status}`);
    return res;
  });
  if (!kept) return fresh;
  e.waitUntil(fresh.catch(() => {}));                         // si gana la guardada, la nueva queda lista para la próxima vez
  return Promise.race([fresh, new Promise(done => setTimeout(done, 3000, kept))]).catch(() => kept);
}
