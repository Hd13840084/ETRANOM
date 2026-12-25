import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
ok(idx.includes('content="2026-12-25-etranom-v1240"'),'meta v1240');
ok(idx.includes("BUILD='2026-12-25-etranom-v1240'"),'BUILD v1240');
ok((idx.match(/\?v=1240/g)||[]).length===142,'142 assets ?v=1240');
ok(!idx.includes('?v=1239'),'no stale assets');
/* loading never stuck: frame watchdog, honest progress, script errors */
ok(idx.includes("_startFrame1240('watchdog-2.5s'),2500"),'frame starts max 2.5s even if deferred module stalls');
ok(idx.includes("_startFrame1240('modules')"),'frame starts at DOMContentLoaded when modules land first');
ok(idx.includes('window.__boot1240'),'boot diagnostic');
ok(idx.includes("t1240.tagName==='SCRIPT'"),'script load errors counted honestly');
ok(idx.includes('حالت سبک شروع می‌شود'),'boot text promises light start, no silent wait');
ok(idx.includes('/۱۴۲'),'boot progress count shown');
/* area plate gate bounded */
ok(idx.includes('now-frame._gateSince1240>4000'),'area loading gate max 4s then playable');
ok(idx.includes('__plateGateBypass1240'),'gate bypass diagnostic');
ok(idx.includes('_plate1240._failed'),'failed plate bypasses gate at once');
ok(idx.includes('},6000); /* v1240 stalled plate'),'plate retry 6s not 20s');
ok(!idx.includes('im._resolve(im)},20000)'),'no 20s plate strand');
/* item9: 460 monsters = 260 base (10x(4x5+6)) + 200 extra (10x20) */
const all=fs.readFileSync('assets/monsters-all-v215.js','utf8');
const m=all.match(/const MONSTERS_ALL=(\{.*?\});\n/);
ok(!!m,'MONSTERS_ALL parse');
const data=JSON.parse(m[1]);
let base=0,names=[];
for(let r=1;r<=10;r++){ok(data[r]&&data[r].length===5,'region '+r+' 5 areas');
  data[r].forEach((area,z)=>{ok(area.length===(z===4?6:5),`r${r} area${z+1} count`);
    area.forEach(([n,d])=>{base++;names.push(n);ok(n.length>1&&d.length>1,'name+drop '+n)})})}
ok(base===260,'260 base monsters, got '+base);
const distinct=fs.readFileSync('assets/monster-distinct-unified-v313.js','utf8');
let extra=0;
for(let r=1;r<=10;r++){
  const row=distinct.match(new RegExp('\\n    '+r+':\\[(.*?)\\],'));
  ok(!!row,'extra names region '+r);
  const list=[...row[1].matchAll(/"([^"]+)"/g)].map(x=>x[1]);
  ok(list.length===20,'region '+r+' 20 extra, got '+list.length);
  extra+=list.length;names.push(...list);
  const v={1:239,2:241,3:242,4:243,5:244,6:245,7:246,8:247,9:248,10:249}[r];
  ok(fs.statSync(`assets/monsters-r${r}-distinct-v${v}.webp`).size>100000,'distinct atlas r'+r);
  ok(fs.statSync(`assets/monsters-r${r}-fullframe-v229.webp`).size>100000,'fullframe atlas r'+r);
}
ok(extra===200,'200 extra monsters');
ok(base+extra===460,'460 total monster types');
ok(names.every(n=>n&&n.trim().length>1),'every monster named');
ok(!names.includes('مار ستاره‌ای')||distinct.includes('مارمولک ستاره‌ای'),'star lizard not snake in extra row');
/* battle + atlas + plates + movement share same def path */
ok(distinct.includes("Object.defineProperty(def,'atlas'"),'world/battle/atlas same atlas getter');
ok(distinct.includes('def.name=extraNames[r]'),'extra name bound to distinct cell');
const atlas=fs.readFileSync('assets/monster-atlas-v879.js','utf8');
ok(atlas.includes('types:460'),'atlas panel declares 460');
const danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
ok(danger.length>500000,'danger living monsters present');
ok(idx.includes('perfScale=.85'),'FPS sharp preserved');
ok(danger.includes('grantSkyScroll1237'),'sky scroll preserved');
console.log(fail?fail+' FAILURES':'ALL PASS');
process.exit(fail?1:0);
