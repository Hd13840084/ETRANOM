/* v1693 Ash City pixel-modern living city: all 11 buildings are
   separate modern-pixel sprites (base+door states+glow/crystal/
   flag/fire/horse pieces) with depth/collision/living animation,
   round wall with purple turrets, four open gates in the wall
   with own cobbled roads, crystal fountain with bobbing crystals,
   river+waterfalls+arched bridge, cobble/grass/flower ground,
   trees/bushes/rocks/lamps/benches/barrels/crates/cart/signposts/
   flags/fences/hay/crystals, birds/butterflies/leaves. Doors open
   closed->half->open near the entrance; hero depth-sorts in front
   of and behind every piece. Entry/buttons/audio/FPS kept. */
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
 temple:{c:1335,base:400,door:[1360,360],hw:128,box:[1215,150,1480,400]},
 clinic:{c:1560,base:565,door:[1485,525],hw:102,box:[1430,330,1640,550]},
 guard:{c:1670,base:825,door:[1665,800],hw:68,box:[1595,630,1740,825]},
 market:{c:1370,base:1010,door:[1320,975],hw:138,box:[1245,790,1502,1007]},
 stable:{c:565,base:1175,door:[565,1120],hw:198,box:[375,890,757,1167]},
 inn:{c:675,base:905,door:[615,870],hw:132,box:[552,615,797,897]},
 alch:{c:365,base:795,door:[430,785],hw:92,box:[298,578,468,802]},
 smith:{c:300,base:975,door:[360,940],hw:92,box:[215,725,405,970]}};
const GATEP={north:[960,120],south:[960,1290],west:[58,600],east:[1862,575]};
const RIVER=[[1560,300],[1490,345],[1445,395],[1395,455],[1335,525],[1315,590],[1355,655],[1385,705],[1320,765],[1235,825],[1160,875],[1125,905]]; /* v1693 complete river: source+falls+pool+culvert+falls+bridge+stream+pond, same spline as ground */
const WALLBOX=[[1499,673,1871,1173],[914,1067,1636,1336],[283,1067,1005,1336],[48,673,420,1173],[48,236,420,736],[283,73,1005,342],[914,73,1636,342],[1499,236,1871,736]];
const imgs={};
function img(name){if(!imgs[name]){const im=new Image();
 im.src='assets/ash-city/'+name;if(typeof plateReady==='function')plateReady(im);
 imgs[name]=im}return imgs[name]}
const BIDS=Object.keys(BLD);
const PXW={guild:370,pvp:300,ench:270,temple:295,clinic:255,guard:205,
 market:320,stable:410,inn:295,alch:235,smith:235};
