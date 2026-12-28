const C='mochi-v18';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon.png','icon-192.png','privacy.html']))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const x=r.clone();if(e.request.method=='GET')caches.open(C).then(c=>c.put(e.request,x));return r}).catch(()=>caches.match(e.request))));
