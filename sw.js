/* v1405 boot1405 stale-SW trap root: live v1404 sat >30s on the
   saved-session note. The v1404 install handler put a 20s wait +
   full precache inside e.waitUntil(), so the new SW could not
   activate (and delete old caches / claim clients) until precache
   finished; the OLD SW kept controlling the page and serving
   cache-first modules meanwhile. Install now activates at once;
   precache is background-only and never blocks activation.
   JS modules are network-first (cache only as offline fallback),
   so a changed module can never be trapped by an old cache entry;
   versioned images stay cache-first. No index/auth/API caching. */
const CACHE='etranom-assets-v1405';
self.addEventListener('install',e=>{
  self.skipWaiting();
  /* Background precache only: NOT in waitUntil, never blocks
     activation, entry, or the document download. */
  setTimeout(async()=>{
    try{
      const res=await fetch('index.html',{cache:'no-store'});
      const html=await res.text();
      const urls=[...html.matchAll(/data-module1241="([^"]+)"/g)]
        .map(m=>m[1]);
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
  },20000);
});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(
    ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(!u.pathname.includes('/assets/')||!(u.search.includes('v=')||u.pathname.includes('/assets/interiors/')))return;
  if(u.pathname.endsWith('.js')){
    /* Modules: network-first, cache is only an offline fallback.
       A stale module can never trap boot/session entry again. */
    e.respondWith(fetch(e.request).then(res=>{
      if(res&&res.ok){const copy=res.clone();
        caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}
      return res;
    }).catch(()=>caches.open(CACHE).then(c=>c.match(e.request))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request);
    if(hit)return hit;
    const res=await fetch(e.request);
    if(res&&res.ok)c.put(e.request,res.clone());
    return res}))});