const PX={"guild":{"base":"px-guild.webp","aspect":1.1352,"door":{"closed":["px-guild-door-closed.webp",0.5433,0.6497,0.1188,0.1532],"half":["px-guild-door-half.webp",0.4974,0.6497,0.21,0.2509],"open":["px-guild-door-open.webp",0.4974,0.615,0.21,0.2855]},"glow":[["px-guild-glow0.webp",0.0302,0.0006,0.9685,0.9983],["px-guild-glow1.webp",0.332,0.0191,0.5604,0.6295]]},"pvp":{"base":"px-pvp.webp","aspect":1.2311,"door":{"closed":["px-pvp-door-closed.webp",0.4128,0.6018,0.1764,0.1824],"half":["px-pvp-door-half.webp",0.3672,0.6018,0.2669,0.2718],"open":["px-pvp-door-open.webp",0.3672,0.5701,0.2669,0.3035]},"glow":[["px-pvp-glow0.webp",0.0293,0.0021,0.9531,0.9979],["px-pvp-glow1.webp",0.0697,0.0169,0.877,0.7858]]},"ench":{"base":"px-ench.webp","aspect":1.4478,"door":{"closed":["px-ench-door-closed.webp",0.34,0.6779,0.1632,0.174],"half":["px-ench-door-half.webp",0.34,0.6779,0.1632,0.174],"open":["px-ench-door-open.webp",0.34,0.6779,0.1632,0.174]},"glow":[["px-ench-glow0.webp",0.3506,0.1583,0.3691,0.5098],["px-ench-glow1.webp",0.0809,0.7368,0.7097,0.2304],["px-ench-glow2.webp",0.4351,0.0015,0.1632,0.174],["px-ench-glow3.webp",0.2811,0.2456,0.0298,0.0348],["px-ench-glow4.webp",0.7026,0.1431,0.0589,0.0784],["px-ench-glow5.webp",0.7055,0.301,0.0561,0.0647],["px-ench-glow6.webp",0.7658,0.2328,0.0348,0.0515]]},"temple":{"base":"px-temple.webp","aspect":1.0671,"door":{"closed":["px-temple-door-closed.webp",0.2604,0.4234,0.2995,0.4332],"half":["px-temple-door-half.webp",0.2604,0.4234,0.2995,0.4332],"open":["px-temple-door-open.webp",0.2604,0.4234,0.2995,0.4332]},"glow":[["px-temple-glow0.webp",0.0267,0.0018,0.9733,0.9817],["px-temple-glow1.webp",0.0091,0.0018,0.9909,0.9805]]},"clinic":{"base":"px-clinic.webp","aspect":1.2633,"door":{"closed":["px-clinic-door-closed.webp",0.318,0.4956,0.2502,0.2814],"half":["px-clinic-door-half.webp",0.318,0.4956,0.2502,0.2814],"open":["px-clinic-door-open.webp",0.318,0.4956,0.2502,0.2814]},"glow":[["px-clinic-glow0.webp",0.0217,0.0516,0.9566,0.6806],["px-clinic-glow1.webp",0.0165,0.0052,0.973,0.901]]},"guard":{"base":"px-guard.webp","aspect":1.2588,"door":{"closed":["px-guard-door-closed.webp",0.3916,0.5431,0.2168,0.3149],"half":["px-guard-door-half.webp",0.3916,0.5431,0.2168,0.3149],"open":["px-guard-door-open.webp",0.3916,0.5431,0.2168,0.3149]},"glow":[["px-guard-glow0.webp",0.1152,0.0011,0.7439,0.5231],["px-guard-glow1.webp",0.0596,0.5242,0.9194,0.4612],["px-guard-glow2.webp",0.0129,0.69,0.9593,0.2966],["px-guard-glow3.webp",0.3625,0.0511,0.2663,0.1378]]},"market":{"base":"px-market.webp","aspect":1.027,"door":{"closed":["px-market-door-closed.webp",0.3966,0.5574,0.168,0.247],"half":["px-market-door-half.webp",0.3966,0.5574,0.168,0.247],"open":["px-market-door-open.webp",0.3966,0.5574,0.168,0.247]},"glow":[["px-market-glow0.webp",0.1179,0.0019,0.7622,0.3727],["px-market-glow1.webp",0.0303,0.3746,0.9631,0.619],["px-market-glow2.webp",0.0296,0.3874,0.9638,0.3143]]},"stable":{"base":"px-stable.webp","aspect":0.9298,"door":{"closed":["px-stable-door-closed.webp",0.332,0.3215,0.3115,0.278],"half":["px-stable-door-half.webp",0.4844,0.3215,0.159,0.278],"open":["px-stable-door-open.webp",0.332,0.3215,0.3115,0.278]},"glow":[["px-stable-glow0.webp",0.0119,0.0014,0.9828,0.9886],["px-stable-glow1.webp",0.4513,0.6244,0.1292,0.1639],["px-stable-glow2.webp",0.554,0.5282,0.1359,0.1532],["px-stable-glow3.webp",0.6998,0.4961,0.1359,0.1497]]},"inn":{"base":"px-inn.webp","aspect":1.2566,"door":{"closed":["px-inn-door-closed.webp",0.2907,0.6495,0.2042,0.2492],"half":["px-inn-door-half.webp",0.2907,0.6495,0.2042,0.2492],"open":["px-inn-door-open.webp",0.2907,0.6495,0.2042,0.2492]},"glow":[["px-inn-glow0.webp",0.0402,0.0498,0.8911,0.5374],["px-inn-glow1.webp",0.0143,0.5872,0.9843,0.4122],["px-inn-glow2.webp",0.0395,0.4095,0.1035,0.1278]]},"alch":{"base":"px-alch.webp","aspect":1.2649,"door":{"closed":["px-alch-door-closed.webp",0.3964,0.6562,0.2258,0.2415],"half":["px-alch-door-half.webp",0.3964,0.6562,0.2258,0.2415],"open":["px-alch-door-open.webp",0.3964,0.6562,0.2258,0.2415]},"glow":[["px-alch-glow0.webp",0.1786,0.0236,0.6461,0.4199],["px-alch-glow1.webp",0.0923,0.0005,0.8108,0.5638],["px-alch-glow2.webp",0.0392,0.5643,0.9568,0.4257],["px-alch-glow3.webp",0.6521,0.6693,0.253,0.2273]]},"smith":{"base":"px-smith.webp","aspect":0.9434,"door":{"closed":["px-smith-door-closed.webp",0.4019,0.5049,0.2462,0.2327],"half":["px-smith-door-half.webp",0.4019,0.5049,0.179,0.2327],"open":["px-smith-door-open.webp",0.4019,0.5049,0.2462,0.2327]},"glow":[["px-smith-glow0.webp",0.0905,0.0882,0.8862,0.8681],["px-smith-glow1.webp",0.2568,0.5282,0.1717,0.1587],["px-smith-glow2.webp",0.1384,-0.1382,0.2102,0.2116]]}};
for(const id of BIDS){img(PX[id].base);
 for(const st in PX[id].door)img(PX[id].door[st][0]);
 for(const g of PX[id].glow)img(g[0])}
