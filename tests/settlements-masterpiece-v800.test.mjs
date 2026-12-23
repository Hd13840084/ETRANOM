import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('index.html','utf8'),
 j=fs.readFileSync('assets/settlement-masterpiece-v800.js','utf8');
assert(s.includes('content="2026-12-24-settlements-masterpiece-v800"'));
assert(s.includes("BUILD='2026-12-24-settlements-masterpiece-v800'"));
assert(s.includes('assets/settlement-masterpiece-v800.js?v=800'));
for(const id of['grainfield','rootwood','ironhollow']){
 assert(j.includes(id+'-ground-masterpiece-v800.webp'));
 assert(j.includes(id+'-pieces-masterpiece-v800.webp'));
 for(const f of['ground','pieces']){
  const p='assets/'+id+'-'+f+'-masterpiece-v800.webp';
  assert(fs.statSync(p).size>100000,p)}}
for(const k of['grain-mill','grain-bakery','grain-granary','grain-farmhouse',
 'grain-herbhouse','grain-barn','root-hunters','root-sawmill',
 'root-herbalist','root-carpenter','root-apiary','iron-smelter','iron-mine',
 'iron-stonecutter','iron-cartwright','iron-hall','gate','center'])
 assert(j.includes("'"+k+"'")||j.includes(k+':'),k);
assert(j.includes('separateEntities:true')&&j.includes('flatPhoto:false'));
assert(j.includes('darkAtlas:false')&&j.includes('greyRectangles:false'));
assert(j.includes('richCityV291Applied:false'));
assert(!j.includes('envDepthEntities'));
console.log('settlements-masterpiece-v800 ok');
