// Netz zuerst, Zwischenspeicher nur als Notnagel. Räumt nur eigene Speicher auf, nie die des Familienkalenders.
const CACHE='koch-v4-1',ASSETS=['./','./index.html','./app.js?v=4.1','./daten.js?v=4.1','./stil.css','./config.js','./vendor/supabase.js','./manifest.webmanifest','./icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('koch-')&&n!==CACHE).map(n=>caches.delete(n))))])));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(x=>x.put(e.request,c)))}return r}).catch(async()=>(await caches.match(e.request))||Response.error()))});
