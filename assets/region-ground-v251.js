/* v251/v284: danger-region tile grounds (hub + 50 zones + boss rooms)
   as separate cached tile layers with gate/door/lamp entities. Flat
   region plates are never drawn under entities, even while loading. */
/* v324: ground identity follows the approved v304 region names.
   The old table still carried pre-rename themes shifted across regions. */
const REGION_GROUND=[
  {name:'جنگل سوخته',base:2,road:2,plaza:3,ground:'#4a3426',tint:'rgba(70,34,20,.34)'},
  {name:'باتلاق پژواک',base:1,road:2,plaza:2,ground:'#2e4a3e',tint:'rgba(30,84,70,.34)'},
  {name:'کوهستان آهن سرد',base:3,road:0,plaza:3,ground:'#5d6874',tint:'rgba(96,116,134,.32)'},
  {name:'ساحل طوفان نمک',base:2,road:2,plaza:3,ground:'#8a7a5c',tint:'rgba(84,140,150,.28)'},
  {name:'بیابان شیشه‌ای',base:2,road:0,plaza:3,ground:'#9a7a4e',tint:'rgba(214,170,92,.30)'},
  {name:'جنگل قارچ نورانی',base:1,road:2,plaza:3,ground:'#263f36',tint:'rgba(72,150,116,.30)'},
  {name:'شهر ویران ساعت‌ها',base:3,road:0,plaza:3,ground:'#5c5548',tint:'rgba(112,96,72,.32)'},
  {name:'آتشفشان قلب زمین',base:2,road:0,plaza:3,ground:'#4a241c',tint:'rgba(150,48,24,.34)'},
  {name:'تالار یخ ابدی',base:3,road:0,plaza:3,ground:'#7d93a6',tint:'rgba(170,205,235,.30)'},
  {name:'شکاف آسمان و تاج خاکستر',base:3,road:0,plaza:3,ground:'#46304e',tint:'rgba(104,62,150,.34)'}];
window.__regionGround324={themes:REGION_GROUND.map(t=>t.name),
  identityAligned:true};
const regionGroundCache={},regionGroundTextured={};
/* v711 one deterministic layout descriptor per hub/zone/boss room,
   derived only from the approved region palette + r/zi/kind. Ground,
   props, collision and minimap all consume it, so the 60 maps stop
   being one template re-tinted while gates/spawns/doors stay locked. */
function areaLayout(r,zi,kind){
  const pal=(typeof ENV_REGION_PALETTE!=='undefined'&&
    ENV_REGION_PALETTE[r-1])||['stone','stone','pebbles','grass'];
  const off=(r%2?1:-1)*(210+((r*47+zi*31)%90));
  let paths;
  if(kind){paths=[[[1024,1740],[1024,1280]],[[1024,760],[1024,470]]]}
  else if(zi===0){paths=ZONE_GATES.map((gt,gi)=>{
      const mx=(1024+gt[0])/2,my=(1013+gt[1])/2,
        dx=gt[0]-1024,dy=gt[1]-1013,L=Math.hypot(dx,dy)||1,
        bend=((r*31+gi*67)%161)-80;
      return [[1024,1013],[mx-dy/L*bend,my+dx/L*bend],gt]});
    paths.push([[1024,1013],[1024,1780]])}
  else if(zi===2)paths=[[[1024,1780],[1024+off,1330],
    [1024-off,870],[1024,470],[1024,300]]];
  else if(zi===3)paths=[[[1024,1780],[700,1260],[700,780],[1024,470],
    [1024,300]],[[1024,1780],[1348,1260],[1348,780],[1024,470]]];
  else if(zi===4)paths=[[[1024,1780],[1024-off,1460],[1024+off,1120],
    [1024-off,780],[1024,470],[1024,300]]];
  else if(zi===5)paths=[[[1024,1780],[1024,470],[1024,300]],
    [[1024,470],[740,360+((r*29)%80)],[420,470]]];
  else paths=[[[1024,1780],[1024,470],[1024,300]]];
  const plazaRx=302+((r*37+zi*53)%88),plazaRy=232+((r*41+zi*29)%64);
  const landmarkSize=222+((r*29+zi*43)%62);
  return{r,zi,kind:kind||(zi===0?'hub':'zone'),paths,plazaRx,plazaRy,
    landmarkType:pal[zi%4],landmarkSize,
    landmarkRx:landmarkSize*.42,landmarkRy:landmarkSize*.21,
    companionType:pal[(zi+2)%4],
    companionDx:(r%2?1:-1)*(150+((r*17+zi*23)%60)),
    lamps:[[700-((r*13+zi*7)%50),1013],[1348+((r*11+zi*5)%50),1013],
      [700-((zi*19)%60),560],[1348+((zi*17)%60),560]],
    arenaRx:kind==='boss'?900:850,arenaRy:kind==='boss'?720:672,
    tintAlpha:.24+zi*.025,seed:r*1009+zi*917+(kind==='boss'?71:kind?37:0)}}
