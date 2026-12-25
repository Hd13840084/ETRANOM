import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
ok(idx.includes('content="2026-12-25-etranom-v1235"'),'meta v1235');
ok(idx.includes("BUILD='2026-12-25-etranom-v1235'"),'BUILD v1235');
ok((idx.match(/\?v=1235/g)||[]).length===142,'142 assets ?v=1235 got '+(idx.match(/\?v=1235/g)||[]).length);
ok(!idx.includes('?v=1234'),'no stale ?v=1234');
const start=dan.indexOf('const L1235=[');
const end=dan.indexOf('\n];',start);
const L=Function('return '+dan.slice(start+'const L1235='.length,end+2))();
ok(L.length===8,'8 layouts regions3-4');
ok(new Set(L.map(l=>l.title)).size===8,'8 unique titles');
ok(new Set(L.map(l=>l.trav)).size===8,'8 unique traversals');
ok(new Set(L.map(l=>JSON.stringify(l.path))).size===8,'8 unique paths');
ok(new Set(L.map(l=>l.loot)).size===8,'8 unique secret loot');
ok(L.every(l=>l.r===3||l.r===4),'only regions3-4');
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
  ok(l.mobs.length===6,tag+' 6 mobs');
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
  if(l.boss)for(const e of l.ents)
    ok(dist(l.boss[0],l.boss[1],e.x,e.y)>=e.r*.72,tag+' boss not in '+e.t);
}
ok(L.filter(l=>l.boss).length===6,'boss/mini positions 6 areas');
for(const k of ['3-0','3-1','3-2','3-3','4-0','4-1','4-2','4-3'])
  ok(dan.includes("key==='"+k+"'"),'species body '+k);
ok(dan.includes('prevMobPos5')&&dan.includes('prevBossPos5'),'mob/boss pos chain regions1-4');
ok(dan.includes('chestPanel5')&&dan.includes('missionPanel5'),'secret chest+mission panels');
ok(dan.includes('nearPath5(l,px,py,86)'),'hazard corridor open');
ok(dan.includes('remainingRegions:[5,6]'),'regions5-6 remaining declared');
// preserve orbit/access/hidden class/city/regions1-2
ok(dan.includes('ORBIT1233=90*60000')&&dan.includes('WINDOW1233=15*60000'),'orbit preserved');
ok(idx.includes("skywarden:{name:'نگهبان آسمان'"),'hidden class preserved');
ok(dan.includes('cityBuildings:9'),'sky city preserved');
ok(dan.includes('const L1234=['),'regions1-2 layouts preserved');
// live faults v1233/v1234
ok(idx.includes('fin()},700)'),'black first frame decode backstop 700ms');
ok(idx.includes("imageSmoothingQuality='high' /* v1235"),'plate sharp high always');
ok(idx.includes('themed bright loading ground, never black centre'),'loading frame not black');
ok(idx.includes('keyPulseSteps[e.code]=22'),'keyboard sim-step tap pulse');
ok(idx.includes('sim-step tap pulse'),'kd uses sim steps');
ok(!idx.includes('#questTrack,.hud'),'click passes HUD overlays');
ok(idx.includes("g.font='900 19px Vazirmatn,Tahoma'"),'minimap labels 19px');
ok(dan.includes('extraButton:false')&&dan.includes('newSql:false'),'no extra button/sql');
ok(!dan.includes('کلش'),'no forbidden word');
console.log(fail?('FAILURES '+fail):'ALL PASS');
process.exit(fail?1:0);
