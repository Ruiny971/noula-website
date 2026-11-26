const C='noula-live-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add('./').catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);let key=null;
if(u.hostname==='dl.dropboxusercontent.com'&&u.pathname.includes('Noula-Day-LIVE-data'))key='remote-data';
else if(u.origin===location.origin&&u.pathname.startsWith('/live')){key=u.pathname.endsWith('data.json')?'data.json':((u.pathname.endsWith('/live/')||u.pathname.endsWith('/live')||u.pathname.endsWith('index.html'))?'./':null)}
if(!key)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(key,cp))}return r}).catch(()=>caches.open(C).then(c=>c.match(key)).then(r=>r||caches.open(C).then(c=>c.match('remote-data')))))});