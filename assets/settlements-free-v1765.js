/* v1765 Eron: paths and other things in 3 settlements still not
   freed, redo from scratch, free everything exactly and passable;
   old invisible walls probably existed from the beginning, delete
   them. Deleted: v1755 big-rectangle building collision (removed
   from settlements-half-city), old base SETTLEMENT_SOLIDS/gate/
   centre/fp solids bypassed for settlements, wide +-24 footprint
   probes and 1968 click-path bound in main (settlements now narrow
   probes + full 2550x1913 path bounds), and the broken v1764 index
   ref that stopped this module loading at all. Now collision is
   ONLY the exact visible building base: 18px band on the SAM2.1
   exact-alpha bottom contour, door corridor 56 open, centre
   visible body 54x26, NPC feet 14, map edge 24, south gate lane
   wide open. Everything else completely free and passable. */
(function(){
  const FOOT={"grainfield":{"grain-mill":[[639,427],[653,435],[667,442],[681,449],[695,458],[709,458],[723,458],[737,458],[751,465],[765,465],[779,472],[793,472],[807,472],[821,472],[835,420],[849,412],[863,360],[877,360],[891,345],[905,360]],"grain-bakery":[[1110,363],[1124,360],[1138,360],[1152,360],[1166,382],[1180,397],[1194,405],[1208,405],[1222,427],[1237,427],[1251,427],[1265,427],[1278,427],[1293,427],[1307,427],[1321,427],[1335,427],[1349,382],[1363,375],[1377,374],[1391,360],[1405,353],[1419,353],[1433,353]],"grain-granary":[[1659,482],[1673,487],[1687,487],[1701,515],[1715,515],[1729,515],[1743,515],[1757,515],[1771,515],[1785,515],[1799,515],[1813,515],[1827,515],[1841,515],[1855,515],[1869,515],[1883,515],[1897,515],[1911,515],[1925,510],[1939,501],[1953,494],[1967,487],[1981,482],[1995,478]],"grain-farmhouse":[[103,554],[117,561],[131,801],[145,860],[159,874],[173,875],[187,875],[201,882],[215,882],[229,898],[243,898],[257,898],[271,898],[285,898],[299,898],[313,898],[327,898],[341,898],[355,891],[369,891],[383,891],[397,846],[411,823],[425,816]],"grain-herbhouse":[[412,1286],[426,1346],[440,1405],[454,1412],[468,1428],[482,1434],[496,1434],[510,1434],[524,1434],[538,1434],[552,1434],[566,1434],[580,1434],[594,1434],[608,1434],[622,1434],[636,1434],[650,1428],[664,1428],[678,1414],[692,1405],[706,1398],[720,1384],[734,1376],[748,1353],[762,1346],[776,1350],[790,1346]],"grain-barn":[[1620,1346],[1634,1345],[1648,1331],[1662,1324],[1676,1316],[1690,1316],[1704,1308],[1718,1308],[1732,1308],[1746,1357],[1760,1357],[1774,1357],[1788,1357],[1802,1357],[1816,1331],[1830,1324],[1844,1317],[1858,1309],[1872,1309],[1886,1309],[1900,1309],[1914,1293],[1928,1285],[1942,1285],[1956,1285],[1970,1286],[1984,1302],[1998,1302],[2012,1302],[2026,1286],[2040,1279],[2054,1271],[2068,1271],[2082,1271],[2096,1260],[2110,1249]]},"rootwood":{"root-hunters":[[255,392],[382,430],[510,450],[663,450],[790,430],[892,402]],"root-sawmill":[[1288,459],[1428,478],[1556,469],[1658,574],[1759,641],[1836,612],[1964,555]],"root-carpenter":[[76,909],[230,947],[408,956],[612,947],[816,956],[1046,937]],"root-apiary":[[204,1530],[357,1597],[510,1616],[663,1616],[752,1569]],"root-herbalist":[[1836,995],[1964,1062],[2116,1081],[2295,1071],[2422,1033]]},"ironhollow":{"iron-smelter":[[409,574],[423,574],[437,574],[451,574],[465,574],[479,574],[493,574],[507,574],[521,574],[535,574],[549,574],[563,574],[577,574],[591,574],[605,574],[619,574],[633,574],[647,574],[661,574],[675,574],[689,574],[703,574],[717,569],[731,562],[745,555],[759,555],[773,546],[787,546],[801,517],[815,517],[829,496],[843,479],[857,479],[871,458],[885,450],[899,376],[913,302]],"iron-mine":[[1701,464],[1715,464],[1729,464],[1743,464],[1757,464],[1771,509],[1785,554],[1799,554],[1813,554],[1827,539],[1841,539],[1855,539],[1869,532],[1883,523],[1897,509],[1911,509],[1925,494],[1939,487],[1953,486],[1967,479],[1981,479],[1995,479],[2009,573],[2023,573],[2037,573],[2051,573],[2065,573],[2079,573],[2093,573],[2107,554],[2121,494],[2135,457],[2149,420],[2163,403],[2177,390],[2191,386]],"iron-stonecutter":[[90,972],[104,949],[118,927],[132,927],[146,927],[160,927],[174,904],[189,897],[202,897],[216,897],[230,1039],[245,1039],[259,1039],[272,1039],[286,1051],[301,1051],[315,1051],[328,1051],[342,1051],[357,1051],[371,1051],[384,1046],[398,1046],[413,1046],[427,1039],[441,994],[454,994],[469,987],[483,972],[496,965],[510,956],[524,956],[539,955],[553,915]],"iron-hall":[[361,1480],[375,1487],[389,1494],[403,1517],[417,1525],[431,1585],[445,1585],[459,1586],[473,1592],[487,1592],[501,1592],[515,1592],[529,1600],[543,1600],[557,1600],[571,1600],[585,1600],[599,1600],[613,1600],[627,1600],[641,1607],[655,1623],[669,1623],[683,1623],[697,1623],[711,1600],[725,1592],[739,1584],[753,1578],[767,1569],[781,1555],[795,1450],[809,1405],[823,1405],[837,1346],[851,1346],[865,1346],[879,1346],[893,1346],[907,1346],[921,1360],[935,1353]],"iron-cartwright":[[1789,1203],[1803,1203],[1817,1203],[1831,1226],[1845,1286],[1859,1286],[1873,1293],[1887,1293],[1901,1301],[1915,1309],[1929,1309],[1943,1316],[1957,1316],[1971,1362],[1985,1369],[1999,1369],[2013,1383],[2027,1391],[2041,1395],[2055,1395],[2069,1395],[2083,1395],[2097,1395],[2111,1395],[2125,1376],[2139,1376],[2153,1376],[2167,1376],[2181,1376],[2195,1383],[2209,1383],[2223,1383],[2237,1383],[2251,1369],[2265,1369],[2279,1360],[2293,1279]]}};
  const W=2550,H=1913;
  const prevSolid=solidAt;
  function baseAt(pts,px){
    if(px<pts[0][0]||px>pts[pts.length-1][0])return null;
    for(let i=1;i<pts.length;i++){
      if(px<=pts[i][0]){
        const a=pts[i-1],b=pts[i],t=(px-a[0])/Math.max(1,b[0]-a[0]);
        return a[1]+(b[1]-a[1])*t;
      }
    }
    return pts[pts.length-1][1];
  }
  solidAt=function(px,py){
    const foot=FOOT[scene];
    if(!foot)return prevSolid(px,py);
    const st=SETTLEMENTS[scene];
    const gateLane=Math.abs(px-1275)<130&&py>1450;
    if(px<24||px>W-24||py<24||(py>H-24&&!gateLane))return true;
    for(const b of placeBuildings()){
      const pts=foot[b.id];if(!pts||!pts.length)continue;
      const base=baseAt(pts,px);if(base===null)continue;
      if(py<base-18||py>base+3)continue;
      if(Math.abs(px-entranceX(b))<56&&py>base-76)continue;
      return true;
    }
    if(((px-st.center[0])/54)**2+((py-(st.center[1]+28))/26)**2<1)
      return true;
    for(const n of placeNpcs())
      if(dist(px,py,n.x,n.y)<14)return true;
    return false;
  };
  window.__settlementsFree1765={footprints:Object.fromEntries(
    Object.entries(FOOT).map(([k,v])=>[k,Object.keys(v).length])),
    band:18,centre:[54,26],npcRadius:14,edge:24,oldInvisibleWallsDeleted:true,everythingFree:true,passable:true,
    noInvisibleWall:true,depth:'exact alpha building body only'};
})();

