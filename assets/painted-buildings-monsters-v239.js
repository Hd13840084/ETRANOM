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
  'data:image/gif;base64,R0lGODlhAQABAAAAACw=','high');
const oldHeroAnim=loadPlate(new Image(),
  'data:image/gif;base64,R0lGODlhAQABAAAAACw=');
function paintedWarriorActive(){
  return S.cls==='warrior'&&plateReady(paintedWarrior)}
const _heroFrame239=heroFrame;
heroFrame=function(){
  /* v1128 live v1126 hero identity changed by direction (archer
     side, dark knight front/run): v847 forces the drawn sheet to
     the one anime v207 family (heroAnim), but this override still
     returned painted-sheet cells 0-38, which on v207 are knight
     walk/run rows + archer side + knight front. Painted frames
     only when the painted sheet is actually drawn; otherwise the
     base v207 frame (one consistent character by heroStyle).
     Checking the sheet first also stops loading the 0.5MB class
     sheet that is never drawn. */
  const sheet1128=window.__heroPaintedSheet314?
    window.__heroPaintedSheet314():null;
  if(sheet1128===heroAnim||sheet1128===oldHeroAnim||
     !paintedWarriorActive())return _heroFrame239();
  /* v1123 live v1122: painted override returned bob:0 and no
     frame blend, so the v1122 gait never reached the hero --
     arm swing read weak, north/south front/back cells swapped
     flat with no weight shift. Gait bob/sway/squash/blend now
     drive every direction; south/north alternate the real
     front/back cells per footfall with blend at the change. */
  if(hero.actionT>0){const q=1-hero.actionT/.45;
    return{idx:24+Math.min(5,Math.floor(q*6)),
      bob:Math.sin(q*Math.PI)*2.2,
      sway:Math.sin(q*Math.PI)*3*hero.dir}}
  if(hero.moving){const g=gait1122(hero.phase,hero.running);
    if(hero.face==='s'||hero.face==='n'){
      const a=hero.face==='s'?16:18,b=hero.face==='s'?37:38;
      const step=Math.floor(hero.phase*2)%2;
      const f2=(hero.phase*2)%1;
      return{idx:step?b:a,next:step?a:b,
        mix:f2<.78?0:(f2-.78)/.22*.6,
        bob:g.bob, /* v1124 north/south bob no longer amplified */sway:Math.sin(hero.phase*Math.PI*2)*
          (hero.running?3.4:2.4),
        tilt:Math.sin(hero.phase*Math.PI*2)*
          (hero.running?.045:.03),
        sy:g.sy,sx:g.sx,phase:hero.phase,moving:true,running:hero.running};}
    return{idx:(hero.running?8:0)+g.fr,
      next:(hero.running?8:0)+g.next,
      mix:Math.min(.7,g.mix*1.3),bob:g.bob,
      sway:g.sway*(hero.running?1.25:1.1),
      sy:g.sy,sx:g.sx,phase:hero.phase,moving:true,running:hero.running}}
  const breath=Math.sin(T*1.85)*.5+.5;
  return{idx:hero.face==='s'?16:hero.face==='n'?18:17,mix:0,
    bob:breath*.7,sway:Math.sin(T*.72)*.8,
    sy:1+breath*.008,sx:1-breath*.004}};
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
    rp.dir,.96,0,0,{phase:rp.phase,moving:rp.moving,running:rp.running});
  label(rp.x,rp.y-152,'🟢 '+rp.name+' • سطح '+fa(rp.lv),'#4ade80',21)};

/* ---------- Ash City separate building sprites ---------- */
const cityBuildingsAtlas=loadPlate(new Image(),
  'data:image/gif;base64,R0lGODlhAQABAAAAACw=','high');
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
  if(!def||def.distinctCell===undefined||!def.distinctAtlas||!plateReady(def.distinctAtlas)) /* v1183 inverted guard hid fallback body */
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
