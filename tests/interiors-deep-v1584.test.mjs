import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync('assets/interiors-deep-v1584.js','utf8');
const ids=['guild','pvp','stable','smith','inn','alch','clinic','ench','temple','guard','market','grain-mill','grain-bakery','grain-granary','grain-farmhouse','grain-herbhouse','grain-barn','root-hunters','root-sawmill','root-carpenter','root-apiary','root-herbalist','iron-smelter','iron-mine','iron-stonecutter','iron-hall','iron-cartwright'];
assert.equal(ids.length,27);
for(const id of ids){assert(s.includes(id),id);assert(fs.existsSync(`assets/interiors/${id}.webp`),id)}
assert(s.includes('sharpRealLight:true')&&s.includes('collisionKept:true'));
assert(fs.readFileSync('index.html','utf8').includes('interiors-deep-v1584.js?v=1584'));
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1584.json','utf8'));
assert.equal(man.version,'v1584');assert(man.files.some(f=>f.u==='assets/interiors-deep-v1584.js'));
console.log('interiors-deep-v1584 PASS 27/27');
