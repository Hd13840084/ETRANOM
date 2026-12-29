/* v1771 Eron approved («اوکیه») distinct Region 3 «چکاد فولادین»:
   completely distinct identity/names from Regions 1 and 2, no shared word.
   Main field + 5 areas + 5 dedicated mini-boss rooms + boss hall,
   whole approved photos (2048x1152) on large 3600x2025 worlds.
   Depth only exact SAM2.1 alpha body of tall objects themselves
   (22 layers), whole exact shape only while a body is behind its
   own base; never rectangular layer, hero never under a layer.
   Collision only visible real bases; path completely free except
   real collision, no invisible wall. Exact entrance/exit
   directions on every scene; Region 4 gate NE in boss hall opens
   after boss defeat (existing locked system). Other regions,
   city, settlements, interiors untouched. */
(function(){
  const W=3600,H=2025,K=W/2048;
  const SC={"main": {"name": "فلاتِ برف‌گیر", "plate": "assets/regions/r3-main-v1771.webp", "layers": [{"f": "assets/regions/r3-main-anvil-v1771.webp", "b": [1603, 538, 2074, 879]}, {"f": "assets/regions/r3-main-camp-v1771.webp", "b": [2109, 831, 2848, 1266]}], "gates": [{"zi": 1, "x": 180, "y": 980, "dir": "↙", "fa": "جنوب‌غرب"}, {"zi": 2, "x": 90, "y": 600, "dir": "⬅️", "fa": "غرب"}, {"zi": 3, "x": 300, "y": 170, "dir": "↖", "fa": "شمال‌غرب"}, {"zi": 4, "x": 1024, "y": 110, "dir": "⬆️", "fa": "شمال"}, {"zi": 5, "x": 1850, "y": 200, "dir": "↗", "fa": "شمال‌شرق"}], "ret": [1024, 1030], "retDir": "⬇️ جنوب", "spawn": [1024, 1080], "solids": [[960, 430, 130, 45], [1400, 640, 110, 40], [760, 900, 50, 30], [1290, 900, 50, 30]]}, "z1": {"zi": 1, "name": "دهلیزِ زنگ‌خورده", "ret": [1900, 220], "retDir": "↗ شمال‌شرق", "spawn": [1750, 340], "mini": [400, 200], "miniDir": "↖ شمال‌غرب", "miniFront": [540, 350], "solids": [[850, 400, 90, 35], [500, 820, 70, 30], [1500, 760, 80, 35]], "plate": "assets/regions/r3-z1-v1771.webp", "layers": [{"f": "assets/regions/r3-z1-irongate-v1771.webp", "b": [299, 2, 1055, 703]}, {"f": "assets/regions/r3-z1-pipes-v1771.webp", "b": [1090, 2, 1898, 759]}]}, "z2": {"zi": 2, "name": "رگه‌های مغناطیسی", "ret": [1950, 620], "retDir": "➡️ شرق", "spawn": [1800, 620], "mini": [1370, 200], "miniDir": "⬆️ شمال", "miniFront": [1370, 370], "solids": [[240, 760, 120, 45], [850, 720, 70, 30], [1550, 850, 70, 30]], "plate": "assets/regions/r3-z2-v1771.webp", "layers": [{"f": "assets/regions/r3-z2-rockw-v1771.webp", "b": [2, 696, 675, 1614]}, {"f": "assets/regions/r3-z2-gate-v1771.webp", "b": [1969, 2, 2841, 538]}]}, "z3": {"zi": 3, "name": "یخچالِ آویزان", "ret": [1850, 1000], "retDir": "↘ جنوب‌شرق", "spawn": [1680, 920], "mini": [1750, 200], "miniDir": "⬆️ شمال", "miniFront": [1600, 350], "solids": [[420, 430, 160, 45], [1840, 600, 90, 40], [1300, 560, 90, 30]], "plate": "assets/regions/r3-z3-v1771.webp", "layers": [{"f": "assets/regions/r3-z3-icewall-v1771.webp", "b": [2, 2, 1533, 914]}, {"f": "assets/regions/r3-z3-hut-v1771.webp", "b": [2848, 570, 3445, 1195]}]}, "z4": {"zi": 4, "name": "کارگاهِ زنجیرسازان", "ret": [1400, 1080], "retDir": "⬇️ جنوب", "spawn": [1400, 950], "mini": [1150, 220], "miniDir": "⬆️ شمال", "miniFront": [1150, 410], "solids": [[550, 760, 140, 45], [1580, 940, 140, 45], [900, 700, 50, 30]], "plate": "assets/regions/r3-z4-v1771.webp", "layers": [{"f": "assets/regions/r3-z4-workw-v1771.webp", "b": [548, 580, 1434, 1092]}, {"f": "assets/regions/r3-z4-worke-v1771.webp", "b": [2145, 932, 3094, 1709]}, {"f": "assets/regions/r3-z4-gate-v1771.webp", "b": [1635, 357, 2377, 902]}]}, "z5": {"zi": 5, "name": "معبرِ تیغه‌های بادی", "ret": [220, 1000], "retDir": "↙ جنوب‌غرب", "spawn": [400, 920], "mini": [1550, 260], "miniDir": "↗ شمال‌شرق", "miniFront": [1450, 410], "boss": [1820, 380], "bossDir": "↗ شمال‌شرق", "bossFront": [1700, 540], "solids": [[210, 950, 80, 40], [900, 1020, 110, 40], [600, 560, 70, 35]], "plate": "assets/regions/r3-z5-v1771.webp", "layers": [{"f": "assets/regions/r3-z5-turbines-v1771.webp", "b": [2, 895, 661, 1614]}, {"f": "assets/regions/r3-z5-gate-v1771.webp", "b": [2496, 2, 3403, 608]}, {"f": "assets/regions/r3-z5-camp-v1771.webp", "b": [1090, 1462, 2074, 2023]}]}, "mini1": {"zi": 1, "kind": "mini", "name": "بوتهٔ سرب‌ریز", "exit": [1850, 950], "exitDir": "↘ جنوب‌شرق", "spawn": [1680, 880], "bossPos": [1024, 520], "solids": [[1450, 330, 160, 50], [420, 760, 60, 30], [1630, 760, 60, 30]], "plate": "assets/regions/r3-mini1-v1771.webp", "layers": [{"f": "assets/regions/r3-mini1-crucible-v1771.webp", "b": [2208, 2, 3108, 703]}]}, "mini2": {"zi": 2, "kind": "mini", "name": "چاهِ قرقره‌دار", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 950], "bossPos": [1024, 620], "solids": [[1024, 430, 150, 50], [420, 700, 50, 28], [1630, 700, 50, 28]], "plate": "assets/regions/r3-mini2-v1771.webp", "layers": [{"f": "assets/regions/r3-mini2-pulley-v1771.webp", "b": [1266, 2, 2348, 870]}]}, "mini3": {"zi": 3, "kind": "mini", "name": "طاقِ تگرگ", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 950], "bossPos": [1024, 560], "solids": [[420, 760, 60, 30], [1630, 760, 60, 30], [1024, 340, 140, 36]], "plate": "assets/regions/r3-mini3-v1771.webp", "layers": [{"f": "assets/regions/r3-mini3-icearch-v1771.webp", "b": [1069, 2, 2855, 719]}]}, "mini4": {"zi": 4, "kind": "mini", "name": "حلقهٔ پتک‌داران", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 950], "bossPos": [1024, 560], "solids": [[1050, 300, 100, 35], [460, 820, 70, 32], [1630, 700, 55, 30]], "plate": "assets/regions/r3-mini4-v1771.webp", "layers": [{"f": "assets/regions/r3-mini4-forge-v1771.webp", "b": [1441, 396, 2250, 844]}, {"f": "assets/regions/r3-mini4-hammers-v1771.webp", "b": [422, 886, 1069, 1519]}]}, "mini5": {"zi": 5, "kind": "mini", "name": "ایستگاهِ واگن‌های معدنی", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 560], "solids": [[1480, 460, 90, 40], [700, 760, 70, 32], [420, 560, 55, 28]], "plate": "assets/regions/r3-mini5-v1771.webp", "layers": [{"f": "assets/regions/r3-mini5-bossgate-v1771.webp", "b": [2278, 2, 2925, 633]}]}, "boss": {"zi": 5, "kind": "boss", "name": "آهن‌سردِ بی‌خواب", "exit": [220, 1000], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 920], "bossPos": [1024, 600], "gate4": [1750, 300], "solids": [[920, 460, 90, 35], [500, 800, 70, 34], [1550, 800, 70, 34]], "plate": "assets/regions/r3-boss-v1771.webp", "layers": [{"f": "assets/regions/r3-boss-waterfall-v1771.webp", "b": [1266, 72, 2109, 759]}, {"f": "assets/regions/r3-boss-gate4-v1771.webp", "b": [2728, 105, 3480, 1090]}]}};
  const HOMES=[[700,620],[1400,520],[2200,680],[2950,560],[900,1280],[1850,1180],[2650,1350],[3250,1150]];
  const MAIN_GATE={};for(const g of SC.main.gates)MAIN_GATE[g.zi]=[Math.round(g.x*K),Math.round(g.y*K)];
  let lastRoom=null;
  const imgs={};
  function img(src){if(!imgs[src])imgs[src]=loadPlate(new Image(),src,'high');return imgs[src]}
  const P=a=>[Math.round(a[0]*K),Math.round(a[1]*K)];
  function cur(){
    if(scene==='r3')return{key:'main',main:true};
    const i=typeof sceneInfo==='function'?sceneInfo():null;
    if(i&&i.kind==='zone'&&i.r===3)return{key:'z'+i.zi,zi:i.zi,room:false};
    if(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===3){
      lastRoom={zi:bossRoom.zi,kind:bossRoom.kind};
      return{key:bossRoom.kind==='boss'?'boss':'mini'+bossRoom.zi,zi:bossRoom.zi,room:true,kind:bossRoom.kind};
    }
    return null;
  }
  if(window.__dangerSeparate1161&&window.__dangerSeparate1161.areas)
    for(let zi=1;zi<=5;zi++)delete window.__dangerSeparate1161.areas['z3_'+zi];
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
    if(c.main){
      for(const g of d.gates){const p=P([g.x,g.y]);
        consider({type:'zoneGate',r:3,zi:g.zi,x:p[0],y:p[1],
          label:g.dir+' ورود به محدوده '+fa(g.zi)+' — '+SC['z'+g.zi].name+' ('+g.fa+')'});}
      const r=P(d.ret);
      consider({type:'regionGate',dest:'z2_5',x:r[0],y:r[1],
        label:d.retDir+' برگشت به منطقه ۲ — خلابِ وهم‌آب'});
    }else if(!c.room){
      const r=P(d.ret),m=P(d.mini);
      consider({type:'regionGate',dest:'r3',x:r[0],y:r[1],
        label:d.retDir+' برگشت به فلاتِ برف‌گیر'});
      consider({type:'bossGate',kind:'mini',r:3,zi:c.zi,x:m[0],y:m[1],
        label:'🚪 '+SC['mini'+c.zi].name+' '+d.miniDir});
      if(d.boss){const b=P(d.boss);
        consider({type:'bossGate',kind:'boss',r:3,zi:5,x:b[0],y:b[1],
          label:'👑 آهن‌سردِ بی‌خواب '+d.bossDir});}
    }else{
      const e=P(d.exit);
      if(c.kind==='boss'&&d.gate4){const g=P(d.gate4);
        const open=typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(4);
        consider({type:'regionBossGate1251',r:3,x:g[0],y:g[1],
          label:open?'🔓 ورود به منطقه ۴ — ساحلِ شورابهٔ گردباد (شمال‌شرق)'
            :'🔒 دروازه منطقه ۴ شمال‌شرق — اول آهن‌سردِ بی‌خواب را شکست بده'});}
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
    if(next==='r3'&&/^z3_[1-5]$/.test(from)&&px===1024&&py===1520){
      const g=MAIN_GATE[+from.slice(3)];px=g[0];py=g[1]+90;face='s';
    }else if(next==='r3'&&px===1024&&py===1520){
      const s=P(SC.main.spawn);px=s[0];py=s[1];face='n';
    }else if(/^z3_[1-5]$/.test(next)&&px===1024&&py===1520){
      const zi=+next.slice(3);
      if(from==='bossroom'&&lastRoom&&lastRoom.zi===zi){
        const d=SC['z'+zi],f=P(lastRoom.kind==='boss'?d.bossFront:d.miniFront);
        px=f[0];py=f[1];
      }else{const s=P(SC['z'+zi].spawn);px=s[0];py=s[1]}
      face='n';
    }else if(next==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===3){
      const key=bossRoom.kind==='boss'?'boss':'mini'+bossRoom.zi;
      const s=P(SC[key].spawn),b=P(SC[key].bossPos);
      px=s[0];py=s[1];face='n';bossRoom.x=b[0];bossRoom.y=b[1];
    }
    return prevTravel(next,px,py,face);
  };
  if(typeof exitBossRoom==='function'){
    const prevExit=exitBossRoom;
    exitBossRoom=function(em){
      if(typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===3)
        lastRoom={zi:bossRoom.zi,kind:bossRoom.kind};
      return prevExit(em);
    };
  }
  if(typeof spawnLiving==='function'){
    const prevSpawn=spawnLiving;
    spawnLiving=function(r,zi){
      const list=prevSpawn(r,zi);
      if(r===3&&list&&!list.__r3Homes1771){
        list.__r3Homes1771=true;
        list.forEach((e,i)=>{const h=HOMES[i%HOMES.length];
          e.homeX=h[0];e.homeY=h[1];e.x=h[0];e.y=h[1];e.tx=h[0];e.ty=h[1]});
      }
      return list;
    };
  }
  if(typeof livingSolid==='function'){
    const prevLS=livingSolid;
    livingSolid=function(px,py){
      if(/^z3_[1-5]$/.test(scene))return solidAt(px,py);
      return prevLS(px,py);
    };
  }
  if(typeof moveLiving==='function'){
    const prevML=moveLiving;
    moveLiving=function(e,tx,ty,sp,dt){
      if(!/^z3_[1-5]$/.test(scene))return prevML(e,tx,ty,sp,dt);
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
      if(!(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===3))
        return prevUB(dt);
      const b=bossRoom;
      if(b.defeated1251||(typeof forcedBlocked1242==='function'&&forcedBlocked1242())||
         Date.now()-((typeof hero!=='undefined'&&hero.lastInput1253)||0)>8000){
        b.alert=0;return;
      }
      const d=dist(b.x,b.y,hero.x,hero.y);b.moving1180=false;
      if(d<520){b.alert=Math.min(1,(b.alert||0)+dt*.55);
        if(d<150){const z=zoneObj(3,b.zi);
          startBattle({...z,mi:b.kind==='boss'?5:4,mob:b.kind==='boss'?'آهن‌سردِ بی‌خواب':b.def.name,mobIcon:'👑',
            def:b.def,bossRoom:{r:3,zi:b.zi,kind:b.kind}});return}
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
    if(plateReady(p))drawPlateView(p,cam,W,H,'#16202a');
    else{x.fillStyle='#1a2733';
      x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
    const ents=[],bodies=[hero];
    for(const rp of remotePlayers.values())if(rp.scene===scene)bodies.push(rp);
    for(const L of d.layers){
      const b=L.b,im=img(L.f);if(!plateReady(im))continue;
      if(!bodies.some(e=>e.y<b[3]&&e.y>b[1]-160&&e.x>b[0]-60&&e.x<b[2]+60))continue;
      ents.push({y:b[3],x:(b[0]+b[2])/2,w:b[2]-b[0],h:b[3]-b[1],
        f:()=>{x.drawImage(im,b[0],b[1],b[2]-b[0],b[3]-b[1])}});
    }
    if(!c.room&&!c.main&&typeof spawnLiving==='function')
      for(const e of spawnLiving(3,c.zi))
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
    if(c.main){
      for(const g of d.gates)marks.push({p:P([g.x,g.y]),t:g.dir+' '+fa(g.zi)+'. '+SC['z'+g.zi].name});
      marks.push({p:P(d.ret),t:d.retDir+' منطقه ۲'});
    }else if(!c.room){
      marks.push({p:P(d.ret),t:d.retDir+' فلاتِ برف‌گیر'});
      marks.push({p:P(d.mini),t:'🚪 '+SC['mini'+c.zi].name+' '+d.miniDir});
      if(d.boss)marks.push({p:P(d.boss),t:'👑 آهن‌سردِ بی‌خواب '+d.bossDir});
    }else{
      marks.push({p:P(d.exit),t:d.exitDir+' خروج'});
      if(d.gate4)marks.push({p:P(d.gate4),t:'↗ دروازه منطقه ۴'});
    }
    const ds=marks.map(m=>dist(hero.x,hero.y,m.p[0],m.p[1]));
    const mn=Math.min(...ds);
    marks.forEach((m,i)=>{
      if(ds[i]>820)return;
      x.save();x.strokeStyle='rgba(8,16,24,.8)';x.lineWidth=5;
      x.beginPath();x.ellipse(m.p[0],m.p[1]+30,26,9,0,0,7);x.stroke();
      x.strokeStyle=ds[i]===mn?'#bfe3ff':'rgba(191,227,255,.55)';
      x.lineWidth=3;x.beginPath();
      x.ellipse(m.p[0],m.p[1]+30,26,9,0,0,7);x.stroke();x.restore();
      if(ds[i]<560)label(m.p[0],m.p[1]-120,m.t,'#e3f2ff',20,true);
    });
    const title=c.main?'🏔️ چکادِ فولادین — فلاتِ برف‌گیر'
      :!c.room?'⚔️ محدوده '+fa(c.zi)+' — '+d.name
      :(c.kind==='boss'?'👑 آهن‌سردِ بی‌خواب':'🚪 '+d.name);
    label(W/2,1200,title,'#eaf6ff',21,true);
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
  window.__region3Distinct1771={world:[W,H],mainField:1,areas:5,miniRooms:5,bossHall:1,
    depthLayers:Object.values(SC).reduce((a,d)=>a+d.layers.length,0),
    exactAlphaDepth:true,rectangularLayer:false,
    pathFreeExceptRealCollision:true,noInvisibleWall:true,
    entrancesExact:true,region4GateNE:true,distinctIdentity:true,
    otherRegionsUntouched:true,newSql:false,extraButton:false};
})();
