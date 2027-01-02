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
   grainfield:{center:[.500,.400],buildings:{ /* v1947 BOX1947 re-measured from the Grainfield plate itself (overlay checked): model boxes stood south/east on wheat, grass, sacks and path, so entrance prompt/landing and keeper home sat off the visible doors (mill door in the wheat field, bakery door on south grass, granary door on the sack row, herbhouse door south-east on the path); box and door now on the visible bodies and door arches, FOOT base contour unchanged */
     'grain-mill':[.255,.015,.355,.230,.305],
     'grain-bakery':[.415,.030,.555,.205,.460],
     'grain-granary':[.640,.065,.775,.260,.675],
     'grain-farmhouse':[.045,.285,.175,.460,.140],
     'grain-herbhouse':[.155,.535,.305,.725,.260],
     'grain-barn':[.625,.500,.825,.700,.655]}},
   rootwood:{center:[.445,.575],buildings:{ /* v1950 BOX1950 re-measured from the living Rootwood frame itself (overlay rootwood-box-v1950/overlay.jpg checked): model boxes/doors stood off the visible bodies, so entrance prompt/landing and keeper home sat on open dirt, cobble, log pile, crate and pond (sawmill door 1441,574 on dirt 114 south of its arch, keeper 1536,659 on the log pile; carpenter door 510,966 on the cobble south of the yard, not the lit door; apiary keeper 745,1701 on the beehive crate; herbalist keeper 2071,1166 in the pond; hunters keeper override 694,610 in the hedge north of the carpenter roof); box and door now on the visible bodies and door arches, FOOT1949 base contour and collision unchanged, keeper homes south of the visible base band (KEEP1950 overrides in settlements-free where door+95 lands on a prop) */
     'root-hunters':[.100,.025,.345,.230,.245],
     'root-sawmill':[.505,.090,.770,.243,.533],
     'root-carpenter':[.035,.305,.408,.463,.259],
     'root-apiary':[.085,.605,.310,.834,.243],
     'root-herbalist':[.720,.335,.950,.557,.773]}},
   ironhollow:{center:[.500,.450],buildings:{ /* v1947 BOX1947 re-measured from the Ironhollow plate itself (overlay checked): model boxes stood south/east on path, rails, pillar, grass and logs, so entrance prompt/landing and keeper home sat off the visible doors (mine door on the rails, stonecutter door on the broken pillar, hall door far south on the grass by the lamp, cartwright door on the log pile); box and door now on the visible bodies and door arches, FOOT base contour and cartwright keeper override unchanged */
     'iron-smelter':[.150,.050,.360,.295,.285],
     'iron-mine':[.665,.085,.845,.290,.740],
     'iron-stonecutter':[.040,.315,.225,.530,.175],
     'iron-hall':[.130,.575,.365,.775,.305],
     'iron-cartwright':[.695,.475,.905,.715,.745]}}};
  /* v1948 DEPTH1948: [x0,x1,visible FOOT base] slices per building,
     measured from the FOOT base contour on the plates (overlay
     checked); crop and sort line on the visible base, not box. */
  const DEPTH1948={
     'grain-mill':[[631,702,458],[702,772,465],[772,843,472],[843,913,412]],
     'grain-bakery':[[1050,1148,363],[1148,1246,427],[1246,1343,427],[1343,1441,382]],
     'grain-granary':[[1624,1719,515],[1719,1814,515],[1814,1908,515],[1908,2003,515]],
     'grain-farmhouse':[[95,185,875],[185,275,898],[275,364,898],[364,454,891]],
     'grain-herbhouse':[[387,490,1434],[490,593,1434],[593,695,1434],[695,798,1398]],
     'grain-barn':[[1586,1719,1346],[1719,1852,1357],[1852,1985,1309],[1985,2118,1302]],
     'iron-smelter':[[374,512,574],[512,650,574],[650,788,574],[788,926,517]],
     'iron-mine':[[1688,1816,554],[1816,1943,539],[1943,2071,573],[2071,2199,573]],
     'iron-stonecutter':[[82,207,972],[207,332,1051],[332,457,1051],[457,582,987]],
     'iron-hall':[[324,478,1592],[478,633,1600],[633,788,1623],[788,943,1450]],
     'iron-cartwright':[[1764,1902,1301],[1902,2040,1391],[2040,2178,1395],[2178,2316,1383]]};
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
      /* v1948 DEPTH1948 Grainfield+Ironhollow depth realignment:
         the front-alpha crop and its sort line were the model box
         bottom, 10-140 world px north of the visible FOOT base
         (iron-hall box bottom 1483 vs visible base 1623), so the
         crop cut the visible base strip off every building, a hero
         behind a building showed his feet over that strip, and a
         hero on the strip south of the box bottom was drawn over
         the visible south wall. Depth is now four vertical slices
         per building, each crop reaching its visible FOOT base+6
         and sorting on that slice base (overlay checked on both
         plates); keeper homes stay south of their slice base.
         Rootwood keeps its living-video depth, unchanged. */
      const slices=DEPTH1948[b.id];
      if(slices){
        for(const sl of slices){
          if(!bodies.some(e=>e.y<sl[2]&&e.y>bx[1]-150&&e.x>sl[0]-70&&e.x<sl[1]+70))continue;
          ents.push({y:sl[2],x:(sl[0]+sl[1])/2,w:sl[1]-sl[0],h:sl[2]+6-bx[1],
            f:()=>{x.drawImage(front,sl[0]/K,bx[1]/K,(sl[1]-sl[0])/K,(sl[2]+6-bx[1])/K,
              sl[0],bx[1],sl[1]-sl[0],sl[2]+6-bx[1])}});
        }
        continue;
      }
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
  /* v1765 old invisible rectangle building collision DELETED at Eron order; settlements-free-v1765 owns settlement collision, exact building base only, everything else free. */
  window.__settlementsHalfCity1755={world:[W1755,H1755],
    cityWorld:[3600,2700],areaRatio:(W1755*H1755)/(3600*2700),
    plate:[PW,PH],buildings:Object.keys(door1755).length,
    doors:door1755,depth1948:Object.keys(DEPTH1948).length,noInvisibleWall:true};
})();
