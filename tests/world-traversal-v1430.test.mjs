import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
const mod=fs.readFileSync('assets/world-traversal-v1430.js','utf8');
assert(idx.includes('etranom-v1430')&&idx.includes('assets/main.js?v=1430'));
assert(idx.includes("main.js?v=1429'")); /* fallback previous main */
assert(idx.includes('world-traversal-v1430.js?v=1430'));
assert(main.includes("BUILD='2026-12-26-etranom-v1430'"));
for(const p of ['assets/animation-frames-v1282.js','assets/animation-frames-v1283.js']){
  const s=fs.readFileSync(p,'utf8');
  assert(s.includes("typeof compPos!=='undefined'&&compPos?(compPos.phase||0):0"),p);
  assert(!s.includes("typeof compPos!=='undefined'?(compPos.phase"),p);
}
assert(idx.includes('animation-frames-v1282.js?v=1430')&&idx.includes('animation-frames-v1283.js?v=1430'));
/* execute the module with stubs: settlement interior props+collision */
let scene='in',curB={id:'grain-mill',settlement:'grainfield'},hero={x:704,y:1400};
globalThis.window=globalThis;globalThis.Image=class{constructor(){this.complete=false}};
globalThis.x={save(){},restore(){},beginPath(){},ellipse(){},fill(){},drawImage(){}};
globalThis.T=0;globalThis.drawInterior=()=>{};globalThis.solidAt=()=>false;
globalThis.drawHero=()=>{};globalThis.drawHeroRing=()=>{};
eval(mod);
const info=globalThis.__worldTraversal1430;
assert.equal(info.settlementInteriors,16);assert.equal(info.propsPerInterior,2);
for(const id of ['grain-mill','root-apiary','iron-cartwright'])
  assert.equal(info.propsFor(id).length,2,id);
assert.equal(solidAt(430,1510),true); /* visible prop body solid */
assert.equal(solidAt(704,1560),false); /* exit lane open */
scene='city';assert.equal(solidAt(430,1510),false);
console.log('world-traversal-v1430 PASS');
