const CACHE="cagnotte.generic.v2-cache-3.0.0-progression";
const ROOT=new URL("./",self.registration.scope).href;
const ASSETS=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./version.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("cagnotte.generic.v2-cache-")&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||!e.request.url.startsWith(ROOT))return;
 if(e.request.mode==="navigate"){
  e.respondWith((async()=>{try{const r=await fetch(e.request,{cache:"no-store"});if(r.ok){const c=await caches.open(CACHE);await c.put("./index.html",r.clone());return r}}catch{}return (await caches.open(CACHE)).match("./index.html")})());return
 }
 e.respondWith((async()=>{const c=await caches.open(CACHE),cached=await c.match(e.request);return cached||fetch(e.request)})())
});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil((async()=>{const clients=await self.clients.matchAll({type:"window",includeUncontrolled:true}),client=clients.find(c=>c.url.startsWith(ROOT));return client?client.focus():self.clients.openWindow(ROOT)})())});
