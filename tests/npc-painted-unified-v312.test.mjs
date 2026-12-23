import fs from 'node:fs';
import assert from 'node:assert';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-npc-painted-unified-v312/);
assert.ok(!idx.includes('?v=311'),'stale v311 cache query');
const scripts=[...idx.matchAll(/assets\/[^"]+\.js\?v=312/g)];
assert.equal(scripts.length,68,'68 scripts at v312');
assert.match(idx,/npc-painted-unified-v312\.js\?v=312/);

for(const f of ['painted-npc-r3-v242.js','painted-npc-r4-v243.js',
  'painted-npc-r5-v244.js','painted-npc-r6-v245.js',
  'painted-npc-r7-v246.js','painted-npc-r8-v247.js',
  'painted-npc-r9-v248.js']){
  const s=fs.readFileSync('assets/'+f,'utf8');
  assert.ok(!s.includes('drawNpc=function'),f+' wrapper returned');
  assert.ok(!s.includes('npcPaintedAtlas'),f+' eager atlas returned');
}

const started=[],frames=[],fallbacks=[],labels=[];
const sandbox={
  console,window:{},BUILD:'2026-12-23-npc-painted-unified-v312',
  scene:'city',near:null,hero:{x:0,y:0},T:1,
  S:{quests:{smith:{state:'ready'}}},
  x:{fillText(){}},
  Image:class{},
  loadPlate(im,src){im.src=src;started.push(src);return im},
  plateReady:()=>true,
  drawNpc:n=>fallbacks.push(n.b.id),
  npcState:()=>({x:100,y:200,dir:1,mode:'walk',phase:.5,q:0}),
  drawFrame:(img,idx,x,y,h,dir,a,b,tilt,opt)=>
    frames.push({src:img.src,idx,x,y,h,dir,tilt,opt}),
  dist:()=>999,label:(...a)=>labels.push(a)
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(
  'assets/npc-painted-unified-v312.js','utf8'),sandbox);

const npc=id=>({b:{id,icon:'◆',npc:id,acc:'#fff'},seed:1,t:0});
sandbox.drawNpc(npc('smith'));
assert.deepEqual(started,['assets/npc-painted-v242.webp?v='+sandbox.BUILD]);
assert.equal(frames[0].idx,7,'smith walk frame row0 phase .5');
assert.equal(frames[0].h,128);
assert.deepEqual(frames[0].opt,
  {cols:18,cell:160,phase:.5,moving:true});
assert.equal(fallbacks.length,0);

// Wrong-scene NPC must not start its settlement atlas.
sandbox.drawNpc(npc('grain-bakery'));
assert.equal(started.length,1,'settlement atlas started in city');
assert.deepEqual(fallbacks,['grain-bakery']);

// One scene needs at most three atlases; crossing scenes evicts oldest.
sandbox.scene='grainfield';
sandbox.drawNpc(npc('grain-mill'));
sandbox.drawNpc(npc('grain-bakery'));
sandbox.drawNpc(npc('grain-barn'));
let report=sandbox.window.__npcPaintedReport();
assert.equal(report.npcSheets,26);
assert.equal(report.retainedAtlases,3);
assert.deepEqual(report.startedVersions,[244,245,247]);
sandbox.scene='ironhollow';
sandbox.drawNpc(npc('iron-hall'));
report=sandbox.window.__npcPaintedReport();
assert.equal(report.retainedAtlases,3,'atlas cache unbounded');
assert.deepEqual(report.startedVersions,[245,247,248]);

const info=sandbox.window.__npcPaintedUnified312;
assert.equal(info.framesPerNpc,18);
assert.equal(info.unifiedDispatch,true);
assert.equal(info.richCityDesignApplied,false);
assert.equal(info.newSql,false);
assert.equal(info.extraButton,false);
console.log('npc-painted-unified-v312 ok: 26 NPC, one dispatch, lazy max-3 atlases');
