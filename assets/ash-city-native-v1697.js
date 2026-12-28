/* v1697 Ash City: Eron ordered revert to old method («ول کن برمیگردیم روش قدیم») — v1696 photo-sprite wall/gates removed, old 28-sector wall + pxd gates + purple turrets + minimap1694 restored exactly as v1695; v1695 FPS/rectangle/particle/button fault roots kept
   v1694 Ash City pixel-modern living city: all 11 buildings are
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
 guild:{c:472,base:517,door:[505,480],hw:113},
 pvp:{c:760,base:385,door:[760,350],hw:94},
 ench:{c:1160,base:490,door:[1140,470],hw:90},
 temple:{c:1383,base:365,door:[1360,360],hw:92},
 clinic:{c:1498,base:553,door:[1485,525],hw:79},
 guard:{c:1665,base:797,door:[1665,800],hw:63},
 market:{c:1325,base:996,door:[1320,975],hw:99},
 stable:{c:569,base:1170,door:[565,1145],hw:126},
 inn:{c:642,base:868,door:[615,870],hw:92},
 alch:{c:428,base:777,door:[430,785],hw:74},
 smith:{c:355,base:957,door:[360,940],hw:74}};
const GATEP={north:[960,190],south:[960,1255],west:[122,625],east:[1798,600]};
const RIVER=[[1560,300],[1490,345],[1445,395],[1395,455],[1335,525],[1315,590],[1355,655],[1385,705],[1320,765],[1235,825],[1160,875],[1125,905]]; /* v1694 complete river: source+falls+pool+culvert+falls+bridge+stream+pond, same spline as ground */
const WALLSECTORS=[["wall1694-00.webp", 1801.3, 677.9, 72.5, 223.9, 853.7], ["wall1694-01.webp", 1736.0, 797.1, 107.0, 219.2, 972.1], ["wall1694-02.webp", 1638.4, 909.7, 138.4, 209.8, 1081.6], ["wall1694-03.webp", 1512.7, 1011.3, 165.6, 196.0, 1177.6], ["wall1694-04.webp", 1363.8, 1097.5, 187.3, 178.3, 1256.1], ["wall1694-05.webp", 1197.8, 1165.1, 202.7, 157.6, 1314.1], ["wall1694-06.webp", 1021.6, 1211.1, 211.1, 134.6, 1349.2], ["wall1694-07.webp", 687.3, 1211.1, 211.1, 134.6, 1349.2], ["wall1694-08.webp", 519.5, 1165.1, 202.7, 157.6, 1314.1], ["wall1694-09.webp", 368.9, 1097.5, 187.3, 178.3, 1256.1], ["wall1694-10.webp", 241.8, 1011.3, 165.6, 196.0, 1177.6], ["wall1694-11.webp", 143.1, 909.7, 138.4, 209.8, 1081.6], ["wall1694-12.webp", 77.0, 797.1, 107.0, 219.2, 972.1], ["wall1694-13.webp", 46.2, 677.9, 72.5, 223.9, 853.7], ["wall1694-14.webp", 46.2, 474.9, 72.5, 221.2, 646.3], ["wall1694-15.webp", 77.0, 361.7, 107.0, 215.2, 527.9], ["wall1694-16.webp", 143.1, 258.5, 138.4, 205.8, 418.4], ["wall1694-17.webp", 241.8, 170.8, 165.6, 192.0, 322.4], ["wall1694-18.webp", 368.9, 102.1, 187.3, 174.3, 243.9], ["wall1694-19.webp", 519.5, 55.3, 202.7, 153.6, 185.9], ["wall1694-20.webp", 687.3, 32.3, 211.1, 130.6, 150.8], ["wall1694-21.webp", 1021.6, 32.3, 211.1, 130.6, 150.8], ["wall1694-22.webp", 1197.8, 55.3, 202.7, 153.6, 185.9], ["wall1694-23.webp", 1363.8, 102.1, 187.3, 174.3, 243.9], ["wall1694-24.webp", 1512.7, 170.8, 165.6, 192.0, 322.4], ["wall1694-25.webp", 1638.4, 258.5, 138.4, 205.8, 418.4], ["wall1694-26.webp", 1736.0, 361.7, 107.0, 215.2, 527.9], ["wall1694-27.webp", 1801.3, 474.9, 72.5, 221.2, 646.3]];
const imgs={};
function img(name){if(!imgs[name]){const im=new Image();
 im.decoding='async';im.src='assets/ash-city/'+name;if(typeof plateReady==='function')plateReady(im);
 imgs[name]=im}return imgs[name]}
const BIDS=Object.keys(BLD);
const PXW={"guild": 315, "pvp": 260, "ench": 250, "temple": 255, "clinic": 220, "guard": 175, "market": 275, "stable": 350, "inn": 255, "alch": 205, "smith": 205};
const PX={"guild":{"base":"px-guild.webp","aspect":1.1352,"door":{"half":["px-guild-door-half.webp",0.4974,0.6497,0.21,0.2509],"open":["px-guild-door-open.webp",0.4974,0.615,0.21,0.2855]},"glow":[],"baseNight":"px-guild-night.webp"},"pvp":{"base":"px-pvp.webp","aspect":1.2311,"door":{"half":["px-pvp-door-half.webp",0.3672,0.6018,0.2669,0.2718],"open":["px-pvp-door-open.webp",0.3672,0.5701,0.2669,0.3035]},"glow":[],"baseNight":"px-pvp-night.webp"},"ench":{"base":"px-ench.webp","aspect":1.4478,"door":{"half":["px-ench-door-half.webp",0.34,0.6779,0.1632,0.174],"open":["px-ench-door-open.webp",0.34,0.6779,0.1632,0.174]},"glow":[["px-ench-glow2.webp",0.4351,0.0015,0.1632,0.174],["px-ench-glow3.webp",0.2811,0.2456,0.0298,0.0348],["px-ench-glow4.webp",0.7026,0.1431,0.0589,0.0784],["px-ench-glow5.webp",0.7055,0.301,0.0561,0.0647],["px-ench-glow6.webp",0.7658,0.2328,0.0348,0.0515]],"baseNight":"px-ench-night.webp"},"temple":{"base":"px-temple.webp","aspect":1.0671,"door":{"half":["px-temple-door-half.webp",0.2604,0.4234,0.2995,0.4332],"open":["px-temple-door-open.webp",0.2604,0.4234,0.2995,0.4332]},"glow":[],"baseNight":"px-temple-night.webp"},"clinic":{"base":"px-clinic.webp","aspect":1.2633,"door":{"half":["px-clinic-door-half.webp",0.318,0.4956,0.2502,0.2814],"open":["px-clinic-door-open.webp",0.318,0.4956,0.2502,0.2814]},"glow":[],"baseNight":"px-clinic-night.webp"},"guard":{"base":"px-guard.webp","aspect":1.2588,"door":{"half":["px-guard-door-half.webp",0.3916,0.5431,0.2168,0.3149],"open":["px-guard-door-open.webp",0.3916,0.5431,0.2168,0.3149]},"glow":[],"baseNight":"px-guard-night.webp"},"market":{"base":"px-market.webp","aspect":1.027,"door":{"half":["px-market-door-half.webp",0.3966,0.5574,0.168,0.247],"open":["px-market-door-open.webp",0.3966,0.5574,0.168,0.247]},"glow":[],"baseNight":"px-market-night.webp"},"stable":{"base":"px-stable.webp","aspect":0.9298,"door":{"half":["px-stable-door-half.webp",0.4844,0.3215,0.159,0.278],"open":["px-stable-door-open.webp",0.332,0.3215,0.3115,0.278]},"glow":[],"baseNight":"px-stable-night.webp"},"inn":{"base":"px-inn.webp","aspect":1.2566,"door":{"half":["px-inn-door-half.webp",0.2907,0.6495,0.2042,0.2492],"open":["px-inn-door-open.webp",0.2907,0.6495,0.2042,0.2492]},"glow":[],"baseNight":"px-inn-night.webp"},"alch":{"base":"px-alch.webp","aspect":1.2649,"door":{"half":["px-alch-door-half.webp",0.3964,0.6562,0.2258,0.2415],"open":["px-alch-door-open.webp",0.3964,0.6562,0.2258,0.2415]},"glow":[],"baseNight":"px-alch-night.webp"},"smith":{"base":"px-smith.webp","aspect":0.9434,"door":{"half":["px-smith-door-half.webp",0.4019,0.5049,0.179,0.2327],"open":["px-smith-door-open.webp",0.4019,0.5049,0.2462,0.2327]},"glow":[["px-smith-glow2.webp",0.1384,-0.1382,0.2102,0.2116]],"baseNight":"px-smith-night.webp"}};
for(const id of BIDS){img(PX[id].base); /* night base lazy: decode on first night frame, not at entry */
 for(const st in PX[id].door)img(PX[id].door[st][0]);
 for(const g of PX[id].glow)img(g[0])}
