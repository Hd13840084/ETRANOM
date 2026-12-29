import fs from 'node:fs';import crypto from 'node:crypto';import {execFileSync} from 'node:child_process';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const IDS=['guild','pvp','stable','smith','inn','alch','clinic','ench','temple','guard','market','grain-mill','grain-bakery','grain-granary','grain-farmhouse','grain-herbhouse','grain-barn','root-hunters','root-sawmill','root-carpenter','root-apiary','root-herbalist','iron-smelter','iron-mine','iron-stonecutter','iron-hall','iron-cartwright'];
const index=fs.readFileSync('index.html','utf8');
ok(index.includes('2026-12-29-etranom-v1748')&&index.includes('نسخه v1748'),'v1748 stamps');
ok(index.includes('preload-manifest-v1748.json')&&index.includes("version!=='v1748'"),'manifest v1748 wired');
ok(!index.includes('interiors-redesign-v1741'),'redesign module gone from index');
ok(!fs.existsSync('assets/interiors-redesign-v1741.js'),'redesign module file deleted');
// every interior plate byte-exact old (pre-redesign c40a6b5b v1740)
for(const id of IDS){
  const old=execFileSync('git',['show',`c40a6b5b:assets/interiors/${id}.webp`],{maxBuffer:1<<24});
  const cur=fs.readFileSync(`assets/interiors/${id}.webp`);
  ok(old.equals(cur),id+' exact old plate');
}
const plates=fs.readdirSync('assets/interiors').filter(f=>f.endsWith('.webp'));
ok(plates.length===27,'27 interior photos ('+plates.length+')');
ok(!plates.some(f=>f.includes('-depth-')),'no interior depth files');
// old logic restored, photo only no depth
for(const m of ['guild-interior-v1739','battle-interior-v1739','interiors-5-v1739','interiors-remaining-v1739','interiors-open-v1740']){
  ok(fs.existsSync(`assets/${m}.js`),m+' exists');
  ok(index.includes(`assets/${m}.js?v=1748`),m+' wired v1748');
  const src=fs.readFileSync(`assets/${m}.js`,'utf8');
  ok(!src.includes('-depth-'),m+' no depth load');
  if(m!=='interiors-open-v1740')ok(src.includes('photoOnly:true')&&src.includes('depthTaken:false'),m+' photoOnly');
}
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1748.json','utf8'));
ok(man.version==='v1748'&&man.count===man.files.length,'manifest version/count');
ok(!man.files.some(e=>e.u.includes('-depth-')&&e.u.startsWith('assets/interiors/')),'manifest no interior depth');
ok(man.files.filter(e=>e.u.startsWith('assets/interiors/')).length===27,'manifest 27 interior photos');
ok(!man.files.some(e=>e.u.includes('interiors-redesign')),'manifest no redesign module');
let bad=0;for(const e of man.files){const d=fs.readFileSync(e.u);
  if(d.length!==e.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==e.h)bad++}
ok(bad===0,'manifest hashes all match ('+bad+' bad)');
ok(man.totalBytes===man.files.reduce((a,e)=>a+e.s,0),'manifest totalBytes');
console.log(`interiors-old-exact-photo-v1748 ${pass}/${pass+fail} PASS`);
process.exit(fail?1:0);
