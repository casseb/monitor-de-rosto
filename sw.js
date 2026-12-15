// Guarda a página no celular para abrir mesmo sem internet. Ao mudar wasm ou modelo, trocar a versão.
const C = 'monitor-v1', PESADOS = ['./vision_bundle.mjs', './wasm/vision_wasm_internal.js', './wasm/vision_wasm_internal.wasm', './modelo.task'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(['./', ...PESADOS])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('monitor-') && n !== C).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(e.request.mode === 'navigate'
    ? fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put('./', k)); } return r; }).catch(() => caches.match('./'))
    : caches.match(e.request).then(r => r || fetch(e.request)));
});
