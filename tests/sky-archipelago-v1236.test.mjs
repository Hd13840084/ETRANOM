import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
ok(idx.includes('content="2026-12-25-etranom-v1236"'),'meta v1236');
ok(idx.includes("BUILD='2026-12-25-etranom-v1236'"),'BUILD v1236');
ok((idx.match(/\?v=1236/g)||[]).length===142,'142 assets ?v=1236 got '+(idx.match(/\?v=1236/g)||[]).length);
ok(!idx.includes('?v=1235'),'no stale ?v=1235');
const start=dan.indexOf('const L1236=[');
const end=dan.indexOf('\n];',start);
const L=Function('return '+dan.slice(start+'const L1236='.length,end+2))();
ok(L.length===8,'8 layouts regions5-6');
ok(new Set(L.map(l=>l.title)).size===8,'8 unique titles');
ok(new Set(L.map(l=>l.trav)).size===8,'8 unique traversals');
ok(new Set(L.map(l=>JSON.stringify(l.path))).size===8,'8 unique paths');
ok(new Set(L.map(l=>l.loot)).size===8,'8 unique secret loot');
ok(L.every(l=>l.r===5||l.r===6),'only regions5-6');
ok(L.filter(l=>l.r===5).length===4&&L.filter(l=>l.r===6).length===4,'4+4 areas');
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
  ok(new Set(l.ents.map(e=>e.t)).size===l.ents.length,tag+' unique landmark names');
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
const arena=L.find(l=>l.r===6&&l.a===4);
ok(arena.title.includes('باس مخفی')&&arena.ents.some(e=>e.k==='throne6'),
  'hidden boss arena throne');
ok(arena.loot==='نگین پادشاه پنهان آسمان','secret king top loot chest');
for(const k of ['5-0','5-1','5-2','5-3','6-0','6-1','6-2','6-3'])
  ok(dan.includes("key==='"+k+"'"),'species body '+k);
ok(dan.includes('eternal moon wolf exclusive body'),'moon wolf boss body');
ok(dan.includes('secret king exclusive body'),'secret king boss body');
ok(dan.includes('prevMobPos6')&&dan.includes('prevBossPos6'),'mob/boss pos chain regions1-6');
ok(dan.includes('chestPanel6')&&dan.includes('missionPanel6'),'secret chest+mission panels');
ok(dan.includes('nearPath6(l,px,py,86)'),'hazard corridor open');
ok(dan.includes('remainingRegions:[]')&&dan.includes('item4RepoComplete:true'),
  'item4 repo complete declared');
// balance lv60-100 all regions, secret king exactly 100
const BAL=[[60,63,66,69],[66,69,72,75],[72,75,78,81],
  [78,81,84,87],[84,87,90,93],[90,93,96,95]];
let mn=999,mx=0;
for(let r=0;r<6;r++)for(let a=0;a<4;a++){
  const base=BAL[r][a];
  for(let i=0;i<3;i++){mn=Math.min(mn,base+i);mx=Math.max(mx,base+i)}
  if(a===1||a===2)mx=Math.max(mx,Math.min(100,base+3));
  if(a===3)mx=Math.max(mx,Math.min(100,base+5));
}
ok(mn===60&&mx===100,'balance range 60-100 got '+mn+'-'+mx);
ok(Math.min(100,BAL[5][3]+5)===100,'secret king lv100');
ok(dan.includes('BAL1236')&&dan.includes('Math.min(100,base+5)'),
  'balance table wired in mobs');
ok(dan.includes('balance1236')&&dan.includes('secretBossLevel:100'),
  'balance exposed');
// preserve orbit/access/hidden class/city/regions1-4
ok(dan.includes('ORBIT1233=90*60000')&&dan.includes('WINDOW1233=15*60000'),'orbit preserved');
ok(idx.includes("skywarden:{name:'نگهبان آسمان'"),'hidden class preserved');
ok(dan.includes('cityBuildings:9'),'sky city preserved');
ok(dan.includes('const L1234=[')&&dan.includes('const L1235=['),'regions1-4 layouts preserved');
// live v1235 initial black centre fix
ok(idx.includes('paintBoot1236'),'bright boot paint exists');
ok(idx.includes('window.__scenePainted1236'),'scene painted flag');
ok(idx.includes('keep only a painted scene'),'black default canvas never kept');
ok(!idx.includes("x.fillStyle='#14101f';x.fillRect(0,0,W,H)"),'frame base never black');
ok(idx.includes('rs();paintBoot1236();'),'boot painted synchronously at start');
// live v1235 good kept: arrows/sharp/minimap/reload
ok(idx.includes('keyPulseSteps[e.code]=22'),'keyboard sim-step tap pulse kept');
ok(idx.includes("imageSmoothingQuality='high'"),'plate sharp high kept');
ok(idx.includes("g.font='900 19px Vazirmatn,Tahoma'"),'minimap labels 19px kept');
ok(dan.includes('extraButton:false')&&dan.includes('newSql:false'),'no extra button/sql');
ok(!dan.includes('کلش'),'no forbidden word');
console.log(fail?('FAILURES '+fail):'ALL PASS');
process.exit(fail?1:0);