/* v1918 same live fault as Rootwood v1917, in Grainfield: hero
   could walk on the east stream because settlement collision only
   knew building bases. Stream polygon measured from the Grainfield
   plate itself (OpenCV blue-water segmentation, west/east bank per
   row checked against the plate); only visible water is solid, the
   three wooden fishing docks stay passable, banks/roads/doors/
   spawn/gate/well/NPC posts free, no invisible wall. */
(function(){
  const GW=2550,GH=1913;
  const STREAM1918=[[.952,.325],[.949,.333],[.949,.358],[.945,.383],
    [.897,.407],[.894,.432],[.884,.457],[.871,.481],[.856,.506],
    [.858,.531],[.863,.556],[.873,.580],[.869,.605],[.873,.630],
    [.873,.654],[.895,.679],[.898,.704],[.896,.728],[.894,.753],
    [.866,.778],[.839,.802],[.819,.827],[.812,.852],[.812,.877],
    [.820,.888],[.837,.877],[.855,.852],[.891,.827],[.904,.802],
    [.913,.778],[.926,.753],[.945,.728],[.946,.704],[.935,.679],
    [.933,.654],[.914,.630],[.912,.605],[.893,.580],[.887,.556],
    [.890,.531],[.890,.506],[.919,.481],[.937,.457],[.942,.432],
    [.968,.407],[.969,.383],[.964,.358],[.958,.333],[.955,.325]];
  const DOCKS1918=[[.890,.586,.027,.021],[.912,.680,.027,.020],
    [.881,.760,.026,.020]];
  function inStream1918(px,py){
    const nx=px/GW,ny=py/GH;let inside=false;
    for(let i=0,j=STREAM1918.length-1;i<STREAM1918.length;j=i++){
      const xi=STREAM1918[i][0],yi=STREAM1918[i][1],
            xj=STREAM1918[j][0],yj=STREAM1918[j][1];
      if(((yi>ny)!==(yj>ny))&&
         nx<(xj-xi)*(ny-yi)/(yj-yi)+xi)inside=!inside;
    }
    if(!inside)return false;
    for(const d of DOCKS1918)
      if(((nx-d[0])/d[2])**2+((ny-d[1])/d[3])**2<1)return false;
    return true;
  }
  if(typeof solidAt==='function'){
    const prevSolid1918=solidAt;
    solidAt=function(px,py){
      if(scene==='grainfield'&&inStream1918(px,py))return true;
      return prevSolid1918(px,py);
    };
  }
  window.__grainfieldStream1918={streamSolid:true,docksPassable:true,
    banksFree:true,roadsFree:true};
})();

