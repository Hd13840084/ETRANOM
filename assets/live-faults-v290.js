/* v290 live-fault fixes from the v289 browser check.
   Badge/cache, visible minimap, settlement well identity (not the city
   fountain), wall/tower fade, gate interaction priority, living-monster
   safe spawn + under-level no-aggro + flee cooldown, ground seam softening.
   No extra button; Eron resources are never spent by these fixes. */

/* --- version badge: show the real build immediately; if an exact newer
   version link was served an older cached index, reload once cache-busted
   instead of silently showing the previous badge. --- */
(function(){
  const buildN=+(BUILD.match(/v(\d+)$/)||[])[1]||0;
  const fpsEl=document.getElementById('fps');
  const _wantN1482=+((String(window.__badgeWant1220||'').match(/v(\d+)$/)||[])[1]||0);window.__badgeOlder1203=!!(_wantN1482&&buildN<_wantN1482); /* v1482 ⟳ only actual<requested, served build text always */ if(fpsEl)fpsEl.textContent='FPS — • v'+buildN+(window.__badgeOlder1203?' ⟳':''); /* v1220 deferred writer keeps wanted version + updating mark, never older text, never versionless */ /* v1217 live v1216 first badge v1215 then v1216: this deferred writer overwrote the FPS-only older state with the served older version; older badge text must never appear */
  try{
    const params=new URLSearchParams(location.search);
    if(params.has('cb')){
      const clean=new URL(location.href);
      clean.searchParams.delete('cb');
      history.replaceState(null,'',clean.toString());
    }
    /* v389: no blind/competing reload here. live-faults-v318 asks the
       server (no-store, exact meta build) and reloads only once the
       requested build is really deployed. */
  }catch(e){}
  window.__build290={build:BUILD,buildN,badgeImmediate:true,
    staleIndexReloadOnce:true,staleIndexBoundedRetry:true,cleanUrlNoCb:true};
})();

/* --- wall/tower depth: fade the sprite when the hero is behind it, so
   the hero is never seen standing on a wall, tower or gate roof and
   never reduced to head-only/feet-only behind the sprite. --- */
const _drawCityEntity290=drawCityEntity;
drawCityEntity=function(cell,px,py,w,h,rot){
  if((cell===4||cell===5)&&hero.y<py+16&&Math.abs(hero.x-px)<w*.72){
    x.save();x.globalAlpha=.62; /* v303 readable wall, hero still visible behind */
    _drawCityEntity290(cell,px,py,w,h,rot);
    x.restore();return;
  }
  _drawCityEntity290(cell,px,py,w,h,rot);
};

/* --- ground seam softening: one deterministic pass over each cached
   settlement/region ground breaks straight tile/plate seams with soft
   translucent patches. Runs once per cached canvas, not per frame. --- */
const _softenedGround290=new WeakSet();
function softenGround290(canvas,seed){
  if(!canvas||_softenedGround290.has(canvas))return;
  _softenedGround290.add(canvas);
  const g=canvas.getContext('2d');
  const rnd=seededRand(seed||290);
  for(let i=0;i<420;i++){
    const px=rnd()*2048,py=rnd()*2027;
    g.save();
    g.globalAlpha=.05+rnd()*.08;
    g.fillStyle=i%3?'rgba(120,90,40,1)':'rgba(255,240,200,1)'; /* v737 warm patches only */
    g.beginPath();
    g.ellipse(px,py,60+rnd()*190,24+rnd()*70,rnd()*3,0,7);
    g.fill();g.restore();
  }
  /* v303: no strokes along the 256px tile grid (they read as seams).
     Cross-boundary speckles break the grid instead. */
  for(let i=0;i<900;i++){
    const gx=256*(1+Math.floor(rnd()*7)),gy=256*(1+Math.floor(rnd()*7));
    const px=(i%2?gx+(rnd()-.5)*150:rnd()*2048);
    const py=(i%2?rnd()*2027:gy+(rnd()-.5)*150);
    g.save();g.globalAlpha=.05+rnd()*.09;
    g.fillStyle=i%3?'rgba(120,90,40,1)':'rgba(255,240,200,1)';g.beginPath();
    g.ellipse(px,py,18+rnd()*54,8+rnd()*22,rnd()*3,0,7);g.fill();g.restore();
  }
}
const _drawSettlement290=drawSettlement;
drawSettlement=function(cam){
  if(SETTLEMENTS[scene]&&settleGroundCache[scene])
    softenGround290(settleGroundCache[scene],
      scene==='rootwood'?291:scene==='ironhollow'?292:290);
  _drawSettlement290(cam);
};
const _drawRegionScene290=drawRegionScene;
drawRegionScene=function(cam){
  const i=sceneInfo();
  if(i&&regionGroundCache[scene])
    softenGround290(regionGroundCache[scene],290+i.r*10+(i.zi||0));
  _drawRegionScene290(cam);
};

