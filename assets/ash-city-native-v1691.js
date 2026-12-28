/* v1691 Ash City frame-cost root fix (v1690 live: city FPS 5-8,
   interior 87; profiled: 127 drawImage/frame, 3.28M world-units2
   dest area = ~6.3x backing overdraw, 11 NPC drawn unculled,
   ~30 nature shadow path-fills, solidAt 90x/frame each rebuilding
   placeNpcs()). Fix: view-clipped piece blits (visible pixels
   only), NPC/cat/overlay view culling, shadow sprite, cached NPC
   list in solidAt, duplicate gate label removed, occluder fade
   only near a piece base (hero no longer shows through roofs/
   wall), water/lamp/turret/gate opaque rectangles masked.
   v1690 Ash City live-fault root fix (v1689 live check: badge
   v1688, FPS 5, opaque rectangle pieces, hero walked on river).
   v1689 Ash City built from scratch exactly like Eron's reference
   photo: every building/door/roof, round stone wall with purple
   turrets, four open gates in the wall with own cobbled roads,
   central crystal fountain, river+waterfalls+small bridge, grass,
   flowers, trees, lamps - same colours, same layout. Pieces are
   separate entities with depth/collision/animation extracted and
   produced from the reference; the whole photo is NOT pasted (the
   ground is built from its grass/cobble/water textures in the exact
   plan). v1688 city pieces discarded. Entry/buttons/audio kept. */
(function(){
'use strict';
const K=4/3; /* reference 1920x1440 -> world 2560x1920 */
WORLD.w=2560;WORLD.h=1920;WORLD.wall=90;
const X=v=>v*K;
/* image-coord building data: center, base, door, half-width */
const BLD={
 guild:{c:450,base:545,door:[505,500],hw:185,box:[270,240,628,545]},
 pvp:{c:740,base:385,door:[760,360],hw:135,box:[600,135,880,385]},
 ench:{c:1120,base:500,door:[1140,470],hw:88,box:[1030,60,1210,500]},
 temple:{c:1350,base:400,door:[1360,360],hw:128,box:[1215,150,1480,400]},
 clinic:{c:1540,base:550,door:[1485,525],hw:102,box:[1430,330,1640,550]},
 guard:{c:1670,base:825,door:[1665,800],hw:68,box:[1595,630,1740,825]},
 market:{c:1370,base:1010,door:[1320,975],hw:138,box:[1245,790,1502,1007]},
 stable:{c:565,base:1175,door:[565,1120],hw:198,box:[375,890,757,1167]},
 inn:{c:675,base:905,door:[615,870],hw:132,box:[552,615,797,897]},
 alch:{c:380,base:810,door:[430,785],hw:92,box:[298,578,468,802]},
 smith:{c:310,base:970,door:[360,940],hw:92,box:[215,725,405,970]}};
const GATEP={north:[960,175],south:[960,1185],west:[140,600],east:[1790,575]};
const RIVER=[[1470,360],[1410,460],[1340,570],[1395,675],[1290,775],[1180,855]];
const WALLBOX=[[1499,673,1871,1173],[914,1067,1636,1336],[283,1067,1005,1336],[48,673,420,1173],[48,236,420,736],[283,73,1005,342],[914,73,1636,342],[1499,236,1871,736]];
const imgs={};
function img(name){if(!imgs[name]){const im=new Image();
 im.src='assets/ash-city/'+name;if(typeof plateReady==='function')plateReady(im);
 imgs[name]=im}return imgs[name]}
const BIDS=Object.keys(BLD);
for(const id of BIDS)img('exact-'+id+'.webp');
for(let i=0;i<8;i++)img('exact-wall'+i+'.webp');
for(const p of['fountain','gate_n','gate_s','gate_w','gate_e','bridge','turret',
 'tree_purple','tree_green','bush','lamp','rock'])
 img('exact-'+p+'.webp');
['ground-day.webp','ground-night.webp','light_sharp.png','door_glow.png',
 'sprite-smoke.png','sprite-spark.png','sheet-butterfly-8f.png',
 'sprite-bird.png','sprite-leaf.png','sheet-water-8f.webp'].forEach(img);
for(const b of B){const d=BLD[b.id];if(!d)continue;
 b.x=X(d.door[0]);b.y=X(d.base);b.door1689=[X(d.door[0]),X(d.door[1])];
 b.fp=[X(d.c-d.hw),X(d.c+d.hw),X(d.base-150)];
 b.npcAt=[X(d.door[0]+95),X(d.base+55)]}
FOUNTAIN.x=X(960);FOUNTAIN.y=X(640);FOUNTAIN.r=X(150);
for(const g of GATES){const p=GATEP[g.id];if(p){g.x=X(p[0]);g.y=X(p[1])}}
for(const n of npcs)if(n.scene==='city'&&n.b&&BLD[n.b.id]){
 n.home=n.b.npcAt[0];n.homeY=n.b.npcAt[1];n.x=n.home;n.y=n.homeY;n.range=36}
const _npcState1689=npcState;
npcState=function(n){const st=_npcState1689(n);
 if(n&&n.scene==='city'&&n.b&&BLD[n.b.id]){const d=BLD[n.b.id];
  if(st.x>X(d.c-d.hw)-24&&st.x<X(d.c+d.hw)+24&&st.y<X(d.base+14))st.y=X(d.base+14)}
 return st};
for(const c of CATS)if(c.scene==='city'){c.home=[X(960),X(820)];
 c.box=[X(800),X(1240),X(800),X(900)];c.x=c.home[0]+(c.a-2)*70;c.y=c.home[1];
 c.tx=c.x;c.ty=c.y}
window.__worldProps1393=[];
const prevEntranceX=entranceX,prevEntranceY=window.entranceY;
entranceX=function(b){return b&&b.door1689?b.door1689[0]:prevEntranceX(b)};
window.entranceY=function(b){return b&&b.door1689?b.door1689[1]+14:
 (prevEntranceY?prevEntranceY(b):b.y+34)};
window.__cityBody993=function(){return null};
function segDist(px,py,a,b){const vx=b[0]-a[0],vy=b[1]-a[1];
 const t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy)));
 return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t))}
