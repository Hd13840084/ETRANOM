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
plateReady(cityGroundAtlas); /* v268 start now, never plate fallback */
let cityGroundCache=null,cityGroundTextured=false;
function cityTile(g,cell,px,py,w,h){
  /* v261: hash-varied inset crop + flip breaks straight seams/tiling */
  const hh=Math.abs(Math.sin(px*12.9898+py*78.233)*43758.5453)%1;
  const ins=24+hh*90,flip=hh>.5;
  g.save();if(flip){g.translate(px+w,py);g.scale(-1,1);px=0;py=0}
  g.drawImage(cityGroundAtlas,(cell%4)*384+ins,Math.floor(cell/4)*384+ins,
    384-ins*2,384-ins*2,px-2,py-2,w+4,h+4);g.restore()}
function cityPattern(g,cell,scale){
  /* v303 mirrored 2x2 pattern tile: opposite edges match exactly, so
     repeating grass/cobble has no straight vertical/horizontal seam. */
  const t=document.createElement('canvas');t.width=t.height=736;
  const tg=t.getContext('2d');
  const sx=(cell%4)*384+8,sy=Math.floor(cell/4)*384+8;
  for(const [ox,oy,fx,fy] of [[0,0,1,1],[368,0,-1,1],[0,368,1,-1],[368,368,-1,-1]]){
    tg.save();tg.translate(ox+(fx<0?368:0),oy+(fy<0?368:0));tg.scale(fx,fy);
    tg.drawImage(cityGroundAtlas,sx,sy,368,368,0,0,368,368);tg.restore()}
  const pat=g.createPattern(t,'repeat');
  if(pat&&pat.setTransform)pat.setTransform(new DOMMatrix().scale(scale/2));
  return pat}
