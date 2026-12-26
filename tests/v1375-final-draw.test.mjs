import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8');
const dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
const fin=fs.readFileSync('assets/final-draw-v1375.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1375'));
assert(!idx.includes('?v=1374'));
const mods=[...idx.matchAll(/data-module1241="([^"]+)"/g)].map(m=>m[1]);
assert.equal(mods.length,243);assert(mods.at(-1).startsWith('assets/final-draw-v1375.js'));
for(const m of mods)assert(fs.existsSync(m.split('?')[0]),m);
/* Exact live-v1374 roots removed */
assert(idx.includes('window.__drawDetailedHero1373=drawDetailedHero1372'));
assert(dan.includes('assets/npc-settlement-extras-v1372.webp?v=1375'));
assert(!dan.includes('npc-settlement-extras-v1373.webp'));
assert(dan.includes('v1375 FPS gunner bypass'));
assert(idx.includes('v1375 coat strips deleted'));
assert(dan.includes('v1375 NPC strips deleted'));
assert(idx.includes("drawDetailedHero1372(0,0,scene==='in'?112:104"));
assert(!idx.includes('drawDetailedHero1372(0,0,96'));
assert(ci.includes('L.keeper[1]-118')&&ci.includes('gp.y-118'));
assert(idx.includes('@media(orientation:portrait)')&&idx.includes('#mini canvas{width:76px'));
assert(fs.existsSync('assets/gun-rifle-horizontal-v1375.webp'));
/* Pixel projection: gunner crop alpha body fraction .979, NPC interior 104 */
const heroBodyH=112*.979;assert(heroBodyH>109&&heroBodyH<110);
assert(Math.abs(heroBodyH/104-1.054)<.002);
/* Execute final layer with recording canvas: measure ring/label/minimap */
const calls=[];const ctx=new Proxy({},{get:(o,k)=>k in o?o[k]:(...a)=>calls.push([k,...a]),set:(o,k,v)=>(o[k]=v,true)});
const miniCtx=new Proxy({},{get:(o,k)=>k in o?o[k]:(...a)=>calls.push(['mini:'+k,...a]),set:(o,k,v)=>(o[k]=v,true)});
const sandbox={console,performance,scene:'in',hero:{x:704,y:1200,dir:1,moving:false,phase:0},
 S:{cls:'gunner',lv:3,heroName:'Test'},profileName:'Test',T:1,fa:n=>String(n),x:ctx,
 drawHero:()=>{throw new Error('old hero override reached')},
 drawNpc:()=>true,drawMini:()=>{throw new Error('green-cross chain reached')},
 label:(x,y,t)=>calls.push(['label',x,y,t]),drawHeroRing:()=>{},
 indoorSize:()=>({w:1408,cx:704,keeper:[704,900],guest:[520,1200]}),
 curB:{name:'بازار',npc:'رن'},
 document:{getElementById:()=>({width:300,height:232,getContext:()=>miniCtx})}};
sandbox.window=sandbox;sandbox.globalThis=sandbox;
sandbox.__drawDetailedHero1372=(x,y,H)=>{sandbox.__heroDetailed1372={H,W:110};calls.push(['hero',x,y,H]);return true};
vm.createContext(sandbox);vm.runInContext(fin,sandbox);
sandbox.drawHeroRing();assert.equal(sandbox.drawHero(),true);sandbox.drawMini();
const m=sandbox.__finalDraw1375;
assert.equal(m.hero.path,'final-direct-detailed');assert.equal(m.hero.H,112);
assert(m.hero.ratioToNpc>1.05&&m.hero.ratioToNpc<1.06);
assert.equal(m.ring.cy,1201);assert.equal(m.ring.centreOffsetY,1);
assert.equal(m.label.y,1076);assert.equal(m.label.gap,12);
assert.equal(m.minimap.path,'final-interior-plan');assert.equal(m.minimap.greenCross,false);
assert(m.minimap.player.x>140&&m.minimap.player.x<160);
assert(calls.some(c=>c[0]==='ellipse'&&c[1]===704&&c[2]===1201&&c[3]===46&&c[4]===9));
console.log('v1375 final-draw ok',JSON.stringify(m));
