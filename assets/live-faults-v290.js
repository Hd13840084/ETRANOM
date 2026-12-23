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
  if(fpsEl)fpsEl.textContent='FPS — • v'+buildN;
  try{
    const params=new URLSearchParams(location.search);
    const q=params.get('v')||'';
    const want=+(q.match(/v(\d+)$/)||[])[1]||0;
    const key='etranom-build-reload-'+want;
    if(params.has('cb')){
      const clean=new URL(location.href);
      clean.searchParams.delete('cb');
      history.replaceState(null,'',clean.toString());
    }
    if(want>buildN){
      /* v303: deployment can lag the exact link by a minute. Retry a
         bounded number of times on the clean exact URL (no visible cb),
         instead of one cache-busted reload that then gives up forever
         with the previous badge. */
      const tries=+(sessionStorage.getItem(key)||0);
      if(tries<5){
        sessionStorage.setItem(key,String(tries+1));
        /* v309: a plain reload can serve the same cached index again
           (badge stayed v305/v307). Cache-bust once; the cb parameter
           is cleaned from the URL on the fresh load above. */
        setTimeout(()=>{const u=new URL(location.href);
          u.searchParams.set('cb',String(Date.now()));
          location.replace(u.toString())},900+tries*900);
      }
    }else if(want&&want===buildN){
      sessionStorage.removeItem(key);
    }
  }catch(e){}
  window.__build290={build:BUILD,buildN,badgeImmediate:true,
    staleIndexReloadOnce:true,staleIndexBoundedRetry:true,cleanUrlNoCb:true};
})();

/* --- minimap: #mini lacked the .hud positioning class, so it sat in
   normal flow under the fixed canvas and never appeared on the HUD. --- */
const _drawMini290=drawMini;
drawMini=function(){
  const el=document.getElementById('mini');
  if(el){
    el.classList.add('hud');
    el.style.display=innerHeight<=500?'none':'block';
  }
  _drawMini290();
};
window.__minimap290={hudClass:true,visible:true};

/* --- settlement centre identity: Grainfield/Rootwood drew the Ash City
   fountain entity, which read as city assets leaking into Rootwood.
   They now draw their own stone well; Ironhollow keeps its fire. --- */
const _drawSettlementCentre290=drawSettlementCentre;
drawSettlementCentre=function(st){
  if(scene==='ironhollow'){_drawSettlementCentre290(st);return}
  const cx=st.center[0],cy=st.center[1]+72;
  x.save();x.translate(cx,cy);
  x.fillStyle='rgba(0,0,0,.42)';x.beginPath();
  x.ellipse(6,8,118,30,0,0,7);x.fill();
  /* stone ring basin */
  x.fillStyle=scene==='rootwood'?'#5d6658':'#7a6a52';x.beginPath();
  x.ellipse(0,0,112,38,0,0,7);x.fill();
  x.fillStyle='#274b57';x.beginPath();
  x.ellipse(0,-8,88,27,0,0,7);x.fill();
  x.strokeStyle='rgba(190,235,255,.65)';x.lineWidth=2.6;x.lineCap='round';
  for(let i=0;i<14;i++){const a=i*2.399+T*.7,rr=16+(i*29)%58;
    const px=Math.cos(a)*rr,py=-8+Math.sin(a)*rr*.28;
    x.globalAlpha=.35+(i%4)*.13;x.beginPath();
    x.ellipse(px,py,6+(i%3)*3,1.9,0,Math.PI*.15,Math.PI*.85);x.stroke()}
  x.globalAlpha=1;
  /* wooden posts, crossbar, rope and bucket: a well, not a fountain */
  x.strokeStyle='#5d4026';x.lineWidth=13;x.lineCap='round';
  x.beginPath();x.moveTo(-82,4);x.lineTo(-82,-128);
  x.moveTo(82,4);x.lineTo(82,-128);x.stroke();
  x.lineWidth=11;x.beginPath();
  x.moveTo(-96,-128);x.lineTo(96,-128);x.stroke();
  x.fillStyle=scene==='rootwood'?'#2e5238':'#8a6a2e';x.beginPath();
  x.moveTo(-104,-126);x.lineTo(0,-176);x.lineTo(104,-126);
  x.lineTo(84,-112);x.lineTo(-84,-112);x.closePath();x.fill();
  x.strokeStyle='#d8c9a8';x.lineWidth=3;x.beginPath();
  x.moveTo(0,-128);x.lineTo(0,-62);x.stroke();
  x.fillStyle='#6b4a2c';x.beginPath();
  x.moveTo(-24,-62);x.lineTo(24,-62);x.lineTo(17,-24);
  x.lineTo(-17,-24);x.closePath();x.fill();
  x.fillStyle='#3d6b74';x.fillRect(-21,-62,42,8);
  x.restore();
  if(dist(hero.x,hero.y,st.center[0],st.center[1])<560)
    label(cx,cy-216,st.centerLabel,'#9fe8ff',21,true);
};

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
    g.fillStyle=i%3?'#000000':'#ffffff';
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
    g.fillStyle=i%3?'#000000':'#ffffff';g.beginPath();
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
  if(SETTLEMENTS[scene]){
    const st=SETTLEMENTS[scene];
    if(dist(hero.x,hero.y,st.gate[0],st.gate[1])<340)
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
      return{type:'regionGate',dest:i.r===1?'city':'r'+(i.r-1),
        x:1024,y:1780,
        label:i.r===1?'🏰 برگشت به شهر خاکستر':'⬅️ برگشت به منطقه '+fa(i.r-1)};
  }
  if(i&&i.kind==='zone'){
    if(dist(hero.x,hero.y,1024,1780)<300)
      return{type:'regionGate',dest:'r'+i.r,x:1024,y:1780,
        label:'⬇️ برگشت به مرکز منطقه '+fa(i.r)};
    if(dist(hero.x,hero.y,1024,300)<300){
      const R=REGIONS[i.r-1];
      return{type:'zoneNext',r:i.r,zi:i.zi,x:1024,y:300,
        label:i.zi<5?'⬆️ ورودی محدوده '+fa(i.zi+1)+' — '+R.zones[i.zi]
          :i.r<10?'➡️ ورودی منطقه '+fa(i.r+1)+' — '+REGIONS[i.r].name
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
    livingCooldownUntil=Date.now()+20000;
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
