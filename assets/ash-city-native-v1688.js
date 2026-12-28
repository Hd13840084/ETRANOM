/* v1688 Ash City approved exact design built inside the main game on
   v1687 (59af2b05): larger open land (2560x2500), 11 distinct real
   Blender-modelled buildings with varied clear doors (closed/open,
   day/night), four gates in the perimeter wall each with its own
   direct road and no building in front, small arched river bridge,
   living environment, natural night, full city audio. Every piece is
   a separate entity with depth/collision; the design photo is never
   placed on the map. Entry/buttons/FPS/single-loop untouched. */
(function(){
'use strict';
WORLD.w=2560;WORLD.h=2500;WORLD.wall=110;
const BLD={
 guild:{x:560,base:760,w:540,door:[700,742]},
 pvp:{x:930,base:650,w:500,door:[930,632]},
 ench:{x:1640,base:760,w:320,door:[1640,742]},
 temple:{x:2020,base:710,w:460,door:[2020,692]},
 clinic:{x:2160,base:990,w:430,door:[2050,972]},
 guard:{x:2200,base:1190,w:360,door:[2120,1172]},
 market:{x:1980,base:1940,w:540,door:[1830,1922]},
 stable:{x:620,base:2180,w:580,door:[760,2162]},
 smith:{x:430,base:1760,w:400,door:[540,1742]},
 alch:{x:500,base:1190,w:450,door:[610,1172]},
 inn:{x:940,base:1760,w:460,door:[1060,1742]}};
const GATEP={north:[1280,150],south:[1280,2350],west:[150,1250],east:[2410,1250]};
const RIVER=[[1960,620],[1880,820],[1760,1040],[1660,1280],[1620,1500],[1740,1780],[1960,2080],[2140,2400]];
const imgs={};
function img(name){if(!imgs[name]){const im=new Image();
 im.src='assets/ash-city/'+name;if(typeof plateReady==='function')plateReady(im);
 imgs[name]=im}return imgs[name]}
const BIDS=Object.keys(BLD);
for(const id of BIDS)for(const dn of['day','night'])for(const st of['closed','open'])
 img(id+'-'+dn+'-'+st+'.webp');
const PROPS=['fountain','bridge','gate_n','gate_s','gate_w','gate_e','wall_segment',
 'turret','tree','pine','bush','rock','lamp','bench','barrel','crate','cart',
 'signpost','horse_f1','horse_f2'];
for(const p of PROPS)for(const dn of['day','night'])img(p+'-'+dn+'.webp');
for(const id of BIDS){img('sign-'+id+'.png');img('flag-'+id+'.png')}
['sprite-grass-tuft.png','sprite-flower-glow.png','sprite-leaf.png',
 'sprite-butterfly.png','sprite-bird.png','sprite-smoke.png','sprite-spark.png',
 'sprite-droplet.png','sheet-flag-wave-8f.png','sheet-water-8f.png',
 'sheet-butterfly-8f.png','light_sharp.png','door_glow.png','sky-day.webp',
 'sky-night.webp','ground-day.webp','ground-night.webp'].forEach(img);
try{const ff=new FontFace('EtranomSign','url(assets/ash-city/etranom-sign.woff2)');
 ff.load().then(f=>document.fonts.add(f)).catch(()=>{})}catch(e){}
/* remap city data */
for(const b of B){const d=BLD[b.id];if(!d)continue;
 b.x=d.door[0];b.y=d.base;b.door1688=d.door;
 b.fp=[d.x-d.w*.36,d.x+d.w*.36,d.base-190];
 b.npcAt=[d.door[0]+120,d.base+70]}
FOUNTAIN.x=1280;FOUNTAIN.y=1210;FOUNTAIN.r=125;
for(const g of GATES){const p=GATEP[g.id];if(p){g.x=p[0];g.y=p[1]}}
for(const n of npcs)if(n.scene==='city'&&n.b&&BLD[n.b.id]){
 n.home=n.b.npcAt[0];n.homeY=n.b.npcAt[1];n.x=n.home;n.y=n.homeY;n.range=40}
const _npcState1688=npcState;
npcState=function(n){const st=_npcState1688(n);
 if(n&&n.scene==='city'&&n.b&&BLD[n.b.id]){const d=BLD[n.b.id];
  if(st.x>d.x-d.w/2-30&&st.x<d.x+d.w/2+30&&st.y<d.base+16)st.y=d.base+16}
 return st};
for(const c of CATS)if(c.scene==='city'){c.home=[1280,1400];
 c.box=[1020,1540,1310,1560];c.x=c.home[0]+(c.a-2)*80;c.y=c.home[1];
 c.tx=c.x;c.ty=c.y}
window.__worldProps1393=[];
const prevEntranceX=entranceX,prevEntranceY=window.entranceY;
entranceX=function(b){return b&&b.door1688?b.door1688[0]:prevEntranceX(b)};
window.entranceY=function(b){return b&&b.door1688?b.door1688[1]+16:
 (prevEntranceY?prevEntranceY(b):b.y+34)};
window.__cityBody993=function(){return null};
function segDist(px,py,a,b){const vx=b[0]-a[0],vy=b[1]-a[1];
 const t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy)));
 return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t))}
