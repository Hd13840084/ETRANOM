/* v239 approved v237+v238 first real slices (Eron 2026-12-23):
   - Warrior painted sheet: 40 extracted/normalized frames (walk8 run8
     idle/hurt/guard, attack6, skill4, death3, front/back/turn). Honest:
     death is 3 stages, not 5; other 9 classes + NPC sheets still queued.
   - Ash City: 11 separate building sprites (own entity, footprint, baseline
     depth, roof fade behind hero, ground patch + contact shadow). The flat
     city plate now only carries ground/wall/gates/fountain; v232 photo-strip
     patch is removed for the city. Settlements still queued.
   - Region 1 monsters: 46 bodies in one distinct atlas, extra types no
     longer tinted variants. Honest: ~43 unambiguous silhouettes, 3 near-
     duplicate pairs queued for replacement. Target stays 460 distinct
     bodies in 10 region stages; regions 2-10 still queued. */
window.__distinctBodies={heroClasses:['warrior'],npcSheets:0,
  monsterRegions:{1:46},monsterUnambiguous:43,monsterTarget:460,
  buildings:{city:11,settlements:0}};

/* ---------- Warrior painted sheet (only selected class loads) ---------- */
const paintedWarrior=loadPlate(new Image(),
  'assets/hero-warrior-painted-v239.webp?v='+BUILD,'high');
const oldHeroAnim=loadPlate(new Image(),
  'assets/movement-grounded-v207.webp?v='+BUILD);
function paintedWarriorActive(){
  return S.cls==='warrior'&&plateReady(paintedWarrior)}
const _heroFrame239=heroFrame;
heroFrame=function(){
  if(!paintedWarriorActive())return _heroFrame239();
  if(hero.actionT>0){const q=1-hero.actionT/.45;
    return{idx:24+Math.min(5,Math.floor(q*6)),bob:0,
      sway:Math.sin(q*Math.PI)*3*hero.dir}}
  if(hero.moving){const fr=Math.floor(hero.phase*8)%8;
    if(hero.face==='s')return{idx:fr%2?37:16,bob:0,sway:hero.sway,
      phase:hero.phase,moving:true};
    if(hero.face==='n')return{idx:fr%2?38:18,bob:0,sway:hero.sway,
      phase:hero.phase,moving:true};
    return{idx:(hero.running?8:0)+fr,bob:0,sway:hero.sway,
      phase:hero.phase,moving:true}}
  const breath=Math.sin(T*1.85)*.5+.5;
  return{idx:hero.face==='s'?16:hero.face==='n'?18:17,mix:0,bob:0,
    sway:Math.sin(T*.72)*.8,sy:1+breath*.008}};
const _drawHero239=drawHero;
drawHero=function(alpha){
  const want=paintedWarriorActive()?'hero-warrior-painted-v239'
    :'movement-grounded-v207';
  if(!(heroAnim.src||'').includes(want)){
    heroAnim._ready=false;
    heroAnim.src='assets/'+want+'.webp?v='+BUILD}
  _drawHero239(alpha)}; /* v261: feet shadows only, no second ellipse */
/* remote players keep the shared sheet, never the local painted class sheet */
drawRemotePlayer=function(rp){
  const st=rp.style;let idx=64+(st?3:0);
  if(rp.moving){const row=(rp.face==='e'||rp.face==='w')
      ?st*2+(rp.running?1:0):4+st*2+(rp.face==='s'?0:1);
    idx=row*8+(Math.floor(rp.phase*8)%8)}
  drawFrame(plateReady(oldHeroAnim)?oldHeroAnim:heroAnim,idx,rp.x,rp.y,146,
    rp.dir,.96,0,0,{phase:rp.phase,moving:rp.moving});
  label(rp.x,rp.y-132,'🟢 '+rp.name+' • سطح '+fa(rp.lv),'#4ade80',21)};

/* ---------- Ash City separate building sprites ---------- */
const cityBuildingsAtlas=loadPlate(new Image(),
  'assets/city-buildings-v239.webp?v='+BUILD,'high');
plateReady(cityBuildingsAtlas); /* v268 start now */
const CITY_BUILDING_CELL={guild:0,pvp:1,stable:2,smith:3,inn:4,alch:5,
  clinic:6,ench:7,temple:8,guard:9,market:10};