for(const p of['wall-straight','wall-straight-flipped','wall-curved','wall-curved-flipped','wall-corner','gate-road-cobble','gate-road-horizontal','tile-grass-flowers','tile-flowerbed','fence-hay'])img('pxd-'+p+'.webp');
for(const p of['gate-open','gate-half','gate-closed','turret-purple-roof',
 'bridge-arched','fountain-basin','fountain-crystal-main','crystal-floating-1',
 'crystal-floating-2','crystal-floating-3','crystal-floating-4','waterfall',
 'tree-purple','tree-green','bush-flowers','rock-crystal','lamp','bench',
 'barrel','crate-sack','cart','signpost','flag-banner','fence','hay-bale',
 'crystal-cluster','crystal-shard-single'])
 img('pxd-'+p+'.webp');
['ground-day.webp','ground-night.webp','light_sharp.png','door_glow.png',
 'sprite-smoke.png','sprite-spark.png','sheet-butterfly-8f.png',
 'sprite-bird.png','sprite-leaf.png','sheet-water-8f.webp'].forEach(img);
for(const b of B){const d=BLD[b.id];if(!d)continue;
 b.x=X(d.door[0]);b.y=X(d.base);b.door1693=[X(d.door[0]),X(d.door[1])];
 b.fp=[X(d.c-d.hw),X(d.c+d.hw),X(d.base-150)];
 b.npcAt=[X(d.door[0]+95),X(d.base+55)]}
FOUNTAIN.x=X(960);FOUNTAIN.y=X(640);FOUNTAIN.r=X(150);
for(const g of GATES){const p=GATEP[g.id];if(p){g.x=X(p[0]);g.y=X(p[1])}}
for(const n of npcs)if(n.scene==='city'&&n.b&&BLD[n.b.id]){
 n.home=n.b.npcAt[0];n.homeY=n.b.npcAt[1];n.x=n.home;n.y=n.homeY;n.range=36}
const _npcState1693=npcState;
npcState=function(n){const st=_npcState1693(n);
 if(n&&n.scene==='city'&&n.b&&BLD[n.b.id]){const d=BLD[n.b.id];
  if(st.x>X(d.c-d.hw)-24&&st.x<X(d.c+d.hw)+24&&st.y<X(d.base+14))st.y=X(d.base+14)}
 return st};
