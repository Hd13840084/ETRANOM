/* v1769 Eron approved («اوکی اعمال کن») Region 1 five areas +
   dedicated mini-boss rooms + boss hall designs: apply exactly and
   large, every entrance/exit exact, path completely free except
   real collision, no invisible wall.
   Whole approved photos stay whole (2048x1152) on large
   3600x2025 worlds, same method as the v1768 main field. Depth
   only on the exact SAM2.1 alpha body of tall objects themselves
   (21 layers), drawn whole with exact shape only while a body is
   behind their base; never a rectangular layer, hero never under
   a layer. Collision only visible real bases (trunk roots, tower,
   shrine, altar, cabin, pond/river/chasm water beside bridges,
   crystals, campfire); everything else completely free.
   Exact directions: area1 return east / mini NW; area2 return
   east / mini NE; area3 return SE / mini north; area4 return
   south / mini north hollow trunk; area5 return SW / mini+boss
   NE; mini rooms exit SE/south/south/south/SW; boss hall exit SW,
   Region 2 gate NE behind the platform, opens after boss defeat
   (existing locked system). Other regions untouched. */
(function(){
  const W=3600,H=2025,K=W/2048;
  const SC={"z1": {"zi": 1, "name": "حاشیهٔ خاکستر", "ret": [1960, 300], "retDir": "➡️ شرق", "spawn": [1820, 340], "mini": [200, 140], "miniDir": "↖ شمال‌غرب", "miniFront": [330, 280], "solids": [[1024, 400, 150, 55], [300, 430, 42, 24], [1024, 660, 48, 26], [1500, 760, 60, 30], [620, 820, 55, 28]], "plate": "assets/regions/r1-z1-v1769.webp", "layers": [{"f": "assets/regions/r1-z1-trees-v1769.webp", "b": [1389, 21, 2324, 858]}, {"f": "assets/regions/r1-z1-rootgate-v1769.webp", "b": [0, 0, 974, 573]}]}, "z2": {"zi": 2, "name": "دامنهٔ برج سوخته", "ret": [1960, 740], "retDir": "➡️ شرق", "spawn": [1820, 740], "mini": [1720, 200], "miniDir": "↗ شمال‌شرق", "miniFront": [1590, 320], "solids": [[300, 600, 130, 50], [1400, 620, 70, 34], [900, 980, 120, 36], [1500, 980, 120, 36], [700, 520, 55, 28]], "plate": "assets/regions/r1-z2-v1769.webp", "layers": [{"f": "assets/regions/r1-z2-tower-v1769.webp", "b": [107, 677, 1157, 1586]}, {"f": "assets/regions/r1-z2-deadtree-v1769.webp", "b": [2345, 243, 3113, 833]}]}, "z3": {"zi": 3, "name": "باغ بلور سوخته", "ret": [1780, 1010], "retDir": "↘ جنوب‌شرق", "spawn": [1640, 940], "mini": [1024, 120], "miniDir": "⬆️ شمال", "miniFront": [1024, 280], "solids": [[220, 260, 110, 48], [1650, 430, 150, 70], [760, 430, 80, 36], [420, 760, 60, 30], [1400, 760, 60, 30]], "plate": "assets/regions/r1-z3-v1769.webp", "layers": [{"f": "assets/regions/r1-z3-shrine-v1769.webp", "b": [39, 0, 877, 580]}, {"f": "assets/regions/r1-z3-northgate-v1769.webp", "b": [1389, 0, 2225, 580]}, {"f": "assets/regions/r1-z3-crystals-v1769.webp", "b": [1107, 306, 1649, 881]}]}, "z4": {"zi": 4, "name": "قلب جنگل تاریک", "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 950], "mini": [950, 320], "miniDir": "⬆️ شمال", "miniFront": [950, 480], "solids": [[380, 700, 380, 34], [1660, 700, 380, 34], [1680, 620, 120, 50], [420, 520, 80, 36], [950, 380, 150, 44]], "plate": "assets/regions/r1-z4-v1769.webp", "layers": [{"f": "assets/regions/r1-z4-trunk-v1769.webp", "b": [1051, 5, 2382, 770]}, {"f": "assets/regions/r1-z4-cabin-v1769.webp", "b": [2486, 622, 3521, 1276]}]}, "z5": {"zi": 5, "name": "آستانهٔ ریشه‌پوش", "ret": [120, 1020], "retDir": "↙ جنوب‌غرب", "spawn": [300, 960], "mini": [1680, 170], "miniDir": "↗ شمال‌شرق", "miniFront": [1550, 300], "boss": [1880, 330], "bossDir": "↗ شمال‌شرق", "bossFront": [1750, 440], "solids": [[500, 540, 120, 46], [1150, 520, 180, 40], [1500, 760, 70, 32], [760, 860, 60, 30], [1800, 700, 80, 36]], "plate": "assets/regions/r1-z5-v1769.webp", "layers": [{"f": "assets/regions/r1-z5-rootarch-v1769.webp", "b": [2373, 0, 3600, 817]}, {"f": "assets/regions/r1-z5-giantroot-v1769.webp", "b": [362, 496, 1536, 1339]}]}, "mini1": {"zi": 1, "kind": "mini", "exit": [1820, 820], "exitDir": "↘ جنوب‌شرق", "spawn": [1670, 760], "bossPos": [1150, 400], "solids": [[1150, 470, 120, 42], [420, 520, 55, 28], [1700, 420, 60, 30]], "plate": "assets/regions/r1-mini1-v1769.webp", "layers": [{"f": "assets/regions/r1-mini1-forktree-v1769.webp", "b": [1051, 0, 2607, 937]}]}, "mini2": {"zi": 2, "kind": "mini", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 950], "bossPos": [1024, 580], "solids": [[1024, 470, 130, 42], [420, 700, 60, 30], [1630, 700, 60, 30]], "plate": "assets/regions/r1-mini2-v1769.webp", "layers": [{"f": "assets/regions/r1-mini2-platform-v1769.webp", "b": [1375, 211, 2213, 928]}]}, "mini3": {"zi": 3, "kind": "mini", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 950], "bossPos": [1024, 500], "solids": [[1024, 330, 120, 40], [560, 560, 45, 26], [1490, 560, 45, 26]], "plate": "assets/regions/r1-mini3-v1769.webp", "layers": [{"f": "assets/regions/r1-mini3-altar-v1769.webp", "b": [1373, 76, 2227, 675]}]}, "mini4": {"zi": 4, "kind": "mini", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 950], "bossPos": [1024, 580], "solids": [[300, 760, 130, 90], [1750, 760, 130, 90], [1024, 330, 110, 38]], "plate": "assets/regions/r1-mini4-v1769.webp", "layers": [{"f": "assets/regions/r1-mini4-trunkw-v1769.webp", "b": [0, 179, 1157, 1601]}, {"f": "assets/regions/r1-mini4-trunke-v1769.webp", "b": [2626, 274, 3600, 1640]}]}, "mini5": {"zi": 5, "kind": "mini", "exit": [140, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [320, 920], "bossPos": [1150, 500], "solids": [[1700, 380, 130, 48], [700, 680, 70, 32], [420, 560, 55, 28]], "plate": "assets/regions/r1-mini5-v1769.webp", "layers": [{"f": "assets/regions/r1-mini5-statue-v1769.webp", "b": [2457, 0, 3591, 779]}, {"f": "assets/regions/r1-mini5-crystal-v1769.webp", "b": [951, 717, 1607, 1371]}]}, "boss": {"zi": 5, "kind": "boss", "exit": [140, 1020], "exitDir": "↙ جنوب‌غرب", "spawn": [340, 960], "bossPos": [1024, 580], "gate2": [1660, 340], "solids": [[1450, 430, 90, 32], [420, 760, 70, 34], [1750, 700, 70, 32]], "plate": "assets/regions/r1-boss-v1769.webp", "layers": [{"f": "assets/regions/r1-boss-motherroot-v1769.webp", "b": [1937, 60, 3113, 865]}, {"f": "assets/regions/r1-boss-arch-v1769.webp", "b": [2682, 116, 3600, 1371]}, {"f": "assets/regions/r1-boss-crystal-v1769.webp", "b": [432, 867, 1086, 1513]}]}};
  const HOMES=[[700,620],[1400,520],[2200,680],[2950,560],[900,1280],[1850,1180],[2650,1350],[3250,1150]];
  const MAIN_GATE={1:[211,1863],2:[79,1011],3:[378,264],4:[1758,123],5:[3226,308]};
  let lastRoom=null;
  const imgs={};
  function img(src){if(!imgs[src])imgs[src]=loadPlate(new Image(),src,'high');return imgs[src]}
  const P=a=>[Math.round(a[0]*K),Math.round(a[1]*K)];
  function cur(){
    const i=typeof sceneInfo==='function'?sceneInfo():null;
    if(i&&i.kind==='zone'&&i.r===1)return{key:'z'+i.zi,zi:i.zi,room:false};
    if(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===1){
      lastRoom={zi:bossRoom.zi,kind:bossRoom.kind};
      return{key:bossRoom.kind==='boss'?'boss':'mini'+bossRoom.zi,
        zi:bossRoom.zi,room:true,kind:bossRoom.kind};
    }
    return null;
  }
  if(window.__dangerSeparate1161&&window.__dangerSeparate1161.areas)
    for(let zi=1;zi<=5;zi++)delete window.__dangerSeparate1161.areas['z1_'+zi];

  const prevSize=sceneSize;
  sceneSize=function(){return cur()?{w:W,h:H}:prevSize()};

  const prevSolid=solidAt;
  solidAt=function(px,py){
    const c=cur();if(!c)return prevSolid(px,py);
    if(px<24||px>W-24||py<24||py>H-24)return true;
    for(const s of SC[c.key].solids){
      const dx=(px-s[0]*K)/(s[2]*K),dy=(py-s[1]*K)/(s[3]*K);
      if(dx*dx+dy*dy<1)return true;
    }
    if(c.room&&typeof bossRoom!=='undefined'&&bossRoom&&!bossRoom.defeated1251&&
       dist(px,py,bossRoom.x,bossRoom.y)<74)return true;
    if(c.room)for(const n of placeNpcs())if(dist(px,py,n.x,n.y)<21)return true;
    return false;
  };

  const prevFind=findNear;
  findNear=function(){
    const c=cur();if(!c)return prevFind();
    if(entranceAnim)return null;
    const d=SC[c.key];let best=null,bd=1e9;
    const consider=(o)=>{const dd=dist(hero.x,hero.y,o.x,o.y);
      if(dd<bd){bd=dd;best=o}};
    if(!c.room){
      const r=P(d.ret),m=P(d.mini);
      consider({type:'regionGate',dest:'r1',x:r[0],y:r[1],
        label:d.retDir+' برگشت به میدان اصلی منطقه ۱'});
      consider({type:'bossGate',kind:'mini',r:1,zi:c.zi,x:m[0],y:m[1],
        label:'🚪 اتاق مینی‌باس '+d.miniDir+' — '+bossRoomDef(1,c.zi,'mini').name});
      if(d.boss){const b=P(d.boss);
        consider({type:'bossGate',kind:'boss',r:1,zi:5,x:b[0],y:b[1],
          label:'👑 تالار باس منطقه '+d.bossDir+' — '+bossRoomDef(1,5,'boss').name});}
    }else{
      const e=P(d.exit);
      if(c.kind==='boss'&&d.gate2){const g=P(d.gate2);
        const open=typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(2);
        consider({type:'regionBossGate1251',r:1,x:g[0],y:g[1],
          label:open?'🔓 ورود به منطقه ۲ — باتلاق پژواک — محدوده ۱ (شمال‌شرق)'
            :'🔒 دروازه منطقه ۲ شمال‌شرق — اول نگهبان واپسین ریشه‌پوش را شکست بده'});}
      for(const n of placeNpcs())
        consider({type:'npc',b:n.b,x:n.x,y:n.y,label:'✋ صحبت با '+n.b.npc});
      consider({type:'bossExit',x:e[0],y:e[1],
        label:(bossRoom.defeated1251?'⬇️ برگشت به محدوده ۵':'🏃 خروج اضطراری — جریمه ۱۰٪ سکه')+' ('+d.exitDir+')'});
    }
    if(best&&bd<520&&typeof warmNear==='function')warmNear(best);
    return bd<235?best:null;
  };

  const prevTravel=travelTo;
  travelTo=function(next,px,py,face){
    const from=scene;
    if(next==='r1'&&/^z1_[1-5]$/.test(from)&&px===1024&&py===1520){
      const g=MAIN_GATE[+from.slice(3)];px=g[0];py=g[1]+90;face='s';
    }else if(/^z1_[1-5]$/.test(next)&&px===1024&&py===1520){
      const zi=+next.slice(3);
      if(from==='bossroom'&&lastRoom&&lastRoom.zi===zi){
        const d=SC['z'+zi],f=P(lastRoom.kind==='boss'?d.bossFront:d.miniFront);
        px=f[0];py=f[1];
      }else{const s=P(SC['z'+zi].spawn);px=s[0];py=s[1]}
      face='n';
    }else if(next==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===1){
      const key=bossRoom.kind==='boss'?'boss':'mini'+bossRoom.zi;
      const s=P(SC[key].spawn),b=P(SC[key].bossPos);
      px=s[0];py=s[1];face='n';bossRoom.x=b[0];bossRoom.y=b[1];
    }
    return prevTravel(next,px,py,face);
  };
  if(typeof exitBossRoom==='function'){
    const prevExit=exitBossRoom;
    exitBossRoom=function(em){
      if(typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===1)
        lastRoom={zi:bossRoom.zi,kind:bossRoom.kind};
      return prevExit(em);
    };
  }
  if(typeof spawnLiving==='function'){
    const prevSpawn=spawnLiving;
    spawnLiving=function(r,zi){
      const list=prevSpawn(r,zi);
      if(r===1&&list&&!list.__r1Homes1769){
        list.__r1Homes1769=true;
        list.forEach((e,i)=>{const h=HOMES[i%HOMES.length];
          e.homeX=h[0];e.homeY=h[1];e.x=h[0];e.y=h[1];e.tx=h[0];e.ty=h[1]});
      }
      return list;
    };
  }
  if(typeof livingSolid==='function'){
    const prevLS=livingSolid;
    livingSolid=function(px,py){
      if(/^z1_[1-5]$/.test(scene))return solidAt(px,py);
      return prevLS(px,py);
    };
  }
  if(typeof moveLiving==='function'){
    const prevML=moveLiving;
    moveLiving=function(e,tx,ty,sp,dt){
      if(!/^z1_[1-5]$/.test(scene))return prevML(e,tx,ty,sp,dt);
      const d=dist(e.x,e.y,tx,ty);if(d<8)return true;
      const vx=(tx-e.x)/d*sp*dt,vy=(ty-e.y)/d*sp*dt;
      e.dir=vx>=0?1:-1;e.phase=(e.phase||0)+Math.min(d,sp*dt)/96;
      if(!livingSolid(e.x+vx,e.y))e.x+=vx;
      if(!livingSolid(e.x,e.y+vy))e.y+=vy;
      return dist(e.x,e.y,tx,ty)<14;
    };
  }

  if(typeof updateBossRoom==='function'){
    const prevUB=updateBossRoom;
    updateBossRoom=function(dt){
      if(!(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===1))
        return prevUB(dt);
      const b=bossRoom;
      if(b.defeated1251||(typeof forcedBlocked1242==='function'&&forcedBlocked1242())||
         Date.now()-((typeof hero!=='undefined'&&hero.lastInput1253)||0)>8000){
        b.alert=0;return;
      }
      const d=dist(b.x,b.y,hero.x,hero.y);b.moving1180=false;
      if(d<520){b.alert=Math.min(1,(b.alert||0)+dt*.55);
        if(d<150){const z=zoneObj(1,b.zi);
          startBattle({...z,mi:b.kind==='boss'?5:4,mob:b.def.name,mobIcon:'👑',
            def:b.def,bossRoom:{r:1,zi:b.zi,kind:b.kind}});return}
        const sp=b.kind==='boss'?92:112,dx=(hero.x-b.x)/(d||1),dy=(hero.y-b.y)/(d||1);
        const ox=b.x,oy=b.y;
        const key=b.kind==='boss'?'boss':'mini'+b.zi;
        const free=(px,py)=>px>90&&px<W-90&&py>90&&py<H-90&&
          !SC[key].solids.some(q=>{const ex=(px-q[0]*K)/(q[2]*K),
            ey=(py-q[1]*K)/(q[3]*K);return ex*ex+ey*ey<1});
        if(free(b.x+dx*sp*dt,b.y))b.x+=dx*sp*dt;
        if(free(b.x,b.y+dy*sp*dt))b.y+=dy*sp*dt;
        const moved=dist(ox,oy,b.x,b.y);
        b.moving1180=moved>.01;b.phase=(b.phase||0)+moved/96;b.dir=dx>=0?1:-1;
      }else b.alert=Math.max(0,(b.alert||0)-dt*1.1);
    };
  }

  function drawScene(cam,c){
    const d=SC[c.key],p=img(d.plate);
    if(plateReady(p))drawPlateView(p,cam,W,H,'#241610');
    else{x.fillStyle='#2a1c14';
      x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
    const ents=[],bodies=[hero];
    for(const rp of remotePlayers.values())if(rp.scene===scene)bodies.push(rp);
    for(const L of d.layers){
      const b=L.b,im=img(L.f);if(!plateReady(im))continue;
      if(!bodies.some(e=>e.y<b[3]&&e.y>b[1]-160&&e.x>b[0]-60&&e.x<b[2]+60))continue;
      ents.push({y:b[3],x:(b[0]+b[2])/2,w:b[2]-b[0],h:b[3]-b[1],
        f:()=>{x.drawImage(im,b[0],b[1],b[2]-b[0],b[3]-b[1])}});
    }
    if(!c.room&&typeof spawnLiving==='function')
      for(const e of spawnLiving(1,c.zi))
        if(!e.deadUntil)ents.push({y:e.y,x:e.x,f:()=>drawLivingMonster(e)});
    if(c.room&&typeof bossRoom!=='undefined'&&bossRoom&&!bossRoom.defeated1251)
      ents.push({y:bossRoom.y,x:bossRoom.x,f:()=>drawLivingMonster(
        {def:bossRoom.def,slot:c.kind==='boss'?9:8,x:bossRoom.x,y:bossRoom.y,
         dir:bossRoom.dir||1,state:bossRoom.moving1180?'chase':'idle',
         phase:bossRoom.phase,alert:bossRoom.alert,atkT:0})});
    for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
    for(const rp of remotePlayers.values())
      if(rp.scene===scene)ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
    ents.push({y:hero.y,x:hero.x,hero:1,f:()=>{drawHeroRing();drawHero(heroAlpha)}});
    if(typeof companionInfo==='function'&&companionInfo())
      ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
    ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0)));
    const vy0=cam.y-cam.viewH/2-420,vy1=cam.y+cam.viewH/2+260;
    const vx0=cam.x-cam.viewW/2-420,vx1=cam.x+cam.viewW/2+420;
    for(const e of ents)
      if(e.y>vy0&&e.y-(e.h||0)<vy1&&e.x+(e.w||0)/2>vx0&&e.x-(e.w||0)/2<vx1)
        (window.__safeEnt1286?window.__safeEnt1286(e):e.f());
    const marks=[];
    if(!c.room){
      marks.push({p:P(d.ret),t:d.retDir+' میدان اصلی'});
      marks.push({p:P(d.mini),t:'🚪 مینی‌باس '+d.miniDir});
      if(d.boss)marks.push({p:P(d.boss),t:'👑 تالار باس '+d.bossDir});
    }else{
      marks.push({p:P(d.exit),t:d.exitDir+' خروج'});
      if(d.gate2)marks.push({p:P(d.gate2),t:'↗ دروازه منطقه ۲'});
    }
    const ds=marks.map(m=>dist(hero.x,hero.y,m.p[0],m.p[1]));
    const mn=Math.min(...ds);
    marks.forEach((m,i)=>{
      if(ds[i]>820)return;
      x.save();x.strokeStyle='rgba(20,12,0,.8)';x.lineWidth=5;
      x.beginPath();x.ellipse(m.p[0],m.p[1]+30,26,9,0,0,7);x.stroke();
      x.strokeStyle=ds[i]===mn?'#ffd75e':'rgba(255,215,94,.55)';
      x.lineWidth=3;x.beginPath();
      x.ellipse(m.p[0],m.p[1]+30,26,9,0,0,7);x.stroke();x.restore();
      if(ds[i]<560)label(m.p[0],m.p[1]-120,m.t,'#ffd75e',20,true);
    });
    const title=!c.room?'🌲 محدوده '+fa(c.zi)+' — '+d.name
      :(c.kind==='boss'?'👑 تالار باس — نگهبان واپسین ریشه‌پوش'
        :'🚪 اتاق مینی‌باس محدوده '+fa(c.zi));
    label(W/2,1200,title,'#ffe9a8',21,true);
  }
  const prevDraw=drawRegionScene;
  drawRegionScene=function(cam){
    const c=cur();
    if(c&&!c.room){drawScene(cam,c);return}
    prevDraw(cam);
  };
  const prevDrawSettle=drawSettlement;
  drawSettlement=function(cam){
    const c=cur();
    if(c&&c.room){drawScene(cam,c);return}
    prevDrawSettle(cam);
  };

  window.__region1Areas1769={world:[W,H],areas:5,miniRooms:5,bossHall:1,
    depthLayers:Object.values(SC).reduce((a,d)=>a+d.layers.length,0),
    exactAlphaDepth:true,rectangularLayer:false,
    pathFreeExceptRealCollision:true,noInvisibleWall:true,
    entrancesExact:true,region2GateNE:true,otherRegionsUntouched:true,
    newSql:false,extraButton:false};
})();
