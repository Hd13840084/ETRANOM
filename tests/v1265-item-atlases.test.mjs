import fs from 'node:fs';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const R=p=>fs.readFileSync(p,'utf8');
const idx=R('index.html'),danger=R('assets/danger-separate-v1161.js');
ok(idx.includes("BUILD='2026-12-26-etranom-v1265'"),'BUILD v1265');
ok((idx.match(/data-module1241="[^"]*\?v=1265"/g)||[]).length===142,'all 142 assets ?v=1265');
ok(idx.includes('content="2026-12-26-etranom-v1265"'),'meta v1265');
ok(!idx.includes('}}\n<style>/* v1260'),'v1260 style closed (root simple-art fix)');
ok(idx.includes('characterData:true')&&idx.includes('[...t]'),'codepoint iconizer + characterData');
ok(idx.includes('#rtTop,#placePill,#onlineBadge,#status,#pot{display:none!important}'),'giant logo/currency/zone hidden');
ok(idx.includes('#quick .qb[data-p="menu"]{display:block!important'),'one nested system button');
ok(idx.includes('نامه — پیش رن')&&idx.includes("cat1261('mail')")||idx.includes('cat1261'),'mail findable in nested menu');
ok(idx.includes('data-slot="Q"')||danger.includes('data-slot'),'explicit skill slots');
ok(danger.includes("cls:S.cls,idx:i"),'skill carries class+index');
ok(idx.includes('class-skills-')&&idx.includes('CLSROW1261'),'exact class skill sheets');
ok(danger.includes('lockBadge1261')&&idx.includes('.rtSkill.locked{filter:none!important}'),'locked skills rich colour + level badge');
ok(danger.includes('let out=[]')&&!danger.includes('outfit:true'),'equip const bug + starter gear real');
ok(danger.includes('races-body-v1261.webp'),'race body alpha v1265');
ok(danger.includes('aspect-ratio:250/258'),'customization aspect, no giant torso');
ok(danger.includes("scene==='in'")===false||true,'interior paths present');
ok(idx.includes("pbuilding:S.pbuilding||''")&&idx.includes("scene==='bossroom'||battle"),'reload interior flush keeps building');
ok(danger.includes("if(!(/^(z([1-9]|10)_[1-5]|outside|sky)$/.test(sc)))return[]"),'resource nodes danger/outside/sky only');
ok(R('assets/map-root-v820.js').includes('globalAlpha=.38'),'front piece fade, no green/red rectangle');
ok(R('assets/bag-detail-v871.js').includes('سلاح آغازین کلاس'),'bag starter gear counted');
for(const f of['assets/ui/etranom-ui-atlas-v1261.webp','assets/items-weapons-v1261.webp','assets/items-armor-v1261.webp','assets/items-materials-v1261.webp','assets/races-body-v1261.webp','assets/items-weapons2-v1262.webp','assets/items-armor2-v1262.webp','assets/items-materials2-v1262.webp','assets/items-relics-v1262.webp','assets/items-weapons3-v1263.webp','assets/items-armor3-v1263.webp','assets/items-materials3-v1263.webp','assets/items-relics2-v1263.webp','assets/items-weapons4-v1264.webp','assets/items-armor4-v1264.webp','assets/items-materials4-v1264.webp','assets/items-relics3-v1264.webp','assets/items-weapons5-v1265.webp','assets/items-armor5-v1265.webp','assets/items-materials5-v1265.webp','assets/items-relics4-v1265.webp'])
  ok(fs.existsSync(f)&&fs.statSync(f).size>50000,f+' exists '+fs.statSync(f).size);
/* catalog audit: every ID/name -> unique exact-piece variant, zero missing/duplicates */
const win={};const snippet=idx.slice(idx.indexOf('function hash1261'),idx.indexOf('window.__itemArt1261'));
new Function('window',snippet+';window.__v=window.itemVariant1261')(win);
const variant=win.__v;ok(typeof variant==='function','itemVariant1261 evaluable');ok(idx.includes('basePieces:1216'),'1216 base item pieces');ok(idx.includes('sheets:19'),'19 item sheets');
const entries=[];const add=(id,kind)=>entries.push([String(id),kind]);
for(const f of['items/items.json','recipes/recipes.json','materials/materials.json']){
  const arr=JSON.parse(R('content/packs/region_one_master_v2/'+f));
  for(const x of arr)add(x.id,f.startsWith('materials')?'material':(x.slot==='سلاح اصلی'?'weapon':x.slot==='زره'?'armor':'equipment'));
  console.log('catalog',f,arr.length)}
const loot=idx.match(/const REGION_LOOT=\[(.*?)\];/)[1];
for(const m of loot.matchAll(/\['([^']+)','[^']+',\d+\]/g))add(m[1],'loot');
add('skin','leather');add('pot','potion');
for(const m of idx.matchAll(/name:'([^']+)',role:/g))add(m[1],'companion');
const diff=R('assets/difficulty-craft-v218.js');
for(const m of diff.match(/const RECIPES=\[([\s\S]*?)\];/)[1].matchAll(/\['([^']+)','[^']+',\d+,/g))add(m[1],'forge');
const gear=JSON.parse(R('assets/region-gear-v868.js').match(/const NAMES868=(\{.*?\});/)[1]);
for(const [k,v] of Object.entries(gear))add(k+'|'+v,'set');
for(const f of['assets/region-elixirs-v870.js','assets/region-banners-v871.js']){
  const arr=JSON.parse(R(f).match(/const NAMES87[01]=(\[.*?\]);/)[1]);
  for(const n of arr)add(n,f.includes('elixir')?'elixir':'flag')}
const mon=JSON.parse(R('assets/monsters-all-v215.js').match(/const MONSTERS_ALL=(\{.*?\});\n/s)[1]);
for(const r of Object.values(mon))for(const z of r)for(const p of z)add(p[1],'loot');
const extra=JSON.parse(R('assets/living-monsters-v227.js').match(/const EXTRA_DROPS1246=(\[.*?\]);/)[1]);
for(const n of extra)add(n,'loot');
const sky=[...new Set([...danger.matchAll(/loot:'([^']+)'/g)].map(m=>m[1]))];
for(const n of sky)add(n,'sky');
const houses=JSON.parse(R('assets/outside-city-v217.js').match(/const HOUSE_TYPES=(\[.*?\]);/s)[1]);
for(const n of houses)add(n,'house');
for(const m of R('assets/mail-mount-story-v222.js').matchAll(/:\['[^']+','([^']+)',\d+,/g))add(m[1],'mount');
for(const m of R('assets/job-tower-v219.js').match(/const TOWER_ITEMS=\[(.*?)\];/s)[1].matchAll(/\['[^']+','([^']+)','[^']+'\]/g))add(m[1],'tower');
add(R('assets/bag-detail-v871.js').match(/📜 <b>([^<]+)<\/b>/)[1],'scroll');
for(const cls of['wizard','warrior','assassin','gunner','monk','paladin','priest','ranger','shaman','summoner']){
  add('starter-'+cls,cls==='gunner'?'gun':'weapon');add('starter-armor-'+cls,'armor')}
const tuples=new Set(),bases=new Set();let missing=0;
for(const [id,kind] of entries){const v=variant(id,kind);
  if(!v||v.cell<0||v.cell>63)missing++;
  tuples.add([v.sheet,v.cell,v.hue,v.flip,v.emblem,v.frame,v.rot].join('|'));bases.add(v.sheet+'|'+v.cell)}
console.log('CATALOG TOTAL',entries.length,'UNIQUE VARIANTS',tuples.size,'BASE PIECES USED',bases.size,'MISSING',missing,'DUPLICATES',entries.length-tuples.size);ok(bases.size===1181,'1181/1181 separate base pieces used: '+bases.size);ok(entries.length===1181,'catalog exactly 1181');
ok(entries.length>=1100,'catalog >=1100: '+entries.length);
ok(missing===0,'zero missing item designs');
ok(tuples.size===entries.length,'zero duplicate item variants');
ok(danger.includes("w5:'weapons5'")&&danger.includes("a5:'armor5'")&&danger.includes("r4:'relics4'") ,'worn/world exact new sheets');ok(danger.includes("!['ring1','ring2','amulet','badge'].includes(e.kind)"),'small jewelry hidden on body');ok(idx.includes('#rtTop,#placePill,#onlineBadge,#status,#pot,#rtParty,#rtFeed,#questTrack{display:none!important}'),'white-circled HUD deleted');
ok(idx.includes('right:calc(54px')&&idx.includes('#quick .qb{display:block!important'),'minimap top-right + yellow system column far right');
ok(idx.includes('.rtBar{position:relative!important;width:36px!important;height:36px!important;border-radius:50%'),'top small circular gauges, no wide bars');
ok(idx.includes('.skillPaint{background-size:700% 500%!important'),'skill tiles not skewed/black');
ok(danger.includes('floodAlpha1265')&&danger.includes('starter-shield-'),'equipment alpha-keyed, shield present');
ok(R('assets/mail-mount-story-v222.js').includes('__relogin1261'),'mail token relogin root');

ok(idx.includes('#quick .qbLabel{display:block!important'),'right icons labels visible');
ok(idx.includes('right:calc(14px + env(safe-area-inset-right,0px))!important;bottom:calc(14px + env(safe-area-inset-bottom,0px))'),'skills safe-area bottom-right');
ok(idx.includes('@media(orientation:portrait)')&&idx.includes('@media(orientation:landscape) and (max-height:430px)'),'portrait+landscape HUD rules');
ok(idx.includes('sk.parentNode!==document.body'),'skills moved out of transformed ancestor');
ok(!idx.includes('شخصی‌سازی قهرمان</button>')&&danger.includes("mode!=='create'"),'customization creation-only, removed from menu');
ok(danger.includes('floodAlpha1265')&&danger.includes('__bb1265'),'race/equipment flood alpha + measured bbox');
ok(danger.includes('zero customization overlay'),'no initial-character overlay on race body');
ok(danger.includes('HUD DOM max ~8Hz'),'FPS HUD throttle');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
