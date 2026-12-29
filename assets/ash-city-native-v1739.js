/* v1725 Eron: things fell over hero + lag. Root: depth bands merged many objects and drew over any entity with py>=band*30-15 in a 200x230 box, for every dynamic incl off-screen (37 alpha blits, ~1.7Mpx/frame sim). Fix: per-object SAM2.1 bbox+base (Python/NumPy/PIL from sam21 masks), object drawn only when entity feet are north of that object's own base and x overlaps its bbox, clip=intersect(entity box,object bbox), one blit per band, view-culled (~478kpx/frame sim, less in view). Front of a building = nothing of it over hero; behind = it covers hero. v1724 Eron: better tools. Depth Anything V2 BASE (was small) depth + SAM2.1 hiera-base-plus (was SAM2 hiera-tiny) masks: 11 buildings (alch complete now) + fountain + 19 lamps + 10 trees, feathered alpha, photo in 30px depth bands over whoever is behind; grid auto-props masks were huge ground/sky and were rejected, stream mask included buildings and was rejected. Live v1721 faults: yard exemptions freed SW/NE wall, NPC radius wedged hero, river band stuck at bridge, auto-enter beside guard. */
const FOOT1724={"guild": [[340, 599], [332, 599], [330, 599], [308, 613], [307, 629], [307, 629], [307, 636], [307, 629], [307, 629], [307, 628], [307, 623], [307, 627], [307, 624], [307, 625], [307, 617], [307, 601], [307, 586], [307, 570], [307, 555], [307, 547], [307, 547], [307, 636], [307, 614], [307, 516], [307, 502], [307, 500], [307, 492], [307, 484], [307, 475], [307, 467]], "pvp": [[620, 847], [620, 847], [620, 847], [620, 847], [620, 847], [620, 847], [620, 847], [620, 841], [620, 839], [620, 845], [620, 840], [620, 846], [620, 839], [620, 847], [620, 847], [620, 847], [620, 847], [620, 875], [620, 862], [620, 877], [649, 850], [652, 839], [658, 839], [666, 794], [667, 780], [667, 779], [667, 727], [697, 704], [697, 704], [697, 704]], "ench": [[1050, 1177], [1040, 1206], [1040, 1214], [1042, 1237], [1042, 1237], [1040, 1236], [1042, 1229], [1042, 1235], [1042, 1229], [1042, 1234], [1042, 1195], [1042, 1204], [1040, 1219], [1040, 1214], [1042, 1208], [1042, 1207], [1050, 1199], [1040, 1199], [1040, 1199], [1040, 1199], [1040, 1191], [1040, 1175], [1040, 1162], [1040, 1162], [1050, 1207], [1050, 1207], [1085, 1142], [1093, 1139], [1110, 1126], [1110, 1126]], "temple": [[1244, 1522], [1238, 1527], [1236, 1528], [1238, 1527], [1239, 1525], [1236, 1528], [1235, 1528], [1228, 1536], [1229, 1535], [1235, 1528], [1233, 1528], [1238, 1528], [1240, 1533], [1238, 1533], [1237, 1533], [1240, 1533], [1259, 1535], [1261, 1527], [1281, 1510], [1281, 1513], [1296, 1510], [1306, 1505], [1327, 1442], [1325, 1418], [1321, 1417], [1338, 1422], [1326, 1425], [1325, 1438], [1383, 1383], [1383, 1383]], "clinic": [[1425, 1618], [1425, 1618], [1425, 1618], [1426, 1618], [1446, 1618], [1440, 1618], [1437, 1618], [1414, 1618], [1390, 1607], [1395, 1599], [1402, 1583], [1419, 1568], [1388, 1618], [1378, 1618], [1388, 1618], [1432, 1552], [1433, 1559], [1441, 1618], [1449, 1597], [1455, 1597], [1455, 1594], [1455, 1544], [1459, 1574], [1378, 1574], [1432, 1574], [1378, 1574], [1432, 1574], [1426, 1574], [1425, 1439], [1432, 1439]], "guard": [[1690, 1699], [1690, 1699], [1690, 1699], [1652, 1669], [1644, 1685], [1636, 1693], [1606, 1716], [1605, 1731], [1612, 1732], [1612, 1731], [1612, 1724], [1612, 1723], [1612, 1717], [1614, 1717], [1618, 1717], [1612, 1717], [1612, 1717], [1612, 1717], [1607, 1717], [1605, 1717], [1584, 1717], [1582, 1717], [1575, 1723], [1597, 1717], [1597, 1717], [1597, 1717], [1598, 1716], [1604, 1709], [1597, 1708], [1599, 1700]], "market": [[1260, 1438], [1260, 1446], [1298, 1454], [1215, 1461], [1253, 1470], [1260, 1470], [1252, 1470], [1246, 1470], [1254, 1470], [1265, 1470], [1257, 1470], [1252, 1470], [1248, 1470], [1239, 1470], [1237, 1470], [1223, 1470], [1216, 1470], [1208, 1470], [1200, 1470], [1192, 1470], [1192, 1470], [1180, 1470], [1180, 1470], [1180, 1470], [1180, 1470], [1180, 1470], [1189, 1470], [1287, 1464], [1344, 1422], [1336, 1402]], "stable": [[389, 610], [389, 610], [389, 610], [389, 610], [389, 610], [389, 610], [389, 610], [389, 610], [389, 610], [389, 610], [389, 610], [389, 610], [389, 610], [395, 610], [411, 610], [434, 610], [435, 610], [464, 610], [465, 610], [480, 610], [488, 610], [511, 610], [533, 610], [451, 610], [572, 610], [602, 610], [618, 610], [618, 610], [633, 610], [633, 610]], "inn": [[555, 734], [562, 734], [555, 735], [554, 742], [546, 743], [542, 751], [550, 759], [555, 768], [555, 767], [555, 764], [555, 777], [555, 777], [562, 777], [562, 777], [562, 777], [562, 777], [562, 777], [562, 777], [561, 777], [553, 777], [545, 777], [532, 777], [532, 777], [532, 777], [532, 777], [532, 777], [532, 777], [554, 777], [570, 772], [622, 772]], "alch": [[353, 479], [353, 479], [345, 359], [345, 479], [329, 487], [322, 487], [318, 487], [318, 487], [318, 484], [318, 464], [318, 464], [318, 464], [318, 464], [318, 458], [318, 463], [318, 486], [318, 509], [318, 516], [318, 524], [318, 524], [318, 524], [318, 524], [318, 522], [318, 494], [318, 521], [322, 487], [327, 469], [336, 477], [337, 485], [352, 464]], "smith": [[247, 442], [247, 359], [247, 374], [247, 389], [247, 390], [247, 397], [245, 397], [245, 397], [245, 397], [245, 397], [245, 397], [245, 397], [245, 397], [245, 397], [245, 433], [245, 441], [245, 456], [245, 457], [245, 457], [245, 457], [245, 464], [245, 464], [245, 462], [245, 454], [245, 442], [247, 437], [245, 384], [245, 387], [245, 383], [247, 382]], "fountain": [[929, 1004], [879, 1085], [922, 1004], [922, 1004], [922, 1004], [922, 1004], [903, 1004], [895, 1009], [872, 1017], [870, 1025], [877, 1033], [870, 1041], [855, 1056], [855, 1057], [847, 1064], [840, 1057], [840, 1063], [840, 1057], [820, 1054], [840, 1046], [836, 1042], [840, 1046], [853, 1054], [855, 1122], [855, 1058], [855, 1063], [855, 1071], [855, 1064], [893, 1064], [930, 1011]]};
const BAND1724=[[12, 591, 89, 1470, 399], [13, 247, 264, 345, 399], [16, 697, 50, 1238, 500], [17, 269, 219, 1628, 551], [18, 1342, 303, 1635, 573], [19, 696, 432, 1350, 585], [20, 614, 466, 1275, 602], [22, 367, 551, 1568, 686], [23, 659, 472, 1365, 770], [25, 299, 534, 525, 799], [26, 1169, 612, 1740, 821], [27, 157, 663, 772, 838], [28, 531, 612, 1088, 917], [29, 846, 776, 908, 872], [30, 1491, 798, 1620, 928], [31, 216, 714, 863, 984], [33, 1161, 759, 1545, 1040], [34, 629, 894, 1297, 1035], [37, 1409, 995, 1508, 1119], [39, 351, 882, 1071, 1198], [43, 159, 975, 1761, 1319]]; /* [band,x0,y0,x1,y1] photo coords */
const OBJ1725=[[17, 269, 219, 637, 551, 517], [12, 591, 89, 907, 382, 385], [16, 1004, 50, 1238, 495, 490], [12, 1227, 137, 1539, 396, 392] /* v1743 temple elements exterior exact place, SAM2.1 sprite occluder */, [18, 1342, 303, 1635, 573, 553], [26, 1552, 612, 1740, 821, 797], [33, 1161, 759, 1545, 1040, 996], [39, 351, 882, 780, 1198, 1170], [28, 531, 612, 825, 917, 868], [25, 299, 534, 525, 799, 777], [31, 216, 714, 465, 984, 957], [23, 801, 472, 1125, 770, 700], [20, 614, 489, 720, 602, 601], [19, 696, 455, 803, 573, 573], [20, 1169, 466, 1275, 602, 601], [23, 1244, 601, 1365, 692, 691], [28, 996, 714, 1088, 849, 849], [29, 846, 776, 908, 872, 871], [23, 659, 579, 765, 692, 691], [22, 501, 556, 637, 675, 675], [26, 1409, 691, 1515, 804, 804], [30, 1491, 798, 1620, 928, 928], [34, 1161, 905, 1297, 1035, 1035], [23, 1004, 573, 1088, 703, 703], [22, 757, 579, 885, 686, 686], [17, 1409, 348, 1515, 512, 511], [16, 697, 365, 817, 500, 500], [16, 831, 399, 908, 500, 500], [17, 1027, 387, 1125, 512, 511], [27, 644, 663, 772, 827, 826], [26, 1169, 691, 1275, 799, 798], [27, 157, 691, 262, 838, 838], [13, 247, 264, 345, 399, 399], [19, 1221, 432, 1350, 585, 585], [17, 1514, 365, 1628, 517, 517], [37, 1409, 995, 1508, 1119, 1119], [31, 771, 815, 863, 956, 956], [34, 1011, 905, 1103, 1035, 1035], [34, 629, 894, 765, 1023, 1023], [22, 1461, 562, 1568, 686, 686], [22, 367, 551, 488, 686, 686], [43, 159, 1185, 1761, 1319, 1310] /* v1729 south band grass/flowers over feet live v1727: wall top only */, [39, 848, 1053, 1071, 1150, 1120] /* v1729 south arch/road over body in passage live v1727 */]; /* [band,x0,y0,x1,y1,base] per SAM2.1 object photo coords */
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
 temple:{c:1383,base:396,door:[1383,372],hw:150,h:284} /* v1743 Eron: elements temple exterior exactly in old temple place, door south clear */,
 clinic:{c:1498,base:553,door:[1485,525],hw:105,h:240},
 guard:{c:1665,base:797,door:[1665,800],hw:75,h:190},
 market:{c:1325,base:996,door:[1320,975],hw:130,h:240},
 stable:{c:569,base:1170,door:[565,1145],hw:165,h:250},
 inn:{c:642,base:868,door:[615,870],hw:120,h:290},
 alch:{c:428,base:777,door:[430,785],hw:95,h:240},
 smith:{c:355,base:957,door:[360,940],hw:95,h:240}};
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
for(const i of[12,13,16,17,18,19,20,22,23,25,26,27,28,29,30,31,33,34,37,39,43])img('depth-band-day-'+i+'.webp');
/* night plate+layers lazy: decode on first night frame, not at entry */
let nightLoaded=false;
function loadNight(){if(nightLoaded)return;nightLoaded=true;
 img('photo-city-night.webp');
 for(let i=0;i<5;i++)img('photo-depth-night-'+i+'.webp');
 for(const i of[12,13,16,17,18,19,20,22,23,25,26,27,28,29,30,31,33,34,37,39,43])img('depth-band-night-'+i+'.webp');
}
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
  else{const px=st.x/K,py=st.y/K,top=d.base-170;
   if(py>top&&py<d.base+3&&!(py>d.base-50&&Math.abs(px-d.door[0])<36)){
    const rows=FOOT1724[n.b.id],row=rows[Math.max(0,Math.min(29,Math.floor((py-(d.base-168))/6)))]||rows[29];
    if(row&&Math.abs(px-(row[0]+row[1])/2)<(row[1]-row[0])/2*0.72)st.y=X(d.base+14)}}}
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
 return solidAt(px,py)||solidAt(px-6,py)||solidAt(px+6,py)|| /* v1731 narrower feet: every photo place passable */
  solidAt(px,py-3)||solidAt(px,py+3)};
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
 for(let r=8;r<=96;r+=8)for(let a=0;a<16;a++){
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
const prevSolid=solidAt;
solidAt=function(x0,y0){
 if(scene!=='city')return prevSolid(x0,y0);
 const px=x0/K,py=y0/K;
 /* visible bodies only — no invisible walls anywhere */
 const ellO=((px-960)/895)**2+((py-695)/615)**2;
 const ellI=((px-960)/800)**2+((py-670)/520)**2; /* v1721 wall band fitted to photo wall base: old ellipse (780/525@725) cut through grass/roads/buildings NE/NW/SE/SW = invisible sticking everywhere Eron reported (east+west gate roads, around market/smithy/stable) */
 const inGate=(Math.abs(px-960)<68&&(py<240||py>1120))||
  (Math.abs(py-612)<112&&(px<320||px>1600)) /* v1729 E/W border invisible, west gate not found live v1727 */; /* v1721 east/west roads centre py612 */
 const yard1711=((px>480&&px<705&&py>1000&&py<1210)||(ellI<0.995&&px>1590&&px<1695&&py>720&&py<905)); /* v1726 stable front yard carved: wall ellipse inner edge py1120 at stable x cut door front 565,1195 (road cut); outer band py>1210 still stops wall exit */ /* v1724 yard corners crossed the wall band SW/NE: hero walked out through the wall live v1721 */ /* v1721 yards capped inside wall band: old guard yard to px1810 freed east wall, hero stood ON east wall 1792,876 live v1720 */
 if(!inGate&&!yard1711&&ellO<1.015&&ellI>0.995 /* v1730 phone screenshots: hero stuck everywhere; wall band thinner, still solid on wall */)return true; /* wall stone band only */
 if(ellO>1.65)return true; /* v1727 hero left the map live v1723: far cliff closer, gate roads still exit */ /* far visible cliff edge only, no invisible wall near city */
 for(const id of BIDS){const d=BLD[id];
  /* v1724 collision from SAM2.1 base-plus mask spans every 6px,
     inset to visible ground body; roads around stay open */
  if(py>d.base-64&&py<d.base+3 /* v1731 ground body only, beside/behind every building passable */ /* v1730 phone: building collision sealed roads beside/behind; ground body only, roof still solid */&&Math.abs(px-d.c)<d.hw+30){ /* v1727 roof/dome solid again (hero on smithy roof/dome live v1723), road behind building beyond base-90 open; bbox reject = lag */ /* v1726 Eron: everything on cobble/roads/player path passable; collision only building ground body, wall, fountain basin, water. Roof/behind-building area (was base-170 mask) is walkable path, depth occluder covers hero behind. */
   if(py>d.base-64&&Math.abs(px-d.door[0])<56)continue; /* v1730 door corridor wider, never wedged at entrance */
   const rows=FOOT1724[id],ri=Math.max(0,Math.min(29,Math.floor((py-(d.base-168))/6)));
   const row=rows[ri]||rows[29];if(!row)continue;
   const c=(row[0]+row[1])/2,hw=(row[1]-row[0])/2*0.57; /* v1731 mask wider than visible body wedged hero in all 14 shots */ /* v1730 mask span wider than visible body = invisible sticking around every building in phone shots */
   if(Math.abs(px-c)<hw)return true}}
 const fx=(px-960)/88,fy=(py-652)/48; /* v1731 basin core only, ring fully passable */ /* v1730 basin only, ring road around fountain fully passable */ /* v1729 hero entered basin live v1727 */ /* v1724 basin only, plaza ring around fountain open */
 if(fx*fx+fy*fy<1)return true; /* fountain basin only */
 const onBridge=((px-1332)/135)**2+((py-752)/72)**2<1|| /* v1727 bridge deck wider: cut on river */ (px>1260&&px<1460&&py>400&&py<560)|| /* v1727 temple road culvert over stream: temple path was fully cut */ /* v1724 bridge deck corridor widened, river band narrowed: hero stuck at stream/bridge live v1721 */
  (px>1220&&px<1470&&Math.abs(py-610)<58) /* v1726 east road culvert wider: road passable */ /* v1721 culvert under east road full width: river band crossed road south half */;
 if(!onBridge&&px>1080&&px<1620&&py>260&&py<940)for(let i=0;i<RIVER.length-1;i++) /* bbox reject lag */
  if(segDist(px,py,RIVER[i],RIVER[i+1])<5)return true; /* v1731 water core only */ /* v1730 water only, banks/bridge passable */ /* river water only */
 return false}; /* v1726 NPCs on roads/path are passable (Eron: everything in player path passable); also removes placeNpcs() from solidAt hot path = movement lag */

/* v1710 swept wall guard: no movement layer can jump the band */
function wallBand1710(x0,y0){const px=x0/K,py=y0/K;
 const ellO=((px-960)/895)**2+((py-695)/615)**2;
 const ellI=((px-960)/800)**2+((py-670)/520)**2; /* v1721 wall band fitted to photo wall base: old ellipse (780/525@725) cut through grass/roads/buildings NE/NW/SE/SW = invisible sticking everywhere Eron reported (east+west gate roads, around market/smithy/stable) */
 const inGate=(Math.abs(px-960)<68&&(py<240||py>1120))||
  (Math.abs(py-612)<112&&(px<320||px>1600)) /* v1729 E/W border invisible, west gate not found live v1727 */; /* v1721 east/west roads centre py612 */
 const yard1711=((px>480&&px<705&&py>1000&&py<1210)||(ellI<0.995&&px>1590&&px<1695&&py>720&&py<905)); /* v1726 stable front yard carved: wall ellipse inner edge py1120 at stable x cut door front 565,1195 (road cut); outer band py>1210 still stops wall exit */ /* v1724 yard corners crossed the wall band SW/NE: hero walked out through the wall live v1721 */ /* v1721 yards capped inside wall band: old guard yard to px1810 freed east wall, hero stood ON east wall 1792,876 live v1720 */
 return !inGate&&!yard1711&&ellO<1.015&&ellI>0.995 /* v1730 thinner wall band, consistent with solidAt */}
function wallSide1710(x0,y0){const px=x0/K,py=y0/K;
 const ellO=((px-960)/895)**2+((py-695)/615)**2;
 const ellI=((px-960)/800)**2+((py-670)/520)**2; /* v1721 wall band fitted to photo wall base: old ellipse (780/525@725) cut through grass/roads/buildings NE/NW/SE/SW = invisible sticking everywhere Eron reported (east+west gate roads, around market/smithy/stable) */
 const inGate=(Math.abs(px-960)<68&&(py<240||py>1120))||
  (Math.abs(py-612)<112&&(px<320||px>1600)) /* v1729 E/W border invisible, west gate not found live v1727 */; /* v1721 east/west roads centre py612 */
 const yard1711=((px>480&&px<705&&py>1000&&py<1210)||(ellI<0.995&&px>1590&&px<1695&&py>720&&py<905)); /* v1726 stable front yard carved: wall ellipse inner edge py1120 at stable x cut door front 565,1195 (road cut); outer band py>1210 still stops wall exit */ /* v1724 yard corners crossed the wall band SW/NE: hero walked out through the wall live v1721 */ /* v1721 yards capped inside wall band: old guard yard to px1810 freed east wall, hero stood ON east wall 1792,876 live v1720 */
 if(inGate||yard1711)return'gate';if(ellI<=0.995)return'in';
 if(ellO>=1.015)return'out';return'band'}
let _lastFreeSide1710=null;
if(typeof moveHero==='function'){const _prevMove1710=moveHero;
 moveHero=function(dt){if(scene!=='city')return _prevMove1710(dt);
  const ox=hero.x,oy=hero.y,startBand=wallBand1710(ox,oy);
  if(!startBand){const sd=wallSide1710(ox,oy);
   if(sd==='in'||sd==='out')_lastFreeSide1710=sd}
  _prevMove1710(dt);
  /* v1730 phone shots: hero wedged at building/fountain/river corners
     everywhere and could not pass. If input is pushed but the body
     barely moved, slide around the corner at full step, foot+midpoint
     checked, never through a visible body. */
  if(Math.hypot(hero.x-ox,hero.y-oy)<1.2&&typeof joyVec!=='undefined'){
   const _jm1730=Math.hypot(joyVec.x,joyVec.y);
   if(_jm1730>.12){const _ba1730=Math.atan2(joyVec.y,joyVec.x);
    const _st1730=Math.min(6,292*dt*_jm1730);
    for(const _da1730 of[.45,-.45,.9,-.9]){ /* v1731 no sideways/back jump */
     const _a1730=_ba1730+_da1730;
     const _nx1730=ox+Math.cos(_a1730)*_st1730,_ny1730=oy+Math.sin(_a1730)*_st1730;
     if(!window.__solidFoot1396(_nx1730,_ny1730)&&!window.__solidFoot1396((ox+_nx1730)/2,(oy+_ny1730)/2)&&!wallBand1710(_nx1730,_ny1730)){
      hero.x=_nx1730;hero.y=_ny1730;break}}}}
  if(typeof entranceAnim!=='undefined'&&entranceAnim&&entranceAnim.mode==='enter'&&entranceAnim.b&&BLD[entranceAnim.b.id]){
   const _d1724=BLD[entranceAnim.b.id],_px1724=hero.x/K,_py1724=hero.y/K;
   if(Math.abs(_px1724-_d1724.door[0])>30||_py1724>_d1724.base+8)entranceAnim=null} /* v1724 walking north beside guard auto-entered live v1721: enter only inside the door corridor */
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
 if(_nearSticky1732&&_nearKey1732(_nearSticky1732)!==_nearKey1732(n)){
  const dOld=_nearDist1732(_nearSticky1732),dNew=_nearDist1732(n);
  if(dOld<250&&dNew>dOld-70)return _nearSticky1732}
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
  /* v1727 lag root (live v1723 FPS 1-3 slideshow): strip cache repainted
     plate+5 depth layers (6 alpha blits) over exposed strips on every
     camera drift, and perfAdapt scale changes forced full rebuilds of a
     viewport+768 canvas. Whole-city cache built ONCE per day/night at
     world resolution (plate+5 layers baked), per frame ONE blit of the
     visible rect, zero rebuild while walking, no detail deleted. */
  let ready1703=1;for(let i=0;i<5;i++){const li=img('photo-depth-'+dn+'-'+i+'.webp');
   if(li.complete&&li.naturalWidth)ready1703++}
  const key=dn+'|'+(ready1703>=6?'full':'plate'); /* v1732 day FPS video ~31 worst 9-20: cache rebuilt on every layer arrival (up to 6 whole-city 2560x1920 rebuilds); now plate once + full once */
  if(!drawCity._cache||drawCity._key!==key){
   drawCity._key=key;drawCity._builds1703=(drawCity._builds1703||0)+1;
   if(!drawCity._cache)drawCity._cache=document.createElement('canvas');
   const cv1703=drawCity._cache;cv1703.width=WORLD.w;cv1703.height=WORLD.h;
   const g=cv1703.getContext('2d');
   g.fillStyle='#22331f';g.fillRect(0,0,WORLD.w,WORLD.h);
   g.drawImage(plate,0,0,WORLD.w,WORLD.h);
   for(let i=0;i<5;i++){const li=img('photo-depth-'+dn+'-'+i+'.webp');
    if(li.complete&&li.naturalWidth)g.drawImage(li,0,0,WORLD.w,WORLD.h)}}
  /* v1728 remaining-lag root: full-view fill under the cache blit every
     frame (whole screen rastered twice); fill only exposed edge strips,
     cache blit resample medium (same source pixels/detail) */
  x.fillStyle='#22331f';
  if(vx0<0)x.fillRect(vx0,vy0,-vx0,cam.viewH);
  if(vx1>WORLD.w)x.fillRect(WORLD.w,vy0,vx1-WORLD.w,cam.viewH);
  if(vy0<0)x.fillRect(vx0,vy0,cam.viewW,-vy0);
  if(vy1>WORLD.h)x.fillRect(vx0,WORLD.h,cam.viewW,vy1-WORLD.h);
  x.imageSmoothingEnabled=true;x.imageSmoothingQuality='medium';
  const _sx=Math.max(0,vx0),_sy=Math.max(0,vy0);
  const _ex=Math.min(WORLD.w,vx1),_ey=Math.min(WORLD.h,vy1);
  if(_ex>_sx&&_ey>_sy)x.drawImage(drawCity._cache,_sx,_sy,_ex-_sx,_ey-_sy,_sx,_sy,_ex-_sx,_ey-_sy);
  /* edge-stretch photo edge into camera overscroll */
  if(vx0<0)x.drawImage(drawCity._cache,0,_sy,3,_ey-_sy,vx0,vy0,-vx0,cam.viewH);
  if(vx1>WORLD.w)x.drawImage(drawCity._cache,WORLD.w-3,_sy,3,_ey-_sy,WORLD.w,vy0,vx1-WORLD.w,cam.viewH);
  if(vy0<0)x.drawImage(drawCity._cache,_sx,0,_ex-_sx,3,vx0,vy0,cam.viewW,-vy0);
  if(vy1>WORLD.h)x.drawImage(drawCity._cache,_sx,WORLD.h-3,_ex-_sx,3,vx0,WORLD.h,cam.viewW,vy1-WORLD.h)}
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
 /* v1725 per-object depth: only objects whose own base is south of
    the entity feet (entity behind them) and whose bbox overlaps the
    entity, clipped to that intersection, one blit per band, view-culled.
    In front of a building nothing of it falls over the hero. */
 const _low1732=document.body&&document.body.classList.contains('perf-low1422');
 for(const e of dyn0){if(e!==hero&&(!e._npc1728||_low1732))continue; /* v1732 perf-low: depth cover for hero only, NPC alpha blits cut */ /* v1728 includes() scan per entity per frame removed */ /* v1727 lag: occluder alpha only hero+NPC in view, not cats/remote/companion */ if(!_inView(e.x,e.y))continue;const py=e.y/K,px=e.x/K;
  const clips1725={};
  for(const o of OBJ1725){if(py>=o[5])continue;
   if(px<o[1]-24||px>o[3]+24)continue; /* v1730 beside a building nothing of it falls over hero (phone shots) */
   const cx0=Math.max(px-40,o[1]),cy0=Math.max(py-128,o[2]); /* v1730 full body clip: head/legs fragments over market/stable in phone shots */ /* v1726 movement lag: depth clip tight to body (was 150x173 photo px per band, overlapping bands alpha-blended over hero every frame); now 72x128, ~64% less alpha area, same cover over body */
   const cx1=Math.min(px+40,o[3]),cy1=Math.min(py+4,o[4]); /* v1727 ground/road below feet never over hero */
   if(cx1<=cx0||cy1<=cy0)continue;
   const c=clips1725[o[0]];
   if(c){c[0]=Math.min(c[0],cx0);c[1]=Math.min(c[1],cy0);
    c[2]=Math.max(c[2],cx1);c[3]=Math.max(c[3],cy1)}
   else clips1725[o[0]]=[cx0,cy0,cx1,cy1]}
  x.globalAlpha=1; /* v1730 opaque cover behind building: alpha .92 left fragmented body pieces visible */ /* v1728 one alpha set, no save/restore per band */
  for(const b in clips1725){const c=clips1725[b];
   const im=img('depth-band-'+dn+'-'+b+'.webp');
   if(!(im.complete&&im.naturalWidth))continue;
   x.drawImage(im,c[0],c[1],c[2]-c[0],c[3]-c[1],
    c[0]*K,c[1]*K,(c[2]-c[0])*K,(c[3]-c[1])*K)}
  x.globalAlpha=1}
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
 if(!_low1732&&smoke.complete&&smoke.naturalWidth){x.save();x.globalAlpha=.10; /* v1732 perf-low skips cloud/leaf drift blits, photo detail untouched */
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
 if(!_low1732&&leaf.complete&&leaf.naturalWidth)for(let i=0;i<8;i++){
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
  let _nn1714=null,_nd1714=1e9;for(const _n1714 of npcList) /* v1728 placeNpcs twice per frame removed */{const _d1714=Math.hypot(_n1714.x-hero.x,_n1714.y-hero.y);if(_d1714<_nd1714){_nd1714=_d1714;_nn1714=_n1714}}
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
 if(now-_miniAt<(_big?120:500)&&_miniBg)return;_miniAt=now; /* v1732 small minimap label redraw 500ms, not 120ms */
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
  g.font='900 19px Vazirmatn,Tahoma'; /* v1730 small minimap labels unreadable on phone: 11px in 300px map shown ~86px = 3px */g.textAlign='center';g.direction='rtl';
  const lab=(px,py,t,col)=>{const w=g.measureText(t).width+10;
   g.fillStyle='rgba(13,10,24,.78)';g.fillRect(MX(px)-w/2,MY(py)-13,w,24);
   g.fillStyle=col||'#ffe9a8';g.fillText(t,MX(px),MY(py)+6)};
  for(const gid in GATEP){const gp=GATEP[gid];
   g.fillStyle='#ffd75e';g.beginPath();g.arc(MX(gp[0]),MY(gp[1]),4,0,7);g.fill()}
  lab(960,120,'شمال');lab(960,1380,'جنوب');lab(150,540,'غرب');lab(1770,540,'شرق');
  const short={guild:'انجمن',pvp:'تالار نبرد',ench:'افسونگری',temple:'معبد عناصر',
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
 photoCity:true,depthLayers:24,parallax:true,occluders:true,
 naturalDoors:false,exactSprites:false,living:true,buildings:11,world:[2560,1920],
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