const prevSolid=solidAt;
solidAt=function(x0,y0){
 if(scene!=='city')return prevSolid(x0,y0);
 /* perimeter wall band, gate corridors open */
 const inGate=(Math.abs(x0-1280)<86&&(y0<210||y0>2290))||
  (Math.abs(y0-1250)<86&&(x0<210||x0>2350));
 if(!inGate&&(x0<150||x0>2410||y0<150||y0>2350))return true;
 for(const id of BIDS){const d=BLD[id];
  if(x0>d.x-d.w*.36&&x0<d.x+d.w*.36&&y0>d.base-200&&y0<d.base+6){
   if(Math.abs(x0-d.door[0])<52&&y0>d.base-70)return false;
   return true}}
 const fx=(x0-1280)/118,fy=(y0-1240)/82;
 if(fx*fx+fy*fy<1)return true;
 /* river solid except small bridge + east road crossing */
 const onBridge=Math.hypot(x0-1660,y0-1440)<150||Math.abs(y0-1250)<70;
 if(!onBridge)for(let i=0;i<RIVER.length-1;i++)
  if(segDist(x0,y0,RIVER[i],RIVER[i+1])<58)return true;
 for(const n of placeNpcs()){const dx=x0-n.x,dy=y0-n.y;
  if(dx*dx+dy*dy<576)return true}
 return false};
if(scene==='city'&&solidAt(hero.x,hero.y)){hero.x=1280;hero.y=1430}
function hour1688(){return ((Date.now()/1000)%1800)/1800*24}
window.__gameHour1681=hour1688;
function nightAmt(h){return h>=19.5||h<5?1:(h>18?(h-18)/1.5:(h<6.5?(6.5-h)/1.5:0))}
/* deterministic nature placement, clear of roads/gates/buildings/river */
function clearSpot(x,y){
 if(Math.abs(x-1280)<130||Math.abs(y-1250)<130)return false;
 if(Math.hypot(x-1280,y-1210)<430)return false;
 for(const id of BIDS){const d=BLD[id];
  if(Math.abs(x-d.x)<d.w/2+70&&y>d.base-430&&y<d.base+90)return false}
 for(let i=0;i<RIVER.length-1;i++)
  if(segDist(x,y,RIVER[i],RIVER[i+1])<130)return false;
 return x>220&&x<2340&&y>220&&y<2280}
let seed=1688;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
const NATURE=[];
for(let i=0;i<900&&NATURE.length<150;i++){
 const x=220+rnd()*2120,y=220+rnd()*2060;
 if(!clearSpot(x,y))continue;
 const k=rnd();NATURE.push({kind:k<.42?'tree':k<.58?'pine':k<.8?'bush':'rock',
  x,y,w:k<.58?150+rnd()*70:80+rnd()*50,ph:rnd()*6.28})}
const LAMPS=[];
for(let y=340;y<2250;y+=255){LAMPS.push([1168,y],[1392,y])}
for(let x=340;x<2300;x+=255){if(Math.abs(x-1280)>200)LAMPS.push([x,1138],[x,1362])}
for(const id of BIDS)LAMPS.push([BLD[id].door[0]-90,BLD[id].base+40]);
const PROPS_AT=[];
for(const id of BIDS){const d=BLD[id];
 PROPS_AT.push({kind:'bench',x:d.door[0]-150,y:d.base+56,w:86});
 PROPS_AT.push({kind:'barrel',x:d.x+d.w*.42,y:d.base+30,w:44});
 PROPS_AT.push({kind:'crate',x:d.x-d.w*.42,y:d.base+34,w:48})}
