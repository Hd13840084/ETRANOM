/* v1400 fps1400 live v1399 reload labels+shadows bodies absent,
   FPS10->13 avg21: SW registered only on window load, first visit
   module fetches were uncontrolled and reload refetched 246 modules.
   Register immediately (index), precache versioned modules on
   install in background batches, cache-first ONLY versioned assets.
   No auth/API caching, no credentials. */
const CACHE='etranom-assets-v1400';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil((async()=>{
    try{
      const res=await fetch('index.html',{cache:'no-store'});
      const html=await res.text();
      const urls=[...html.matchAll(/data-module1241="([^"]+)"/g)]
        .map(m=>m[1]);
      const c=await caches.open(CACHE);
      for(let i=0;i<urls.length;i+=24){
        await Promise.allSettled(urls.slice(i,i+24).map(async u=>{
          if(await c.match(u))return;
          const r=await fetch(u);
          if(r&&r.ok)await c.put(u,r)}));
      }
    }catch(_){}
  })());
});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(
    ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(!u.pathname.includes('/assets/')||!u.search.includes('v='))return;
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request);
    if(hit)return hit;
    const res=await fetch(e.request);
    if(res&&res.ok)c.put(e.request,res.clone());
    return res}))});