function cityBuildingBox(b){
  const f=b.fp,w=clamp((f[1]-f[0])+118,304,548),h=clamp(w*.84,292,438);
  return{x:b.x-w/2,y:b.y+82-h,w,h,baseY:b.y+82}}
let _cityPatchCanvas=null;
function drawCityGroundPatch(b){
  if(_cityPatchCanvas){x.drawImage(_cityPatchCanvas,0,0);return}
  const keep=x,cv=document.createElement('canvas');
  cv.width=2048;cv.height=2000;x=cv.getContext('2d');
  for(const bb of B)drawCityGroundPatchOne(bb);
  x=keep;_cityPatchCanvas=cv;x.drawImage(cv,0,0)}
function drawCityGroundPatchOne(b){
  const f=b.fp,x0=f[0]-34,x1=f[1]+34,y0=b.y-34,y1=b.y+96;
  x.save();
  x.fillStyle='#4c4438';x.beginPath();
  x.roundRect(x0,y0,x1-x0,y1-y0,26);x.fill();
  /* deterministic cobble tiles, worn toward the entrance */
  for(let gy=y0+12;gy<y1-8;gy+=24)for(let gx=x0+14;gx<x1-10;gx+=34){
    const h=hash(gx,gy);
    x.fillStyle=h<.5?'#5d5344':h<.8?'#6a5f4c':'#554b3c';
    x.beginPath();x.ellipse(gx+h*8,gy,15,8,h*.6,0,7);x.fill()}
  x.fillStyle='rgba(0,0,0,.30)';x.beginPath();
  x.ellipse(b.x,b.y+84,(x1-x0)*.46,15,0,0,7);x.fill();
  x.restore()}
const _drawBuilding239=drawBuilding,_drawBuildingFront239=drawBuildingFront;
drawBuilding=function(b,nearest){
  if(scene==='city'&&CITY_BUILDING_CELL[b.id]!==undefined){
    if(nearest)label(b.x,b.y-196,b.icon+' '+b.name,b.acc);return}
  _drawBuilding239(b,nearest)};
drawBuildingFront=function(b,photo,mw,mh){
  if(scene!=='city'||CITY_BUILDING_CELL[b.id]===undefined){
    _drawBuildingFront239(b,photo,mw,mh);return}
  if(!plateReady(cityBuildingsAtlas))return;
  const cell=CITY_BUILDING_CELL[b.id],box=cityBuildingBox(b),f=b.fp;
  const behind=hero.y<box.baseY-16&&hero.x>f[0]-24&&hero.x<f[1]+24;
  x.save();
  /* directional shadow lower-right + dark contact shadow */
  x.fillStyle='rgba(0,0,0,.26)';x.beginPath();
  x.moveTo(box.x+26,box.baseY-8);x.lineTo(box.x+box.w-10,box.baseY-8);
  x.lineTo(box.x+box.w+58,box.baseY+26);x.lineTo(box.x+84,box.baseY+26);
  x.closePath();x.fill();
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  if(behind){/* roof fades, body stays opaque: hero reads BEHIND, not on roof */
    const split=box.y+box.h*.46;
    x.save();x.beginPath();x.rect(box.x,split,box.w,box.baseY-split);x.clip();
    x.drawImage(cityBuildingsAtlas,(cell%4)*384,Math.floor(cell/4)*384,384,384,
      box.x,box.y,box.w,box.h);x.restore();
    x.save();x.globalAlpha=.30;x.beginPath();
    x.rect(box.x,box.y,box.w,split-box.y);x.clip();
    x.drawImage(cityBuildingsAtlas,(cell%4)*384,Math.floor(cell/4)*384,384,384,
      box.x,box.y,box.w,box.h);x.restore();
  }else x.drawImage(cityBuildingsAtlas,(cell%4)*384,
    Math.floor(cell/4)*384,384,384,box.x,box.y,box.w,box.h);
  x.restore()};
