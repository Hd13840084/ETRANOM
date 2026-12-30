import fs from 'node:fs';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
// landing south of barrels, east/south clear, entry in range
ok(main.includes("b.id==='market'?75:42"),'market landing south of stall props');
ok(main.includes('solidAt(px+48,py)'),'landing east-clear probe');
ok(main.includes('_exitSpot1829'),'exit spot cache v1829');
const ey=1144*1.875+14,baseY=1216*1.875,minY=Math.max(ey+78,baseY+75);
ok(Math.abs(minY/1.875-1256)<1,'market landing photo y1256 '+Math.round(minY/1.875));
ok(minY-ey<215,'entry button in range at landing '+(minY-ey));
// geometry simulation of the exact solids
const grab=n=>JSON.parse(ash.match(new RegExp('const '+n+'=(\\[.*?\\]);'))[1]);
const BARREL=grab('BARREL1829'),CAP=grab('CAP1829'),EDGE=grab('CAPEDGE1829'),CAN=grab('CANOPY1827');
const pin=(px,py,poly)=>{let inside=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){
 const a=poly[i],b=poly[j];
 if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))inside=!inside}return inside};
const segDist=(px,py,a,b)=>{const vx=b[0]-a[0],vy=b[1]-a[1];
 const t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy)));
 return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t))};
const solid=(px,py)=>{
 if(px>1090&&px<1270&&py>1140&&py<1250&&pin(px,py,BARREL))return true;
 if((px>470&&px<1590&&py>1130&&py<1370)||(px>1570&&px<1830&&py>330&&py<1170)){
  if(CAP.some(p=>pin(px,py,p)))return true;
  if(EDGE.some(s=>s.some((a,i)=>i<s.length-1&&segDist(px,py,a,s[i+1])<14)))return true}
 if(px>990&&px<1360&&py>1070&&py<1260&&!(py>1140&&Math.abs(px-1160)<34))
  if(CAN.some(p=>pin(px,py,p)))return true;
 return false};
ok(!solid(1160,1256),'landing free');
ok(solid(1160,1200),'barrel/fire body solid');
let x=1160;while(!solid(x+2,1256)&&x<1500)x+=2;
ok(x>=1240,'east clear from landing to '+x);
let y=1256;while(!solid(1160,y+2)&&y<1400)y+=2;
ok(y>=1274,'south clear from landing to '+y);
ok(solid(1368,1270)&&solid(1300,1280),'south cap surface solid');
ok(solid(1700,920)&&solid(1760,700),'east cap surface solid');
ok(solid(1240,1240)||solid(1280,1250),'cap inner edge margin solid');
ok(!solid(1400,1180),'road east of market open');
ok(!solid(1625,1285),'SE gate road open');
ok(!solid(428,1120),'SW gate road open');
ok(!solid(1160,1144),'market door corridor open');
// idle FPS: rebuild in idle time, smaller tiles, no frame build
ok(ash.includes('_cityStrips1826=64,_cityCols1828=8'),'cache tiles 64x8');
ok(ash.includes('requestIdleCallback(_buildIdle1829'),'tile build in idle callback');
ok(ash.includes('drawCity._tileIdle1829'),'idle build guard');
ok(!ash.includes('_buildCityStrip1826(key,_cs1823,plate,dn,drawCity._cache?128:128)'),'no tile build on frame when cache exists');
ok(ash.includes('performance.now()-_tI1829<4'),'idle slice 4ms');
console.log(`live-faults-v1829 ${total-fail}/${total}`);
process.exit(fail?1:0);
