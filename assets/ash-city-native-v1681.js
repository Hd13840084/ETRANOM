/* v1681 Ash City (شهر خاکستر) — the same Ash City, separated from the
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
 'flower','canopy'].includes(name)?'.png':'.webp');
 if(typeof plateReady==='function')plateReady(im);imgs[name]=im}return imgs[name]}
ENT.forEach(e=>img(e[0]));['bird','butterfly','petal','leaf','grass','flower',
 'canopy','light_sharp','door_glow','smoke','ripple'].forEach(img);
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
for(const c of CATS)if(c.scene==='city'){c.home=[FOUNTAIN.x,FOUNTAIN.y+150];
 c.box=[FOUNTAIN.x-260,FOUNTAIN.x+260,FOUNTAIN.y+90,FOUNTAIN.y+260];
 c.x=c.home[0]+(c.a-2)*70;c.y=c.home[1];c.tx=c.x;c.ty=c.y}
window.__worldProps1393=[]; /* old-layout props never paint over Ash City */
const prevEntranceX=entranceX,prevEntranceY=window.entranceY;
entranceX=function(b){return b&&b.door1681?b.door1681[0]:prevEntranceX(b)};
window.entranceY=function(b){return b&&b.door1681?b.door1681[1]+14:
 (prevEntranceY?prevEntranceY(b):b.y+34)};
window.__cityBody993=function(){return null};
const prevSolid=solidAt;
solidAt=function(x0,y0){
 if(scene!=='city')return prevSolid(x0,y0);
 if(x0<64||x0>WORLD.w-64||y0<70||y0>WORLD.h-56)return true;
 for(const b of B){const d=DOOR[b.id];if(!d)continue;
  const fx0=px(d[2]),fx1=px(d[2]+d[4]),fy0=py(d[3]),fy1=py(d[3]+d[5]);
  if(x0>fx0&&x0<fx1&&y0>fy0&&y0<fy1){
   if(Math.abs(x0-px(d[0]))<46&&y0>fy1-58)return false; /* door lane open */
   return true}}
 if(((x0-FOUNTAIN.x)/105)**2+((y0-(FOUNTAIN.y+40))/72)**2<1)return true;
 for(const g of GATES)if(dist(x0,y0,g.x,g.y)<40)return true;
 for(const n of placeNpcs())if(dist(x0,y0,n.x,n.y)<24)return true;
 return false};
if(scene==='city'&&solidAt(hero.x,hero.y)){hero.x=FOUNTAIN.x;hero.y=FOUNTAIN.y+190}
function hour1681(){return ((Date.now()/1000)%1800)/1800*24}
window.__gameHour1681=hour1681;
function nightAmt(h){return h>=19.5||h<5?1:(h>18? (h-18)/1.5:(h<6.5?(6.5-h)/1.5:0))}
const swayPts=[];{let seed=1597;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
 for(let i=0;i<90;i++){const gx=120+rnd()*3850,gy=180+rnd()*1950;
  let bad=false;for(const id in DOOR){const d=DOOR[id];
   if(gx>d[2]-30&&gx<d[2]+d[4]+30&&gy>d[3]-30&&gy<d[3]+d[5]+30)bad=true}
  if(!bad)swayPts.push([px(gx),py(gy),rnd()*6.28,i%3])}}
drawCity=function(cam){
 if(typeof plateReady==='function'&&plateReady(cityPhoto))
  drawPlateView(cityPhoto,cam,WORLD.w,WORLD.h,'#241a38');
 else{x.fillStyle='#3a2a52';x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
 const h=hour1681(),night=nightAmt(h);
 const ents=[];
 for(const e of ENT){const im=img(e[0]);
  ents.push({y:py(e[3]),x:px(e[1]),f:()=>{
   if(im.complete&&im.naturalWidth>0)
    x.drawImage(im,px(e[1]),py(e[2]),im.naturalWidth*SX,im.naturalHeight*SY)}})}
 for(const p of swayPts)ents.push({y:p[1],x:p[0],f:()=>{
  const im=img(p[3]===0?'grass':p[3]===1?'flower':'canopy');
  if(!im.complete||!im.naturalWidth)return;
  const sw=Math.sin(T*1.6+p[2])*3,w=im.naturalWidth*.5,hh=im.naturalHeight*.5;
  x.save();x.translate(p[0],p[1]);x.rotate(sw*.004);
  x.drawImage(im,-w/2+sw,-hh,w,hh);x.restore()}});
 for(const n of placeNpcs())ents.push({y:n.y,x:n.x,f:()=>drawNpc(n)});
 for(const c of CATS)if(c.scene==='city')ents.push({y:c.y,x:c.x,f:()=>drawCat(c)});
 for(const rp of remotePlayers.values())if(rp.scene==='city')
  ents.push({y:rp.y,x:rp.x,f:()=>drawRemotePlayer(rp)});
 ents.push({y:hero.y,x:hero.x,hero:1,f:()=>{drawHeroRing();drawHero(heroAlpha)}});
 ents.push({y:(compPos?compPos.y:hero.y+16),x:hero.x,f:drawCompanion});
 ents.sort((a,b)=>(a.y-b.y)||((a.hero?1:0)-(b.hero?1:0)));
 const vy0=cam.y-cam.viewH/2-340,vy1=cam.y+cam.viewH/2+240;
 const vx0=cam.x-cam.viewW/2-340,vx1=cam.x+cam.viewW/2+340;
 for(const e of ents)if(e.y>vy0&&e.y<vy1&&e.x>vx0&&e.x<vx1)
  window.__safeEnt1286(e);
 /* living overlays: lamp light, fountain spray, petals, birds */
 const glow=img('light_sharp');
 if(glow.complete&&glow.naturalWidth){x.save();
  x.globalCompositeOperation='lighter';
  for(const l of LAMPS){const lx=px(l[0]),ly=py(l[1]);
   if(lx<vx0||lx>vx1||ly<vy0||ly>vy1)continue;
   x.globalAlpha=.16+night*.5+Math.sin(T*7+lx)*.03;
   x.drawImage(glow,lx-70,ly-70,140,140)}
  x.restore()}
 x.save();x.fillStyle='rgba(170,220,255,.8)';
 for(let i=0;i<14;i++){const q=(T*.7+i/14)%1;
  x.beginPath();x.arc(FOUNTAIN.x+Math.sin(i*2.4)*46*q,
   FOUNTAIN.y-30-q*54+q*q*70,2.4,0,7);x.fill()}
 x.restore();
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
 /* small Ash City clock, screen space */
 x.save();x.setTransform(DPR,0,0,DPR,0,0);
 const hh=Math.floor(h),mm=Math.floor((h-hh)*60);
 const fa2=n=>String(n).padStart(2,'0').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
 const txt='🕐 '+fa2(hh)+':'+fa2(mm);
 x.font='800 13px Vazirmatn,Tahoma';const tw=x.measureText(txt).width+22;
 x.fillStyle='rgba(20,14,38,.78)';x.beginPath();
 if(x.roundRect)x.roundRect(W/2-tw/2,8,tw,24,12);else x.rect(W/2-tw/2,8,tw,24);
 x.fill();x.strokeStyle='rgba(217,168,78,.8)';x.stroke();
 x.fillStyle='#ffe9b8';x.textAlign='center';x.textBaseline='middle';
 x.fillText(txt,W/2,20);x.restore();
};
window.__ashCityNative1681={name:'Ash City',fa:'شهر خاکستر',native:true,
 iframe:false,engine:false,buildings:11,entities:ENT.length,
 pieces:Object.keys(imgs).length};
})();
