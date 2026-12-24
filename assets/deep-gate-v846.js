/* v847 deep gate from an actual gate piece + v846 physical entrance
   (Eron 2026-12-24 07:58): ژرفای خاکستر is a real gate at the centre
   of every danger-region hub. The arch is cropped from the actual
   Ash City north-gate piece with a feathered mask (no procedural
   rectangles), doorway open, pillars solid, ring at its base.
   Job tower stands outside the city beside the return gate.
   No menu button, no extra HUD button, no SQL. */
(function(){
  const plate=loadPlate(new Image(),'assets/ash-city-wall-gates.webp','high');
  let gateCanvas=null;
  function gatePiece(){
    if(gateCanvas||!plateReady(plate))return gateCanvas;
    /* north gate piece on the masterpiece plate */
    const sx=575,sy=18,sw=245,sh=222;
    const c=document.createElement('canvas');c.width=sw;c.height=sh;
    const g=c.getContext('2d');
    g.drawImage(plate,sx,sy,sw,sh,0,0,sw,sh);
    g.globalCompositeOperation='destination-in';
    const grad=g.createRadialGradient(sw/2,sh/2,Math.min(sw,sh)*.36,
      sw/2,sh/2,Math.max(sw,sh)*.74);
    grad.addColorStop(0,'rgba(0,0,0,1)');
    grad.addColorStop(.84,'rgba(0,0,0,1)');
    grad.addColorStop(1,'rgba(0,0,0,0)');
    g.fillStyle=grad;g.fillRect(0,0,sw,sh);
    gateCanvas=c;return c}
  const GX=1024,GY=1013,GW=470,GH=426;
  /* v852 deep gate is a sorted depth entity in the region scene:
     hero/monster/NPC behind its base pass behind the arch, in front
     stay in front. No hero redraw after the scene. */
  function drawGate852(){
    const piece=gatePiece();
    x.save();
    x.fillStyle='rgba(0,0,0,.16)';x.beginPath();
    x.ellipse(GX,GY+16,150,26,0,0,7);x.fill();
    const grd=x.createRadialGradient(GX,GY-150,16,GX,GY-150,175);
    grd.addColorStop(0,'rgba(190,120,255,.80)');
    grd.addColorStop(.55,'rgba(110,50,200,.45)');
    grd.addColorStop(1,'rgba(40,10,80,.05)');
    x.fillStyle=grd;x.beginPath();
    x.ellipse(GX,GY-145,96,150,0,0,7);x.fill();
    if(piece){
      if(hero.y<GY-40&&Math.abs(hero.x-GX)<GW/2)x.globalAlpha=.50;
      x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
      x.drawImage(piece,GX-GW/2,GY-GH,GW,GH)}
    x.restore()}
  const prevExtra852=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevExtra852?prevExtra852():[];
    const info=typeof sceneInfo==='function'?sceneInfo():null;
    if(info&&info.kind==='hub'&&Math.abs(hero.x-GX)<1500&&
       Math.abs(hero.y-GY)<1500)
      out.push({y:GY,x:GX,piece:true,f:drawGate852});
    return out};
  const prevDraw846=drawRegionScene;
  drawRegionScene=function(cam){
    prevDraw846(cam);
    const info=typeof sceneInfo==='function'?sceneInfo():null;
    if(!info||info.kind!=='hub')return;
    if(Math.abs(hero.x-GX)>1500||Math.abs(hero.y-GY)>1500)return;
    if(dist(hero.x,hero.y,GX,GY)<380){
      x.save();x.strokeStyle='#ffd75e';x.lineWidth=5;
      x.beginPath();x.ellipse(GX,GY+28,78,22,0,0,7);x.stroke();x.restore()}
    label(GX,GY-GH-28,'🕳️ دروازه ژرفای خاکستر','#e6d7ff',19,true)};
  /* pillars of the drawn gate are solid; the doorway stays open */
  const prevSolid846=solidAt;
  solidAt=function(px,py){
    const info=typeof sceneInfo==='function'?sceneInfo():null;
    if(info&&info.kind==='hub'&&py>GY-72&&py<GY+8){ /* v854 base footprint only, walk behind arch */
      if(px>GX-GW/2+18&&px<GX-92)return true;
      if(px>GX+92&&px<GX+GW/2-18)return true}
    return prevSolid846(px,py)};
  window.__deepGate846={physical:true,actualGatePiece847:true,
    regionHubCentre:true,guardianGate:true,pillarsSolid:true,depthEntity852:true,heroRedraw:false,
    doorwayOpen:true,baseFootprint854:true,menuButton:false,newSql:false};
})();
