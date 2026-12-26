/* v1399 region1 approved whole-world section (Eron 2026-12-26 13:54
   Tehran, design 5 Region 1 Burnt Forest): root gate, Burnt Crown
   ruins, camp/tent/fire, watch hut/tower, arched bridge, ember trees
   and lanterns already separate depth entities in danger-separate;
   this adds separate sprite props from the approved building-kit
   atlas around camp/gate/ruins/tower, depth-sorted in the same entity
   pass, contact shadow, lantern glow, exact ellipse collision =
   visible prop body. Honest scope: landmarks/ground preserved, not
   repainted from the design sheet; live proof owed. No SQL. */
(function(){
  const atlas=new Image();atlas.src='assets/world-kit-v1401.webp?v=1401';
  const CELL={lantern:[214,812,36,115],sign:[254,812,73,110],
    crates:[331,812,81,105],barrel:[570,812,86,100],
    fence:[660,812,96,81],planter:[760,812,78,72],bench:[842,812,95,50]}; /* v1401 cage1401 CELL rects pointed at empty atlas space (fragments/specks); unified with world-ash SPR + clean v1401 atlas */
  /* [kind,x,y,w] open ground beside camp/gate/ruins/tower/shrine */
  const PROPS=[['lantern',760,1660,56],['crates',820,1560,112],
    ['barrel',700,1460,68],['bench',560,1760,120],
    ['lantern',760,760,56],['lantern',1290,760,56],
    ['sign',1024,860,104],['fence',640,900,120],['fence',1410,900,120],
    ['crates',1300,1660,112],['barrel',1880,1660,68],
    ['planter',1600,1760,98],['lantern',560,860,56],
    ['bench',420,1460,120],['planter',760,1240,98]];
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
  window.__region1Props1399=()=>PROPS.map(pr=>({y:pr[2],x:pr[1],
    f:()=>drawProp(pr)}));
  window.__region1Solid1399=function(px,py){
    for(const pr of PROPS){
      const rx=pr[3]*.42,ry=16;
      const dx=(px-pr[1])/rx,dy=(py-(pr[2]-6))/ry;
      if(dx*dx+dy*dy<1)return true} /* exact ellipse = visible prop body */
    return false};
  window.__worldRegion1_1399={area:1,props:PROPS.length,
    separateEntities:true,exactCollision:true,lanternGlow:true,
    repainted:false,liveProven:false,newSql:false};
})();