for(const c of CATS)if(c.scene==='city'){c.home=[X(960),X(820)];
 c.box=[X(800),X(1240),X(800),X(900)];c.x=c.home[0]+(c.a-2)*70;c.y=c.home[1];
 c.tx=c.x;c.ty=c.y}
window.__worldProps1393=[];
const prevEntranceX=entranceX,prevEntranceY=window.entranceY;
entranceX=function(b){return b&&b.door1693?b.door1693[0]:prevEntranceX(b)};
window.entranceY=function(b){return b&&b.door1693?b.door1693[1]+14:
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
 const inGate=(Math.abs(px-960)<68&&(py<260||py>1060))||
  (Math.abs(py-600)<66&&px<260)||(Math.abs(py-592)<66&&px>1660); /* gate corridors fully open */
 if(!inGate&&ell>0.965)return true; /* v1693 wall solid = visible wall band only, no invisible inner wall */
 if(ell>1.16)return true;
 for(const id of BIDS){const d=BLD[id];
  if(px>d.c-d.hw*.82&&px<d.c+d.hw*.82&&py>d.base-95&&py<d.base+4){ /* visible base only; roof/awning walkable behind, no invisible box */
   if(Math.abs(px-d.door[0])<48&&py>d.base-70)return false; /* door lane open */
   return true}}
 const fx=(px-960)/132,fy=(py-655)/90; /* fountain basin only */
 if(fx*fx+fy*fy<1)return true;
 const onBridge=((px-1332)/95)**2+((py-772)/52)**2<1||
  (px>1240&&px<1450&&Math.abs(py-592)<38); /* arched bridge deck +
  EW culvert deck only; water itself solid at visible width */
 if(!onBridge)for(let i=0;i<RIVER.length-1;i++)
  if(segDist(px,py,RIVER[i],RIVER[i+1])<32)return true;
 const _now1693=Date.now();
 if(!solidAt._npc1693||_now1693-solidAt._npcAt1693>120){
  solidAt._npc1693=placeNpcs();solidAt._npcAt1693=_now1693}
 for(const n of solidAt._npc1693){const dx=x0-n.x,dy=y0-n.y;
  if(dx*dx+dy*dy<256)return true /* NPC body only */}
 return false};
if(scene==='city'&&solidAt(hero.x,hero.y)){hero.x=X(960);hero.y=X(850)}
function hour1693(){return ((Date.now()/1000)%1800)/1800*24}
window.__gameHour1681=hour1693;
function nightAmt(h){return h>=19.5||h<5?1:(h>18?(h-18)/1.5:(h<6.5?(6.5-h)/1.5:0))}
/* nature/props at reference-like spots, clear of roads/buildings */
function clearSpot(px,py){
 if(Math.abs(px-960)<105||Math.abs(py-600)<100)return false;
 if(Math.hypot(px-960,py-640)<330)return false;
 for(const id of BIDS){const d=BLD[id];
  if(Math.abs(px-d.c)<d.hw+55&&py>d.base-330&&py<d.base+70)return false;
  if(Math.abs(px-d.door[0])<78&&py>d.door[1]-10&&py<d.base+190)return false} /* door road lane never blocked by nature */
 for(let i=0;i<RIVER.length-1;i++)
  if(segDist(px,py,RIVER[i],RIVER[i+1])<105)return false;
 const ell=((px-960)/905)**2+((py-705)/625)**2;
 return ell<0.86}
let seed=1693;const rnd=()=>{seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff};
const NATURE=[];
for(let i=0;i<3000&&NATURE.length<320;i++){
 const px=120+rnd()*1680,py=140+Math.pow(rnd(),.78)*1180;
 if(!clearSpot(px,py))continue;
 const k=rnd();
 NATURE.push({kind:k<.22?'tree-purple':k<.42?'tree-green':k<.68?'bush-flowers':k<.82?'rock-crystal':k<.93?'crystal-cluster':'crystal-shard-single',
  x:px,y:py,w:k<.52?82+rnd()*38:(k<.93?48+rnd()*26:30+rnd()*16),ph:rnd()*6.28})}
