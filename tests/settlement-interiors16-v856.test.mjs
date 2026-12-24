import assert from 'node:assert';import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const idx=read('index.html'),j=read('assets/settlement-interiors-v721.js');
assert(idx.includes('2026-12-24-region-pieces-deep-boss-outside-v859'));
assert(idx.includes('settlement-interiors-v721.js?v=858'));
const ids=['grain-mill','grain-bakery','grain-granary','grain-farmhouse','grain-herbhouse','grain-barn','root-hunters','root-sawmill','root-carpenter','root-apiary','root-herbalist','iron-smelter','iron-mine','iron-stonecutter','iron-hall','iron-cartwright'];
const cells=new Set();
for(const id of ids){const m=j.match(new RegExp("'"+id+"':\\['([a-d])',(\\d)\\]"));assert(m,id);cells.add(m[1]+m[2]);}
assert.equal(cells.size,16,'16 unique room cells');
for(const k of ['a','b','c','d']){const b=fs.readFileSync(new URL('../assets/interiors16-v856-'+k+'.js',import.meta.url));assert(b.length>500000);assert(b.toString().includes('data:image/webp;base64,'));}
assert(j.includes('trulyDistinct16v856:true'));
assert(j.includes('if(!plate856)ents.push'));
assert(j.includes('CENTRE16'));
console.log('settlement-interiors16-v856 ok');
