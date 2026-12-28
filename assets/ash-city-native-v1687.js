/* v1687 Ash City remaining live v1686 faults fixed at root, isolated
   by quantitative ground-plate analysis before patching:
   (1) bright green/green-yellow tiles on grey paving = green-cast
   paving stones baked into ground.webp that v1686's pale-green-only
   pass missed (193249 px corrected inside stone-neighbourhood paving;
   plaza green-cast 2.77% of paving, chartreuse 4049 px, decoded).
   Hue-corrected to warm stone preserving luminance/texture/joints;
   grass fields excluded by the paving mask (grass green 26.2%->24.8% (path-edge stones only)
   in the sample field, path stones only). After (decoded webp): plaza green-cast
   0.085%, chartreuse 130 px, smooth cream 2763->852 px.
   (2) cream/beige blurry blobs foreground + pale ovals near NPCs in
   day = lamp glow (light_sharp, cream radial, 'lighter') drawn at
   alpha .16 even in full day, clipped at the view bottom edge; plus
   two smooth cream smears baked into ground.webp (1218px at
   2891,673 and 707px at 1452,1334) texture-cloned from clean paving.
   Lamp alpha now .02 in day, .66 at night (exact previous night
   value). NPC pale oval checked: contact shadow rgba(0,0,0,.34)
   ellipse in drawNpc path is dark and wanted, kept. Kai clipped at
   bottom-right is normal viewport clipping (ring below view), no
   culling bug, unchanged. Entry/buttons/FPS/single-loop untouched.
/* v1686 Ash City three live v1685 faults fixed at root, isolated by
   composite + time-series simulation before patching:
   (1) small light-green rectangles on paving were pale-green paving
   stones baked into ground.webp (context filter: pale green whose
   71px neighbourhood is stone, not grass; recolored to warm stone at
   same luminance, grass fields untouched; sway tufts were not it).
   (2) dark clipped mass + faint ring at top edge = an NPC (Sena, feet
   just below view top) drawn with no viewport culling: only robe
   sliver + ground ring visible, label offscreen. Dynamic bodies now
   skip drawing while less than half the body is below the view top.
   (3) Amon label-present/body-gone flicker class: city NPC homes for
   stable/pvp/smith sit NORTH of their building depth, so the building
   piece drawn after them covered 62-100% of the body over a simulated
   90s (guard/clinic intermittent on north waypoint); Amon's rest point
   sat over the dark tower base. npcState now clamps city NPC feet
   south of their building depth (body always in front of its own
   building, label and body together), and Amon's home moves east of
   the tower onto the bright path. Entry/buttons/FPS/single-loop and
   every other system untouched.
   v1686 Ash City (شهر خاکستر) — the same Ash City, separated from the
   separate engine/frame and fully combined into the main game. No iframe,
   no engine bundle, no ready/painted gate: the city pieces live in
   assets/ash-city/ and are drawn by the main game's own canvas, depth
   pass, hero, NPCs, collision, interaction, HUD and save. Building
   names, NPCs, services, gates and identity are exactly the previous
   Ash City; only the presentation layer is now native. */
