/* v1725 Eron: things fell over hero + lag. Root: depth bands merged many objects and drew over any entity with py>=band*30-15 in a 200x230 box, for every dynamic incl off-screen (37 alpha blits, ~1.7Mpx/frame sim). Fix: per-object SAM2.1 bbox+base (Python/NumPy/PIL from sam21 masks), object drawn only when entity feet are north of that object's own base and x overlaps its bbox, clip=intersect(entity box,object bbox), one blit per band, view-culled (~478kpx/frame sim, less in view). Front of a building = nothing of it over hero; behind = it covers hero. v1724 Eron: better tools. Depth Anything V2 BASE (was small) depth + SAM2.1 hiera-base-plus (was SAM2 hiera-tiny) masks: 11 buildings (alch complete now) + fountain + 19 lamps + 10 trees, feathered alpha, photo in 30px depth bands over whoever is behind; grid auto-props masks were huge ground/sky and were rejected, stream mask included buildings and was rejected. Live v1721 faults: yard exemptions freed SW/NE wall, NPC radius wedged hero, river band stuck at bridge, auto-enter beside guard. */
const FOOT1724={"guild": [[263, 569], [330, 569], [308, 577], [307, 592], [299, 599], [291, 599], [285, 599], [285, 599], [291, 593], [293, 591], [293, 591], [293, 591], [285, 576], [270, 576], [270, 576], [270, 614], [278, 614], [278, 614], [278, 606], [278, 599], [278, 576], [278, 531], [278, 509], [298, 489], [300, 465], [300, 450], [300, 434], [300, 419], [308, 412], [330, 404]], "pvp": [[592, 811], [592, 818], [592, 824], [592, 824], [599, 817], [600, 816], [600, 816], [600, 816], [600, 816], [600, 816], [600, 816], [600, 816], [600, 816], [600, 816], [600, 816], [600, 816], [600, 816], [600, 824], [600, 824], [600, 824], [600, 824], [600, 824], [607, 824], [622, 824], [637, 824], [645, 816], [652, 779], [652, 756], [652, 726], [660, 719]], "ench": [[1117, 1221], [1117, 1221], [1117, 1229], [1110, 1229], [1102, 1221], [1102, 1214], [1110, 1215], [1110, 1229], [1115, 1229], [1117, 1229], [1110, 1229], [1110, 1222], [1110, 1221], [1110, 1214], [1102, 1244], [1102, 1244], [1095, 1244], [1087, 1244], [1087, 1244], [1102, 1230], [1102, 1236], [1110, 1236], [1108, 1238], [1102, 1244], [1102, 1244], [1102, 1244], [1072, 1237], [1072, 1230], [1072, 1221], [1065, 1221]], "temple": [[1395, 1627], [1395, 1628], [1395, 1634], [1394, 1634], [1388, 1636], [1388, 1642], [1388, 1642], [1388, 1642], [1388, 1642], [1388, 1642], [1388, 1642], [1388, 1642], [1403, 1642], [1403, 1642], [1403, 1642], [1395, 1642], [1388, 1642], [1388, 1642], [1395, 1634], [1395, 1634], [1408, 1621], [1403, 1619], [1403, 1619], [1403, 1598], [1403, 1582], [1425, 1567], [1470, 1559], [1470, 1559], [1470, 1559], [1470, 1559]], "clinic": [[1626, 1664], [1620, 1664], [1620, 1664], [1613, 1664], [1605, 1664], [1590, 1672], [1575, 1672], [1553, 1679], [1545, 1679], [1538, 1687], [1523, 1687], [1523, 1687], [1508, 1687], [1508, 1687], [1508, 1679], [1508, 1674], [1508, 1704], [1508, 1717], [1508, 1717], [1508, 1717], [1508, 1717], [1508, 1709], [1508, 1709], [1508, 1709], [1530, 1709], [1530, 1709], [1530, 1687], [1538, 1687], [1538, 1612], [1575, 1597]], "guard": [[1192, 1312], [1192, 1312], [1192, 1312], [1192, 1312], [1192, 1312], [1237, 1259], [1230, 1259], [1222, 1274], [1215, 1289], [1207, 1304], [1200, 1304], [1200, 1304], [1207, 1304], [1207, 1304], [1207, 1304], [1207, 1296], [1207, 1296], [1207, 1296], [1207, 1296], [1192, 1296], [1192, 1296], [1192, 1296], [1192, 1304], [1185, 1304], [1185, 1304], [1192, 1304], [1192, 1296], [1192, 1289], [1192, 1289], [1192, 1289]], "market": [[1094, 1230], [1087, 1237], [1087, 1246], [1070, 1261], [1057, 1281], [1057, 1289], [1057, 1289], [1050, 1289], [1042, 1281], [1027, 1281], [1027, 1304], [1020, 1311], [1020, 1319], [1020, 1319], [1019, 1334], [1012, 1334], [1011, 1334], [1005, 1334], [1010, 1334], [1012, 1328], [1012, 1326], [1057, 1326], [1057, 1326], [1027, 1326], [1027, 1319], [1027, 1304], [1027, 1304], [1035, 1296], [1027, 1289], [1026, 1274]], "stable": [[635, 698], [628, 704], [600, 704], [600, 711], [592, 719], [585, 719], [570, 726], [562, 726], [555, 726], [540, 726], [532, 726], [524, 726], [516, 726], [509, 726], [501, 726], [495, 726], [495, 728], [488, 734], [480, 734], [480, 720], [480, 719], [480, 719], [480, 719], [480, 711], [488, 659], [495, 651], [495, 644], [495, 644], [503, 644], [517, 636]], "inn": [[840, 1011], [840, 1011], [840, 1020], [840, 1034], [847, 1036], [847, 1043], [847, 1066], [847, 1071], [847, 1071], [847, 1065], [847, 1064], [847, 1064], [855, 1064], [855, 1064], [847, 1064], [832, 1064], [832, 1064], [832, 1072], [831, 1080], [825, 1086], [825, 1086], [830, 1086], [853, 1086], [876, 1094], [906, 1094], [907, 1087], [907, 1064], [915, 1056], [937, 1011], [937, 996]], "alch": [[368, 496], [368, 496], [368, 496], [428, 434], [420, 442], [405, 464], [398, 472], [390, 479], [389, 487], [383, 487], [383, 489], [381, 494], [375, 494], [375, 494], [375, 494], [375, 494], [375, 494], [383, 494], [383, 494], [383, 494], [383, 502], [383, 516], [383, 516], [383, 524], [390, 524], [390, 524], [426, 524], [465, 524], [508, 524], [368, 496]], "smith": [[210, 293], [210, 300], [210, 315], [210, 329], [210, 331], [203, 344], [195, 344], [195, 344], [195, 344], [195, 344], [195, 344], [195, 344], [195, 344], [195, 344], [203, 344], [187, 397], [180, 397], [180, 397], [180, 397], [186, 397], [180, 397], [187, 397], [188, 382], [188, 375], [195, 367], [203, 337], [210, 329], [218, 329], [225, 322], [225, 299]], "fountain": [[503, 539], [503, 539], [503, 539], [503, 539], [488, 554], [488, 554], [488, 554], [480, 554], [480, 554], [465, 556], [465, 569], [443, 563], [435, 584], [435, 599], [435, 606], [428, 606], [428, 606], [420, 606], [420, 606], [413, 599], [413, 599], [420, 591], [434, 592], [428, 606], [428, 606], [435, 606], [435, 606], [435, 606], [479, 606], [509, 531]]}; /* v1750 SAM2.1 foot spans completely new map, buildings same shape */
const BAND1724=[[12, 591, 89, 1470, 399], [13, 247, 264, 345, 399], [16, 697, 50, 1238, 500], [17, 269, 219, 1628, 551], [18, 1342, 303, 1635, 573], [19, 696, 432, 1350, 585], [20, 614, 466, 1275, 602], [22, 367, 551, 1568, 686], [23, 659, 472, 1365, 770], [25, 299, 534, 525, 799], [26, 1169, 612, 1740, 821], [27, 157, 663, 772, 838], [28, 531, 612, 1088, 917], [29, 846, 776, 908, 872], [30, 1491, 798, 1620, 928], [31, 216, 714, 863, 984], [33, 1161, 759, 1545, 1040], [34, 629, 894, 1297, 1035], [37, 1409, 995, 1508, 1119], [39, 351, 882, 1071, 1198], [43, 159, 975, 1761, 1319]]; /* [band,x0,y0,x1,y1] photo coords */
const OBJ1725=[[13, 263, 163, 614, 421, 410], [8, 592, 68, 824, 280, 266], [11, 1065, 23, 1244, 404, 370], [9, 1388, 34, 1642, 314, 298], [15, 1508, 287, 1717, 488, 474], [28, 1185, 759, 1304, 916, 890], [38, 1005, 990, 1334, 1237, 1210], [31, 480, 810, 734, 1012, 986], [22, 825, 467, 1094, 753, 714], [27, 375, 714, 524, 865, 858], [23, 180, 563, 397, 764, 754], [18, 413, 411, 606, 612, 594]]; /* [band,x0,y0,x1,y1,base] SAM2.1 v1750 */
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
const K=15/8; /* v1750 Eron: map completely changed, bigger, buildings same shape, photo 1920x1440 -> world 3600x2700 */
WORLD.w=3600;WORLD.h=2700;WORLD.wall=90;
const X=v=>v*K;
/* photo-coord building data: center, base, door, half-width, height */
const BLD={
 guild:{c:440,base:416,door:[472,336],hw:168,h:248},
 pvp:{c:728,base:272,door:[736,240],hw:136,h:184},
 ench:{c:1168,base:376,door:[1160,344],hw:80,h:328},
 temple:{c:1544,base:304,door:[1540,272],hw:152,h:232} /* v1750 Temple of Elements 16 incl darkness kept, same shape */,
 clinic:{c:1612,base:480,door:[1548,436],hw:100,h:192},
 guard:{c:1252,base:896,door:[1248,864],hw:60,h:144},
 market:{c:1168,base:1216,door:[1160,1144],hw:144,h:224},
 stable:{c:612,base:992,door:[640,944],hw:124,h:184},
 inn:{c:944,base:720,door:[912,656],hw:112,h:248},
 alch:{c:432,base:864,door:[460,824],hw:64,h:160},
 smith:{c:280,base:760,door:[320,720],hw:88,h:208}};
const GATEP={north:[140,288],west:[428,1120],south:[1625,1285] /* v1765 Eron: Grainfield gate place was not exact and its entrance was wall; actual SE gate opening centre */,east:[1688,284]}; /* v1750 gates flush in irregular wall NW/SW/SE/E */
const NPC_AT1716={stable:[770,1010],guard:[1330,905],guild:[545,430],market:[1280,1260]}; /* v1837 live v1835 Toren home door+105 stood on guild east roof, Ren home inside market FOOT span; both on open front cobble */ /* v1750 Mira east of stable yard, Arden east of guardhouse, visible road */
const NPC_BOX1716={stable:[740,830,980,1050],guard:[1300,1390,870,940]};
const RIVER=[[1580,0],[1540,120],[1480,240],[1450,360],[1470,480],[1500,600],[1480,720],[1520,840],[1580,960],[1620,1080]];
const LAMPS=[[140,288],[300,360],[420,430],[420,470],[620,470],[420,610],[620,610],[700,330],[820,400],[1050,430],[1150,430],[1450,340],[1600,340],[1500,520],[1400,588],[1550,588],[1420,832],[1570,832],[850,700],[1000,760],[350,800],[500,900],[560,1030],[720,1060],[1200,940],[1330,905],[1050,1180],[1280,1180],[1160,1280],[428,1120],[1625,1285],[1688,284],[760,880],[900,980],[1020,1080],[220,520],[180,760],[300,980],[1700,520],[1680,760],[1660,960],[560,180],[820,220],[1040,300],[520,640],[960,560]]; /* v1754 night redesigned from scratch like Eron reference: city lit by own lamps, no white wash */
const WIND=[0.398,0.698,0.662,0.513,0.212,-0.236,-0.64,-0.691,-0.165,0.349,0.322,0.017,-0.279,-0.34,-0.164,0.053,-0.059,-0.452,-0.715,-0.781,-0.566,-0.173,0.159,0.153,-0.108,-0.343,-0.554,-0.607,-0.308,0.227,0.459,0.135];
const windAt=t=>WIND[Math.floor(t*2)%32];
const imgs={};
function img(name){if(!imgs[name]){const im=new Image();
 im.decoding='async';im.src='assets/ash-city/'+name;
 if(typeof plateReady==='function')plateReady(im);imgs[name]=im}return imgs[name]}
