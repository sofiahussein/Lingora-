const CACHE = "lingora-pwa-v8";
const ASSETS = ["./", "./index.html", "./manifest.webmanifest"];
self.addEventListener("install", event => {
 event.waitUntil((async()=>{const cache=await caches.open(CACHE); await cache.addAll(ASSETS); await self.skipWaiting();})());
});
self.addEventListener("activate", event => {
 event.waitUntil((async()=>{const keys=await caches.keys(); await Promise.all(keys.filter(k=>k.startsWith("lingora-pwa-")&&k!==CACHE).map(k=>caches.delete(k))); await self.clients.claim();})());
});
self.addEventListener("fetch", event => {
 if(event.request.method!=="GET") return;
 const url=new URL(event.request.url); if(url.origin!==self.location.origin) return;
 if(url.pathname.endsWith("/index.html")||url.pathname.endsWith("/")){event.respondWith(fetch(event.request,{cache:"no-store"}).then(r=>{if(r.ok)caches.open(CACHE).then(c=>c.put(event.request,r.clone()));return r;}).catch(()=>caches.match(event.request).then(c=>c||caches.match("./index.html"))));return;}
 event.respondWith(caches.match(event.request).then(c=>c||fetch(event.request).then(r=>{if(r.ok)caches.open(CACHE).then(x=>x.put(event.request,r.clone()));return r;})));
});
