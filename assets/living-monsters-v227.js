/* v227 living monsters + boss rooms (Eron approved design 2026-12-23).
   8 normal types + miniboss per zone, region boss in zone 5: 46/region, 460 total.
   18-24 living individuals per zone roam/sleep/eat, notice, warn, chase around
   obstacles, return to territory; reaching attack range starts card battle.
   60 boss rooms: 50 miniboss + 10 region-boss halls, themed, warned entry,
   emergency exit, chest, long respawn saved per player. Static MOB_POINTS removed. */
const EXTRA_CREATURES=[['خفاش','عنکبوت','موش','کلاغ'],['قورباغه','مار','خرچنگ','سنجاقک'],['گرگ','بز','خفاش','روباه'],['عقرب','مار','سوسک','شاهین'],['عنکبوت','خفاش','کرم','موش'],['دیو','مار','سوسک','خفاش'],['اسکلت','روح','کلاغ','موش'],['خرچنگ','ماهی','مرغ','مار'],['اژدها','پرنده','روح','اسب'],['گرگ','شوالیه','روح','کرکس']];
const EXTRA_EPITHET=['خاکسترگرد','سایه‌رو','اخگرچشم','مه‌خور','سنگ‌پوست','بادپا','شب‌گرد','رون‌خورده','خارپوش','زنگارپوش'];
function livingMonsterDef(r,zi,slot){ /* slot 0-7 normal, 8 miniboss, 9 boss */
  const z=MONSTERS_ALL[r]&&MONSTERS_ALL[r][zi-1];if(!z)return null;
  if(slot<4){const d=z[slot];return{name:d[0],drop:d[1],region:r,zi,slot,rank:'normal',rankName:'معمولی',atlas:monsterAtlas(r),cell:(zi-1)*6+slot}}
  if(slot<8){const c=EXTRA_CREATURES[r-1][slot-4],e=EXTRA_EPITHET[(r*3+zi*2+slot)%10];
    return{name:c+' '+e+' '+fa(zi),drop:'نشان '+c+' '+e,region:r,zi,slot,rank:'normal',rankName:'معمولی',atlas:monsterAtlas(r),cell:(zi-1)*6+(slot-4),variant:slot-3}}
  const mi=slot===8?4:5,d=z[mi];if(!d)return null;
  return{name:d[0],drop:d[1],region:r,zi,slot,rank:slot===9?'boss':'miniboss',rankName:slot===9?'باس منطقه':'مینی‌باس',atlas:monsterAtlas(r),cell:(zi-1)*6+mi}}
