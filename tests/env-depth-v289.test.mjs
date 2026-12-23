import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.ok(!idx.includes('?v=289'),'stale script cache version');
const env=fs.readFileSync('assets/env-props-v235.js','utf8');
assert.match(env,/function envDepthEntities\(cam\)/);
assert.ok(!env.includes('for(const p of props)if(p.y<=hero.y)drawEnvProp(p)'),
  'props still painted around hero');
for(const f of ['city-ground-r10-v249.js','settlement-ground-v250.js',
  'region-ground-v251.js','outside-rich-v223.js']){
  const s=fs.readFileSync('assets/'+f,'utf8');
  assert.match(s,/ents\.push\(\.\.\.envDepthEntities\(cam\)\)/,f+' lacks env entities');
}
/* Execute helper: camera-frame props become y-keyed entities; interiors none. */
const drawn=[];
const sandbox={console,window:{},BUILD:'test',Image:class{},loadPlate:()=>({}),x:{save(){},restore(){}},scene:'city',hero:{x:100,y:100},perfScale:1,
  envPropsAround:(cx,cy,rad)=>[{type:'oak',x:cx+10,y:cy+20,s:1,seed:1},
    {type:'stone',x:cx-30,y:cy-40,s:1,seed:2}],
  drawEnvProp:p=>drawn.push(p.type),drawHero(){},solidAt:()=>false,T:0,plateReady:()=>false,OUT_W:20480,OUT_H:20000,npcState:n=>n,updateCat(){},
  findNear(){},setInterval(){},dist:(a,b,c,d)=>Math.hypot(a-c,b-d),
  hash:()=>.5,SETTLEMENTS:{},sceneInfo:()=>null};
vm.createContext(sandbox);
vm.runInContext(env,sandbox);
const ents=sandbox.envDepthEntities({x:500,y:600,viewW:1200,viewH:800});
assert.ok(ents.length>0&&ents.length<=12,'city density cap broken');
assert.ok(ents.every(e=>Number.isFinite(e.y)&&Number.isFinite(e.x)));
assert.equal(typeof ents[0].f,'function');ents[0].f();
sandbox.scene='in';
assert.equal(sandbox.envDepthEntities({x:0,y:0,viewW:800,viewH:800}).length,0);
assert.equal(sandbox.window.__envDepth289.independentEntities,true);
console.log('env-depth-v289 ok: props are independent depth entities in all outdoor scenes');