function buildCityGround(){
  /* v270 textured painted ground: grass/cobble/dirt atlas patterns with
     wavy feathered boundaries; procedural only until atlas arrives. */
  const c=document.createElement('canvas');c.width=WORLD.w;c.height=WORLD.h;
  const g=c.getContext('2d');
  const rnd=(a,b)=>{const h=Math.sin(a*127.1+b*311.7)*43758.5453;return h-Math.floor(h)};
  cityGroundTextured=plateReady(cityGroundAtlas);
  g.fillStyle=cityGroundTextured?cityPattern(g,1,.62):'#4a5d3a';
  g.fillRect(0,0,WORLD.w,WORLD.h);
  for(let i=0;i<9000;i++){const px=rnd(i,1)*WORLD.w,py=rnd(i,2)*WORLD.h;
    g.fillStyle=['#54683f','#425434','#5d7247','#3d4f31'][i%4];
    g.beginPath();g.ellipse(px,py,14+rnd(i,3)*30,8+rnd(i,4)*16,rnd(i,5)*3,0,7);g.fill()}
  for(let i=0;i<2600;i++){const px=rnd(i,6)*WORLD.w,py=rnd(i,7)*WORLD.h;
    g.strokeStyle='rgba(120,160,90,.5)';g.lineWidth=2;g.beginPath();
    g.moveTo(px,py);g.lineTo(px+(rnd(i,8)-.5)*8,py-7-rnd(i,9)*7);g.stroke()}
  const stoneArea=(clipFn)=>{g.save();clipFn();
    g.fillStyle=cityGroundTextured?cityPattern(g,0,.58):'#565a60';
    g.fillRect(0,0,WORLD.w,WORLD.h);
    for(let gy=0;!cityGroundTextured&&gy<WORLD.h;gy+=54)for(let gx=0;gx<WORLD.w;gx+=64){
      const jx=(rnd(gx,gy)-.5)*22,jy=(rnd(gy,gx)-.5)*18;
      g.fillStyle=['#60646c','#4e5258','#686c74','#585c62'][(gx+gy)%4];
      g.beginPath();g.ellipse(gx+32+jx,gy+27+jy,30+rnd(gx,gy+1)*10,
        23+rnd(gy,gx+1)*8,(rnd(gx+2,gy)-.5)*.5,0,7);g.fill();
      g.fillStyle='rgba(255,255,255,.07)';g.beginPath();
      g.ellipse(gx+24+jx,gy+18+jy,16,7,-.4,0,7);g.fill()}
    g.restore()};
  const wavyV=(cx,hw)=>{g.beginPath();for(let y=0;y<=WORLD.h;y+=64){const xx=cx-hw+Math.sin(y*.011)*26+(rnd(y,cx)-.5)*18;y===0?g.moveTo(xx,y):g.lineTo(xx,y)}for(let y=WORLD.h;y>=0;y-=64){const xx=cx+hw+Math.sin(y*.013+2)*26+(rnd(y,cx+9)-.5)*18;g.lineTo(xx,y)}g.closePath();g.clip()};
  const wavyH=(cy,hw)=>{g.beginPath();for(let xx=0;xx<=WORLD.w;xx+=64){const yy=cy-hw+Math.sin(xx*.011)*26+(rnd(xx,cy)-.5)*18;xx===0?g.moveTo(xx,yy):g.lineTo(xx,yy)}for(let xx=WORLD.w;xx>=0;xx-=64){const yy=cy+hw+Math.sin(xx*.013+2)*26+(rnd(xx,cy+9)-.5)*18;g.lineTo(xx,yy)}g.closePath();g.clip()};
  stoneArea(()=>wavyV(1024,128));
  stoneArea(()=>wavyH(1024,128));
  stoneArea(()=>{g.beginPath();g.ellipse(1024,1024,430,400,0,0,7);g.clip()});
  for(let i=0;i<700;i++){const vert=i%2===0,t=rnd(i,21)*(vert?WORLD.h:WORLD.w);
    const off=(rnd(i,22)<.5?-1:1)*(112+rnd(i,23)*46);
    const px=vert?1024+off:t,py=vert?t:1024+off;
    g.fillStyle='rgba(84,104,63,.26)';g.beginPath();
    g.ellipse(px,py,10+rnd(i,24)*20,6+rnd(i,25)*10,rnd(i,26)*3,0,7);g.fill()}
  /* feather every stone/grass boundary with soft grass rings */
  for(let i=0;i<6;i++){g.save();g.strokeStyle='rgba(74,93,58,'+(.20-i*.028)+')';
    g.lineWidth=46-i*6;g.beginPath();
    g.ellipse(1024,1024,430-i*8,400-i*8,0,0,7);g.stroke();g.restore()}
  for(let i=0;i<260;i++){const vert=i%2===0,t=rnd(i,31)*(vert?WORLD.h:WORLD.w);
    const off=(rnd(i,32)<.5?-1:1)*(118+rnd(i,33)*34);
    const px=vert?1024+off:t,py=vert?t:1024+off;
    g.fillStyle=i%3?'rgba(84,104,63,.13)':'rgba(150,145,130,.10)';
    g.beginPath();g.ellipse(px,py,34+rnd(i,34)*58,16+rnd(i,35)*26,rnd(i,36)*3,0,7);g.fill()}
  /* v303 feather road/plaza edges: grass tongues into stone and loose
     stones into grass along every boundary, no hard dentate line. */
  for(let i=0;i<1500;i++){
    const kind=i%3;let px,py;
    if(kind===0){const a=rnd(i,41)*Math.PI*2,rr=1+(rnd(i,42)-.5)*.14;
      px=1024+Math.cos(a)*430*rr;py=1024+Math.sin(a)*400*rr}
    else if(kind===1){px=1024+(rnd(i,43)<.5?-1:1)*(104+rnd(i,44)*62);py=rnd(i,45)*WORLD.h}
    else{px=rnd(i,46)*WORLD.w;py=1024+(rnd(i,47)<.5?-1:1)*(104+rnd(i,48)*62)}
    g.fillStyle=i%2?'rgba(84,104,63,.30)':'rgba(150,145,130,.26)';
    g.beginPath();g.ellipse(px,py,7+rnd(i,49)*20,4+rnd(i,50)*9,rnd(i,51)*3,0,7);g.fill()}
  for(const b of B){const gr=g.createRadialGradient(b.x,b.y+18,30,b.x,b.y+18,190);
    gr.addColorStop(0,'rgba(96,80,58,.38)');gr.addColorStop(.65,'rgba(96,80,58,.18)');
    gr.addColorStop(1,'rgba(96,80,58,0)');g.save();g.fillStyle=gr;
    g.translate(b.x,b.y+18);g.scale(1,.46);g.beginPath();
    g.arc(0,0,230,0,7);g.fill();g.restore();
    for(let i=0;i<60;i++){const px=b.x+(rnd(i,b.x)-.5)*360,py=b.y+18+(rnd(i,b.y)-.5)*150;
      g.fillStyle='rgba(140,120,90,.35)';g.beginPath();
      g.ellipse(px,py,5+rnd(i,3)*8,3+rnd(i,4)*4,0,0,7);g.fill()}}
  cityGroundCache=c;return c}