function livingTypeCount(){let n=0;for(let r=1;r<=10;r++)for(let zi=1;zi<=5;zi++)for(let s=0;s<(zi===5?10:9);s++)if(livingMonsterDef(r,zi,s))n++;return n}
const livingByScene={};let livingCooldownUntil=0,bossRoom=null;
function seededRand(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function spawnLiving(r,zi){const key=r+'-'+zi;if(livingByScene[key])return livingByScene[key];
  const rnd=seededRand(r*1000+zi*77+13),count=18+Math.floor(rnd()*7),list=[];
  for(let i=0;i<count;i++){const pack=i<9?Math.floor(i/3):-1;
    const cx=pack>=0?420+pack*560+rnd()*160:300+rnd()*1448,cy=pack>=0?760+pack*330+rnd()*120:560+rnd()*1050;
    const slot=i%8,def=livingMonsterDef(r,zi,slot);
    list.push({id:key+'-'+i,def,slot,x:cx+(rnd()-.5)*150,y:cy+(rnd()-.5)*110,homeX:cx,homeY:cy,dir:rnd()<.5?-1:1,
      state:['roam','roam','idle','sleep','eat'][Math.floor(rnd()*5)],t:rnd()*4,phase:rnd()*6,alert:0,speed:52+((r+zi+slot)%5)*13,
      pack,deadUntil:0,hpFrac:1,atkT:0})}
  livingByScene[key]=list;return list}
function livingSolid(px,py){return px<150||px>1898||py<430||py>1720||dist(px,py,1024,1013)<140||dist(px,py,1024,300)<120||dist(px,py,1024,1780)<120}
function moveLiving(e,tx,ty,sp,dt){const d=dist(e.x,e.y,tx,ty);if(d<8)return true;
  let dx=(tx-e.x)/d,dy=(ty-e.y)/d;
  for(const a of[0,.7,-.7,1.3,-1.3]){const c=Math.cos(a),s=Math.sin(a),rx=dx*c-dy*s,ry=dx*s+dy*c;
    if(!livingSolid(e.x+rx*54,e.y+ry*54)){e.x+=rx*sp*dt;e.y+=ry*sp*dt;e.dir=rx>=0?1:-1;e.phase+=sp*dt/95;return false}}
  return false}
function startLivingBattle(e,pack){if(battle||panelOpen||Date.now()<livingCooldownUntil)return;
  const i=sceneInfo(),z=zoneObj(i.r,i.zi);
  const mates=pack.filter(m=>m!==e&&m.pack===e.pack&&e.pack>=0&&!m.deadUntil).slice(0,2);
  const mob={...z,mi:e.slot<4?e.slot:0,mob:e.def.name,def:e.def,livingId:e.id,packMates:mates.map(m=>m.def.name),packMateIds:mates.map(m=>m.id),packMateDefs:mates.map(m=>m.def)};
  livingCooldownUntil=Date.now()+6000;startBattle(mob);
  if(mates.length&&battle)battle.log.push(fa(mates.length+1)+' هیولای هم‌گله وارد نبرد شدند: '+e.def.name+' و '+mates.map(m=>m.def.name).join('، ')+' — جان و حمله گله بیشتر است.')}
function updateLiving(dt){const i=sceneInfo();if(!i||i.kind!=='zone'||battle||panelOpen||authOpen)return;
  const list=spawnLiving(i.r,i.zi),now=Date.now();
  for(const e of list){if(e.deadUntil){if(now>e.deadUntil&&dist(e.x,e.y,hero.x,hero.y)>620){e.deadUntil=0;e.x=e.homeX;e.y=e.homeY;e.state='roam';e.hpFrac=1}continue}
    const d=dist(e.x,e.y,hero.x,hero.y);e.t-=dt;e.atkT=Math.max(0,e.atkT-dt);
    const sleeping=e.state==='sleep'||e.state==='eat',sight=sleeping?215:390;
    if(d<sight&&now>=livingCooldownUntil){e.alert=Math.min(1,e.alert+dt*(d<230?1.5:.75));
      if(e.alert>=1){e.state='chase';
        if(d<86){e.atkT=.45;startLivingBattle(e,list);return}
        moveLiving(e,hero.x,hero.y,e.speed*2.15,dt);continue}}
    else e.alert=Math.max(0,e.alert-dt*.7);
    if(e.state==='chase'){if(d>640||now<livingCooldownUntil){e.state='return'}else{moveLiving(e,hero.x,hero.y,e.speed*2.15,dt);continue}}
    if(e.state==='return'){if(moveLiving(e,e.homeX,e.homeY,e.speed*1.25,dt)){e.state='roam';e.hpFrac=Math.min(1,e.hpFrac+.25)}continue}
    if(e.t<=0){e.t=2+Math.random()*4;e.state=['roam','idle','sleep','eat','roam'][Math.floor(Math.random()*5)];
      e.tx=e.homeX+(Math.random()-.5)*520;e.ty=e.homeY+(Math.random()-.5)*380}
    if(e.state==='roam'&&e.tx!==undefined)moveLiving(e,e.tx,e.ty,e.speed,dt)}}
/* Boss rooms */
const BOSS_ROOM_POS={mini:[1024,470],boss:[1024,470]};
function bossRoomDef(r,zi,kind){return livingMonsterDef(r,zi,kind==='boss'?9:8)}
function bossRoomKey(r,zi,kind){return 'bossroom-'+r+'-'+zi+'-'+kind}
function bossRoomReady(r,zi,kind){if(!S.bossRooms)S.bossRooms={};return (S.bossRooms[bossRoomKey(r,zi,kind)]||0)<=Date.now()}
function bossRoomValid559(r,zi,kind){return Number.isInteger(r)&&r>=1&&r<=10&&Number.isInteger(zi)&&zi>=1&&zi<=5&&(kind==='boss'||kind==='mini')&&!!bossRoomDef(r,zi,kind)} /* v559 boss room identity guard */
function showBossRoomGate(r,zi,kind){if(!bossRoomValid559(r,zi,kind))return toast('این اتاق باس وجود ندارد.');const def=bossRoomDef(r,zi,kind),z=zoneObj(r,zi); /* v560 gate identity guard */
  if(!bossRoomReady(r,zi,kind)){const mins=Math.ceil((S.bossRooms[bossRoomKey(r,zi,kind)]-Date.now())/60000);
    openPanel('<h2>🚪 اتاق '+(kind==='boss'?'باس منطقه':'مینی‌باس')+'</h2><div class="sub">'+def.name+' شکست خورده و '+fa(mins)+' دقیقه دیگر برمی‌گردد.</div>'+closeBtn);return}
  openPanel('<h2>⚠️ '+(kind==='boss'?'تالار باس منطقه':'اتاق مینی‌باس')+' — '+def.name+'</h2>'+
  '<div class="sub">'+REGIONS[r-1].icon+' منطقه '+fa(r)+' — '+z.name+'<br>سطح پیشنهادی: '+fa(z.lv+1)+' تا '+fa(z.lvMax+1)+'<br>در اتاق بسته می‌شود؛ خروج اضطراری ۱۰٪ سکه‌هایت را می‌گیرد. گروه و انجمن می‌توانند با هم بیایند و پاداش بر اساس سهم مشارکت است.</div>'+
  '<div class="row"><button class="btn gold" onclick="enterBossRoom('+r+','+zi+',\''+kind+'\')">🚪 ورود به اتاق</button></div>'+closeBtn)}
function enterBossRoom(r,zi,kind){if(!bossRoomValid559(r,zi,kind))return toast('این اتاق باس وجود ندارد.');if(typeof battle!=='undefined'&&battle)return toast('همین حالا در نبرد هستی؛ وسط نبرد نمی‌توانی وارد اتاق باس شوی.');if(scene==='bossroom'&&bossRoom)return toast('همین حالا داخل اتاق باس هستی.');if(!bossRoomReady(r,zi,kind)){const mins=Math.ceil(((S.bossRooms||{})[bossRoomKey(r,zi,kind)]-Date.now())/60000);return toast('🚪 این اتاق هنوز برنگشته است؛ '+fa(Math.max(1,mins))+' دقیقه دیگر بیا.')}bossRoom={r,zi,kind,def:bossRoomDef(r,zi,kind),x:1024,y:620,phase:0,state:'roam',t:0,alert:0}; /* v559 enter validates identity, battle, already-inside and cooldown (stale gate panel cannot bypass respawn) */
  travelTo('bossroom',1024,1560,'n');toast('🚪 در اتاق بسته شد؛ '+(kind==='boss'?'باس منطقه':'مینی‌باس')+' روبه‌رویت است!')}
function exitBossRoom(emergency){if(!bossRoom)return;const{r,zi,kind}=bossRoom;bossRoom=null;if(!bossRoomValid559(r,zi,kind)){travelTo('city',1024,1270,'n');hud();save();return} /* v561 corrupt boss-room state exits to Ash City, never crashes travel */
  if(emergency){const fee=Math.round(Math.max(0,S.coins||0)*.1);S.coins=Math.max(0,(S.coins||0)-fee);toast('🏃 خروج اضطراری؛ 🪙 '+fa(fee)+' جریمه داده شد.')}
  travelTo('z'+r+'_'+zi,1024,1520,'n');hud();save()}
function updateBossRoom(dt){if(scene!=='bossroom'||!bossRoom||battle||panelOpen)return;if(!bossRoomValid559(bossRoom.r,bossRoom.zi,bossRoom.kind)||!bossRoom.def){bossRoom=null;travelTo('city',1024,1270,'n');return} /* v563 corrupt boss room never crashes update */const b=bossRoom;
  const d=dist(b.x,b.y,hero.x,hero.y);b.phase+=dt*1.4;
  if(d<520){b.alert=Math.min(1,b.alert+dt);
    if(d<110){const z=zoneObj(b.r,b.zi);
      startBattle({...z,mi:b.kind==='boss'?5:4,mob:b.def.name,mobIcon:'👑',def:b.def,bossRoom:{r:b.r,zi:b.zi,kind:b.kind}});return}
    const sp=b.kind==='boss'?92:112,dx=(hero.x-b.x)/(d||1),dy=(hero.y-b.y)/(d||1);
    b.x+=dx*sp*dt;b.y+=dy*sp*dt;b.dir=dx>=0?1:-1}}
/* Victory hook: mark living individual / boss room respawn, chest reward. */
const _battleVictoryHooks227=typeof battleVictoryHooks==='function'?battleVictoryHooks:null;
function battleVictoryHooks(mob,ee){if(_battleVictoryHooks227)_battleVictoryHooks227(mob,ee);
  if(mob&&mob.livingId){const i=sceneInfo();if(i){for(const id of[mob.livingId,...(mob.packMateIds||[])]){const e=spawnLiving(i.r,i.zi).find(v=>v.id===id);
    if(e)e.deadUntil=Date.now()+(45000+Math.random()*45000)} /* v347 whole pack respawns */}}
  if(mob&&mob.bossRoom&&bossRoomValid559(mob.bossRoom.r,mob.bossRoom.zi,mob.bossRoom.kind)){if(!S.bossRooms)S.bossRooms={}; /* v562 forged boss-room victory writes no junk key/chest */
    S.bossRooms[bossRoomKey(mob.bossRoom.r,mob.bossRoom.zi,mob.bossRoom.kind)]=Date.now()+(mob.bossRoom.kind==='boss'?12:4)*3600000;
    const chest=coinGot(mob.bossRoom.kind==='boss'?900+mob.bossRoom.r*220:260+mob.bossRoom.r*70); /* v562 chest from validated region, not forged mob.region */S.coins=Math.min(999999999,(S.coins||0)+chest); /* v395/v469 honest chest */
    if(!S.loot)S.loot={};const shardGot=Math.min(mob.bossRoom.kind==='boss'?3:1,Math.max(0,999999-(S.loot.shard||0)));S.loot.shard=Math.min(999999,(S.loot.shard||0)+shardGot);
    bossRoom=null;try{if(window.__recordBossVictory302)window.__recordBossVictory302(mob);
      else if(supabase&&currentUser)supabase.rpc('etranom_boss_room_victory_v227',
      {p_region:mob.bossRoom.r,p_zone:mob.bossRoom.zi,p_kind:mob.bossRoom.kind})}catch(e){}
    const uid513=typeof accountId502==='function'?accountId502():null;
    setTimeout(()=>{if(uid513&&!(typeof accountCurrent502==='function'&&accountCurrent502(uid513)))return;
      if(scene!=='bossroom'||battle)return; /* v513 delayed boss exit never yanks another account/scene/battle */
      travelTo('z'+mob.bossRoom.r+'_'+mob.bossRoom.zi,1024,1520,'n');
      toast('🎁 صندوق اتاق باس باز شد: 🪙 '+fa(chest)+' و 💎 تکه روح +'+fa(shardGot)+'!')},600);save()}}
/* Scene integration */
const _sceneSize227=sceneSize,_sceneName227=sceneName,_solidAt227=solidAt,_findNear227=findNear,_interact227=interact,_moveHero227=moveHero,_drawSettlement227=drawSettlement;
sceneSize=function(){return scene==='bossroom'?{w:2048,h:2027}:_sceneSize227()};
sceneName=function(sc){return (sc||scene)==='bossroom'&&bossRoom&&bossRoom.def?'🚪 اتاق '+(bossRoom.kind==='boss'?'باس منطقه':'مینی‌باس')+' — '+bossRoom.def.name:_sceneName227(sc)}; /* v564 */
solidAt=function(px,py){if(scene==='bossroom')return px<180||px>1868||py<360||py>1760||(bossRoom&&dist(px,py,bossRoom.x,bossRoom.y)<74);return _solidAt227(px,py)};
moveHero=function(dt){_moveHero227(dt);updateLiving(dt);updateBossRoom(dt)};
findNear=function(){const i=sceneInfo();
  if(scene==='bossroom'&&bossRoom){const d=dist(hero.x,hero.y,1024,1680);
    return d<230?{type:'bossExit',x:1024,y:1680,label:'🏃 خروج اضطراری — جریمه ۱۰٪ سکه'}:null}
  if(i&&i.kind==='zone'){const base=_findNear227();
    const gates=[{type:'bossGate',kind:'mini',r:i.r,zi:i.zi,x:BOSS_ROOM_POS.mini[0],y:BOSS_ROOM_POS.mini[1],
      label:'🚪 اتاق مینی‌باس — '+bossRoomDef(i.r,i.zi,'mini').name}];
    if(i.zi===5)gates.push({type:'bossGate',kind:'boss',r:i.r,zi:i.zi,x:420,y:470,label:'👑 تالار باس منطقه — '+bossRoomDef(i.r,i.zi,'boss').name});
    let best=base&&base.type!=='mob'?base:null,bd=best?dist(hero.x,hero.y,best.x||1024,best.y||1780):1e9;
    for(const g of gates){const d=dist(hero.x,hero.y,g.x,g.y);if(d<bd){bd=d;best=g}}
    /* living monsters are fought by their attack, not a static interact point */
    return bd<230?best:null}
  return _findNear227()};
interact=function(){near=findNear();
  if(near&&near.type==='bossGate'){beep(700);showBossRoomGate(near.r,near.zi,near.kind);return}
  if(near&&near.type==='bossExit'){beep(700);exitBossRoom(true);return}
  _interact227()};
function drawLivingMonster(e){const def=e.def,size=118+(e.slot%4)*10,moving=e.state==='roam'||e.state==='chase'||e.state==='return';
  const bob=moving?Math.abs(Math.sin(e.phase*Math.PI))*7:e.state==='sleep'?Math.sin(T*1.6+e.phase)*2:Math.sin(T*2.2+e.phase)*3;
  const lunge=e.atkT>0?Math.sin((.45-e.atkT)/.45*Math.PI)*22:0;
  x.save();x.translate(e.x+(e.dir||1)*lunge,e.y-bob);x.scale(e.dir||1,1);
  x.fillStyle='rgba(0,0,0,.55)';x.beginPath();x.ellipse(0,bob+4,size*.36,size*.11,0,0,7);x.fill();
  if(def.atlas&&plateReady(def.atlas)){const col=def.cell%6,row=Math.floor(def.cell/6);
    x.save();x.beginPath();x.ellipse(0,-size*.42,size*.46,size*.52,0,0,7);x.clip();
    if(def.variant)x.filter='hue-rotate('+(def.variant*38)+'deg) saturate(1.15)';
    x.drawImage(def.atlas,col*200,row*200,200,200,-size*.46,-size*.94,size*.92,size*1.04);x.restore();
    x.strokeStyle=e.alert>=1?'#ff2d2d':'rgba(255,90,90,.75)';x.lineWidth=3;
    x.beginPath();x.ellipse(0,-size*.42,size*.46,size*.52,0,0,7);x.stroke()}
  x.restore();
  if(e.alert>0&&e.alert<1)label(e.x,e.y-size-18,'❗','#ffd75e',26,true);
  else if(e.alert>=1)label(e.x,e.y-size-18,'⚔️','#ff5a5a',24,true);
  else if(e.state==='sleep')label(e.x,e.y-size-14,'💤','#cbb8ff',20,true);
  else if(e.state==='eat')label(e.x,e.y-size-14,'🌿','#9fe8a8',18,true);
  if(dist(e.x,e.y,hero.x,hero.y)<430)label(e.x,e.y-size+8,def.name,'#ffb3b3',17)}
function drawBossGateDoor(px,py,title,color){
  /* v579 integrated stone arch entrance + golden ring only;
     no separate rectangular door shape (Eron locked rule). */
  if(typeof drawCityEntity==='function')drawCityEntity(6,px,py+6,300,275,0);
  x.save();x.translate(px,py);
  x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
  x.ellipse(6,10,118,24,0,0,7);x.fill();
  x.strokeStyle=color;x.lineWidth=5;x.setLineDash([12,8]);
  x.beginPath();x.ellipse(0,8,82+Math.sin(T*3)*4,24,0,0,7);x.stroke();
  x.setLineDash([]);
  x.fillStyle=color;x.globalAlpha=.30+Math.sin(T*3)*.08;
  x.beginPath();x.ellipse(0,8,68,19,0,0,7);x.fill();x.globalAlpha=1;
  x.restore();
  label(px,py-292,title,color,21,true)}
const _drawRegionScene227=drawRegionScene;
drawRegionScene=function(cam){const i=sceneInfo();if(!i||i.kind!=='zone'){_drawRegionScene227(cam);return}
  const R=REGIONS[i.r-1],photo=regionPlate(),sz=sceneSize();
  if(!plateReady(photo)){_drawRegionScene227(cam);return}
  drawPlateView(photo,cam,sz.w,sz.h,'#171126');
  const gates=[{x:1024,y:1780,t:'⬇️ مرکز منطقه '+fa(i.r)},{x:1024,y:300,t:i.zi<5?'⬆️ محدوده '+fa(i.zi+1):i.r<10?'➡️ منطقه '+fa(i.r+1):'👑 پایان'}];
  for(const g of gates){const d=dist(hero.x,hero.y,g.x,g.y);if(d>620)continue;
    x.fillStyle='rgba(255,190,80,'+(clamp(1-d/620,0,1)*(.30+Math.sin(T*3)*.07))+')';
    x.beginPath();x.ellipse(g.x,g.y,72,48,0,0,7);x.fill();if(d<430)label(g.x,g.y-112,g.t,'#ffd75e',20)}
  x.strokeStyle='rgba(255,215,94,.55)';x.lineWidth=3;x.beginPath();x.ellipse(hero.x,hero.y+5,34,10,0,0,7);x.stroke();
  const ents=[];
  ents.push({y:BOSS_ROOM_POS.mini[1],x:BOSS_ROOM_POS.mini[0],f:()=>drawBossGateDoor(BOSS_ROOM_POS.mini[0],BOSS_ROOM_POS.mini[1],'🚪 اتاق مینی‌باس','#c07aff')});
  if(i.zi===5)ents.push({y:470,x:420,f:()=>drawBossGateDoor(420,470,'👑 تالار باس منطقه','#ffcf4d')});
  for(const e of spawnLiving(i.r,i.zi))if(!e.deadUntil)ents.push({y:e.y,x:e.x,f:()=>drawLivingMonster(e)});
  for(const rp of remotePlayers.values())if(rp.scene===scene)ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
  ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.sort((a,b)=>a.y-b.y);
  const vy0=cam.y-cam.viewH/2-340,vy1=cam.y+cam.viewH/2+190,vx0=cam.x-cam.viewW/2-240,vx1=cam.x+cam.viewW/2+240;
  for(const e of ents)if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)e.f()};