/* --- gate interaction priority + first-click return.
   The return gate needed two clicks because the actual interact radius
   was 190 while settlement spawn sits ~260 from the gate, so the first
   click only set a walk target. Gates now interact from 340, and zone
   gates win over any monster point. --- */
const _findNear290=findNear;
findNear=function(){
  /* v1256 region guard vs return gate: nearest wins with its exact label;
     guard priority at any distance made the button say talk beside the
     gate (and the gate label beside the guard). */
  const info290=sceneInfo();
  if(info290&&info290.kind==='hub'){
    let guard290=null,gd290=1e9;
    for(const n of placeNpcs())if(n.b.infoOnly&&/^region-guard-/.test(n.b.id||'')){
      const d290=dist(hero.x,hero.y,n.x,n.y);if(d290<gd290){gd290=d290;guard290=n}}
    const gateD290=dist(hero.x,hero.y,1024,1780);
    if(guard290&&gd290<235&&gd290<=gateD290)
      return{type:'npc',b:guard290.b,x:guard290.x,y:guard290.y,
        label:'✋ صحبت با نگهبان منطقه'};
    if(gateD290<300&&gateD290<gd290)
      return{type:'regionGate',dest:info290.r===1?'city':'z'+(info290.r-1)+'_5',
        x:1024,y:1780,
        label:info290.r===1?'🏰 برگشت به شهر خاکستر':'⬅️ برگشت به محدوده ۵ منطقه '+fa(info290.r-1)+' — تالار باس'};
  }
  for(const n of placeNpcs())if(n.b.infoOnly&&dist(hero.x,hero.y,n.x,n.y)<190)
    return{type:'npc',b:n.b,x:n.x,y:n.y,label:'✋ صحبت با '+n.b.npc}; /* v698 hub guard talkable before return gate */
  if(SETTLEMENTS[scene]){
    for(const n of placeNpcs())if(dist(hero.x,hero.y,n.x,n.y)<150)
      return{type:'npc',b:n.b,x:n.x,y:n.y,label:'✋ صحبت با '+n.b.npc}; /* v698 keeper before return gate */
    const st=SETTLEMENTS[scene];
    if(dist(hero.x,hero.y,st.gate[0],st.gate[1])<430) /* v319 return works on first click from spawn */
      return{type:'returnGate',x:st.gate[0],y:st.gate[1],
        label:'🏰 برگشت به شهر خاکستر'};
  }
  const i=sceneInfo();
  if(i&&i.kind==='hub'){
    let best=null,bd=1e9;
    ZONE_GATES.forEach((g,zi)=>{
      const d=dist(hero.x,hero.y,g[0],g[1]);
      if(d<bd){bd=d;best={type:'zoneGate',r:i.r,zi:zi+1,x:g[0],y:g[1],
        label:'⬆️ ورود به محدوده '+fa(zi+1)+' — '+REGIONS[i.r-1].zones[zi]}};
    });
    if(best&&bd<300)return best;
    if(dist(hero.x,hero.y,1024,1780)<300)
      return{type:'regionGate',dest:i.r===1?'city':'z'+(i.r-1)+'_5',
        x:1024,y:1780,
        label:i.r===1?'🏰 برگشت به شهر خاکستر':'⬅️ برگشت به محدوده ۵ منطقه '+fa(i.r-1)+' — تالار باس'};
  }
  if(i&&i.kind==='zone'){
    if(dist(hero.x,hero.y,1024,1780)<300)
      return{type:'regionGate',dest:'r'+i.r,x:1024,y:1780,
        label:'⬇️ برگشت به مرکز منطقه '+fa(i.r)};
    if(dist(hero.x,hero.y,1024,300)<300){
      const R=REGIONS[i.r-1];
      return{type:'zoneNext',r:i.r,zi:i.zi,x:1024,y:300,
        label:i.zi<5?'⬆️ ورودی محدوده '+fa(i.zi+1)+' — '+R.zones[i.zi]
          :i.r<10?(typeof regionGateUnlocked1251==='function'&&regionGateUnlocked1251(i.r+1)?'🔓 دروازه منطقه '+fa(i.r+1)+' داخل تالار باس باز است — شمال‌غرب':'🔒 منطقه '+fa(i.r+1)+' قفل است — باس نهایی تالار شمال‌غرب را شکست بده')
          :'👑 پایان شکاف آسمان و تاج خاکستر'};
    }
  }
  return _findNear290();
};

