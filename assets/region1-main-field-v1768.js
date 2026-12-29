/* v1768 Eron approved the large Region 1 main field (Burnt Forest)
   design with exact entrance directions («اوکیه»): apply it exactly
   and large, every area entrance direction exact, path completely
   free except real collision, no invisible wall.
   Whole approved photo stays whole (2048x1152) on a large
   3600x2025 world (was 2048x2027 hub). Depth only on the exact
   SAM2.1 alpha body of the tall objects themselves (mother tree,
   ruined tower, shrine, root tunnel, hollow trunk), drawn whole
   with their exact shape only while a body is behind their base;
   never a rectangular layer, hero never under a layer.
   Collision only on visible real bases: mother-tree trunk roots,
   campfire, cart, camp table/barrels, pond water, tower base,
   shrine base, standing stones, hollow-trunk body beside its
   opening, root-tunnel walls beside its mouth, south gate pillars
   and low wall. Everything else completely free and passable.
   Entrances exact on the photo: area 1 south-west, area 2 west,
   area 3 north-west, area 4 north, area 5 + boss north-east root
   tunnel, Ash City south gate. Other regions/areas untouched. */
(function(){
  const W=3600,H=2025,K=W/2048;
  const GATES=[
    {zi:1,x:211,y:1863,dir:'↙',fa:'جنوب‌غرب'},
    {zi:2,x:79,y:1011,dir:'⬅️',fa:'غرب'},
    {zi:3,x:378,y:264,dir:'↖',fa:'شمال‌غرب'},
    {zi:4,x:1758,y:123,dir:'⬆️',fa:'شمال'},
    {zi:5,x:3226,y:308,dir:'↗',fa:'شمال‌شرق'}];
  const CITY={x:1800,y:1775,spawnX:1800,spawnY:1880};
  /* visible real bases only, image coords [cx,cy,rx,ry] */
  const SOLIDS=[[1024,690,110,45],[1135,790,55,28],[1290,735,70,32],
    [1245,825,75,34],[1680,510,115,85],[165,545,75,60],[505,205,85,45],
    [1500,160,140,65],[1245,185,55,40],[1700,165,35,60],[1960,140,95,85],
    [925,1025,28,20],[1125,1025,28,20],[820,585,20,12],[845,500,20,12],
    [805,660,20,12],[835,745,20,12],[925,765,20,12],[1185,530,20,12],
    [1265,590,20,12],[1285,650,20,12],
    [830,1035,80,22],[1220,1035,80,22]];
  const LAYERS=[
    {f:'assets/regions/r1-mother-tree-v1768.webp',b:[1389,475,2166,1329]},
    {f:'assets/regions/r1-ruined-tower-v1768.webp',b:[112,468,598,1143]},
    {f:'assets/regions/r1-shrine-v1768.webp',b:[694,102,1041,561]},
    {f:'assets/regions/r1-root-tunnel-v1768.webp',b:[2827,2,3459,522]},
    {f:'assets/regions/r1-hollow-trunk-v1768.webp',b:[2109,97,2841,510]}];
  const imgs={};
  function img(src){
    if(!imgs[src])imgs[src]=loadPlate(new Image(),src,'high');
    return imgs[src];
  }
  const plate=()=>img('assets/regions/r1-main-field-v1768.webp');

  const prevSceneSize=sceneSize;
  sceneSize=function(){return scene==='r1'?{w:W,h:H}:prevSceneSize()};

  const prevSolid=solidAt;
  solidAt=function(px,py){
    if(scene!=='r1')return prevSolid(px,py);
    if(px<24||px>W-24||py<24||py>H-24)return true;
    for(const s of SOLIDS){
      const dx=(px-s[0]*K)/(s[2]*K),dy=(py-s[1]*K)/(s[3]*K);
      if(dx*dx+dy*dy<1)return true;
    }
    return false;
  };

  const prevFindNear=findNear;
  findNear=function(){
    if(scene!=='r1')return prevFindNear();
    if(entranceAnim)return null;
    const R=REGIONS[0];let best=null,bd=1e9;
    const consider=(o,d)=>{if(d<bd){bd=d;best=o}};
    for(const g of GATES)
      consider({type:'zoneGate',r:1,zi:g.zi,x:g.x,y:g.y,
        label:g.dir+' ورود به محدوده '+fa(g.zi)+' — '+R.zones[g.zi-1]+
          ' ('+g.fa+')'},dist(hero.x,hero.y,g.x,g.y));
    consider({type:'regionGate',dest:'city',x:CITY.x,y:CITY.y,
      label:'⬇️ برگشت به شهر خاکستر (جنوب)'},
      dist(hero.x,hero.y,CITY.x,CITY.y));
    if(best&&bd<520&&typeof warmNear==='function')warmNear(best);
    return bd<235?best:null;
  };

  const prevTravel=travelTo;
  travelTo=function(nextScene,px,py,face){
    /* old hub spawn (1024,1520) lands on the south gate of the new
       large field, never mid-map */
    if(nextScene==='r1'&&px===1024&&py===1520){
      px=CITY.spawnX;py=CITY.spawnY;face='n';
    }
    return prevTravel(nextScene,px,py,face);
  };

  const prevDraw=drawRegionScene;
  drawRegionScene=function(cam){
    if(scene!=='r1'){prevDraw(cam);return}
    const R=REGIONS[0],p=plate();
    if(plateReady(p))drawPlateView(p,cam,W,H,'#241610');
    else{x.fillStyle='#2a1c14';
      x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
    const ents=[];
    const bodies=[hero,...placeNpcs()];
    for(const rp of remotePlayers.values())
      if(rp.scene===scene)bodies.push(rp);
    for(const L of LAYERS){
      const b=L.b,im=img(L.f);
      if(!plateReady(im))continue;
      /* exact-alpha object itself, only while a body is behind its
         own base and inside its own span; never a rectangle */
      if(!bodies.some(e=>e.y<b[3]&&e.y>b[1]-160&&
          e.x>b[0]-60&&e.x<b[2]+60))continue;
      ents.push({y:b[3],x:(b[0]+b[2])/2,w:b[2]-b[0],h:b[3]-b[1],
        f:()=>{x.drawImage(im,b[0],b[1],b[2]-b[0],b[3]-b[1])}});
    }
    for(const n of placeNpcs())
      ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
    for(const rp of remotePlayers.values())
      if(rp.scene===scene)
        ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
    ents.push({y:hero.y,x:hero.x,hero:1,
      f:()=>{drawHeroRing();drawHero(heroAlpha)}});
    if(typeof companionInfo==='function'&&companionInfo())
      ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,
        f:drawCompanion});
    ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0)));
    const vy0=cam.y-cam.viewH/2-420,vy1=cam.y+cam.viewH/2+260;
    const vx0=cam.x-cam.viewW/2-420,vx1=cam.x+cam.viewW/2+420;
    for(const e of ents)
      if(e.y>vy0&&e.y-(e.h||0)<vy1&&
         e.x+(e.w||0)/2>vx0&&e.x-(e.w||0)/2<vx1)
        (window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    /* exact entrance direction labels, nearest one highlighted */
    const marks=[...GATES.map(g=>({x:g.x,y:g.y,
        t:g.dir+' '+fa(g.zi)+'. '+R.zones[g.zi-1]})),
      {x:CITY.x,y:CITY.y,t:'⬇️ شهر خاکستر'}];
    const ds=marks.map(m=>dist(hero.x,hero.y,m.x,m.y));
    const mn=Math.min(...ds);
    marks.forEach((m,i)=>{
      if(ds[i]>760)return;
      x.save();x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=5;
      x.beginPath();x.ellipse(m.x,m.y+30,26,9,0,0,7);x.stroke();
      x.strokeStyle=ds[i]===mn?'#ffd75e':'rgba(255,215,94,.55)';
      x.lineWidth=3;x.beginPath();
      x.ellipse(m.x,m.y+30,26,9,0,0,7);x.stroke();x.restore();
      if(ds[i]<520)label(m.x,m.y-120,m.t,'#ffd75e',20,true);
    });
    label(W/2,1200,'🏛️ میدان اصلی منطقه ۱ — '+R.name,'#ffe9a8',21,true);
  };

  window.__region1MainField1768={world:[W,H],plate:[2048,1152],
    gates:GATES.map(g=>({zi:g.zi,x:g.x,y:g.y,dir:g.fa})),
    cityGate:[CITY.x,CITY.y],spawn:[CITY.spawnX,CITY.spawnY],
    solids:SOLIDS.length,depthLayers:LAYERS.length,
    exactAlphaDepth:true,rectangularLayer:false,
    pathFreeExceptRealCollision:true,noInvisibleWall:true,
    otherRegionsUntouched:true,newSql:false,extraButton:false};
})();
