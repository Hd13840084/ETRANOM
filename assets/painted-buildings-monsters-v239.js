/* v239 approved v237+v238 first real slices (Eron 2026-12-23):
   - Warrior painted sheet: 40 extracted/normalized frames (walk8 run8
     idle/hurt/guard, attack6, skill4, death3, front/back/turn). Honest:
     death is 3 stages, not 5; other 9 classes + NPC sheets still queued.
   - Ash City: 11 separate building sprites (own entity, footprint, baseline
     depth, roof fade behind hero, contact shadow only, no ground patch). The flat
     city plate now only carries ground/wall/gates/fountain; v232 photo-strip
     patch is removed for the city. Settlements still queued.
   - Region 1 monsters: 46 bodies in one distinct atlas, extra types no
     longer tinted variants. Honest: ~43 unambiguous silhouettes, 3 near-
     duplicate pairs queued for replacement. Target stays 460 distinct
     bodies in 10 region stages; regions 2-10 still queued. */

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
/* v314: base drawHero uses the already-decoded painted sheet directly;
   no second Image/src decode of the same class sheet. */
/* remote players keep the shared sheet, never the local painted class sheet */
drawRemotePlayer=function(rp){
  const st=rp.style;let idx=64+(st?3:0);
  if(rp.moving){const row=(rp.face==='e'||rp.face==='w')
      ?st*2+(rp.running?1:0):4+st*2+(rp.face==='s'?0:1);
    idx=row*8+(Math.floor(rp.phase*8)%8)}
  drawFrame(plateReady(oldHeroAnim)?oldHeroAnim:heroAnim,idx,rp.x,rp.y,136,
    rp.dir,.96,0,0,{phase:rp.phase,moving:rp.moving});
  label(rp.x,rp.y-152,'🟢 '+rp.name+' • سطح '+fa(rp.lv),'#4ade80',21)};

/* ---------- Ash City separate building sprites ---------- */
const cityBuildingsAtlas=loadPlate(new Image(),
  'assets/city-buildings-v239.webp?v='+BUILD,'high');
plateReady(cityBuildingsAtlas); /* v268 start now */
const CITY_BUILDING_CELL={guild:0,pvp:1,stable:2,smith:3,inn:4,alch:5,
  clinic:6,ench:7,temple:8,guard:9,market:10};
function cityBuildingBox(b){
  const f=b.fp,w=clamp((f[1]-f[0])+36,252,372),h=w; /* v271 preserve atlas aspect */
  return{x:b.x-w/2,y:b.y+64-h,w,h,baseY:b.y+64}}
/* v705 measured door/open-front centre in each 384px atlas cell. The
   interact ring, walk-in animation, exit spot, label and collision notch
   all use this same point; hero no longer walks into a banner/counter. */
const BUILDING_ENTRANCE_FRACTION={guild:.24,pvp:.43,stable:.36,smith:.43,
  inn:.28,alch:.36,clinic:.39,ench:.39,temple:.31,guard:.38,market:.50,
  'grain-mill':.30,'grain-granary':.34,'grain-bakery':.69,
  'grain-farmhouse':.27,'grain-herbhouse':.50,'grain-barn':.36,
  'root-carpenter':.43,'root-herbalist':.34,'root-sawmill':.29,
  'root-apiary':.34,'root-hunters':.50,'iron-mine':.39,
  'iron-smelter':.34,'iron-stonecutter':.38,'iron-cartwright':.36,
  'iron-hall':.36};
function entranceX(b){const box=cityBuildingBox(b),
  fr=BUILDING_ENTRANCE_FRACTION[b.id];
  return fr===undefined?b.x:box.x+box.w*fr}
window.__buildingEntrance705={buildings:27,measuredDoorCentres:true};
/* v269 grey ground patches deleted completely (Eron phone photo) */
/* v322: dead v239 drawBuilding/drawBuildingFront/drawCity layers deleted;
   final building renderer is v309, final city renderer is v249. */
/* ---------- Region 1 distinct monster bodies (46, no tint variants) ---------- */
function r1DistinctCell(zi,slot){
  if(slot<4)return zi<5?(zi-1)*5+slot:20+slot;
  if(slot<8)return 26+(zi-1)*4+(slot-4);
  if(slot===8)return zi<5?(zi-1)*5+4:24;
  return 25}
const _drawMonsterFull239=drawMonsterFull;
drawMonsterFull=function(def,px,py,size,dir,phase,state,alert){
  if(!def||def.distinctCell===undefined||!!def.distinctAtlas||!plateReady(def.distinctAtlas))
    return _drawMonsterFull239(def,px,py,size,dir,phase,state,alert);
  const cell=def.distinctCell,moving=state==='roam'||state==='chase'
    ||state==='return';
  const bob=moving?Math.abs(Math.sin(phase*Math.PI))*size*.04
    :Math.sin(T*2+phase)*size*.01;
  const lunge=state==='chase'?size*.05:0;
  x.save();x.translate(px,py);x.scale(dir||1,1);
  x.fillStyle='rgba(0,0,0,.58)';x.beginPath();
  x.ellipse(0,5,size*.38,size*.105,0,0,7);x.fill();
  drawSpriteBands(def.distinctAtlas,(cell%8)*200+6,
    Math.floor(cell/8)*200+6,188,188,-size/2+lunge,-size-bob,size,size,
    phase,moving?size*.026:size*.008,lunge);
  x.restore();return true};
