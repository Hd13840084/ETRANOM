/* v241 chain stage: wizard+ranger painted sheets (3/10 classes),
   16 settlement building sprites, Region 2 distinct monster bodies.
   Honest counts: hero classes 3/10, NPC sheets 0, buildings city11+
   settlements16, monsters distinct regions 1-2 (92 bodies, R1 43 clear
   + R2 46 clear), target 460 in 10 region stages. */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger'],
  npcSheets:0,monsterRegions:{1:46,2:46},monsterUnambiguous:89,
  monsterTarget:460,buildings:{city:11,settlements:16}};

/* ---------- painted hero sheets: only selected class sheet is used ---------- */
const paintedSheets={warrior:paintedWarrior,
  wizard:loadPlate(new Image(),'assets/hero-wizard-painted-v241.webp?v='+BUILD),
  ranger:loadPlate(new Image(),'assets/hero-ranger-painted-v241.webp?v='+BUILD)};
paintedWarriorActive=function(){
  const sh=paintedSheets[S.cls];return !!(sh&&plateReady(sh))};
drawHero=function(alpha){
  const sh=paintedSheets[S.cls];
  const want=sh&&plateReady(sh)?'hero-'+S.cls+'-painted-v24'
    :'movement-grounded-v207';
  if(!(heroAnim.src||'').includes(want)){
    heroAnim._ready=false;
    heroAnim.src=sh&&plateReady(sh)
      ?'assets/hero-'+S.cls+'-painted-v'+(S.cls==='warrior'?'239':'241')
        +'.webp?v='+BUILD
      :'assets/movement-grounded-v207.webp?v='+BUILD}
  x.fillStyle='rgba(0,0,0,.55)';x.beginPath();
  x.ellipse(hero.x,hero.y+6,34,10,0,0,7);x.fill();
  _drawHero239(alpha)};

/* ---------- settlement separate building sprites ---------- */
const settlementBuildingsAtlas=loadPlate(new Image(),
  'assets/settlement-buildings-v241.webp?v='+BUILD,'high');
plateReady(settlementBuildingsAtlas); /* v268 start now */
const SETTLE_BUILDING_CELL={'grain-mill':0,'grain-granary':1,
  'grain-bakery':2,'grain-farmhouse':3,'grain-herbhouse':4,'grain-barn':5,
  'root-carpenter':6,'root-herbalist':7,'root-sawmill':8,'root-apiary':9,
  'root-hunters':10,'iron-mine':11,'iron-smelter':12,'iron-stonecutter':13,
  'iron-cartwright':14,'iron-hall':15};
const _drawBuilding241=drawBuilding,_drawBuildingFront241=drawBuildingFront;
drawBuilding=function(b,nearest){
  if(SETTLEMENTS[scene]&&SETTLE_BUILDING_CELL[b.id]!==undefined){
    if(nearest)label(b.x,b.y-196,b.icon+' '+b.name,b.acc);return}
  _drawBuilding241(b,nearest)};
drawBuildingFront=function(b,photo,mw,mh){
  if(!SETTLEMENTS[scene]||SETTLE_BUILDING_CELL[b.id]===undefined){
    _drawBuildingFront241(b,photo,mw,mh);return}
  if(!plateReady(settlementBuildingsAtlas))return;
  const cell=SETTLE_BUILDING_CELL[b.id],box=cityBuildingBox(b),f=b.fp;
  const behind=hero.y<box.baseY-16&&hero.x>f[0]-24&&hero.x<f[1]+24;
  x.save();
  x.fillStyle='rgba(0,0,0,.26)';x.beginPath();
  x.moveTo(box.x+26,box.baseY-8);x.lineTo(box.x+box.w-10,box.baseY-8);
  x.lineTo(box.x+box.w+58,box.baseY+26);x.lineTo(box.x+84,box.baseY+26);
  x.closePath();x.fill();
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  const draw=()=>x.drawImage(settlementBuildingsAtlas,(cell%4)*384,
    Math.floor(cell/4)*384,384,384,box.x,box.y,box.w,box.h);
  if(behind){const split=box.y+box.h*.46;
    x.save();x.beginPath();x.rect(box.x,split,box.w,box.baseY-split);
    x.clip();draw();x.restore();
    x.save();x.globalAlpha=.30;x.beginPath();
    x.rect(box.x,box.y,box.w,split-box.y);x.clip();draw();x.restore();
  }else draw();
  x.restore()};