window.__areaLayout711={descriptor:true,maps:60,bossRooms:60,
  gatesSpawnsLocked:true,newAssets:false,extraButton:false};
function regionPlaza576(g,th,layout){ /* v576/v711 feathered plaza, per-area radii */
  const rx=layout?layout.plazaRx:340,ry=layout?layout.plazaRy:268;
  g.save();g.beginPath();g.ellipse(1024,1043,rx,ry,0,0,7);g.clip();
  for(let ty=768;ty<1320;ty+=256)for(let tx=640;tx<1410;tx+=256)
    settleTile(g,th.plaza,tx,ty,256,256);
  g.restore();
  for(let i=0;i<240;i++){const a=i*2.399963,rr=1+((i*37)%23-11)/90;
    const px=1024+Math.cos(a)*rx*rr,py=1043+Math.sin(a)*ry*rr;
    g.fillStyle=i%2?'rgba(84,104,63,.28)':'rgba(170,150,118,.26)';
    g.beginPath();g.ellipse(px,py,8+(i%17),4+(i%9),a,0,7);g.fill()}}
function buildRegionGround(key,r,zi,kind){const layout=areaLayout(r,zi,kind);
  const th=REGION_GROUND[r-1];
  const c=document.createElement('canvas');c.width=2048;c.height=2027;
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;
  g.fillStyle=th.ground||'#3a3a44';
  g.fillRect(0,0,2048,2027); /* v290 Region 1 can never render black */
  for(let ty=0;ty<2027;ty+=256)for(let tx=0;tx<2048;tx+=256)
    settleTile(g,th.base,tx,ty,256,256);
  g.save();g.globalAlpha=layout.tintAlpha/.34;g.fillStyle=th.tint;
  g.fillRect(0,0,2048,2027);g.restore(); /* v711 depth grows with area */
  /* themed ground patches, deterministic per zone, off the main path */
  const rnd=seededRand(r*7919+(zi||0)*104729);
  for(let i=0;i<9;i++){
    const px=180+rnd()*1688,py=430+rnd()*1280;
    if(Math.abs(px-1024)<230)continue;
    g.save();g.globalAlpha=.16+rnd()*.14;
    g.fillStyle=i%2?th.ground:th.tint; /* v711 themed patches, no black/white */
    g.beginPath();g.ellipse(px,py,150+rnd()*230,64+rnd()*90,rnd()*.8-.4,0,7);
    g.fill();g.restore()}
  if(kind){ /* v711 boss arena floor, not zone paths to absent gates */
    g.save();g.beginPath();
    g.ellipse(1024,1050,layout.arenaRx,layout.arenaRy,0,0,7);g.clip();
    for(let ty=320;ty<1800;ty+=256)for(let tx=96;tx<1960;tx+=256)
      settleTile(g,th.plaza,tx,ty,256,256);
    g.restore();
    for(const pts of layout.paths)for(let i=0;i+1<pts.length;i++)
      settlePath(g,th.road,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],170);
  }else{
    for(const pts of layout.paths)for(let i=0;i+1<pts.length;i++)
      settlePath(g,th.road,pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],
        zi===0?150:185);
    regionPlaza576(g,th,layout);
  }
  const keys=Object.keys(regionGroundCache);
  if(keys.length>1){delete regionGroundCache[keys[0]];
    delete regionGroundTextured[keys[0]]} /* v287 bound memory: current + previous ground only */
  regionGroundCache[key]=c;
  regionGroundTextured[key]=plateReady(cityGroundAtlas);return c}
function regionGroundFor(key,r,zi,kind){
  if(!regionGroundCache[key]||(!regionGroundTextured[key]&&
      plateReady(cityGroundAtlas)))buildRegionGround(key,r,zi,kind);
  else{const c=regionGroundCache[key],t=regionGroundTextured[key];
    delete regionGroundCache[key];delete regionGroundTextured[key];
    regionGroundCache[key]=c;regionGroundTextured[key]=t} /* v710 LRU */
  return regionGroundCache[key]}