const BIDS=Object.keys(BLD);
['light_sharp.png' /* v1880 old Ash City photo preload deleted; hybrid living video is the only map */,'sprite-smoke.png','sprite-spark.png',
 'sheet-butterfly-8f.png','sprite-bird.png','sprite-leaf.png','sheet-water-8f.webp',
 'pxd-crystal-floating-1.webp','pxd-crystal-floating-2.webp',
 'pxd-crystal-floating-3.webp','pxd-crystal-floating-4.webp'].forEach(img);
/* night plate+layers lazy: decode on first night frame, not at entry */
let nightLoaded=false;
function loadNight(){nightLoaded=true} /* v1880 night photo/depth deleted */
for(const b of B){const d=BLD[b.id];if(!d)continue;
 b.x=X(d.door[0]);b.y=X(d.base);b.door1694=[X(d.door[0]),X(d.door[1])];
 b.fp=[X(d.c-d.hw),X(d.c+d.hw),X(d.base-150)];
 const _na1716=NPC_AT1716[b.id]||[d.door[0]+105,d.door[1]+58];
 b.npcAt=[X(_na1716[0]),X(_na1716[1])]}
FOUNTAIN.x=X(520);FOUNTAIN.y=X(540);FOUNTAIN.r=X(95);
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
  else{const px=st.x/K,py=st.y/K,top=d.base-170;
   if(py>top&&py<d.base+3&&!(py>d.base-50&&Math.abs(px-d.door[0])<36)){
    const rows=FOOT1724[n.b.id],row=rows[Math.max(0,Math.min(29,Math.floor((py-(d.base-168))/6)))]||rows[29];
    if(row&&Math.abs(px-(row[0]+row[1])/2)<(row[1]-row[0])/2*0.72)st.y=X(d.base+14)}}}
 return st};
for(const c of CATS)if(c.scene==='city'){c.home=[X(700),X(680)];
 c.box=[X(620),X(900),X(640),X(760)];c.x=c.home[0]+(c.a-2)*70;c.y=c.home[1];
 c.tx=c.x;c.ty=c.y}
window.__worldProps1393=[];
const prevEntranceX=entranceX,prevEntranceY=window.entranceY;
entranceX=function(b){const _lb1815=b&&!b.door1694?B.find(v=>v.id===b.id):null;const _d1815=(b&&b.door1694)||(_lb1815&&_lb1815.door1694);return _d1815?_d1815[0]:prevEntranceX(b)}; /* v1815 restored-interior building copy has no door1694: resolve live door by id, first exit lands front of same door never fountain */
window.entranceY=function(b){const _lb1815=b&&!b.door1694?B.find(v=>v.id===b.id):null;const _d1815=(b&&b.door1694)||(_lb1815&&_lb1815.door1694);return _d1815?_d1815[1]+14:
 (prevEntranceY?prevEntranceY(b):b.y+34)};
window.__cityBody993=function(){return null};
/* v1702 hero wedging root: main footprint probes +-24px sealed
   streets/doors; in city probe feet only (+-9/+-5) so hero slides
   along visible bodies and never sticks on invisible corners */
const _solidFootOrig=window.__solidFoot1396;
window.__solidFoot1396=function(px,py){
 if(scene!=='city')return _solidFootOrig(px,py);
 return solidAt(px,py)||solidAt(px-14,py)||solidAt(px+14,py)|| /* v1833 feet width probes: feet never overlap barrels/crates/fence/roof edge; gate/door/bridge channels wider */
  solidAt(px,py-8)||solidAt(px,py+8)};
/* v1708 city depen: nearest exit, small alignment bonus only, so a
   thin visible body (wall band/river) can never be jumped by the
   exit search; non-city scenes keep main __depen1393 exactly */
const _depenOrig1708=window.__depen1393;
window.__depen1393=function(px,py,dx,dy,solidFn){
 if(scene!=='city')return _depenOrig1708?_depenOrig1708(px,py,dx,dy,solidFn):null;
 /* v1731 Eron: hero jumps back when he hits those places. Root: depen
    fired on a mere footprint-probe touch (centre free) and teleported
    him up to 64u to the nearest free footprint point, often backwards.
    Now: centre free = no depen at all, he just stops/slides. Centre
    truly inside a body = one small 5u step toward the nearest exit,
    repeated per frame, never a jump. */
 if(!solidAt(px,py))return null;
 let best=null,bs=1e18;const m=Math.hypot(dx,dy),ux=m?dx/m:0,uy=m?dy/m:0;
 for(let r=8;r<=384;r+=8)for(let a=0;a<16;a++){ /* v1847 live v1844 hero trapped east temple wall: exit search 96u never found free centre inside wall/river/temple solid, depen null and every input reset; search to 384u, still one 5u step, never a jump through a body */
  const ex=px+Math.cos(a*Math.PI/8)*r,ey=py+Math.sin(a*Math.PI/8)*r;
  if(solidFn(ex,ey))continue;
  const score=r-(m?10*((ex-px)*ux+(ey-py)*uy)/r:0)+(ey>py?0:2);
  if(score<bs){bs=score;best=[ex,ey]}}
 if(!best)return null;
 const d=Math.hypot(best[0]-px,best[1]-py)||1,st=Math.min(5,d);
 return [px+(best[0]-px)/d*st,py+(best[1]-py)/d*st]};
function segDist(px,py,a,b){const vx=b[0]-a[0],vy=b[1]-a[1];
 const t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy)));
 return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t))}
const WALLP1750=[[140,288],[220,200],[360,140],[560,95],[800,70],[1040,75],[1240,110],[1500,120],[1720,180],[1820,300],[1860,500],[1840,750],[1800,1000],[1720,1180],[1680,1240],[1625,1285],[1450,1330],[1100,1330],[800,1340],[560,1280],[428,1120],[300,1020],[180,850],[90,650],[70,450],[140,288]];
function wallDist1750(px,py){let best=1e9;for(let i=0;i<WALLP1750.length-1;i++){const a=WALLP1750[i],b=WALLP1750[i+1];
 if(px<Math.min(a[0],b[0])-72||px>Math.max(a[0],b[0])+72||py<Math.min(a[1],b[1])-72||py>Math.max(a[1],b[1])+72)continue; /* v1833 turret/arch endpoint within band60 was bbox-rejected at 30, manual onto turret */
 const d=segDist(px,py,a,b);if(d<best)best=d}return best}
function inGate1750(px,py){for(const gid in GATEP){const g=GATEP[gid];if(Math.hypot(px-g[0],py-g[1])<27)return true /* v1844 hero stood on east wooden gate: corridor was wider than the visible opening, gate door/towers solid, passage centre open */ /* v1834 gate arch passage full visible opening, stones beside solid */ /* v1833 gate arch stones beside opening solid, passage centre open */}return false} /* v1832 gate corridor = visible opening only, cap beside gate solid */ /* v1805 gate corridor = visible opening only, wall beside gate solid */
function inWall1750(px,py){let inside=false;for(let i=0,j=WALLP1750.length-1;i<WALLP1750.length;j=i++){const a=WALLP1750[i],b=WALLP1750[j];
 if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))inside=!inside}return inside}
