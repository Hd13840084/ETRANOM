import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
lf=fs.readFileSync('assets/live-faults-v318.js','utf8'),mod=fs.readFileSync('assets/sky-fps-combat-v1436.js','utf8');
assert(idx.includes('etranom-v1436'));assert(idx.includes('sky-fps-combat-v1436.js?v=1436'));
assert(idx.includes('live-faults-v318.js?v=1436'));
assert(main.includes("BUILD='2026-12-26-etranom-v1436'"));
assert(main.includes('__fpsNow1373||60)<20?50'));assert(!main.includes('<20?80'));
assert(lf.includes('window.__entered1272||'));
// execute busy(): entered hero => busy (never cb reload mid-play)
const busySrc=lf.match(/const busy=\(\)=>\{[\s\S]*?\n    \};/)[0];
for(const entered of [true,false]){
  const ctx={window:{__entered1272:entered,__moved1228:false},
    document:{activeElement:null,body:{classList:{contains:()=>false}},getElementById:()=>null}};
  vm.createContext(ctx);vm.runInContext(busySrc+';this.__b=busy()',ctx);
  assert.equal(ctx.__b,entered,'entered='+entered);
}
// execute pill module: rect measured once per minute/size, not per tick
let rectCalls=0;const el={style:{},id:'',textContent:'',parentNode:null};
const mini={getBoundingClientRect:()=>{rectCalls++;return{width:150,bottom:200,left:900}}};
const ctx2={console,innerWidth:1200,innerHeight:800,setInterval:()=>0,
  scene:'in',document:{createElement:()=>el,body:{appendChild:e=>{e.parentNode=ctx2.document.body}},getElementById:id=>id==='mini'?mini:null}};
ctx2.window={__entered1272:true};vm.createContext(ctx2);vm.runInContext(mod,ctx2);
const tick=ctx2.window.__skyFpsCombat1436.tick;
tick();tick();tick();
assert(rectCalls<=1,'rectCalls='+rectCalls);
console.log('v1436 PASS rectCalls='+rectCalls);
