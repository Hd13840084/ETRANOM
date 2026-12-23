import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js')))
  new vm.Script(fs.readFileSync('assets/'+f,'utf8'),{filename:f});
const src=fs.readFileSync('assets/no-plate-load-v285.js','utf8');
const code=src.replace(/\/\*[\s\S]*?\*\//g,'');
assert.ok(!/settlementPhoto\(|regionPlate|cityPhoto|drawPlateView/.test(code),
  'v285 must not load or draw a flat scene plate');
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.ok(!idx.includes('?v=287'),'stale script cache version');
assert.ok(!idx.includes('rel="preload" as="image" href="assets/ash-city'),
  'flat city plate still preloaded ahead of drawn atlases');
assert.match(idx,/no-plate-load-v285\.js\?v=301/);

/* Execute the stage with stubs: warming must touch no plate, entrance
   warming still loads the interior, and the schematic minimap must not
   throw in city/settlement/hub/zone/bossroom/outside/interior. */
let interiorWarmed=0;
const ctx2d=new Proxy({},{get:(t,p)=>p in t?t[p]:()=>{},set:(t,p,v)=>(t[p]=v,true)});
const canvas=()=>({width:0,height:0,getContext:()=>ctx2d});
const sandbox={
  console,window:{},document:{createElement:canvas},
  warmQ:[{}],warmSeen:new Set(['x']),warmOn:true,
  warmScene(){throw Error('old warmScene')},
  warmNeighbours(){throw Error('old warmNeighbours')},
  startWarm(){throw Error('old startWarm')},
  warmNear(){throw Error('old warmNear')},
  interiorPhoto(){interiorWarmed++},
  scene:'city',hero:{x:1024,y:1160},
  sceneSize:()=>sandbox.scene==='outside'?{w:20480,h:20000}:{w:2048,h:2027},
  sceneInfo:sc=>{sc=sc||sandbox.scene;let m=/^r(\d+)$/.exec(sc);
    if(m)return{kind:'hub',r:+m[1]};m=/^z(\d+)_(\d+)$/.exec(sc);
    return m?{kind:'zone',r:+m[1],zi:+m[2]}:null},
  sceneName:sc=>sc,placeBuildings:()=>[{x:700,y:500,roof:'#123'}],
  WALL_POLY:[[200,300],[1800,300],[1800,1700],[200,1700]],
  FOUNTAIN:{x:1024,y:970},GATES:[{x:1024,y:340}],
  SETTLEMENTS:{grainfield:{gate:[1024,1780],center:[1024,930],
    buildings:[{x:600,y:600}]}},
  ZONE_GATES:[[430,500],[1618,500],[360,1080],[1688,1080],[1024,320]],
  BOSS_ROOM_POS:{mini:[1024,470],boss:[1024,470]},
  DISTRICTS:Array.from({length:10},(_,i)=>['d'+(i+1),'#345']),
  districtRect:d=>({x:((d-1)%5)*4096,y:Math.floor((d-1)/5)*10000,
    w:4096,h:10000}),
  plotPos:(d,p)=>({x:d*100+p,y:d*200+p}),
  outsidePlots:[{district:1,plot:1},{district:10,plot:100}],
  OUT_W:20480,OUT_H:20000,
  $:()=>({getContext:()=>ctx2d}),drawMini(){throw Error('old drawMini')}
};
vm.createContext(sandbox);
vm.runInContext(src,sandbox);
assert.equal(sandbox.warmQ.length,0);
assert.equal(sandbox.warmSeen.size,0);
assert.equal(sandbox.warmOn,false);
sandbox.warmScene('r1');sandbox.warmNeighbours('z1_1');sandbox.startWarm();
sandbox.warmNear({type:'gate',g:{id:'south'}});
sandbox.warmNear({type:'zoneGate',r:1,zi:1});
assert.equal(interiorWarmed,0,'gate warming loaded something');
sandbox.warmNear({type:'entrance',b:{id:'guild'}});
assert.equal(interiorWarmed,1,'interior warming lost');
for(const sc of['city','grainfield','r1','z1_5','bossroom','outside','in']){
  sandbox.scene=sc;sandbox.drawMini()}
assert.equal(sandbox.window.__noPlateLoad285.warmPlates,false);
console.log('no-plate-load-v285 ok: no flat plate warm/minimap load; schematic minimap all scenes');