for(const ws of WALLSECTORS)img(ws[0]);
for(const p of['fence-hay'])img('pxd-'+p+'.webp');
for(const p of['gate-open','gate-half','gate-closed','turret-purple-roof',
 'bridge-arched','fountain-basin','fountain-crystal-main','crystal-floating-1',
 'crystal-floating-2','crystal-floating-3','crystal-floating-4','waterfall',
 'tree-purple','tree-green','bush-flowers','rock-crystal','lamp','bench',
 'barrel','crate-sack','cart','signpost','flag-banner','fence','hay-bale',
 'crystal-cluster','crystal-shard-single'])
 img('pxd-'+p+'.webp');
['ground-day.webp','ground-night.webp','light_sharp.png',
 'sprite-smoke.png','sprite-spark.png','sheet-butterfly-8f.png',
 'sprite-bird.png','sprite-leaf.png','sheet-water-8f.webp','minimap-city1694.webp'].forEach(img);
for(const b of B){const d=BLD[b.id];if(!d)continue;
 b.x=X(d.door[0]);b.y=X(d.base);b.door1694=[X(d.door[0]),X(d.door[1])];
 b.fp=[X(d.c-d.hw),X(d.c+d.hw),X(d.base-150)];
 b.npcAt=[X(d.door[0]+105),X(d.door[1]+58)]}
FOUNTAIN.x=X(960);FOUNTAIN.y=X(640);FOUNTAIN.r=X(150);
for(const g of GATES){const p=GATEP[g.id];if(p){g.x=X(p[0]);g.y=X(p[1])}}
for(const n of npcs)if(n.scene==='city'&&n.b&&BLD[n.b.id]){
 n.home=n.b.npcAt[0];n.homeY=n.b.npcAt[1];n.x=n.home;n.y=n.homeY;n.range=36}
const _npcState1694=npcState;
npcState=function(n){const st=_npcState1694(n);
 if(n&&n.scene==='city'&&n.b&&BLD[n.b.id]){const d=BLD[n.b.id];
  if(st.x>X(d.c-d.hw)-24&&st.x<X(d.c+d.hw)+24&&st.y<X(d.base+14))st.y=X(d.base+14)}
 return st};
for(const c of CATS)if(c.scene==='city'){c.home=[X(960),X(820)];
 c.box=[X(800),X(1240),X(800),X(900)];c.x=c.home[0]+(c.a-2)*70;c.y=c.home[1];
 c.tx=c.x;c.ty=c.y}
window.__worldProps1393=[];
const prevEntranceX=entranceX,prevEntranceY=window.entranceY;
entranceX=function(b){return b&&b.door1694?b.door1694[0]:prevEntranceX(b)};
window.entranceY=function(b){return b&&b.door1694?b.door1694[1]+14:
 (prevEntranceY?prevEntranceY(b):b.y+34)};
window.__cityBody993=function(){return null};
function segDist(px,py,a,b){const vx=b[0]-a[0],vy=b[1]-a[1];
 const t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy)));
 return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t))}
const prevSolid=solidAt;
solidAt=function(x0,y0){
 if(scene!=='city')return prevSolid(x0,y0);
 const px=x0/K,py=y0/K;
 /* v1694 stage 9: no invisible walls. Wall solid = visible stone
    band only; gate corridors and outside-wall ground are open. */
 const ellO=((px-960)/900)**2+((py-720)/610)**2;
 const ellI=((px-960)/858)**2+((py-720)/574)**2;
 const inGate=(Math.abs(px-960)<62&&(py<235||py>1185))||
  (Math.abs(py-600)<58&&(px<245||px>1675));
 if(!inGate&&ellO<1.04&&ellI>0.97)return true;
 if(ellO>1.42)return true; /* cliff/map edge only */
 for(const id of BIDS){const d=BLD[id];
  if(Math.abs(px-d.c)<PXW[id]*.36&&py>d.base-58&&py<d.base+8){
   if(Math.abs(px-d.door[0])<44&&py>d.base-66)return false;
   return true}}
 const fx=(px-960)/132,fy=(py-655)/90;
 if(fx*fx+fy*fy<1)return true; /* fountain basin only */
 const onBridge=((px-1332)/82)**2+((py-752)/46)**2<1||
  (px>1240&&px<1450&&Math.abs(py-600)<36);
 if(!onBridge)for(let i=0;i<RIVER.length-1;i++)
  if(segDist(px,py,RIVER[i],RIVER[i+1])<30)return true;
 const _now1694=Date.now();
 if(!solidAt._npc1694||_now1694-solidAt._npcAt1694>120){
  solidAt._npc1694=placeNpcs();solidAt._npcAt1694=_now1694}
 for(const n of solidAt._npc1694){const dx=x0-n.x,dy=y0-n.y;
  if(dx*dx+dy*dy<256)return true}
 return false};
if(scene==='city'&&solidAt(hero.x,hero.y)){hero.x=X(960);hero.y=X(850)}
function hour1694(){return ((Date.now()/1000)%1800)/1800*24}
window.__gameHour1681=hour1694;
function nightAmt(h){return h>=19.5||h<5?1:(h>18?(h-18)/1.5:(h<6.5?(6.5-h)/1.5:0))}
/* v1694 stages 7-8: explicit separate living details, clear of
   roads/doors/river (verified in composite + BFS access test) */