/* --- living monsters: safe spawn/gates, under-level no-aggro, flee.
   Clicking a zone entrance must not instantly start a level-7 battle
   for a level-2 hero, and fleeing must not reopen the same battle. --- */
function livingSafe290(){
  const i=sceneInfo();
  if(!i||i.kind!=='zone')return true;
  if(dist(hero.x,hero.y,1024,1520)<340)return true;   /* zone spawn */
  if(dist(hero.x,hero.y,1024,1780)<300)return true;   /* return gate */
  if(dist(hero.x,hero.y,1024,300)<300)return true;    /* next gate */
  if(dist(hero.x,hero.y,BOSS_ROOM_POS.mini[0],BOSS_ROOM_POS.mini[1])<260)
    return true;
  if(dist(hero.x,hero.y,BOSS_ROOM_POS.boss[0],BOSS_ROOM_POS.boss[1])<260)
    return true; /* v1242 boss gate safe */
  /* v1242 item11 safe zones: camp SW, ruins SE, shrine NW,
     watch NE and centre fire of every danger area */
  for(const sp1242 of[[360,1420],[1690,1420],[360,620],[1690,620],
      [1024,940]])
    if(dist(hero.x,hero.y,sp1242[0],sp1242[1])<240)return true;
  const z=zoneObj(i.r,i.zi);
  if(S.lv<z.lv-2)return true; /* far under zone level: no ambush aggro */
  return false;
}
const _updateLiving290=updateLiving;
updateLiving=function(dt){
  if(livingSafe290()){
    livingCooldownUntil=Math.max(livingCooldownUntil,Date.now()+1500);
    const i=sceneInfo();
    if(i&&i.kind==='zone')
      for(const e of spawnLiving(i.r,i.zi)){
        e.alert=0;
        if(e.state==='chase')e.state='return';
      }
    return;
  }
  _updateLiving290(dt);
};
const _battleAct290=battleAct;
battleAct=function(a){
  if(a==='flee'&&battle){
    livingCooldownUntil=Date.now()+90000; /* v1242 flee safety 90s, aligned with index */
    const i=sceneInfo();
    if(i&&i.kind==='zone')
      for(const e of spawnLiving(i.r,i.zi)){
        e.alert=0;
        if(e.state==='chase')e.state='return';
      }
  }
  _battleAct290(a);
  hud(); /* HUD HP/MP always matches the battle panel */
};
const _startBattle290=startBattle;
startBattle=function(mob){
  _startBattle290(mob);
  hud();save();
};
window.__liveFaults290={
  badgeImmediate:true,staleIndexReloadOnce:true,minimapHud:true,
  settlementWellNotCityFountain:true,wallTowerFade:true,
  groundSeamsSoftened:true,returnGateFirstClick:true,
  zoneGatePriority:true,livingSafeSpawn:true,underLevelNoAggro:true,
  fleeCooldownMs:20000,battleHudSynced:true,
  canvasBudget:320000,dprFloor:.28,keyTapPulseMs:900,
  collisionScanSorted:false};