/* v1919 same live fault class as Rootwood v1917 / Grainfield v1918,
   in Ironhollow: hero could climb the north cliff face and walk
   through the south stone perimeter wall anywhere, because
   settlement collision only knew building bases. Cliff polygon and
   wall centreline traced on the Ironhollow plate itself (overlay
   checked against the plate); only visible cliff rock and the
   visible stone wall band are solid, the south gate opening, gate
   road, spawn, centre fire, doors and NPC posts stay free, no
   invisible wall. */
(function(){
  const IW=2550,IH=1913;
  const CLIFF1919=[[0,0],[1,0],[1,.365],[.970,.395],[.945,.330],
    [.920,.255],[.895,.300],[.870,.235],[.800,.140],[.700,.095],
    [.645,.150],[.575,.205],[.520,.175],[.465,.205],[.420,.165],
    [.385,.100],[.350,.060],[.210,.015],[.160,.085],[.095,.145],
    [0,.205]];
  const WALL1919=[[[.012,.818],[.070,.863],[.150,.903],[.250,.923],
     [.350,.913],[.420,.878],[.448,.846]],
    [[.532,.846],[.590,.883],[.690,.903],[.790,.918],[.865,.928]]];
  function inCliff1919(px,py){
    const nx=px/IW,ny=py/IH;let inside=false;
    for(let i=0,j=CLIFF1919.length-1;i<CLIFF1919.length;j=i++){
      const xi=CLIFF1919[i][0],yi=CLIFF1919[i][1],
            xj=CLIFF1919[j][0],yj=CLIFF1919[j][1];
      if(((yi>ny)!==(yj>ny))&&
         nx<(xj-xi)*(ny-yi)/(yj-yi)+xi)inside=!inside;
    }
    return inside;
  }
  function segDist1919(px,py,ax,ay,bx,by){
    const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
    let t=((px-ax)*dx+(py-ay)*dy)/L;t=Math.max(0,Math.min(1,t));
    return Math.hypot(px-(ax+dx*t),py-(ay+dy*t));
  }
  function onWall1919(px,py){
    for(const seg of WALL1919)
      for(let i=1;i<seg.length;i++)
        if(segDist1919(px,py,seg[i-1][0]*IW,seg[i-1][1]*IH,
           seg[i][0]*IW,seg[i][1]*IH)<=30)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1919=solidAt;
    solidAt=function(px,py){
      if(scene==='ironhollow'&&(inCliff1919(px,py)||onWall1919(px,py)))
        return true;
      return prevSolid1919(px,py);
    };
  }
  window.__ironhollowCliffWall1919={cliffSolid:true,wallSolid:true,
    gateOpen:true,roadsFree:true,doorsFree:true};
})();

/* v1921 same live fault class as Ironhollow v1919, in Grainfield:
   hero could walk through the visible perimeter stone wall anywhere
   (west, south and east along the stream) because settlement
   collision only knew building bases + the v1918 stream. Wall
   centreline traced on the Grainfield plate itself (overlay checked
   against the plate); only the visible stone wall band is solid,
   the south gate opening, gate road, spawn, well plaza, doors and
   NPC posts stay free, no invisible wall. */
(function(){
  const GW2=2550,GH2=1913;
  const WALL1921=[[[.095,.150],[.055,.185],[.030,.250],[.012,.350],
     [.010,.460],[.018,.545],[.032,.635],[.055,.705],[.085,.765],
     [.125,.815],[.205,.895],[.300,.912],[.400,.890],[.445,.850]],
    [[.555,.850],[.650,.890],[.750,.912],[.820,.890],[.890,.860],
     [.930,.805],[.952,.720],[.958,.620],[.962,.520],[.975,.420],
     [.988,.320],[.972,.240],[.932,.172],[.878,.128],[.822,.088],
     [.778,.058]]];
  function segDist1921(px,py,ax,ay,bx,by){
    const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
    let t=((px-ax)*dx+(py-ay)*dy)/L;t=Math.max(0,Math.min(1,t));
    return Math.hypot(px-(ax+dx*t),py-(ay+dy*t));
  }
  function onWall1921(px,py){
    for(const seg of WALL1921)
      for(let i=1;i<seg.length;i++)
        if(segDist1921(px,py,seg[i-1][0]*GW2,seg[i-1][1]*GH2,
           seg[i][0]*GW2,seg[i][1]*GH2)<=26)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1921=solidAt;
    solidAt=function(px,py){
      if(scene==='grainfield'&&onWall1921(px,py))return true;
      return prevSolid1921(px,py);
    };
  }
  window.__grainfieldWall1921={wallSolid:true,gateOpen:true,
    roadsFree:true,doorsFree:true};
})();

/* v1922 same live fault class in Rootwood: hero could walk through
   the visible wooden fences (hunters yard south+east, carpenter
   yard, apiary hive fence) because settlement collision only knew
   building bases + the v1917 river. Fence centrelines traced on
   the living-video day frame itself (overlay checked); only the
   visible fence band is solid, yard gate gaps, roads, spawn, well
   plaza, doors and NPC posts stay free, no invisible wall. The
   hunters NPC post sat exactly on the south fence line; moved to
   the open ground south of the fence. */