const NATURE=[["tree-green", 1396, 1093, 67, 1.19], ["bush-flowers", 188, 536, 43, 0.64], ["bush-flowers", 879, 1088, 47, 1.07], ["tree-purple", 207, 816, 89, 1.78], ["tree-green", 1158, 1259, 67, 1.35], ["rock-crystal", 1109, 1255, 35, 4.92], ["rock-crystal", 166, 710, 46, 5.73], ["tree-green", 1544, 875, 86, 2.53], ["tree-green", 1223, 1190, 78, 0.9], ["bush-flowers", 852, 938, 42, 3.03], ["tree-green", 759, 1239, 83, 4.0], ["tree-green", 901, 960, 76, 3.12], ["bush-flowers", 161, 844, 58, 0.59], ["tree-green", 1535, 945, 90, 4.01], ["bush-flowers", 1689, 516, 59, 4.5], ["bush-flowers", 900, 1270, 50, 4.42], ["tree-green", 1392, 1153, 85, 1.72], ["rock-crystal", 894, 1002, 51, 3.06], ["tree-purple", 1638, 969, 91, 1.84], ["bush-flowers", 1099, 1029, 57, 3.29], ["bush-flowers", 1041, 1186, 41, 4.36], ["tree-purple", 852, 1222, 83, 5.54], ["rock-crystal", 811, 1069, 50, 0.79], ["bush-flowers", 210, 923, 54, 1.66], ["tree-green", 1166, 1147, 90, 2.09], ["tree-purple", 1566, 1000, 77, 3.21], ["bush-flowers", 809, 1266, 44, 3.31], ["tree-green", 1138, 1081, 80, 5.82], ["bush-flowers", 201, 767, 57, 1.72], ["tree-green", 1215, 1079, 87, 2.53], ["bush-flowers", 229, 695, 52, 3.73], ["tree-purple", 1449, 1101, 89, 0.48], ["bush-flowers", 839, 1116, 59, 2.35], ["rock-crystal", 204, 874, 35, 5.1], ["tree-green", 1019, 998, 63, 2.12], ["tree-green", 1685, 968, 68, 1.63], ["tree-green", 1528, 1032, 71, 4.2], ["bush-flowers", 1609, 1022, 41, 3.03], ["tree-green", 1522, 1122, 62, 0.34], ["tree-purple", 1074, 1133, 70, 2.62], ["tree-purple", 1107, 1198, 80, 5.52], ["tree-green", 253, 464, 82, 6.06], ["tree-purple", 1022, 1252, 70, 5.53], ["rock-crystal", 886, 1140, 47, 1.41], ["tree-purple", 878, 1045, 81, 4.17], ["tree-purple", 1589, 882, 71, 0.15], ["tree-green", 143, 777, 85, 6.01], ["tree-purple", 838, 1167, 69, 0.84], ["tree-purple", 838, 1014, 88, 3.81], ["bush-flowers", 1339, 1206, 40, 2.5], ["tree-purple", 797, 1118, 72, 1.2], ["bush-flowers", 1232, 1133, 42, 3.66], ["tree-green", 887, 912, 83, 2.79], ["tree-green", 1137, 1003, 90, 1.79], ["bush-flowers", 1651, 486, 49, 5.39], ["tree-green", 792, 1004, 79, 5.8], ["bush-flowers", 803, 939, 45, 1.71], ["bush-flowers", 1171, 1194, 45, 0.34], ["rock-crystal", 1576, 1051, 46, 4.77], ["tree-purple", 1038, 1077, 72, 1.42], ["bush-flowers", 237, 529, 49, 3.06], ["tree-green", 1031, 919, 81, 1.1], ["bush-flowers", 791, 1179, 40, 3.16], ["bush-flowers", 1286, 1183, 55, 6.2], ["rock-crystal", 1247, 1225, 48, 5.0], ["tree-purple", 851, 885, 82, 0.21], ["bush-flowers", 1585, 950, 44, 4.8], ["tree-green", 1021, 1121, 77, 0.93], ["tree-green", 1750, 864, 90, 1.59], ["bush-flowers", 1671, 437, 40, 0.11], ["bush-flowers", 1088, 1086, 58, 2.9], ["tree-green", 671, 1234, 86, 1.66], ["tree-green", 1049, 966, 71, 1.36], ["rock-crystal", 1514, 1073, 44, 2.47], ["tree-purple", 1056, 1036, 66, 2.8], ["tree-purple", 1445, 1164, 70, 4.4], ["tree-green", 1571, 1093, 78, 2.21], ["bush-flowers", 287, 1038, 44, 5.31], ["bush-flowers", 1387, 1197, 58, 5.18], ["tree-purple", 1656, 1017, 64, 0.23], ["bush-flowers", 674, 470, 47, 5.92], ["tree-purple", 897, 1212, 66, 5.03], ["tree-purple", 1118, 1152, 68, 3.16], ["tree-purple", 275, 734, 92, 4.08], ["bush-flowers", 189, 664, 43, 4.53], ["tree-green", 1067, 1245, 63, 1.2], ["tree-purple", 1303, 1228, 89, 4.98], ["tree-purple", 268, 670, 64, 2.61], ["rock-crystal", 1732, 525, 37, 0.2], ["bush-flowers", 718, 1252, 48, 4.16], ["bush-flowers", 266, 420, 55, 4.57], ["bush-flowers", 1524, 989, 54, 1.17]].map(a=>({kind:a[0],x:a[1],y:a[2],w:a[3],ph:a[4]}));
const OUTSIDE=[["tree-green", 204, 1190, 84, 2.79], ["tree-green", 495, 157, 100, 4.02], ["tree-green", 610, 104, 88, 3.25], ["rock-crystal", 1821, 1141, 43, 5.6], ["tree-purple", 1171, 105, 92, 4.64], ["bush-flowers", 401, 50, 64, 1.3], ["bush-flowers", 1548, 58, 67, 3.6], ["bush-flowers", 196, 200, 72, 3.08], ["rock-crystal", 201, 1124, 66, 3.42], ["bush-flowers", 855, 69, 56, 6.1], ["tree-purple", 1841, 944, 80, 1.0], ["tree-green", 139, 356, 109, 0.73], ["tree-purple", 1846, 919, 92, 2.9], ["tree-green", 46, 863, 92, 4.44], ["tree-green", 1182, 1394, 89, 5.62], ["bush-flowers", 1527, 67, 60, 3.58], ["tree-green", 378, 1379, 72, 3.24], ["tree-green", 252, 289, 91, 1.64], ["rock-crystal", 1403, 142, 44, 2.27], ["tree-purple", 1849, 508, 84, 3.65], ["bush-flowers", 369, 104, 60, 0.37], ["bush-flowers", 1860, 1121, 53, 1.89], ["rock-crystal", 1165, 71, 50, 0.82], ["bush-flowers", 555, 104, 68, 0.69], ["bush-flowers", 1703, 331, 52, 1.81], ["tree-green", 1315, 1407, 110, 0.1], ["tree-purple", 1308, 1381, 81, 5.14], ["rock-crystal", 754, 1372, 71, 0.24], ["bush-flowers", 1884, 484, 60, 2.29], ["tree-purple", 840, 1410, 68, 5.65], ["tree-green", 1648, 1323, 104, 2.68], ["tree-purple", 1784, 1115, 98, 1.15], ["tree-green", 556, 1302, 85, 6.27], ["tree-green", 121, 1226, 84, 5.43], ["rock-crystal", 486, 57, 54, 3.31], ["rock-crystal", 414, 1246, 58, 3.73], ["bush-flowers", 241, 171, 61, 1.26], ["tree-green", 1752, 1213, 105, 5.17], ["tree-green", 1554, 1291, 99, 3.44], ["rock-crystal", 294, 1335, 68, 2.89], ["tree-green", 1839, 367, 84, 5.45], ["bush-flowers", 235, 1213, 53, 1.03], ["rock-crystal", 872, 61, 53, 5.12], ["tree-purple", 54, 392, 85, 4.94], ["tree-green", 592, 1357, 99, 3.33], ["bush-flowers", 1158, 1366, 45, 4.21], ["bush-flowers", 30, 383, 43, 1.85], ["tree-purple", 792, 1383, 79, 3.11], ["rock-crystal", 651, 107, 47, 4.49], ["tree-green", 292, 123, 82, 5.87], ["rock-crystal", 1286, 1370, 69, 3.01], ["bush-flowers", 250, 242, 48, 2.89], ["rock-crystal", 1121, 1404, 59, 5.48], ["tree-purple", 100, 326, 82, 0.95], ["bush-flowers", 1756, 241, 72, 0.38], ["tree-green", 1793, 208, 92, 4.71], ["bush-flowers", 1591, 174, 45, 6.07], ["bush-flowers", 1768, 1145, 69, 2.7], ["rock-crystal", 1657, 113, 45, 1.22], ["rock-crystal", 1878, 975, 49, 4.22], ["rock-crystal", 601, 125, 43, 1.67], ["rock-crystal", 1731, 1283, 62, 1.38], ["tree-green", 1872, 361, 86, 6.06], ["rock-crystal", 266, 1256, 64, 5.31], ["tree-purple", 1223, 25, 86, 1.21], ["tree-green", 68, 350, 95, 4.48], ["tree-purple", 358, 81, 82, 1.81], ["tree-green", 438, 1327, 97, 3.3], ["tree-purple", 1277, 1402, 79, 4.45], ["tree-purple", 117, 1238, 69, 3.97], ["tree-green", 29, 306, 96, 4.84], ["rock-crystal", 155, 183, 57, 1.74], ["bush-flowers", 626, 1399, 50, 0.95], ["tree-green", 237, 1225, 107, 2.39], ["tree-green", 229, 1255, 72, 6.2], ["bush-flowers", 1823, 961, 49, 2.02], ["tree-green", 100, 317, 80, 3.47], ["tree-green", 1373, 106, 85, 6.02], ["bush-flowers", 1883, 280, 45, 3.84], ["tree-green", 1372, 1318, 86, 0.87], ["tree-green", 452, 1316, 75, 0.56], ["tree-purple", 1257, 71, 102, 4.08], ["tree-purple", 71, 516, 84, 3.69], ["tree-green", 1711, 1130, 89, 5.01], ["tree-green", 583, 1393, 68, 6.16], ["rock-crystal", 1127, 1393, 45, 4.13], ["rock-crystal", 88, 229, 46, 2.12], ["rock-crystal", 213, 133, 63, 6.13], ["tree-purple", 346, 134, 92, 1.68], ["tree-green", 1516, 1310, 86, 4.65], ["bush-flowers", 1528, 196, 57, 1.07], ["tree-green", 1297, 116, 71, 3.61], ["tree-purple", 1242, 76, 75, 0.91], ["rock-crystal", 584, 1347, 68, 1.72], ["rock-crystal", 27, 694, 47, 6.17], ["rock-crystal", 168, 207, 52, 3.08], ["rock-crystal", 460, 1299, 44, 1.18], ["tree-green", 1871, 429, 104, 5.36], ["rock-crystal", 1750, 386, 42, 1.61], ["tree-purple", 567, 1367, 97, 3.29], ["tree-purple", 1402, 32, 110, 0.37], ["bush-flowers", 1586, 1250, 54, 5.91], ["rock-crystal", 372, 216, 66, 0.0], ["tree-purple", 1861, 1043, 106, 5.89], ["tree-purple", 168, 280, 86, 0.44], ["rock-crystal", 1463, 123, 61, 2.94], ["bush-flowers", 1309, 107, 53, 0.21], ["tree-purple", 544, 73, 83, 5.1], ["bush-flowers", 117, 1045, 53, 5.45], ["tree-purple", 251, 220, 107, 0.03], ["tree-purple", 1105, 64, 88, 0.07], ["tree-green", 297, 126, 76, 1.69], ["tree-green", 243, 210, 88, 0.85], ["tree-purple", 185, 149, 89, 4.48], ["tree-purple", 136, 343, 80, 5.68]].map(a=>({kind:a[0],x:a[1],y:a[2],w:a[3],ph:a[4]}));
const OUTSIDE2=[["rock-crystal", 220, 1252, 84, 5.65], ["bush-flowers", 145, 126, 89, 1.81], ["tree-purple", 1736, 1257, 64, 3.8], ["rock-crystal", 75, 1265, 62, 1.59], ["tree-green", 1521, 90, 80, 2.85], ["rock-crystal", 1629, 45, 52, 3.75], ["rock-crystal", 1699, 132, 88, 1.68], ["bush-flowers", 473, 1361, 73, 2.59], ["bush-flowers", 135, 280, 72, 1.24], ["rock-crystal", 1341, 53, 88, 0.54], ["bush-flowers", 1886, 1318, 74, 5.43], ["bush-flowers", 1671, 1375, 88, 4.86], ["rock-crystal", 243, 75, 77, 4.56], ["tree-purple", 274, 1395, 92, 1.75], ["tree-green", 1768, 259, 52, 4.02], ["tree-purple", 109, 1368, 72, 1.79], ["tree-purple", 1507, 1331, 55, 1.72], ["bush-flowers", 35, 1122, 58, 3.31], ["rock-crystal", 1872, 1128, 64, 4.93], ["rock-crystal", 37, 236, 76, 6.07], ["tree-purple", 1886, 340, 91, 3.09], ["tree-green", 463, 90, 61, 2.86], ["tree-purple", 566, 33, 76, 3.46], ["bush-flowers", 255, 188, 93, 4.9], ["tree-purple", 320, 1303, 60, 1.53], ["rock-crystal", 35, 90, 51, 2.1], ["tree-purple", 1881, 182, 54, 2.04], ["rock-crystal", 358, 98, 79, 4.08], ["rock-crystal", 605, 1406, 61, 3.46], ["rock-crystal", 1780, 1409, 95, 5.5], ["rock-crystal", 1779, 31, 53, 0.61], ["rock-crystal", 1313, 1406, 47, 0.9], ["rock-crystal", 39, 366, 76, 2.59], ["tree-purple", 1890, 100, 69, 1.67], ["tree-purple", 1640, 1274, 71, 4.87], ["tree-purple", 371, 1399, 86, 3.53]].map(a=>({kind:a[0],x:a[1],y:a[2],w:a[3],ph:a[4]}));
const LAMPS=[[660, 575], [760, 540], [1240, 555], [1300, 655], [1030, 815], [900, 835], [700, 655], [560, 635], [1480, 775], [1560, 875], [1230, 995], [1050, 655], [820, 655], [1450, 445], [760, 445], [860, 470], [1080, 470], [700, 760], [1220, 760]];
const PROPS_AT=[{"kind": "bench", "x": 820, "y": 760, "w": 46}, {"kind": "bench", "x": 1105, "y": 760, "w": 46}, {"kind": "bench", "x": 820, "y": 520, "w": 46}, {"kind": "bench", "x": 1105, "y": 520, "w": 46}, {"kind": "barrel", "x": 640, "y": 620, "w": 30}, {"kind": "barrel", "x": 1285, "y": 905, "w": 30}, {"kind": "barrel", "x": 430, "y": 1010, "w": 30}, {"kind": "barrel", "x": 1500, "y": 1010, "w": 30}, {"kind": "crate-sack", "x": 1285, "y": 940, "w": 38}, {"kind": "crate-sack", "x": 760, "y": 1010, "w": 38}, {"kind": "crate-sack", "x": 560, "y": 620, "w": 38}, {"kind": "cart", "x": 1520, "y": 930, "w": 66}, {"kind": "cart", "x": 468, "y": 712, "w": 62}, {"kind": "signpost", "x": 1015, "y": 705, "w": 36}, {"kind": "signpost", "x": 905, "y": 1135, "w": 36}, {"kind": "signpost", "x": 760, "y": 705, "w": 36}, {"kind": "flag-banner", "x": 855, "y": 520, "w": 38}, {"kind": "flag-banner", "x": 1065, "y": 520, "w": 38}, {"kind": "flag-banner", "x": 855, "y": 820, "w": 38}, {"kind": "flag-banner", "x": 1065, "y": 820, "w": 38}, {"kind": "bench", "x": 872, "y": 905, "w": 46}, {"kind": "hay-bale", "x": 700, "y": 1185, "w": 46}, {"kind": "hay-bale", "x": 760, "y": 1150, "w": 42}, {"kind": "fence", "x": 790, "y": 1205, "w": 78}, {"kind": "fence-hay", "x": 430, "y": 1205, "w": 78}, {"kind": "crystal-cluster", "x": 1045, "y": 500, "w": 40}, {"kind": "crystal-cluster", "x": 1275, "y": 500, "w": 36}, {"kind": "crystal-shard-single", "x": 1045, "y": 545, "w": 28}, {"kind": "crystal-shard-single", "x": 1180, "y": 820, "w": 28}, {"kind": "rock-crystal", "x": 620, "y": 1240, "w": 44}, {"kind": "rock-crystal", "x": 1320, "y": 1240, "w": 44}, {"kind": "bush-flowers", "x": 700, "y": 1240, "w": 52}, {"kind": "bush-flowers", "x": 1220, "y": 1240, "w": 52}, {"kind": "tree-purple", "x": 820, "y": 1260, "w": 74}, {"kind": "tree-green", "x": 1120, "y": 1260, "w": 74}, {"kind": "barrel", "x": 1510, "y": 470, "w": 28}, {"kind": "crate-sack", "x": 300, "y": 560, "w": 36}, {"kind": "bench", "x": 1480, "y": 700, "w": 44}, {"kind": "signpost", "x": 1180, "y": 640, "w": 34}, {"kind": "flag-banner", "x": 960, "y": 300, "w": 36}, {"kind": "flag-banner", "x": 960, "y": 1120, "w": 36}];
/* v1690 FPS root: every wall sector/gate/building/tree was resampled
 from its full webp every frame, unculled. Pieces are prescaled once
 per size bucket and blitted; off-view pieces are skipped; a piece
 hiding the hero fades so body+label never split. */
