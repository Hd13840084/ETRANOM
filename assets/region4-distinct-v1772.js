/* v1772 Eron approved («انجامش بده») distinct Region 4 «ساحل شورابهٔ گردباد»:
   completely distinct identity/names from Regions 1, 2 and 3, no shared word.
   Main field + 5 areas + 5 dedicated mini-boss rooms + boss hall,
   whole approved photos (2048x1152) on large 3600x2025 worlds.
   Depth only exact SAM2.1 alpha body of tall objects themselves
   (21 layers), whole exact shape only while a body is behind its
   own base; never rectangular layer, hero never under a layer.
   Collision only visible real bases; path completely free except
   real collision, no invisible wall. Exact entrance/exit
   directions on every scene; Region 5 gate NE in boss hall opens
   after boss defeat (existing locked system). Other regions,
   city, settlements, interiors untouched. */
(function(){
  const W=3600,H=2025,K=W/2048;
  const SC={"main": {"name": "بندرگاهِ نمک‌پاش", "gates": [{"zi": 1, "x": 180, "y": 980, "dir": "↙", "fa": "جنوب‌غرب"}, {"zi": 2, "x": 90, "y": 560, "dir": "⬅️", "fa": "غرب"}, {"zi": 3, "x": 420, "y": 170, "dir": "↖", "fa": "شمال‌غرب"}, {"zi": 4, "x": 1000, "y": 110, "dir": "⬆️", "fa": "شمال"}, {"zi": 5, "x": 1720, "y": 260, "dir": "↗", "fa": "شمال‌شرق"}], "ret": [918, 1030], "retDir": "⬇️ جنوب", "spawn": [918, 1080], "solids": [[918, 560, 120, 40], [1320, 800, 100, 38], [700, 920, 50, 30], [1150, 920, 50, 30]], "plate": "assets/regions/r4-main-v1772.webp", "layers": [{"f": "assets/regions/r4-main-camp-v1772.webp", "b": [2020, 1053, 2591, 1584]}, {"f": "assets/regions/r4-main-ne-pillars-v1772.webp", "b": [2547, 155, 3342, 916]}, {"f": "assets/regions/r4-main-whirlpool-v1772.webp", "b": [1334, 622, 1900, 1144]}]}, "z1": {"zi": 1, "name": "دشتِ پوسته‌های ترک‌دار", "ret": [1900, 220], "retDir": "↗ شمال‌شرق", "spawn": [1750, 340], "mini": [400, 200], "miniDir": "↖ شمال‌غرب", "miniFront": [540, 360], "solids": [[950, 330, 110, 40], [1280, 590, 90, 35], [520, 720, 70, 30]], "plate": "assets/regions/r4-z1-v1772.webp", "layers": [{"f": "assets/regions/r4-z1-coral-gate-v1772.webp", "b": [348, 33, 1232, 740]}, {"f": "assets/regions/r4-z1-ne-salt-v1772.webp", "b": [2635, 69, 3600, 881]}]}, "z2": {"zi": 2, "name": "صخره‌های سوت‌زن", "ret": [1950, 620], "retDir": "➡️ شرق", "spawn": [1800, 620], "mini": [420, 200], "miniDir": "↖ شمال‌غرب", "miniFront": [540, 380], "solids": [[1100, 300, 180, 55], [1100, 880, 180, 55], [220, 820, 80, 35]], "plate": "assets/regions/r4-z2-v1772.webp", "layers": [{"f": "assets/regions/r4-z2-cave-rock-v1772.webp", "b": [0, 37, 1227, 986]}, {"f": "assets/regions/r4-z2-east-spire-v1772.webp", "b": [2899, 202, 3600, 1232]}]}, "z3": {"zi": 3, "name": "خلیجِ مرجانِ خشکیده", "ret": [1850, 1000], "retDir": "↘ جنوب‌شرق", "spawn": [1680, 920], "mini": [1250, 200], "miniDir": "⬆️ شمال", "miniFront": [1250, 380], "solids": [[700, 640, 130, 45], [1520, 780, 110, 40], [580, 330, 90, 35]], "plate": "assets/regions/r4-z3-v1772.webp", "layers": [{"f": "assets/regions/r4-z3-coral-trees-v1772.webp", "b": [1668, 16, 2814, 754]}, {"f": "assets/regions/r4-z3-east-salt-v1772.webp", "b": [2723, 297, 3600, 1232]}]}, "z4": {"zi": 4, "name": "نخلستانِ کج‌شده", "ret": [1024, 1080], "retDir": "⬇️ جنوب", "spawn": [1024, 950], "mini": [1024, 230], "miniDir": "⬆️ شمال", "miniFront": [1024, 420], "solids": [[560, 730, 170, 45], [1480, 770, 170, 45], [1680, 560, 100, 38]], "plate": "assets/regions/r4-z4-v1772.webp", "layers": [{"f": "assets/regions/r4-z4-palm-grove-v1772.webp", "b": [882, 16, 2902, 846]}, {"f": "assets/regions/r4-z4-west-salt-v1772.webp", "b": [438, 842, 1284, 1545]}]}, "z5": {"zi": 5, "name": "دماغهٔ بادگیرِ خروشان", "ret": [220, 1000], "retDir": "↙ جنوب‌غرب", "spawn": [400, 920], "mini": [1700, 280], "miniDir": "↗ شمال‌شرق", "miniFront": [1540, 450], "boss": [1880, 360], "bossDir": "↗ شمال‌شرق", "bossFront": [1720, 540], "solids": [[700, 520, 100, 38], [1280, 920, 140, 45], [1420, 600, 70, 32]], "plate": "assets/regions/r4-z5-v1772.webp", "layers": [{"f": "assets/regions/r4-z5-gate-arch-v1772.webp", "b": [2547, 104, 3600, 986]}]}, "mini1": {"zi": 1, "kind": "mini", "name": "محرابِ خیزابِ سفید", "exit": [1850, 950], "exitDir": "↘ جنوب‌شرق", "spawn": [1680, 880], "bossPos": [1024, 580], "solids": [[1024, 330, 220, 45], [420, 800, 70, 32], [1650, 800, 70, 32]], "plate": "assets/regions/r4-mini1-v1772.webp", "layers": [{"f": "assets/regions/r4-mini1-wave-v1772.webp", "b": [613, 16, 3077, 758]}]}, "mini2": {"zi": 2, "kind": "mini", "name": "میدانِ ریگ‌های لغزنده", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 950], "bossPos": [1024, 620], "solids": [[700, 300, 90, 35], [1620, 460, 100, 40], [420, 850, 90, 35]], "plate": "assets/regions/r4-mini2-v1772.webp", "layers": [{"f": "assets/regions/r4-mini2-tornado-v1772.webp", "b": [789, 16, 1594, 596]}, {"f": "assets/regions/r4-mini2-east-salt-v1772.webp", "b": [2371, 139, 3429, 1092]}]}, "mini3": {"zi": 3, "kind": "mini", "name": "حفرهٔ جزرِ سرخ", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 950], "bossPos": [1024, 600], "solids": [[1024, 300, 170, 40], [1650, 730, 80, 35], [420, 800, 70, 32]], "plate": "assets/regions/r4-mini3-v1772.webp", "layers": [{"f": "assets/regions/r4-mini3-north-arch-v1772.webp", "b": [877, 16, 2902, 758]}]}, "mini4": {"zi": 4, "kind": "mini", "name": "سرسرای شن‌باران", "exit": [1024, 1080], "exitDir": "⬇️ جنوب", "spawn": [1024, 950], "bossPos": [1024, 620], "solids": [[1024, 340, 240, 45], [420, 820, 70, 32], [1650, 820, 70, 32]], "plate": "assets/regions/r4-mini4-v1772.webp", "layers": [{"f": "assets/regions/r4-mini4-sand-spikes-v1772.webp", "b": [613, 69, 3077, 987]}]}, "mini5": {"zi": 5, "kind": "mini", "name": "رواقِ بادبان‌های پاره", "exit": [220, 980], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 900], "bossPos": [1024, 600], "solids": [[1380, 340, 110, 40], [480, 620, 70, 32], [1650, 700, 70, 32]], "plate": "assets/regions/r4-mini5-v1772.webp", "layers": [{"f": "assets/regions/r4-mini5-sails-west-v1772.webp", "b": [438, 438, 1635, 1435]}, {"f": "assets/regions/r4-mini5-boss-gate-v1772.webp", "b": [1881, 139, 3057, 1111]}]}, "boss": {"zi": 5, "kind": "boss", "name": "آشیانهٔ توفانِ مادر", "exit": [220, 1000], "exitDir": "↙ جنوب‌غرب", "spawn": [400, 920], "bossPos": [1024, 680], "gate5": [1780, 320], "solids": [[1300, 470, 100, 38], [500, 880, 80, 34], [1550, 880, 80, 34]], "plate": "assets/regions/r4-boss-v1772.webp", "layers": [{"f": "assets/regions/r4-boss-gate5-v1772.webp", "b": [2725, 148, 3600, 986]}, {"f": "assets/regions/r4-boss-funnel-v1772.webp", "b": [1668, 16, 2814, 1145]}]}};
  const HOMES=[[700,620],[1400,520],[2200,680],[2950,560],[900,1280],[1850,1180],[2650,1350],[3250,1150]];
  const MAIN_GATE={};for(const g of SC.main.gates)MAIN_GATE[g.zi]=[Math.round(g.x*K),Math.round(g.y*K)];
  let lastRoom=null;
  const imgs={};
  function img(src){if(!imgs[src])imgs[src]=loadPlate(new Image(),src,'high');return imgs[src]}
  const P=a=>[Math.round(a[0]*K),Math.round(a[1]*K)];
  function cur(){
    if(scene==='r4')return{key:'main',main:true};
    const i=typeof sceneInfo==='function'?sceneInfo():null;
    if(i&&i.kind==='zone'&&i.r===4)return{key:'z'+i.zi,zi:i.zi,room:false};
    if(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===4){
      lastRoom={zi:bossRoom.zi,kind:bossRoom.kind};
      return{key:bossRoom.kind==='boss'?'boss':'mini'+bossRoom.zi,zi:bossRoom.zi,room:true,kind:bossRoom.kind};
    }
    return null;
  }
  if(window.__dangerSeparate1161&&window.__dangerSeparate1161.areas)
    for(let zi=1;zi<=5;zi++)delete window.__dangerSeparate1161.areas['z4_'+zi];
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
        consider({type:'zoneGate',r:4,zi:g.zi,x:p[0],y:p[1],
          label:g.dir+' ورود به محدوده '+fa(g.zi)+' — '+SC['z'+g.zi].name+' ('+g.fa+')'});}
      const r=P(d.ret);
      consider({type:'regionGate',dest:'z3_5',x:r[0],y:r[1],
        label:d.retDir+' برگشت به منطقه ۳ — چکادِ فولادین'});
    }else if(!c.room){
      const r=P(d.ret),m=P(d.mini);
      consider({type:'regionGate',dest:'r4',x:r[0],y:r[1],
        label:d.retDir+' برگشت به بندرگاهِ نمک‌پاش'});
      consider({type:'bossGate',kind:'mini',r:4,zi:c.zi,x:m[0],y:m[1],
        label:'🚪 '+SC['mini'+c.zi].name+' '+d.miniDir});
      if(d.boss){const b=P(d.boss);
        consider({type:'bossGate',kind:'boss',r:4,zi:5,x:b[0],y:b[1],
          label:'👑 آشیانهٔ توفانِ مادر '+d.bossDir});}
    }else{
      const e=P(d.exit);
      if(c.kind==='boss'&&d.gate5){const g=P(d.gate5);
        const open=typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(5);
        consider({type:'regionBossGate1251',r:4,x:g[0],y:g[1],
          label:open?'🔓 ورود به منطقه ۵ — بیابانِ منشورین (شمال‌شرق)'
            :'🔒 دروازه منطقه ۵ شمال‌شرق — اول آشیانهٔ توفانِ مادر را شکست بده'});}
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
    if(next==='r4'&&/^z4_[1-5]$/.test(from)&&px===1024&&py===1520){
      const g=MAIN_GATE[+from.slice(3)];px=g[0];py=g[1]+90;face='s';
    }else if(next==='r4'&&px===1024&&py===1520){
      const s=P(SC.main.spawn);px=s[0];py=s[1];face='n';
    }else if(/^z4_[1-5]$/.test(next)&&px===1024&&py===1520){
      const zi=+next.slice(3);
      if(from==='bossroom'&&lastRoom&&lastRoom.zi===zi){
        const d=SC['z'+zi],f=P(lastRoom.kind==='boss'?d.bossFront:d.miniFront);
        px=f[0];py=f[1];
      }else{const s=P(SC['z'+zi].spawn);px=s[0];py=s[1]}
      face='n';
    }else if(next==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===4){
      const key=bossRoom.kind==='boss'?'boss':'mini'+bossRoom.zi;
      const s=P(SC[key].spawn),b=P(SC[key].bossPos);
      px=s[0];py=s[1];face='n';bossRoom.x=b[0];bossRoom.y=b[1];
    }
    return prevTravel(next,px,py,face);
  };
  if(typeof exitBossRoom==='function'){
    const prevExit=exitBossRoom;
    exitBossRoom=function(em){
      if(typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===4)
        lastRoom={zi:bossRoom.zi,kind:bossRoom.kind};
      return prevExit(em);
    };
  }
  if(typeof spawnLiving==='function'){
    const prevSpawn=spawnLiving;
    spawnLiving=function(r,zi){
      const list=prevSpawn(r,zi);
      if(r===4&&list&&!list.__r4Homes1772){
        list.__r4Homes1772=true;
        list.forEach((e,i)=>{const h=HOMES[i%HOMES.length];
          e.homeX=h[0];e.homeY=h[1];e.x=h[0];e.y=h[1];e.tx=h[0];e.ty=h[1]});
      }
      return list;
    };
  }
  if(typeof livingSolid==='function'){
    const prevLS=livingSolid;
    livingSolid=function(px,py){
      if(/^z4_[1-5]$/.test(scene))return solidAt(px,py);
      return prevLS(px,py);
    };
  }
  if(typeof moveLiving==='function'){
    const prevML=moveLiving;
    moveLiving=function(e,tx,ty,sp,dt){
      if(!/^z4_[1-5]$/.test(scene))return prevML(e,tx,ty,sp,dt);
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
      if(!(scene==='bossroom'&&typeof bossRoom!=='undefined'&&bossRoom&&bossRoom.r===4))
        return prevUB(dt);
      const b=bossRoom;
      if(b.defeated1251||(typeof forcedBlocked1242==='function'&&forcedBlocked1242())||
         Date.now()-((typeof hero!=='undefined'&&hero.lastInput1253)||0)>8000){
        b.alert=0;return;
      }
      const d=dist(b.x,b.y,hero.x,hero.y);b.moving1180=false;
      if(d<520){b.alert=Math.min(1,(b.alert||0)+dt*.55);
        if(d<150){const z=zoneObj(4,b.zi);
          startBattle({...z,mi:b.kind==='boss'?5:4,mob:b.kind==='boss'?'آشیانهٔ توفانِ مادر':b.def.name,mobIcon:'👑',
            def:b.def,bossRoom:{r:4,zi:b.zi,kind:b.kind}});return}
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
    if(plateReady(p))drawPlateView(p,cam,W,H,'#10222e');
    else{x.fillStyle='#122a38';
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
      for(const e of spawnLiving(4,c.zi))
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
      marks.push({p:P(d.ret),t:d.retDir+' منطقه ۳'});
    }else if(!c.room){
      marks.push({p:P(d.ret),t:d.retDir+' بندرگاهِ نمک‌پاش'});
      marks.push({p:P(d.mini),t:'🚪 '+SC['mini'+c.zi].name+' '+d.miniDir});
      if(d.boss)marks.push({p:P(d.boss),t:'👑 آشیانهٔ توفانِ مادر '+d.bossDir});
    }else{
      marks.push({p:P(d.exit),t:d.exitDir+' خروج'});
      if(d.gate5)marks.push({p:P(d.gate5),t:'↗ دروازه منطقه ۵'});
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
    const title=c.main?'🌊 ساحلِ شورابهٔ گردباد — بندرگاهِ نمک‌پاش'
      :!c.room?'⚔️ محدوده '+fa(c.zi)+' — '+d.name
      :(c.kind==='boss'?'👑 آشیانهٔ توفانِ مادر':'🚪 '+d.name);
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
  window.__region4Distinct1772={world:[W,H],mainField:1,areas:5,miniRooms:5,bossHall:1,
    depthLayers:Object.values(SC).reduce((a,d)=>a+d.layers.length,0),
    exactAlphaDepth:true,rectangularLayer:false,
    pathFreeExceptRealCollision:true,noInvisibleWall:true,
    entrancesExact:true,region5GateNE:true,distinctIdentity:true,
    otherRegionsUntouched:true,newSql:false,extraButton:false};
})();
