import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const mod=fs.readFileSync('assets/world-settlement-buildings-v1445.js','utf8');
const index=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
// settlement building ids from real main data
const ids=[...main.matchAll(/id:'((?:grain|root|iron)-[a-z]+)'/g)].map(m=>m[1]);
assert.equal(ids.length,16,'16 settlement buildings '+ids.length);
let draws=[],prevCalls=0;
const ctx={console,T:1,scene:'grainfield',hero:{x:0,y:0},
 Image:class{constructor(){this.complete=true;this.naturalWidth=1901}},
 document:{createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){}})})},
 x:{save(){},restore(){},beginPath(){},ellipse(){},fill(){},drawImage(...a){draws.push(a)},globalAlpha:1},
 drawBuildingFront:()=>{prevCalls++}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(mod,ctx);
const api=ctx.__worldSettlementBuildings1445;assert(api);
assert.equal(api.buildings,16);
// every real settlement building has a kit sprite, roles vary
const sprites=ids.map(id=>api.spriteFor({id}));
assert(sprites.every(Boolean),'all mapped '+sprites);
assert(new Set(sprites).size>=7,'role variety '+new Set(sprites).size);
// draw: shadow ellipse + sprite blit, opaque in front
const b={id:'grain-mill',x:647,y:668,fp:[360,820,180]};
ctx.hero={x:647,y:900};draws=[];
ctx.drawBuildingFront(b,null,2048,2027);
assert.equal(draws.length,2,'glow+sprite or sprite draws '+draws.length);
assert.equal(prevCalls,0,'settlement does not fall back to plate slice');
// hero behind building: faded alpha during blit
let alphas=[];ctx.x.drawImage=function(){alphas.push(ctx.x.globalAlpha)};
ctx.hero={x:647,y:600};ctx.drawBuildingFront(b,null,2048,2027);
assert(alphas.includes(.42),'hero-behind fade '+alphas);
// city scene untouched: previous front (city kit) still owns it
ctx.scene='city';ctx.drawBuildingFront(b,null,2048,2027);
assert.equal(prevCalls,1,'city path preserved');
// unknown building falls back, never blank
ctx.scene='rootwood';ctx.drawBuildingFront({id:'nope',x:0,y:0,fp:[0,10,0]},null,1,1);
assert.equal(prevCalls,2,'unknown fallback');
// footprint collision in main matches visible body, entrance south open
assert(main.includes("if(px>f[0]-r&&px<f[1]+r&&py>f[2]&&py<b.y-6)return true"));
assert(index.includes('etranom-v1445')&&index.includes('world-settlement-buildings-v1445.js?v=1445'));
console.log('world-settlement-buildings-v1445 PASS buildings',ids.length,'sprites',new Set(sprites).size);
