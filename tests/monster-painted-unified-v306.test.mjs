import fs from 'node:fs';
import assert from 'node:assert';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
const js=fs.readFileSync('assets/monster-painted-unified-v306.js','utf8');
assert.match(idx,/2026-12-23-battle-sprite-row-v307/);
assert.equal((idx.match(/monster-painted-unified-v306\.js\?v=307/g)||[]).length,1);
for(const old of ['monster-painted-r1-v263','monster-painted-r2-v267',
  'monster-painted-r3-v272','monster-painted-r4-v273','monster-painted-r5-v275',
  'monster-painted-r6-v276','monster-painted-r7-v278','monster-painted-r9-v281',
  'monster-painted-r10-v282'])
  assert.ok(!idx.includes(old+'.js'),old+' wrapper still loaded');
assert.ok(js.includes('richCityDesignApplied:false'));
assert.ok(js.includes('articulatedFallbackRetained:true'));

const loaded=[];
let ready=false;
const draws=[];
const sandbox={
  window:{__monsterPainted:{handPaintedSheets:0,articulatedBodies:460}},
  BUILD:'2026-12-23-battle-sprite-row-v307',
  T:0,
  Image:class {},
  loadPlate:(img,url)=>{loaded.push(url);return {url};},
  plateReady:()=>ready,
  drawMonsterFull:()=> 'fallback',
  x:{save(){},restore(){},translate(){},scale(){},beginPath(){},ellipse(){},
     fill(){},drawImage(...args){draws.push(args);}}
};
vm.createContext(sandbox);
vm.runInContext(js,sandbox);
assert.equal(sandbox.window.__monsterPainted.handPaintedSheets,460);
assert.equal(sandbox.drawMonsterFull(
  {region:1,zi:5,slot:4},0,0,100,1,0,'idle',0),'fallback');
assert.match(loaded[0],/monsters-r1z5-painted-v263\.webp/);

ready=true;
assert.equal(sandbox.drawMonsterFull(
  {region:1,zi:5,slot:4},0,0,100,1,0,'idle',0),true);
assert.equal(draws.at(-1)[1],10*192); // idle frame
assert.equal(draws.at(-1)[2],5*192);  // zone-5 remapped boss row

for(const [region,zi] of [[2,1],[3,1],[4,1]])
  sandbox.drawMonsterFull({region,zi,slot:0},0,0,100,1,0,'idle',0);
assert.equal(sandbox.window.__monsterPaintedInfo().retainedZoneAtlases,2);
assert.equal(sandbox.window.__monsterPaintedInfo().maxRetainedZoneAtlases,2);
assert.equal(sandbox.window.__monsterPaintedUnified306.types,460);
console.log('monster-painted-unified-v306 ok: one dispatch, bounded atlas cache');