(function(){
  const RW2=2550,RH2=1913;
  const FENCE1922=[[[.085,.262],[.130,.272],[.180,.278],[.230,.282],
     [.285,.285]],
    [[.390,.240],[.405,.200],[.415,.160],[.415,.125]],
    [[.315,.520],[.355,.540],[.395,.525],[.405,.500]],
    [[.262,.622],[.320,.630],[.375,.650],[.415,.685],[.440,.735],
     [.450,.790],[.420,.835],[.385,.855],[.335,.840],[.300,.818]]];
  function segDist1922(px,py,ax,ay,bx,by){
    const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
    let t=((px-ax)*dx+(py-ay)*dy)/L;t=Math.max(0,Math.min(1,t));
    return Math.hypot(px-(ax+dx*t),py-(ay+dy*t));
  }
  function onFence1922(px,py){
    for(const seg of FENCE1922)
      for(let i=1;i<seg.length;i++)
        if(segDist1922(px,py,seg[i-1][0]*RW2,seg[i-1][1]*RH2,
           seg[i][0]*RW2,seg[i][1]*RH2)<=18)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1922=solidAt;
    solidAt=function(px,py){
      if(scene==='rootwood'&&onFence1922(px,py))return true;
      return prevSolid1922(px,py);
    };
  }
  window.__rootwoodFence1922={fenceSolid:true,gatesOpen:true,
    roadsFree:true,doorsFree:true};
})();

/* v1923 same live fault class as Rootwood v1922, in Grainfield:
   hero could walk through the visible wooden fences (both wheat
   fields, farmhouse yard, herb gardens, barn animal pen) because
   settlement collision only knew building bases + stream + stone
   wall. Fence centrelines traced on the Grainfield plate itself
   (overlay checked); only the visible fence band is solid, field
   and yard openings, roads, spawn, well plaza, doors and NPC
   posts stay free, no invisible wall. */
(function(){
  const GW3=2550,GH3=1913;
  const FENCE1923=[[[.130,.300],[.180,.335],[.230,.368],[.262,.398]],
    [[.262,.398],[.300,.365],[.330,.335],[.345,.318]],
    [[.205,.210],[.260,.250],[.305,.288],[.345,.318]],
    [[.182,.160],[.200,.205],[.235,.235]],
    [[.790,.165],[.845,.205],[.905,.270],[.912,.295]],
    [[.745,.430],[.800,.395],[.855,.360],[.885,.332]],
    [[.885,.332],[.912,.298]],
    [[.195,.405],[.225,.430],[.238,.455],[.225,.485],[.205,.495]],
    [[.345,.640],[.385,.680],[.428,.740],[.435,.788],[.392,.812]],
    [[.232,.812],[.272,.848],[.318,.868],[.358,.845],[.363,.822]],
    [[.730,.760],[.730,.803],[.762,.828],[.810,.822],[.845,.798]],
    [[.845,.798],[.872,.758],[.872,.715],[.852,.675],[.830,.650]]];
  function segDist1923(px,py,ax,ay,bx,by){
    const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
    let t=((px-ax)*dx+(py-ay)*dy)/L;t=Math.max(0,Math.min(1,t));
    return Math.hypot(px-(ax+dx*t),py-(ay+dy*t));
  }
  function onFence1923(px,py){
    for(const seg of FENCE1923)
      for(let i=1;i<seg.length;i++)
        if(segDist1923(px,py,seg[i-1][0]*GW3,seg[i-1][1]*GH3,
           seg[i][0]*GW3,seg[i][1]*GH3)<=18)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1923=solidAt;
    solidAt=function(px,py){
      if(scene==='grainfield'&&onFence1923(px,py))return true;
      return prevSolid1923(px,py);
    };
  }
  window.__grainfieldFence1923={fenceSolid:true,gatesOpen:true,
    roadsFree:true,doorsFree:true};
})();

/* v1924 same live fault class as Rootwood v1922 / Grainfield v1923,
   in Ironhollow: hero could walk through the visible small wooden
   fences (cartwright yard, hall south-east and south-west) and the
   small yard stone walls (stonecutter west+east, south-west yard,
   east wall by the cliff, hall low stone edging) because settlement
   collision only knew building bases + cliff + south wall. Fence and
   wall centrelines traced on the Ironhollow plate itself (overlay
   checked); only the visible fence/wall band is solid, openings,
   roads, spawn, centre fire, doors and NPC posts stay free, no
   invisible wall. */
(function(){
  const IW4=2550,IH4=1913;
  const FENCE1924=[[[.612,.624],[.630,.612],[.655,.598],[.675,.584],
     [.696,.572]],
    [[.371,.750],[.394,.764],[.422,.779],[.439,.788]],
    [[.091,.808],[.110,.830],[.136,.847],[.159,.863],[.187,.880]],
    [[.208,.860],[.232,.845],[.262,.826],[.290,.808],[.310,.798]],
    [[0,.475],[.019,.455],[.035,.434]],
    [[.230,.462],[.245,.472],[.258,.482]],
    [[.029,.615],[.051,.638],[.077,.662],[.106,.686],[.140,.705]],
    [[.845,.402],[.868,.416],[.892,.430],[.915,.442]]];
  function segDist1924(px,py,ax,ay,bx,by){
    const dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy||1;
    let t=((px-ax)*dx+(py-ay)*dy)/L;t=Math.max(0,Math.min(1,t));
    return Math.hypot(px-(ax+dx*t),py-(ay+dy*t));
  }
  function onFence1924(px,py){
    for(const seg of FENCE1924)
      for(let i=1;i<seg.length;i++)
        if(segDist1924(px,py,seg[i-1][0]*IW4,seg[i-1][1]*IH4,
           seg[i][0]*IW4,seg[i][1]*IH4)<=18)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1924=solidAt;
    solidAt=function(px,py){
      if(scene==='ironhollow'&&onFence1924(px,py))return true;
      return prevSolid1924(px,py);
    };
  }
  window.__ironhollowFence1924={fenceSolid:true,gatesOpen:true,
    roadsFree:true,doorsFree:true};
})();