const OUTSIDE=[];
for(let i=0;i<900&&OUTSIDE.length<150;i++){
 const px=30+rnd()*1860,py=30+rnd()*1380;
 const ell=((px-960)/905)**2+((py-705)/625)**2;
 if(ell<1.04||ell>1.85)continue;
 if(Math.abs(px-960)<95||Math.abs(py-600)<85||Math.abs(py-575)<85)continue;
 const k=rnd();
 OUTSIDE.push({kind:k<.3?'tree-green':k<.5?'tree-purple':k<.75?'bush-flowers':'rock-crystal',
  x:px,y:py,w:k<.55?90+rnd()*55:55+rnd()*40,ph:rnd()*6.28})}
const LAMPS=[[660,575],[760,540],[1240,555],[1300,655],[1030,815],[900,835],
 [700,655],[560,635],[1480,775],[1560,875],[1230,995],[1050,655],[820,655],
 [1450,445],[760,445],[860,470],[1080,470],[700,760],[1220,760]];
const PROPS_AT=[
 {kind:'bench',x:820,y:760,w:54},{kind:'bench',x:1105,y:760,w:54},
 {kind:'bench',x:820,y:520,w:54},{kind:'bench',x:1105,y:520,w:54},
 {kind:'barrel',x:640,y:620,w:34},{kind:'barrel',x:1285,y:905,w:34},
 {kind:'barrel',x:430,y:1010,w:34},{kind:'barrel',x:1500,y:1010,w:34},
 {kind:'crate-sack',x:1285,y:940,w:42},{kind:'crate-sack',x:760,y:1010,w:42},
 {kind:'crate-sack',x:560,y:620,w:42},{kind:'cart',x:1520,y:930,w:74},
 {kind:'cart',x:468,y:712,w:70},{kind:'signpost',x:1015,y:705,w:40},
 {kind:'signpost',x:905,y:1135,w:40},{kind:'signpost',x:760,y:705,w:40},
 {kind:'flag-banner',x:855,y:520,w:42},{kind:'flag-banner',x:1065,y:520,w:42},
 {kind:'flag-banner',x:855,y:820,w:42},{kind:'flag-banner',x:1065,y:820,w:42},
 {kind:'bench',x:872,y:905,w:54},{kind:'hay-bale',x:700,y:1185,w:50},
 {kind:'hay-bale',x:760,y:1150,w:46},{kind:'fence',x:790,y:1205,w:86},
 {kind:'fence-hay',x:430,y:1205,w:86},{kind:'crystal-cluster',x:1180,y:470,w:44},
 {kind:'crystal-cluster',x:735,y:455,w:44},{kind:'crystal-shard-single',x:735,y:500,w:32},
 {kind:'crystal-shard-single',x:1180,y:820,w:32},{kind:'rock-crystal',x:620,y:1240,w:48},
 {kind:'rock-crystal',x:1320,y:1240,w:48},{kind:'bush-flowers',x:700,y:1240,w:58},
 {kind:'bush-flowers',x:1220,y:1240,w:58},{kind:'tree-purple',x:820,y:1260,w:82},
 {kind:'tree-green',x:1120,y:1260,w:82}];
/* v1690 FPS root: every wall sector/gate/building/tree was resampled
 from its full webp every frame, unculled. Pieces are prescaled once
 per size bucket and blitted; off-view pieces are skipped; a piece
 hiding the hero fades so body+label never split. */
const _scaled1690=new Map();let _view1690=null;
function scaled1690(name,im,dw,dh){
 const bw=Math.max(8,Math.round(dw/24)*24),bh=Math.max(8,Math.round(dh/24)*24);
 const key=name+'|'+bw+'x'+bh;let c=_scaled1690.get(key);
 if(!c){c=document.createElement('canvas');c.width=bw;c.height=bh;
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;
  g.imageSmoothingQuality='medium';g.drawImage(im,0,0,bw,bh);
  if(_scaled1690.size>220)_scaled1690.clear();
  _scaled1690.set(key,c)}
 return c}
