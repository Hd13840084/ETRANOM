/* v939 outside clarity very high, like the city, no new content.
   Eron: almost good, still much work, very blurry, raise
   quality a lot. Remaining blur after v938: DPR cap 2 on a
   DPR3 phone, adaptation could fall to perfScale .65, the
   outside ground chunk/yard/path/stone pattern caches were
   1x world-pixel canvases blitted through camera zoom, and
   hall/house/workshop pieces still smoothed 'medium'.
   Now: DPR cap 2.75, retina budget 3.4M/2.2M, clarity
   floors .85/.65, adaptation only below FPS30 and returns
   at FPS42; ground chunk supersampled 1.5x (LRU8), yard
   and entrance path caches 2x, avenue/street/forecourt
   stone tile+mirrored pattern 2x with world size unchanged;
   remaining outside smoothing 'high'.
   No extra button/state/SQL; rich-city v291 NOT applied;
   Eron resources untouched. */
(function(){
  window.__outsideClarity939={
    nearNativeRetinaDpr275:true,clarityFloor85:true,
    adaptOnlySevereFps:true,groundChunkSupersample15:true,
    yardPathCache2x:true,stonePattern2x:true,
    highSmoothingOutside:true,extraButton:false,
    newSql:false,richCityV291Applied:false};
})();
