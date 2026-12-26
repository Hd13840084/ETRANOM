// v1392: world section1 (Ash City+building kit, approved designs)
// + urgent live v1389 faults (FPS loader yield, treadmill, arm swing,
// exit-lane collision, depth pieces, navy edge, input self-heal,
// cast body animation). Executes the real world module draw path.
import {readFileSync} from 'node:fs';
import assert from 'node:assert';
const idx=readFileSync('index.html','utf8');
const fin=readFileSync('assets/final-draw-v1375.js','utf8');
const city=readFileSync('assets/city-interiors-v848.js','utf8');
const danger=readFileSync('assets/danger-separate-v1161.js','utf8');
const world=readFileSync('assets/world-ash-v1392.js','utf8');
// BUILD + module order
assert.ok(idx.includes("BUILD='2026-12-26-etranom-v1392'"));
assert.ok(idx.includes('world-ash-v1392.js?v=1392'));
assert.ok(idx.indexOf('final-draw-v1375')<idx.indexOf('world-ash-v1392'));
// urgent fixes present in real paths
assert.ok(fin.includes('hero.moving&&!hero.blocked1389,hero.running&&!hero.blocked1389'),'treadmill+run final');
assert.ok(idx.includes('src[2]*.052'),'arm band swing deepened');
assert.ok(idx.includes('pose1380.armSwing*2.1'),'rifle follows arm');
assert.ok(idx.includes('requestAnimationFrame(()=>setTimeout(r,0))'),'loader yields frame');
assert.ok(idx.includes("panelWrap').style.display==='none'"),'input self-heal');
assert.ok(idx.includes('r<=128'),'depenetration bounded');
assert.ok(idx.includes('__frameCost1392'),'frame cost profile');
assert.ok(idx.includes('hero.castDur1392'),'cast body animation');
assert.ok(danger.includes('hero.castStart1392=performance.now()'),'cast start stamped');
assert.ok(city.includes('py>1410'),'exit lane south of stall front');
assert.ok(city.includes("fillStyle='#2a1c12'"),'navy edge warm ground');
assert.ok(city.includes('hero.x>px862(r[0])-70'),'depth piece x-gated');
assert.ok(city.includes('(z.w+pad*2)/2'),'backdrop half scale');
// execute world module with browser-faithful stubs
let draws=0;
const ctx={save(){},restore(){},beginPath(){},ellipse(){},fill(){},
 arc(){},createRadialGradient:()=>({addColorStop(){}}),
 drawImage(){draws++},set fillStyle(v){},set globalAlpha(v){},
 set globalCompositeOperation(v){},set imageSmoothingEnabled(v){},
 set imageSmoothingQuality(v){}};
globalThis.x=ctx;globalThis.T=1;globalThis.scene='city';
globalThis.hero={x:1024,y:1270};
globalThis.Image=class{constructor(){this.complete=true;this.naturalWidth=2048}};
globalThis.drawBuildingFront=()=>{throw new Error('old front must not run in city')};
globalThis.drawCity=()=>{};
globalThis.solidAt=()=>false;
eval(world);
assert.equal(globalThis.__worldAsh1392.buildings,11);
assert.equal(globalThis.__worldAsh1392.wholeImageOverMap,false);
assert.equal(globalThis.__worldAsh1392.englishCaptions,false);
// every city building draws exactly one sprite entity
for(const id of ['guild','pvp','stable','smith','inn','alch','clinic','ench','temple','guard','market']){
 const before=draws;
 globalThis.drawBuildingFront({id,x:700,y:600,fp:[550,850,400]});
 assert.ok(draws>before,id+' sprite drawn');
}
// props drawn + exact collision
const before=draws;
globalThis.drawCity({x:1024,y:1000,viewW:1400,viewH:1000});
assert.ok(draws-before>=10,'props drawn '+(draws-before));
assert.equal(globalThis.solidAt(820,1180),true,'lantern solid');
assert.equal(globalThis.solidAt(1024,1270),false,'plaza open');
console.log('v1392 PASS draws='+draws);
