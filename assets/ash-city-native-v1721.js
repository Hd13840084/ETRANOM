/* v1721 invisible-collision root: wall ellipse fitted to photo wall base, yards capped inside band (east wall standable 1792,876), east/west gate roads py612, river culvert full road width, building back rows narrower. */
/* v1720 debug pill clear of minimap + soften gate-arch/band double occlusion (live v1719: pill cut under minimap; hero 982,1146 only feet under arch+band .85/.92). Arch hero alpha .58, band hero fade starts py1100. */
/* v1719 Ash City gate-arch/roof-edge depth occluder root (live
   v1716/v1717 gate return HERO 931,1117 read as standing ON the
   south gate arch crown; live v1718 once shop roof edge HERO
   1404,816): (1) no occluder existed for the south gate arch —
   the wall band starts py1185 and triggers only py>1145, so in
   the gate passage the hero drew fully over the arch crown
   stones (plate py1060..1120). Now that exact plate crop is
   redrawn over anyone in the gate corridor py1030..1185 at
   depth py1185 (alpha .85 hero/.92 others, entity-box clipped,
   same prescale blit as the wall band), so he passes UNDER the
   arch; south of py1185 the band/front order is unchanged.
   (2) building behind-test used the whole sprite box x-range,
   so standing beside a building on open ground east/west of
   its footprint (market 1404,816: sprite alpha 0 at his feet,
   footprint east edge 1402) still triggered the roof sprite
   over him. Behind now = feet inside the same FOOT footprint
   span collision uses (row + back-narrowing shrink), so beside
   = in front of the roof edge, behind the body = occluded.
   Photo/design/detail/entry/buttons/labels/FPS/wall/gates/NPC
   homes unchanged. */
/* v1718 Ash City dark edge strip root (live v1717: dark bottom strip
   south of gate cut hero feet + button labels, right strip near
   Arden): camera overscroll pad=36 world units beyond the photo
   world, and the city cache filled that overscroll with flat
   #22331f because the plate draw is clipped to the world rect.
   Every other plate scene edge-stretches the photo's own 3px edge
   into the overscroll (paintPlateView1415, v1243); the city cache
   now does the same on all four sides, so ground/wall colours
   continue to the screen edge and no dark strip can appear.
   Photo/design/detail/entry/buttons/labels/FPS/wall/gates/NPC
   homes unchanged. */
/* v1717 Mira visibility root (live v1716: Arden whole on grass fixed,
   Mira label only, body hidden behind stable sprite fence/horses at
   yard home 690,1080 inside sprite box 410..730 x 930..1170 with
   depth north of base 1170, so alpha .92 sprite drew over her).
   Home moved east of fence to visible cobble 762,1062, wander box
   x745..810 y1028..1102 east of sprite+10 occluder trigger, inside
   inner wall ellipse, off gate road centre. Photo/design/detail/
   entry/buttons/labels/FPS badge/wall/gates unchanged. */
/* v1716 Ash City NPC wall-crown root (live v1715: Mira + Arden read
   standing ON the wall crown, feet/ring on wall top): generic NPC
   home = door+[105,58] photo put Mira (stable) at 670,1203 on the
   south wall face and Arden (guard) at 1770,858 on the east wall
   crown (inner-ellipse 1.32/1.17, every other NPC <=0.85), and the
   npcState building clamp (x-range + y<base+14 -> y=base+14) forced
   Mira's north waypoint to py1184 on the wall. Homes now explicit
   on visible ground: Mira 690,1080 in the stable yard by the fence,
   Arden 1620,860 on the guardhouse grass south of his door; wander
   boxes clamp both inside the city (stable x640..702 y1040..1112,
   guard x1570..1685 y812..905) so no waypoint reaches the crown.
   Building clamp now footprint-only (same FOOT spans as collision):
   side-yard NPCs are no longer teleported to base+14. Mira north of
   py1185 also stops triggering the south wall occluder band every
   frame in the stable view. Photo/entry/buttons/labels/FPS kept.
v1715 Ash City wall-top occluder root (live v1714: feet ring at
   wall stop py1149 still read standing ON the south wall top, Mira
   head-only above wall): south wall occluder band started at photo
   py1120, north of the wall's inner top edge (~1185) and north of
   the hero wall-stop feet (1149), so semi-transparent wall pixels
   were redrawn over the hero's feet/lower legs and over Mira's
   whole body in the stable yard. Band now starts at the inner top
   edge py1185 (height 255 to photo bottom): hero inside the city
   (box bottom py1179) gets no wall over his feet, Mira (feet
   py1203) only lower legs behind the wall, entities truly south
   of the wall/gate still occluded. Collision/gate/guard unchanged.
   v1710 Ash City wall swept guard (live v1709 keyboard: diagonal
   crossing east of gate, NW entry through wall, on wall top):
   movement chain layers (main depen, v959 south-first grounding
   r54..288, old cityBody entrance grounding, slide/wedge) can each
   jump the wall band in one dt. Native loads last and wraps
   moveHero: sample the actual hero segment every <=8 world units,
   revert to last free sample before the wall band; gate corridor
   exempt. Start-in-band destination must match last free side.
   v1709 Ash City wall geometry root (live v1708 still crossed west
   of south gate + stood on wall): gate corridor |px-960|<78 was
   wider than the photo gate opening ~910..1010, so hero walked
   through the gate tower; narrowed to +-50 (west/east +-52).
   Inner wall ellipse 858x574 cy720 reached the outer wall base
   (south py1282 at px800); now rx850 ry525 cy725 (south py1241 at
   px800, north 200), all 11 door fronts + NPC homes verified free.
   v1708 Ash City south-wall crossing root (live v1707: hero crossed
   south wall west of gate, walked east on wall face): wall band at
   photo px=800 is py1281.6..1322.8 (55 world units), movement step
   max 15.5 footprint-checked, so no tunneling. Root was main
   __depen1393 score r-56*alignment: pushing south into the band,
   north free exit r=8 scored 64 while south OUTSIDE exit r=80
   scored 24, teleporting hero across the wall (idle depen south
   bias same). City depen now alignment bonus 10: nearest exit
   wins (18 vs 70), aligned exit still preferred within 20 units.
   Collision shapes/design/buttons unchanged.
   v1707 Ash City south movement hitch root (profile1707.mjs): live v1706
   idle 85-87 but one continuous south segment 2~34 worst2. Visible
   occluder alpha area itself was the remaining root: south wall band
   292k backing px = 61% of backing alpha-blended EVERY frame south is
   in view (stable NPC always in band zone triggers it, alpha .92/.45),
   + building sprites 41-75k each. Band/sprite pixels are the same
   plate/building already in the cache blit, so the blend is identity
   except over dynamic entities drawn between plate and occluder.
   Occluder blits now clipped to merged boxes of the entities behind
   them (band 292k -> ~25k px/entity, -91%): identical pixels over
   bodies/labels, identity blend elsewhere removed, depth/alpha same.
   v1706 Ash City movement-segment hitch root (profile1706.mjs): south-zone
   occluder alpha-blend stack (wall band dest 603kpx unclipped/292k visible
   =61% backing + building sprites ~485k dest kpx/frame) crossed EMA40
   while moving; adapt drop cascade amplified (rebuild window f~8-14 every
   >=1.5s). Occluders now prescaled to backing dest size + view-clipped
   exact sub-rect blit, same pixels/depth/alpha; drop pacing in main.
   v1705 Ash City FPS remaining idle hitch root: adapt ceiling-learn/revert + strict scale-up gate + perf-low hysteresis in main (profile1705.mjs); clock pill readable here. v1704 adapt limit-cycle fix + overlay batching kept, pixels identical. v1703 Ash City FPS root (backing overscan cache, strip repaint) + v1702 night: Eron approved night photo as night plate, lamps/light pools brighter lighting roads+wall+buildings; v1700 Ash City: Eron approved the living 2.5D photo city
   («خوبه عالیه حالا اینبار تو بازی بزار») — the photo itself is the
   city, whole and uncut, with 5 feathered depth layers over it for
   camera parallax (near shifts more than far), depth-shaded hi-res
   day/night plates (2880px, graphics up), hero/NPC occluded by the
   photo buildings and south wall they walk behind, doors that open
   very naturally as you approach (eased hinge swing of the photo's
   own door leaf over a lit doorway), professional living overlays
   (bobbing/pulsing crystals, fountain sparkles, waterfall streaks,
   river shimmer, smithy smoke+sparks, birds, butterflies, petals,
   leaves, lamp flicker at night, wind from opensimplex table).
   Collision = visible bodies only: building bases (door corridor
   open), fountain basin, river water (bridge+culvert open), wall
   stone band (4 gate corridors open), NPC bodies. No invisible
   walls. Duplicate drawn pieces removed (photo already contains
   buildings/wall/gates/nature/props) -> far fewer blits, FPS up.
   Entry/8 buttons/interact/audio kept. */
