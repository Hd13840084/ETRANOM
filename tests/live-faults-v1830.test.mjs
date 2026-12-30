import fs from 'node:fs';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
// SE curved cap geometry simulation (photo coords)
const grab=n=>JSON.parse(ash.match(new RegExp('const '+n+'=(\\[.*?\\]);'))[1]);
const CAP=grab('CAP1829'),EDGE=grab('CAPEDGE1829');
const pin=(px,py,poly)=>{let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
 const a=poly[i],b=poly[j];
 if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))inside=!inside}return inside};
const segDist=(px,py,a,b)=>{const vx=b[0]-a[0],vy=b[1]-a[1];
 const t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy)));
 return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t))};
const capSolid=(px,py)=>{
 if((px>470&&px<1590&&py>1130&&py<1370)||(px>1480&&px<1750&&py>1070&&py<1260)||(px>1570&&px<1830&&py>330&&py<1170)){
  if(CAP.some(p=>pin(px,py,p)))return true;
  if(EDGE.some(s=>s.some((a,i)=>i<s.length-1&&segDist(px,py,a,s[i+1])<14)))return true}
 return false};
ok(CAP.length===3,'south+east+SE cap polygons');
ok(capSolid(1545,1175),'SE gap west of turret solid (live v1829 stand point)');
ok(capSolid(1576,1207),'SE west round turret cap solid');
ok(capSolid(1625,1180),'SE arch-top cap solid');
ok(capSolid(1660,1135),'SE east round turret cap solid');
ok(capSolid(1368,1270)&&capSolid(1700,920),'south/east cap still solid');
ok(!capSolid(1625,1285),'SE gate road open');
ok(!capSolid(1580,1245)&&!capSolid(1650,1240),'gate approach feet free');
ok(!capSolid(1550,1120),'inside road NW of gate open');
ok(!capSolid(1160,1256),'market landing free');
ok(!capSolid(1400,1180),'road east of market open');
ok(ash.includes('px>1480&&px<1750&&py>1070&&py<1260'),'SE bbox tested');
// FPS: cache key churn root fixed
ok(ash.includes("return dn+'|'+(ready>=6?'full':'plate')}"),'cache key excludes cs bucket');
ok(!ash.includes("+'|'+cs}"),'no cs in cache key');
ok(ash.includes('_csStableAt1830>=4000'),'clarity upgrade only after 4s stable');
ok(ash.includes('>=(drawCity._cs1823||0)+.25'),'upgrade only +.25 cs, never on decrease');
ok(ash.includes('if(key&&drawCity._key!==key)'),'null key keeps cache, no build');
ok(ash.includes('_cityStrips1826=32,_cityCols1828=4'),'128 tiles not 512');
ok(ash.includes('performance.now()-_tI1829<2'),'idle slice 2ms');
ok(ash.includes('deadline.timeRemaining()>10'),'idle headroom required');
ok(ash.includes('},90)}'),'idle slices spaced 90ms');
console.log(`live-faults-v1830 ${total-fail}/${total}`);
process.exit(fail?1:0);
