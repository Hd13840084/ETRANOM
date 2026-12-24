/* v846 deep gate physical entrance (Eron 2026-12-24 07:58):
   ژرفای خاکستر is a real gate at the centre of every danger-region
   hub, beside the centre fire and its guardian. Walk to the ring
   and interact; no menu button. Job tower stands outside the city
   beside the return gate. No extra HUD button, no SQL. */
(function(){
  const prevDraw846=drawRegionScene;
  drawRegionScene=function(cam){
    prevDraw846(cam);
    const info=typeof sceneInfo==='function'?sceneInfo():null;
    if(!info||info.kind!=='hub')return;
    if(Math.abs(hero.x-1024)>1500||Math.abs(hero.y-900)>1500)return;
    const gx=1024,gy=1013;
    x.save();
    x.fillStyle='rgba(0,0,0,.32)';x.beginPath();
    x.ellipse(gx,gy+18,190,42,0,0,7);x.fill();
    /* stone pillars + arch, doorway open in the middle */
    x.fillStyle='#4a4258';
    x.fillRect(gx-178,gy-330,64,348);x.fillRect(gx+114,gy-330,64,348);
    x.fillStyle='#5d5470';
    x.fillRect(gx-190,gy-352,88,34);x.fillRect(gx+102,gy-352,88,34);
    x.beginPath();x.moveTo(gx-190,gy-330);
    x.quadraticCurveTo(gx,gy-500,gx+190,gy-330);
    x.lineTo(gx+120,gy-330);
    x.quadraticCurveTo(gx,gy-430,gx-120,gy-330);
    x.closePath();x.fillStyle='#3a3350';x.fill();
    const grd=x.createRadialGradient(gx,gy-170,20,gx,gy-170,190);
    grd.addColorStop(0,'rgba(190,120,255,.85)');
    grd.addColorStop(.55,'rgba(110,50,200,.55)');
    grd.addColorStop(1,'rgba(40,10,80,.08)');
    x.fillStyle=grd;x.beginPath();
    x.ellipse(gx,gy-165,112,168,0,0,7);x.fill();
    x.strokeStyle='#ffd75e';x.lineWidth=5;
    x.beginPath();x.ellipse(gx,gy+30,78,22,0,0,7);x.stroke();
    x.restore();
    label(gx,gy-520,'🕳️ دروازه ژرفای خاکستر — سیاه‌چال و برج باستانی',
      '#e6d7ff',27,true)};
  window.__deepGate846={physical:true,regionHubCentre:true,
    guardianGate:true,menuButton:false,newSql:false};
})();