/* v1925 same live fault class as the fence stages, in Ironhollow:
   hero could walk through the large visible props (statue pedestal,
   mine cart on the rails, five cartwright carts, five benches round
   the centre fire, anvil stump, broken column) because settlement
   collision only knew building bases + cliff + walls + fences. Prop
   ground footprints traced on the Ironhollow plate itself (overlay
   checked); only the visible prop footprint is solid, roads, spawn,
   centre fire ring, doors and NPC posts stay free, no invisible
   wall. The cartwright NPC post sat on the south-west yard cart;
   moved to the open ground south-west of his door, off the cart. */
(function(){
  const IW5=2550,IH5=1913;
  const PROP1925=[[.078,.595,.040,.032],[.732,.392,.034,.030],
    [.690,.652,.037,.032],[.920,.640,.027,.026],[.872,.690,.034,.034],
    [.790,.792,.037,.040],[.858,.772,.029,.032],[.422,.458,.024,.016],
    [.543,.418,.020,.015],[.597,.462,.020,.016],[.460,.572,.022,.016],
    [.540,.572,.022,.016],[.285,.335,.016,.018],[.278,.445,.012,.018]];
  function onProp1925(px,py){
    for(const p of PROP1925)
      if(((px-p[0]*IW5)/(p[2]*IW5))**2+
         ((py-p[1]*IH5)/(p[3]*IH5))**2<1)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1925=solidAt;
    solidAt=function(px,py){
      if(scene==='ironhollow'&&onProp1925(px,py))return true;
      return prevSolid1925(px,py);
    };
  }
  if(typeof npcs!=='undefined')
    for(const n of npcs)
      if(n.scene==='ironhollow'&&n.b&&n.b.id==='iron-cartwright'){
        n.home=1887;n.homeY=1473;n.x=n.px=1887;n.y=n.py=1473;}
  window.__ironhollowProp1925={propsSolid:true,roadsFree:true,
    doorsFree:true,npcOffCart:true};
})();

/* v1926 same live fault class as Ironhollow v1925, in Grainfield:
   hero could walk through the large visible props (granary cart,
   six benches round the well plaza, animal trough in the barn pen,
   haystack east of the barn, mill barrels, farmhouse bench+barrels,
   herbhouse table and bench) because settlement collision only knew
   building bases + stream + wall + fences. Prop ground footprints
   traced on the Grainfield plate itself (overlay checked); only the
   visible prop footprint is solid, roads, spawn, well ring, doors
   and gate lane stay free, no invisible wall. */
(function(){
  const GW6=2550,GH6=1913;
  const PROP1926=[[0.618,0.274,0.022,0.016],[0.437,0.316,0.016,0.008],[0.388,0.384,0.016,0.008],[0.606,0.387,0.016,0.008],[0.527,0.481,0.016,0.008],[0.402,0.531,0.016,0.008],[0.588,0.533,0.016,0.008],[0.755,0.761,0.018,0.012],[0.79,0.63,0.018,0.016],[0.275,0.209,0.016,0.012],[0.155,0.504,0.018,0.01],[0.163,0.719,0.018,0.01],[0.176,0.755,0.016,0.008]];
  function onProp1926(px,py){
    for(const p of PROP1926)
      if(((px-p[0]*GW6)/(p[2]*GW6))**2+
         ((py-p[1]*GH6)/(p[3]*GH6))**2<1)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1926=solidAt;
    solidAt=function(px,py){
      if(scene==='grainfield'&&onProp1926(px,py))return true;
      return prevSolid1926(px,py);
    };
  }
  window.__grainfieldProp1926={propsSolid:true,roadsFree:true,
    doorsFree:true,wellFree:true};
})();

/* v1927 same live fault class as Ironhollow v1925 / Grainfield
   v1926, in Rootwood: hero could walk through the large visible
   props (two log piles by the sawmill road, four lumber stacks and
   two work tables in the carpenter yard, the beehive rows in the
   apiary yard, lone hive and crate south of the apiary, standing
   stone east of the well) because settlement collision only knew
   building bases + river + fences. Prop ground footprints traced
   on the living-video day frame itself (overlay checked); only the
   visible prop footprint is solid, roads, spawn, well ring, doors
   and NPC posts stay free, no invisible wall. */
(function(){
  const RW7=2550,RH7=1913;
  const PROP1927=[[0.455, 0.3, 0.02, 0.014], [0.498, 0.328, 0.02, 0.014], [0.11, 0.544, 0.024, 0.016], [0.145, 0.53, 0.022, 0.015], [0.17, 0.565, 0.024, 0.016], [0.2, 0.586, 0.024, 0.015], [0.26, 0.537, 0.02, 0.013], [0.225, 0.495, 0.015, 0.011], [0.315, 0.655, 0.022, 0.028], [0.355, 0.67, 0.022, 0.028], [0.39, 0.695, 0.02, 0.026], [0.325, 0.725, 0.02, 0.026], [0.365, 0.745, 0.02, 0.026], [0.4, 0.77, 0.018, 0.024], [0.345, 0.8, 0.02, 0.024], [0.275, 0.898, 0.012, 0.01], [0.515, 0.621, 0.012, 0.016], [0.135, 0.912, 0.014, 0.01]];
  function onProp1927(px,py){
    for(const p of PROP1927)
      if(((px-p[0]*RW7)/(p[2]*RW7))**2+
         ((py-p[1]*RH7)/(p[3]*RH7))**2<1)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1927=solidAt;
    solidAt=function(px,py){
      if(scene==='rootwood'&&onProp1927(px,py))return true;
      return prevSolid1927(px,py);
    };
  }
  window.__rootwoodProp1927={propsSolid:true,roadsFree:true,
    doorsFree:true,wellFree:true};
})();

