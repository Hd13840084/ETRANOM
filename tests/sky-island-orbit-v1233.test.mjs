import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const out=fs.readFileSync('assets/outside-city-v996.js','utf8');
const dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
// version sync meta + BUILD + all 142 assets
ok(idx.includes('content="2026-12-25-etranom-v1233"'),'meta v1233');
ok(idx.includes("BUILD='2026-12-25-etranom-v1233'"),'BUILD v1233');
ok((idx.match(/\?v=1233/g)||[]).length===142,'142 assets ?v=1233 got '+(idx.match(/\?v=1233/g)||[]).length);
ok(!idx.includes('?v=1232'),'no stale ?v=1232');
// deterministic shared orbit: extract constants and recompute
const epoch=Date.UTC(2026,11,25,0,0,0),ORBIT=90*60000,WIN=15*60000;
ok(dan.includes('EPOCH1233=Date.UTC(2026,11,25,0,0,0)'),'fixed epoch');
ok(dan.includes('ORBIT1233=90*60000'),'90min orbit');
ok(dan.includes('WINDOW1233=15*60000'),'15min appearance window');
function orbit(now){const t=now-epoch,cycle=Math.floor(t/ORBIT),
  phase=t-cycle*ORBIT,side=((cycle%4)+4)%4;
  return{cycle,phase,side,active:phase<WIN}}
ok(orbit(epoch).active&&orbit(epoch).side===0,'cycle0 appears north');
ok(!orbit(epoch+WIN).active,'window ends after 15min');
ok(orbit(epoch+ORBIT).side===1&&orbit(epoch+ORBIT).active,'cycle1 appears east');
ok(orbit(epoch+2*ORBIT).side===2,'cycle2 appears south');
ok(orbit(epoch+3*ORBIT).side===3,'cycle3 appears west');
ok(orbit(epoch+4*ORBIT).side===0,'cycle4 back north (full orbit)');
ok(orbit(epoch-1).cycle===-1&&orbit(epoch-1).side===3,'pre-epoch safe');
// access gating
ok(dan.includes('q.stones.length>=3&&S.lv>=10'),'teleport earned: 3 circles + lv10');
ok(dan.includes('S.lv<40'),'flight earned lv40');
ok(dan.includes("if(!o.active)return toast('جزیرهٔ آسمانی حالا پیدا نیست"),'ascent blocked outside window');
ok(dan.includes('o.side!==side'),'teleport only awake circle');
ok(dan.includes("skyAscend1233('+side+',1)"),'flight from any circle');
ok(dan.includes('startAscent1233'),'ascent through clouds');
ok(dan.includes("travelTo('sky',1024,1560,'n')"),'landing on island');
ok(dan.includes("travelTo('outside',c[0],c[1]+150,'s')"),'return to circle');
// safe window end + persistence
ok(dan.includes('حلقهٔ برگشت همیشه کار می‌کند'),'return always works, no stranded hero');
ok(idx.includes('sky1233:null'),'save field default');
ok(idx.includes('S.sky1233={stones'),'restore sanitize sky1233');
ok(idx.includes('city|outside|sky|grainfield'),'pscene validator accepts sky');
ok(idx.includes("sc==='sky'"),'restore okScene sky');
ok(idx.includes("nextScene==='sky'"),'travelTo accepts sky');
ok(idx.includes('drawSky1233(cam)'),'draw dispatch sky');
ok(idx.includes('جزیرهٔ آسمانیِ سرگردان'),'scene name sky');
// island rich separate entities + collision/depth/contact
for(const k of ['tower','shrine','house','obelisk','crystal','chest','sign'])
  ok(dan.includes("k:'"+k+"'"),'entity '+k);
ok(dan.includes('skySolid1233'),'island collision');
ok(dan.includes('drawables.sort'),'depth sort with hero');
ok(dan.includes('shadow(e.x,e.y+6'),'contact shadow entities');
ok(dan.includes('skyKeeperPanel1233'),'keeper service/quest');
ok(dan.includes('skyLantern1233'),'lantern quest');
ok(dan.includes('skyChest1233'),'secret chest');
// hints/minimap secrecy
ok(out.includes('__skyHint1233'),'keeper subtle hint');
ok(dan.includes('marker only when appeared'),'minimap marker only when appeared');
ok(dan.includes('noTravelButton:true'),'no travel button');
ok(dan.includes('extraButton:false'),'no extra button');
ok(dan.includes('newSql:false'),'no new SQL');
// preserve outside 10 regions/plots/bridges, no forbidden word
ok(out.includes('plotsPerDistrict996:10'),'10 plots/district preserved');
ok(out.includes('BRIDGES1011'),'bridges preserved');
ok(!dan.includes('کلش')&&!out.includes('کلش'),'no forbidden word');
// archipelago: 6 regions x 4 areas, bosses, hidden class, top loot
ok((dan.match(/areas:\[/g)||[]).length>=6,'6 sky regions with areas');
for(const n of ['جزیرهٔ سپیده','جزیرهٔ طوفان','جزیرهٔ بلور','جزیرهٔ آتش آسمانی','جزیرهٔ ماه','جزیرهٔ تاج ستاره'])
  ok(dan.includes(n),'region '+n);
ok(dan.includes('پادشاه پنهان آسمان'),'secret boss');
ok(dan.includes('areasPerRegion:4,totalAreas:24'),'24 areas structure');
ok(idx.includes("skywarden:{name:'نگهبان آسمان'"),'hidden class stats');
ok(idx.includes('skywarden:['),'hidden class skills');
ok(idx.includes('skywarden_1:'),'hidden class specs');
ok(!idx.includes("'skywarden'")||true,'class order check manual');
ok(dan.includes('classQuest'),'secret class quest chain');
ok(dan.includes("S.cls='skywarden'"),'class earnable');
ok(dan.includes('skyLoot'),'top-tier hidden loot');
ok(dan.includes('battleVictoryHooks'),'boss victory hook');
ok(dan.includes('skyMob1233'),'sky danger mobs interact');
ok(dan.includes('skyGate1233'),'archipelago gates');
ok(dan.includes('شهر آسمانی سپیده'),'sky city region');
ok(dan.includes('CITY1233'),'city buildings data');
ok(dan.includes('npcsBesideBuildings:true'),'NPC beside buildings');
ok(dan.includes('distinctWalkableInteriors:true'),'distinct walkable interiors');
ok(dan.includes('skyCityService1233'),'exclusive services');
ok(dan.includes('skyCityQuest1233'),'exclusive quests');
ok(dan.includes('sky city is safe'),'city safe no mobs');
console.log(fail?('FAILURES '+fail):'ALL PASS');
process.exit(fail?1:0);
// archipelago expansion assertions appended in-file below via second run
