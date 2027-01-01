/* v1416 sw1416 live v1415: cold entry OK, ~35s reload landed on
   login 'main load failed' and reload never recovered. Served
   profile: a MISSING asset returns 200 text/html (SPA fallback)
   with immutable headers; cache-first stored that HTML under the
   main/module URL and kept serving it forever (nosniff blocks it
   as a script). Now: only content-type-valid JS/images are ever
   cached, a poisoned hit is evicted and refetched bypassing HTTP
   cache, and the cache name bump purges poisoned entries in
   existing clients on activate. Entry/auth/API never cached. */
const CACHE='etranom-assets-v1928'; /* v1694 bump: stale v1688 asset cache could serve the old index/manifest (524-file loading text) */
const CONTENT1588='etranom-game-content-v1'; /* v1588 one-time whole-game download stored on the phone; this cache is NEVER purged on version change, only files whose content hash changed are downloaded again */ /* v1511 cache-name bump purges stale/poisoned asset cache on activate */;
const valid1416=(url,res)=>{
  if(!res||!res.ok)return false;
  const ct=(res.headers.get('content-type')||'').toLowerCase();
  if(url.pathname.endsWith('.js'))return ct.includes('javascript')||ct.includes('ecmascript');
  if(/\.(webp|png|jpe?g|gif|svg|ico)$/.test(url.pathname))return ct.startsWith('image/');
  return !ct.includes('text/html');
};
self.addEventListener('install',e=>{
  self.skipWaiting();
  /* v1511 no precache-all: fetching all 256 modules (4.44MB) 3min after entry competed with play and decoded-image memory on phone; versioned assets cache on demand only. */
});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(
    ks.filter(k=>k!==CACHE&&k!==CONTENT1588).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.mode==='navigate'){
    if(e.request.destination!=='document')return; /* v1651 live v1650 CITY-CANVAS-MISSING/LOAD-STUCK 0%: SW intercepted the city iframe navigation too and re-fetched it no-store behind 267 module + preload traffic; the iframe document/canvas never arrived in 143s. Only the top document is SW-fresh; the city frame loads direct from the browser at full priority. */
    e.respondWith(fetch(e.request.url,{cache:'no-store'}).catch(()=>fetch(e.request)).catch(()=>new Response('<!doctype html><meta charset=utf-8><title>ETRANOM</title><body style="background:#1d1433;color:#ffe9b8;font:700 20px system-ui;text-align:center;padding:40px">اتصال قطع شد؛ برای تلاش دوباره صفحه را تازه کن.</body>',{status:504,headers:{'content-type':'text/html; charset=utf-8'}})));return} /* v1666 SW never rejects respondWith (ERR_FAILED root) */
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.includes('preload-manifest'))return; /* v1657 live v1655: manifest routed through versioned cache-first and deploy-lag SPA HTML reached .json(); manifest always direct network no-store */
  if(u.search.includes('h='))return;
  /* v1920 Eron order: ALL content incl place videos + NPC clips downloads at game start into stored cache; exact hash-keyed map serves day/night videos from storage (stale impossible: versioned query maps only to current hash), range requests sliced below. */
    if(e.request.cache==='force-cache')return; /* v1651 module fetches are versioned-immutable HTTP cache; routing 267 of them through caches.open+content-map match starved the city document/engine queue (live v1650 progress 0%, canvas missing) */ /* v1643 live v1641: city served from stored map stayed black, no engine FPS; city bundle always network/HTTP-cache revalidate, stored map can never serve it */
  if((u.pathname.includes('/assets/')||u.pathname.includes('/assets/ash-city/'))&&!u.pathname.endsWith('/assets/main.js')&&!u.pathname.includes('preload-manifest')&&!u.pathname.endsWith('.html')){
    /* v1588 serve the one-time stored game from the phone; exact versioned
       key first, plain stored copy only for unversioned requests so a
       changed module is never served stale before the fresh download. */
    e.respondWith(caches.open(CONTENT1588).then(async c=>{
      /* v1590 one stored copy per file under its content hash; the map
         entry resolves plain/versioned requests to that single copy. */
      let hit=null;
      try{const now=Date.now();
        if(!self.__map1590||now-(self.__mapAt1590||0)>2000 /* v1660 content map never stale across whole-content store */){
          const mr=await c.match('etranom-content-map-v1');
          self.__map1590=mr?await mr.json().catch(()=>null):null;
          self.__mapAt1590=now}
        const rel1660=u.pathname.replace(/^.*?(\/(?:assets)\/)/,'$1');const hk=self.__map1590&&(u.search.includes('v=')?(self.__map1590[u.pathname+u.search]||self.__map1590[rel1660+u.search]):(self.__map1590[rel1660]||self.__map1590[u.pathname])); /* v1889 versioned module/video never falls back to plain stored copy (stale dn/camera code root) */ /* v1660 stored-copy lookup also under project subpath; exact hash key only, never stale */ /* v1654 BOOT-ASSET-CHECK: six hero images requested with old ?v= stamps missed the stored copy (manifest key is plain path) and were reported missing; image content is hash-keyed, plain stored copy is exact. Versioned JS still never falls back. */
        if(hk)hit=await c.match(hk);
      }catch(_){}
      if(!hit)hit=await c.match(e.request);
      if(!hit&&!u.search.includes('v='))hit=await c.match(u.pathname,{ignoreSearch:true});
      if(hit&&valid1416(u,hit)){
        const rg=e.request.headers.get('range'); /* v1920 stored video range slice: video element range requests answered 206 from the one stored copy, no network */
        if(rg){const mm=/bytes=(\d*)-(\d*)/.exec(rg);if(mm){const blob=await hit.blob();const total=blob.size;let a=mm[1]?+mm[1]:0,b=mm[2]?+mm[2]:total-1;if(a>=total)return new Response('',{status:416,headers:{'content-range':'bytes */'+total}});b=Math.min(b,total-1);
          return new Response(blob.slice(a,b+1),{status:206,headers:{'content-type':hit.headers.get('content-type')||'application/octet-stream','content-range':'bytes '+a+'-'+b+'/'+total,'content-length':String(b-a+1),'accept-ranges':'bytes'}})}}
        return hit}
      const res=await fetch(e.request);
      if(valid1416(u,res)&&self.__map1590&&self.__map1590[u.pathname]){
        try{await c.put(self.__map1590[u.pathname],res.clone())}catch(_){}}
      return res}).catch(()=>fetch(e.request).catch(()=>new Response('',{status:504,headers:{'content-type':'application/octet-stream'}})))); /* v1666 stored-copy branch always answers */
    return;
  }
  if(!u.pathname.includes('/assets/')||!(u.search.includes('v=')||u.pathname.includes('/assets/interiors/')))return;
  if(u.pathname.endsWith('/assets/main.js')||u.search.includes('cb=')||u.search.includes('heal=')){
    /* v1511 main is network-first and cache-bust retries are never
       stored: deploy propagation once returned older main bytes for
       a new ?v= key and cache-first served that stale main forever,
       which broke entry/re-entry against new index/modules. */
    e.respondWith(fetch(e.request.url,{cache:'no-store'}).then(async res=>{
      if(u.pathname.endsWith('/assets/main.js')&&valid1416(u,res)&&!u.search.includes('cb=')){
        try{const want=(u.search.match(/v=(\d+)/)||[])[1];
          const text=await res.clone().text();
          if(!want||text.includes("BUILD='2026-12-29-etranom-v"+want+"'")||text.includes('v'+want)){
            const copy=res.clone();
            caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}
        }catch(_){}}
      return res;
    }).catch(()=>caches.open(CACHE).then(c=>c.match(e.request)).then(h=>h||fetch(e.request)).catch(()=>new Response('/* etranom offline 504 */',{status:504,headers:{'content-type':'application/javascript'}})))); /* v1666 main branch never undefined */
    return;
  }
  if(u.pathname.endsWith('.js')&&!u.search.includes('v=')){
    e.respondWith(fetch(e.request).then(res=>{
      if(valid1416(u,res)){const copy=res.clone();
        caches.open(CACHE).then(c=>c.put(e.request,copy)).catch(()=>{})}
      return res;
    }).catch(()=>caches.open(CACHE).then(c=>c.match(e.request)).then(h=>h||fetch(e.request)).catch(()=>new Response('/* etranom offline 504 */',{status:504,headers:{'content-type':'application/javascript'}})))); /* v1666 js branch never undefined */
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
    return res}).catch(()=>fetch(e.request).catch(()=>new Response('',{status:504,headers:{'content-type':'application/octet-stream'}}))));}); /* v1666 versioned branch always answers */
