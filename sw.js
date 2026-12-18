const prefix='suishoupao-'+self.registration.scope+'-';
const name=prefix+'62889e50e651';
const assets=['index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const urls=assets.map(file=>new URL(file,self.registration.scope).href);
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(name);
    await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  url.search='';
  const key=url.href===self.registration.scope?urls[0]:url.href;
  if(urls.includes(key)){
    event.respondWith(caches.open(name).then(cache=>cache.match(key)).then(hit=>hit||fetch(event.request)));
  }
});