const _scaled1690=new Map();let _view1690=null,_bs1695=1,_scaledPx1695=0;
const BBOX1695={"door_glow.png":[0.1445,0.1445,0.7148,0.7148],"light_sharp.png":[0.1445,0.1445,0.7148,0.7148],"px-clinic-door-half.webp":[0.0132,0.0093,0.9737,0.9815],"px-clinic-door-open.webp":[0.0132,0.0093,0.9737,0.9815],"px-clinic-night.webp":[0.0,0.0,0.9935,0.9082],"px-clinic.webp":[0.0,0.0,0.9935,0.9082],"px-stable-door-half.webp":[0.0375,0.0,0.9625,1.0],"px-temple-door-half.webp":[0.0104,0.0067,0.9792,0.9865],"px-temple-door-open.webp":[0.0104,0.0067,0.9792,0.9865],"pxd-barrel.webp":[0.0041,0.0031,0.9919,0.9938],"pxd-bench.webp":[0.0025,0.0027,0.995,0.9947],"pxd-bush-flowers.webp":[0.0024,0.0028,0.9953,0.9943],"pxd-cart.webp":[0.0021,0.0026,0.9958,0.9947],"pxd-crate-sack.webp":[0.0029,0.0026,0.9942,0.9947],"pxd-crystal-cluster.webp":[0.0037,0.0023,0.9926,0.9953],"pxd-crystal-floating-1.webp":[0.0333,0.0175,0.9333,0.9649],"pxd-crystal-floating-2.webp":[0.0323,0.0185,0.9355,0.963],"pxd-crystal-floating-3.webp":[0.0323,0.0182,0.9355,0.9636],"pxd-crystal-floating-4.webp":[0.0323,0.02,0.9355,0.96],"pxd-fence-hay.webp":[0.0023,0.0029,0.9955,0.9943],"pxd-fence.webp":[0.0031,0.0029,0.9938,0.9942],"pxd-flag-banner.webp":[0.0035,0.0022,0.9929,0.9956],"pxd-fountain-crystal-main.webp":[0.0052,0.0033,0.9896,0.9935],"pxd-hay-bale.webp":[0.0047,0.0049,0.9906,0.9901],"pxd-lamp-glow.webp":[0.0093,0.0023,0.9813,0.9954],"pxd-lamp.webp":[0.0075,0.0022,0.9851,0.9956],"pxd-rock-crystal.webp":[0.0024,0.0029,0.9952,0.9942],"pxd-signpost.webp":[0.0029,0.0026,0.9942,0.9948],"pxd-tree-green.webp":[0.0025,0.0022,0.995,0.9955],"pxd-wall-straight-flipped.webp":[0.0021,0.0034,0.9959,0.9932],"pxd-wall-straight.webp":[0.0021,0.0034,0.9959,0.9932],"sheet-butterfly-8f.png":[0.0117,0.0352,0.9644,0.8281],"sheet-flag-wave-8f.png":[0.013,0.0039,0.9707,0.9785],"sheet-water-8f.webp":[0.0013,0.0104,0.998,0.9792],"sprite-bird.png":[0.0312,0.1719,0.957,0.5977],"sprite-butterfly.png":[0.0938,0.0352,0.8164,0.8281],"sprite-droplet.png":[0.2266,0.0547,0.5508,0.9102],"sprite-flower-glow.png":[0.1953,0.1055,0.6133,0.875],"sprite-grass-tuft.png":[0.1211,0.2109,0.7109,0.7656],"sprite-leaf.png":[0.1953,0.0703,0.6133,0.8867],"sprite-smoke.png":[0.0547,0.0938,0.9062,0.8906],"sprite-spark.png":[0.0312,0.0312,0.9414,0.9414]};
function scaled1690(name,im,dw,dh){
 /* v1695 FPS root: cache was keyed in WORLD units (blit resampled
    ~1.38x to backing px every frame) and clear()ed ALL entries past
    220, so walking re-prescaled huge webps constantly (entry ~5 FPS,
    movement worst ~4). Now: prescale at backing size (1:1 blit),
    alpha-bbox cropped, LRU evict by pixel budget, never clear-all. */
 const bb=BBOX1695[name]||[0,0,1,1];
 const bw=Math.max(8,Math.round(dw*bb[2]*_bs1695/16)*16),
       bh=Math.max(8,Math.round(dh*bb[3]*_bs1695/16)*16);
 const key=name+'|'+bw+'x'+bh;let c=_scaled1690.get(key);
 if(c){_scaled1690.delete(key);_scaled1690.set(key,c);return c}
 c=document.createElement('canvas');c.width=bw;c.height=bh;
 const g=c.getContext('2d');g.imageSmoothingEnabled=true;
 g.imageSmoothingQuality='medium';
 g.drawImage(im,bb[0]*im.naturalWidth,bb[1]*im.naturalHeight,
  bb[2]*im.naturalWidth,bb[3]*im.naturalHeight,0,0,bw,bh);
 _scaled1690.set(key,c);_scaledPx1695+=bw*bh;
 while(_scaledPx1695>14000000&&_scaled1690.size>40){
  const k0=_scaled1690.keys().next().value,c0=_scaled1690.get(k0);
  _scaledPx1695-=c0.width*c0.height;_scaled1690.delete(k0)}
 return c}