(function(){
'use strict';
const K=4/3; /* photo 1920x1440 -> world 2560x1920 */
WORLD.w=2560;WORLD.h=1920;WORLD.wall=90;
const X=v=>v*K;
/* photo-coord building data: center, base, door, half-width, height */
const BLD={
 guild:{c:472,base:517,door:[505,480],hw:150,h:300},
 pvp:{c:760,base:385,door:[760,350],hw:125,h:290},
 ench:{c:1160,base:490,door:[1140,470],hw:105,h:430},
 temple:{c:1383,base:365,door:[1360,360],hw:115,h:250},
 clinic:{c:1498,base:553,door:[1485,525],hw:105,h:240},
 guard:{c:1665,base:797,door:[1665,800],hw:75,h:190},
 market:{c:1325,base:996,door:[1320,975],hw:130,h:240},
 stable:{c:569,base:1170,door:[565,1145],hw:165,h:250},
 inn:{c:642,base:868,door:[615,870],hw:120,h:290},
 alch:{c:428,base:777,door:[430,785],hw:95,h:240},
 smith:{c:355,base:957,door:[360,940],hw:95,h:240}};
const SPRITE_BOX={"guild": [330, 235, 625, 517], "pvp": [640, 110, 885, 385], "ench": [1065, 45, 1255, 490], "temple": [1275, 120, 1490, 365], "clinic": [1400, 320, 1600, 553], "guard": [1595, 620, 1735, 797], "market": [1200, 780, 1455, 996], "stable": [410, 930, 730, 1170], "inn": [530, 590, 760, 868], "alch": [340, 545, 520, 777], "smith": [265, 730, 450, 957], "fountain": [850, 455, 1070, 745]};
const FOOT={"guild":[[373,548],[378,547],[376,534],[379,522],[385,512],[397,509],[407,509],[408,506]],"pvp":[[694,823],[698,823],[726,823],[727,820],[727,812],[729,808],[729,803],[731,794]],"ench":[[1065,1196],[1065,1195],[1065,1188],[1070,1185],[1072,1180],[1079,1180],[1090,1175],[1131,1168]],"temple":[[1275,1447],[1275,1448],[1275,1445],[1275,1445],[1275,1444],[1275,1438],[1275,1428],[1275,1424]],"clinic":[[1433,1569],[1434,1567],[1433,1566],[1431,1566],[1431,1561],[1432,1557],[1430,1552],[1430,1548]],"guard":[[1600,1718],[1599,1722],[1597,1721],[1598,1720],[1598,1717],[1601,1716],[1604,1715],[1607,1693]],"market":[[1229,1454],[1230,1454],[1231,1454],[1234,1454],[1239,1454],[1248,1454],[1250,1454],[1257,1454]],"stable":[[491,676],[487,669],[488,669],[492,662],[499,655],[521,655],[531,621],[536,619]],"inn":[[572,759],[578,759],[589,759],[596,759],[600,759],[603,759],[610,759],[616,759]],"alch":[[374,485],[377,484],[378,484],[385,477],[388,473],[394,460],[394,458],[397,458]],"smith":[[291,419],[286,423],[285,424],[285,420],[286,407],[292,400],[293,394],[297,386]]};
const GATEP={north:[960,190],south:[960,1255],west:[122,625],east:[1798,600]};
const NPC_AT1716={stable:[762,1062],guard:[1620,860]}; /* v1717 Mira east of stable fence on visible cobble (live v1716: 690,1080 inside yard was hidden behind stable sprite fence/horses, label only); Arden v1716 grass home kept */
const NPC_BOX1716={stable:[745,810,1028,1102],guard:[1570,1685,812,905]}; /* v1717 Mira box east of stable sprite box (730+10 occluder trigger), never behind fence */
const RIVER=[[1560,300],[1490,345],[1445,395],[1395,455],[1335,525],[1315,590],[1355,655],[1385,705],[1320,765],[1235,825],[1160,875],[1125,905]];
const LAMPS=[[660,575],[760,540],[1240,555],[1300,655],[1030,815],[900,835],[700,655],[560,635],[1480,775],[1560,875],[1230,995],[1050,655],[820,655],[1450,445],[760,445],[860,470],[1080,470],[700,760],[1220,760]];
const WIND=[0.398,0.698,0.662,0.513,0.212,-0.236,-0.64,-0.691,-0.165,0.349,0.322,0.017,-0.279,-0.34,-0.164,0.053,-0.059,-0.452,-0.715,-0.781,-0.566,-0.173,0.159,0.153,-0.108,-0.343,-0.554,-0.607,-0.308,0.227,0.459,0.135];
const windAt=t=>WIND[Math.floor(t*2)%32];
const imgs={};
function img(name){if(!imgs[name]){const im=new Image();
 im.decoding='async';im.src='assets/ash-city/'+name;
 if(typeof plateReady==='function')plateReady(im);imgs[name]=im}return imgs[name]}
const BIDS=Object.keys(BLD);
['photo-city-day.webp','light_sharp.png','sprite-smoke.png','sprite-spark.png',
 'sheet-butterfly-8f.png','sprite-bird.png','sprite-leaf.png','sheet-water-8f.webp',
 'pxd-crystal-floating-1.webp','pxd-crystal-floating-2.webp',
 'pxd-crystal-floating-3.webp','pxd-crystal-floating-4.webp'].forEach(img);
for(let i=0;i<5;i++)img('photo-depth-day-'+i+'.webp');
for(const _sn in SPRITE_BOX)img('sprite-'+_sn+'-day.webp');
/* night plate+layers lazy: decode on first night frame, not at entry */
let nightLoaded=false;
function loadNight(){if(nightLoaded)return;nightLoaded=true;
 img('photo-city-night.webp');
 for(let i=0;i<5;i++)img('photo-depth-night-'+i+'.webp');
 for(const _sn in SPRITE_BOX)img('sprite-'+_sn+'-night.webp')}
for(const b of B){const d=BLD[b.id];if(!d)continue;
 b.x=X(d.door[0]);b.y=X(d.base);b.door1694=[X(d.door[0]),X(d.door[1])];
 b.fp=[X(d.c-d.hw),X(d.c+d.hw),X(d.base-150)];
 const _na1716=NPC_AT1716[b.id]||[d.door[0]+105,d.door[1]+58];
 b.npcAt=[X(_na1716[0]),X(_na1716[1])]}
FOUNTAIN.x=X(960);FOUNTAIN.y=X(640);FOUNTAIN.r=X(150);
for(const g of GATES){const p=GATEP[g.id];if(p){g.x=X(p[0]);g.y=X(p[1])}}
for(const n of npcs)if(n.scene==='city'&&n.b&&BLD[n.b.id]){
 n.home=n.b.npcAt[0];n.homeY=n.b.npcAt[1];n.x=n.home;n.y=n.homeY;
 n.range=NPC_BOX1716[n.b.id]?24:36}
const _npcState1702=npcState;
npcState=function(n){const st=_npcState1702(n);
 if(n&&n.scene==='city'&&n.b&&BLD[n.b.id]){const d=BLD[n.b.id];
  const bx1716=NPC_BOX1716[n.b.id];
  if(bx1716){st.x=Math.max(X(bx1716[0]),Math.min(X(bx1716[1]),st.x));
   st.y=Math.max(X(bx1716[2]),Math.min(X(bx1716[3]),st.y))}
  else{const px=st.x/K,py=st.y/K;
   if(py>d.base-112&&py<d.base+3&&
    !(py>d.base-50&&Math.abs(px-d.door[0])<36)){
    const row=FOOT[n.b.id][Math.min(7,Math.max(0,Math.floor((py-(d.base-44))/6)))];
    const shrink=py<d.base-44?(d.base-44-py)*0.52:0; /* v1721 back rows narrower: front alpha span stuck out over grass/roads around market/smithy/stable */
    if(row&&px>row[0]+10+shrink&&px<row[1]-10-shrink)st.y=X(d.base+14)}}}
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
/* v1702 hero wedging root: main footprint probes +-24px sealed
   streets/doors; in city probe feet only (+-9/+-5) so hero slides
   along visible bodies and never sticks on invisible corners */
const _solidFootOrig=window.__solidFoot1396;
window.__solidFoot1396=function(px,py){
 if(scene!=='city')return _solidFootOrig(px,py);
 return solidAt(px,py)||solidAt(px-9,py)||solidAt(px+9,py)||
  solidAt(px,py-5)||solidAt(px,py+5)};
/* v1708 city depen: nearest exit, small alignment bonus only, so a
   thin visible body (wall band/river) can never be jumped by the
   exit search; non-city scenes keep main __depen1393 exactly */
const _depenOrig1708=window.__depen1393;
window.__depen1393=function(px,py,dx,dy,solidFn){
 if(scene!=='city')return _depenOrig1708?_depenOrig1708(px,py,dx,dy,solidFn):null;
 let best=null,bs=1e18;const m=Math.hypot(dx,dy),ux=m?dx/m:0,uy=m?dy/m:0;
 for(let r=8;r<=256;r+=r<64?8:r<128?16:32)for(let a=0;a<16;a++){
  const ex=px+Math.cos(a*Math.PI/8)*r,ey=py+Math.sin(a*Math.PI/8)*r;
  if(solidFn(ex,ey))continue;
  const score=r-(m?10*((ex-px)*ux+(ey-py)*uy)/r:0)+(ey>py?0:2);
  if(score<bs){bs=score;best=[ex,ey]}}
 return best};
function segDist(px,py,a,b){const vx=b[0]-a[0],vy=b[1]-a[1];
 const t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy)));
 return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t))}