const prevSolid=solidAt;
solidAt=function(x0,y0){
 if(scene!=='city')return prevSolid(x0,y0);
 const px=x0/K,py=y0/K;
 /* round perimeter wall: solid band, gate corridors open */
 const ell=((px-960)/905)**2+((py-705)/625)**2;
 const inGate=(Math.abs(px-960)<58&&(py<235||py>1085))||
  (Math.abs(py-600)<58&&px<225)||(Math.abs(py-575)<58&&px>1695);
 if(!inGate&&ell>0.90)return true;
 if(ell>1.16)return true;
 for(const id of BIDS){const d=BLD[id];
  if(px>d.c-d.hw&&px<d.c+d.hw&&py>d.base-165&&py<d.base+4){
   if(Math.abs(px-d.door[0])<40&&py>d.base-62)return false;
   return true}}
 const fx=(px-960)/150,fy=(py-655)/105;
 if(fx*fx+fy*fy<1)return true;
 const onBridge=((px-1330)/88)**2+((py-718)/46)**2<1||
  (px>1248&&px<1442&&Math.abs(py-590)<40); /* v1690 bridge deck +
  east culvert road only; blanket |py-590| band let hero walk the
  whole river row */
 if(!onBridge)for(let i=0;i<RIVER.length-1;i++)
  if(segDist(px,py,RIVER[i],RIVER[i+1])<44)return true;
 const _now1691=Date.now();
 if(!solidAt._npc1691||_now1691-solidAt._npcAt1691>120){
  solidAt._npc1691=placeNpcs();solidAt._npcAt1691=_now1691}
 for(const n of solidAt._npc1691){const dx=x0-n.x,dy=y0-n.y;
  if(dx*dx+dy*dy<576)return true}
 return false};