function blit1690(name,im,dx,dy,dw,dh,depthY){
 const bb=BBOX1695[name]||[0,0,1,1];
 dx+=bb[0]*dw;dy+=bb[1]*dh;dw*=bb[2];dh*=bb[3];
 if(_view1690&&(dx+dw<_view1690[0]||dx>_view1690[1]||
  dy+dh<_view1690[2]||dy>_view1690[3]))return;
 const fade=hero&&depthY>hero.y+12&&depthY-hero.y<210&&
  hero.x>dx&&hero.x<dx+dw&&hero.y>dy&&hero.y<dy+dh;
 const c=scaled1690(name,im,dw/bb[2],dh/bb[3]);
 if(fade){x.save();x.globalAlpha=0.45}
 if(_view1690&&(dx<_view1690[0]||dy<_view1690[2]||
   dx+dw>_view1690[1]||dy+dh>_view1690[3])){
  const cx0=Math.max(dx,_view1690[0]),cy0=Math.max(dy,_view1690[2]);
  const cx1=Math.min(dx+dw,_view1690[1]),cy1=Math.min(dy+dh,_view1690[3]);
  if(cx1>cx0&&cy1>cy0)
   x.drawImage(c,(cx0-dx)/dw*c.width,(cy0-dy)/dh*c.height,
    (cx1-cx0)/dw*c.width,(cy1-cy0)/dh*c.height,cx0,cy0,cx1-cx0,cy1-cy0);
 }else x.drawImage(c,dx,dy,dw,dh);
 if(fade)x.restore()}
