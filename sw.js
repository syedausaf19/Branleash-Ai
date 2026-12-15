// Branleash One service worker v12: network-first, cache only offline fallback.
const CACHE="branleash-ai-v12";
const CORE=["/","/index.html","/home.html","/ai.html","/login.html","/subscription.html","/guide.html","/knowledge.html","/integrations.html","/branleash-knowledge.js","/branleash-one.css","/branleash-one.js","/manifest.json","/icon-branleash-192.png","/icon-branleash-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==self.location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
  .catch(()=>caches.match(e.request).then(m=>m||(e.request.mode==="navigate"?caches.match("/index.html"):Response.error()))))});
