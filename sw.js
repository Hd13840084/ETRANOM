/* v1398 fps1398 reload root: 244 versioned modules + multi-MB sheets
   refetched/revalidated every reload (bodies absent 10s, FPS 8-19).
   Cache-first ONLY for versioned asset URLs (changed files cache-bust
   by ?v= query, so stale code cannot win); page/network-first else.
   No auth/API caching, no credentials. */
const CACHE='etranom-assets-v1398';
self.addEventListener('install',e=>{self.skipWaiting()});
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
