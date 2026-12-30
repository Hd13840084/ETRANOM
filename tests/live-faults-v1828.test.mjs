import fs from 'node:fs';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8');
// transition spike roots
ok(ash.includes('_cityCols1828=4'),'cache tiles 32x4');
ok(ash.includes('performance.now()-_t1827>2'),'tile 2ms budget');
ok(ash.includes('plate.decode()'),'decode warm async');
ok(!ash.includes('_buildCityStrip1826(_cityCacheKey1826(cs,dn)'),'no strip build in warm/exit fade');
ok(ash.includes('performance.now()<(window.__transFreeze1827||0)'),'no tile build during freeze');
ok(main.includes('performance.now()+1400'),'transition freeze 1400');
ok(main.includes('setTimeout(()=>drawMini(),1500)'),'minimap deferred 1500');
ok(main.includes("now>(window.__transFreeze1827||0)){frame._miniScene1251"),'minimap scene-change deferred in freeze');
ok(main.includes("scene==='in'||scene==='city'||performance.now()-_gc1508.at<30000"),'city grid static no expiry');
ok(motion.includes('performance.now()>(window.__transFreeze1827||0)'),'video resume gated by freeze');
// wall geometry
const grab=n=>JSON.parse(ash.match(new RegExp('const '+n+'=(\\[.*?\\]);'))[1]);
const LOW=grab('LOWWALL1827');
const segDist=(px,py,a,b)=>{const vx=b[0]-a[0],vy=b[1]-a[1];const t=Math.max(0,Math.min(1,((px-a[0])*vx+(py-a[1])*vy)/(vx*vx+vy*vy)));return Math.hypot(px-(a[0]+vx*t),py-(a[1]+vy*t))};
const lowSolid=(px,py)=>LOW.some(s=>s.some((a,i)=>i<s.length-1&&segDist(px,py,a,s[i+1])<16));
ok(lowSolid(1315,628),'east terrace cap end solid');
ok(lowSolid(1350,752),'guard-east stone cap solid');
ok(lowSolid(1368,1270),'south wall cap east of market solid');
ok(lowSolid(1446,1290),'cap beside turret solid');
ok(!lowSolid(825,800),'west stairs gap open');
ok(!lowSolid(1200,800),'east stairs gap open');
ok(!lowSolid(1160,1238),'market landing clear of cap');
ok(!lowSolid(1400,1230),'road east of market open');
ok(!lowSolid(1350,860),'path south of guard-east stones open');
// landing south of base
ok(main.includes('const minY=Math.max(ey+78,(b.y||ey)+42)'),'landing south of visible base');
ok(main.includes('_exitSpot1828'),'exit spot cache v1828');
ok(main.includes('return clearExitSpot(b)'),'building click clear front door');
// market numbers: door1160,1144 base1216 photo, K=1.875
const ey=1144*1.875+14,baseY=1216*1.875,minY=Math.max(ey+78,baseY+42);
ok(minY/1.875>1230&&minY/1.875<1250,'market landing photo y clear front '+Math.round(minY/1.875));
console.log(`live-faults-v1828 ${total-fail}/${total}`);
process.exit(fail?1:0);
