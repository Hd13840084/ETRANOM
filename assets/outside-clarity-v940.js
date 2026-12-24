/* v940 outside clarity very high, like the city, no new content.
   Remaining blur after v939: static plot/fence/house/yard,
   landmark, water and construction caches were 1x world-pixel
   canvases blitted through camera zoom with smoothing off;
   lawn/road source tiles and house piece+mask were 1x.
   Now plot/construction caches 2x, landmark/water 1.5x,
   lawn/road tiles 2x, house piece+mask 2x, all downsampled
   at unchanged world size with high smoothing.
   No extra button/state/SQL; rich-city v291 NOT applied;
   Eron resources untouched. */
(function(){
  window.__outsideClarity940={
    plotConstructionCache2x:true,landmarkWaterCache15x:true,
    lawnRoadTile2x:true,housePieceMask2x:true,
    highSmoothingBlit:true,worldSizeUnchanged:true,
    extraButton:false,newSql:false,richCityV291Applied:false};
})();