/* v1934 same live fault class as the Ash City lamp stage v1933, in
   Grainfield: hero could walk through the visible lamp posts (well
   plaza, granary lane, east wheat lane, both south-road lamps), the
   wooden signposts (south road, barn path, both outside the gate)
   and the tree trunks inside the walls (granary-lane round tree,
   south-east wheat tree, stream willow, north-west pine, farmhouse
   west tree, herbhouse west tree, barn-path tree, herb-garden bush,
   south-east willow, north-east tree, north-west tree) because
   settlement collision only knew building bases, stream, wall,
   fences and the v1926 large props. Base footprints traced on the
   Grainfield plate itself (overlay checked); only the visible
   lamp/sign/trunk footprint is solid, roads, spawn, well ring,
   doors and gate lane stay free, no invisible wall, depth unchanged
   so hero still goes behind canopies. */
(function(){
  const GW8=2550,GH8=1913;
  const PROP1934=[[0.458, 0.425, 0.007, 0.005], [0.605, 0.358, 0.007, 0.005], [0.713, 0.43, 0.007, 0.005], [0.458, 0.735, 0.007, 0.005], [0.547, 0.715, 0.007, 0.005], [0.565, 0.665, 0.007, 0.005], [0.575, 0.745, 0.007, 0.005], [0.395, 0.975, 0.007, 0.005], [0.59, 0.955, 0.007, 0.005], [0.685, 0.37, 0.01, 0.007], [0.805, 0.48, 0.01, 0.007], [0.9, 0.385, 0.01, 0.007], [0.13, 0.15, 0.01, 0.007], [0.045, 0.285, 0.01, 0.007], [0.095, 0.69, 0.01, 0.007], [0.66, 0.845, 0.01, 0.007], [0.275, 0.795, 0.01, 0.007], [0.885, 0.855, 0.01, 0.007], [0.855, 0.115, 0.01, 0.007], [0.09, 0.22, 0.01, 0.007]];
  function onProp1934(px,py){
    for(const p of PROP1934)
      if(((px-p[0]*GW8)/(p[2]*GW8))**2+
         ((py-p[1]*GH8)/(p[3]*GH8))**2<1)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1934=solidAt;
    solidAt=function(px,py){
      if(scene==='grainfield'&&onProp1934(px,py))return true;
      return prevSolid1934(px,py);
    };
  }
  window.__grainfieldProp1934={lampsSolid:true,signsSolid:true,
    trunksSolid:true,roadsFree:true,doorsFree:true,wellFree:true};
})();

/* v1935 same live fault class as Grainfield v1934, in Rootwood:
   hero could walk through the visible lamp posts (hunters west
   torch, hunters east lantern, both sawmill-road lamps, apiary
   north lamp, south-road lamp, both east bridge-end lamps, both
   west bridge-end lamps) and the tree trunks with a visible base
   (west pine, pine east of hunters, light tree east of the falls,
   blossom tree west of apiary, pine east of the bridge) because
   settlement collision only knew building bases, river, fences
   and the v1927 large props. Base footprints traced on the
   living-video day frame itself (overlay checked, roof-hidden
   bases dropped); only the visible lamp/trunk footprint is
   solid, roads, spawn, well ring, doors, bridge lane and NPC
   posts stay free, no invisible wall, depth unchanged so hero
   still goes behind canopies. */
(function(){
  const RW8=2550,RH8=1913;
  const PROP1935=[[0.102, 0.232, 0.007, 0.005], [0.325, 0.235, 0.007, 0.005], [0.447, 0.442, 0.007, 0.005], [0.532, 0.432, 0.007, 0.005], [0.33, 0.58, 0.007, 0.005], [0.355, 0.912, 0.007, 0.005], [0.688, 0.64, 0.007, 0.005], [0.738, 0.66, 0.007, 0.005], [0.575, 0.728, 0.007, 0.005], [0.595, 0.778, 0.007, 0.005], [0.055, 0.22, 0.01, 0.007], [0.408, 0.175, 0.01, 0.007], [0.865, 0.26, 0.01, 0.007], [0.065, 0.73, 0.01, 0.007], [0.985, 0.69, 0.01, 0.007]];
  function onProp1935(px,py){
    for(const p of PROP1935)
      if(((px-p[0]*RW8)/(p[2]*RW8))**2+
         ((py-p[1]*RH8)/(p[3]*RH8))**2<1)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1935=solidAt;
    solidAt=function(px,py){
      if(scene==='rootwood'&&onProp1935(px,py))return true;
      return prevSolid1935(px,py);
    };
  }
  window.__rootwoodProp1935={lampsSolid:true,trunksSolid:true,
    roadsFree:true,doorsFree:true,wellFree:true};
})();

/* v1936 same live fault class as Rootwood v1935, in Ironhollow:
   hero could walk through the visible lamp and torch posts
   (both smelter-path torches, mine west lantern, all four
   centre-fire torches, plaza south-west lamp, both south-road
   lamps, south-wall lamp, west-wall lantern, cartwright yard
   lantern) and the tree trunks with a visible base (smelter
   west pine, west-edge pine, both centre pines, mine east
   pine, statue west pine, hall west and east pines, cartwright
   east pine, both gate-east pines) because settlement
   collision only knew building bases, cliff, walls, fences
   and the v1925 large props. Base footprints traced on the
   Ironhollow plate itself (overlay checked, roof/cliff-hidden
   bases dropped, gate-pillar lanterns already on the solid
   wall); only the visible lamp/trunk footprint is solid,
   roads, spawn, centre fire ring, doors and NPC posts stay
   free, no invisible wall, depth unchanged so hero still
   goes behind canopies. */
