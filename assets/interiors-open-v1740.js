/* v1740 Eron 2026-12-29: interiors have many invisible things
   cutting the paths, remove them all. Root: collision rects were
   the WHOLE drawn object bounding box (top to base, full width),
   so empty corners/floor around every counter/table/shelf were
   invisible walls sealing aisles in all 27 buildings. Fix: every
   solid in every interior (guild, battle, 5 city, 4 city,
   16 settlements) shrinks to the real visible ground body only:
   bottom band at the object's own base, sides inset, edge-touching
   side kept. Paths/aisles/carpet/entrance fully open, nothing
   invisible cuts a path; hero still cannot stand on the base of
   a counter/table. No new SQL, no extra button. */
(function(){
  function shrink1740(r){
    const w=r[2]-r[0],h=r[3]-r[1];
    const ix=w*0.22;
    const u0=r[0]<=0.02?r[0]:r[0]+ix;
    const u1=r[2]>=0.98?r[2]:r[2]-ix;
    const band=Math.min(0.075,h*0.30);
    return [u0,Math.max(r[1],r[3]-band),u1,r[3]];
  }
  let count1740=0;
  function apply1740(geo){
    if(!geo)return;
    for(const id of Object.keys(geo)){
      const g=geo[id];
      if(g&&Array.isArray(g.solids)&&!g.__open1740){
        g.solids=g.solids.map(shrink1740);
        g.__open1740=true;count1740++;
      }
    }
  }
  const ci=window.__cityInteriors862;
  if(ci)apply1740(ci.geo11);
  const si=window.__settlementInteriors721;
  if(si)apply1740(si.geo16);
  window.__interiorsOpen1740={buildings:count1740,shrink:shrink1740,
    invisibleRemoved:true,pathsOpen:true};
})();
