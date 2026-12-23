import fs from 'node:fs';
import assert from 'node:assert';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-monster-distinct-unified-v313/);
assert.ok(!idx.includes('?v=312'),'stale v312 cache query');
assert.equal([...idx.matchAll(/assets\/[^"]+\.js\?v=313/g)].length,69);
assert.match(idx,/monster-distinct-unified-v313\.js\?v=313/);

for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js'))){
  const s=fs.readFileSync('assets/'+f,'utf8');
  if(f!=='monster-distinct-unified-v313.js'){
    assert.ok(!s.includes('livingMonsterDef=function'),f+' wrapper returned');
    assert.ok(!/R\d+_EXTRA_NAMES/.test(s),f+' extra names duplicated');
    assert.ok(!/monstersR\d+Distinct/.test(s),f+' eager distinct atlas returned');
  }
}
const fallback=fs.readFileSync('assets/monster-articulated-v260.js','utf8');
assert.ok(fallback.includes('drawMonsterFull=function'),
  'articulated fallback must stay until live confirmation');

const started=[];
const sandbox={
  console,window:{},BUILD:'2026-12-23-monster-distinct-unified-v313',
  Image:class{},
  loadPlate(im,src){im.src=src;started.push(src);return im},
  r1DistinctCell:(zi,slot)=>slot<4?(zi<5?(zi-1)*5+slot:20+slot)
    :slot<8?26+(zi-1)*4+(slot-4):slot===8?(zi<5?(zi-1)*5+4:24):25,
  livingMonsterDef:(r,zi,slot)=>({name:'base',drop:'base-drop',
    region:r,zi,slot,variant:9})
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(
  'assets/monster-distinct-unified-v313.js','utf8'),sandbox);

let def=sandbox.livingMonsterDef(1,5,9);
assert.equal(def.name,'base','boss name changed');
assert.equal(def.distinctCell,25);
assert.equal(def.variant,0);
assert.equal(def.atlas.src,
  'assets/monsters-r1-distinct-v239.webp?v='+sandbox.BUILD);
assert.equal(def.distinctAtlas,def.atlas);

def=sandbox.livingMonsterDef(10,5,7);
assert.equal(def.name,'تایتان تاج');
assert.equal(def.drop,'نشان تایتان تاج');
assert.equal(def.distinctCell,45);
assert.equal(def.atlas.src,
  'assets/monsters-r10-distinct-v249.webp?v='+sandbox.BUILD);

def=sandbox.livingMonsterDef(3,1,4);
assert.equal(def.name,'گراز برفی');
let report=sandbox.window.__monsterDistinctReport();
assert.equal(report.types,460);
assert.equal(report.retainedDistinctAtlases,2);
assert.deepEqual(report.startedRegions,[10,3]);

// Every region/zone/slot still resolves with a unique distinct cell
// inside its region atlas.
for(let r=1;r<=10;r++){
  const cells=new Set();
  for(let zi=1;zi<=5;zi++)
    for(let slot=0;slot<(zi===5?10:9);slot++){
      const d=sandbox.livingMonsterDef(r,zi,slot);
      assert.ok(d&&d.name&&d.drop,`${r}/${zi}/${slot} missing`);
      cells.add(d.distinctCell);
    }
  assert.equal(cells.size,46,`region ${r} distinct cells`);
}
report=sandbox.window.__monsterDistinctReport();
assert.equal(report.retainedDistinctAtlases,2,'distinct cache unbounded');

const info=sandbox.window.__monsterDistinctUnified313;
assert.equal(info.extraNamesPerRegion,20);
assert.equal(info.articulatedFallbackRetained,true);
assert.equal(info.richCityDesignApplied,false);
assert.equal(info.newSql,false);
assert.equal(info.extraButton,false);
console.log('monster-distinct-unified-v313 ok: 460 types, one registry, max-2 atlases');