PROPS_AT.push({kind:'cart',x:820,y:2260,w:150},{kind:'cart',x:1760,y:1980,w:150},
 {kind:'signpost',x:1120,y:1080,w:64},{kind:'signpost',x:1460,y:1400,w:64});
const WALLSEGS=[];
for(let x=330;x<2350;x+=290){if(Math.abs(x-1280)>300)WALLSEGS.push({x,y:196,rot:0,depth:196});
 if(Math.abs(x-1280)>300)WALLSEGS.push({x,y:2404,rot:0,depth:2404})}
for(let y=420;y<2250;y+=290){if(Math.abs(y-1250)>300)WALLSEGS.push({x:196,y,rot:1,depth:y});
 if(Math.abs(y-1250)>300)WALLSEGS.push({x:2364,y,rot:1,depth:y})}
const TURRETS=[[210,210],[2350,210],[210,2290],[2350,2290],[760,180],[1800,180],
 [760,2320],[1800,2320],[180,760],[180,1740],[2380,760],[2380,1740]];
const scaledCache=new Map();
function scaled(im,w,h){
 const key=im.src+'|'+Math.round(w)+'x'+Math.round(h);
 let c=scaledCache.get(key);if(c)return c;
 if(!im.complete||!im.naturalWidth)return null;
 try{c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));
  c.height=Math.max(1,Math.round(h));
  c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  if(scaledCache.size>260)scaledCache.clear();
  scaledCache.set(key,c);return c}catch(e){return im}}
function drawPiece(name,cx,baseY,w){
 const im=img(name);if(!im.complete||!im.naturalWidth)return;
 const h=w*im.naturalHeight/im.naturalWidth;
 x.drawImage(scaled(im,w,h)||im,cx-w/2,baseY-h,w,h)}
