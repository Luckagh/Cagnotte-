const ROOT = new URL("./", self.registration.scope);
const PREFIX = "cagnotte-cache:" + ROOT.href + ":";
const CACHE = PREFIX + "3.0.0-20261231-wallet-r1";
const ASSETS = ["index.html","manifest.webmanifest","icon-192.png","icon-512.png","version.json"];
const absolute = path => new URL(path, ROOT).href;
self.addEventListener("install", e => e.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(ASSETS.map(path => new Request(absolute(path), {cache:"reload"})));
  await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
async function network(request, timeout=4500) {
  const ctrl = new AbortController();
  const timer = setTimeout(()=>ctrl.abort(),timeout);
  try { return await fetch(request,{cache:"no-store",signal:ctrl.signal}); }
  finally {clearTimeout(timer);}
}
async function remember(cache, key, response) {
  try {await cache.put(key,response.clone());}catch{}
  return response;
}
self.addEventListener("fetch", e => {
  const r=e.request, u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==ROOT.origin||!u.href.startsWith(ROOT.href))return;
  const path=u.pathname.slice(ROOT.pathname.length);
  if(path==="version.json"){
    // Never report a cached version as the currently deployed release.
    e.respondWith(network(r,8000).catch(()=>new Response('{"error":"offline"}',{status:503,headers:{"Content-Type":"application/json"}})));
    return;
  }
  if(r.mode==="navigate"&&(path===""||path==="index.html")){
    e.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      try {const response=await network(r);if(response.ok)return await remember(cache,absolute("index.html"),response);return response;}
      catch {return await cache.match(absolute("index.html"))||new Response("Cagnotte indisponible hors ligne.",{status:503});}
    })());
    return;
  }
  if(!ASSETS.includes(path))return;
  e.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(absolute(path));
    if(cached)return cached;
    const result=await fetch(r);
    return result.ok?remember(cache,absolute(path),result):result;
  })());
});
self.addEventListener("notificationclick", e=>{e.notification.close();e.waitUntil((async()=>{
 const clients=await self.clients.matchAll({type:"window",includeUncontrolled:true}),client=clients.find(c=>c.url.startsWith(ROOT.href));
 return client?client.focus():self.clients.openWindow(ROOT.href);
})());});
