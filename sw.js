const CACHE="cagnotte-app-2.0.1";
const ASSETS=["./index.html","./style.css?v=2.0.1","./app.js?v=2.0.1","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await Promise.all(ASSETS.map(async path=>{const r=await fetch(path,{cache:"reload"});if(!r.ok)throw Error(path);await c.put(path,r)}));
 await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith("cagnotte-app-")&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
 for(const client of await self.clients.matchAll({type:"window",includeUncontrolled:true})){
 if(client.url.startsWith(self.registration.scope)){const u=new URL("./",self.registration.scope);u.searchParams.set("update",Date.now());client.navigate(u.href).catch(()=>{});}
 }
})()));
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET"||!u.href.startsWith(self.registration.scope)||u.pathname.endsWith("/version.json"))return;
 e.respondWith((async()=>{
 const c=await caches.open(CACHE);
 try{const r=await fetch(e.request,{cache:"no-store"});if(r.ok)return r;throw Error("HTTP "+r.status)}
 catch{ return (await c.match(e.request))||(e.request.mode==="navigate"?await c.match("./index.html"):undefined)||Response.error()}
 })());
});
