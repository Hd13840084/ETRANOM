import fs from 'node:fs';
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const R=p=>fs.readFileSync(p,'utf8');
const names=[]; // {name,set}
const add=(name,set=null)=>names.push({name,set});
for(const f of['items/items.json','recipes/recipes.json','materials/materials.json']){
  const arr=JSON.parse(R('content/packs/region_one_master_v2/'+f));
  for(const x of arr)add(x.name);
  ok(arr.length===(f.startsWith('materials')?42:260),f+' count '+arr.length);
}
const idx=R('index.html');
const loot=idx.match(/const REGION_LOOT=\[(.*?)\];/)[1];
for(const m of loot.matchAll(/\['([^']+)','[^']+',\d+\]/g))add(m[1]);
add(idx.match(/\['skin','🦴 ([^']+)',35\]/)[1]);
add(idx.match(/\['pot','🧪 ([^']+)',30\]/)[1]);
for(const m of idx.matchAll(/name:'([^']+)',role:/g))add(m[1]); // companions
const diff=R('assets/difficulty-craft-v218.js');
const rec=diff.match(/const RECIPES=\[([\s\S]*?)\];/)[1];
for(const m of rec.matchAll(/\['([^']+)','[^']+',\d+,/g))add(m[1]);
const gear=JSON.parse(R('assets/region-gear-v868.js').match(/const NAMES868=(\{.*?\});/)[1]);
for(const [k,v] of Object.entries(gear))add(v,'set'+k.split('-')[0]);
const bagGear=JSON.parse(R('assets/bag-detail-v871.js').match(/const NAMES871G=(\{.*?\});/)[1]);
ok(JSON.stringify(bagGear)===JSON.stringify(gear),'bag gear names match forge gear names');
for(const f of['assets/region-elixirs-v870.js','assets/region-banners-v871.js']){
  const arr=JSON.parse(R(f).match(/const NAMES87[01]=(\[.*?\]);/)[1]);
  ok(arr.length===10,f+' 10 names');for(const n of arr)add(n);
}
const mon=JSON.parse(R('assets/monsters-all-v215.js').match(/const MONSTERS_ALL=(\{.*?\});\n/s)[1]);
let drops=0;for(const r of Object.values(mon))for(const z of r)for(const p of z){add(p[1]);drops++}
ok(drops===260,'base named drops 260');
const extra=JSON.parse(R('assets/living-monsters-v227.js').match(/const EXTRA_DROPS1246=(\[.*?\]);/)[1]);
ok(extra.length===200,'extra named drops 200');for(const n of extra)add(n);
const dang=R('assets/danger-separate-v1161.js');
const sky=[...new Set([...dang.matchAll(/loot:'([^']+)'/g)].map(m=>m[1]))];
ok(sky.length===30,'sky loot 30');for(const n of sky)add(n);
const houses=JSON.parse(R('assets/outside-city-v217.js').match(/const HOUSE_TYPES=(\[.*?\]);/s)[1]);
ok(houses.length===20,'houses 20');for(const n of houses)add(n);
const mounts=R('assets/mail-mount-story-v222.js');
for(const m of mounts.matchAll(/:\['[^']+','([^']+)',\d+,/g))add(m[1]);
const tower=R('assets/job-tower-v219.js').match(/const TOWER_ITEMS=\[(.*?)\];/s)[1];
for(const m of tower.matchAll(/\['[^']+','([^']+)','[^']+'\]/g))add(m[1]);
const scroll=R('assets/bag-detail-v871.js').match(/📜 <b>([^<]+)<\/b>/)[1];add(scroll);
// token audit: split on whitespace/punctuation, ZWNJ stays inside a word
const tok=n=>n.split(/[\s،؛:()«»\-–—/]+/).filter(Boolean);
const seen=new Map();let dup=0;const examples=[];
for(const {name,set} of names){
  for(const t of tok(name)){
    const prev=seen.get(t);
    if(prev&&!(set&&prev.set===set)){dup++;if(examples.length<8)examples.push(t+' in '+prev.name+' / '+name)}
    else if(!prev)seen.set(t,{name,set});
  }
}
ok(dup===0,'duplicate word tokens outside set exception = '+dup+(examples.length?' :: '+examples.join(' | '):''));
const full=new Set(names.map(x=>x.name));
ok(full.size===names.length,'all full names distinct '+full.size+'/'+names.length);
ok(names.length>=1100,'audited names >=1100: '+names.length);
ok(idx.includes("BUILD='2026-12-25-etranom-v1246'"),'BUILD v1246');
ok((idx.match(/\?v=1246/g)||[]).length===142,'all 142 assets ?v=1246');
ok(R('assets/outside-city-v996.js').includes('__legacy1246'),'legacy migration present');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
