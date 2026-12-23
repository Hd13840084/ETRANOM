import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const src=fs.readFileSync('assets/single-building-v286.js','utf8');
const code=src.replace(/\/\*[\s\S]*?\*\//g,'');
assert.ok(!/cityPhoto|settlementPhoto|drawPlateView|drawBuildingBase|_drawBuilding/.test(code),
  'v286 must bypass every old double-body path');
assert.equal((code.match(/x\.drawImage\(atlas/g)||[]).length,1,
  'exactly one painted building draw');
assert.equal((code.match(/drawBuildingFallback\(b\)/g)||[]).length,1,
  'exactly one loading body');
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.ok(!idx.includes('?v=287'),'stale script cache version');
assert.match(idx,/single-building-v286\.js\?v=301/);

/* Execute with counting stubs: label draws no body; ready atlas draws
   one sprite and one shadow; loading atlas draws one fallback only. */
let draws=0,shadows=0,fallbacks=0,labels=0,ready=true;
const ctx={save(){},restore(){},beginPath(){},ellipse(){shadows++},
  fill(){},drawImage(){draws++}};
const sandbox={console,window:{},scene:'city',hero:{x:0,y:0},x:ctx,
  CITY_BUILDING_CELL:{guild:0},SETTLE_BUILDING_CELL:{'grain-mill':0},
  SETTLEMENTS:{grainfield:{}},cityBuildingsAtlas:{},settlementBuildingsAtlas:{},
  plateReady:()=>ready,label:()=>labels++,
  cityBuildingBox:b=>({x:b.x-150,y:b.y-236,w:300,h:300,baseY:b.y+64}),
  drawBuilding(){throw Error('old drawBuilding')},
  drawBuildingFront(){throw Error('old drawBuildingFront')},
  drawBuildingFallback(){fallbacks++}};
vm.createContext(sandbox);vm.runInContext(src,sandbox);
const cityB={id:'guild',x:706,y:530,fp:[430,820,260],icon:'x',name:'n',acc:'#fff'};
sandbox.drawBuilding(cityB,true);
assert.equal(labels,1);assert.equal(draws+fallbacks,0,'label entity drew a body');
sandbox.drawBuildingFront(cityB);
assert.equal(draws,1,'city building body count');assert.equal(shadows,1);
assert.equal(fallbacks,0);
sandbox.scene='grainfield';
sandbox.drawBuildingFront({id:'grain-mill',x:600,y:600,fp:[450,750,420]});
assert.equal(draws,2,'settlement building body count');assert.equal(shadows,2);
ready=false;sandbox.scene='city';sandbox.drawBuildingFront(cityB);
assert.equal(fallbacks,1,'loading building must have one fallback body');
assert.equal(draws,2,'fallback and sprite both drew');
sandbox.scene='r1';sandbox.drawBuildingFront(cityB);
assert.equal(draws+fallbacks,3,'unknown scene drew an old photo strip');
assert.equal(sandbox.window.__singleBuilding286.bodiesPerBuilding,1);
console.log('single-building-v286 ok: one body + one contact shadow per building');
