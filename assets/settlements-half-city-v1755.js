/* v1755 Eron: settlement maps were very small; make each about half
   Ash City map and similar to it. Ash City world 3600x2700; each
   settlement world is now 2550x1913 (area ~50% of city, same 4:3),
   new spacious cobbled plate 2160x1620 like the city, own identity
   kept, night naturally lamp-lit like the city. Collision only on
   visible building body / centre well-fire / NPC feet, entrance
   corridor and south gate open, no invisible wall. */
(function(){
  const W1755=2550,H1755=1913,PW=2160,PH=1620,K=W1755/PW;
  const BOX={
   grainfield:{center:[.500,.400],buildings:{
     'grain-mill':[.245,.030,.365,.270,.325],
     'grain-bakery':[.430,.035,.575,.225,.485],
     'grain-granary':[.645,.060,.790,.270,.695],
     'grain-farmhouse':[.035,.270,.175,.470,.145],
     'grain-herbhouse':[.145,.520,.315,.750,.255],
     'grain-barn':[.630,.480,.845,.710,.665]}},
   rootwood:{center:[.500,.410],buildings:{
     'root-hunters':[.155,.040,.340,.300,.285],
     'root-sawmill':[.615,.050,.865,.270,.765],
     'root-carpenter':[.020,.270,.205,.500,.145],
     'root-apiary':[.155,.560,.335,.840,.285],
     'root-herbalist':[.675,.500,.885,.740,.725]}},
   ironhollow:{center:[.500,.450],buildings:{
     'iron-smelter':[.155,.045,.375,.300,.305],
     'iron-mine':[.645,.070,.865,.300,.745],
     'iron-stonecutter':[.030,.300,.225,.550,.165],
     'iron-hall':[.125,.570,.375,.850,.305],
     'iron-cartwright':[.685,.470,.905,.730,.765]}}};
  const door1755={};
  for(const sid in BOX){
    const st=SETTLEMENTS[sid];if(!st)continue;
    st.spawn=[1275,1660];st.gate=[1275,1745];
    st.center=[BOX[sid].center[0]*W1755,BOX[sid].center[1]*H1755,110];
    for(const b of st.buildings){
      const bx=BOX[sid].buildings[b.id];if(!bx)continue;
      const x0=bx[0]*W1755,y0=bx[1]*H1755,x1=bx[2]*W1755,y1=bx[3]*H1755;
      door1755[b.id]=[bx[4]*W1755,y1];
      const apply=o=>{o.x=(x0+x1)/2;o.y=y1-60;o.fp=[x0,x1,y0];
        o.npcAt=[bx[4]*W1755+95,y1+85];o.box1755=[x0,y0,x1,y1]};
      apply(b);
      const all=ALL_B.find(v=>v.id===b.id);if(all&&all!==b)apply(all);
    }
  }
  for(const n of npcs){
    if(!BOX[n.scene]||!n.b||!door1755[n.b.id])continue;
    n.home=door1755[n.b.id][0]+95;n.homeY=door1755[n.b.id][1]+85;
    n.range=Math.min(n.range||55,40); /* v1760 wander north point stays south of the door, NPC never walks into the building body */
    n.x=n.px=n.home;n.y=n.py=n.homeY;
  }
  for(const c of CATS){
    if(!BOX[c.scene])continue;
    c.home=[1420,BOX[c.scene].center[1]*H1755+190];
    c.box=[1050,1500,BOX[c.scene].center[1]*H1755+90,BOX[c.scene].center[1]*H1755+300];
    c.x=c.tx=1420;c.y=c.ty=c.home[1];
  }
  const prevSceneSize=sceneSize;
  sceneSize=function(){return BOX[scene]?{w:W1755,h:H1755}:prevSceneSize()};
  const prevEntranceX=entranceX,prevEntranceY=window.entranceY;
  entranceX=function(b){return b&&door1755[b.id]?door1755[b.id][0]:prevEntranceX(b)};
  window.entranceY=function(b){return b&&door1755[b.id]?door1755[b.id][1]+14:prevEntranceY(b)};
  const imgs1755={};
  function plate1755(sid,night){
    const src='assets/settlements/'+sid+(night?'-night':'')+'.webp';
    if(!imgs1755[src])imgs1755[src]=loadPlate(new Image(),src,'high');
    return imgs1755[src];
  }
  /* v1760 Eron: all 3 settlement maps broken/fragmented. Root: the
     depth pass redrew each building as a RECTANGULAR crop of the
     plate over hero/NPC behind it, cutting a visible chunk out of
     the map. Front plates are the same plate with alpha only on the
     exact SAM2.1 building body, so depth cover is the building
     itself, never a rectangle. */
  function front1755(sid,night){
    const src='assets/settlements/'+sid+'-front'+(night?'-night':'')+'.webp';
    if(!imgs1755[src])imgs1755[src]=loadPlate(new Image(),src,'high');
    return imgs1755[src];
  }
  function night1755(){
    const hour=((Date.now()/1000)%600)/600*24;
    return hour>=19.5||hour<5;
  }
  const prevDrawSettlement=drawSettlement;
  drawSettlement=function(cam){
    if(!BOX[scene]){prevDrawSettlement(cam);return}
    const st=SETTLEMENTS[scene],night=night1755();
    let plate=plate1755(scene,night);
    if(!plateReady(plate)&&plateReady(plate1755(scene,!night)))
      plate=plate1755(scene,!night);
    if(plateReady(plate))drawPlateView(plate,cam,W1755,H1755,'#141d18');
    else{x.fillStyle='#2a3a2a';
      x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
    const ents=[];
    const front=front1755(scene,night);
    const bodies=[hero,...placeNpcs()];
    if(plateReady(front))for(const b of placeBuildings()){
      const bx=b.box1755;if(!bx)continue;
      /* depth cover only while a body is actually behind this
         building; exact alpha body, never a rectangular chunk */
      if(!bodies.some(e=>e.y<bx[3]&&e.y>bx[1]-150&&e.x>bx[0]-70&&e.x<bx[2]+70))continue;
      ents.push({y:bx[3],x:(bx[0]+bx[2])/2,w:bx[2]-bx[0],h:bx[3]-bx[1],
        f:()=>{x.drawImage(front,bx[0]/K,bx[1]/K,(bx[2]-bx[0])/K,(bx[3]-bx[1])/K,
          bx[0],bx[1],bx[2]-bx[0],bx[3]-bx[1])}});
    }
    for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
    for(const c of CATS)if(c.scene===scene)
      ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
    for(const rp of remotePlayers.values())if(rp.scene===scene)
      ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
    ents.push({y:hero.y,x:hero.x,hero:1,
      f:()=>{drawHeroRing();drawHero(heroAlpha)}});
    if(typeof companionInfo==='function'&&companionInfo())
      ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
    ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0)));
    const vy0=cam.y-cam.viewH/2-420,vy1=cam.y+cam.viewH/2+260;
    const vx0=cam.x-cam.viewW/2-420,vx1=cam.x+cam.viewW/2+420;
    for(const e of ents)
      if(e.y>vy0&&e.y-(e.h||0)<vy1&&e.x+(e.w||0)/2>vx0&&e.x-(e.w||0)/2<vx1)
        (window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    if(near&&near.type==='entrance'&&near.b)
      label(entranceX(near.b),entranceY(near.b)+16,
        near.b.icon+' '+near.b.name,near.b.acc,20,true);
    if(near&&near.type==='returnGate')
      label(st.gate[0],st.gate[1]-40,'🏰 برگشت به شهر خاکستر','#ffd75e',19,true);
  };
  const prevSolid=solidAt;
  solidAt=function(px,py){
    if(!BOX[scene])return prevSolid(px,py);
    const st=SETTLEMENTS[scene];
    const gateLane=Math.abs(px-1275)<95&&py>1500;
    if(px<70||px>W1755-70||py<70||(py>H1755-70&&!gateLane))return true;
    for(const b of placeBuildings()){
      const bx=b.box1755;if(!bx)continue;
      const bw=bx[2]-bx[0];
      const x0=bx[0]+bw*.12,x1=bx[2]-bw*.12;
      const top=bx[1]+(bx[3]-bx[1])*.22,base=bx[3];
      if(px<x0||px>x1||py<top||py>base+2)continue;
      if(Math.abs(px-door1755[b.id][0])<46&&py>base-70)continue;
      return true;
    }
    if(((px-st.center[0])/120)**2+((py-(st.center[1]+25))/55)**2<1)
      return true;
    for(const n of placeNpcs())
      if(dist(px,py,n.x,n.y)<26)return true;
    return false;
  };
  window.__settlementsHalfCity1755={world:[W1755,H1755],
    cityWorld:[3600,2700],areaRatio:(W1755*H1755)/(3600*2700),
    plate:[PW,PH],buildings:Object.keys(door1755).length,
    doors:door1755,noInvisibleWall:true};
})();