const prevSolid=solidAt;
const _solidGrid1835=new Int8Array(1920*1440).fill(-1); /* v1835 FPS live v1834 27-49 worst7-8: city collision is static, path/footprint probes re-ran wall/building/cap polygon math thousands of times; photo-res grid memo, identical results */
solidAt=function(x0,y0){if(scene==='city'){const _gx=Math.round(x0/K),_gy=Math.round(y0/K);if(_gx>=0&&_gx<1920&&_gy>=0&&_gy<1440){const _gi=_gy*1920+_gx,_gv=_solidGrid1835[_gi];if(_gv>=0)return _gv===1;const _r=_solidCity1835(x0,y0);_solidGrid1835[_gi]=_r?1:0;return _r}}return _solidCity1835(x0,y0)};
const _solidCity1835=function(x0,y0){
 if(scene!=='city')return prevSolid(x0,y0);
 const px=x0/K,py=y0/K;
 /* visible bodies only — no invisible walls anywhere */
 if(!inGate1750(px,py)&&wallDist1750(px,py)<(inWall1750(px,py)?66:98) /* v1837 live v1835 hero on wall cap beside trees/walls: inside cap band66, gate opening only */)return true; /* v1834 live v1833 hero on city wall top path: outside-wall cap/walkway solid to visible outer face, inside band60 roads open, gate opening only */ /* v1832 live v1831 hero walks/lands city wall: visible parapet+face wider than 52 photo px beside gates */ /* v1808 full parapet+face solid, east wall top not standable; v1806 live: hero stood on east wall parapet, visible wall band is wider than 20 photo px; full parapet solid, gate opening only */
 if(px<14||px>1906||py<14||py>1426)return true; /* map edge terrain */
 for(let bi1805=0;bi1805<BIDS.length;bi1805++){const id=BIDS[bi1805],d=BLD[id],o=OBJ1725[bi1805];
  /* v1805 live root: solid band was only base-62, hero entered
     side walls/roof footprint from east/west. Solid is now the
     visible ground footprint (SAM bbox x-range, base-94..base,
     tapered at back), door corridor open, roads beside/behind
     outside the bbox stay open, no invisible wall. */
  if(o&&py>o[2]+4&&py<d.base+3){
   if(py>d.base-24&&Math.abs(px-d.door[0])<24 /* v1853 live v1852 temple roof/wall climbable via door corridor shaft; corridor is the door step only, FOOT body solid north of it */ /* v1843 hero on roofs/turret: door corridor was a climb shaft north onto the roof; corridor is the door step only */)continue;
   /* v1837 live v1835 temple entry on clinic green roof, hero roof/
      tree beside walls, body behind temple wall: rectangular SAM
      bboxes overlap diagonal neighbours (temple/clinic) creating
      false solid on plaza/steps and false open roof edges. Solid =
      measured FOOT1724 row span for base-168..base, bbox only above
      that (roof top), door corridor open, roads beside open. */
   if(py>=d.base-168){const _fr1837=FOOT1724[id],_row1837=_fr1837&&_fr1837[Math.max(0,Math.min(29,Math.floor((py-(d.base-168))/6)))];
    if(_row1837&&px>_row1837[0]-14&&px<_row1837[1]+14)return true /* v1852 hero on guild roof/tower edge: FOOT span margin to exact visible edge */ /* v1841 hero green roof/tower edge: FOOT span margin exact visible edge */ /* v1839 live v1837 hero on clinic green roof/chimney/wizard tower: FOOT span shrunk 2px each side left roof edge open */}
   else{const inset1805=-14; /* v1852 hero on guild tower/roof: SAM bbox narrower than turret/roof edge, visible body margin solid, roads beside bbox+14 stay open */
    if(px>o[1]+inset1805&&px<o[3]-inset1805)return true}}}
 /* v1805 visible bench bases only (photo-measured centres) */
 const BENCH1805=[[365,518],[445,455],[600,458],[665,506],[480,410],[588,347],[841,275],[1162,441],[1670,620],[1371,1066],[1129,1310],[1727,1291],[481,977],[709,495],[317,394]];
 for(const b1805 of BENCH1805){const bx1805=(px-b1805[0])/38,by1805=(py-b1805[1])/16; /* v1852 hero on bench/lamp: visible bench body exact */ /* v1839 live v1837 hero on bench: visible bench body wider than 25x11 ellipse */
  if(bx1805*bx1805+by1805*by1805<1)return true}
 const onBridge=(px>1340&&px<1612&&py>552&&py<568)||(px>1370&&px<1642&&py>824&&py<840); /* v1863 live v1862 hero trapped at south bridge west mouth every input incl south/SW return, reload same spot: deck channel started px1392/1422 east of the west road ends (freeTarget snap 2490/2550u=px1328/1360) and the south deck lamps [1420,832]/[1570,832] sat solid on the centreline px1409-1431/1559-1581, inside the +-3 rail-guide band; channel now joins both road ends both bridges, water/rail beside deck stays solid */
 if(!onBridge)for(const l1852 of LAMPS){const lx1852=(px-l1852[0])/11,ly1852=(py-l1852[1])/7;if(lx1852*lx1852+ly1852*ly1852<1)return true} /* v1863 bridge lamps on the deck channel never block the hero path; lamps beside deck/road stay solid */ /* v1852 hero stood on lamp: lamp post base exact solid, road around open */
 const fx=(px-520)/98,fy=(py-552)/60; /* v1853 live v1852 hero on fountain edge, guild exit on basin rim: visible step/rim solid, ring road around open */ /* v1833 fountain step/edge solid, ring road around open */ /* v1731 basin core only, ring fully passable */ /* v1730 basin only, ring road around fountain fully passable */ /* v1729 hero entered basin live v1727 */ /* v1724 basin only, plaza ring around fountain open */
 if(fx*fx+fy*fy<1)return true; /* fountain basin only */
 /* v1861 live v1860 hero stuck mid-bridge every input: v1857 deck narrowing sealed the east exit, river/ditch solid resumed east of the exemption before the road end (north solid px1548-1576, south px1578-1609 across the deck); narrow deck channel now joins both road ends, water beside deck stays solid */ /* v1857 live v1856 hero on bridge rail/wall: deck exemption wider than the walking surface; rail/parapet solid, deck centre channel open */ /* v1853 live v1852 hero crossed ditch/waterfall beside decks: exemption was wider than visible deck ends, bank beside deck is solid water/ditch */ /* v1839 live v1837 stream/waterfall walkable click+manual: bridge exemption was 280x42 water band beside deck; deck surface only, water/arch beside solid */ /* v1837 live v1835 east manual rail stuck, small bridge click west wall: deck band joins both road ends, water/arch beside solid */ /* v1835 live v1834 hero sprite/ring south of deck on front arch over river rocks: passable band = visible deck surface only (north deck centre py560, south py832 photo-measured), front arch/parapet and water beside solid */ /* v1834 bridge channel */ /* v1833 full visible bridge deck passable, reload on bridge never solid/teleported */ /* v1805 bridge deck only, old ellipse let hero cross water beside bridge */ /* v1750 two arched bridges over river */
 if(!onBridge&&((px>1300&&px<1650&&py>470&&py<650)||(px>1330&&px<1680&&py>740&&py<925))) /* v1853 ditch/waterfall beside both bridges solid over the whole visible bank, deck surface only passable */{for(let i=0;i<RIVER.length-1;i++)if(segDist(px,py,RIVER[i],RIVER[i+1])<84)return true /* v1857 live v1856 hero in ditch beside decks: visible ditch bank wider than 76 */ /* v1855 live v1854 hero in ditch/waterfall stones beside decks: visible bank wider than 66, deck exemption unchanged */ /* v1854 live v1853 hero on ditch stone/water edge beside decks: visible bank wider than 58 */} /* v1852 hero in ditch/waterfall beside both bridges: bank/ditch beside deck ends solid water, deck surface only passable, roads at deck ends open */
 if(!onBridge&&px>1360&&px<1740&&py>0&&py<1250) /* v1853 river/waterfall solid full visible length, pond ellipse south */for(let i=0;i<RIVER.length-1;i++) /* bbox reject lag */
  if(segDist(px,py,RIVER[i],RIVER[i+1])<72)return true; /* v1857 live v1856 hero in water/above waterfall: visible water wider than 62, deck exemption kept */ /* v1855 live v1854 hero inside waterfall/water: visible water wider than 52, door landings/talk sides verified clear */ /* v1854 live v1853 hero inside waterfall/water edge: visible water wider than 43, deck exemption unchanged */ /* v1832 live v1831 hero on river edge: full visible water width */ /* v1808 full visible water */ /* v1805 visible water width */ /* v1731 water core only */ /* v1730 water only, banks/bridge passable */ /* river water only */
 if(!onBridge){const pdx1805=(px-1535)/205,pdy1805=(py-990)/152; /* v1855 pond visible edge solid */ /* v1854 pond visible edge solid */
  if(pdx1805*pdx1805+pdy1805*pdy1805<1)return true} /* v1805 pond water body */ if(!onBridge)for(const _wf1856 of[[1470,500],[1500,730],[1540,930]]){const _wx1856=(px-_wf1856[0])/88,_wy1856=(py-_wf1856[1])/70; /* v1857 waterfall base/cliff edge exact visible width */if(_wx1856*_wx1856+_wy1856*_wy1856<1)return true} /* v1856 live v1855 hero stood on waterfall/cliff edge centre-free and stuck: visible waterfall base solid, deck exemption kept */
 /* v1827 live v1826: hero walked/stood on the market striped canopies
    (tapered bbox inset left canopy east/west edges + south crates open)
    and on the short stone terrace walls (no collision at all). Exact
    photo-measured canopy/crate polygons + low-wall segments with stair
    gaps; door corridor and roads stay open, no invisible wall. */
 if(px>990&&px<1360&&py>1070&&py<1260&&!(py>1160&&Math.abs(px-1160)<22)){ /* v1832 door corridor narrow, canopy/crates beside door solid */
  for(const poly1827 of CANOPY1827){let inside1827=false;
   for(let i=0,j=poly1827.length-1;i<poly1827.length;j=i++){
    const a=poly1827[i],b=poly1827[j];
    if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))inside1827=!inside1827}
   if(inside1827)return true}}
 /* v1829 live v1828: market exit feet on barrel, east blocked by
    stall props; barrel/fire body south of door is exact solid, and
    the curved south/east perimeter cap was walkable because the
    straight WALLP line sits south/west of the real inner cap edge
    (hero slid along cap stones to turret/tree). Exact visible cap
    polygons + inner-edge margin, gate openings and roads open. */
 if(px>1090&&px<1270&&py>1140&&py<1250){let _in1829=false;
  for(let i=0,j=BARREL1829.length-1;i<BARREL1829.length;j=i++){
   const a=BARREL1829[i],b=BARREL1829[j];
   if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))_in1829=!_in1829}
  if(_in1829)return true;
  for(let i=0;i<BARREL1829.length;i++)
   if(segDist(px,py,BARREL1829[i],BARREL1829[(i+1)%BARREL1829.length])<5)return true} /* v1834 barrel rim margin16 read as invisible collider beside arch/door; visible body only */ /* v1833 feet never overlap barrel/crate rim */ /* v1832 barrel/fire edge margin, feet never on barrel rim */
 if((px>470&&px<1590&&py>1130&&py<1370)||(px>1480&&px<1750&&py>1070&&py<1260)||(px>1570&&px<1830&&py>330&&py<1170)){ /* v1830 SE bbox: arch-top/turret cap x1590-1710 y1100-1226 fell between the south and east bboxes, never tested */
  for(const poly1829 of CAP1829){let _in1829=false;
   for(let i=0,j=poly1829.length-1;i<poly1829.length;j=i++){
    const a=poly1829[i],b=poly1829[j];
    if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))_in1829=!_in1829}
   if(_in1829)return true}
  for(const seg1829 of CAPEDGE1829)
   for(let i=0;i<seg1829.length-1;i++)
    if(segDist(px,py,seg1829[i],seg1829[i+1])<14)return true}
 if((px>640&&px<1460&&py>380&&py<920))
  for(const seg1827 of LOWWALL1827)
   for(let i=0;i<seg1827.length-1;i++)
    if(segDist(px,py,seg1827[i],seg1827[i+1])<22)return true; /* v1852 hero on retaining wall cap: visible cap width solid, stair gaps open */ /* v1828 live v1827: joystick onto short stone wall east cap beside turret (east terrace end + guard-east stones + south wall cap east of market were open, cap width >13); exact visible cap segments, stair/road gaps open */
 if(px>700&&px<1010&&py>800&&py<1080){for(const seg1853 of [[[730,850],[970,850]],[[970,850],[970,1040]],[[730,1040],[850,1040]],[[920,1040],[970,1040]]])for(let i=0;i<seg1853.length-1;i++)if(segDist(px,py,seg1853[i],seg1853[i+1])<7)return true} /* v1853 live v1852 hero stood on stable fence: visible yard fence rails solid, south gate gap open */
 for(const tr1835 of TREES1835){if(px<tr1835[0]-46||px>tr1835[0]+46||py<tr1835[1]-34||py>tr1835[1]+24)continue;const tx1835=(px-tr1835[0])/Math.min(26,tr1835[2]*.45),ty1835=(py-(tr1835[1]-6))/16; /* v1852 hero on stump/trunk: visible trunk base exact */ /* v1837 trunk base only solid, canopy occluder covers behind, grass beside trunk open */if(tx1835*tx1835+ty1835*ty1835<1)return true} /* v1835 live v1834 hero stood on tree canopy: v1834 ellipses sat on grass/roof/wall, not trees; real photo-measured trunk/canopy-base footprint solid, grass/roads around open, canopy occluder below covers hero behind */
 return false};
const TREES1835=[[95,645,55,540],[155,1090,105,905],[545,1310,70,1190],[1335,1300,60,1200],[1785,545,75,430],[1245,525,55,430],[1135,625,42,555],[565,735,55,650],[722,625,26,520],[765,480,45,420],[300,780,50,690],[210,950,60,860],[900,300,55,215],[1050,360,45,290],[1700,800,50,715],[1750,1080,55,990]]; /* v1835 [cx,baseY,canopyRx,canopyTopY] photo-measured real trees */
const CANOPY1827=[[[1012,1108],[1096,1092],[1112,1148],[1030,1182],[1008,1150]],[[1082,1096],[1188,1088],[1212,1168],[1120,1198],[1088,1150]],[[1206,1104],[1328,1096],[1342,1162],[1240,1206],[1212,1158]],[[1010,1160],[1120,1160],[1120,1242],[1010,1242]],[[1200,1160],[1345,1160],[1345,1246],[1200,1246]]]; /* v1827 west/centre/east striped canopies + south crates either side of door corridor, photo-measured */
const LOWWALL1827=[[[830,435],[920,470],[1000,525],[1050,600],[1075,680]],[[700,700],[760,748],[798,788]],[[862,798],[980,838],[1100,858],[1150,815]],[[1245,735],[1285,650],[1342,606]],[[1306,818],[1350,752],[1398,702]]]; /* v1828 east terrace end, guard-east stone cap; v1829 south cap segment removed (sat on open cobble, cap polygon below replaces it) */ /* v1827 short terrace walls, west/east stair gaps open */ /* v1726 NPCs on roads/path are passable (Eron: everything in player path passable); also removes placeNpcs() from solidAt hot path = movement lag */