const _settlePatchCache={};
function drawSettlementPatches(){
  if(_settlePatchCache[scene]){x.drawImage(_settlePatchCache[scene],0,0);return}
  const keep=x,cv=document.createElement('canvas');
  cv.width=2048;cv.height=2027;x=cv.getContext('2d');
  for(const b of placeBuildings())drawCityGroundPatchOne(b);
  x=keep;_settlePatchCache[scene]=cv;x.drawImage(cv,0,0)}
const _drawSettlement241=drawSettlement;
drawSettlement=function(cam){
  if(scene==='bossroom'||!SETTLEMENTS[scene]){
    _drawSettlement241(cam);return}
  const st=SETTLEMENTS[scene],photo=settlementPhoto(scene);
  if(!plateReady(photo)){_drawSettlement241(cam);return}
  drawPlateView(photo,cam,2048,2027,'#141d18');
  drawSettlementPatches();
  if(near){let p=[hero.x,hero.y+6];
    if(near.type==='entrance')p=[near.b.x,near.b.y+42];
    else if(near.type==='center')p=[st.center[0],st.center[1]+st.center[2]+35];
    else if(near.type==='returnGate')p=[st.gate[0],st.gate[1]+34];
    else if(near.type==='npc'){const n=placeNpcs().find(v=>v.b.id===near.b.id);
      if(n)p=[n.x,n.y+6]}
    x.strokeStyle='#ffd75e';x.lineWidth=4;x.beginPath();
    x.ellipse(p[0],p[1],46+Math.sin(T*5)*5,16+Math.sin(T*5)*2,0,0,7);
    x.stroke();
    if(near.type==='returnGate')
      label(st.gate[0],st.gate[1]-150,'🏰 برگشت به شهر خاکستر','#ffd75e')}
  x.strokeStyle='rgba(255,215,94,.55)';x.lineWidth=3;x.beginPath();
  x.ellipse(hero.x,hero.y+6,27,8,0,0,7);x.stroke();
  const ents=[];
  for(const b of placeBuildings()){
    ents.push({y:b.y,x:b.x,
      f:()=>drawBuilding(b,near&&near.type==='entrance'&&near.b.id===b.id)});
    ents.push({y:b.y+72,x:b.x,
      f:()=>drawBuildingFront(b,photo,2048,2027)})}
  for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
  for(const rp of remotePlayers.values())if(rp.scene===scene)
    ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
  ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.sort((a,b)=>a.y-b.y);
  const vy0=cam.y-cam.viewH/2-340,vy1=cam.y+cam.viewH/2+240;
  const vx0=cam.x-cam.viewW/2-340,vx1=cam.x+cam.viewW/2+340;
  for(const e of ents)if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)e.f()};

/* ---------- Region 2 distinct monster bodies ---------- */
const monstersR2Distinct=loadPlate(new Image(),
  'assets/monsters-r2-distinct-v241.webp?v='+BUILD,'high');
const R2_EXTRA_NAMES=['گراز باتلاق','جغد مه','مارمولک نیزار','غول قارچی مه',
  'اسکلت ماهیگیر','دیو مه کوچک','گولم باتلاق','قورباغه شاخ‌دار',
  'شب‌پره پژواک','سگ ریشه‌ای باتلاق','قورباغه نورانی','ترول پوستی مه',
  'مار مه‌رو','عقرب صدفی','اسب غرق‌شده','جادوگر نیزار','شاه کلاغ ناقوس',
  'لاک‌پشت گِلی','اژدهای مه','تایتان باتلاق'];
const _livingMonsterDef241=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef241(r,zi,slot);
  if(!def||r!==2)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR2Distinct;def.distinctAtlas=monstersR2Distinct;
  def.variant=0;
  if(slot>=4&&slot<8){def.name=R2_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};
