/* v859 deep gate truth (Eron 2026-12-24): ژرفای خاکستر lives at
   the hub plate's OWN centre fire/landmark piece. The duplicate
   Ash City arch + purple glow drawn over the fire is deleted;
   only the golden ring at the fire base and its label remain.
   The centre piece itself is a measured depth entity in the
   region DEPTH table, its basin ellipse is the solid body, and
   the path around it stays open. No menu/HUD button, no SQL. */
(function(){
  const GX=1024,GY=1013; /* interact point south of centre fire */
  const prevDraw846=drawRegionScene;
  drawRegionScene=function(cam){
    prevDraw846(cam);
    const info=typeof sceneInfo==='function'?sceneInfo():null;
    if(!info||info.kind!=='hub')return;
    if(Math.abs(hero.x-GX)>1500||Math.abs(hero.y-GY)>1500)return;
    if(dist(hero.x,hero.y,GX,GY)<430){
      x.save();x.strokeStyle='#ffd75e';x.lineWidth=5;
      x.beginPath();x.ellipse(GX,968,104,28,0,0,7);x.stroke();
      x.restore()}
    label(GX,742,'🕳️ دروازه ژرفای خاکستر','#e6d7ff',19,true)};
  window.__deepGate846={physical:true,actualCentreFirePiece859:true,
    duplicateCityArchDeleted859:true,purpleGlowDeleted859:true,
    regionHubCentre:true,guardianGate:true,depthEntity852:true,
    heroRedraw:false,doorwayOpen:true,menuButton:false,newSql:false};
})();