const BARREL1829=[[1112,1158],[1238,1158],[1252,1208],[1215,1232],[1145,1232],[1110,1200]]; /* v1829 market barrels/fire exact visible body south of door, photo-measured */
const CAPEDGE1829=[[[500,1165],[610,1225],[730,1270],[870,1300],[1020,1308],[1160,1292],[1280,1262],[1380,1228],[1470,1195],[1525,1160]],[[1605,1095],[1660,1010],[1700,920],[1735,820],[1760,700],[1775,580],[1765,460],[1730,360]],[[1470,1195],[1525,1160],[1562,1146],[1602,1162],[1646,1138],[1692,1102]]]; /* v1830 SE cap inner edge joins south cap through both round turrets and arch top to east cap, gate road below open */ /* v1829 curved south+east cap inner edge photo-measured */
const CAP1829=[[[500,1165],[610,1225],[730,1270],[870,1300],[1020,1308],[1160,1292],[1280,1262],[1380,1228],[1470,1195],[1525,1160],[1560,1210],[1480,1260],[1380,1300],[1250,1330],[1100,1345],[900,1350],[700,1320],[560,1240],[505,1195]],[[1605,1095],[1660,1010],[1700,920],[1735,820],[1760,700],[1775,580],[1765,460],[1730,360],[1790,380],[1800,600],[1790,850],[1740,1050],[1660,1140]],[[1525,1160],[1562,1146],[1602,1162],[1646,1138],[1692,1102],[1712,1152],[1652,1196],[1610,1216],[1574,1226],[1560,1210]]]; /* v1830 live v1829 hero stood on curved cap beside SE round turret: south polygon ended at 1525,1160 and east at 1660,1140, turret/arch-top cap between was open; exact visible SE cap surface, gate road feet y1245-1285 free */ /* v1829 exact visible cap surface polygons */
/* v1710 swept wall guard: no movement layer can jump the band */
function wallBand1710(x0,y0){const px=x0/K,py=y0/K;
 return !inGate1750(px,py)&&wallDist1750(px,py)<60}
function wallSide1710(x0,y0){const px=x0/K,py=y0/K;
 if(inGate1750(px,py))return'gate';
 if(!inGate1750(px,py)&&wallDist1750(px,py)<60)return'band';
 return inWall1750(px,py)?'in':'out'}
let _lastFreeSide1710=null;
/* v1847 live v1844 initial/reload hero stuck east temple wall between
   lamp and purple crystal, tiny ring only, joystick/click/A/ArrowDown
   no movement, roll blocked. Roots: spawn rescue ran once at module
   load before the saved place restored, searched only 320u for a
   centre-free point (foot/pocket still trapped), and movement from a
   solid centre reset whenever depen found no exit within 96u.
   Rescue now runs in moveHero whenever the centre is truly solid
   (never during entranceAnim, never on a mere foot touch): nearest
   truly free ground = centre+foot free with escape probes free in
   at least 6 of 8 directions, searched to 960u, south preferred. */
function _rescue1847(){
 const _hyb1867=!!window.__ashHybrid1864; /* v1867 hybrid city active: old wall band/bridge/door geometry below must never govern movement (invisible stops, click dead, hero reset across old wall line) */
 if(scene!=='city'||(typeof entranceAnim!=='undefined'&&entranceAnim))return false;
 if(!solidAt(hero.x,hero.y)){ /* v1863 live v1862 saved hero centre-free at px1408,py832 with every axis step footprint-solid (west too): centre-only rescue never fired and reload kept the trap; a foot-solid point with no 12u escape in any of 8 directions is a trapped pocket and rescues to nearest dry foot-free ground, a mere wall touch with an escape never teleports */
  if(!window.__solidFoot1396(hero.x,hero.y))return false;
  let _esc1863=false;for(let e=0;e<8;e++)if(!window.__solidFoot1396(hero.x+Math.cos(e*Math.PI/4)*12,hero.y+Math.sin(e*Math.PI/4)*12))_esc1863=true;
  if(_esc1863)return false}
 let best=null,bs=1e18;
 for(let r=16;r<=960;r+=16)for(let a=0;a<24;a++){
  const qx=hero.x+Math.cos(a*Math.PI/12)*r,qy=hero.y+Math.sin(a*Math.PI/12)*r;
  if(qx<120||qx>WORLD.w-120||qy<120||qy>WORLD.h-120)continue;
  if(solidAt(qx,qy)||window.__solidFoot1396(qx,qy)||(!_hyb1867&&wallBand1710(qx,qy)))continue; /* v1850 rescue landed hero on wall/tower/market roof edge where centre read free; wall band never a rescue ground */
  let esc=0;for(let e=0;e<8;e++)
   if(!solidAt(qx+Math.cos(e*Math.PI/4)*44,qy+Math.sin(e*Math.PI/4)*44))esc++;
  if(esc<6)continue;
  const sc=r-(qy>hero.y?24:0)-esc*2;
  if(sc<bs){bs=sc;best=[qx,qy]}}
 if(!best){hero.x=X(700);hero.y=X(700)}
 else{hero.x=best[0];hero.y=best[1]}
 hero.vx=0;hero.vy=0;hero.moving=false;
 if(typeof moveTarget!=='undefined')moveTarget=null;
 if(typeof holdTarget!=='undefined')holdTarget=null;
 return true}