function blit1690(name,im,dx,dy,dw,dh,depthY){
 if(_view1690&&(dx+dw<_view1690[0]||dx>_view1690[1]||
  dy+dh<_view1690[2]||dy>_view1690[3]))return;
 /* v1693 fade only when the hero is just behind the piece base
    (doorway/wall foot); a hero far north of a roof/wall stays
    occluded instead of showing through it */
 const fade=hero&&depthY>hero.y+12&&depthY-hero.y<210&&
  hero.x>dx&&hero.x<dx+dw&&hero.y>dy&&hero.y<dy+dh;
 const c=scaled1690(name,im,dw,dh);
 if(fade){x.save();x.globalAlpha=0.45}
 if(_view1690&&(dx<_view1690[0]||dy<_view1690[2]||
   dx+dw>_view1690[1]||dy+dh>_view1690[3])){
  /* v1693 raster only the visible part: wall/building dest rects
     are 2-3x the view, the off-view part was still blended */
  const cx0=Math.max(dx,_view1690[0]),cy0=Math.max(dy,_view1690[2]);
  const cx1=Math.min(dx+dw,_view1690[1]),cy1=Math.min(dy+dh,_view1690[3]);
  if(cx1>cx0&&cy1>cy0)
   x.drawImage(c,(cx0-dx)/dw*c.width,(cy0-dy)/dh*c.height,
    (cx1-cx0)/dw*c.width,(cy1-cy0)/dh*c.height,cx0,cy0,cx1-cx0,cy1-cy0);
 }else x.drawImage(c,dx,dy,dw,dh);
 if(fade)x.restore()}
let _shadow1693=null;
function shadowSprite1693(){if(_shadow1693)return _shadow1693;
 const c=document.createElement('canvas');c.width=96;c.height=24;
 const g=c.getContext('2d');const gr=g.createRadialGradient(48,12,2,48,12,46);
 gr.addColorStop(0,'rgba(20,30,16,.34)');gr.addColorStop(1,'rgba(20,30,16,0)');
 g.fillStyle=gr;g.save();g.translate(48,12);g.scale(1,.25);
 g.beginPath();g.arc(0,0,46,0,7);g.fill();g.restore();
 return _shadow1693=c}
function drawBox(name,box){
 const im=img(name);if(!im.complete||!im.naturalWidth)return;
 blit1690(name,im,X(box[0]),X(box[1]),X(box[2]-box[0]),X(box[3]-box[1]),X(box[3]))}
function drawPiece(name,cx,baseY,w){
 const im=img(name);if(!im.complete||!im.naturalWidth)return;
 const h=w*im.naturalHeight/im.naturalWidth;
 blit1690(name,im,X(cx-w/2),X(baseY)-h,X(w),h,X(baseY))}
