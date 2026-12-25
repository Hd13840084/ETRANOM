import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const map=fs.readFileSync('assets/map-root-v820.js','utf8');
const reg=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
const night=fs.readFileSync('assets/night-overlay-v323.js','utf8');
const full=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
ok(idx.includes('content="2026-12-25-etranom-v1238"'),'meta v1238');
ok(idx.includes("BUILD='2026-12-25-etranom-v1238'"),'BUILD v1238');
ok((idx.match(/\?v=1238/g)||[]).length===142,'142 assets ?v=1238');
ok(!idx.includes('?v=1237'),'no stale assets');
/* item6 locked region names/themes */
for(const n of ['باتلاق پژواک','کوهستان آهن سرد','ساحل طوفان نمک','بیابان شیشه‌ای','جنگل قارچ نورانی','شهر ویران ساعت‌ها','آتشفشان قلب زمین','تالار یخ ابدی','شکاف آسمان و تاج خاکستر'])
  ok(idx.includes("name:'"+n+"'"),'locked region '+n);
ok(idx.includes('item6 locked by Eron'),'locked marker');
/* FPS root: adapt cadence, resize debounce, sharp floor, no blur */
ok(idx.includes('perfScale=.85'),'sharp start .85');
ok(idx.includes('floor=large?.75:.65'),'sharp floor');
ok(idx.includes('if(now-perfT<4000)'),'adapt at most 4s');
ok(idx.includes('rsSoon1238')&&idx.includes('setTimeout(rs,250)'),'resize debounced');
ok(!idx.includes("imageSmoothingQuality=(typeof perfScale"),'no low/medium resample tradeoff');
ok(idx.includes("imageSmoothingQuality='high'"),'high resample');
ok(!night.includes('frame=function'),'duplicate night frame wrapper deleted');
ok(full.includes('frame._plateScene1238'),'plate DOM hide only on scene change');
ok(idx.includes('if(now-miniT>700'),'minimap batched');
ok(idx.includes('if(now-presT>4000'),'presence publish batched');
ok(idx.includes('panelOpen&&now-(frame._panelDraw1043||0)<500'),'panel world 2Hz');
/* rich-city duplicates deleted, medal shrunk */
const start=map.indexOf('const RICH291=['),end=map.indexOf('}];',start);
const R=Function('return '+map.slice(start+'const RICH291='.length,end+2))();
for(const k of ['lantern','hedge','planter','stall','crate','barrel'])
  ok(!R.some(e=>e.k===k),'duplicate flat '+k+' deleted');
ok(R.some(e=>e.k==='bench')&&R.some(e=>e.k==='tree'),'rich benches/trees kept');
ok(map.includes('ellipse(e.x,e.y,150,104'),'medallion inside fountain ring');
ok(!map.includes('ellipse(e.x,e.y,300,212'),'huge fountain arc deleted');
/* rings consistent 25, hero preserved, lair ring gone */
ok(map.includes('[-27,1]'),'hero ring preserved');
ok(reg.includes('25+Math.sin(T*5)*2'),'danger near ring 25');
ok(!reg.includes('ellipse(0,6,78,23'),'huge lair/fire ring deleted');
ok(!idx.includes('46+Math.sin(T*5)*5'),'city/settlement rings shrunk');
/* reload position stamp */
ok(idx.includes('S.posAt1238=Date.now()'),'position stamp');
ok(idx.includes('current tab position never discarded'),'adopt keeps current position');
ok(idx.includes('(S.posAt1238||0)>=(city.posAt1238||0)'),'cloud apply keeps newer position');
console.log(fail?fail+' FAILURES':'ALL PASS');
process.exit(fail?1:0);