window.__rescue1847=_rescue1847;
if(typeof moveHero==='function'){const _prevMove1710=moveHero;
 moveHero=function(dt){if(scene!=='city')return _prevMove1710(dt);const _hyb1867=!!window.__ashHybrid1864;
  _rescue1847(); /* v1847 saved/bad spawn rescued before any input, every entry/reload */
  const ox=hero.x,oy=hero.y,startBand=_hyb1867?false:wallBand1710(ox,oy);
  if(!_hyb1867&&!startBand){const sd=wallSide1710(ox,oy);
   if(sd==='in'||sd==='out')_lastFreeSide1710=sd}
  let _hint1863=false;if(!_hyb1867){const _hint1862=(typeof keys!=='undefined'&&(keys.KeyA||keys.KeyD||keys.ArrowLeft||keys.ArrowRight))||(typeof joyVec!=='undefined'&&Math.abs(joyVec.x)>.2)||(typeof moveTarget!=='undefined'&&moveTarget&&Math.abs(moveTarget.x-hero.x)>40);const _bpx1862=hero.x/K,_bpy1862=hero.y/K;const _deck1862=(_bpx1862>1340&&_bpx1862<1612&&Math.abs(_bpy1862-560)<30)?560:(_bpx1862>1370&&_bpx1862<1642&&Math.abs(_bpy1862-832)<30)?832:0;_hint1863=_hint1862;if(_deck1862&&_hint1862)hero.y=Math.max((_deck1862-3)*K,Math.min((_deck1862+3)*K,hero.y))} /* v1862 guide only with east/west intent: north-south crossing at the bridge mouth never sticks to the centreline */ /* v1862 live v1861 joystick east/SE bridge west/mid stuck, D alone stuck S+D needed: rail guide ran only after movement, so an off-centre hero pushed east into river solid before the clamp; guide now centres feet before the step and on the west approach */
  _prevMove1710(dt);
  if(!_hyb1867){const _bpx1837=hero.x/K,_bpy1837=hero.y/K; /* v1837 east manual rail stuck: feet probes hit water beside deck edge and slide died; rail guides feet to deck centre band while between banks, ends/roads free */
   const _deck1837=(_bpx1837>1370&&_bpx1837<1612&&Math.abs(_bpy1837-560)<30)?560:(_bpx1837>1400&&_bpx1837<1642&&Math.abs(_bpy1837-832)<30)?832:0;
   if(_deck1837&&_hint1863)hero.y=Math.max((_deck1837-3)*K,Math.min((_deck1837+3)*K,hero.y))} /* v1863 live v1862 south/SW return from west mouth dead: post-step guide clamped unconditionally, capping south escape at deck centre+3 while px in guide zone; guide now east/west intent only, north-south exit at either mouth free */ /* v1861 rail clamp was +-15 photo px, wider than the +-8 deck exemption: foot probes left the channel and every input wedged on the bridge; feet guided inside the foot-free centre band */
  /* v1730 phone shots: hero wedged at building/fountain/river corners
     everywhere and could not pass. If input is pushed but the body
     barely moved, slide around the corner at full step, foot+midpoint
     checked, never through a visible body. */
  if(Math.hypot(hero.x-ox,hero.y-oy)<6){ /* v1855 live v1854 joystick east bridge shore/south Amon wall/west market stall stuck, W/D tap no move: unstick triggers under 6u/substep (normal stride ~12u) */ /* v1854 live v1853 joystick stuck bridge lantern/Amon door/crystals, roll no free: small oscillation >1.2u/substep never triggered unstick */
   let _ix1832=typeof joyVec!=='undefined'?joyVec.x:0,_iy1832=typeof joyVec!=='undefined'?joyVec.y:0;
   if(!_ix1832&&!_iy1832&&typeof keys!=='undefined'){ /* v1832 keyboard/click unstick same as joystick */
    const _kp1854=c=>keys[c]||(typeof keyPulseSteps!=='undefined'&&(keyPulseSteps[c]||0)>0)||(typeof keyPulse!=='undefined'&&performance.now()<(keyPulse[c]||0)); /* v1854 W tap pulse feeds unstick, not only held keys */
    if(_kp1854('KeyA')||_kp1854('ArrowLeft'))_ix1832-=1;if(_kp1854('KeyD')||_kp1854('ArrowRight'))_ix1832+=1;
    if(_kp1854('KeyW')||_kp1854('ArrowUp'))_iy1832-=1;if(_kp1854('KeyS')||_kp1854('ArrowDown'))_iy1832+=1}
   if(!_ix1832&&!_iy1832&&(hero.vx||hero.vy)){_ix1832=hero.vx;_iy1832=hero.vy} /* v1841 roll blocked at pines/walls: roll velocity feeds unstick slide */
   if(!_ix1832&&!_iy1832&&typeof moveTarget!=='undefined'&&moveTarget){_ix1832=moveTarget.x-ox;_iy1832=moveTarget.y-oy;
    const _im1832=Math.hypot(_ix1832,_iy1832)||1;_ix1832/=_im1832;_iy1832/=_im1832}
   const _jm1730=Math.hypot(_ix1832,_iy1832);
   if(_jm1730>.05){ /* v1850 joystick left of clinic no move: small push in river/clinic pocket never reached unstick threshold */const _ba1730=Math.atan2(_iy1832,_ix1832);
    const _st1730=Math.min(18, /* v1880 unstick escape capped to one stride, no 28/40/56u hop */ /* v1855 pocket escape step reaches free ground */Math.max(340*dt*_jm1730,(solidAt(ox,oy)||window.__solidFoot1396(ox,oy))?12:0)); /* v1850 pocket escape step visible at low FPS */ /* v1847 trapped start: escape step never dies at low FPS/dt */ /* v1843 manual stuck gate pillar/workshop/clinic roof/warehouse edge, reload-only recovery twice: stronger tangent slide */
    _unstick1856:for(const _rr1856 of[_st1730]) /* v1880 repeated small slides only */for(const _da1730 of[0,.35,-.35,.7,-.7,1.05,-1.05,1.35,-1.35,1.57,-1.57,1.92,-1.92,2.4,-2.4,2.8,-2.8,3.14]) /* v1856 live v1855 stuck wall/crystals/lamp/rail: escape search widens to 56u for nearest foot-free ground, destination still centre+foot free, never through a body */ /* v1855 back-out angles free a pocket push */{ /* v1841 manual stuck pines/walls: tangent slide along visible body */ /* v1832 live v1831 inputs dead in solid pocket (roof/wall/barrel): escape step centre-free, never into a body */
     const _a1730=_ba1730+_da1730;
     const _nx1730=ox+Math.cos(_a1730)*_rr1856,_ny1730=oy+Math.sin(_a1730)*_rr1856;
     if(!solidAt(_nx1730,_ny1730)&&(_hyb1867||!wallBand1710(_nx1730,_ny1730))&&(solidAt(ox,oy)||!window.__solidFoot1396(_nx1730,_ny1730)||(Math.abs(_ny1730/K-560)<10&&_nx1730/K>1340&&_nx1730/K<1612)||(Math.abs(_ny1730/K-832)<10&&_nx1730/K>1370&&_nx1730/K<1642))) /* v1862 bridge unstick: a centre-free step into the deck channel is accepted even while a foot probe still grazes the rail */{ /* v1852 unstick slide landed hero on roof/wall/ditch edge centre-free foot-solid; destination foot-free unless centre truly trapped */ /* v1847 start foot/centre trapped: centre-free escape step allowed, foot probes of the pocket no longer seal every direction */ /* v1844 unstick slide could move INTO a solid centre when the start foot already touched one (roof/water/wall entry); destination centre+foot free only */
      hero.x=_nx1730;hero.y=_ny1730;break _unstick1856}}}}
  if(!_hyb1867&&typeof entranceAnim!=='undefined'&&entranceAnim&&entranceAnim.mode==='enter'&&entranceAnim.b&&BLD[entranceAnim.b.id]){
   const _d1724=BLD[entranceAnim.b.id],_px1724=hero.x/K,_py1724=hero.y/K;
   if(Math.abs(_px1724-_d1724.door[0])>30||_py1724>_d1724.base+8)entranceAnim=null} /* v1724 walking north beside guard auto-entered live v1721: enter only inside the door corridor */
  if(hero.x===ox&&hero.y===oy)return;
  const dist1710=Math.hypot(hero.x-ox,hero.y-oy);
  const steps1710=Math.max(1,Math.ceil(dist1710/8));
  if(_hyb1867){/* v1867 hybrid: solidAt sweep below is the only wall */}
  else if(!startBand){let lx=ox,ly=oy;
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
  /* v1844 hero stood/got stuck on river/water/city wall/east gate/
     stable roof/clinic tower-roof, feet in bush/tree crown, drawn
     front of crown/roof or hidden whole behind bodies: movement
     layers below (depen/teleport/slide) could jump the centre into
     a visible solid in one dt and only the wall band was swept.
     Sweep the actual segment against solidAt centre: stop at the
     last free sample, never enter roof/wall/water/tree body. A
     start already solid (saved bad place) may only move to a free
     centre, else one depen step toward the nearest free ground. */
  if(!(typeof entranceAnim!=='undefined'&&entranceAnim)){
   if(!solidAt(ox,oy)){
    const _d1844=Math.hypot(hero.x-ox,hero.y-oy);
    if(_d1844>0){const _n1844=Math.max(1,Math.ceil(_d1844/8));let _lx1844=ox,_ly1844=oy;
     for(let _i1844=1;_i1844<=_n1844;_i1844++){
      const _px1844=ox+(hero.x-ox)*_i1844/_n1844,_py1844=oy+(hero.y-oy)*_i1844/_n1844;
      if((window.__solidFoot1396(ox,oy)?solidAt(_px1844,_py1844):window.__solidFoot1396(_px1844,_py1844))){hero.x=_lx1844;hero.y=_ly1844; /* v1853 foot already touching a body at start: centre sweep only, tangential escape never wedged */ /* v1853 live v1852 hero on bench/stump/fountain edge/ditch at low FPS: centre-only sweep let feet clip visible bodies; sweep foot probes along the whole segment, stop last foot-free sample */
       hero.vx*=.18;hero.vy*=.18;break}
      _lx1844=_px1844;_ly1844=_py1844}}}
   else if(solidAt(hero.x,hero.y)){
    const _dp1844=window.__depen1393&&window.__depen1393(ox,oy,hero.x-ox,hero.y-oy,(qx,qy)=>solidAt(qx,qy));
    if(_dp1844){hero.x=_dp1844[0];hero.y=_dp1844[1]}
    else{hero.x=ox;hero.y=oy}}}
  {const _md1857=Math.hypot(hero.x-ox,hero.y-oy);if(_md1857>2&&typeof face1124==='function'){const _mf1857=face1124(hero.face,(hero.x-ox)/_md1857,(hero.y-oy)/_md1857);if(_mf1857!==hero.face)hero.face=_mf1857}} /* v1857 live v1856 sprite direction mismatch (south move back view): unstick/slide displacement never updated facing; face follows actual movement */ if(!_hyb1867&&!wallBand1710(hero.x,hero.y)){const sd=wallSide1710(hero.x,hero.y);
   if(sd==='in'||sd==='out')_lastFreeSide1710=sd}};}
_rescue1847(); /* v1847 module-load rescue kept, moveHero rescue above is the entry/reload guarantee */
const _q1703=(()=>{try{const q=new URLSearchParams(location.search);const on=k=>q.has(k)&&!['0','false','no',''].includes(String(q.get(k)).toLowerCase());return{night:on('night'),day:on('day'),debug:q.has('debug')}}catch(e){return{}}})();
function hour1703(){if(_q1703.night)return 22;if(_q1703.day)return 11;const d=new Date();return d.getHours()+d.getMinutes()/60} /* v1886 live v1885 day+night both dark: arbitrary 30min epoch cycle put the plain day link at night in Tehran afternoon; clock is local time, explicit day=1/night=1 override, night=0 never forces night */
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
/* v1732 Eron video: interact button flickered between NPC/entrance/gate
   while walking. Sticky target: keep the current one while it is still
   in range, switch only when it leaves range or a new target is much
   closer. Walking through every place stays passable, button stable. */
const _findNear1732=typeof findNear==='function'?findNear:null;let _nearSticky1732=null;
function _nearKey1732(n){return n?n.type+'|'+(n.b?n.b.id:'')+'|'+(n.g?n.g.id:'')+'|'+(n.label||''):''}
function _nearDist1732(n){if(!n)return 1e9;
 if(n.type==='entrance'&&n.b)return Math.hypot(hero.x-entranceX(n.b),hero.y-entranceY(n.b));
 if(n.type==='gate'&&n.g)return Math.hypot(hero.x-n.g.x,hero.y-n.g.y);
 if(n.type==='fountain')return Math.hypot(hero.x-FOUNTAIN.x,hero.y-(FOUNTAIN.y+FOUNTAIN.r));
 if(isFinite(n.x)&&isFinite(n.y))return Math.hypot(hero.x-n.x,hero.y-n.y);
 return 1e9}
if(_findNear1732)findNear=function(){const n=_findNear1732();
 if(scene!=='city'||!n){_nearSticky1732=n;return n}
 /* v1844 Arden second entry + alchemy dome flicker: sticky talk
    kept replacing the entrance in the door zone. Entrance/exit/
    gate always wins over a sticky keeper/guest; a sticky entrance
    in its zone is never replaced by talk. */
 if(n.type==='entrance'||n.type==='exit'||n.type==='gate'){
  _nearSticky1732=n;return n}
 if(_nearSticky1732&&_nearSticky1732.type==='entrance'&&
    _nearDist1732(_nearSticky1732)<170)return _nearSticky1732;
 if(_nearSticky1732&&_nearKey1732(_nearSticky1732)!==_nearKey1732(n)){
  const dOld=_nearDist1732(_nearSticky1732),dNew=_nearDist1732(n);
  if(dOld<190&&dNew>dOld-30)return _nearSticky1732}
 _nearSticky1732=n;return n};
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
const _spr1823={};
function spr1823(im,px){ /* v1823 FPS: 256px sprites drawn at 8-62px every frame (smoke37k+glow76k world area); prescale once to dest-class size, same pixels at display size */
 if(!im||!im.complete||!im.naturalWidth||im.naturalWidth<=px)return im;
 const k=(im.currentSrc||im.src||'')+'|'+px;let c=_spr1823[k];
 if(!c){c=document.createElement('canvas');c.width=px;c.height=Math.max(1,Math.round(px*im.naturalHeight/im.naturalWidth));
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(im,0,0,c.width,c.height);_spr1823[k]=c}
 return c}

/* v1826 exit-transition FPS3 root: the v1824 strip build still drew
   the FULL plate + 5 depth layers per strip under a clip, so one
   strip rastered 6 full-image scaled blits (2250x1688 dest) on the
   scene-switch frame whenever the bucket key had changed indoors
   (perfScale recovery / city-vs-interior cam.z). Now each strip
   draws only its own source rows (+2px overlap, clipped), 16
   strips halve per-frame raster again, and strips pre-build one
   per frame during the 0.36s exit fade (warmCityCache1826) so the
   switch frame itself builds nothing. Same final pixels/detail. */
const _cityStrips1826=32,_cityCols1828=4; /* v1830 live v1829 outside idle8-14 movement9-17: 512 idle tiles x6 layers restarted on every perfScale cs-bucket change, rebuild never finished and idle raster stole every frame gap; 128 tiles, key churn fixed below */ /* v1829 idle tiles */ /* v1828 live v1827 exit FPS3/guard1/market worst0-2: one full-width strip (6 images x2880 wide) still spiked software raster; cache now builds in 32x4 tiles, 2ms budget, never during transition/freeze, old cache blits meanwhile, same final pixels/detail */
function _cityCacheKey1826(cs,dn){let ready=1;
 for(let i=0;i<5;i++){const li=img('photo-depth-'+dn+'-'+i+'.webp');
  if(li.complete&&li.naturalWidth)ready++}
 return dn+'|'+(ready>=6?'full':'plate')} /* v1830 cs bucket out of key: perfAdapt steps changed cs every few seconds, each change restarted the whole tile build (pend tile=0) so outside FPS collapsed while inside stayed 48-67; rebuild only day/night, plate->full, or sustained +.25 clarity upgrade below */
function _buildCityStrip1826(key,cs,plate,dn,maxStrips){
 if(drawCity._key===key)return true;
 let pend=drawCity._pend1824;
 if(!pend||pend.key!==key){
  const cvP=document.createElement('canvas');
  cvP.width=Math.round(WORLD.w*cs);cvP.height=Math.round(WORLD.h*cs);
  pend=drawCity._pend1824={key,cs,cv:cvP,row:0,tile:0,plate,dn};
  drawCity._builds1703=(drawCity._builds1703||0)+1}
 const sh=Math.ceil(pend.cv.height/_cityStrips1826),sw=Math.ceil(pend.cv.width/_cityCols1828);
 const g=pend.cv.getContext('2d');const _t1827=performance.now();
 const _tiles1828=_cityStrips1826*_cityCols1828;
 for(let i=0;i<maxStrips&&pend.tile<_tiles1828;i++,pend.tile++){
  if(i>0&&drawCity._cache&&performance.now()-_t1827>1.5)break; /* v1829 tile slice budget in idle time; first build completes */
  const _col1828=pend.tile%_cityCols1828,_row1828=Math.floor(pend.tile/_cityCols1828);
  const x0=_col1828*sw,x1=Math.min(pend.cv.width,x0+sw);
  const y0=_row1828*sh,y1=Math.min(pend.cv.height,y0+sh);
  g.save();g.beginPath();g.rect(x0-8,y0-8,x1-x0+16,y1-y0+16);g.clip(); /* v1852 vertical seam on fountain: tile overlap widened, next tile overdraws opaque plate */ /* v1844 temple facade vertical seam: tile clip edge resampled against transparency, dark seam column; 3px overlap, next tile overdraws opaque plate */
  g.fillStyle='#22331f';g.fillRect(x0-8,y0-8,x1-x0+16,y1-y0+16);
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';
  const drawStrip1826=im=>{if(!(im.complete&&im.naturalWidth))return;
   const sx0=Math.max(0,(x0-2)/pend.cv.width*im.naturalWidth);
   const sx1=Math.min(im.naturalWidth,(x1+2)/pend.cv.width*im.naturalWidth);
   const sy0=Math.max(0,(y0-2)/pend.cv.height*im.naturalHeight);
   const sy1=Math.min(im.naturalHeight,(y1+2)/pend.cv.height*im.naturalHeight);
   const dx0=sx0/im.naturalWidth*pend.cv.width,dx1=sx1/im.naturalWidth*pend.cv.width;
   const dy0=sy0/im.naturalHeight*pend.cv.height,dy1=sy1/im.naturalHeight*pend.cv.height;
   g.drawImage(im,sx0,sy0,sx1-sx0,sy1-sy0,dx0,dy0,dx1-dx0,dy1-dy0)};
  drawStrip1826(pend.plate);
  for(let j=0;j<5;j++)drawStrip1826(img('photo-depth-'+pend.dn+'-'+j+'.webp'));
  g.restore()}
 pend.row=Math.floor(pend.tile/_cityCols1828);
 if(pend.tile>=_tiles1828){drawCity._cache=pend.cv;drawCity._key=key;
  drawCity._cs1823=pend.cs;drawCity._pend1824=null;return true}
 return false}
window.__warmCityCache1826=function(){
 const now=performance.now();
 if(now-(window.__warmCityAt1826||0)<8)return;
 window.__warmCityAt1826=now;
 try{const dn=nightAmt(hour1703())>.5?'night':'day';
  if(dn==='night')loadNight();
  const plate=img('photo-city-'+dn+'.webp');
  if(!(plate.complete&&plate.naturalWidth))return;
  /* v1828: decode-warm only during exit fade (async, off the frame);
     tile building itself never runs on transition frames. */
  if(plate.decode)plate.decode().catch(()=>{});
  for(let j=0;j<5;j++){const li=img('photo-depth-'+dn+'-'+j+'.webp');
   if(li.decode)li.decode().catch(()=>{})}}catch(_){}};
drawCity=function(cam){ /* v1880 pre-hybrid loading state only: old photo city can never paint, hybrid video drawCity replaces this */
 x.fillStyle='#141a26';x.fillRect(cam.x-cam.viewW/2,cam.y-cam.viewH/2,cam.viewW,cam.viewH);
 x.fillStyle='#ffe9a8';x.font='900 34px Vazirmatn,Tahoma';x.textAlign='center';
 x.fillText('در حال آماده‌سازی ویدیوی شهر…',cam.x,cam.y);return;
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
  /* v1727 lag root (live v1723 FPS 1-3 slideshow): strip cache repainted
     plate+5 depth layers (6 alpha blits) over exposed strips on every
     camera drift, and perfAdapt scale changes forced full rebuilds of a
     viewport+768 canvas. Whole-city cache built ONCE per day/night at
     world resolution (plate+5 layers baked), per frame ONE blit of the
     visible rect, zero rebuild while walking, no detail deleted. */
  const _cs1823=Math.max(.5,Math.min(1,Math.ceil(cam.z*DPR*8)/8));
  const _base1830=_cityCacheKey1826(_cs1823,dn);
  const _builtBase1830=drawCity._key?drawCity._key.split('|').slice(0,2).join('|'):null;
  let key=null; /* v1830 never rebuild on cs decrease or bucket wobble; old cache blits at its own scale, same detail */ 
  if(!drawCity._cache||_builtBase1830!==_base1830)key=_base1830+'|'+_cs1823;
  else if(_cs1823>=(drawCity._cs1823||0)+.25){
   if(drawCity._csStable1830!==_cs1823){drawCity._csStable1830=_cs1823;drawCity._csStableAt1830=performance.now()}
   else if(performance.now()-drawCity._csStableAt1830>=4000&&performance.now()-(drawCity._csUpAt1850||0)>=30000){key=_base1830+'|'+_cs1823;if(drawCity._key!==key&&drawCity._tileIdle1829!==key)drawCity._csUpAt1850=performance.now()}} /* v1850 idle centre FPS3: perfScale oscillation restarted 128-tile cache rebuild every few seconds; clarity upgrade at most every 30s, old cache blits meanwhile */
  else drawCity._csStable1830=null;
  /* v1826: one source-rect strip/frame while old cache blits;
     first build (no old cache) completes synchronously. */
  if(key&&drawCity._key!==key){ /* v1830 key null = keep current cache, no build */
   if(!((typeof entranceAnim!=='undefined'&&entranceAnim)||performance.now()<(window.__transFreeze1827||0))&&drawCity._tileIdle1829!==key){ /* v1852 FPS reload 4-7 worst3-5: first cache build ran all 128 tiles x6 layers synchronously on the reload frame; tiles now build in idle slices from the first frame too, plate blits directly meanwhile, same final pixels/detail */
    /* v1829 live v1828 idle FPS3-5 between readings: rebuild after
       exit/day-night/perfScale landed tile raster on idle frames.
       Old cache blits at its own scale while tiles build only in
       requestIdleCallback slices (4ms), same final pixels/detail,
       cap144/phone preserved. */
    drawCity._tileIdle1829=key;
    const _csI1829=_cs1823,_plateI1829=plate,_dnI1829=dn;
    const _buildIdle1829=deadline=>{
     if(drawCity._tileIdle1829!==key||drawCity._key===key){if(drawCity._tileIdle1829===key)drawCity._tileIdle1829=null;return}
     if((typeof entranceAnim!=='undefined'&&entranceAnim)||performance.now()<(window.__transFreeze1827||0)){setTimeout(()=>_buildIdle1829(null),120);return}
     const _tI1829=performance.now();let _done1829=false;
     while(performance.now()-_tI1829<1&&(!deadline||deadline.timeRemaining()>30)&&!(window.__fpsNow1373&&window.__fpsNow1373<20)){ /* v1859 live v1858 outdoor FPS1-6 start/bridge: idle tile raster with 500ms forced timeout competed with collapsed frames; tiles build only with real headroom/FPS recovery, plate blits meanwhile, same final detail */ /* v1850 idle tile slice 1ms with real idle headroom only */ /* v1830 2ms slices with real idle headroom only */
      if(_buildCityStrip1826(key,_csI1829,_plateI1829,_dnI1829,4)){_done1829=true;break}}
     if(_done1829||drawCity._key===key)drawCity._tileIdle1829=null;
     else setTimeout(()=>{if(window.requestIdleCallback)requestIdleCallback(_buildIdle1829,{timeout:2000});else _buildIdle1829(null)},90)}; /* v1830 slices spaced 90ms, raster never queues back-to-back into frame gaps */
    if(window.requestIdleCallback)requestIdleCallback(_buildIdle1829,{timeout:2000});
    else setTimeout(()=>_buildIdle1829(null),50)}}
  /* v1728 remaining-lag root: full-view fill under the cache blit every
     frame (whole screen rastered twice); fill only exposed edge strips,
     cache blit resample medium (same source pixels/detail) */
  x.fillStyle='#22331f';
  if(vx0<0)x.fillRect(vx0,vy0,-vx0,cam.viewH);
  if(vx1>WORLD.w)x.fillRect(WORLD.w,vy0,vx1-WORLD.w,cam.viewH);
  if(vy0<0)x.fillRect(vx0,vy0,cam.viewW,-vy0);
  if(vy1>WORLD.h)x.fillRect(vx0,WORLD.h,cam.viewW,vy1-WORLD.h);
  const _smLow1861=document.body&&document.body.classList.contains('perf-low1422');x.imageSmoothingEnabled=!_smLow1861;x.imageSmoothingQuality='low'; /* v1861 outdoor FPS3-8: perf-low blits the baked city cache 1:1 nearest, same plate pixels/detail, no resample raster; smoothing returns on recovery */
  const _sx=Math.max(0,vx0),_sy=Math.max(0,vy0);
  const _ex=Math.min(WORLD.w,vx1),_ey=Math.min(WORLD.h,vy1);
  const _csB1823=drawCity._cs1823||1;
  if(_ex>_sx&&_ey>_sy){if(drawCity._cache)x.drawImage(drawCity._cache,_sx*_csB1823,_sy*_csB1823,(_ex-_sx)*_csB1823,(_ey-_sy)*_csB1823,_sx,_sy,_ex-_sx,_ey-_sy);
   else plateCrop(plate,_sx/K,_sy/K,(_ex-_sx)/K,(_ey-_sy)/K,_sx,_sy,_ex-_sx,_ey-_sy)}} /* v1852 direct plate blit while idle tile build runs, never a synchronous full build */ /* v1756 no edge-stretch striped/orange bands; solid terrain fill only */
  /* edge-stretch photo edge into camera overscroll */
 /* entities sorted by depth: occluders (photo crops) + dynamics */
 const ents=[],dyn=[],sc1706=cam.z*DPR; /* v1706 occluder backing scale */
 const npcList=placeNpcs();
 for(const n of npcList)n._npc1728=1;const dyn0=[hero,...npcList]; /* v1703 one NPC list per frame */
 for(const c of CATS)if(c.scene==='city')dyn0.push(c);
 for(const rp of remotePlayers.values())if(rp.scene==='city')dyn0.push(rp);
 if(compPos&&compPos.scene==='city')dyn0.push(compPos); /* v1707 every dynamic an occluder can cover */
 const push=(depth,fn)=>ents.push({depth,fn});
 /* v1724 no sprite occluders: whole photo under entities only */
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
  const ey=r.depth,ds=0.94+Math.max(0,Math.min(1,ey/WORLD.h))*0.08; /* v1847 hero tiny north / huge south scale inconsistent live v1844: depth scale narrowed .94-1.02, hero112/NPC108 stay coordinated everywhere */
  x.save();x.translate(ex,ey);x.scale(ds,ds);x.translate(-ex,-ey);
  if(r.kind===2)drawNpc(r.n);else if(r.kind===3)drawCat(r.c);
  else if(r.kind===4)drawRemotePlayer(r.rp);
  else if(r.kind===5){if(!solidAt(hero.x,hero.y))drawHeroRing();drawHero(heroAlpha)} /* v1841 floating ellipse on roof/tower/gate/wall: ring never paints over a visible solid body */
  else drawCompanion();
  x.restore()};
 while(si<ents.length||di<dyn.length){
  if(di>=dyn.length||(si<ents.length&&ents[si].depth<=dyn[di].depth))
   ents[si++].fn();else drawDyn(dyn[di++])}
 /* v1725 per-object depth: only objects whose own base is south of
    the entity feet (entity behind them) and whose bbox overlaps the
    entity, clipped to that intersection, one blit per band, view-culled.
    In front of a building nothing of it falls over the hero. */
 const _low1732=document.body&&document.body.classList.contains('perf-low1422');const _collapse1861=_low1732&&window.__fpsNow1373&&window.__fpsNow1373<16; /* v1862 outdoor FPS4-7 avg5-8: depth/parapet/tree alpha crops pause under measured collapse below 16, return on recovery, detail kept */ /* v1861 outdoor FPS3-8: under measured collapse the per-frame depth-cover/tree/parapet alpha crops pause, plate+body detail untouched, cover returns on recovery */
 window.__heroBehind1805=false;
 for(const e of dyn0){if(_collapse1861)break;if(e!==hero)continue; /* v1756 FPS: depth alpha cover for hero only, NPCs sorted by depth */ /* v1732 perf-low: depth cover for hero only, NPC alpha blits cut */ /* v1728 includes() scan per entity per frame removed */ /* v1727 lag: occluder alpha only hero+NPC in view, not cats/remote/companion */ if(!_inView(e.x,e.y))continue;const py=e.y/K,px=e.x/K;
  const clips1725={};
  for(let oi1756=0;oi1756<OBJ1725.length;oi1756++){const o=OBJ1725[oi1756];if(py>=o[5])continue;
   const _bd1756=oi1756<11?BLD[BIDS[oi1756]]:null;
   if(_bd1756&&Math.abs(px-_bd1756.c)>_bd1756.hw+16)continue;
   if(_bd1756){const _fr1847=FOOT1724[BIDS[oi1756]],_row1847=_fr1847&&_fr1847[Math.max(0,Math.min(29,Math.floor((py-(_bd1756.base-168))/6)))];
    if(py>_bd1756.base-42||(_row1847&&(px<_row1847[0]-8||px>_row1847[1]+8)))continue} /* v1853 live v1852 hero flat/headless/white/incomplete in front of temple/guild: cover painted over a hero standing south at the front wall; cover only truly behind (feet north of base-42) */ /* v1850 NW behind tower disappeared: cover only inside visible FOOT span, beside tower nothing falls over hero */ /* v1847 hero east temple wall covered to a tiny ring: SAM bbox overlaps river/clinic east of the temple FOOT span, depth cover now only truly behind the visible body span and north of its base, beside a building nothing falls over the hero */ /* v1756 beside a building nothing falls over hero */
   if(!_bd1756&&Math.abs(px-520)>108)continue;
   if(px<o[1]-24||px>o[3]+24)continue; /* v1730 beside a building nothing of it falls over hero (phone shots) */
   const cx0=Math.max(o[1],px-96),cy0=Math.max(o[2],py-192); /* v1844 hero yellow/brown rectangles on stable/clinic roofs + temple seam + whole disappearance behind Arden/guild/inn/temple/crystal: entity-box clip cut the band alpha feather into a hard rectangle; clip wider than the feather, silhouette covers only the body behind it, partial natural occlusion */ /* v1843 live v1841 FPS4-22 worst4-6 + hero headless/hidden name-only behind roof/wall/gate pillar: whole-bbox depth blit every frame covered far more than the body; clip to the entity box intersect object bbox, band alpha silhouette covers only the body behind it */
   const cx1=Math.min(o[3],px+96),cy1=Math.min(o[4],py+12);
   if(cx1<=cx0||cy1<=cy0)continue;
   const c=clips1725[o[0]];
   if(c){c[0]=Math.min(c[0],cx0);c[1]=Math.min(c[1],cy0);
    c[2]=Math.max(c[2],cx1);c[3]=Math.max(c[3],cy1)}
   else clips1725[o[0]]=[cx0,cy0,cx1,cy1]}
  x.globalAlpha=1; /* v1730 opaque cover behind building: alpha .92 left fragmented body pieces visible */ /* v1728 one alpha set, no save/restore per band */
  for(const b in clips1725){const c=clips1725[b];if(px>c[0]&&px<c[2]&&py>c[1]&&py<c[3])window.__heroBehind1805=true; /* v1850 behind flag only when clip truly covers hero centre */
   const im=img('depth-band-'+dn+'-'+b+'.webp');
   if(!(im.complete&&im.naturalWidth))continue;
   x.save();x.beginPath();x.ellipse(px*K,(py-48)*K,62*K,88*K,0,0,7) /* v1862 live v1861 hero grey incomplete blocks outdoor/bridge: depth-cover ellipse was 208 photo px wide and painted building crops over the whole body; body-width ellipse only */ /* v1853 depth ellipse body-sized, never whole-body white/headless cut */;x.clip(); /* v1852 bright rectangle under hero in market + vertical seam/two light halves on fountain: rectangular depth clip cut band feather into a hard rect; ellipse clip around the body, silhouette covers only behind, no rectangle/seam */
   x.drawImage(im,c[0],c[1],c[2]-c[0],c[3]-c[1],
    c[0]*K,c[1]*K,(c[2]-c[0])*K,(c[3]-c[1])*K);x.restore()}
  x.globalAlpha=1}
 /* v1835 bridge front parapet + tree canopy depth: hero feet on the
    deck band / behind a tree (feet north of trunk base, x inside
    canopy) get the exact photo crop redrawn over feet/ring/body,
    clipped to the entity box; in front (south of base) nothing
    falls over the hero. Same plate pixels, no detail deleted. */
 {const _hpx=hero.x/K,_hpy=hero.y/K;if(!_collapse1861){
  const _deck1835=(_hpx>1355&&_hpx<1590&&_hpy>538&&_hpy<580)?[1355,576,1590,614]:(_hpx>1380&&_hpx<1615&&_hpy>806&&_hpy<854)?[1380,850,1615,894]:null;
  if(_deck1835&&plate.complete&&plate.naturalWidth){
   const _cx0=Math.max(_hpx-58,_deck1835[0]),_cx1=Math.min(_hpx+58,_deck1835[2]);
   const _cy0=Math.max(_hpy-4,_deck1835[1]),_cy1=Math.min(_hpy+8,_deck1835[3]);
   if(_cx1>_cx0&&_cy1>_cy0){x.save();x.beginPath();x.moveTo(_deck1835[0]*K,_deck1835[3]*K);x.lineTo(_deck1835[0]*K,(_deck1835[1]+18)*K);x.quadraticCurveTo((_deck1835[0]+_deck1835[2])/2*K,(_deck1835[1]-14)*K,_deck1835[2]*K,(_deck1835[1]+18)*K);x.lineTo(_deck1835[2]*K,_deck1835[3]*K);x.closePath();x.clip();plateCrop(plate,_cx0,_cy0,_cx1-_cx0,_cy1-_cy0,_cx0*K,_cy0*K,(_cx1-_cx0)*K,(_cy1-_cy0)*K);x.restore()}} /* v1841 bridge parapet exact arch clip, no rectangular seam/ring over deck */
  if(plate.complete&&plate.naturalWidth)for(const tr1835 of TREES1835){
   if(_hpy>=tr1835[1]||Math.abs(_hpx-tr1835[0])>tr1835[2]+24)continue;
   const _cx0=Math.max(_hpx-64,tr1835[0]-tr1835[2]),_cx1=Math.min(_hpx+64,tr1835[0]+tr1835[2]); /* v1852 FPS bridge/tree depth crop to body width */ /* v1839 tree canopy depth seam beside body */
   const _cy0=Math.max(_hpy-170,tr1835[3]),_cy1=Math.min(_hpy+6,tr1835[1]);
   if(_cx1>_cx0&&_cy1>_cy0){x.save();x.beginPath();x.ellipse(tr1835[0]*K,((tr1835[3]+tr1835[1])/2)*K,tr1835[2]*K,((tr1835[1]-tr1835[3])/2)*K,0,0,7);x.clip();plateCrop(plate,_cx0,_cy0,_cx1-_cx0,_cy1-_cy0,_cx0*K,_cy0*K,(_cx1-_cx0)*K,(_cy1-_cy0)*K);x.restore()}}}} /* v1841 pine canopy exact ellipse clip, no rectangular seam/floating ring */ /* v1861 collapse gate close */
 /* v1702 Eron: door opening removed - doors stay as in photo */
 /* living overlays, professional density, all view-culled */
 const smoke=spr1823(img('sprite-smoke.png'),64);
 if(!_low1732&&smoke.complete&&smoke.naturalWidth) /* v1844 FPS centre/fountain/smithy: perf-low skips smoke/spark/spray/glow drift blits, plate detail untouched */
  for(const ch of[[225,575],[905,590],[560,210],[1180,1050]])
   if(X(ch[0])>vx0-120&&X(ch[0])<vx1+120&&X(ch[1])>vy0-200&&X(ch[1])<vy1+80)
   {x.save();for(let i=0;i<4;i++){const q=(T*.11+i/4)%1;
    x.globalAlpha=.42*(1-q); /* v1704 one save/restore per chimney, same pixels */
    x.drawImage(smoke,X(ch[0])+q*46+windAt(T+q*8)*22-12,
     X(ch[1])-q*104-12,22+q*40,22+q*40)}x.restore()}
 const spark=spr1823(img('sprite-spark.png'),32);
 if(!_low1732&&spark.complete&&spark.naturalWidth&&X(285)>vx0-120&&X(285)<vx1+120&&
  X(735)>vy0-160&&X(735)<vy1+80)
  {x.save();for(let i=0;i<12;i++){const q=(T*1.3+i/12)%1;
   x.globalAlpha=1-q;
   x.drawImage(spark,X(285)+Math.sin(i*7+T)*30*q,X(735)-q*66,8,8)}x.restore()}
 /* fountain spray + crystal pulse glow */
 if(!_low1732&&X(520)>vx0-220&&X(520)<vx1+220&&X(540)>vy0-260&&X(540)<vy1+220){
  x.save();x.fillStyle='rgba(205,240,255,.92)';x.beginPath();
  for(let i=0;i<20;i++){const q=(T*.8+i/20)%1;
   const ax=X(520)+Math.sin(i*2.4)*58*q,ay=X(478)-q*64+q*q*84;
   x.moveTo(ax+2.6,ay);x.arc(ax,ay,2.6,0,7)}
  x.fill();x.restore()}
 const glow=img('light_sharp.png');
 if(!_low1732&&glow.complete&&glow.naturalWidth){ /* v1856 FPS bridge/outdoor 5-8 worst4-6: perf-low skips glow halo blits, plate/lamp light detail untouched */x.save();
  x.globalCompositeOperation='source-over'; /* v1822 FPS: same glow sprite/alpha, standard blend not lighter read-modify-write */
  /* fountain + enchanter crystal pulse (palette #6c00ab) */
  x.globalAlpha=Math.min(.78,(.26+.11*Math.sin(T*2.4))*(1+night*1.5)); /* v1754 crystal contained natural glow */
  const bobY=Math.sin(T*1.7)*6;
  if(X(520)>vx0-220&&X(520)<vx1+220&&X(448)>vy0-220&&X(448)<vy1+220)x.drawImage(glow,X(520)-100,X(448)+bobY-100,200,200); /* v1822 off-view fountain glow culled, was 40k dest px every frame anywhere */
  x.globalAlpha=Math.min(.85,(.21+.105*Math.sin(T*2.9+1))*(1+night*1.9));
  if(X(1168)>vx0-180&&X(1168)<vx1+180&&X(60)>vy0-180&&X(60)<vy1+180)x.drawImage(glow,X(1168)-82,X(60)-82,164,164); /* v1822 off-view crystal glow culled */
  if(night>.03)for(const l of LAMPS){
   if(X(l[0])<vx0-160||X(l[0])>vx1+160||X(l[1])<vy0-200||X(l[1])>vy1+160)continue;
   x.globalAlpha=Math.min(.42,night*(.38+Math.sin(T*7+l[0])*.04)); /* v1754 lamp flicker natural, plate carries light */
   x.drawImage(spr1823(glow,64),X(l[0])-26,X(l[1])-54,52,52)} /* v1754 small natural halo, no blob */
  x.restore()}
 /* river shimmer + waterfall streaks */
 const water=(_low1732||(window.__fpsNow1373&&window.__fpsNow1373<26))?null:img('sheet-water-8f.webp'); /* v1853 FPS bridge 4-7 worst3: water sheet blits skip as soon as measured FPS collapses, plate detail untouched */
 if(water&&water.complete&&water.naturalWidth){const fw=water.naturalWidth/8;
  const fr=Math.floor(T*8)%8;
  for(const p of[[1540,120],[1480,240],[1450,360],[1470,480],[1500,600],[1480,720],[1520,840],[1580,960]])
   if(X(p[0])>vx0-90&&X(p[0])<vx1+90&&X(p[1])>vy0-90&&X(p[1])<vy1+90)
    x.drawImage(water,fr*fw,0,fw,water.naturalHeight,X(p[0])-30,X(p[1])-16,60,32)}
 x.save();if(!_low1732&&!(window.__fpsNow1373&&window.__fpsNow1373<26)){x.strokeStyle='rgba(195,238,255,.8)' /* v1853 waterfall strokes skip on measured collapse too */;x.lineWidth=2.4; /* v1852 FPS bridge 4-7: perf-low skips waterfall stroke blits, plate detail untouched */
 for(const wf of[[1470,470],[1500,700],[1540,900]])
  if(X(wf[0])>vx0-90&&X(wf[0])<vx1+90&&X(wf[1])>vy0-120&&X(wf[1])<vy1+90)
  for(let i=0;i<6;i++){const q=(T*.55+i/6)%1;
   const wx=X(wf[0])+(i-2.5)*7,wy=X(wf[1])+q*44;
   x.globalAlpha=.85*(1-q);x.beginPath();x.moveTo(wx,wy);x.lineTo(wx,wy+13);x.stroke()}}
 x.restore();
 /* drifting clouds, birds, butterflies, petals/leaves on the wind */
 if(!_low1732&&smoke.complete&&smoke.naturalWidth){x.save();x.globalAlpha=.10; /* v1732 perf-low skips cloud/leaf drift blits, photo detail untouched */
  for(let i=0;i<3;i++){
  const q=(T*.006+i/3)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+420)-210,
   ey=cam.y-cam.viewH/2+34+i*40;
  x.drawImage(smoke,ex,ey,170,58)}x.restore()}
 const bird=_low1732?null:spr1823(img('sprite-bird.png'),64),bfly=_low1732?null:img('sheet-butterfly-8f.png'), /* v1837 FPS5-57: perf-low skips bird/butterfly/water drift blits, plate detail untouched */
  leaf=spr1823(img('sprite-leaf.png'),32);
 if(bird&&bird.complete&&bird.naturalWidth)for(let i=0;i<4;i++){
  const q=(T*.014+i/4)%1,ex=cam.x-cam.viewW/2+q*(cam.viewW+180)-90,
   ey=cam.y-cam.viewH/2+58+i*42+Math.sin(T*2+i*1.7)*9;
  x.drawImage(bird,ex,ey,27,20)}
 if(bfly&&bfly.complete&&bfly.naturalWidth){const fw=bfly.naturalWidth/8;
  const fr=Math.floor(T*10)%8;
  for(let i=0;i<7;i++){const ex=X(700)+Math.sin(T*.55+i*1.7)*340+windAt(T+i)*26,
    ey=X(620)+Math.cos(T*.75+i*2.1)*190+44+Math.sin(T*6+i)*6;
   if(ex>vx0-40&&ex<vx1+40&&ey>vy0-40&&ey<vy1+40)
    x.drawImage(bfly,fr*fw,0,fw,bfly.naturalHeight,ex,ey,19,15)}}
 if(!_low1732&&leaf.complete&&leaf.naturalWidth)for(let i=0;i<8;i++){
  const q=(T*.026+i/8)%1;
  const ex=cam.x-cam.viewW/2+q*cam.viewW+windAt(T+i*3)*30,
   ey=cam.y-cam.viewH/2+((i*173)%Math.max(200,cam.viewH-120))+Math.sin(T+i)*16;
  x.save();x.globalAlpha=.85;x.translate(ex,ey);x.rotate(T*1.4+i);
  x.drawImage(leaf,-7,-7,14,14);x.restore()}
 if(night>.25&&!_low1732){x.save();x.globalCompositeOperation='source-over'; /* v1856 FPS perf-low skips firefly blits, night plate detail untouched */ /* v1822 fireflies standard blend */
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
 if(!_low1732)for(const g of GATES)drawGateGlow(g); /* v1856 FPS perf-low skips gate glow blits, gate detail untouched */
 if(near&&near.type==='entrance')
  label(entranceX(near.b),entranceY(near.b)+16,near.b.icon+' '+near.b.name,near.b.acc,20,false); /* v1858 live v1857 building label fell over hero plate: entrance sign was noStack so label stacking never shifted it clear of the hero rect */
 if(auStarted&&(_auFrame=(_auFrame+1)%6)===0){
  const prox=(px,py,r)=>Math.max(0,1-Math.hypot(hero.x-px,hero.y-py)/r);
  const set=(n,v)=>{const a=AU[n];if(a)a.volume=S.sound?Math.min(1,v):0};
  set('01_music_day.ogg',(1-night)*.34);set('02_music_night.ogg',night*.34);
  set('03_ambient_birds_wind.ogg',(1-night)*.3);
  set('16_fountain.ogg',prox(X(520),X(540),650)*.5);
  set('04_river.ogg',prox(X(1500),X(600),750)*.45);
  set('05_fire.ogg',prox(X(285),X(720),580)*.5);
  set('12_market.ogg',prox(X(1168),X(1150),700)*.45);
  set('13_stable.ogg',prox(X(640),X(980),650)*.45);
  set('17_enchanter_crystal.ogg',prox(X(1168),X(300),600)*.4)}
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
  let _nn1714=null,_nd1714=1e9;for(const _n1714 of npcList) /* v1728 placeNpcs twice per frame removed */{const _d1714=Math.hypot(_n1714.x-hero.x,_n1714.y-hero.y);if(_d1714<_nd1714){_nd1714=_d1714;_nn1714=_n1714}}
  const _dt1712='HERO '+Math.round(hero.x/K)+','+Math.round(hero.y/K)+' '+scene+' solid='+(solidAt(hero.x,hero.y)?1:0)+(_nn1714?' NPC '+_nn1714.b.id+' '+Math.round(_nn1714.x/K)+','+Math.round(_nn1714.y/K)+' d'+Math.round(_nd1714/K):'');
  const _dw1712=x.measureText(_dt1712).width+20;
  x.fillStyle='rgba(10,10,20,.82)';x.beginPath();
  const _dcx1720=Math.max(_dw1712/2+6,Math.min(W/2,W-168-_dw1712/2));if(x.roundRect)x.roundRect(_dcx1720-_dw1712/2,40,_dw1712,24,12);else x.rect(_dcx1720-_dw1712/2,40,_dw1712,24);
  x.fill();x.fillStyle='#7dffb0';x.fillText(_dt1712,_dcx1720,52);x.restore()}
};
/* big map = the exact photo city itself, alive, FULLSCREEN */
try{const _st=document.createElement('style');_st.textContent=
 'body #mini.miniBig1583{width:min(96vw,760px)!important;height:auto!important;max-width:760px!important;'+
 'inset:auto!important;right:2vw!important;top:2dvh!important;border-radius:18px!important;'+
 'aspect-ratio:300/232!important;padding:0!important;background:#16241c!important;box-shadow:0 12px 44px #000c}'+
 'body #mini.miniBig1583 canvas{width:100%!important;height:100%!important;'+
 'border-radius:14px!important;object-fit:contain}'; /* v1809 map no dark fullscreen overlay, labels never cover-cropped */
 document.head.appendChild(_st)}catch(e){}
