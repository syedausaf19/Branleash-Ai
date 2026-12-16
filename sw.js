// Branleash AI service worker v32: HTML network-first (cache fallback);
// static assets stale-while-revalidate (instant + fresh next load).
const CACHE="branleash-ai-v32";
const CORE=["/","/index.html","/home.html","/ai.html","/login.html","/subscription.html","/guide.html","/knowledge.html","/integrations.html","/voice-webinar.html","/trust.html","/terms.html","/branleash-knowledge.js?v=bai32","/branleash-one.css?v=bai32","/branleash-one.js?v=bai32","/pro.js?v=bai32","/branleash-top5.js?v=bai32","/manifest.json","/icon-branleash-192.png","/icon-branleash-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==self.location.origin)return;
 const isHTML=e.request.mode==="navigate"||u.pathname.endsWith(".html")||u.pathname==="/";
 if(isHTML){
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
   .catch(()=>caches.match(e.request).then(m=>m||caches.match("/index.html"))));
  return;
 }
 e.respondWith(caches.match(e.request).then(cached=>{
  const network=fetch(e.request).then(r=>{
   if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}
   return r}).catch(()=>cached);
  return cached||network;
 }));
});