drawSettlement=function(cam){if(scene!=='bossroom'||!bossRoom){_drawSettlement227(cam);return}
  const b=bossRoom,R=REGIONS[b.r-1],photo=regionPlate();
  x.fillStyle='#171126';x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  if(plateReady(photo)){x.save();x.globalAlpha=.9;x.drawImage(photo,0,0,2048,2027);x.restore()}
  x.fillStyle='rgba(10,6,24,.45)';x.fillRect(120,300,1808,1500);
  x.strokeStyle=b.kind==='boss'?'#ffcf4d':'#c07aff';x.lineWidth=10;x.strokeRect(150,330,1748,1440);
  label(1024,408,(b.kind==='boss'?'👑 تالار باس منطقه':'🚪 اتاق مینی‌باس')+' — '+b.def.name,'#ffe9a8',34,true);
  label(1024,458,R.icon+' '+R.name+' — '+R.zones[b.zi-1],'#cbb8ff',24,true);
  drawBossGateDoor(1024,1740,'🏃 خروج اضطراری','#ff8a8a');
  const ents=[{y:b.y,x:b.x,f:()=>drawLivingMonster({def:b.def,slot:b.kind==='boss'?9:8,x:b.x,y:b.y,dir:b.dir||1,
      state:b.alert>=1?'chase':'idle',phase:b.phase,alert:b.alert,atkT:0})}];
  ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.sort((a,c)=>a.y-c.y);for(const e of ents)e.f()};
