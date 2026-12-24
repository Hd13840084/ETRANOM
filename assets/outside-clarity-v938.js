/* v938 outside clarity very high, like the city, no new content.
   Eron: outside almost good, still much work, very blurry,
   raise quality a lot. Remaining blur after v937: DPR was
   capped at 1.25, so a retina phone (devicePixelRatio 3)
   upscaled the canvas ~2.8x; plate/interior/env/map pieces
   still smoothed 'low'/'medium'; minimap backing was
   300x232 shown at 188x145 CSS.
   Now: DPR cap 2, phone perfScale starts 1 (large .8),
   retina pixel budget 2.4M/1.7M, clarity floors raised,
   adaptation still guards FPS and returns to cap 1;
   plate/interior/env/map/fullframe/outside-rich smoothing
   'high'; minimap backing 600x464 (2x) with scaled ctx.
   No extra button/state/SQL; rich-city v291 NOT applied;
   Eron resources untouched. */
(function(){
  window.__outsideClarity938={
    retinaDprCap2:true,phoneFullScaleStart:true,
    retinaBudget:true,clarityFloorsRaised:true,
    highSmoothingPlateInteriorEnvMap:true,
    minimapBacking2x:true,adaptationGuardsFps:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
