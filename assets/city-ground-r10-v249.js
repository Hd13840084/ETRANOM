/* v249: Region10 distinct bodies completes 460/460 (no tint variants);
   Ash City ground/wall/gates/fountain as separate tile+entities,
   flat plate only as loading fallback, deleted after live check. */
window.__distinctBodies={heroClasses:['warrior','wizard','ranger',
  'assassin','gunner','monk','paladin','priest','shaman','summoner'],
  npcSheets:26,monsterRegions:{1:46,2:46,3:46,4:46,5:46,6:46,7:46,8:46,9:46,10:46},
  monsterUnambiguous:460,monsterTarget:460,
  buildings:{city:11,settlements:16},cityGround:'tile+wall+gate+fountain entities'};
const monstersR10Distinct=loadPlate(new Image(),
  'assets/monsters-r10-distinct-v249.webp?v='+BUILD,'high');
const R10_EXTRA_NAMES=['گراز ستاره‌ای','جغد ستاره','مار ستاره‌ای','غول قارچی بلوری آسمانی',
  'اسکلت نگهبان تاج','دیو خاکستر کوچک','گولم آسمانی','گوزن شاخ‌دار آسمانی',
  'شب‌پره خاکستر','سگ شکاف','قورباغه آسمانی','ترول سنگی آسمانی','مار شکاف آسمان',
  'عقرب ستاره‌ای','اسب خاکستر آسمانی','جادوگر خاکستر ابدی','شاه کلاغ آسمانی',
  'لاک‌پشت مذاب آسمانی','اژدهای خاکستر','تایتان تاج'];
const _livingMonsterDef249=livingMonsterDef;
livingMonsterDef=function(r,zi,slot){
  const def=_livingMonsterDef249(r,zi,slot);
  if(!def||r!==10)return def;
  def.distinctCell=r1DistinctCell(zi,slot);
  def.atlas=monstersR10Distinct;def.distinctAtlas=monstersR10Distinct;
  def.variant=0;
  if(slot>=4&&slot<8){def.name=R10_EXTRA_NAMES[(zi-1)*4+(slot-4)];
    def.drop='نشان '+def.name}
  return def};

/* ---------- Ash City tile ground + wall/gate/fountain entities ---------- */
const cityGroundAtlas=loadPlate(new Image(),
  'assets/city-ground-v249.webp?v='+BUILD,'high');
let cityGroundCache=null;
function cityTile(g,cell,px,py,w,h){
  g.drawImage(cityGroundAtlas,(cell%4)*384,Math.floor(cell/4)*384,384,384,px,py,w,h)}
function buildCityGround(){
  const c=document.createElement('canvas');c.width=WORLD.w;c.height=WORLD.h;
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;
  for(let ty=0;ty<WORLD.h;ty+=256)for(let tx=0;tx<WORLD.w;tx+=256)
    cityTile(g,1,tx,ty,256,256); /* grass */
  for(let ty=0;ty<WORLD.h;ty+=256)cityTile(g,0,896,ty,256,256); /* N-S cobble road */
  for(let tx=0;tx<WORLD.w;tx+=256)cityTile(g,0,tx,896,256,256); /* E-W cobble road */
  for(let ty=640;ty<1408;ty+=256)for(let tx=640;tx<1408;tx+=256)
    cityTile(g,3,tx,ty,256,256); /* stone plaza */
  for(const b of B)cityTile(g,2,b.x-170,b.y-60,340,170); /* dirt under buildings */
  cityGroundCache=c;return c}
function drawCityEntity(cell,px,py,w,h,rot){
  x.save();x.translate(px,py);if(rot)x.rotate(rot);
  x.fillStyle='rgba(0,0,0,.28)';x.beginPath();
  x.ellipse(8,4,w*.42,14,0,0,7);x.fill();
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  x.drawImage(cityGroundAtlas,(cell%4)*384,Math.floor(cell/4)*384,384,384,
    -w/2,-h,w,h);x.restore()}
const _drawCity249=drawCity;
drawCity=function(cam){
  if(!plateReady(cityGroundAtlas)){_drawCity249(cam);return}
  if(!cityGroundCache)buildCityGround();
  x.fillStyle='#141d18';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  x.drawImage(cityGroundCache,0,0);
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
  /* wall segments + corner towers along the locked polygon, y-sorted */
  for(let i=0;i<WALL_POLY.length;i++){
    const a=WALL_POLY[i],b=WALL_POLY[(i+1)%WALL_POLY.length];
    const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
    /* leave gaps at the four gates */
    if(GATES.some(g=>Math.hypot(g.x-mx,g.y-my)<260))continue;
    ents.push({y:my+30,x:mx,f:()=>drawCityEntity(4,mx,my+30,len,150,ang)})}
  for(const v of WALL_POLY)
    ents.push({y:v[1]+34,x:v[0],f:()=>drawCityEntity(5,v[0],v[1]+34,190,230,0)});
  for(const g of GATES){
    const side=g.id==='west'||g.id==='east';
    ents.push({y:g.y+40,x:g.x,
      f:()=>drawCityEntity(side?7:6,g.x,g.y+40,side?250:330,side?260:300,0)})}
  ents.push({y:FOUNTAIN.y+120,x:FOUNTAIN.x,f:()=>{
    drawCityEntity(8,FOUNTAIN.x,FOUNTAIN.y+120,360,330,0);drawFountain()}});
  ents.push({y:1400,x:1520,f:()=>drawCityEntity(9,1520,1400,230,230,0)});
  for(const lp of [[860,700],[1188,700],[860,1300],[1188,1300],[700,1030],[1348,1030]])
    ents.push({y:lp[1],x:lp[0],f:()=>drawCityEntity(10,lp[0],lp[1],80,190,0)});
  for(const b of B)
    ents.push({y:b.y,x:b.x,
      f:()=>drawBuilding(b,near&&near.type==='entrance'&&near.b===b)});
  for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
  for(const c of CATS)ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
  for(const rp of remotePlayers.values())
    ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
  ents.push({y:hero.y,x:hero.x,f:()=>drawHero(heroAlpha)});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.sort((a,b)=>a.y-b.y);
  const vy0=cam.y-cam.viewH/2-360,vy1=cam.y+cam.viewH/2+260;
  const vx0=cam.x-cam.viewW/2-360,vx1=cam.x+cam.viewW/2+360;
  for(const e of ents)
    if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)e.f();
  for(const b of B)if(near&&near.type==='entrance'&&near.b===b)
    label(b.x,b.y-196,b.icon+' '+b.name,b.acc)};
