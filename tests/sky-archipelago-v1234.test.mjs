import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
ok(idx.includes('content="2026-12-25-etranom-v1234"'),'meta v1234');
ok(idx.includes("BUILD='2026-12-25-etranom-v1234'"),'BUILD v1234');
ok((idx.match(/\?v=1234/g)||[]).length===142,'142 assets ?v=1234 got '+(idx.match(/\?v=1234/g)||[]).length);
ok(!idx.includes('?v=1233'),'no stale ?v=1233');
// extract layout data and verify geometry honestly
const start=dan.indexOf('const L1234=[');
const end=dan.indexOf('\n];',start);
const L=Function('return '+dan.slice(start+'const L1234='.length,end+2))();
ok(L.length===8,'8 layouts regions1-2');
ok(new Set(L.map(l=>l.title)).size===8,'8 unique titles');
ok(new Set(L.map(l=>l.trav)).size===8,'8 unique traversals');
ok(new Set(L.map(l=>JSON.stringify(l.path))).size===8,'8 unique paths');
ok(new Set(L.map(l=>l.loot)).size===8,'8 unique secret loot');
const dist=(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1);
function seg(px,py,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];
  const t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/((dx*dx+dy*dy)||1)));
  return dist(px,py,a[0]+dx*t,a[1]+dy*t)}
function nearPath(l,px,py,w){for(let i=0;i<l.path.length-1;i++)
  if(seg(px,py,l.path[i],l.path[i+1])<w)return true;return false}
for(const l of L){
  const tag='r'+l.r+'a'+l.a+' '+l.title;
  ok(l.path.length>=5&&l.ents.length>=4,tag+' path+landmarks');
  ok(l.path[0][0]===1024&&l.path[0][1]===1560,tag+' path starts landing');
  ok(!!l.chest&&!!l.loot&&!!l.mission,tag+' chest/loot/mission');
  if(l.r===1&&l.a===1)ok(l.mobs.length===0,tag+' city safe');
  else ok(l.mobs.length===6,tag+' 6 mobs');
  for(const m of l.mobs){
    let solid=false;
    for(const e of l.ents)if(dist(m[0],m[1],e.x,e.y)<e.r*.72)solid=true;
    for(const w of l.walls)if(seg(m[0],m[1],[w.x1,w.y1],[w.x2,w.y2])<w.w*.72)solid=true;
    for(const hz of l.hazards){const dx=(m[0]-hz.x)/hz.rx,dy=(m[1]-hz.y)/hz.ry;
      if(dx*dx+dy*dy<1&&!nearPath(l,m[0],m[1],86))solid=true}
    ok(!solid,tag+' mob open '+m);
  }
  for(const p of l.path)for(const w of l.walls)
    ok(seg(p[0],p[1],[w.x1,w.y1],[w.x2,w.y2])>=w.w*.72,tag+' path point not in wall '+p);
}
ok(L.filter(l=>l.boss).length===6,'boss/mini positions 6 areas');
// richer city
for(const id of ['library','clinic','stable','guild'])
  ok(dan.includes("id:'"+id+"'"),'city building '+id);
ok(dan.includes('cityBuildings:9'),'city 9 buildings total');
ok(dan.includes('skyCity4Service')&&dan.includes('skyCity4Quest'),'extra services+quests');
ok(dan.includes('skyEnter4')&&dan.includes('skyExit4'),'extra interiors enter/exit');
for(const n of ['کتابخانهٔ ستاره‌ها','درمانگاه ابر','اصطبل پرندگان آسمان','تالار صنف آسمان‌روان'])
  ok(dan.includes(n),'city '+n);
// distinct species bodies
for(const k of ['1-0','1-1','1-2','1-3','2-0','2-1','2-2','2-3'])
  ok(dan.includes("key==='"+k+"'"),'species body '+k);
ok(dan.includes('__skyMobPos1234')&&dan.includes('__skyBossPos1234'),'per-area mob/boss positions');
ok(dan.includes('nearPath4(l,px,py,86)'),'hazard corridor open');
ok(dan.includes('chestPanel4')&&dan.includes('missionPanel4'),'secret chest+mission panels');
// persistence sanitize
for(const f of ['cityQuests','interior','skyKills','chests1234','areaKills1234','missions1234'])
  ok(idx.includes(f+':'),'sanitize persists '+f);
// preserve orbit/access/hidden class, no forbidden word/button/sql
ok(dan.includes('ORBIT1233=90*60000')&&dan.includes('WINDOW1233=15*60000'),'orbit preserved');
ok(idx.includes("skywarden:{name:'نگهبان آسمان'"),'hidden class preserved');
ok(dan.includes('remainingRegions:[3,4,5,6]'),'regions3-6 remaining declared');
ok(dan.includes('extraButton:false')&&dan.includes('newSql:false'),'no extra button/sql');
ok(!dan.includes('کلش'),'no forbidden word');
console.log(fail?('FAILURES '+fail):'ALL PASS');
process.exit(fail?1:0);