(function(){
  const IW8=2550,IH8=1913;
  const PROP1936=[[0.33, 0.36, 0.007, 0.005], [0.385, 0.33, 0.007, 0.005], [0.655, 0.32, 0.007, 0.005], [0.505, 0.41, 0.007, 0.005], [0.386, 0.495, 0.007, 0.005], [0.627, 0.495, 0.007, 0.005], [0.505, 0.6, 0.007, 0.005], [0.38, 0.58, 0.007, 0.005], [0.447, 0.765, 0.007, 0.005], [0.568, 0.765, 0.007, 0.005], [0.312, 0.885, 0.007, 0.005], [0.038, 0.775, 0.007, 0.005], [0.79, 0.715, 0.007, 0.005], [0.115, 0.295, 0.01, 0.007], [0.028, 0.4, 0.01, 0.007], [0.46, 0.335, 0.01, 0.007], [0.525, 0.335, 0.01, 0.007], [0.895, 0.385, 0.01, 0.007], [0.032, 0.67, 0.01, 0.007], [0.125, 0.75, 0.01, 0.007], [0.385, 0.665, 0.01, 0.007], [0.958, 0.645, 0.01, 0.007], [0.645, 0.855, 0.01, 0.007], [0.68, 0.865, 0.01, 0.007]];
  function onProp1936(px,py){
    for(const p of PROP1936)
      if(((px-p[0]*IW8)/(p[2]*IW8))**2+
         ((py-p[1]*IH8)/(p[3]*IH8))**2<1)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1936=solidAt;
    solidAt=function(px,py){
      if(scene==='ironhollow'&&onProp1936(px,py))return true;
      return prevSolid1936(px,py);
    };
  }
  window.__ironhollowProp1936={lampsSolid:true,trunksSolid:true,
    roadsFree:true,doorsFree:true,fireFree:true};
})();

/* v1937 same live fault class as Ironhollow v1936, remaining
   ground props: hero could walk through the visible purple
   crystal clusters with a ground base (west edge, stonecutter
   east pair, centre-north cliff foot, smelter north-west, west
   cliff foot, mine east, hall west, south-wall inside east,
   both outside the south wall), the coal piles (smelter south,
   mine west and east), the centre log pile, the cartwright
   lumber stacks and log pile, the east boulder, the statue
   south rocks and the barrel groups (centre fire east, smelter
   east, mine west and east) because settlement collision only
   knew building bases, cliff, walls, fences and earlier props.
   Base footprints traced on the Ironhollow plate itself
   (overlay checked and corrected, cliff-embedded crystals
   dropped); only the visible prop footprint is solid, roads,
   spawn, centre fire ring, doors and NPC posts stay free, no
   invisible wall, depth unchanged. */
(function(){
  const IW9=2550,IH9=1913;
  const PROP1937=[[0.012, 0.535, 0.014, 0.022], [0.255, 0.455, 0.01, 0.014], [0.272, 0.472, 0.008, 0.012], [0.515, 0.205, 0.018, 0.02], [0.135, 0.175, 0.014, 0.018], [0.07, 0.27, 0.016, 0.022], [0.845, 0.375, 0.022, 0.028], [0.09, 0.715, 0.012, 0.018], [0.72, 0.885, 0.016, 0.018], [0.355, 0.925, 0.014, 0.018], [0.66, 0.94, 0.014, 0.018], [0.248, 0.385, 0.016, 0.012], [0.63, 0.27, 0.018, 0.014], [0.812, 0.35, 0.016, 0.012], [0.492, 0.408, 0.02, 0.013], [0.792, 0.712, 0.02, 0.014], [0.908, 0.688, 0.022, 0.016], [0.715, 0.775, 0.018, 0.016], [0.725, 0.835, 0.02, 0.014], [0.8, 0.445, 0.014, 0.012], [0.165, 0.615, 0.02, 0.014], [0.61, 0.515, 0.018, 0.012], [0.39, 0.27, 0.012, 0.012], [0.685, 0.275, 0.01, 0.012], [0.782, 0.318, 0.01, 0.012]];
  function onProp1937(px,py){
    for(const p of PROP1937)
      if(((px-p[0]*IW9)/(p[2]*IW9))**2+
         ((py-p[1]*IH9)/(p[3]*IH9))**2<1)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1937=solidAt;
    solidAt=function(px,py){
      if(scene==='ironhollow'&&onProp1937(px,py))return true;
      return prevSolid1937(px,py);
    };
  }
  window.__ironhollowProp1937={crystalsSolid:true,coalSolid:true,
    lumberSolid:true,barrelsSolid:true,roadsFree:true,doorsFree:true,
    fireFree:true};
})();

/* v1938 same live fault class as Ironhollow v1937, remaining
   Grainfield ground props: hero could walk through the stone
   well basin in the plaza centre, the granary sack stacks
   (east wall upper and lower, south wall, south barrel and
   sack), the bakery barrels, west sacks and oven log pile,
   the barn west hay bales and crate, south hay stack and
   south barrels, the herbhouse south and east barrels and
   the farmhouse east barrel because settlement collision only
   knew building bases, stream, wall, fences and earlier props.
   Base footprints traced on the Grainfield plate itself
   (overlay checked and corrected); only the visible prop
   footprint is solid, roads, spawn, well ring round the basin,
   doors and gate lane stay free, no invisible wall, depth
   unchanged. */