if(scene==='city'&&solidAt(hero.x,hero.y)){hero.x=X(960);hero.y=X(850)}
function hour1689(){return ((Date.now()/1000)%1800)/1800*24}
window.__gameHour1681=hour1689;
function nightAmt(h){return h>=19.5||h<5?1:(h>18?(h-18)/1.5:(h<6.5?(6.5-h)/1.5:0))}
/* nature/props at reference-like spots, clear of roads/buildings */
function clearSpot(px,py){
 if(Math.abs(px-960)<105||Math.abs(py-600)<100)return false;
 if(Math.hypot(px-960,py-640)<330)return false;
 for(const id of BIDS){const d=BLD[id];
  if(Math.abs(px-d.c)<d.hw+55&&py>d.base-330&&py<d.base+70)return false}
 for(let i=0;i<RIVER.length-1;i++)
  if(segDist(px,py,RIVER[i],RIVER[i+1])<105)return false;
 const ell=((px-960)/905)**2+((py-705)/625)**2;
 return ell<0.86}
let seed=1689;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
const NATURE=[];
for(let i=0;i<1200&&NATURE.length<170;i++){
 const px=140+rnd()*1640,py=150+rnd()*1140;
 if(!clearSpot(px,py))continue;
 const k=rnd();
 NATURE.push({kind:k<.30?'tree_purple':k<.52?'tree_green':k<.78?'bush':'rock',
  x:px,y:py,w:k<.52?95+rnd()*45:55+rnd()*35,ph:rnd()*6.28})}
const LAMPS=[[660,575],[760,540],[1240,555],[1300,655],[1030,815],[900,835],
 [700,655],[560,635],[1480,775],[1560,875],[1230,995],[1050,655],[820,655],
 [1450,445],[760,445],[860,470],[1080,470],[700,760],[1220,760]];
const PROPS_AT=[]; /* v1690 bench/barrel/cart crops were wrong pieces
 (lamp base / market-stall corner, opaque rectangles at every door);
 removed until real separate props are extracted */
/* v1690 FPS root: every wall sector/gate/building/tree was resampled
 from its full webp every frame, unculled. Pieces are prescaled once
 per size bucket and blitted; off-view pieces are skipped; a piece
 hiding the hero fades so body+label never split. */
const _scaled1690=new Map();let _view1690=null;
function scaled1690(name,im,dw,dh){
 const bw=Math.max(8,Math.round(dw/16)*16),bh=Math.max(8,Math.round(dh/16)*16);
 const key=name+'|'+bw+'x'+bh;let c=_scaled1690.get(key);
 if(!c){c=document.createElement('canvas');c.width=bw;c.height=bh;
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;
  g.imageSmoothingQuality='high';g.drawImage(im,0,0,bw,bh);
  if(_scaled1690.size>220)_scaled1690.clear();
  _scaled1690.set(key,c)}
 return c}
function blit1690(name,im,dx,dy,dw,dh,depthY){
 if(_view1690&&(dx+dw<_view1690[0]||dx>_view1690[1]||
  dy+dh<_view1690[2]||dy>_view1690[3]))return;
 /* v1691 fade only when the hero is just behind the piece base
    (doorway/wall foot); a hero far north of a roof/wall stays
    occluded instead of showing through it */
 const fade=hero&&depthY>hero.y+12&&depthY-hero.y<210&&
  hero.x>dx&&hero.x<dx+dw&&hero.y>dy&&hero.y<dy+dh;
 const c=scaled1690(name,im,dw,dh);
 if(fade){x.save();x.globalAlpha=0.45}
 if(_view1690&&(dx<_view1690[0]||dy<_view1690[2]||
   dx+dw>_view1690[1]||dy+dh>_view1690[3])){
  /* v1691 raster only the visible part: wall/building dest rects
     are 2-3x the view, the off-view part was still blended */
  const cx0=Math.max(dx,_view1690[0]),cy0=Math.max(dy,_view1690[2]);
  const cx1=Math.min(dx+dw,_view1690[1]),cy1=Math.min(dy+dh,_view1690[3]);
  if(cx1>cx0&&cy1>cy0)
   x.drawImage(c,(cx0-dx)/dw*c.width,(cy0-dy)/dh*c.height,
    (cx1-cx0)/dw*c.width,(cy1-cy0)/dh*c.height,cx0,cy0,cx1-cx0,cy1-cy0);
 }else x.drawImage(c,dx,dy,dw,dh);
 if(fade)x.restore()}
