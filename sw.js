const prefix='xinde-mirror-world-';
const version=prefix+'v1';
const assets=['./','index.html','style.css','app.js','art.js','levels.js','engine.js','stars.svg','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const request=e.request;
  if(request.method!=='GET'||!request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(version).then(async cache=>await cache.match(request,{ignoreSearch:true})||fetch(request)));
});