(function(){
  const GW9=2550,GH9=1913;
  const PROP1938=[[0.497, 0.445, 0.023, 0.019], [0.775, 0.215, 0.02, 0.022], [0.755, 0.255, 0.018, 0.016], [0.725, 0.285, 0.015, 0.013], [0.695, 0.288, 0.011, 0.011], [0.517, 0.207, 0.014, 0.011], [0.45, 0.19, 0.009, 0.008], [0.545, 0.185, 0.01, 0.01], [0.622, 0.668, 0.016, 0.018], [0.645, 0.69, 0.01, 0.009], [0.728, 0.708, 0.018, 0.018], [0.702, 0.722, 0.014, 0.011], [0.24, 0.76, 0.011, 0.01], [0.295, 0.705, 0.009, 0.01], [0.168, 0.525, 0.007, 0.008]];
  function onProp1938(px,py){
    for(const p of PROP1938)
      if(((px-p[0]*GW9)/(p[2]*GW9))**2+
         ((py-p[1]*GH9)/(p[3]*GH9))**2<1)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1938=solidAt;
    solidAt=function(px,py){
      if(scene==='grainfield'&&onProp1938(px,py))return true;
      return prevSolid1938(px,py);
    };
  }
  window.__grainfieldProp1938={wellSolid:true,sacksSolid:true,
    haySolid:true,barrelsSolid:true,roadsFree:true,doorsFree:true,
    wellRingFree:true};
})();

/* v1939 same live fault class as Grainfield v1938, remaining
   Rootwood ground props: hero could walk through the stone well
   basin in the centre, the hunters east barrel and south crate,
   the sawmill north log pile, stump with split logs, east log
   pile by the wheel and south log pile, the beached boat on the
   east bank, the carpenter west firewood stack and south-east
   barrel, the apiary north and south barrels and pots east of
   the steps, and the greenhouse north-west and west garden beds,
   west basin, south jars, east planters and lily pond because
   settlement collision only knew building bases, river, fences
   and earlier props. Base footprints traced on the living-video
   day frame itself (overlay checked and corrected); only the
   visible prop footprint is solid, roads, spawn, well ring round
   the basin, doors, bridge lane and NPC posts stay free, no
   invisible wall, depth unchanged. */
(function(){
  const RW9=2550,RH9=1913;
  const PROP1939=[[0.447, 0.58, 0.016, 0.013], [0.358, 0.222, 0.008, 0.007], [0.25, 0.253, 0.009, 0.008], [0.445, 0.252, 0.017, 0.012], [0.54, 0.29, 0.016, 0.012], [0.6, 0.342, 0.022, 0.016], [0.575, 0.388, 0.022, 0.016], [0.63, 0.402, 0.02, 0.01], [0.097, 0.522, 0.014, 0.012], [0.322, 0.528, 0.009, 0.008], [0.367, 0.633, 0.009, 0.009], [0.215, 0.862, 0.009, 0.008], [0.288, 0.808, 0.012, 0.01], [0.657, 0.478, 0.026, 0.019], [0.65, 0.535, 0.026, 0.019], [0.612, 0.575, 0.012, 0.01], [0.802, 0.57, 0.013, 0.01], [0.915, 0.548, 0.02, 0.014], [0.832, 0.638, 0.038, 0.021]];
  function onProp1939(px,py){
    for(const p of PROP1939)
      if(((px-p[0]*RW9)/(p[2]*RW9))**2+
         ((py-p[1]*RH9)/(p[3]*RH9))**2<1)return true;
    return false;
  }
  if(typeof solidAt==='function'){
    const prevSolid1939=solidAt;
    solidAt=function(px,py){
      if(scene==='rootwood'&&onProp1939(px,py))return true;
      return prevSolid1939(px,py);
    };
  }
  window.__rootwoodProp1939={wellSolid:true,logsSolid:true,
    barrelsSolid:true,bedsSolid:true,pondSolid:true,roadsFree:true,
    doorsFree:true,wellRingFree:true};
})();

/* v1950 KEEP1950 Rootwood keeper homes on open ground south of the
   visible FOOT base band, measured on the living frame (overlay
   checked): formula door+95/box-bottom+85 put the sawmill keeper on
   the log pile (fixed by BOX1950 door move, formula now 1454,550 on
   open dirt), the apiary keeper on the beehive crate, the herbalist
   keeper in the pond, the carpenter keeper on the work table, and
   the old hunters override in the hedge north of the carpenter roof.
   Homes now: hunters cobble yard south-east of his door, carpenter
   open cobble south-west of the work table, apiary grass south of
   the porch steps, herbalist cobble path south-west of her steps.
   Collision, FOOT1949 depth, roads, bridge lane and spawn unchanged. */
(function(){
  const KEEP1950={'root-hunters':[705,488],'root-carpenter':[605,1051],
    'root-apiary':[585,1685],'root-herbalist':[1870,1150]};
  if(typeof npcs!=='undefined')
    for(const n of npcs){
      const k=n.scene==='rootwood'&&n.b&&KEEP1950[n.b.id];
      if(k){n.home=k[0];n.homeY=k[1];n.x=n.px=k[0];n.y=n.py=k[1];}
    }
  window.__rootwoodKeep1950={keepers:Object.keys(KEEP1950).length,
    offProps:true,southOfBase:true,roadsFree:true,bridgeFree:true};
})();