function drawCityEntity(cell,px,py,w,h,rot){
  x.save();x.translate(px,py);if(rot)x.rotate(rot);
  if(!plateReady(cityGroundAtlas)){ /* v268 present, never invisible/plate */
    x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.ellipse(6,3,w*.42,12,0,0,7);x.fill();
    x.fillStyle='#4b4f57';x.fillRect(-w/2,-h,w,h*.92);
    x.fillStyle='#5d626b';for(let i=0;i<6;i++)x.fillRect(-w/2+i*w/6,-h,w/12,h*.16);
    if(cell===6||cell===7){x.fillStyle='#241d18';x.beginPath();
      x.moveTo(-w*.18,0);x.lineTo(-w*.18,-h*.55);
      x.quadraticCurveTo(0,-h*.86,w*.18,-h*.55);x.lineTo(w*.18,0);x.closePath();x.fill()}
    if(cell===8){x.fillStyle='#3d6b74';x.beginPath();x.ellipse(0,-h*.18,w*.4,h*.2,0,0,7);x.fill()}
    if(cell===10){x.fillStyle='#ffd75e';x.fillRect(-9,-h,18,26)}
    x.restore();return}
  x.fillStyle='rgba(0,0,0,.28)';x.beginPath();
  x.ellipse(8,4,w*.42,14,0,0,7);x.fill();
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='low';
  x.drawImage(cityGroundAtlas,(cell%4)*384,Math.floor(cell/4)*384,384,384,
    -w/2,-h,w,h);x.restore()}