(function(){
'use strict';
const SX=WORLD.w/4096, SY=WORLD.h/2304;
const px=v=>v*SX, py=v=>v*SY;
/* entity, x, y, baseY(depth) — same layout as the built Ash City */
const ENT=[
 ['ench',1390,30,770],['gate_n',1750,80,460],['alch',990,100,620],
 ['temple',2250,250,670],['guard',2750,60,760],['market',3230,380,780],
 ['guild',590,400,870],['fountain',1850,720,1080],['gate_w',160,740,1140],
 ['gate_e',3670,710,1130],['bridge',2630,850,1170],['inn',330,970,1410],
 ['clinic',1230,990,1390],['pvp',3250,900,1400],['stable',2110,1020,1700],
 ['smith',770,1310,1790],['wall_sw',0,1280,2304],['wall_se',2048,1280,2304],
 ['gate_s',1690,1680,2304]];
/* building id -> door, footprint rect (same Ash City doors/footprints) */
const DOOR={
 smith:[1010,1670,800,1450,380,210],alch:[1220,590,1040,420,400,180],
 inn:[590,1330,360,1120,380,200],guild:[890,840,620,620,520,220],
 market:[3450,730,3260,560,380,170],temple:[2480,640,2280,470,400,180],
 clinic:[1450,1320,1260,1140,420,180],stable:[2270,1510,2140,1240,620,260],
 pvp:[3490,1260,3280,1080,600,200],guard:[2910,670,2780,470,460,210],
 ench:[1510,730,1410,560,200,190]};
const LAMPS=[[1960,560],[2140,560],[1960,820],[2140,820],[1840,1080],
 [2260,1080],[1960,1400],[2140,1400],[1960,1720],[2140,1720],[900,1040],
 [1500,1040],[2600,1040],[3200,1040],[1100,1500],[3000,1500]];
const imgs={};
function img(name){if(!imgs[name]){const im=new Image();
 im.src='assets/ash-city/'+name+(name==='light_sharp'||name==='light_pool'||
 ['bird','butterfly','smoke','leaf','ripple','door_glow','petal','grass',
 'flower',].includes(name)?'.png':'.webp');
 if(typeof plateReady==='function')plateReady(im);imgs[name]=im}return imgs[name]}
ENT.forEach(e=>img(e[0]));['bird','butterfly','petal','leaf','grass','flower',
 'light_sharp','door_glow','smoke','ripple'].forEach(img);
/* ground plate = the same Ash City ground, now a main-game asset */
try{cityPhoto.src='assets/ash-city/ground.webp';
 if(typeof plateReady==='function')plateReady(cityPhoto)}catch(e){}
/* remap the main game's city data onto the Ash City layout */
const entById={};ENT.forEach(e=>entById[e[0]]=e);
for(const b of B){const d=DOOR[b.id],e=entById[b.id];if(!d||!e)continue;
 b.x=px(d[0]);b.y=py(e[3]);b.fp=[px(d[2]),px(d[2]+d[4]),py(d[3])];
 b.npcAt=[px(d[0]+128),py(d[1]+92)];b.door1681=[px(d[0]),py(d[1])]}
FOUNTAIN.x=px(2050);FOUNTAIN.y=py(900);FOUNTAIN.r=95;
const GATE1681={north:[2048,380],south:[2048,2020],west:[400,1040],east:[3800,1040]};
for(const g of GATES){const p=GATE1681[g.id];if(p){g.x=px(p[0]);g.y=py(p[1])}}
for(const n of npcs)if(n.scene==='city'&&n.b&&DOOR[n.b.id]){
 n.home=n.b.npcAt[0];n.homeY=n.b.npcAt[1];n.x=n.home;n.y=n.homeY;n.range=42}
/* v1686 Amon clear of the dark ench tower base: home east of the tower
   (x 695-815) on the bright path, whole wander route in the open */
for(const n of npcs)if(n.scene==='city'&&n.b&&n.b.id==='ench'){
 n.home=868;n.homeY=738;n.x=n.home;n.y=n.homeY}
/* v1686 NPC depth root: stable/pvp/smith homes are north of their
   building depth (Mira/Kai/Bram bodies 62-100% covered by the building
   piece drawn after them, label flickering alone; guard/clinic on the
   north waypoint). Clamp city NPC feet south of their own building
   depth whenever the body overlaps that building's x-span, so body
   and label always paint in front of the building base. */
const _npcDepth1686={};
for(const b of B){const e=entById[b.id];if(e)_npcDepth1686[b.id]=
 {depth:py(e[3])+14,x0:px(e[1])-40,x1:px(e[1])+({ench:240,alch:480,temple:460,guard:540,market:420,guild:570,inn:420,clinic:480,pvp:640,stable:740,smith:400}[b.id]||480)*SX+40}}
const _npcState1686=npcState;
npcState=function(n){const st=_npcState1686(n);
 if(n&&n.scene==='city'&&n.b&&_npcDepth1686[n.b.id]){
  const d=_npcDepth1686[n.b.id];
  if(st.x>d.x0&&st.x<d.x1&&st.y<d.depth)st.y=d.depth}
 return st};
for(const c of CATS)if(c.scene==='city'){c.home=[FOUNTAIN.x,FOUNTAIN.y+150];
 c.box=[FOUNTAIN.x-260,FOUNTAIN.x+260,FOUNTAIN.y+90,FOUNTAIN.y+260];
 c.x=c.home[0]+(c.a-2)*70;c.y=c.home[1];c.tx=c.x;c.ty=c.y}
window.__worldProps1393=[]; /* old-layout props never paint over Ash City */
const prevEntranceX=entranceX,prevEntranceY=window.entranceY;
entranceX=function(b){return b&&b.door1681?b.door1681[0]:prevEntranceX(b)};
window.entranceY=function(b){return b&&b.door1681?b.door1681[1]+14:
 (prevEntranceY?prevEntranceY(b):b.y+34)};
window.__cityBody993=function(){return null};
const FOOT=Object.values(DOOR).map(d=>[px(d[2]),px(d[2]+d[4]),py(d[3]),py(d[3]+d[5]),px(d[0])]);
const prevSolid=solidAt;
solidAt=function(x0,y0){
 if(scene!=='city')return prevSolid(x0,y0);
 if(x0<64||x0>WORLD.w-64||y0<70||y0>WORLD.h-56)return true;
 for(const f of FOOT){
  if(x0>f[0]&&x0<f[1]&&y0>f[2]&&y0<f[3]){
   if(Math.abs(x0-f[4])<46&&y0>f[3]-58)return false; /* door lane open */
   return true}}
 const fx=(x0-FOUNTAIN.x)/105,fy=(y0-(FOUNTAIN.y+40))/72;
 if(fx*fx+fy*fy<1)return true;
 for(const g of GATES){const dx=x0-g.x,dy=y0-g.y;if(dx*dx+dy*dy<1600)return true}
 for(const n of placeNpcs()){const dx=x0-n.x,dy=y0-n.y;if(dx*dx+dy*dy<576)return true}
 return false};
if(scene==='city'&&solidAt(hero.x,hero.y)){hero.x=FOUNTAIN.x;hero.y=FOUNTAIN.y+190}
function hour1681(){return ((Date.now()/1000)%1800)/1800*24}
window.__gameHour1681=hour1681;
function nightAmt(h){return h>=19.5||h<5?1:(h>18? (h-18)/1.5:(h<6.5?(6.5-h)/1.5:0))}
/* v1686 root of live v1683 green rectangles + translucent blobs:
   sway points were seeded random over the whole map (54 of 78 landed
   on stone paths/plaza/water, only 24 on grass) and every third was
   a flat alpha-150 blob disc with no trunk. Sway now only
   grass/flower tufts on ground-verified green spots (mean colour
   sampled from ground.webp), blob sprite deleted, tufts smaller. */
const swayPts=[[3799,305,0],[2836,1229,1],[760,1733,0],[530,247,1],[2338,708,0],[1206,231,0],[3850,390,0],[656,375,1],[3131,214,1],[604,1536,1],[1933,345,1],[724,977,1],[382,631,1]].map(p=>[px(p[0]),py(p[1]),p[0]%6.28,p[2]]);
/* v1682 FPS: static city pieces are pre-scaled once to their exact world
   draw size and culled before any per-frame list is built; no closures
   for buildings/grass, no detail removed. */
const ENT1682=ENT.map(e=>({kind:0,name:e[0],x:px(e[1]),y:py(e[2]),depth:py(e[3]),img:img(e[0]),scaled:null,w:0,h:0}));
const SWAY1682=swayPts.map(p=>({kind:1,x:p[0],y:p[1],depth:p[1],phase:p[2],img:img(p[3]===0?'grass':'flower'),scaled:null,w:0,h:0}));
const LAMPS1682=LAMPS.map(l=>[px(l[0]),py(l[1])]);
function scaled1682(r,w,h){
 if(r.scaled)return r.scaled;
 const im=r.img;if(!im.complete||!im.naturalWidth)return null;
 try{const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  r.scaled=c;r.w=c.width;r.h=c.height;return c}catch(e){return im}}
let clockMin1682=-1,clockTxt1682='',clockW1682=0;
const STATIC1682=[...ENT1682,...SWAY1682].sort((a,b)=>a.depth-b.depth);
const ents1682=[],dyn1682=[];
drawCity=function(cam){
 if(typeof plateReady==='function'&&plateReady(cityPhoto))
  drawPlateView(cityPhoto,cam,WORLD.w,WORLD.h,'#241a38');
 else{x.fillStyle='#3a2a52';x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
 const h=hour1681(),night=nightAmt(h);
 const vy0=cam.y-cam.viewH/2-340,vy1=cam.y+cam.viewH/2+240;
 const vx0=cam.x-cam.viewW/2-340,vx1=cam.x+cam.viewW/2+340;
 ents1682.length=0;dyn1682.length=0;
 for(const r of STATIC1682)
  if(r.depth>vy0&&r.depth<vy1&&r.x>vx0-(r.kind===0?600:60)&&r.x<vx1)ents1682.push(r);
 /* v1686 top-edge sliver root: a dynamic body whose feet are less
    than half a body below the view top reads as a dark clipped mass
    with a ground ring and no label; skip it until half the body is
    in view (body, ring and label appear together) */
 const _top1686=cam.y-cam.viewH/2;
 for(const n of placeNpcs())if(n.y>_top1686+56)
  dyn1682.push({kind:2,x:n.x,depth:n.y,n});
 for(const c of CATS)if(c.scene==='city'&&c.y>_top1686+36)
  dyn1682.push({kind:3,x:c.x,depth:c.y,c});
 for(const rp of remotePlayers.values())if(rp.scene==='city'&&rp.y>_top1686+56)
  dyn1682.push({kind:4,x:rp.x,depth:rp.y,rp});
 dyn1682.push({kind:5,x:hero.x,depth:hero.y});
 dyn1682.push({kind:6,x:hero.x,depth:(compPos?compPos.y:hero.y+16)});
 dyn1682.sort((a,b)=>(a.depth-b.depth)||((a.kind===5?1:0)-(b.kind===5?1:0)));
 /* merge pre-sorted static city with the few dynamic bodies, no full sort */
 {let si=0,di=0;const merged=[];
  while(si<ents1682.length||di<dyn1682.length){
   if(di>=dyn1682.length||(si<ents1682.length&&ents1682[si].depth<=dyn1682[di].depth))
    merged.push(ents1682[si++]);else merged.push(dyn1682[di++])}
  ents1682.length=0;for(const r of merged)ents1682.push(r)}
 for(const r of ents1682){
  if(r.kind===0){const im=r.img;
   if(im.complete&&im.naturalWidth){
    const w=im.naturalWidth*SX,hh=im.naturalHeight*SY;
    x.drawImage(scaled1682(r,w,hh)||im,r.x,r.y,w,hh)}}
  else if(r.kind===1){const im=r.img;
   if(im.complete&&im.naturalWidth){
    const sw=Math.sin(T*1.6+r.phase)*2,w=im.naturalWidth*.34,hh=im.naturalHeight*.34;
    x.drawImage(scaled1682(r,w,hh)||im,r.x-w/2+sw,r.y-hh,w,hh)}}
  else if(r.kind===2)drawNpc(r.n);
  else if(r.kind===3)drawCat(r.c);
  else if(r.kind===4)drawRemotePlayer(r.rp);
  else if(r.kind===5){drawHeroRing();drawHero(heroAlpha)}
  else drawCompanion()}
 /* living overlays: lamp light, fountain spray, petals, birds */
 const glow=img('light_sharp');
 if(glow.complete&&glow.naturalWidth){x.save();
  x.globalCompositeOperation='lighter';
  const glowS=scaled1682({img:glow,scaled:glow.__s1682||null},140,140);
  if(glowS)glow.__s1682=glowS;
  for(const l of LAMPS1682){
   if(l[0]<vx0||l[0]>vx1||l[1]<vy0||l[1]>vy1)continue;
   x.globalAlpha=.02+night*.64+Math.sin(T*7+l[0])*.03*night; /* v1687 lamps off in day: cream glow blobs foreground/NPC ovals; night .66 unchanged */
   x.drawImage(glowS||glow,l[0]-70,l[1]-70,140,140)}
  x.restore()}
 x.save();x.fillStyle='rgba(170,220,255,.8)';x.beginPath();
 for(let i=0;i<14;i++){const q=(T*.7+i/14)%1;
  const ax=FOUNTAIN.x+Math.sin(i*2.4)*46*q,ay=FOUNTAIN.y-30-q*54+q*q*70;
  x.moveTo(ax+2.4,ay);x.arc(ax,ay,2.4,0,7)}
 x.fill();x.restore();
 const petal=img('petal'),bird=img('bird'),bfly=img('butterfly');
 if(petal.complete&&petal.naturalWidth)for(let i=0;i<10;i++){
  const q=(T*.03+i/10)%1,ex=cam.x-cam.viewW/2+q*cam.viewW,
   ey=cam.y-cam.viewH/2+((i*173)%Math.max(200,cam.viewH-120))+Math.sin(T+i)*16;
  x.save();x.globalAlpha=.85;x.translate(ex,ey);x.rotate(T+i);
  x.drawImage(petal,-9,-9,18,18);x.restore()}
 if(bird.complete&&bird.naturalWidth)for(let i=0;i<3;i++){
  const q=(T*.016+i/3)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+160)-80,
   ey=cam.y-cam.viewH/2+70+i*46+Math.sin(T*2+i)*8;
  x.drawImage(bird,ex,ey,34,24)}
 if(bfly.complete&&bfly.naturalWidth)for(let i=0;i<4;i++){
  const ex=FOUNTAIN.x+Math.sin(T*.6+i*1.7)*260,
   ey=FOUNTAIN.y+Math.cos(T*.8+i*2.1)*150+40+Math.sin(T*6+i)*5;
  x.drawImage(bfly,ex,ey,20,16)}
 if(night>0){x.save();x.fillStyle='rgba(16,12,52,'+(night*.42)+')';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);x.restore()}
 for(const g of GATES)drawGateGlow(g);
 if(near&&near.type==='entrance')
  label(entranceX(near.b),entranceY(near.b)+16,near.b.icon+' '+near.b.name,near.b.acc,20,true);
 if(near&&near.type==='gate')label(near.g.x,near.g.y-120,near.g.label,'#ffd75e',19,true);
 /* small Ash City clock, screen space; text measured once per minute */
 x.save();x.setTransform(DPR,0,0,DPR,0,0);
 const hh=Math.floor(h),mm=Math.floor((h-hh)*60),minKey=hh*60+mm;
 x.font='800 13px Vazirmatn,Tahoma';
 if(minKey!==clockMin1682){clockMin1682=minKey;
  const fa2=n=>String(n).padStart(2,'0').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
  clockTxt1682='🕐 '+fa2(hh)+':'+fa2(mm);
  clockW1682=x.measureText(clockTxt1682).width+22}
 const tw=clockW1682;
 x.fillStyle='rgba(20,14,38,.78)';x.beginPath();
 if(x.roundRect)x.roundRect(W/2-tw/2,8,tw,24,12);else x.rect(W/2-tw/2,8,tw,24);
 x.fill();x.strokeStyle='rgba(217,168,78,.8)';x.stroke();
 x.fillStyle='#ffe9b8';x.textAlign='center';x.textBaseline='middle';
 x.fillText(clockTxt1682,W/2,20);x.restore();
};
window.__ashCityNative1687={name:'Ash City',fa:'شهر خاکستر',native:true,
 iframe:false,engine:false,buildings:11,entities:ENT.length,
 pieces:Object.keys(imgs).length};
})();