const prevSolid=solidAt;
solidAt=function(x0,y0){
 if(scene!=='city')return prevSolid(x0,y0);
 const px=x0/K,py=y0/K;
 /* visible bodies only — no invisible walls anywhere */
 const ellO=((px-960)/895)**2+((py-695)/615)**2;
 const ellI=((px-960)/800)**2+((py-670)/520)**2; /* v1721 wall band fitted to photo wall base: old ellipse (780/525@725) cut through grass/roads/buildings NE/NW/SE/SW = invisible sticking everywhere Eron reported (east+west gate roads, around market/smithy/stable) */
 const inGate=(Math.abs(px-960)<68&&(py<240||py>1120))||
  (Math.abs(py-612)<60&&(px<270||px>1650)); /* v1721 east/west roads centre py612 */
 const yard1711=(px>515&&px<705&&py>1020&&py<1195)||(px>1590&&px<1720&&py>720&&py<920); /* v1721 yards capped inside wall band: old guard yard to px1810 freed east wall, hero stood ON east wall 1792,876 live v1720 */
 if(!inGate&&!yard1711&&ellO<1.008&&ellI>0.992)return true; /* wall stone band only */
 if(ellO>1.70)return true; /* far visible cliff edge only, no invisible wall near city */
 for(const id of BIDS){const d=BLD[id];
  /* v1702 precise: collision = sprited body footprint spans
     extracted from the real sprite alpha (GrabCut), front band
     only; door corridor + roads fully open, no invisible wall */
  /* v1702 live root: front band only (base-44) let hero walk in
     from the side/north onto the roof (live v1702 market roof).
     Solid = whole visible ground footprint: front FOOT spans,
     narrowing toward the back wall; door corridor front only and
     skips just this building, never frees wall/river. */
  if(py>d.base-112&&py<d.base+3){
   if(py>d.base-50&&Math.abs(px-d.door[0])<36)continue;
   const row=FOOT[id][Math.min(7,Math.max(0,Math.floor((py-(d.base-44))/6)))];
   const shrink=py<d.base-44?(d.base-44-py)*0.52:0; /* v1721 back rows narrower: front alpha span stuck out over grass/roads around market/smithy/stable */
   if(row&&px>row[0]+10+shrink&&px<row[1]-10-shrink)return true}}
 const fx=(px-960)/108,fy=(py-655)/70; /* v1721 basin only */
 if(fx*fx+fy*fy<1)return true; /* fountain basin only */
 const onBridge=((px-1332)/82)**2+((py-752)/46)**2<1||
  (px>1240&&px<1450&&Math.abs(py-610)<46) /* v1721 culvert under east road full width: river band crossed road south half */;
 if(!onBridge)for(let i=0;i<RIVER.length-1;i++)
  if(segDist(px,py,RIVER[i],RIVER[i+1])<12)return true; /* river water only */
 const _now=Date.now();
 if(!solidAt._npc||_now-solidAt._npcAt>120){
  solidAt._npc=placeNpcs();solidAt._npcAt=_now}
 for(const n of solidAt._npc){const dx=x0-n.x,dy=y0-n.y;
  if(dx*dx+dy*dy<49)return true}
 return false};

/* v1710 swept wall guard: no movement layer can jump the band */
function wallBand1710(x0,y0){const px=x0/K,py=y0/K;
 const ellO=((px-960)/895)**2+((py-695)/615)**2;
 const ellI=((px-960)/800)**2+((py-670)/520)**2; /* v1721 wall band fitted to photo wall base: old ellipse (780/525@725) cut through grass/roads/buildings NE/NW/SE/SW = invisible sticking everywhere Eron reported (east+west gate roads, around market/smithy/stable) */
 const inGate=(Math.abs(px-960)<68&&(py<240||py>1120))||
  (Math.abs(py-612)<60&&(px<270||px>1650)); /* v1721 east/west roads centre py612 */
 const yard1711=(px>515&&px<705&&py>1020&&py<1195)||(px>1590&&px<1720&&py>720&&py<920); /* v1721 yards capped inside wall band: old guard yard to px1810 freed east wall, hero stood ON east wall 1792,876 live v1720 */
 return !inGate&&!yard1711&&ellO<1.008&&ellI>0.992}
