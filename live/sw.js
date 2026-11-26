const C='noula-live-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','data.json']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith('/live'))return;
const key=u.pathname.endsWith('data.json')?'data.json':(u.pathname.endsWith('/live/')||u.pathname.endsWith('/live')||u.pathname.endsWith('index.html'))?'./':null;
e.respondWith(fetch(e.request).then(r=>{if(r.ok&&key){const cp=r.clone();caches.open(C).then(c=>c.put(key,cp))}return r}).catch(()=>caches.open(C).then(c=>c.match(key||e.request))))});