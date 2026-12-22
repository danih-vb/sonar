const C="sonar-v1";
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.all(["./","index.html","manifest.json"].map(u=>c.add(u).catch(()=>{})))));
  self.skipWaiting();
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));
  self.clients.claim();
});
/* Rede primeiro (sempre a versão mais nova), cache como reserva offline. */
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET")return;
  e.respondWith(
    fetch(r).then(n=>{
      if(n&&n.ok&&new URL(r.url).origin===location.origin){const cp=n.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{});}
      return n;
    }).catch(()=>caches.match(r).then(m=>m||caches.match("index.html")))
  );
});