let _shadow1694=null;
function shadowSprite1694(){if(_shadow1694)return _shadow1694;
 const c=document.createElement('canvas');c.width=96;c.height=24;
 const g=c.getContext('2d');const gr=g.createRadialGradient(48,12,2,48,12,46);
 gr.addColorStop(0,'rgba(20,30,16,.34)');gr.addColorStop(1,'rgba(20,30,16,0)');
 g.fillStyle=gr;g.save();g.translate(48,12);g.scale(1,.25);
 g.beginPath();g.arc(0,0,46,0,7);g.fill();g.restore();
 return _shadow1694=c}
function drawBox(name,box){
 const im=img(name);if(!im.complete||!im.naturalWidth)return;
 blit1690(name,im,X(box[0]),X(box[1]),X(box[2]-box[0]),X(box[3]-box[1]),X(box[3]))}
function drawPiece(name,cx,baseY,w,flip){
 if(flip){const im=img(name);if(!im.complete||!im.naturalWidth)return;
  const h=w*im.naturalHeight/im.naturalWidth,dx=X(cx-w/2),dy=X(baseY)-h;
  if(_view1690&&(dx+X(w)<_view1690[0]||dx>_view1690[1]||dy+h<_view1690[2]||dy>_view1690[3]))return;
  const bb=BBOX1695[name]||[0,0,1,1];
  const c=scaled1690(name,im,X(w),h);x.save();x.translate(X(cx),0);x.scale(-1,1);
  x.drawImage(c,-X(w)/2+bb[0]*X(w),dy+bb[1]*h,bb[2]*X(w),bb[3]*h);x.restore();return}
 const im=img(name);if(!im.complete||!im.naturalWidth)return;
 const h=w*im.naturalHeight/im.naturalWidth;
 blit1690(name,im,X(cx-w/2),X(baseY)-h,X(w),h,X(baseY))}
function drawPieceRot(name,cx,baseY,w,ang){
 const im=img(name);if(!im.complete||!im.naturalWidth)return;
 const h=w*im.naturalHeight/im.naturalWidth,dx=X(cx-w/2),dy=X(baseY)-h;
 if(_view1690&&(dx+X(w)<_view1690[0]-160||dx>_view1690[1]+160||dy+h<_view1690[2]-160||dy>_view1690[3]+160))return;
 const bb=BBOX1695[name]||[0,0,1,1];
 const c=scaled1690(name,im,X(w),h);x.save();x.translate(X(cx),X(baseY)-h/2);
 x.rotate(ang);x.drawImage(c,-X(w)/2+bb[0]*X(w),-h/2+bb[1]*h,bb[2]*X(w),bb[3]*h);x.restore()}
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
let openDoorId=null,clockMin=-1,clockTxt='',clockW=0,_auFrame1694=0;
const ents=[],dyn=[];let staticEnts1694=null;
function buildStatic1694(){staticEnts1694=[];
 const push=(depth,fn,bx,by,bw,bh)=>staticEnts1694.push({depth,fn,bx,by,bw,bh});
 for(const ws of WALLSECTORS)push(X(ws[5]),()=>{const im=img(ws[0]);
   if(im.complete&&im.naturalWidth)
    blit1690(ws[0],im,X(ws[1]),X(ws[2]),X(ws[3]),X(ws[4]),X(ws[5]))},
  X(ws[1]),X(ws[2]),X(ws[3]),X(ws[4]));
 for(const tx of[500,1420])
  push(X(330),()=>drawPiece('pxd-turret-purple-roof.webp',tx,208,84),X(tx-60),X(40),X(120),X(180));
 push(X(770),()=>drawPiece('pxd-bridge-arched.webp',1332,772,150),X(1240),X(640),X(190),X(140));
 for(const wf of[[1445,412],[1352,662],[1240,842]])
  push(X(wf[1]),()=>drawPiece('pxd-waterfall.webp',wf[0],wf[1],58),X(wf[0]-40),X(wf[1]-80),X(80),X(90));
 for(const n of NATURE){const wx=X(n.x),wy=X(n.y);
  push(wy,()=>{const sway=n.kind.startsWith('tree')?Math.sin(T*1.3+n.ph)*2:0;
   const _sw=X(n.w)*.62;
   if(n.kind.startsWith('tree'))x.drawImage(shadowSprite1694(),wx-_sw/2,X(n.y)-4,_sw,15);
   drawPiece('pxd-'+n.kind+'.webp',n.x+sway/K,n.y,n.w)},wx-X(n.w),wy-X(n.w*1.3),X(n.w*2),X(n.w*1.4))}
 for(const n of OUTSIDE){const wx=X(n.x),wy=X(n.y);
  push(wy,()=>drawPiece('pxd-'+n.kind+'.webp',n.x+Math.sin(T*1.2+n.ph)*1.5,n.y,n.w),
   wx-X(n.w),wy-X(n.w*1.3),X(n.w*2),X(n.w*1.4))}
 for(const n of OUTSIDE2){const wx=X(n.x),wy=X(n.y);
  push(wy,()=>drawPiece('pxd-'+n.kind+'.webp',n.x+Math.sin(T*1.2+n.ph)*1.5,n.y,n.w),
   wx-X(n.w),wy-X(n.w*1.3),X(n.w*2),X(n.w*1.4))}
 for(const pp of PROPS_AT)push(X(pp.y),()=>drawPiece('pxd-'+pp.kind+'.webp',pp.x,pp.y,pp.w),
  X(pp.x-pp.w),X(pp.y-pp.w*1.3),X(pp.w*2),X(pp.w*1.4));
 for(const l of LAMPS)push(X(l[1]),()=>drawPiece('pxd-lamp.webp',l[0],l[1],17),
  X(l[0]-20),X(l[1]-70),X(40),X(80));
 staticEnts1694.sort((a,b)=>a.depth-b.depth)}
