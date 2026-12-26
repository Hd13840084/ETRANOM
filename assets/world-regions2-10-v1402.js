/* v1402 regions 2-10 world chain (locked themes 2026-12-25):
   باتلاق پژواک، کوهستان آهن سرد، ساحل طوفان نمک، بیابان شیشه‌ای،
   جنگل قارچ نورانی، شهر ویران ساعت‌ها، آتشفشان قلب زمین،
   تالار یخ ابدی، شکاف آسمان و تاج خاکستر. Each of the 45 areas
   gets 15 separate sprite props from the clean approved building-kit
   atlas (v1401), depth-ordered around the hero (behind props, hero
   repaint, front props), contact shadow, lantern glow sprite, exact
   ellipse collision = visible prop body. Props avoid the centre
   path corridor, camp/ruins/shrine/watch anchors and boss gate.
   Honest scope: landmarks/ground/monsters/boss gates preserved from
   danger-separate, not repainted; live proof owed per region.
   No SQL, Eron/checker untouched, no extra button. */
(function(){
  const atlas=new Image();atlas.src='assets/world-kit-v1401.webp?v=1401';
  const CELL={lantern:[214,812,36,115],sign:[254,812,73,110],
    crates:[331,812,81,105],barrel:[570,812,86,100],
    fence:[660,812,96,81],planter:[760,812,78,72],bench:[842,812,95,50]};
  const THEME={2:['lantern','barrel','fence','planter','sign'],
    3:['lantern','crates','fence','barrel','sign'],
    4:['lantern','barrel','crates','bench','sign'],
    5:['lantern','sign','crates','barrel','fence'],
    6:['lantern','planter','bench','fence','sign'],
    7:['lantern','sign','bench','crates','fence'],
    8:['lantern','barrel','crates','sign','fence'],
    9:['lantern','bench','sign','crates','planter'],
    10:['lantern','sign','planter','bench','crates']};
  const SPOTS=[[760,1660],[820,1560],[700,1460],[560,1760],[760,700],
    [1290,700],[1140,960],[640,1020],[1410,1020],[1300,1660],
    [1880,1660],[1600,1760],[560,900],[620,560],[760,1240]];
  const W={lantern:56,sign:104,crates:112,barrel:68,fence:120,
    planter:98,bench:120};
  function propsFor(sceneId){
    const m=/^z(\d+)_([1-5])$/.exec(sceneId||'');
    if(!m)return[];
    const r=+m[1],zi=+m[2];
    if(r<2||r>10)return[];
    const kinds=THEME[r];
    return SPOTS.map((s,i)=>{
      const kind=kinds[(i+zi+r)%kinds.length];
      const dx=((r*37+zi*53+i*29)%81)-40;
      const dy=((r*23+zi*41+i*17)%61)-30;
      return[kind,s[0]+dx,s[1]+dy,W[kind]]});
  }
  let glow=null;
  function drawProp(pr){
    if(!atlas.complete||!atlas.naturalWidth)return;
    const c=CELL[pr[0]];if(!c)return;
    const w=pr[3],h=w*c[3]/c[2];
    x.save();x.fillStyle='rgba(16,10,6,.34)';x.beginPath();
    x.ellipse(pr[1],pr[2]-2,w*.42,7,0,0,7);x.fill();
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
  const prevDraw=typeof drawRegionScene==='function'?drawRegionScene:null;
  if(prevDraw)drawRegionScene=function(cam){
    prevDraw(cam);
    const props=propsFor(scene);
    if(!props.length)return;
    const behind=props.filter(p=>p[2]<hero.y);
    const front=props.filter(p=>p[2]>=hero.y);
    behind.forEach(drawProp);
    if(behind.some(p=>Math.abs(p[1]-hero.x)<150&&hero.y-p[2]<170)&&typeof drawHero==='function'){ /* repaint only on real overlap, FPS */
      try{drawHeroRing();drawHero(1)}catch(e){}}
    front.forEach(drawProp);
  };
  const prevSolid=typeof solidAt==='function'?solidAt:null;
  if(prevSolid)solidAt=function(px,py){
    for(const pr of propsFor(scene)){
      const rx=pr[3]*.42,ry=16;
      const dx=(px-pr[1])/rx,dy=(py-(pr[2]-6))/ry;
      if(dx*dx+dy*dy<1)return true}
    return prevSolid(px,py)};
  window.__worldRegions2_10_1402={regions:[2,3,4,5,6,7,8,9,10],
    areas:45,propsPerArea:15,props:675,separateEntities:true,
    exactCollision:true,depthOrdered:true,repainted:false,
    liveProven:false,newSql:false,propsFor};
})();