const _drawCity239=drawCity;
drawCity=function(cam){
  if(!plateReady(cityPhoto)){_drawCity239(cam);return}
  drawPlateView(cityPhoto,cam,WORLD.w,WORLD.h,'#141d18');
  drawCityGroundPatch(B[0]); /* cached ground layer under entities */
  for(const g of GATES)drawGateGlow(g);
  if(near){let p=[hero.x,hero.y+6];
    if(near.type==='entrance')p=[near.b.x,near.b.y+42];
    else if(near.type==='fountain')p=[FOUNTAIN.x,FOUNTAIN.y+165];
    else if(near.type==='gate')p=[near.g.x,near.g.y+34];
    else if(near.type==='npc'){const n=npcs.find(v=>v.b===near.b);
      if(n)p=[n.x,n.y+6]}
    x.strokeStyle='#ffd75e';x.lineWidth=4;x.beginPath();
    x.ellipse(p[0],p[1],46+Math.sin(T*5)*5,16+Math.sin(T*5)*2,0,0,7);
    x.stroke()}
  x.strokeStyle='rgba(255,215,94,.55)';x.lineWidth=3;x.beginPath();
  x.ellipse(hero.x,hero.y+6,27,8,0,0,7);x.stroke();
  const ents=[];
  for(const b of B){
    ents.push({y:b.y,x:b.x,
      f:()=>drawBuilding(b,near&&near.type==='entrance'&&near.b===b)});
    ents.push({y:b.y+72,x:b.x,
      f:()=>drawBuildingFront(b,cityPhoto,WORLD.w,WORLD.h)})}
  ents.push({y:FOUNTAIN.y+60,x:FOUNTAIN.x,f:drawFountain});
  for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
  for(const c of CATS)ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
  for(const rp of remotePlayers.values())
    ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
  ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.sort((a,b)=>a.y-b.y);
  const vy0=cam.y-cam.viewH/2-340,vy1=cam.y+cam.viewH/2+240;
  const vx0=cam.x-cam.viewW/2-340,vx1=cam.x+cam.viewW/2+340;
  for(const e of ents)
    if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)e.f();
  for(const b of B)if(near&&near.type==='entrance'&&near.b===b)
    label(b.x,b.y-196,b.icon+' '+b.name,b.acc)};

/* ---------- Region 1 distinct monster bodies (46, no tint variants) ---------- */
const monstersR1Distinct=loadPlate(new Image(),
  'assets/monsters-r1-distinct-v239.webp?v='+BUILD,'high');
const R1_EXTRA_NAMES=['گراز خاکستر','جغد سوخته','مارمولک اخگر','غول قارچی',
  'اسکلت کماندار','دیو آتش کوچک','گولم زغالی','گوزن خارپوش',
  'شب‌پره خاکستر','سگ ریشه‌ای','قورباغه اخگر','ترول پوستی','مار دودی',
  'عقرب خاکستر','اسب خاکستر','جادوگر خار','شاه کلاغ زغالی',
  'لاک‌پشت مذاب','اژدهای ریشه','تایتان خاکستر'];
function r1DistinctCell(zi,slot){
  if(slot<4)return zi<5?(zi-1)*5+slot:20+slot;
  if(slot<8)return 26+(zi-1)*4+(slot-4);
  if(slot===8)return zi<5?(zi-1)*5+4:24;
  return 25}
const _livingMonsterDef239=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef239(r,zi,slot);
  if(!def||r!==1)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR1Distinct;def.distinctAtlas=monstersR1Distinct;def.variant=0;
  if(slot>=4&&slot<8){def.name=R1_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};
const _drawMonsterFull239=drawMonsterFull;
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  if(!def||def.distinctCell===undefined||!plateReady(def.distinctAtlas||monstersR1Distinct))
    return _drawMonsterFull239(def,px,py,size,dir,phase,state,alert);
  const cell=def.distinctCell,moving=state==='roam'||state==='chase'
    ||state==='return';
  const bob=moving?Math.abs(Math.sin(phase*Math.PI))*size*.04
    :Math.sin(T*2+phase)*size*.01;
  const lunge=state==='chase'?size*.05:0;
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,.58)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill();
  drawSpriteBands(def.distinctAtlas||monstersR1Distinct,(cell%8)*200+6,
    Math.floor(cell/8)*200+6,188,188,-size/2+lunge,-size-bob,size,size,
    phase,moving?size*.026:size*.008,lunge);
  x.restore();return true};