const _drawRegionScene251=drawRegionScene;
drawRegionScene=function(cam){
  const i=sceneInfo();
  if(!i){_drawRegionScene251(cam);return} /* v284: no flat-plate fallback */
  const R=REGIONS[i.r-1],sz=sceneSize();
  x.fillStyle='#171126';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  const rgc=regionGroundFor(scene,i.r,i.kind==='hub'?0:i.zi);
  const rgx0=Math.max(0,cam.x-cam.viewW/2-40),rgy0=Math.max(0,cam.y-cam.viewH/2-40);
  const rgx1=Math.min(sz.w,cam.x+cam.viewW/2+40),rgy1=Math.min(sz.h,cam.y+cam.viewH/2+40);
  if(rgx1>rgx0&&rgy1>rgy0)x.drawImage(rgc,rgx0,rgy0,rgx1-rgx0,rgy1-rgy0,rgx0,rgy0,rgx1-rgx0,rgy1-rgy0); /* v283 camera region only */
  const gates=i.kind==='hub'
    ?[...ZONE_GATES.map((g,zi)=>({x:g[0],y:g[1],
        t:'⬆️ '+fa(zi+1)+'. '+R.zones[zi]})),
      {x:1024,y:1780,t:i.r===1?'🏰 شهر خاکستر':'⬅️ منطقه '+fa(i.r-1)}]
    :[{x:1024,y:1780,t:'⬇️ مرکز منطقه '+fa(i.r)},
      {x:1024,y:300,t:i.zi<5?'⬆️ محدوده '+fa(i.zi+1):
        i.r<10?'➡️ منطقه '+fa(i.r+1):'👑 پایان'}];
  const gateDs=gates.map(g=>dist(hero.x,hero.y,g.x,g.y));
  const gateMin=Math.min(...gateDs);
  gates.forEach((g,gi)=>{const d=gateDs[gi];if(d>620)return;
    x.fillStyle='rgba(255,190,80,'+
      (clamp(1-d/620,0,1)*(.30+Math.sin(T*3)*.07))+')';
    x.beginPath();x.ellipse(g.x,g.y,72,48,0,0,7);x.fill();
    if(d<430&&d===gateMin)label(g.x,g.y-150,g.t,'#ffd75e',20)});
  if(near&&near.x!==undefined){
    x.strokeStyle=near.type==='mob'?'#ff5a5a':'#ffd75e';x.lineWidth=4;
    x.beginPath();
    x.ellipse(near.x,near.type==='mob'?near.y+8:near.y+34,
      46+Math.sin(T*5)*5,16+Math.sin(T*5)*2,0,0,7);x.stroke()}
drawHeroRing();
  const ents=[];
  for(const g of gates)
    ents.push({y:g.y+40,x:g.x,
      f:()=>drawCityEntity(6,g.x,g.y+40,300,275,0)});
  const layout711=areaLayout(i.r,i.kind==='hub'?0:i.zi);
  for(const lp of layout711.lamps)
    ents.push({y:lp[1],x:lp[0],
      f:()=>drawCityEntity(10,lp[0],lp[1],76,180,0)});
  /* v665 visible centre landmark in every hub and all 50 zones: the
     centre collision is this separate themed entity, never an invisible
     wall on an empty plaza. Existing approved env sprites only. */
  ents.push({y:1062,x:1024,f:()=>{
    if(typeof drawEnvSpriteAt==='function'){
      drawEnvSpriteAt(layout711.landmarkType,1024,1062,
        layout711.landmarkSize,layout711.seed);
      drawEnvSpriteAt(layout711.companionType,
        1024+layout711.companionDx,1096,104,layout711.seed+9)}
    else drawCityEntity(8,1024,1062,260,240,0);
    label(1024,790,(i.kind==='hub'?'🏛️ مرکز منطقه ':'🏛️ ')+
      (i.kind==='hub'?R.name:R.zones[i.zi-1]),'#ffe9a8',21,true)}});
  if(i.kind==='zone'){
    ents.push({y:BOSS_ROOM_POS.mini[1],x:BOSS_ROOM_POS.mini[0],
      f:()=>drawBossGateDoor(BOSS_ROOM_POS.mini[0],BOSS_ROOM_POS.mini[1],
        '🚪 اتاق مینی‌باس','#c07aff')});
    if(i.zi===5)ents.push({y:470,x:420,
      f:()=>drawBossGateDoor(420,470,'👑 تالار باس منطقه','#ffcf4d')});
    for(const e of spawnLiving(i.r,i.zi))if(!e.deadUntil||(e.deadAt&&Date.now()-e.deadAt<12000)) /* v1516 corpse lingers */
      ents.push({y:e.y,x:e.x,f:()=>drawLivingMonster(e)});
    /* lair markers preserved from v228 */
    const seen=new Set();
    for(const e of spawnLiving(i.r,i.zi)){
      if(e.pack<0||seen.has(e.pack))continue;seen.add(e.pack);
      if(dist(e.homeX,e.homeY,hero.x,hero.y)>900)continue;
      const hx=e.homeX,hy=e.homeY;
      ents.push({y:hy-2,x:hx,f:()=>{
        x.save();x.translate(hx,hy);
        x.fillStyle='rgba(0,0,0,.4)';x.beginPath();
        x.ellipse(0,10,86,26,0,0,7);x.fill();
        x.strokeStyle='rgba(255,207,77,.55)';x.lineWidth=3;x.beginPath();
        x.ellipse(0,6,78,23,0,0,7);x.stroke();
        /* v594 monster lair drawn twig nest + eggs, no emoji picture */
        x.strokeStyle='#6d4f30';x.lineCap='round';
        for(let i=0;i<9;i++){x.lineWidth=5;x.beginPath();
          x.moveTo(-58+i*13,8);x.quadraticCurveTo(-30+i*8,-16,8+i*6,4);x.stroke()}
        for(const ex of[-24,0,24]){x.fillStyle='#e8dcc0';x.beginPath();
          x.ellipse(ex,-8,13,17,.2,0,7);x.fill();
          x.fillStyle='rgba(122,74,50,.55)';x.beginPath();
          x.ellipse(ex-3,-12,3,4,0,0,7);x.fill()}x.restore();
        label(hx,hy-58,'لانه هیولاها','#ffd75e',17)}})}
  }
  for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)}); /* v673 hub guard */
  for(const rp of remotePlayers.values())if(rp.scene===scene)
    ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
  ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.push(...envDepthEntities(cam)); /* v289 */
  ents.sort((a,b)=>a.y-b.y);
  const vy0=cam.y-cam.viewH/2-340,vy1=cam.y+cam.viewH/2+190;
  const vx0=cam.x-cam.viewW/2-240,vx1=cam.x+cam.viewW/2+240;
  for(const e of ents)if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)e.f();
  const my2=hero.y-168+Math.sin(T*3.2)*5;
  x.fillStyle='#ffd75e';x.strokeStyle='#3a2400';x.lineWidth=2;x.beginPath();
  x.moveTo(hero.x-13,my2);x.lineTo(hero.x+13,my2);
  x.lineTo(hero.x,my2+20);x.closePath();x.fill();x.stroke()};