drawCity=function(cam){
 _bs1695=Math.max(.5,Math.min(2.5,Math.round(cam.z*DPR*32)/32));
 const h=hour1694(),night=nightAmt(h),dn=night>.5?'night':'day';
 const ground=img('ground-'+dn+'.webp');
 if(ground.complete&&ground.naturalWidth)
  drawPlateView(ground,cam,WORLD.w,WORLD.h,'#2a3a2a');
 else{x.fillStyle='#3a5a34';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH)}
 const vy0=cam.y-cam.viewH/2-190,vy1=cam.y+cam.viewH/2+130;
 _view1690=[cam.x-cam.viewW/2-60,cam.x+cam.viewW/2+60,
  cam.y-cam.viewH/2-60,cam.y+cam.viewH/2+60];
 const vx0=cam.x-cam.viewW/2-190,vx1=cam.x+cam.viewW/2+190;
 ents.length=0;dyn.length=0;
 const push=(depth,fn)=>ents.push({depth,fn});
 if(!staticEnts1694)buildStatic1694();
 for(const e of staticEnts1694)
  if(e.bx+e.bw>vx0&&e.bx<vx1&&e.by+e.bh>vy0&&e.by<vy1)ents.push(e);
 /* v1694 stage 2: four gates in the wall, aligned own roads,
    closed far -> half near -> open at the gate */
 for(const gt of[[960,208,'north'],[960,1312,'south'],[122,678,'west'],[1798,652,'east']]){
  const gd=Math.hypot(hero.x-X(gt[0]),hero.y-X(gt[1]-58));
  const gst=gd<260?'open':gd<620?'half':'closed';
  push(X(gt[1]),()=>drawPiece('pxd-gate-'+gst+'.webp',gt[0],gt[1],154,gt[2]==='east'))}
 push(X(745),()=>{drawPiece('pxd-fountain-basin.webp',960,738,272);
  const bob=Math.sin(T*1.7)*7;
  drawPiece('pxd-fountain-crystal-main.webp',960,668+bob/K,106);
  for(let i=0;i<4;i++){const a=T*.7+i*1.57;
   drawPiece('pxd-crystal-floating-'+(i+1)+'.webp',
    960+Math.cos(a)*112,598+Math.sin(a)*24+Math.sin(T*2.1+i*1.4)*8,38)}});
 for(const id of BIDS){const d=BLD[id];
  if(X(d.c)<vx0||X(d.c)>vx1||X(d.base)<vy0||X(d.base)>vy1+160)continue;
  const doorState=entranceAnim&&entranceAnim.b&&entranceAnim.b.id===id?'open':
   (near&&near.type==='entrance'&&near.b.id===id?'half':'closed');
  if(doorState!=='closed'&&openDoorId!==id){openDoorId=id;doorSound(id,true)}
  if(doorState==='closed'&&openDoorId===id)openDoorId=null;
  push(X(d.base),()=>{const px=PX[id],w=PXW[id],h=w*px.aspect;
   const dx=X(d.c-w/2),dy=X(d.base+34)-X(h),dw=X(w),dh=X(h);
   const baseName=night>.5?px.baseNight:px.base;const baseIm=img(baseName);
   if(baseIm.complete&&baseIm.naturalWidth)
    blit1690(baseName,baseIm,dx,dy,dw,dh,X(d.base));
   const rel=(rec,alpha,bobY)=>{const im=img(rec[0]);
    if(!im.complete||!im.naturalWidth)return;
    if(alpha!==undefined&&alpha<1){x.save();x.globalAlpha=alpha}
    blit1690(rec[0],im,dx+rec[1]*dw,dy+rec[2]*dh+(bobY||0),
     rec[3]*dw,rec[4]*dh,X(d.base));
    if(alpha!==undefined&&alpha<1)x.restore()};
   px.glow.forEach((g,gi)=>{ /* v1695 static glow baked into day/night base; only animated pieces remain */
    const bob=id==='ench'?Math.sin(T*2+gi*1.35)*9:(id==='smith'?Math.sin(T*1.6)*6:0);
    rel(g,.72+.28*Math.sin(T*2.6+gi*1.7+d.c),bob)});
   if(px.door[doorState])rel(px.door[doorState])})}
 const top=cam.y-cam.viewH/2;
 /* v1694 all 11 NPCs + cats were drawn every frame even off-view
    (body+label+shadowBlur); cull to the view with label margin */
 const _inView1694=(px,py)=>px>vx0-40&&px<vx1+40&&py>vy0-40&&py<vy1+160;
 for(const n of placeNpcs())if(n.y>top+56&&_inView1694(n.x,n.y))
  dyn.push({depth:n.y,kind:2,n});
 for(const c of CATS)if(c.scene==='city'&&c.y>top+36&&_inView1694(c.x,c.y))
  dyn.push({depth:c.y,kind:3,c});
 for(const rp of remotePlayers.values())
  if(rp.scene==='city'&&rp.y>top+56&&_inView1694(rp.x,rp.y))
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
   for(let i=0;i<3;i++){const q=(T*.14+i/3)%1;
    x.save();x.globalAlpha=.45*(1-q);
    x.drawImage(smoke,X(ch[0])+q*26-10,X(ch[1])-q*86-10,20+q*30,20+q*30);
    x.restore()}
 const spark=img('sprite-spark.png');
 if(spark.complete&&spark.naturalWidth&&X(330)>vx0-80&&X(330)<vx1+80&&
  X(925)>vy0-120&&X(925)<vy1+80)
  for(let i=0;i<8;i++){const q=(T*1.4+i/8)%1;
   x.save();x.globalAlpha=1-q;
   x.drawImage(spark,X(330)+Math.sin(i*7)*26*q,X(925)-q*58,8,8);x.restore()}
 if(X(960)>vx0-160&&X(960)<vx1+160&&X(640)>vy0-200&&X(640)<vy1+160){
 x.save();x.fillStyle='rgba(200,235,255,.9)';x.beginPath();
 for(let i=0;i<12;i++){const q=(T*.85+i/12)%1;
  const ax=X(960)+Math.sin(i*2.4)*52*q,ay=X(575)-q*58+q*q*76;
  x.moveTo(ax+2.6,ay);x.arc(ax,ay,2.6,0,7)}
 x.fill();x.restore()}
 /* crystal pulse */
 const glow=img('light_sharp.png');
 if(glow.complete&&glow.naturalWidth){x.save();
  x.globalCompositeOperation='lighter';
  x.globalAlpha=(.16+.07*Math.sin(T*2.4))*(1+night*.9);
  x.drawImage(glow,X(960)-48,X(540)-48,96,96);
  if(night>.03)for(const l of LAMPS){
   if(X(l[0])<vx0-120||X(l[0])>vx1+120||X(l[1])<vy0-160||X(l[1])>vy1+120)continue;
   x.globalAlpha=night*(.8+Math.sin(T*7+l[0])*.07);
   x.drawImage(glow,X(l[0])-30,X(l[1])-58,60,60)}
  x.restore()}
 const water=img('sheet-water-8f.webp');
 if(water.complete&&water.naturalWidth){const fw=water.naturalWidth/8;
  const fr=Math.floor(T*8)%8;
  for(const p of[[1450,400],[1395,465],[1340,535],[1358,665],[1385,712],[1280,800],[1180,868]]){
   if(X(p[0])<vx0-80||X(p[0])>vx1+80||X(p[1])<vy0-80||X(p[1])>vy1+80)continue;
   x.drawImage(water,fr*fw,0,fw,water.naturalHeight,X(p[0])-28,X(p[1])-15,56,30)}}
 if(smoke.complete&&smoke.naturalWidth)for(let i=0;i<2;i++){
  const q=(T*.008+i/2)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+360)-180,
   ey=cam.y-cam.viewH/2+40+i*36;
  x.save();x.globalAlpha=.12;x.drawImage(smoke,ex,ey,130,48);x.restore()}
 const bird=img('sprite-bird.png'),bfly=img('sheet-butterfly-8f.png'),
  leaf=img('sprite-leaf.png');
 if(bird.complete&&bird.naturalWidth)for(let i=0;i<3;i++){
  const q=(T*.016+i/3)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+160)-80,
   ey=cam.y-cam.viewH/2+66+i*44+Math.sin(T*2+i)*8;
  x.drawImage(bird,ex,ey,26,19)}
 if(bfly.complete&&bfly.naturalWidth){const fw=bfly.naturalWidth/8;
  const fr=Math.floor(T*10)%8;
  for(let i=0;i<5;i++){const ex=X(960)+Math.sin(T*.6+i*1.7)*300,
    ey=X(640)+Math.cos(T*.8+i*2.1)*170+44+Math.sin(T*6+i)*5;
   x.drawImage(bfly,fr*fw,0,fw,bfly.naturalHeight,ex,ey,18,14)}}
 if(leaf.complete&&leaf.naturalWidth)for(let i=0;i<5;i++){
  const q=(T*.03+i/5)%1,ex=cam.x-cam.viewW/2+q*cam.viewW,
   ey=cam.y-cam.viewH/2+((i*173)%Math.max(200,cam.viewH-120))+Math.sin(T+i)*15;
  x.save();x.globalAlpha=.85;x.translate(ex,ey);x.rotate(T+i);
  x.drawImage(leaf,-7,-7,13,13);x.restore()}
 if(night>0&&night<1){x.save();
  x.fillStyle='rgba(14,12,52,'+(night*.30)+')';
  x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);x.restore()}
 for(const g of GATES)drawGateGlow(g);
 if(near&&near.type==='entrance')
  label(entranceX(near.b),entranceY(near.b)+16,near.b.icon+' '+near.b.name,near.b.acc,20,true);
 /* v1694 duplicate gate label removed: drawGateGlow labels it */
 if(auStarted&&(_auFrame1694=(_auFrame1694+1)%6)===0){const prox=(px,py,r)=>Math.max(0,1-Math.hypot(hero.x-px,hero.y-py)/r);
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

/* v1694: big map = this exact assembled city, pixel-modern and
   alive: crystal pulse, birds, water shimmer, hero + labels. */
const _prevDrawMini1694=drawMini;let _miniBg1694=null,_miniAt1694=0;
drawMini=function(){
 if(scene!=='city')return _prevDrawMini1694();
 if(window.__paintMini1247)window.__paintMini1247();
 const el=$('miniCv');if(el.width!==300){el.width=300;el.height=232}
 const now=Date.now();
 if(now-_miniAt1694<120&&_miniBg1694)return;_miniAt1694=now;
 const m=el.getContext('2d');
 const plate=img('minimap-city1694.webp');
 /* v1695 same minimap design; static plate+labels cached once
    (was full redraw + 15 measureText every call), pulse/hero live */
 if(_miniBg1694&&_miniBg1694._ready1695){
  m.drawImage(_miniBg1694,0,0);
  const MX2=px=>8+px/1920*284,MY2=py=>34+py/1440*190;
  const pulse2=.55+.45*Math.sin(T*2.6);
  m.fillStyle='rgba(216,130,255,'+(.35+.4*pulse2)+')';
  m.beginPath();m.arc(MX2(960),MY2(590),5+3*pulse2,0,7);m.fill();
  m.fillStyle='rgba(160,225,255,.85)';
  for(let i=0;i<3;i++){const q=(T*.05+i/3)%1;
   m.beginPath();m.arc(MX2(1250+q*260),MY2(430+q*430),2.2,0,7);m.fill()}
  m.fillStyle='#fff';
  for(let i=0;i<3;i++){const q=(T*.03+i/3)%1;
   m.beginPath();m.arc(20+q*260,52+i*16+Math.sin(T*3+i)*3,2.4,0,7);m.fill()}
  const hx2=MX2(hero.x/K),hy2=MY2(hero.y/K);
  m.fillStyle='#ff5a5a';m.beginPath();m.arc(hx2,hy2,7,0,7);m.fill();
  m.strokeStyle='#fff';m.lineWidth=2.5;m.stroke();
  m.fillStyle='#fff';m.beginPath();m.arc(hx2,hy2,2.4,0,7);m.fill();
  return}
 if(!_miniBg1694){_miniBg1694=document.createElement('canvas');
  _miniBg1694.width=300;_miniBg1694.height=232}
 const g=_miniBg1694.getContext('2d');
 g.fillStyle='#16241c';g.fillRect(0,0,300,232);
 if(plate.complete&&plate.naturalWidth)g.drawImage(plate,8,34,284,190);
 g.strokeStyle='rgba(255,233,168,.8)';g.lineWidth=2;g.strokeRect(8,34,284,190);
 const MX=px=>8+px/1920*284,MY=py=>34+py/1440*190;
 /* living crystal pulse + birds + water shimmer */
 const pulse=.55+.45*Math.sin(T*2.6);
 g.fillStyle='rgba(216,130,255,'+(.35+.4*pulse)+')';
 g.beginPath();g.arc(MX(960),MY(590),5+3*pulse,0,7);g.fill();
 g.fillStyle='rgba(160,225,255,.85)';
 for(let i=0;i<3;i++){const q=(T*.05+i/3)%1;
  g.beginPath();g.arc(MX(1250+q*260),MY(430+q*430),2.2,0,7);g.fill()}
 g.fillStyle='#fff';
 for(let i=0;i<3;i++){const q=(T*.03+i/3)%1;
  g.beginPath();g.arc(20+q*260,52+i*16+Math.sin(T*3+i)*3,2.4,0,7);g.fill()}
 /* gates on the wall + building dots with short readable labels */
 g.font='900 11px Vazirmatn,Tahoma';g.textAlign='center';g.direction='rtl';
 const lab=(px,py,t,col)=>{const w=g.measureText(t).width+8;
  g.fillStyle='rgba(13,10,24,.88)';g.fillRect(MX(px)-w/2,MY(py)-8,w,14);
  g.fillStyle=col||'#ffe9a8';g.fillText(t,MX(px),MY(py)+3)};
 for(const gid in GATEP){const gp=GATEP[gid];
  g.fillStyle='#ffd75e';g.beginPath();g.arc(MX(gp[0]),MY(gp[1]),4,0,7);g.fill()}
 lab(960,120,'شمال');lab(960,1380,'جنوب');lab(150,540,'غرب');lab(1770,540,'شرق');
 const short={guild:'انجمن',pvp:'تالار نبرد',ench:'افسونگری',temple:'معبد آتش',
  clinic:'درمانگاه',guard:'نگهبانی',market:'بازار',stable:'اصطبل',inn:'مسافرخانه',
  alch:'کیمیاگری',smith:'آهنگری'};
 for(const id of BIDS){const d=BLD[id];
  g.fillStyle='#ffd75e';g.save();g.translate(MX(d.c),MY(d.base));g.rotate(Math.PI/4);
  g.fillRect(-3,-3,6,6);g.restore();lab(d.c,d.base-52,short[id])}
 lab(960,760,'فواره');
 g.fillStyle='rgba(58,74,52,.94)';g.fillRect(4,1,292,30);
 g.fillStyle='#ffe9a8';g.font='900 19px Vazirmatn,Tahoma';
 g.fillText('شهر خاکستر ↑',150,23);
 if(plate.complete&&plate.naturalWidth)_miniBg1694._ready1695=true;
 m.drawImage(_miniBg1694,0,0);
 const hx=MX(hero.x/K),hy=MY(hero.y/K);
 m.fillStyle='#ff5a5a';m.beginPath();m.arc(hx,hy,7,0,7);m.fill();
 m.strokeStyle='#fff';m.lineWidth=2.5;m.stroke();
 m.fillStyle='#fff';m.beginPath();m.arc(hx,hy,2.4,0,7);m.fill();
};
window.__ashCityNative1697={name:'Ash City',fa:'شهر خاکستر',native:true,
 pixelModern:true,living:true,buildings:11,world:[2560,1920],gatesInWall:true,
 gateRoads:true,smallBridge:true,pieces:Object.keys(imgs).length,wallSectors:WALLSECTORS.length,orderedStages:10,night:true,faultFix1695:true,oldWallGates1697:true};
window.__ashCityNative1695=window.__ashCityNative1697;
window.__ashCityNative1694=window.__ashCityNative1697;
})();
