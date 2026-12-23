/* v810 outside housing masterpiece texture.
   Reuses the ACTUAL approved Ash City masterpiece ground piece as a
   soft-light texture over the outside districts' own bright ground,
   so the 10 housing districts read as rich detailed land (grass,
   flowers, stone detail) instead of flat procedural ellipses.
   Roads become continuous light stone like the screenshot paths.
   Plots, fences, houses, water, landmarks and collision untouched:
   texture is drawn inside drawGround, under roads and entities.
   Rich-city v291 NOT applied. No extra button. No new SQL. */
(function(){
  /* v829 ghost-city soft-light tiling deleted: complete city plate repeated buildings/walls on seam grid */
  window.__outsideMasterpiece810={districts:10,plots:1000,
    houseTypes:20,actualPieceTexture:false,ghostCityTextureDeleted:true,lightStoneRoads:true,
    greyRectangles:false,richCityV291Applied:false,
    newSql:false,extraButton:false};
})();
