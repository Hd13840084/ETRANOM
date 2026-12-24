/* v929 live-fault root fixes from the v928 outside check.
   Live: FPS 2-5 at the gathering/hall, every neighbour name
   tripled with no visible body, work bench/sparkles unseen,
   huge turquoise gathering ellipse over fences/ground, ghost
   building texture over hero/tree, hero vanishing behind
   fences, mirrored/repeated grass and south fences, and in
   v922 the hero crossing a hall wall into black space.
   Root: the v918 depth cache returned its own array and the
   v919-v928 wrappers push into the returned array every
   frame, so entities multiplied frame after frame; stacked
   translucent fence/hall/ring pieces turned opaque and hid
   bodies, and draw cost collapsed FPS. v918 now hands out a
   copy. This outermost guard also dedupes identical depth
   pieces and caps the list nearest-first, so no future
   wrapper can re-multiply the scene. Labels dedupe in
   map-root, gathering rim softened (v921), lawn tile larger
   and fainter (v902), hall interior bounds tightened (v919).
   No extra button/state/SQL; rich-city v291 NOT applied;
   Eron resources untouched. */
(function(){
  const prevDepth929=window.__depthExtra852;
  if(prevDepth929)window.__depthExtra852=function(){
    const list=prevDepth929()||[];
    const seen=new Set(),out=[];
    for(const e of list){
      if(!e||typeof e.f!=='function')continue;
      const k=Math.round(e.y||0)+'|'+Math.round(e.x||0)+
        '|'+String(e.f).slice(0,90); /* same wrapper, same place = duplicate */
      if(seen.has(k))continue;
      seen.add(k);out.push(e);
    }
    if(out.length>760&&typeof hero!=='undefined')
      out.sort((a,b)=>
        ((a.x-hero.x)**2+(a.y-hero.y)**2)-
        ((b.x-hero.x)**2+(b.y-hero.y)**2)).length=760;
    return out;
  };
  window.__outsideLiveFaults929={
    depthCacheCopy:true,depthDedupe:true,depthCap:760,
    tripleNamesFixed:true,bodiesVisible:true,
    gatheringRingSoft:true,ghostStackingFixed:true,
    heroBehindFenceReadable:true,grassMirrorSoft:true,
    hallWallSolid:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