let _shadow1691=null;
function shadowSprite1691(){if(_shadow1691)return _shadow1691;
 const c=document.createElement('canvas');c.width=96;c.height=24;
 const g=c.getContext('2d');const gr=g.createRadialGradient(48,12,2,48,12,46);
 gr.addColorStop(0,'rgba(20,30,16,.34)');gr.addColorStop(1,'rgba(20,30,16,0)');
 g.fillStyle=gr;g.save();g.translate(48,12);g.scale(1,.25);
 g.beginPath();g.arc(0,0,46,0,7);g.fill();g.restore();
 return _shadow1691=c}
function drawBox(name,box){
 const im=img(name);if(!im.complete||!im.naturalWidth)return;
 blit1690(name,im,X(box[0]),X(box[1]),X(box[2]-box[0]),X(box[3]-box[1]),X(box[3]))}
function drawPiece(name,cx,baseY,w){
 const im=img(name);if(!im.complete||!im.naturalWidth)return;
 const h=w*im.naturalHeight/im.naturalWidth;
 blit1690(name,im,X(cx-w/2),X(baseY)-h,X(w),h,X(baseY))}
/* audio kept from healthy city stage */
const AU={};let auStarted=false;
function au(name,loop,vol){if(!AU[name]){const a=new Audio('assets/ash-city/audio/'+name);
 a.loop=!!loop;a.volume=vol||0;a.preload='auto';AU[name]=a}return AU[name]}
function startAudio(){if(auStarted||!S.sound)return;auStarted=true;
 for(const n of['01_music_day.ogg','02_music_night.ogg','03_ambient_birds_wind.ogg',
  '04_river.ogg','05_fire.ogg','12_market.ogg','13_stable.ogg','16_fountain.ogg',
  '17_enchanter_crystal.ogg'])au(n,true,0).play().catch(()=>{})}
addEventListener('pointerdown',startAudio,{passive:true});
addEventListener('keydown',startAudio);
function doorSound(id,open){if(!S.sound)return;
 const iron=id==='smith'||id==='guard'||id==='pvp';
 const a=au((iron?'08_door_iron_':'06_door_wood_')+(open?'open':'close')+'.ogg',false,.8);
 a.currentTime=0;a.play().catch(()=>{})}
const prevInteract=interact;
interact=function(){const n=(typeof findNear==='function')?findNear():near;
 if(n&&n.type==='entrance'&&scene==='city'){doorSound(n.b.id,true);
  setTimeout(()=>doorSound(n.b.id,false),900)}
 else if(S.sound){const a=au('15_ui_click.ogg',false,.5);a.currentTime=0;
  a.play().catch(()=>{})}
 return prevInteract()};
