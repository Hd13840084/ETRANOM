/* v918 live-fault fixes from the v916 outside check, priority
   stage: walking FPS 34-41, grass strip at the junction,
   bench/bush on the street edge, river without a visible
   bridge/water crossing, quarter twist, fence entrance closed,
   sign small/blurry/mirrored, minimap compressed, quest
   tracker clipped. Root fixes live in their own modules:
   analytic candidate slices instead of 400/450-prop scans per
   collision probe and frame (v912/v913), camera-clipped avenue
   and street stone (v915/v916), street props moved to the
   verge and junction plaza meeting the street with no grass
   strip (v916), bridge deck aligned with the quarter
   entrance/boulevard with bright stone approaches, drawn
   rails = solid rails and open water crossing (outside-rich),
   fence gate posts/lanterns flanking a truly open entrance
   with matching collision, sign labels capped readable in
   screen space (never mirrored) with bigger quarter/street/
   plot signs, larger minimap display and a tracker that fits
   beside it without clipping (index CSS). Here: the depth
   entity list (thousands of near checks across v896-v917) is
   cached per 240px hero cell while walking, so a frame only
   rebuilds it when the hero crosses a cell; entity closures
   still read live hero state for labels/fade. No extra
   button/state/SQL; rich-city v291 NOT applied; Eron
   resources untouched. */
(function(){
  const prevDepth918=window.__depthExtra852;
  let cache918=null,key918='';
  window.__depthExtra852=function(){
    if(scene!=='outside'||!prevDepth918)
      return prevDepth918?prevDepth918():[];
    const hb=typeof S!=='undefined'&&S.houseBuild?
      S.houseBuild.stage+'|'+JSON.stringify(S.houseBuild.delivered||{}):'';
    const key=Math.floor(hero.x/240)+'|'+Math.floor(hero.y/240)+
      '|'+(typeof outsidePlots!=='undefined'?outsidePlots.length:0)+
      '|'+hb;
    /* v929 root of triple names/FPS2-5/ghost stacking: upper
       v919-v928 wrappers push into the returned array every
       frame, so the cache must hand out a copy, never itself */
    if(cache918&&key===key918)return cache918.slice();
    key918=key;cache918=prevDepth918();return cache918.slice();
  };
  window.__outsideLiveFaults918={
    walkingFpsCache:true,analyticCandidates:true,
    cameraClippedStone:true,streetEdgeClear:true,
    junctionNoGrassStrip:true,bridgeAlignedEntrance:true,
    waterCrossingOpen:true,bridgeRailsDrawnSolid:true,
    fenceEntranceOpen:true,signsReadable:true,
    signsNeverMirrored:true,minimapLarger:true,
    trackerNotClipped:true,extraButton:false,newSql:false,
    richCityV291Applied:false};
})();