function wallSide1710(x0,y0){const px=x0/K,py=y0/K;
 const ellO=((px-960)/895)**2+((py-695)/615)**2;
 const ellI=((px-960)/800)**2+((py-670)/520)**2; /* v1721 wall band fitted to photo wall base: old ellipse (780/525@725) cut through grass/roads/buildings NE/NW/SE/SW = invisible sticking everywhere Eron reported (east+west gate roads, around market/smithy/stable) */
 const inGate=(Math.abs(px-960)<68&&(py<240||py>1120))||
  (Math.abs(py-612)<60&&(px<270||px>1650)); /* v1721 east/west roads centre py612 */
 const yard1711=(px>515&&px<705&&py>1020&&py<1195)||(px>1590&&px<1720&&py>720&&py<920); /* v1721 yards capped inside wall band: old guard yard to px1810 freed east wall, hero stood ON east wall 1792,876 live v1720 */
 if(inGate||yard1711)return'gate';if(ellI<=0.992)return'in';
 if(ellO>=1.008)return'out';return'band'}
let _lastFreeSide1710=null;
if(typeof moveHero==='function'){const _prevMove1710=moveHero;
 moveHero=function(dt){if(scene!=='city')return _prevMove1710(dt);
  const ox=hero.x,oy=hero.y,startBand=wallBand1710(ox,oy);
  if(!startBand){const sd=wallSide1710(ox,oy);
   if(sd==='in'||sd==='out')_lastFreeSide1710=sd}
  _prevMove1710(dt);
  if(hero.x===ox&&hero.y===oy)return;
  const dist1710=Math.hypot(hero.x-ox,hero.y-oy);
  const steps1710=Math.max(1,Math.ceil(dist1710/8));
  if(!startBand){let lx=ox,ly=oy;
   for(let i=1;i<=steps1710;i++){
    const px=ox+(hero.x-ox)*i/steps1710;
    const py=oy+(hero.y-oy)*i/steps1710;
    if(wallBand1710(px,py)){hero.x=lx;hero.y=ly;
     hero.vx*=.18;hero.vy*=.18;break}
    lx=px;ly=py}}
  else if(_lastFreeSide1710&&!wallBand1710(hero.x,hero.y)){
   const sd=wallSide1710(hero.x,hero.y);
   if((sd==='in'||sd==='out')&&sd!==_lastFreeSide1710){
    hero.x=ox;hero.y=oy;hero.vx*=.18;hero.vy*=.18}}
  if(!wallBand1710(hero.x,hero.y)){const sd=wallSide1710(hero.x,hero.y);
   if(sd==='in'||sd==='out')_lastFreeSide1710=sd}};}
if(scene==='city'&&solidAt(hero.x,hero.y)){hero.x=X(960);hero.y=X(850)}
const _q1703=(()=>{try{const q=new URLSearchParams(location.search);return{night:q.has('night'),day:q.has('day'),debug:q.has('debug')}}catch(e){return{}}})();
function hour1703(){if(_q1703.night)return 22;if(_q1703.day)return 11;return ((Date.now()/1000)%1800)/1800*24} /* v1703 query parsed once, not per frame */
window.__gameHour1681=hour1703;
function nightAmt(h){return h>=19.5||h<5?1:(h>18?(h-18)/1.5:(h<6.5?(6.5-h)/1.5:0))}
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
/* door swing state per building: eased, very natural */
const doorT={},doorSnd={};
let lastT=0,clockMin=-1,clockTxt='',clockW=0,_auFrame=0;
const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function plateCrop(im,sx,sy,sw,sh,dx,dy,dw,dh){
 /* crop from photo plate (1920-coords) drawn at world rect */
 if(!im.complete||!im.naturalWidth)return;
 const kx=im.naturalWidth/1920,ky=im.naturalHeight/1440;
 x.drawImage(im,sx*kx,sy*ky,sw*kx,sh*ky,dx,dy,dw,dh)}
/* v1706 occluder prescale+view-clip: same sprite/band pixels, depth and
   alpha; source prescaled once per dn+scale bucket to backing dest size
   and blit clipped to the exact visible sub-rect (band dest was 603kpx
   unclipped from a 2880px-wide source every frame in the south zone) */
let _occ1706={bucket:-1,map:{}};
function occPrescale1706(key,sc,pw,ph,draw){const bucket=Math.round(sc*20);
 if(_occ1706.bucket!==bucket)_occ1706={bucket,map:{}};
 let c=_occ1706.map[key];
 if(!c){c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(pw));c.height=Math.max(1,Math.round(ph));
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;
  draw(g,c.width,c.height);_occ1706.map[key]=c}
 return c}
/* v1707 entity boxes an occluder actually covers: body+label+weapon,
   generous; overlapping boxes merged so alpha never applies twice */
function occBoxes1707(ents){const bs=[];
 for(const e of ents)bs.push([e.x-100,e.y-190,e.x+100,e.y+40]);
 let merged=true;
 while(merged){merged=false;
  for(let i=0;i<bs.length&&!merged;i++)for(let j=i+1;j<bs.length;j++){
   const a=bs[i],b=bs[j];
   if(a[0]<b[2]&&b[0]<a[2]&&a[1]<b[3]&&b[1]<a[3]){
    a[0]=Math.min(a[0],b[0]);a[1]=Math.min(a[1],b[1]);
    a[2]=Math.max(a[2],b[2]);a[3]=Math.max(a[3],b[3]);
    bs.splice(j,1);merged=true;break}}}
 return bs}
function occBlit1706(c,dx,dy,dw,dh,alpha,vx0,vy0,vx1,vy1,boxes){
 const rects=boxes&&boxes.length?boxes:[[vx0,vy0,vx1,vy1]];
 x.save();x.globalAlpha=alpha;
 for(const r of rects){
  const cx0=Math.max(dx,vx0,r[0]),cy0=Math.max(dy,vy0,r[1]);
  const cx1=Math.min(dx+dw,vx1,r[2]),cy1=Math.min(dy+dh,vy1,r[3]);
  if(cx1<=cx0||cy1<=cy0)continue;
  x.drawImage(c,(cx0-dx)/dw*c.width,(cy0-dy)/dh*c.height,
   (cx1-cx0)/dw*c.width,(cy1-cy0)/dh*c.height,cx0,cy0,cx1-cx0,cy1-cy0)}
 x.restore()}