const _drawSettlement251=drawSettlement;
drawSettlement=function(cam){
  if(scene!=='bossroom'||!bossRoom){
    _drawSettlement251(cam);return} /* v284: no flat-plate fallback */
  const b=bossRoom,R=REGIONS[b.r-1];
  x.fillStyle='#171126';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  const bgc=regionGroundFor('boss-'+b.r+'-'+b.zi+'-'+b.kind,b.r,b.zi,b.kind);
  const bgx0=Math.max(0,cam.x-cam.viewW/2-40),bgy0=Math.max(0,cam.y-cam.viewH/2-40);
  const bgx1=Math.min(2048,cam.x+cam.viewW/2+40),bgy1=Math.min(2027,cam.y+cam.viewH/2+40);
  if(bgx1>bgx0&&bgy1>bgy0)x.drawImage(bgc,bgx0,bgy0,bgx1-bgx0,bgy1-bgy0,bgx0,bgy0,bgx1-bgx0,bgy1-bgy0); /* v284 camera region only */
  /* v577 boss hall floor is a soft oval arena, not a dark rectangle */
  const bl711=areaLayout(b.r,b.zi,b.kind);
  x.fillStyle='rgba(10,6,24,.34)';x.beginPath();
  x.ellipse(1024,1050,bl711.arenaRx+30,bl711.arenaRy+28,0,0,7);x.fill();
  x.strokeStyle=b.kind==='boss'?'rgba(255,207,77,.8)':'rgba(192,122,255,.8)';
  x.lineWidth=8;x.beginPath();
  x.ellipse(1024,1050,bl711.arenaRx,bl711.arenaRy,0,0,7);x.stroke();
  for(let wx=260;wx<1900;wx+=330){
    drawCityEntity(4,wx,392,330,140,0);
    drawCityEntity(4,wx,1812,330,140,0)}
  for(const lp of[[300,620],[1748,620],[300,1500],[1748,1500]])
    drawCityEntity(10,lp[0],lp[1],82,196,0);
  label(1024,408,(b.kind==='boss'?'👑 تالار باس منطقه':'🚪 اتاق مینی‌باس')+
    ' — '+b.def.name,'#ffe9a8',34,true);
  label(1024,458,R.icon+' '+R.name+' — '+R.zones[b.zi-1],'#cbb8ff',24,true);
  drawBossGateDoor(1024,1740,'🏃 خروج اضطراری','#ff8a8a');
  const ents=b.defeated1251?[]:[{y:b.y,x:b.x,f:()=>drawLivingMonster({def:b.def, /* v1251 defeated final boss body gone, open gate remains */
    slot:b.kind==='boss'?9:8,x:b.x,y:b.y,dir:b.dir||1,
    state:b.moving1180?'chase':'idle',phase:b.phase,alert:b.alert,atkT:0})}];
  for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)}); /* v675 boss-room guard */
  ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.push(...envDepthEntities(cam)); /* v595 boss-room sparse depth detail */
  ents.sort((a,c)=>a.y-c.y);for(const e of ents)e.f()};
