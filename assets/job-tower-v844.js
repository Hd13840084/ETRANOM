/* v847 clean tower extraction + v844 job-change tower physical building (Eron 2026-12-24 07:49,
   self-approved 07:53): real tower piece cut from the design sheet,
   placed outside Ash City on the danger road beside the return
   gate, solid body, natural entrance ring, walk in and interact.
   No menu button, no extra HUD button, no SQL. */
(function(){
  const img=loadPlate(new Image(),window.__jobTowerImg844,'high');
  const TX=OUT_W/2-800,TY=OUT_H-1080,TW=560,TH=832;
  /* v852 job tower is a sorted depth entity in the outside scene:
     living things behind its base pass behind the tower, in front
     stay in front. No hero redraw after the scene. */
  function drawTower852(){
    if(!plateReady(img))return;
    x.save();
    x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
    x.ellipse(TX-30,TY+10,240,34,0,0,7);x.fill();
    if(hero.y<TY&&Math.abs(hero.x-TX)<TW/2)x.globalAlpha=.88;
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    x.drawImage(img,55,0,350,520,TX-TW/2,TY-TH,TW,TH);
    x.restore()}
  const prevExtra852=window.__depthExtra852;
  window.__depthExtra852=function(){
    const out=prevExtra852?prevExtra852():[];
    if(scene==='outside'&&Math.abs(hero.x-TX)<1900&&
       Math.abs(hero.y-TY)<1900)
      out.push({y:TY,x:TX,piece:true,f:drawTower852});
    return out};
  const prevDraw844=drawOutside;
  drawOutside=function(cam){
    prevDraw844(cam);
    /* v973 clean reset draws tower ring + label once, depth-sorted */
    if(window.__outsideResetDraw973)return;
    if(Math.abs(hero.x-TX)>1900||Math.abs(hero.y-TY)>1900)return;
    x.save();x.strokeStyle='#ffd75e';x.lineWidth=5;
    x.beginPath();x.ellipse(TX-34,TY+14,76,21,0,0,7);x.stroke();x.restore();
    label(TX-30,TY-TH-26,'🗼 برج تغییر شغل و ارتقا','#ffd75e',30,true)};
  const prevNear844=findNear,prevInteract844=interact,prevSolid844=solidAt;
  findNear=function(){
    if(scene==='outside'&&dist(hero.x,hero.y,TX-34,TY+14)<260)
      return{type:'jobTower844',x:TX-34,y:TY+14,label:'🗼 ورود به برج تغییر شغل'};
    return prevNear844()};
  interact=function(){
    near=findNear();
    if(near&&near.type==='jobTower844'){hero.actionT=.45;showTower();return}
    return prevInteract844()};
  solidAt=function(px,py){
    if(scene==='outside'){
      /* v847 visible tower footprint only, no invisible rectangle */
      const inBody=px>TX-252&&px<TX+196&&py>TY-112&&py<TY+6; /* v854 base footprint only, walk behind tower */
      const inDoor=px>TX-112&&px<TX+42&&py>TY-96;
      if(inBody&&!inDoor)return true}
    return prevSolid844(px,py)};
  window.__jobTower844={physical:true,cleanExtraction847:true,outsideCity:true,
    entranceRing:true,baseFootprint854:true,solidBody:true,depthEntity852:true,heroRedraw:false,menuButton:false,newSql:false};
})();
