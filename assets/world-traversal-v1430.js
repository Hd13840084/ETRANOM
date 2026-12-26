/* v1430 whole-world traversal roots (disposable harness, all scenes):
   settlement interiors (16 buildings) had no separate living props
   and no prop collision (only Ash 11 did); animation modules read
   compPos.phase while compPos is null for every hero without a
   companion, faulting an entity every frame. This module adds
   themed separate sprite props + exact ellipse collision to every
   settlement interior, depth-split around the hero like regions
   2-10. Plates/keepers/guest preserved, not repainted. No SQL. */
(function(){
  const atlas=new Image();atlas.src='assets/world-kit-v1401.webp?v=1401';
  const CELL={lantern:[214,812,36,115],sign:[254,812,73,110],
    crates:[331,812,81,105],barrel:[570,812,86,100],
    fence:[660,812,96,81],planter:[760,812,78,72],bench:[842,812,95,50]};
  const PAIR={ /* [kind,x,y,w] south aisle open floor, exit lane clear */
    'grain-mill':[['crates',430,1510,72],['lantern',978,1510,34]],
    'grain-bakery':[['bench',430,1510,92],['barrel',978,1510,62]],
    'grain-granary':[['crates',430,1510,72],['crates',978,1510,72]],
    'grain-farmhouse':[['planter',430,1510,76],['bench',978,1510,92]],
    'grain-herbhouse':[['planter',430,1510,76],['lantern',978,1510,34]],
    'grain-barn':[['fence',430,1510,96],['barrel',978,1510,62]],
    'root-hunters':[['sign',430,1510,58],['crates',978,1510,72]],
    'root-sawmill':[['crates',430,1510,72],['fence',978,1510,96]],
    'root-carpenter':[['bench',430,1510,92],['crates',978,1510,72]],
    'root-apiary':[['planter',430,1510,76],['lantern',978,1510,34]],
    'root-herbalist':[['planter',430,1510,76],['bench',978,1510,92]],
    'iron-smelter':[['barrel',430,1510,62],['lantern',978,1510,34]],
    'iron-mine':[['sign',430,1510,58],['crates',978,1510,72]],
    'iron-stonecutter':[['crates',430,1510,72],['bench',978,1510,92]],
    'iron-hall':[['bench',430,1510,92],['sign',978,1510,58]],
    'iron-cartwright':[['fence',430,1510,96],['barrel',978,1510,62]]};
  let glow=null;
  function drawProp(pr){
    if(!atlas.complete||!atlas.naturalWidth)return;
    const c=CELL[pr[0]];if(!c)return;
    const w=pr[3],h=w*c[3]/c[2];
    x.save();x.fillStyle='rgba(16,10,6,.30)';x.beginPath();
    x.ellipse(pr[1],pr[2]+3,w*.36,8,0,0,7);x.fill();
    x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
    x.drawImage(atlas,c[0]+3,c[1]+3,c[2]-6,c[3]-6,pr[1]-w/2,pr[2]-h,w,h);
    if(pr[0]==='lantern'){
      if(!glow){glow=document.createElement('canvas');
        glow.width=glow.height=128;
        const g=glow.getContext('2d');
        const gr=g.createRadialGradient(64,64,4,64,64,64);
        gr.addColorStop(0,'rgba(255,205,110,1)');
        gr.addColorStop(1,'rgba(255,205,110,0)');
        g.fillStyle=gr;g.fillRect(0,0,128,128)}
      x.globalCompositeOperation='lighter';
      x.globalAlpha=.16+.06*Math.sin(T*11+pr[1]);
      x.drawImage(glow,pr[1]-74,pr[2]-h-40,148,148)}
    x.restore()}
  const propsFor=()=>scene==='in'&&curB&&curB.settlement?(PAIR[curB.id]||[]):[];
  const prevDraw=typeof drawInterior==='function'?drawInterior:null;
  if(prevDraw)drawInterior=function(){
    prevDraw();
    const props=propsFor();if(!props.length)return;
    const behind=props.filter(p=>p[2]<hero.y);
    const front=props.filter(p=>p[2]>=hero.y);
    behind.forEach(drawProp);
    if(behind.length&&typeof drawHero==='function'){
      try{drawHeroRing();drawHero(1)}catch(e){}}
    front.forEach(drawProp);
  };
  const prevSolid=typeof solidAt==='function'?solidAt:null;
  if(prevSolid)solidAt=function(px,py){
    for(const pr of propsFor()){
      const rx=pr[3]*.42+14,ry=26;
      const dx=(px-pr[1])/rx,dy=(py-pr[2])/ry;
      if(dx*dx+dy*dy<1)return true} /* exact ellipse = visible body+feet */
    return prevSolid(px,py)};
  window.__worldTraversal1430={settlementInteriors:Object.keys(PAIR).length,
    propsPerInterior:2,separateEntities:true,exactCollision:true,
    depthSplit:true,repainted:false,liveProven:false,newSql:false,
    propsFor:(id)=>PAIR[id]||[]};
})();