/* audio: loops after first interaction, respects S.sound */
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
let openDoorId=null,clockMin=-1,clockTxt='',clockW=0;
const ents=[],dyn=[];
drawCity=function(cam){
 const h=hour1688(),night=nightAmt(h),dn=night>.5?'night':'day';
 const ground=img('ground-'+dn+'.webp');
 if(ground.complete&&ground.naturalWidth)
  drawPlateView(ground,cam,WORLD.w,WORLD.h,'#241a38');
 else{x.fillStyle='#3a2a52';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
 const vy0=cam.y-cam.viewH/2-420,vy1=cam.y+cam.viewH/2+300;
 const vx0=cam.x-cam.viewW/2-420,vx1=cam.x+cam.viewW/2+420;
 ents.length=0;dyn.length=0;
 const push=(depth,fn)=>ents.push({depth,fn});
 for(const s of WALLSEGS)if(s.x>vx0&&s.x<vx1&&s.y>vy0-200&&s.y<vy1+200)
  push(s.depth,()=>{const im=img('wall_segment-'+dn+'.webp');
   if(!im.complete||!im.naturalWidth)return;
   const w=330,hh=w*im.naturalHeight/im.naturalWidth;
   x.save();x.translate(s.x,s.y);if(s.rot)x.rotate(Math.PI/2);
   x.drawImage(scaled(im,w,hh)||im,-w/2,-hh+40,w,hh);x.restore()});
 for(const t of TURRETS)push(t[1]+30,()=>drawPiece('turret-'+dn+'.webp',t[0],t[1]+60,190));
 push(210,()=>drawPiece('gate_n-'+dn+'.webp',1280,240,360));
 push(2400,()=>drawPiece('gate_s-'+dn+'.webp',1280,2420,360));
 push(1280,()=>drawPiece('gate_w-'+dn+'.webp',190,1310,340));
 push(1280,()=>drawPiece('gate_e-'+dn+'.webp',2370,1310,340));
 push(1500,()=>drawPiece('bridge-'+dn+'.webp',1660,1500,330));
 push(1290,()=>drawPiece('fountain-'+dn+'.webp',1280,1300,360));
 for(const id of BIDS){const d=BLD[id];
  if(d.x<vx0||d.x>vx1||d.base<vy0||d.base>vy1+200)continue;
  const isOpen=(near&&near.type==='entrance'&&near.b.id===id)||
   (entranceAnim&&entranceAnim.b&&entranceAnim.b.id===id);
  if(isOpen&&openDoorId!==id){openDoorId=id;doorSound(id,true)}
  if(!isOpen&&openDoorId===id)openDoorId=null;
  push(d.base,()=>{drawPiece(id+'-'+dn+'-'+(isOpen?'open':'closed')+'.webp',
    d.x,d.base+16,d.w);
   drawPiece('sign-'+id+'.png',d.door[0]+86,d.base+8,86);
   const fl=img('sheet-flag-wave-8f.png');
   if(fl.complete&&fl.naturalWidth){const fw=fl.naturalWidth/8;
    const fr=Math.floor(T*8+d.x)%8;
    x.drawImage(fl,fr*fw,0,fw,fl.naturalHeight,d.x+d.w*.34,d.base-300,54,54)}})}
 for(const n of NATURE)if(n.x>vx0&&n.x<vx1&&n.y>vy0&&n.y<vy1)
  push(n.y,()=>{const sway=(n.kind==='tree'||n.kind==='pine')?
    Math.sin(T*1.3+n.ph)*2.2:0;
   drawPiece(n.kind+'-'+dn+'.webp',n.x+sway,n.y,n.w)});
 for(const p of PROPS_AT)if(p.x>vx0&&p.x<vx1&&p.y>vy0&&p.y<vy1)
  push(p.y,()=>drawPiece(p.kind+'-'+dn+'.webp',p.x,p.y,p.w));
 for(const l of LAMPS)if(l[0]>vx0&&l[0]<vx1&&l[1]>vy0&&l[1]<vy1)
  push(l[1],()=>drawPiece('lamp-'+dn+'.webp',l[0],l[1],54));
 /* horses in stable yard, two-frame living */
 push(2240,()=>{const f=Math.floor(T*2)%2;
  drawPiece('horse_f'+(f+1)+'-'+dn+'.webp',880+Math.sin(T*.4)*26,2240,130);
  drawPiece('horse_f'+(2-f)+'-'+dn+'.webp',1010+Math.cos(T*.33)*22,2286,118)});
 const top=cam.y-cam.viewH/2;
 for(const n of placeNpcs())if(n.y>top+56)dyn.push({depth:n.y,kind:2,n});
 for(const c of CATS)if(c.scene==='city'&&c.y>top+36)
  dyn.push({depth:c.y,kind:3,c});
 for(const rp of remotePlayers.values())if(rp.scene==='city'&&rp.y>top+56)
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
 /* living overlays */
 const grass=img('sprite-grass-tuft.png'),flower=img('sprite-flower-glow.png');
 if(grass.complete&&grass.naturalWidth)
  for(let i=0;i<46;i++){const gx=cam.x-cam.viewW/2+((i*337)%Math.max(300,cam.viewW));
   const gy=cam.y-cam.viewH/2+((i*521)%Math.max(300,cam.viewH));
   if(!clearSpot(gx,gy))continue;
   const im=i%3?grass:flower,sw=Math.sin(T*2.2+i)*3;
   x.drawImage(im,gx-16+sw,gy-30,32,32)}
 const smoke=img('sprite-smoke.png');
 if(smoke.complete&&smoke.naturalWidth)
  for(const ch of[[430,1420],[940,1420],[560,430]])
   for(let i=0;i<5;i++){const q=(T*.14+i/5)%1;
    x.save();x.globalAlpha=.5*(1-q);
    x.drawImage(smoke,ch[0]+q*46-18,ch[1]-q*130-18,36+q*54,36+q*54);x.restore()}
 const spark=img('sprite-spark.png');
 if(spark.complete&&spark.naturalWidth)
  for(let i=0;i<12;i++){const q=(T*1.4+i/12)%1;
   x.save();x.globalAlpha=1-q;
   x.drawImage(spark,540+Math.sin(i*7)*44*q,1700-q*96,14,14);x.restore()}
 x.save();x.fillStyle='rgba(190,228,255,.85)';x.beginPath();
 for(let i=0;i<16;i++){const q=(T*.8+i/16)%1;
  const ax=1280+Math.sin(i*2.4)*58*q,ay=1160-q*66+q*q*84;
  x.moveTo(ax+2.6,ay);x.arc(ax,ay,2.6,0,7)}
 x.fill();x.restore();
 const water=img('sheet-water-8f.png');
 if(water.complete&&water.naturalWidth){const fw=water.naturalWidth/8;
  const fr=Math.floor(T*8)%8;
  for(const p of[[1760,1040],[1660,1330],[1740,1780],[1960,2080]])
   x.drawImage(water,fr*fw,0,fw,water.naturalHeight,p[0]-42,p[1]-24,84,48)}
 const bird=img('sprite-bird.png'),bfly=img('sheet-butterfly-8f.png'),
  leaf=img('sprite-leaf.png');
 if(bird.complete&&bird.naturalWidth)for(let i=0;i<3;i++){
  const q=(T*.016+i/3)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+160)-80,
   ey=cam.y-cam.viewH/2+70+i*46+Math.sin(T*2+i)*8;
  x.drawImage(bird,ex,ey,36,26)}
 if(bfly.complete&&bfly.naturalWidth){const fw=bfly.naturalWidth/8;
  const fr=Math.floor(T*10)%8;
  for(let i=0;i<4;i++){const ex=1280+Math.sin(T*.6+i*1.7)*320,
    ey=1210+Math.cos(T*.8+i*2.1)*190+50+Math.sin(T*6+i)*5;
   x.drawImage(bfly,fr*fw,0,fw,bfly.naturalHeight,ex,ey,26,20)}}
 if(leaf.complete&&leaf.naturalWidth)for(let i=0;i<10;i++){
  const q=(T*.03+i/10)%1,ex=cam.x-cam.viewW/2+q*cam.viewW,
   ey=cam.y-cam.viewH/2+((i*173)%Math.max(200,cam.viewH-120))+Math.sin(T+i)*16;
  x.save();x.globalAlpha=.85;x.translate(ex,ey);x.rotate(T+i);
  x.drawImage(leaf,-10,-10,20,20);x.restore()}
 /* lamp light: off in day (v1687 cream-blob fix), warm at night */
 const glow=img('light_sharp.png');
 if(glow.complete&&glow.naturalWidth&&night>.03){x.save();
  x.globalCompositeOperation='lighter';
  for(const l of LAMPS){if(l[0]<vx0||l[0]>vx1||l[1]<vy0||l[1]>vy1)continue;
   x.globalAlpha=night*(.62+Math.sin(T*7+l[0])*.05);
   x.drawImage(glow,l[0]-105,l[1]-150,210,210)}
  x.restore()}
 if(night>0&&night<1){x.save();
  x.fillStyle='rgba(16,12,52,'+(night*.34)+')';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);x.restore()}
 for(const g of GATES)drawGateGlow(g);
 if(near&&near.type==='entrance')
  label(entranceX(near.b),entranceY(near.b)+16,near.b.icon+' '+near.b.name,near.b.acc,20,true);
 if(near&&near.type==='gate')label(near.g.x,near.g.y-120,near.g.label,'#ffd75e',19,true);
 /* audio mix by time/proximity */
 if(auStarted){const prox=(px,py,r)=>Math.max(0,1-Math.hypot(hero.x-px,hero.y-py)/r);
  const set=(n,v)=>{const a=AU[n];if(a)a.volume=S.sound?Math.min(1,v):0};
  set('01_music_day.ogg',(1-night)*.34);set('02_music_night.ogg',night*.34);
  set('03_ambient_birds_wind.ogg',(1-night)*.3);
  set('16_fountain.ogg',prox(1280,1210,700)*.5);
  set('04_river.ogg',prox(1720,1500,800)*.45);
  set('05_fire.ogg',prox(540,1700,620)*.5);
  set('12_market.ogg',prox(1980,1800,760)*.45);
  set('13_stable.ogg',prox(720,2100,700)*.45);
  set('17_enchanter_crystal.ogg',prox(1640,700,640)*.4)}
 /* small clock */
 x.save();x.setTransform(DPR,0,0,DPR,0,0);
 const hh=Math.floor(h),mm=Math.floor((h-hh)*60),minKey=hh*60+mm;
 x.font='800 13px EtranomSign,Vazirmatn,Tahoma';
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
window.__ashCityNative1688={name:'Ash City',fa:'شهر خاکستر',native:true,
 iframe:false,engine:false,buildings:11,world:[2560,2500],
 gatesInWall:true,gateRoads:true,smallBridge:true,pieces:Object.keys(imgs).length};
})();
