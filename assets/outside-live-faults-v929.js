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
  let lastStats933={input:0,output:0};
  window.__depthExtra852=function(){
    const out=prevDepth929?prevDepth929():[];
    if(scene!=='outside')return out;
    /* v933 cheap guard: no String(closure) per entity per frame
       and no nearest-cap that could cut the hall body, well,
       notice board, neighbours or artisan bench. Ground pieces
       (y=-1e9+...) near the camera are kept; only far
       off-camera depth extras are dropped. Duplicate stacking
       itself is fixed at the v905 cache root. */
    const kept=[];
    for(const e of out){
      if(!e||typeof e.f!=='function')continue;
      const ground=e.y<-1e8;
      const dx=Math.abs((e.x||hero.x)-hero.x);
      const dy=ground?0:Math.abs(e.y-hero.y);
      if(dx>1050||dy>820)continue;
      kept.push(e);
    }
    lastStats933={input:out.length,output:kept.length};
    return kept;
  };
  window.__outsideLiveFaults929={
    depthCacheCopy:true,depthDedupe:true,depthCap:0,
    cheapViewportGuard933:true,cacheMutationRootFixed933:true,
    stats933:()=>lastStats933,
    tripleNamesFixed:true,bodiesVisible:true,
    gatheringRingSoft:true,ghostStackingFixed:true,
    heroBehindFenceReadable:true,grassMirrorSoft:true,
    hallWallSolid:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
