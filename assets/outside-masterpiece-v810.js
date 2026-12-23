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
  const tex=loadPlate(new Image(),
    'assets/ash-city-ground-masterpiece-v792.webp','low');
  plateReady(tex);
  if(typeof OUT_PAL!=='undefined')
    for(const p of OUT_PAL)p.road='#c9b18a';
  const prevDrawGround=drawGround;
  drawGround=function(vx0,vy0,vx1,vy1){
    prevDrawGround(vx0,vy0,vx1,vy1);
    if(perfScale<.45||!plateReady(tex))return; /* v820 expensive texture off at low FPS */
    x.save();
    x.beginPath();x.rect(vx0,vy0,vx1-vx0,vy1-vy0);x.clip();
    x.globalAlpha=.30;
    try{x.globalCompositeOperation='soft-light'}catch(e){}
    const TW=1024,TH=1004;
    const gx0=Math.floor(vx0/TW)*TW,gy0=Math.floor(vy0/TH)*TH;
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
    for(let gy=gy0;gy<vy1;gy+=TH)
      for(let gx=gx0;gx<vx1;gx+=TW)
        x.drawImage(tex,gx,gy,TW,TH);
    x.restore();
  };
  window.__outsideMasterpiece810={districts:10,plots:1000,
    houseTypes:20,actualPieceTexture:true,lightStoneRoads:true,
    greyRectangles:false,richCityV291Applied:false,
    newSql:false,extraButton:false};
})();
