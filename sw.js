const CACHE="saiyan-blue-v5";
const CORE=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
const IMGS=Array.from({length:10},(_,i)=>`./assets/evolution/goku-${i}.png`);
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE).then(()=>Promise.allSettled(IMGS.map(u=>c.add(u))))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith("saiyan-")&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;const nav=e.request.mode==="navigate";if(nav){e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r.ok)caches.open(CACHE).then(c=>c.put(e.request,r.clone()));return r;}).catch(()=>caches.match(e.request)));}else{e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request).then(r=>{if(r.ok)caches.open(CACHE).then(x=>x.put(e.request,r.clone()));return r;}).catch(()=>c)));}});
