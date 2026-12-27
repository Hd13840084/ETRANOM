/* v1550 kill-switch: Godot serves the main address now; the old game
   service worker must not intercept or cache anything. Clear every
   cache, unregister, and reload open clients once onto fresh Godot. */
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(_){}
  try{await self.registration.unregister()}catch(_){}
  try{const cs=await self.clients.matchAll({type:'window'});
    for(const c of cs){try{c.navigate(c.url)}catch(_){}}}catch(_){}
})())});
