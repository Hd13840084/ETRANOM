/* v1398 settlements1398 approved whole-world section (Eron 2026-12-26
   13:54 Tehran, design 4 settlement houses): Grainfield/Rootwood/
   Ironhollow keep their separate alpha building/gate/centre pieces on
   bright ground (settlement-masterpiece-v800) and gain separate living
   props from the approved building-kit atlas, depth-sorted in the same
   entity pass, contact shadow, lantern glow, exact ellipse collision
   = visible prop body. Player houses outside keep the approved new
   20 types x 5 stages atlas (outside-new-houses), never Ash buildings.
   Honest scope: settlement plates/buildings preserved, not repainted
   from the design sheet; live proof owed. No SQL, no extra button. */
(function(){
  const atlas=new Image();atlas.src='assets/world-kit-v1401.webp?v=1401';
  const CELL={lantern:[214,812,36,115],sign:[254,812,73,110],
    crates:[331,812,81,105],barrel:[570,812,86,100],
    fence:[660,812,96,81],planter:[760,812,78,72],bench:[842,812,95,50]}; /* v1401 cage1401 CELL rects pointed at empty atlas space (fragments/specks); unified with world-ash SPR + clean v1401 atlas */
  /* [kind,x,y,w] open-floor spots around centre/paths per settlement */
  const PROPS={
    grainfield:[['lantern',884,872,52],['lantern',1164,872,52],
      ['crates',820,1120,104],['barrel',1230,1120,64],
      ['planter',884,1240,92],['bench',1164,1240,112],
      ['sign',1024,760,96],['fence',760,960,112]],
    rootwood:[['lantern',884,820,52],['lantern',1164,820,52],
      ['crates',820,1070,104],['barrel',1230,1070,64],
      ['planter',884,1190,92],['bench',1164,1190,112],
      ['sign',1024,710,96],['fence',760,910,112]],
    ironhollow:[['lantern',884,820,52],['lantern',1164,820,52],
      ['crates',820,1070,104],['barrel',1230,1070,64],
      ['planter',884,1190,92],['bench',1164,1190,112],
      ['sign',1024,710,96],['fence',760,910,112]]};
  window.__settlementProps1398=id=>PROPS[id]||[];
  window.__drawSettlementProp1398=function(pr){
    if(!atlas.complete||!atlas.naturalWidth)return;
    const c=CELL[pr[0]];if(!c)return;
    const w=pr[3],h=w*c[3]/c[2];
    x.save();x.fillStyle='rgba(20,26,14,.30)';x.beginPath();
    x.ellipse(pr[1],pr[2]-2,w*.42,7,0,0,7);x.fill();
    if(pr[0]==='lantern'){const fl=.75+Math.sin(T*7+pr[1])*.25;
      const gr=x.createRadialGradient(pr[1],pr[2]-h*.82,2,pr[1],pr[2]-h*.82,64);
      gr.addColorStop(0,'rgba(255,190,90,'+(.42*fl)+')');
      gr.addColorStop(1,'rgba(255,190,90,0)');
      x.fillStyle=gr;x.beginPath();
      x.arc(pr[1],pr[2]-h*.82,64,0,7);x.fill()}
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    x.drawImage(atlas,c[0],c[1],c[2],c[3],pr[1]-w/2,pr[2]-h,w,h);
    x.restore()};
  const prevSolid=solidAt;
  solidAt=function(px,py){
    const list=PROPS[scene];
    if(list)for(const pr of list){
      const rx=pr[3]*.42,ry=16;
      const dx=(px-pr[1])/rx,dy=(py-(pr[2]-6))/ry;
      if(dx*dx+dy*dy<1)return true} /* exact ellipse = visible prop body */
    return prevSolid(px,py)};
  window.__worldSettlements1398={settlements:3,propsPer:8,
    separateEntities:true,exactCollision:true,lanternGlow:true,
    houses:'20 types x 5 stages approved new atlas preserved',
    repainted:false,liveProven:false,newSql:false};
})();
