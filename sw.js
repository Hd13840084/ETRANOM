/* v1400 fps1400 live v1399 reload labels+shadows bodies absent,
   FPS10->13 avg21: SW registered only on window load, first visit
   module fetches were uncontrolled and reload refetched 246 modules.
   Register immediately (index), precache versioned modules on
   install in background batches, cache-first ONLY versioned assets.
   No auth/API caching, no credentials. */
const CACHE='etranom-assets-v1404';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil((async()=>{
    /* v1404 boot1404: precache competed with the document/main-script
       download and entry on reload (246 modules, batches of 24) and
       auto-login sat stuck. Precache now waits 20s, batches of 4. */
    await new Promise(r=>setTimeout(r,20000));
    try{
      const res=await fetch('index.html',{cache:'no-store'});
      const html=await res.text();
      const urls=[...html.matchAll(/data-module1241="([^"]+)"/g)]
        .map(m=>m[1]);
      /* v1401 fps1401 NPC/hero/interior sheets were not precached:
         reload bodies absent 10-45s. Critical sheets join precache. */
      urls.push('assets/npc-ash-v1370.webp?v=1378',
        'assets/npc-settlements-v1370.webp?v=1378',
        'assets/hero-gunner-unified-v1373.webp?v=1378',
        'assets/hero-mature-v1373.webp?v=1378',
        'assets/world-kit-v1401.webp?v=1401',
        'assets/interiors/market.webp');
      const c=await caches.open(CACHE);
      for(let i=0;i<urls.length;i+=4){
        await Promise.allSettled(urls.slice(i,i+4).map(async u=>{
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
  if(!u.pathname.includes('/assets/')||!(u.search.includes('v=')||u.pathname.includes('/assets/interiors/')))return; /* v1401 interior plates carry no query */
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request);
    if(hit)return hit;
    const res=await fetch(e.request);
    if(res&&res.ok)c.put(e.request,res.clone());
    return res}))});
