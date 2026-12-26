import assert from 'node:assert';import fs from 'node:fs';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),fin=fs.readFileSync('assets/final-draw-v1375.js','utf8'),
dan=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(idx.includes('2026-12-26-etranom-v1378'));assert(!idx.includes('?v=1377'));
assert(fin.includes('index-final-screen-sole'));assert(!fin.includes('prevLabel(hero.x'));
assert(idx.includes('gunner?W*1.10:W'));assert(idx.includes('gw=W*.98'));
assert(dan.includes("role==='guest'?110:104"));
assert(ci.includes('Darya plate name only'));assert(!ci.includes("guestOf721(b).name+' — '"));
const calls=[];const ctx=new Proxy({},{get:(o,k)=>k in o?o[k]:(...a)=>calls.push([k,...a]),set:(o,k,v)=>(o[k]=v,true)});
const sandbox={console,performance,scene:'in',hero:{x:704,y:1200,dir:1,moving:false,phase:0},
 S:{cls:'gunner',lv:3,heroName:'Test'},profileName:'Test',T:1,fa:String,x:ctx,
 drawHero:()=>true,drawNpc:()=>true,drawMini:()=>true,
 label:()=>calls.push(['label']),drawHeroRing:()=>{},
 indoorSize:()=>({w:1408,cx:704,keeper:[704,900],guest:[520,1200]}),curB:{name:'بازار',npc:'رن'},
 document:{getElementById:()=>({width:300,height:232,getContext:()=>ctx})}};
sandbox.window=sandbox;sandbox.globalThis=sandbox;
sandbox.__drawDetailedHero1372=(x,y,H)=>{sandbox.__heroDetailed1372={H,W:121};return true};
vm.createContext(sandbox);vm.runInContext(fin,sandbox);
sandbox.drawHeroRing();sandbox.drawHero();
assert.equal(calls.filter(c=>c[0]==='label').length,0,'final layer must not double-label');
assert.equal(sandbox.__finalDraw1375.ring.cy,1199);
assert.equal(sandbox.__finalDraw1375.ring.ry,7);
console.log('v1378 label/ring/scale ok');