const _drawCity249=drawCity;
drawCity=function(cam){ /* v268 procedural ground always; no flat-plate fallback */
  if(!cityGroundCache||(!cityGroundTextured&&plateReady(cityGroundAtlas)))buildCityGround();
  x.fillStyle='#141d18';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
  /* v261 FPS: draw only the camera region of the cached ground */
  const gx0=Math.max(0,cam.x-cam.viewW/2-40),gy0=Math.max(0,cam.y-cam.viewH/2-40);
  const gx1=Math.min(WORLD.w,cam.x+cam.viewW/2+40),gy1=Math.min(WORLD.h,cam.y+cam.viewH/2+40);
  if(gx1>gx0&&gy1>gy0)x.drawImage(cityGroundCache,gx0,gy0,gx1-gx0,gy1-gy0,gx0,gy0,gx1-gx0,gy1-gy0);
  for(const g of GATES)drawGateGlow(g);
  if(near&&near.type!=='fountain'&&!hero.moving&&dist(hero.x,hero.y,near.b?near.b.x:near.g?near.g.x:FOUNTAIN.x,near.b?near.b.y:near.g?near.g.y:FOUNTAIN.y)<300){let p=[hero.x,hero.y+6];
    if(near.type==='entrance')p=[near.b.x,near.b.y+42];
    else if(near.type==='gate')p=[near.g.x,near.g.y+34];
    else if(near.type==='npc'){const n=npcs.find(v=>v.b===near.b);
      if(n)p=[n.x,n.y+6]}
    x.save();x.setLineDash([10,7]);x.strokeStyle='rgba(20,12,0,.85)';x.lineWidth=6;
    x.beginPath();x.ellipse(p[0],p[1],34+Math.sin(T*5)*3,10+Math.sin(T*5),0,0,7);x.stroke();
    x.strokeStyle='#ffd75e';x.lineWidth=3.4;x.beginPath();
    x.ellipse(p[0],p[1],34+Math.sin(T*5)*3,10+Math.sin(T*5),0,0,7);x.stroke();x.restore()}
  const ents=[];
  /* wall segments + corner towers along the locked polygon, y-sorted */
  for(let i=0;i<WALL_POLY.length;i++){
    const a=WALL_POLY[i],b=WALL_POLY[(i+1)%WALL_POLY.length];
    const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
    /* leave gaps at the four gates */
    if(GATES.some(g=>Math.hypot(g.x-mx,g.y-my)<260))continue;
    const segs=Math.max(1,Math.round(len/220));
    for(let k=0;k<segs;k++){const t=(k+.5)/segs,sx=a[0]+(b[0]-a[0])*t,sy=a[1]+(b[1]-a[1])*t;
      ents.push({y:sy+30,x:sx,f:()=>drawCityEntity(4,sx,sy+30,len/segs+10,92,ang)})}}
  for(const v of WALL_POLY)
    ents.push({y:v[1]+34,x:v[0],f:()=>drawCityEntity(5,v[0],v[1]+34,118,146,0)});
  for(const g of GATES){
    const side=g.id==='west'||g.id==='east';
    ents.push({y:g.y+40,x:g.x,
      f:()=>drawCityEntity(side?7:6,g.x,g.y+40,side?142:176,side?150:160,0)})}
  ents.push({y:FOUNTAIN.y+120,x:FOUNTAIN.x,f:()=>{
    drawCityEntity(8,FOUNTAIN.x,FOUNTAIN.y+112,300,274,0);drawFountain()}});
  ents.push({y:1420,x:1520,f:()=>drawCityEntity(9,1520,1420,168,168,0)});
  for(const lp of [[860,700],[1188,700],[860,1300],[1188,1300],[700,1030],[1348,1030]])
    ents.push({y:lp[1],x:lp[0],f:()=>drawCityEntity(10,lp[0],lp[1],54,128,0)});
  for(const b of B){
    ents.push({y:b.y,x:b.x,
      f:()=>drawBuilding(b,near&&near.type==='entrance'&&near.b===b)});
    /* v261: building body entity was missing in v249 city (invisible alchemy) */
    ents.push({y:b.y+72,x:b.x,
      f:()=>drawBuildingFront(b,cityPhoto,WORLD.w,WORLD.h)})}
  for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
  for(const c of CATS)ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
  for(const rp of remotePlayers.values())
    ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
  ents.push({y:hero.y,x:hero.x,f:()=>{ /* ring glued to feet, depth-sorted */
drawHeroRing();drawHero(heroAlpha)}});
  ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
  ents.push(...envDepthEntities(cam)); /* v289 */
  ents.sort((a,b)=>a.y-b.y);
  const vy0=cam.y-cam.viewH/2-360,vy1=cam.y+cam.viewH/2+260;
  const vx0=cam.x-cam.viewW/2-360,vx1=cam.x+cam.viewW/2+360;
  for(const e of ents)
    if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)e.f();
  for(const b of B)if(near&&near.type==='entrance'&&near.b===b)
    label(b.x,b.y-196,b.icon+' '+b.name,b.acc)};
