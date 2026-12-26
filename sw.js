/* v1406 boot1406 entry-first root: live v1405 released at exactly
   12s with "main not ready" — entry waited on the 478KB inline
   main inside the 674KB no-store document, then 248 modules were
   network-first on every reload. Main is now external versioned
   assets/main-v1412.js?v=1412; versioned JS (main + modules) is
   CACHE-FIRST here and immutable in _headers, so reload entry
   never re-downloads code. A changed file busts by its ?v= query
   (main file name also carries the version). Unversioned JS stays
   network-first. Install activates at once; precache is
   background-only and never blocks activation or entry.
   No index/auth/API caching. */
const CACHE='etranom-assets-v1406';
self.addEventListener('install',e=>{
  self.skipWaiting();
  setTimeout(async()=>{
    try{
      const res=await fetch('index.html',{cache:'no-store'});
      const html=await res.text();
      const urls=[...html.matchAll(/data-module1241="([^"]+)"/g)]
        .map(m=>m[1]);
      const main=html.match(/<script src="(assets\/main-[^"]+)"/);
      if(main)urls.unshift(main[1]);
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
  },45000); /* v1407 precache never competes with entry; fetched assets already HTTP/SW cached */
});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(
    ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(!u.pathname.includes('/assets/')||!(u.search.includes('v=')||u.pathname.includes('/assets/interiors/')))return;
  if(u.pathname.endsWith('.js')&&!u.search.includes('v=')){
    /* Unversioned JS only: network-first, cache offline fallback. */
    e.respondWith(fetch(e.request).then(res=>{
      if(res&&res.ok){const copy=res.clone();
        caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}
      return res;
    }).catch(()=>caches.open(CACHE).then(c=>c.match(e.request))));
    return;
  }
  /* Versioned JS (main + modules) and versioned images:
     cache-first. Reload entry is served from cache, not network. */
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request);
    if(hit)return hit;
    const res=await fetch(e.request);
    if(res&&res.ok)c.put(e.request,res.clone());
    return res}))});
