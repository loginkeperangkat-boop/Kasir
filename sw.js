const C='kasir-v1',LIB='https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png']);try{await c.add(new Request(LIB,{mode:'cors'}))}catch(x){}}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreVary:true})))});