drawCity=function(cam){
 const h=hour1703(),night=nightAmt(h),dn=night>.5?'night':'day';
 if(dn==='night')loadNight();
 const plate=img('photo-city-'+dn+'.webp');
 const dt=Math.min(.05,Math.max(0,T-lastT));lastT=T;
 const _vx0=cam.x-cam.viewW/2,_vy0=cam.y-cam.viewH/2;
 if(!(plate.complete&&plate.naturalWidth)){x.fillStyle='#3a5a34';
  x.fillRect(_vx0,_vy0,cam.viewW,cam.viewH)}
 /* depth parallax: 5 feathered depth layers, near shifts more.
    Offset grows with camera travel across the city + a gentle
    breathing sway, so depth reads while walking and standing. */
 const parX=((cam.x-WORLD.w/2)/WORLD.w)*46+windAt(T)*3;
 const parY=((cam.y-WORLD.h/2)/WORLD.h)*30;
 const vx0=cam.x-cam.viewW/2,vx1=cam.x+cam.viewW/2;
 const vy0=cam.y-cam.viewH/2,vy1=cam.y+cam.viewH/2;
 /* v1703 FPS root (profiled, profile1703.mjs): v1702 cache canvas
    was sized in WORLD units (viewW x viewH) and rebuilt FULLY
    (plate+5 depth layers = 6 full-cache blits) every 24 world
    units walked = 12.2 rebuilds/s at walk speed 292u/s =
    38-63Mpx/s extra raster; idle it was resampled smoothing-on
    every frame at 1.38-1.81x backing px on landscape (phone
    0.53x upscaled). Interior runs 83-86fps on drawPlateView's
    backing-size overscan cache. City now uses the same method:
    cache = backing viewport + 192px overscan, per-frame 1:1
    source-rect blit smoothing-off, drift past 176 backing px
    shifts cached pixels and repaints only exposed strips
    (clipped plate+layers). Walking extra raster 8.5-54x less,
    pixels/detail identical, parallax baked per rebuild. */
 if(plate.complete&&plate.naturalWidth){
  const sc1703=cam.z*DPR,PAD1703=192;
  let ready1703=1;for(let i=0;i<5;i++){const li=img('photo-depth-'+dn+'-'+i+'.webp');
   if(li.complete&&li.naturalWidth)ready1703++}
  const key=dn+'|'+cv.width+'x'+cv.height+'|'+Math.round(cam.viewW)+'x'+
   Math.round(cam.viewH)+'|'+Math.round(sc1703*1000)+'|'+ready1703;
  const dx1703=drawCity._cam1703?(cam.x-drawCity._cam1703.x)*sc1703:0;
  const dy1703=drawCity._cam1703?(cam.y-drawCity._cam1703.y)*sc1703:0;
  if(!drawCity._cache||drawCity._key!==key||
     Math.abs(dx1703)>176||Math.abs(dy1703)>176){
   const same1703=key===drawCity._key&&drawCity._cache&&drawCity._cam1703;
   drawCity._key=key;drawCity._cam1703={x:cam.x,y:cam.y};
   drawCity._builds1703=(drawCity._builds1703||0)+1;
   if(!drawCity._cache)drawCity._cache=document.createElement('canvas');
   const cv1703=drawCity._cache;
   if(cv1703.width!==cv.width+PAD1703*2)cv1703.width=cv.width+PAD1703*2;
   if(cv1703.height!==cv.height+PAD1703*2)cv1703.height=cv.height+PAD1703*2;
   const g=cv1703.getContext('2d');
   g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
   g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=true;
   let clip1703=null;
   if(same1703&&(dx1703||dy1703)){
    const sx1703=Math.round(dx1703),sy1703=Math.round(dy1703);
    g.globalCompositeOperation='copy';
    g.drawImage(cv1703,-sx1703,-sy1703);
    g.globalCompositeOperation='source-over';
    clip1703=[];
    if(sx1703>0)clip1703.push([cv1703.width-sx1703,0,sx1703,cv1703.height]);
    else if(sx1703<0)clip1703.push([0,0,-sx1703,cv1703.height]);
    if(sy1703>0)clip1703.push([0,cv1703.height-sy1703,cv1703.width,sy1703]);
    else if(sy1703<0)clip1703.push([0,0,cv1703.width,-sy1703]);
    drawCity._strips1703=(drawCity._strips1703||0)+1}
   const padU=PAD1703/sc1703;
   const ex0=vx0-padU,ey0=vy0-padU,ex1=vx1+padU,ey1=vy1+padU;
   g.save();
   if(clip1703){g.beginPath();
    for(const r of clip1703)g.rect(r[0],r[1],r[2],r[3]);g.clip()}
   g.translate(PAD1703+cv.width/2,PAD1703+cv.height/2);g.scale(sc1703,sc1703); /* cam centre -> cache centre; viewport top-left -> PAD,PAD */
   g.translate(-cam.x,-cam.y);
   g.fillStyle='#22331f';g.fillRect(ex0,ey0,ex1-ex0,ey1-ey0);
   const pkx=plate.naturalWidth/WORLD.w,pky=plate.naturalHeight/WORLD.h;
   const psx=Math.max(0,ex0),psy=Math.max(0,ey0);
   const pex=Math.min(WORLD.w,ex1),pey=Math.min(WORLD.h,ey1);
   if(pex>psx&&pey>psy)g.drawImage(plate,psx*pkx,psy*pky,
    (pex-psx)*pkx,(pey-psy)*pky,psx,psy,pex-psx,pey-psy);
   /* v1718 edge-stretch the photo edge into camera overscroll */
   if(ex0<0)g.drawImage(plate,0,0,3*pkx,plate.naturalHeight,
    ex0,ey0,-ex0,ey1-ey0);
   if(ex1>WORLD.w)g.drawImage(plate,(WORLD.w-3)*pkx,0,3*pkx,
    plate.naturalHeight,WORLD.w,ey0,ex1-WORLD.w,ey1-ey0);
   if(ey0<0)g.drawImage(plate,0,0,plate.naturalWidth,3*pky,
    ex0,ey0,ex1-ex0,-ey0);
   if(ey1>WORLD.h)g.drawImage(plate,0,(WORLD.h-3)*pky,
    plate.naturalWidth,3*pky,ex0,WORLD.h,ex1-ex0,ey1-WORLD.h);
   for(let i=0;i<5;i++){const li=img('photo-depth-'+dn+'-'+i+'.webp');
    if(!li.complete||!li.naturalWidth)continue;
    const f=(i+1)/5,ox=-parX*f*f,oy=-parY*f*f;
    const sx=Math.max(0,ex0-ox),sy=Math.max(0,ey0-oy);
    const ex=Math.min(WORLD.w,ex1-ox),ey=Math.min(WORLD.h,ey1-oy);
    if(ex<=sx||ey<=sy)continue;
    const kx=li.naturalWidth/WORLD.w,ky=li.naturalHeight/WORLD.h;
    g.drawImage(li,sx*kx,sy*ky,(ex-sx)*kx,(ey-sy)*ky,sx+ox,sy+oy,ex-sx,ey-sy)}
   g.restore()}
  x.save();x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;
  x.drawImage(drawCity._cache,
   PAD1703+(cam.x-drawCity._cam1703.x)*sc1703,
   PAD1703+(cam.y-drawCity._cam1703.y)*sc1703,
   cv.width,cv.height,0,0,cv.width,cv.height);x.restore()}
 /* entities sorted by depth: occluders (photo crops) + dynamics */
 const ents=[],dyn=[],sc1706=cam.z*DPR; /* v1706 occluder backing scale */
 const npcList=placeNpcs();
 const dyn0=[hero,...npcList]; /* v1703 one NPC list per frame */
 for(const c of CATS)if(c.scene==='city')dyn0.push(c);
 for(const rp of remotePlayers.values())if(rp.scene==='city')dyn0.push(rp);
 if(compPos&&compPos.scene==='city')dyn0.push(compPos); /* v1707 every dynamic an occluder can cover */
 const push=(depth,fn)=>ents.push({depth,fn});
 /* building occluders: redraw the photo building over anyone
    walking behind it -> real 2.5D depth sorting */
 /* v1702 exact sprites: every building + fountain is its own
    alpha-masked sprite (silhouette of the real building, day and
    night), depth-sorted against hero/NPC. Collision = the same
    sprite body footprint only. */
 for(const id of BIDS){const d=BLD[id],bx=SPRITE_BOX[id];
  if(X(bx[2])<vx0||X(bx[0])>vx1||X(bx[3])<vy0||X(bx[1])>vy1)continue;
  /* v1702 depth root: sprite was redrawn ALWAYS over the plate, so
     it fell on the hero as a rectangle. Plate already shows the
     building; sprite occluder only when someone is BEHIND it, and
     faded over the hero so he stays visible (real 2.5D sorting) */
  /* v1719 roof-edge root: behind = feet inside the FOOT footprint
     span (same row+shrink as collision), not the sprite box —
     beside the building on open ground is in front of its roof */
  const behind=dyn0.filter(e=>{if(!(e.y<X(d.base-4)&&e.y>X(bx[1])))return false;
   const py=e.y/K,row=FOOT[id][Math.min(7,Math.max(0,Math.floor((py-(d.base-44))/6)))];
   const shrink=py<d.base-44?(d.base-44-py)*0.52:0; /* v1721 back rows narrower: front alpha span stuck out over grass/roads around market/smithy/stable */
   return row&&e.x>X(row[0]+shrink)&&e.x<X(row[1]-shrink)});
  if(!behind.length)continue;
  const heroBehind=behind.includes(hero);
  push(X(d.base),()=>{const im=img('sprite-'+id+'-'+dn+'.webp');
   if(!(im.complete&&im.naturalWidth))return;
   const dw1706=X(bx[2]-bx[0]),dh1706=X(bx[3]-bx[1]);
   occBlit1706(occPrescale1706('sprite-'+id+'-'+dn,sc1706,
    dw1706*sc1706,dh1706*sc1706,(g,w,h)=>g.drawImage(im,0,0,w,h)),
    X(bx[0]),X(bx[1]),dw1706,dh1706,heroBehind?0.85:0.92,
    vx0,vy0,vx1,vy1,occBoxes1707(behind))})}
 /* south wall occluder band */
 const bandCovered1707=dyn0.filter(e=>e.y+40>X(1185)&&e.y-190<X(1440)&&e.y<X(1345)); /* v1715 band top = inner wall top edge */
 if(vy1>X(1185)&&bandCovered1707.length)push(X(1345),()=>{
  const ky1706=plate.naturalHeight/1440;
  occBlit1706(occPrescale1706('band-'+dn,sc1706,WORLD.w*sc1706,
   X(255)*sc1706,(g,w,h)=>g.drawImage(plate,0,1185*ky1706,
    plate.naturalWidth,255*ky1706,0,0,w,h)),
   0,X(1185),WORLD.w,X(255),
   (hero.y<X(1345)&&hero.y>X(1100))?0.45:0.92,vx0,vy0,vx1,vy1,
   occBoxes1707(bandCovered1707))});
 /* v1719 south gate arch occluder: arch crown plate crop
    px855..1065 py1060..1120 redrawn over anyone in the gate
    corridor north of the arch front (py1030..1185), depth
    py1185, so the hero passes under the arch instead of
    reading as standing on its crown; identity pixels elsewhere */
 const archCovered1719=dyn0.filter(e=>Math.abs(e.x-X(960))<X(80)&&
  e.y>X(1030)&&e.y<X(1185));
 if(archCovered1719.length&&vy1>X(1060)&&vy0<X(1120))push(X(1185),()=>{
  const kx1719=plate.naturalWidth/1920,ky1719=plate.naturalHeight/1440;
  occBlit1706(occPrescale1706('gatearch-'+dn,sc1706,X(210)*sc1706,
   X(60)*sc1706,(g,w,h)=>g.drawImage(plate,855*kx1719,1060*ky1719,
    210*kx1719,60*ky1719,0,0,w,h)),
   X(855),X(1060),X(210),X(60),
   archCovered1719.includes(hero)?0.58:0.92,vx0,vy0,vx1,vy1,
   occBoxes1707(archCovered1719))});
 /* fountain crystal occluder + bobbing floating crystals */
 push(X(745),()=>{const _fi=img('sprite-fountain-'+dn+'.webp'),_fb=SPRITE_BOX.fountain;
  const fCovered1707=dyn0.filter(e=>e.y<X(745)&&e.y>X(455)&&e.x>X(840)&&e.x<X(1080));
  if(_fi.complete&&_fi.naturalWidth&&fCovered1707.length){
   const dw1706=X(_fb[2]-_fb[0]),dh1706=X(_fb[3]-_fb[1]);
   occBlit1706(occPrescale1706('sprite-fountain-'+dn,sc1706,
    dw1706*sc1706,dh1706*sc1706,(g,w,h)=>g.drawImage(_fi,0,0,w,h)),
    X(_fb[0]),X(_fb[1]),dw1706,dh1706,
    (hero.y<X(745)&&hero.y>X(455)&&hero.x>X(840)&&hero.x<X(1080))?0.45:0.92,
    vx0,vy0,vx1,vy1,occBoxes1707(fCovered1707))}
  for(let i=0;i<4;i++){const im=img('pxd-crystal-floating-'+(i+1)+'.webp');
   if(!im.complete||!im.naturalWidth)continue;
   const a=T*.7+i*1.57,bob=Math.sin(T*2.1+i*1.4)*9;
   x.drawImage(im,X(960+Math.cos(a)*118)-19,X(600+Math.sin(a)*26)+bob-19,38,38)}});
 const top=cam.y-cam.viewH/2;
 const _inView=(px,py)=>px>vx0-40&&px<vx1+40&&py>vy0-40&&py<vy1+160;
 for(const n of npcList)if(n.y>top+56&&_inView(n.x,n.y))
  dyn.push({depth:n.y,kind:2,n});
 for(const c of CATS)if(c.scene==='city'&&c.y>top+36&&_inView(c.x,c.y))
  dyn.push({depth:c.y,kind:3,c});
 for(const rp of remotePlayers.values())
  if(rp.scene==='city'&&rp.y>top+56&&_inView(rp.x,rp.y))
   dyn.push({depth:rp.y,kind:4,rp});
 dyn.push({depth:hero.y,kind:5});
 dyn.push({depth:compPos?compPos.y:hero.y+16,kind:6});
 dyn.sort((a,b)=>(a.depth-b.depth)||((a.kind===5?1:0)-(b.kind===5?1:0)));
 ents.sort((a,b)=>a.depth-b.depth);
 let si=0,di=0;
 const drawDyn=r=>{const ex=r.kind===2?r.n.x:r.kind===3?r.c.x:r.kind===4?r.rp.x:hero.x;
  const ey=r.depth,ds=0.84+Math.max(0,Math.min(1,ey/WORLD.h))*0.30;
  x.save();x.translate(ex,ey);x.scale(ds,ds);x.translate(-ex,-ey);
  if(r.kind===2)drawNpc(r.n);else if(r.kind===3)drawCat(r.c);
  else if(r.kind===4)drawRemotePlayer(r.rp);
  else if(r.kind===5){drawHeroRing();drawHero(heroAlpha)}
  else drawCompanion();
  x.restore()};
 while(si<ents.length||di<dyn.length){
  if(di>=dyn.length||(si<ents.length&&ents[si].depth<=dyn[di].depth))
   ents[si++].fn();else drawDyn(dyn[di++])}
 /* v1702 Eron: door opening removed - doors stay as in photo */
 /* living overlays, professional density, all view-culled */
 const smoke=img('sprite-smoke.png');
 if(smoke.complete&&smoke.naturalWidth)
  for(const ch of[[255,745],[690,640],[470,270],[1310,905]])
   if(X(ch[0])>vx0-120&&X(ch[0])<vx1+120&&X(ch[1])>vy0-200&&X(ch[1])<vy1+80)
   {x.save();for(let i=0;i<4;i++){const q=(T*.11+i/4)%1;
    x.globalAlpha=.42*(1-q); /* v1704 one save/restore per chimney, same pixels */
    x.drawImage(smoke,X(ch[0])+q*46+windAt(T+q*8)*22-12,
     X(ch[1])-q*104-12,22+q*40,22+q*40)}x.restore()}
 const spark=img('sprite-spark.png');
 if(spark.complete&&spark.naturalWidth&&X(330)>vx0-120&&X(330)<vx1+120&&
  X(925)>vy0-160&&X(925)<vy1+80)
  {x.save();for(let i=0;i<12;i++){const q=(T*1.3+i/12)%1;
   x.globalAlpha=1-q;
   x.drawImage(spark,X(330)+Math.sin(i*7+T)*30*q,X(925)-q*66,8,8)}x.restore()}
 /* fountain spray + crystal pulse glow */
 if(X(960)>vx0-220&&X(960)<vx1+220&&X(640)>vy0-260&&X(640)<vy1+220){
  x.save();x.fillStyle='rgba(205,240,255,.92)';x.beginPath();
  for(let i=0;i<20;i++){const q=(T*.8+i/20)%1;
   const ax=X(960)+Math.sin(i*2.4)*58*q,ay=X(578)-q*64+q*q*84;
   x.moveTo(ax+2.6,ay);x.arc(ax,ay,2.6,0,7)}
  x.fill();x.restore()}
 const glow=img('light_sharp.png');
 if(glow.complete&&glow.naturalWidth){x.save();
  x.globalCompositeOperation='lighter';
  /* fountain + enchanter crystal pulse (palette #6c00ab) */
  x.globalAlpha=(.20+.09*Math.sin(T*2.4))*(1+night*1.9);
  const bobY=Math.sin(T*1.7)*6;
  x.drawImage(glow,X(960)-86,X(548)+bobY-86,172,172);
  x.globalAlpha=(.14+.07*Math.sin(T*2.9+1))*(1+night*1.9);
  x.drawImage(glow,X(1112)-58,X(120)-58,116,116);
  if(night>.03)for(const l of LAMPS){
   if(X(l[0])<vx0-120||X(l[0])>vx1+120||X(l[1])<vy0-160||X(l[1])>vy1+120)continue;
   x.globalAlpha=Math.min(1,night*(1.25+Math.sin(T*7+l[0])*.1));
   x.drawImage(glow,X(l[0])-48,X(l[1])-76,96,96)}
  x.restore()}
 /* river shimmer + waterfall streaks */
 const water=img('sheet-water-8f.webp');
 if(water.complete&&water.naturalWidth){const fw=water.naturalWidth/8;
  const fr=Math.floor(T*8)%8;
  for(const p of[[1450,400],[1395,465],[1340,535],[1358,665],[1385,712],[1280,800],[1180,868],[1500,360]])
   if(X(p[0])>vx0-90&&X(p[0])<vx1+90&&X(p[1])>vy0-90&&X(p[1])<vy1+90)
    x.drawImage(water,fr*fw,0,fw,water.naturalHeight,X(p[0])-30,X(p[1])-16,60,32)}
 x.save();x.strokeStyle='rgba(195,238,255,.8)';x.lineWidth=2.4;
 for(const wf of[[1445,392],[1352,642],[1240,822]])
  if(X(wf[0])>vx0-90&&X(wf[0])<vx1+90&&X(wf[1])>vy0-120&&X(wf[1])<vy1+90)
  for(let i=0;i<6;i++){const q=(T*.55+i/6)%1;
   const wx=X(wf[0])+(i-2.5)*7,wy=X(wf[1])+q*44;
   x.globalAlpha=.85*(1-q);x.beginPath();x.moveTo(wx,wy);x.lineTo(wx,wy+13);x.stroke()}
 x.restore();
 /* drifting clouds, birds, butterflies, petals/leaves on the wind */
 if(smoke.complete&&smoke.naturalWidth){x.save();x.globalAlpha=.10;
  for(let i=0;i<3;i++){
  const q=(T*.006+i/3)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+420)-210,
   ey=cam.y-cam.viewH/2+34+i*40;
  x.drawImage(smoke,ex,ey,170,58)}x.restore()}
 const bird=img('sprite-bird.png'),bfly=img('sheet-butterfly-8f.png'),
  leaf=img('sprite-leaf.png');
 if(bird.complete&&bird.naturalWidth)for(let i=0;i<4;i++){
  const q=(T*.014+i/4)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+180)-90,
   ey=cam.y-cam.viewH/2+58+i*42+Math.sin(T*2+i*1.7)*9;
  x.drawImage(bird,ex,ey,27,20)}
 if(bfly.complete&&bfly.naturalWidth){const fw=bfly.naturalWidth/8;
  const fr=Math.floor(T*10)%8;
  for(let i=0;i<7;i++){const ex=X(960)+Math.sin(T*.55+i*1.7)*340+windAt(T+i)*26,
    ey=X(640)+Math.cos(T*.75+i*2.1)*190+44+Math.sin(T*6+i)*6;
   if(ex>vx0-40&&ex<vx1+40&&ey>vy0-40&&ey<vy1+40)
    x.drawImage(bfly,fr*fw,0,fw,bfly.naturalHeight,ex,ey,19,15)}}
 if(leaf.complete&&leaf.naturalWidth)for(let i=0;i<8;i++){
  const q=(T*.026+i/8)%1;
  const ex=cam.x-cam.viewW/2+q*cam.viewW+windAt(T+i*3)*30,
   ey=cam.y-cam.viewH/2+((i*173)%Math.max(200,cam.viewH-120))+Math.sin(T+i)*16;
  x.save();x.globalAlpha=.85;x.translate(ex,ey);x.rotate(T*1.4+i);
  x.drawImage(leaf,-7,-7,14,14);x.restore()}
 if(night>.25){x.save();x.globalCompositeOperation='lighter';
  for(let i=0;i<26;i++){const ex=X(960)+Math.sin(T*.23+i*2.39)*620+Math.sin(T*1.3+i)*24,
    ey=X(700)+Math.cos(T*.19+i*1.71)*360+Math.sin(T*2.1+i*3)*14;
   if(ex<vx0-20||ex>vx1+20||ey<vy0-20||ey>vy1+20)continue;
   const tw=.35+.65*Math.abs(Math.sin(T*1.8+i*2.7));
   x.globalAlpha=night*tw;x.fillStyle='#ffe9a0';
   x.beginPath();x.arc(ex,ey,2.2,0,7);x.fill()}
  x.restore()}
 if(night>0&&night<1){x.save();
  x.fillStyle='rgba(14,12,52,'+(night*.30)+')';
  x.fillRect(vx0,vy0,cam.viewW,cam.viewH);x.restore()}
 for(const g of GATES)drawGateGlow(g);
 if(near&&near.type==='entrance')
  label(entranceX(near.b),entranceY(near.b)+16,near.b.icon+' '+near.b.name,near.b.acc,20,true);
 if(auStarted&&(_auFrame=(_auFrame+1)%6)===0){
  const prox=(px,py,r)=>Math.max(0,1-Math.hypot(hero.x-px,hero.y-py)/r);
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
 x.font='800 15px Vazirmatn,Tahoma'; /* v1705 clock pill top-center tiny/unreadable live: 13px at perfScale .52-.72 backing = 7-9px glyphs; 15px/28px pill, same place */
 if(minKey!==clockMin){clockMin=minKey;
  const fa2=n=>String(n).padStart(2,'0').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]);
  clockTxt='🕐 '+fa2(hh)+':'+fa2(mm);
  clockW=x.measureText(clockTxt).width+26}
 x.fillStyle='rgba(20,14,38,.78)';x.beginPath();
 if(x.roundRect)x.roundRect(W/2-clockW/2,8,clockW,28,14);
 else x.rect(W/2-clockW/2,8,clockW,28);
 x.fill();x.strokeStyle='rgba(217,168,78,.8)';x.stroke();
 x.fillStyle='#ffe9b8';x.textAlign='center';x.textBaseline='middle';
 x.fillText(clockTxt,W/2,22);x.restore();
 if(_q1703.debug){x.save();x.setTransform(1,0,0,1,0,0);
  x.font='700 13px monospace';x.textAlign='center';x.textBaseline='middle';
  let _nn1714=null,_nd1714=1e9;for(const _n1714 of placeNpcs()){const _d1714=Math.hypot(_n1714.x-hero.x,_n1714.y-hero.y);if(_d1714<_nd1714){_nd1714=_d1714;_nn1714=_n1714}}
  const _dt1712='HERO '+Math.round(hero.x/K)+','+Math.round(hero.y/K)+' '+scene+' solid='+(solidAt(hero.x,hero.y)?1:0)+(_nn1714?' NPC '+_nn1714.b.id+' '+Math.round(_nn1714.x/K)+','+Math.round(_nn1714.y/K)+' d'+Math.round(_nd1714/K):'');
  const _dw1712=x.measureText(_dt1712).width+20;
  x.fillStyle='rgba(10,10,20,.82)';x.beginPath();
  const _dcx1720=Math.max(_dw1712/2+6,Math.min(W/2,W-168-_dw1712/2));if(x.roundRect)x.roundRect(_dcx1720-_dw1712/2,40,_dw1712,24,12);else x.rect(_dcx1720-_dw1712/2,40,_dw1712,24);
  x.fill();x.fillStyle='#7dffb0';x.fillText(_dt1712,_dcx1720,52);x.restore()}
};
/* big map = the exact photo city itself, alive, FULLSCREEN */
try{const _st=document.createElement('style');_st.textContent=
 'body #mini.miniBig1583{width:100vw!important;height:100dvh!important;max-width:none!important;'+
 'inset:0!important;right:0!important;top:0!important;border-radius:0!important;'+
 'aspect-ratio:auto!important;padding:0!important;border:none!important;background:#0b1220!important}'+
 'body #mini.miniBig1583 canvas{width:100vw!important;height:100dvh!important;'+
 'border-radius:0!important;object-fit:cover}';
 document.head.appendChild(_st)}catch(e){}
