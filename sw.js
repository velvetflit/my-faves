const CACHE='my-faves-shell-'+self.registration.scope+'-v3-5-51';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;e.respondWith(caches.open(CACHE).then(async c=>{if(r.mode==='navigate'){try{const res=await fetch(r);if(res.ok)await c.put('./index.html',res.clone());return res}catch{return c.match('./index.html')}}return (await c.match(r))||fetch(r)}))});