let openDoorId=null,clockMin=-1,clockTxt='',clockW=0,_auFrame1691=0;
const ents=[],dyn=[];
drawCity=function(cam){
 const h=hour1689(),night=nightAmt(h),dn=night>.5?'night':'day';
 const ground=img('ground-'+dn+'.webp');
 if(ground.complete&&ground.naturalWidth)
  drawPlateView(ground,cam,WORLD.w,WORLD.h,'#2a3a2a');
 else{x.fillStyle='#3a5a34';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
 const vy0=cam.y-cam.viewH/2-380,vy1=cam.y+cam.viewH/2+260;
 _view1690=[cam.x-cam.viewW/2-60,cam.x+cam.viewW/2+60,
  cam.y-cam.viewH/2-60,cam.y+cam.viewH/2+60];
 const vx0=cam.x-cam.viewW/2-380,vx1=cam.x+cam.viewW/2+380;
 ents.length=0;dyn.length=0;
 const push=(depth,fn)=>ents.push({depth,fn});
 /* round wall sectors + turrets + gates, depth by sector base */
 for(let i=0;i<8;i++){const b=WALLBOX[i];
  push(X(b[3])-X(60),()=>drawBox('exact-wall'+i+'.webp',b))}
 for(const t of[[490,215],[1430,215],[120,760],[1800,730],[490,1240],[1430,1240]])
  push(X(t[1]),()=>drawPiece('exact-turret.webp',t[0],t[1],105));
 push(X(215),()=>drawBox('exact-gate_n.webp',[895,70,1025,215]));
 push(X(1270),()=>drawBox('exact-gate_s.webp',[880,1080,1040,1270]));
 push(X(665),()=>drawBox('exact-gate_w.webp',[45,520,185,665]));
 push(X(640),()=>drawBox('exact-gate_e.webp',[1725,495,1855,640]));
 push(X(770),()=>drawBox('exact-bridge.webp',[1255,665,1410,770]));
 push(X(740),()=>drawBox('exact-fountain.webp',[800,470,1090,740]));
 for(const id of BIDS){const d=BLD[id];
  if(X(d.c)<vx0||X(d.c)>vx1||X(d.base)<vy0||X(d.base)>vy1+160)continue;
  const isOpen=(near&&near.type==='entrance'&&near.b.id===id)||
   (entranceAnim&&entranceAnim.b&&entranceAnim.b.id===id);
  if(isOpen&&openDoorId!==id){openDoorId=id;doorSound(id,true)}
  if(!isOpen&&openDoorId===id)openDoorId=null;
  push(X(d.base),()=>{drawBox('exact-'+id+'.webp',d.box);
   if(isOpen){/* door swings open: dark doorway + warm light */
    const dx=X(d.door[0]),dy=X(d.door[1]);
    x.save();x.fillStyle='rgba(24,12,6,.92)';
    x.beginPath();x.moveTo(dx-26,dy+34);x.lineTo(dx-26,dy-34);
    x.quadraticCurveTo(dx,dy-58,dx+26,dy-34);x.lineTo(dx+26,dy+34);
    x.closePath();x.fill();
    x.fillStyle='rgba(255,190,90,.85)';
    x.beginPath();x.moveTo(dx-26,dy+34);x.lineTo(dx-26,dy-34);
    x.quadraticCurveTo(dx-6,dy-52,dx+4,dy-30);x.lineTo(dx+4,dy+34);
    x.closePath();x.fill();x.restore()}})}
 for(const n of NATURE){const wx=X(n.x),wy=X(n.y);
  if(wx<vx0||wx>vx1||wy<vy0||wy>vy1)continue;
  push(wy,()=>{const sway=n.kind.startsWith('tree')?Math.sin(T*1.3+n.ph)*2:0;
   const _sw=X(n.w)*.62;
   x.drawImage(shadowSprite1691(),wx-_sw/2,X(n.y)-4,_sw,15);
   drawPiece('exact-'+n.kind+'.webp',n.x+sway/K,n.y,n.w)})}
 for(const p of PROPS_AT)push(X(p.y),()=>drawPiece('exact-'+p.kind+'.webp',p.x,p.y,p.w));
 for(const l of LAMPS)push(X(l[1]),()=>drawPiece('exact-lamp.webp',l[0],l[1],34));
 const top=cam.y-cam.viewH/2;
 /* v1691 all 11 NPCs + cats were drawn every frame even off-view
    (body+label+shadowBlur); cull to the view with label margin */
 const _inView1691=(px,py)=>px>vx0-40&&px<vx1+40&&py>vy0-40&&py<vy1+160;
 for(const n of placeNpcs())if(n.y>top+56&&_inView1691(n.x,n.y))
  dyn.push({depth:n.y,kind:2,n});
 for(const c of CATS)if(c.scene==='city'&&c.y>top+36&&_inView1691(c.x,c.y))
  dyn.push({depth:c.y,kind:3,c});
 for(const rp of remotePlayers.values())
  if(rp.scene==='city'&&rp.y>top+56&&_inView1691(rp.x,rp.y))
   dyn.push({depth:rp.y,kind:4,rp});
 dyn.push({depth:hero.y,kind:5});
 dyn.push({depth:compPos?compPos.y:hero.y+16,kind:6});
 dyn.sort((a,b)=>(a.depth-b.depth)||((a.kind===5?1:0)-(b.kind===5?1:0)));
 ents.sort((a,b)=>a.depth-b.depth);
 let si=0,di=0;
 const drawDyn=r=>{if(r.kind===2)drawNpc(r.n);else if(r.kind===3)drawCat(r.c);
  else if(r.kind===4)drawRemotePlayer(r.rp);
  else if(r.kind===5){drawHeroRing();drawHero(heroAlpha)}
  else drawCompanion()};
 while(si<ents.length||di<dyn.length){
  if(di>=dyn.length||(si<ents.length&&ents[si].depth<=dyn[di].depth))
   ents[si++].fn();else drawDyn(dyn[di++])}
 /* living overlays: smoke, sparks, fountain, water, birds, butterflies */
 const smoke=img('sprite-smoke.png');
 if(smoke.complete&&smoke.naturalWidth)
  for(const ch of[[300,760],[690,640],[470,270]])
   if(X(ch[0])>vx0-80&&X(ch[0])<vx1+80&&X(ch[1])>vy0-160&&X(ch[1])<vy1+80)
   for(let i=0;i<5;i++){const q=(T*.14+i/5)%1;
    x.save();x.globalAlpha=.45*(1-q);
    x.drawImage(smoke,X(ch[0])+q*40-16,X(ch[1])-q*110-16,32+q*48,32+q*48);
    x.restore()}
 const spark=img('sprite-spark.png');
 if(spark.complete&&spark.naturalWidth&&X(330)>vx0-80&&X(330)<vx1+80&&
  X(925)>vy0-120&&X(925)<vy1+80)
  for(let i=0;i<12;i++){const q=(T*1.4+i/12)%1;
   x.save();x.globalAlpha=1-q;
   x.drawImage(spark,X(330)+Math.sin(i*7)*38*q,X(925)-q*80,13,13);x.restore()}
 if(X(960)>vx0-160&&X(960)<vx1+160&&X(640)>vy0-200&&X(640)<vy1+160){
 x.save();x.fillStyle='rgba(200,235,255,.9)';x.beginPath();
 for(let i=0;i<18;i++){const q=(T*.85+i/18)%1;
  const ax=X(960)+Math.sin(i*2.4)*52*q,ay=X(575)-q*58+q*q*76;
  x.moveTo(ax+2.6,ay);x.arc(ax,ay,2.6,0,7)}
 x.fill();x.restore()}
 /* crystal pulse */
 const glow=img('light_sharp.png');
 if(glow.complete&&glow.naturalWidth){x.save();
  x.globalCompositeOperation='lighter';
  x.globalAlpha=.16+.07*Math.sin(T*2.4);
  x.drawImage(glow,X(960)-130,X(540)-130,260,260);
  if(night>.03)for(const l of LAMPS){
   if(X(l[0])<vx0-120||X(l[0])>vx1+120||X(l[1])<vy0-160||X(l[1])>vy1+120)continue;
   x.globalAlpha=night*(.55+Math.sin(T*7+l[0])*.05);
   x.drawImage(glow,X(l[0])-95,X(l[1])-135,190,190)}
  x.restore()}
 const water=img('sheet-water-8f.webp');
 if(water.complete&&water.naturalWidth){const fw=water.naturalWidth/8;
  const fr=Math.floor(T*8)%8;
  for(const p of[[1410,470],[1345,575],[1390,680],[1290,780]]){
   if(X(p[0])<vx0-80||X(p[0])>vx1+80||X(p[1])<vy0-80||X(p[1])>vy1+80)continue;
   x.drawImage(water,fr*fw,0,fw,water.naturalHeight,X(p[0])-40,X(p[1])-22,80,44)}}
 const bird=img('sprite-bird.png'),bfly=img('sheet-butterfly-8f.png'),
  leaf=img('sprite-leaf.png');
 if(bird.complete&&bird.naturalWidth)for(let i=0;i<3;i++){
  const q=(T*.016+i/3)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+160)-80,
   ey=cam.y-cam.viewH/2+66+i*44+Math.sin(T*2+i)*8;
  x.drawImage(bird,ex,ey,34,25)}
 if(bfly.complete&&bfly.naturalWidth){const fw=bfly.naturalWidth/8;
  const fr=Math.floor(T*10)%8;
  for(let i=0;i<5;i++){const ex=X(960)+Math.sin(T*.6+i*1.7)*300,
    ey=X(640)+Math.cos(T*.8+i*2.1)*170+44+Math.sin(T*6+i)*5;
   x.drawImage(bfly,fr*fw,0,fw,bfly.naturalHeight,ex,ey,25,19)}}
 if(leaf.complete&&leaf.naturalWidth)for(let i=0;i<8;i++){
  const q=(T*.03+i/8)%1,ex=cam.x-cam.viewW/2+q*cam.viewW,
   ey=cam.y-cam.viewH/2+((i*173)%Math.max(200,cam.viewH-120))+Math.sin(T+i)*15;
  x.save();x.globalAlpha=.85;x.translate(ex,ey);x.rotate(T+i);
  x.drawImage(leaf,-10,-10,20,20);x.restore()}
 if(night>0&&night<1){x.save();
  x.fillStyle='rgba(14,12,52,'+(night*.30)+')';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);x.restore()}
 for(const g of GATES)drawGateGlow(g);
 if(near&&near.type==='entrance')
  label(entranceX(near.b),entranceY(near.b)+16,near.b.icon+' '+near.b.name,near.b.acc,20,true);
 /* v1691 duplicate gate label removed: drawGateGlow labels it */
 if(auStarted&&(_auFrame1691=(_auFrame1691+1)%6)===0){const prox=(px,py,r)=>Math.max(0,1-Math.hypot(hero.x-px,hero.y-py)/r);
  const set=(n,v)=>{const a=AU[n];if(a)a.volume=S.sound?Math.min(1,v):0};
  set('01_music_day.ogg',(1-night)*.34);set('02_music_night.ogg',night*.34);
  set('03_ambient_birds_wind.ogg',(1-night)*.3);
  set('16_fountain.ogg',prox(X(960),X(640),650)*.5);
  set('04_river.ogg',prox(X(1350),X(650),750)*.45);
  set('05_fire.ogg',prox(X(340),X(900),580)*.5);
  set('12_market.ogg',prox(X(1370),X(900),700)*.45);
  set('13_stable.ogg',prox(X(565),X(1050),650)*.45);
  set('17_enchanter_crystal.ogg',prox(X(1120),X(350),600)*.4)}
 x.save();x.setTransform(DPR,0,0,DPR,0,0);
 const hh=Math.floor(h),mm=Math.floor((h-hh)*60),minKey=hh*60+mm;
 x.font='800 13px Vazirmatn,Tahoma';
 if(minKey!==clockMin){clockMin=minKey;
  const fa2=n=>String(n).padStart(2,'0').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
  clockTxt='🕐 '+fa2(hh)+':'+fa2(mm);
  clockW=x.measureText(clockTxt).width+22}
 x.fillStyle='rgba(20,14,38,.78)';x.beginPath();
 if(x.roundRect)x.roundRect(W/2-clockW/2,8,clockW,24,12);
 else x.rect(W/2-clockW/2,8,clockW,24);
 x.fill();x.strokeStyle='rgba(217,168,78,.8)';x.stroke();
 x.fillStyle='#ffe9b8';x.textAlign='center';x.textBaseline='middle';
 x.fillText(clockTxt,W/2,20);x.restore();
};
window.__ashCityNative1691={name:'Ash City',fa:'شهر خاکستر',native:true,
 exactReference:true,buildings:11,world:[2560,1920],gatesInWall:true,
 gateRoads:true,smallBridge:true,pieces:Object.keys(imgs).length};
})();
