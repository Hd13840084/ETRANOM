/* v1416 sw1416 live v1415: cold entry OK, ~35s reload landed on
   login 'main load failed' and reload never recovered. Served
   profile: a MISSING asset returns 200 text/html (SPA fallback)
   with immutable headers; cache-first stored that HTML under the
   main/module URL and kept serving it forever (nosniff blocks it
   as a script). Now: only content-type-valid JS/images are ever
   cached, a poisoned hit is evicted and refetched bypassing HTTP
   cache, and the cache name bump purges poisoned entries in
   existing clients on activate. Entry/auth/API never cached. */
const CACHE='etranom-assets-v1493' /* v1493 cache-name bump purges stale asset cache on activate */;
const valid1416=(url,res)=>{
  if(!res||!res.ok)return false;
  const ct=(res.headers.get('content-type')||'').toLowerCase();
  if(url.pathname.endsWith('.js'))return ct.includes('javascript')||ct.includes('ecmascript');
  if(/\.(webp|png|jpe?g|gif|svg|ico)$/.test(url.pathname))return ct.startsWith('image/');
  return !ct.includes('text/html');
};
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
      for(let i=0;i<urls.length;i+=2){
        await Promise.allSettled(urls.slice(i,i+2).map(async u=>{
          const url=new URL(u,location.origin);
          const hit=await c.match(u);
          if(hit&&valid1416(url,hit))return;
          if(hit)await c.delete(u);
          const r=await fetch(u);
          if(valid1416(url,r))await c.put(u,r)}));
      }
    }catch(_){}
  },180000); /* v1419 precache 3min later, never competes entry/FPS window */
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
    e.respondWith(fetch(e.request).then(res=>{
      if(valid1416(u,res)){const copy=res.clone();
        caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}
      return res;
    }).catch(()=>caches.open(CACHE).then(c=>c.match(e.request))));
    return;
  }
  /* Versioned JS/images: cache-first, poison-proof. */
  e.respondWith(caches.open(CACHE).then(async c=>{
    const hit=await c.match(e.request);
    if(hit&&valid1416(u,hit))return hit;
    if(hit)await c.delete(e.request); /* poisoned HTML evicted */
    let res=await fetch(e.request);
    if(!valid1416(u,res)){
      /* SPA-fallback HTML (deploy race / poisoned HTTP cache):
         one bypass refetch; never cache the HTML. */
      try{const r2=await fetch(e.request.url,{cache:'reload'});
        if(valid1416(u,r2))res=r2}catch(_){}
    }
    if(valid1416(u,res))c.put(e.request,res.clone());
    return res}))});