const _prevDrawMini=drawMini;let _miniBg=null,_miniAt=0;
drawMini=function(){
 if(scene!=='city')return _prevDrawMini();
 if(window.__paintMini1247)window.__paintMini1247();
 const el=$('miniCv');const _big=$('mini').classList.contains('miniBig1583');
 const _tw=_big?1200:300,_th=_big?928:232;
 if(el.width!==_tw){el.width=_tw;el.height=_th;_miniAt=0}
 const now=Date.now();
 if(now-_miniAt<120&&_miniBg)return;_miniAt=now;
 const m=el.getContext('2d');
 const _dn=nightAmt(hour1703())>.5?'night':'day';if(_dn==='night')loadNight();const plate=img('photo-city-'+_dn+'.webp');
 const MX=px=>8+px/1920*284,MY=py=>34+py/1440*190;
 if(!_miniBg||!_miniBg._ready||_miniBg._dn!==_dn){if(_miniBg)_miniBg._ready=false;
  if(!_miniBg){_miniBg=document.createElement('canvas');
   _miniBg.width=1200;_miniBg.height=928}
  const g=_miniBg.getContext('2d');g.setTransform(4,0,0,4,0,0);
  g.fillStyle='#16241c';g.fillRect(0,0,300,232);
  if(plate.complete&&plate.naturalWidth)g.drawImage(plate,8,34,284,190);
  g.strokeStyle='rgba(255,233,168,.8)';g.lineWidth=2;g.strokeRect(8,34,284,190);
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
  if(plate.complete&&plate.naturalWidth){_miniBg._ready=true;_miniBg._dn=_dn}}
 if(!_big&&_miniBg._ready){if(!drawMini._small1703||drawMini._smallDn1703!==_dn){
   if(!drawMini._small1703){drawMini._small1703=document.createElement('canvas');
    drawMini._small1703.width=300;drawMini._small1703.height=232}
   drawMini._small1703.getContext('2d').drawImage(_miniBg,0,0,300,232);
   drawMini._smallDn1703=_dn}
  m.drawImage(drawMini._small1703,0,0)} /* v1703 small minimap 1:1, no 1200x928 resample per call */
 else m.drawImage(_miniBg,0,0,el.width,el.height);
 const _ms=el.width/300;m.save();m.scale(_ms,_ms);
 const pulse=.55+.45*Math.sin(T*2.6);
 m.fillStyle='rgba(216,130,255,'+(.35+.4*pulse)+')';
 m.beginPath();m.arc(MX(960),MY(590),5+3*pulse,0,7);m.fill();
 m.fillStyle='rgba(160,225,255,.85)';
 for(let i=0;i<3;i++){const q=(T*.05+i/3)%1;
  m.beginPath();m.arc(MX(1250+q*260),MY(430+q*430),2.2,0,7);m.fill()}
 m.fillStyle='#fff';
 for(let i=0;i<3;i++){const q=(T*.03+i/3)%1;
  m.beginPath();m.arc(20+q*260,52+i*16+Math.sin(T*3+i)*3,2.4,0,7);m.fill()}
 const hx=MX(hero.x/K),hy=MY(hero.y/K);
 m.fillStyle='#ff5a5a';m.beginPath();m.arc(hx,hy,7,0,7);m.fill();
 m.strokeStyle='#fff';m.lineWidth=2.5;m.stroke();
 m.fillStyle='#fff';m.beginPath();m.arc(hx,hy,2.4,0,7);m.fill();m.restore();
};
window.__ashCityNative1705={name:'Ash City',fa:'شهر خاکستر',native:true,
 photoCity:true,depthLayers:5,parallax:true,occluders:true,
 naturalDoors:false,exactSprites:true,living:true,buildings:11,world:[2560,1920],
 gatesInWall:true,gateRoads:true,visibleCollisionOnly:true,night:true,exactNight:true,brightNight:true,realDepth:true,occluderFade:true,preciseFootprint:true,noWedge:true,nightPhoto:'eron-approved',solid:(px,py)=>solidAt(px,py),hour:hour1703,nightAmt:()=>nightAmt(hour1703())};
window.__ashCityNative1716=window.__ashCityNative1705;
window.__ashCityNative1715=window.__ashCityNative1705;
window.__ashCityNative1714=window.__ashCityNative1705;
window.__ashCityNative1713=window.__ashCityNative1705;
window.__ashCityNative1712=window.__ashCityNative1705;
window.__ashCityNative1711=window.__ashCityNative1705;
window.__ashCityNative1710=window.__ashCityNative1705;
window.__ashCityNative1709=window.__ashCityNative1705;
window.__ashCityNative1708=window.__ashCityNative1705;
window.__ashCityNative1707=window.__ashCityNative1705;
window.__ashCityNative1706=window.__ashCityNative1705;
window.__ashCityNative1704=window.__ashCityNative1705;
window.__ashCityNative1703=window.__ashCityNative1705;
window.__ashCityNative1702=window.__ashCityNative1705;
window.__ashCityNative1700=window.__ashCityNative1705;
window.__ashCityNative1697=window.__ashCityNative1705;
window.__ashCityNative1695=window.__ashCityNative1705;
window.__ashCityNative1694=window.__ashCityNative1705;
})();