/* v228 lairs, night behaviour, boss-room themed props */
const _drawRegionScene228=drawRegionScene;
drawRegionScene=function(cam){_drawRegionScene228(cam);const i=sceneInfo();if(!i||i.kind!=='zone')return;
  const list=spawnLiving(i.r,i.zi),seen=new Set();
  for(const e of list){if(e.pack<0||seen.has(e.pack))continue;seen.add(e.pack);
    if(dist(e.homeX,e.homeY,hero.x,hero.y)>900)continue;
    x.save();x.translate(e.homeX,e.homeY);
    x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.ellipse(0,10,86,26,0,0,7);x.fill();
    x.strokeStyle='rgba(255,207,77,.55)';x.lineWidth=3;x.beginPath();x.ellipse(0,6,78,23,0,0,7);x.stroke();
    x.font='34px Vazirmatn,Tahoma';x.textAlign='center';x.fillText('🪺',0,-6);x.restore();
    label(e.homeX,e.homeY-58,'لانه هیولاها','#ffd75e',17)}};
const _updateLiving228=updateLiving;
updateLiving=function(dt){_updateLiving228(dt);const i=sceneInfo();if(!i||i.kind!=='zone')return;
  const hour=new Date(Date.now()+126e5).getUTCHours(),night=hour>=20||hour<6; /* v389 Tehran night */if(!night)return;
  for(const e of spawnLiving(i.r,i.zi))if(!e.deadUntil&&e.state==='sleep'&&e.slot%3===0){e.state='roam';e.t=3}};