const _prevDrawMini=drawMini;let _miniBg=null,_miniAt=0;
drawMini=function(){
 if(scene!=='city')return _prevDrawMini();
 /* v1880 pre-hybrid minimap loading only; hybrid video minimap replaces this, old photo minimap never paints */
 {const el=$('miniCv'),m=el.getContext('2d');m.fillStyle='#141a26';m.fillRect(0,0,el.width,el.height);
  m.fillStyle='#ffe9a8';m.font='900 14px Vazirmatn,Tahoma';m.textAlign='center';
  m.fillText('آماده‌سازی ویدیو…',el.width/2,el.height/2);return}
 if(window.__paintMini1247)window.__paintMini1247();
 const el=$('miniCv');const _big=$('mini').classList.contains('miniBig1583');
 const _tw=_big?1200:300,_th=_big?928:232;
 if(el.width!==_tw){el.width=_tw;el.height=_th;_miniAt=0}
 const now=Date.now();
 if(now-_miniAt<(_big?250:(document.body&&document.body.classList.contains('perf-low1422')?2000:1000))&&_miniBg)return; /* v1823 FPS minimap 2s under collapse, big map 250ms kept */ /* v1809 FPS minimap throttle, detail kept */_miniAt=now; /* v1732 small minimap label redraw 500ms, not 120ms */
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
  g.font='900 10px Vazirmatn,Tahoma'; /* v1808 big-map labels not huge/overlapping; v1807 map labels readable not huge opaque overlapping */ /* v1730 small minimap labels unreadable on phone: 11px in 300px map shown ~86px = 3px */g.textAlign='center';g.direction='rtl';
  const _labR1809=[];const lab=(px,py,t,col)=>{const w=g.measureText(t).width+10;let lx=Math.max(w/2+3,Math.min(297-w/2,MX(px))),ly=Math.max(42,Math.min(220,MY(py)));for(let k=0;k<8&&_labR1809.some(r=>Math.abs(r[0]-lx)<(r[2]+w)/2&&Math.abs(r[1]-ly)<15);k++)ly+=15;ly=Math.min(220,ly);_labR1809.push([lx,ly,w]);g.fillStyle='rgba(13,10,24,.62)';g.fillRect(lx-w/2,ly-7,w,14);g.fillStyle=col||'#ffe9a8';g.fillText(t,lx,ly+4)}; /* v1809 map labels clamped, no overlap/cut */
  for(const gid in GATEP){const gp=GATEP[gid];
   g.fillStyle='#ffd75e';g.beginPath();g.arc(MX(gp[0]),MY(gp[1]),4,0,7);g.fill()}
  lab(140,220,'شمال');lab(1328,1330,'جنوب');lab(428,1200,'غرب');lab(1688,220,'شرق');
  const short={guild:'انجمن',pvp:'تالار نبرد',ench:'افسونگری',temple:'معبد عناصر',
   clinic:'درمانگاه',guard:'نگهبانی',market:'بازار',stable:'اصطبل',inn:'مسافرخانه',
   alch:'کیمیاگری',smith:'آهنگری'};
  for(const id of BIDS){const d=BLD[id];
   g.fillStyle='#ffd75e';g.save();g.translate(MX(d.c),MY(d.base));g.rotate(Math.PI/4);
   g.fillRect(-3,-3,6,6);g.restore();lab(d.c+(BIDS.indexOf(id)%3-1)*36,d.base-30-(BIDS.indexOf(id)%3)*26,short[id])}
  lab(520,650,'فواره');
  g.fillStyle='rgba(58,74,52,.94)';g.fillRect(4,1,292,30);
  g.fillStyle='#ffe9a8';g.font='900 14px Vazirmatn,Tahoma';
  g.fillText('شهر خاکستر ↑',150,21);
  if(plate.complete&&plate.naturalWidth){_miniBg._ready=true;_miniBg._dn=_dn}}
 if(!_big&&_miniBg._ready){if(!drawMini._small1703||drawMini._smallDn1703!==_dn){
   if(!drawMini._small1703){drawMini._small1703=document.createElement('canvas');
    drawMini._small1703.width=300;drawMini._small1703.height=232}
   const _sg1808=drawMini._small1703.getContext('2d');_sg1808.fillStyle='#16241c';_sg1808.fillRect(0,0,300,232);if(plate.complete&&plate.naturalWidth)_sg1808.drawImage(plate,8,34,284,190);_sg1808.strokeStyle='rgba(255,233,168,.8)';_sg1808.strokeRect(8,34,284,190);_sg1808.fillStyle='rgba(58,74,52,.94)';_sg1808.fillRect(4,1,292,30);_sg1808.fillStyle='#ffe9a8';_sg1808.font='900 14px Vazirmatn,Tahoma';_sg1808.textAlign='center';_sg1808.fillText('شهر خاکستر ↑',150,21);for(const id of BIDS){const d=BLD[id];_sg1808.fillStyle='#ffd75e';_sg1808.save();_sg1808.translate(MX(d.c),MY(d.base));_sg1808.rotate(Math.PI/4);_sg1808.fillRect(-3,-3,6,6);_sg1808.restore()} /* v1808 small minimap readable: plate+dots+title, labels only big map */
   drawMini._smallDn1703=_dn}
  m.drawImage(drawMini._small1703,0,0)} /* v1703 small minimap 1:1, no 1200x928 resample per call */
 else m.drawImage(_miniBg,0,0,el.width,el.height);
 const _ms=el.width/300;m.save();m.scale(_ms,_ms);
 const pulse=.55+.45*Math.sin(T*2.6);
 m.fillStyle='rgba(216,130,255,'+(.35+.4*pulse)+')';
 m.beginPath();m.arc(MX(520),MY(490),5+3*pulse,0,7);m.fill();
 m.fillStyle='rgba(160,225,255,.85)';
 for(let i=0;i<3;i++){const q=(T*.05+i/3)%1;
  m.beginPath();m.arc(MX(1480+q*120),MY(200+q*800),2.2,0,7);m.fill()}
 m.fillStyle='#fff';
 for(let i=0;i<3;i++){const q=(T*.03+i/3)%1;
  m.beginPath();m.arc(20+q*260,52+i*16+Math.sin(T*3+i)*3,2.4,0,7);m.fill()}
 const hx=MX(hero.x/K),hy=MY(hero.y/K);
 m.fillStyle='#ff5a5a';m.beginPath();m.arc(hx,hy,7,0,7);m.fill();
 m.strokeStyle='#fff';m.lineWidth=2.5;m.stroke();
 m.fillStyle='#fff';m.beginPath();m.arc(hx,hy,2.4,0,7);m.fill();m.restore();
};
window.__ashCityNative1705={name:'Ash City',fa:'شهر خاکستر',native:true,
 photoCity:false,videoOnly:true,depthLayers:0,parallax:true,occluders:true,
 naturalDoors:false,exactSprites:false,living:true,buildings:11,world:[3600,2700],
 gatesInWall:true,gateRoads:true,visibleCollisionOnly:true,night:true,exactNight:true,brightNight:true,realDepth:true,occluderFade:false,preciseFootprint:false,noWedge:true,nightPhoto:'eron-approved',solid:(px,py)=>solidAt(px,py),hour:hour1703,nightAmt:()=>nightAmt(hour1703())};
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
