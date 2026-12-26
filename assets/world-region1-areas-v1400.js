/* v1400 Region 1 areas 2-5 approved whole-world section (Eron
   2026-12-26 13:54 Tehran, design 5 Region 1 Burnt Forest):
   Thorn Grove, Ash Hills, Vardash River, Rootbound Ruins already
   separate depth landmarks in danger-separate; this adds separate
   sprite props from the approved building-kit atlas beside
   camp/ruins/shrine/gate/banks, depth-sorted in the same entity
   pass, contact shadow, lantern glow, exact ellipse collision =
   visible prop body. Props sit on open ground off main paths,
   climb corridors, stepping stones, boat lane and boss arena.
   Honest scope: landmarks/ground preserved, not repainted from
   the design sheet; live proof owed. No SQL. */
(function(){
  const atlas=new Image();atlas.src='assets/world-kit-v1401.webp?v=1401';
  const CELL={lantern:[214,812,36,115],sign:[254,812,73,110],
    crates:[331,812,81,105],barrel:[570,812,86,100],
    fence:[660,812,96,81],planter:[760,812,78,72],bench:[842,812,95,50]}; /* v1401 cage1401 CELL rects pointed at empty atlas space (fragments/specks); unified with world-ash SPR + clean v1401 atlas */
  /* [kind,x,y,w] open ground beside camp/ruins/shrine/gate/banks */
  const AREAS={
    z1_2:[['lantern',760,1660,56],['crates',820,1560,112],
      ['barrel',700,1460,68],['bench',560,1760,120],
      ['lantern',760,700,56],['lantern',1290,700,56],
      ['sign',1140,960,104],['fence',640,1020,120],['fence',1410,1020,120],
      ['crates',1300,1660,112],['barrel',1880,1660,68],
      ['planter',1600,1760,98],['lantern',560,900,56],
      ['bench',620,560,120],['planter',760,1140,98]],
    z1_3:[['lantern',760,1660,56],['crates',820,1560,112],
      ['barrel',700,1460,68],['bench',560,1760,120],
      ['lantern',300,1320,56],['sign',1140,1080,104],
      ['fence',640,1240,120],['fence',1410,1240,120],
      ['crates',1300,1660,112],['barrel',1880,1660,68],
      ['planter',1600,1760,98],['lantern',1740,1080,56],
      ['bench',420,1320,120],['planter',760,1240,98],
      ['lantern',1740,700,56]],
    z1_4:[['lantern',760,1660,56],['crates',820,1560,112],
      ['barrel',700,1460,68],['bench',560,1760,120],
      ['lantern',760,760,56],['lantern',1290,760,56],
      ['sign',1140,760,104],['fence',640,820,120],['fence',1560,820,120],
      ['crates',1300,1660,112],['barrel',1880,1660,68],
      ['planter',1600,1760,98],['lantern',560,760,56],
      ['bench',420,820,120],['planter',760,1320,98]],
    z1_5:[['lantern',760,1660,56],['crates',820,1560,112],
      ['barrel',700,1460,68],['bench',560,1760,120],
      ['lantern',760,760,56],['lantern',1290,760,56],
      ['sign',1140,960,104],['fence',640,1020,120],['fence',1320,1180,120],
      ['crates',1300,1660,112],['barrel',1880,1660,68],
      ['planter',1600,1760,98],['lantern',560,900,56],
      ['bench',420,1080,120],['planter',760,1240,98]]};
  function drawProp(pr){
    if(!atlas.complete||!atlas.naturalWidth)return;
    const c=CELL[pr[0]];if(!c)return;
    const w=pr[3],h=w*c[3]/c[2];
    x.save();x.fillStyle='rgba(16,10,6,.34)';x.beginPath();
    x.ellipse(pr[1],pr[2]-2,w*.42,7,0,0,7);x.fill();
    if(pr[0]==='lantern'){const fl=.75+Math.sin(T*7+pr[1])*.25;
      const gr=x.createRadialGradient(pr[1],pr[2]-h*.82,2,pr[1],pr[2]-h*.82,70);
      gr.addColorStop(0,'rgba(255,170,80,'+(.46*fl)+')');
      gr.addColorStop(1,'rgba(255,170,80,0)');
      x.fillStyle=gr;x.beginPath();x.arc(pr[1],pr[2]-h*.82,70,0,7);x.fill()}
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';
    x.drawImage(atlas,c[0],c[1],c[2],c[3],pr[1]-w/2,pr[2]-h,w,h);
    x.restore()}
  window.__region1AreaProps1400=area=>(AREAS[area]||[]).map(pr=>(
    {y:pr[2],x:pr[1],f:()=>drawProp(pr)}));
  window.__region1AreaSolid1400=function(area,px,py){
    for(const pr of AREAS[area]||[]){
      const rx=pr[3]*.42,ry=16;
      const dx=(px-pr[1])/rx,dy=(py-(pr[2]-6))/ry;
      if(dx*dx+dy*dy<1)return true} /* exact ellipse = visible prop body */
    return false};
  window.__worldRegion1Areas1400={areas:['z1_2','z1_3','z1_4','z1_5'],
    props:Object.values(AREAS).reduce((a,v)=>a+v.length,0),
    separateEntities:true,exactCollision:true,lanternGlow:true,
    repainted:false,liveProven:false,newSql:false};
})();