function drawPieceRot(name,cx,baseY,w,ang){
 const im=img(name);if(!im.complete||!im.naturalWidth)return;
 const h=w*im.naturalHeight/im.naturalWidth,dx=X(cx-w/2),dy=X(baseY)-h;
 if(_view1690&&(dx+X(w)<_view1690[0]-160||dx>_view1690[1]+160||dy+h<_view1690[2]-160||dy>_view1690[3]+160))return;
 const c=scaled1690(name,im,X(w),h);x.save();x.translate(X(cx),X(baseY)-h/2);
 x.rotate(ang);x.drawImage(c,-X(w)/2,-h/2,X(w),h);x.restore()}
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
let openDoorId=null,clockMin=-1,clockTxt='',clockW=0,_auFrame1693=0;
const ents=[],dyn=[];
drawCity=function(cam){
 const h=hour1693(),night=nightAmt(h),dn=night>.5?'night':'day';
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
 /* v1693 complete round wall from fresh wall pieces along the
    reference ellipse, turrets on the wall, four gates in the wall */
 for(let i=0;i<44;i++){const a=i/44*Math.PI*2;
  const ga=Math.min(Math.abs(((a+Math.PI)%(Math.PI/2))-Math.PI/4),9);
  const dGate=Math.min(...[0,Math.PI/2,Math.PI,Math.PI*1.5].map(g2=>Math.abs(Math.atan2(Math.sin(a-g2),Math.cos(a-g2)))));
  if(dGate<.16)continue;
  const wx=960+Math.cos(a)*905,wy=705+Math.sin(a)*625;
  const tang=Math.atan2(Math.cos(a)*625,-Math.sin(a)*905);
  const piece=(i%3===0)?'pxd-wall-curved.webp':(i%3===1?'pxd-wall-straight.webp':'pxd-wall-straight-flipped.webp');
  push(X(wy+34),()=>drawPieceRot(piece,wx,wy+44,192,tang*.10))}
 for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;
  const tx=960+Math.cos(a)*905,ty=705+Math.sin(a)*625;
  push(X(ty+58),()=>drawPiece('pxd-turret-purple-roof.webp',tx,ty+58,88))}
 for(const gt of[[960,178,'north'],[960,1348,'south'],[58,672,'west'],[1862,648,'east']]){
  const gd=Math.hypot(hero.x-X(gt[0]),hero.y-X(gt[1]-58));
  const gst=gd<300?'open':'half';
  push(X(gt[1]),()=>drawPiece('pxd-gate-'+gst+'.webp',gt[0],gt[1],172))}
 push(X(770),()=>drawPiece('pxd-bridge-arched.webp',1332,772,175));
 for(const wf of[[1445,412],[1352,662],[1240,842]])
  push(X(wf[1]),()=>drawPiece('pxd-waterfall.webp',wf[0],wf[1],86));
 push(X(745),()=>{drawPiece('pxd-fountain-basin.webp',960,745,305);
  const bob=Math.sin(T*1.7)*7;
  drawPiece('pxd-fountain-crystal-main.webp',960,672+bob/K,132);
  for(let i=0;i<4;i++){const a=T*.7+i*1.57;
   drawPiece('pxd-crystal-floating-'+(i+1)+'.webp',
    960+Math.cos(a)*118,600+Math.sin(a)*26+Math.sin(T*2.1+i*1.4)*8,44)}});
 for(const id of BIDS){const d=BLD[id];
  if(X(d.c)<vx0||X(d.c)>vx1||X(d.base)<vy0||X(d.base)>vy1+160)continue;
  const doorState=entranceAnim&&entranceAnim.b&&entranceAnim.b.id===id?'open':
   (near&&near.type==='entrance'&&near.b.id===id?'half':'closed');
  if(doorState!=='closed'&&openDoorId!==id){openDoorId=id;doorSound(id,true)}
  if(doorState==='closed'&&openDoorId===id)openDoorId=null;
  push(X(d.base),()=>{const px=PX[id],w=PXW[id],h=w*px.aspect;
   const dx=X(d.c-w/2),dy=X(d.base+34)-X(h),dw=X(w),dh=X(h);
   const baseIm=img(px.base);
   if(baseIm.complete&&baseIm.naturalWidth)
    blit1690(px.base,baseIm,dx,dy,dw,dh,X(d.base));
   const rel=(rec,alpha,bobY)=>{const im=img(rec[0]);
    if(!im.complete||!im.naturalWidth)return;
    if(alpha!==undefined&&alpha<1){x.save();x.globalAlpha=alpha}
    blit1690(rec[0],im,dx+rec[1]*dw,dy+rec[2]*dh+(bobY||0),
     rec[3]*dw,rec[4]*dh,X(d.base));
    if(alpha!==undefined&&alpha<1)x.restore()};
   px.glow.forEach((g,gi)=>{if(night<.25&&id!=='ench'&&id!=='smith'&&id!=='alch')return;
    const bob=(id==='ench'&&gi>=2)?Math.sin(T*2+gi*1.35)*9:0;
    rel(g,.72+.28*Math.sin(T*2.6+gi*1.7+d.c),bob)});
   if(px.door[doorState])rel(px.door[doorState])})}
 for(const n of NATURE){const wx=X(n.x),wy=X(n.y);
  if(wx<vx0||wx>vx1||wy<vy0||wy>vy1)continue;
  push(wy,()=>{const sway=n.kind.startsWith('tree')?Math.sin(T*1.3+n.ph)*2:0;
   const _sw=X(n.w)*.62;
   if(n.kind.startsWith('tree'))x.drawImage(shadowSprite1693(),wx-_sw/2,X(n.y)-4,_sw,15);
   drawPiece('pxd-'+n.kind+'.webp',n.x+sway/K,n.y,n.w)})}
 for(const n of OUTSIDE){const wx=X(n.x),wy=X(n.y);
  if(wx<vx0||wx>vx1||wy<vy0||wy>vy1)continue;
  push(wy,()=>drawPiece('pxd-'+n.kind+'.webp',n.x+Math.sin(T*1.2+n.ph)*1.5,n.y,n.w))}
 for(const p of PROPS_AT)push(X(p.y),()=>drawPiece('pxd-'+p.kind+'.webp',p.x,p.y,p.w));
 for(const l of LAMPS)push(X(l[1]),()=>drawPiece('pxd-lamp.webp',l[0],l[1],22));
 const top=cam.y-cam.viewH/2;
 /* v1693 all 11 NPCs + cats were drawn every frame even off-view
    (body+label+shadowBlur); cull to the view with label margin */
 const _inView1693=(px,py)=>px>vx0-40&&px<vx1+40&&py>vy0-40&&py<vy1+160;
 for(const n of placeNpcs())if(n.y>top+56&&_inView1693(n.x,n.y))
  dyn.push({depth:n.y,kind:2,n});
 for(const c of CATS)if(c.scene==='city'&&c.y>top+36&&_inView1693(c.x,c.y))
  dyn.push({depth:c.y,kind:3,c});
 for(const rp of remotePlayers.values())
  if(rp.scene==='city'&&rp.y>top+56&&_inView1693(rp.x,rp.y))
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
  x.drawImage(glow,X(960)-90,X(540)-90,180,180);
  if(night>.03)for(const l of LAMPS){
   if(X(l[0])<vx0-120||X(l[0])>vx1+120||X(l[1])<vy0-160||X(l[1])>vy1+120)continue;
   x.globalAlpha=night*(.55+Math.sin(T*7+l[0])*.05);
   x.drawImage(glow,X(l[0])-58,X(l[1])-92,116,116)}
  x.restore()}
 const water=img('sheet-water-8f.webp');
 if(water.complete&&water.naturalWidth){const fw=water.naturalWidth/8;
  const fr=Math.floor(T*8)%8;
  for(const p of[[1450,400],[1395,465],[1340,535],[1358,665],[1385,712],[1280,800],[1180,868]]){
   if(X(p[0])<vx0-80||X(p[0])>vx1+80||X(p[1])<vy0-80||X(p[1])>vy1+80)continue;
   x.drawImage(water,fr*fw,0,fw,water.naturalHeight,X(p[0])-40,X(p[1])-22,80,44)}}
 if(smoke.complete&&smoke.naturalWidth)for(let i=0;i<4;i++){
  const q=(T*.008+i/4)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+360)-180,
   ey=cam.y-cam.viewH/2+40+i*36;
  x.save();x.globalAlpha=.20;x.drawImage(smoke,ex,ey,300,110);x.restore()}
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
 /* v1693 duplicate gate label removed: drawGateGlow labels it */
 if(auStarted&&(_auFrame1693=(_auFrame1693+1)%6)===0){const prox=(px,py,r)=>Math.max(0,1-Math.hypot(hero.x-px,hero.y-py)/r);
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
window.__ashCityNative1693={name:'Ash City',fa:'شهر خاکستر',native:true,
 pixelModern:true,living:true,buildings:11,world:[2560,1920],gatesInWall:true,
 gateRoads:true,smallBridge:true,pieces:Object.keys(imgs).length};
})();
