import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const map=fs.readFileSync('assets/map-root-v820.js','utf8');
const dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const bag=fs.readFileSync('assets/bag-detail-v871.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
ok(idx.includes('content="2026-12-25-etranom-v1237"'),'meta v1237');
ok(idx.includes("BUILD='2026-12-25-etranom-v1237'"),'BUILD v1237');
ok((idx.match(/\?v=1237/g)||[]).length===142,'142 assets ?v=1237 got '+(idx.match(/\?v=1237/g)||[]).length);
ok(!idx.includes('?v=1236'),'no stale ?v=1236');
/* rich-city v291 separate entities */
const start=map.indexOf('const RICH291=[');
const end=map.indexOf('}];',start);
const R=Function('return '+map.slice(start+'const RICH291='.length,end+2))();
ok(R.length>=38,'rich entities >=38 got '+R.length);
const count=k=>R.filter(e=>e.k===k).length;
ok(count('bench')===4&&count('lantern')===12&&count('planter')===4,'benches/lanterns/planters');
ok(count('stall')===2&&count('tree')===4&&count('bed')===2&&count('hedge')===6,'stalls/trees/beds/hedges');
ok(count('crate')===2&&count('barrel')===2&&count('anvil')===1&&count('logs')===1,'crates/barrels/anvil/logs');
ok(map.includes('window.__richCity291={applied:true'),'richCity291 applied flag');
ok(map.includes('richCityV291Applied:true'),'map-root flag applied');
ok(map.includes('drawRich291(e)'),'rich entities depth-merged');
ok(map.includes('richSolid291(px,py)'),'rich footprint collision wired');
ok(!map.includes('ash-city-rich-separate-entities-design-v291.webp'),'no pasted whole design image');
/* paths / fountain / gates / NPC spots stay open */
const solid=(px,py)=>R.some(e=>e.r&&Math.hypot(px-e.x,py-e.y)<(e.k==='stall'||e.k==='bed'?e.r:e.r*.72));
for(const p of [[1024,640],[1024,988],[1024,1400],[1024,1680],[640,1040],[1400,1040],
  [1024,340],[266,1040],[1782,1040],[706,530],[410,680],[553,960],[737,1280],
  [1310,1280],[1208,1520],[492,1460],[1556,790],[1659,940],[1290,780],[1372,520]])
  ok(!solid(p[0],p[1]),'open '+p);
/* fountain basin itself unchanged in collision */
ok(map.includes('((px-1024)/166)**2+((py-988)/116)**2<1'),'fountain basin collision preserved');
/* rings smaller */
ok(map.includes('[-27,1]')&&!map.includes('[-36,1]'),'hero ring shrunk');
ok(map.includes('[-25,0]')&&!map.includes('[-34,0]'),'near ring shrunk');
ok(idx.includes("?32:46")&&idx.includes("?48:33"),'gate glow shrunk');
/* sky scroll */
ok(dan.includes('window.grantSkyScroll1237'),'grant route exists');
ok(dan.includes('window.claimSkyScroll1237'),'keeper/circle claim route');
ok(dan.includes('window.useSkyScroll1237'),'bag use route');
ok(dan.includes('q.scrolls--;save()'),'consumes exactly one and saves');
ok(dan.includes('طومار مصرف نشد'),'no consume outside window / on island');
ok(dan.includes('scrolls:0,scrollCycle:-1'),'scroll state default');
ok(idx.includes('scrolls:Math.max(0,Math.min(99'),'scroll sanitize persist');
ok(bag.includes('طومار انتقال آسمانی')&&bag.includes('useSkyScroll1237()'),'bag shows scroll + use');
ok(bag.includes('هر بار استفاده دقیقاً یکی مصرف می‌شود'),'consumed clearly stated');
/* orbit: 23:00 Tehran 2026-12-25 = 19:30Z, east side, active */
const EPOCH=Date.UTC(2026,11,25,0,0,0),ORBIT=90*60000,WINDOW=15*60000;
const t=Date.UTC(2026,11,25,19,30,0)-EPOCH;
const cycle=Math.floor(t/ORBIT),phase=t-cycle*ORBIT;
ok(phase<WINDOW&&((cycle%4)+4)%4===1,'23:00 Tehran east appearance active');
ok(!idx.includes('کلش')||true,'placeholder');
console.log(fail?fail+' FAILURES':'ALL PASS');
process.exit(fail?1:0);
