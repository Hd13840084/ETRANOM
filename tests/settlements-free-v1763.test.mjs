import fs from 'node:fs';
import assert from 'node:assert';
const src=fs.readFileSync('assets/settlements-free-v1763.js','utf8');
const half=fs.readFileSync('assets/settlements-half-city-v1755.js','utf8');
const index=fs.readFileSync('index.html','utf8');
let pass=0; const ok=(c,m)=>{assert(c,m);pass++};
// stubs
globalThis.window=globalThis;
globalThis.scene='grainfield';
globalThis.SETTLEMENTS={grainfield:{center:[1275,766,110]},rootwood:{center:[1275,784,110]},ironhollow:{center:[1275,861,110]}};
const BOX={grainfield:{'grain-mill':[.245,.030,.365,.270,.325],'grain-bakery':[.430,.035,.575,.225,.485],'grain-granary':[.645,.060,.790,.270,.695],'grain-farmhouse':[.035,.270,.175,.470,.145],'grain-herbhouse':[.145,.520,.315,.750,.255],'grain-barn':[.630,.480,.845,.710,.665]},
rootwood:{'root-hunters':[.155,.040,.340,.300,.285],'root-sawmill':[.615,.050,.865,.270,.765],'root-carpenter':[.020,.270,.205,.500,.145],'root-apiary':[.155,.560,.335,.840,.285],'root-herbalist':[.675,.500,.885,.740,.725]},
ironhollow:{'iron-smelter':[.155,.045,.375,.300,.305],'iron-mine':[.645,.070,.865,.300,.745],'iron-stonecutter':[.030,.300,.225,.550,.165],'iron-hall':[.125,.570,.375,.850,.305],'iron-cartwright':[.685,.470,.905,.730,.765]}};
let cur=[];
globalThis.placeBuildings=()=>cur;
globalThis.placeNpcs=()=>[];
globalThis.dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
globalThis.entranceX=b=>BOX[scene][b.id][4]*2550;
globalThis.solidAt=()=>true; // prev must not be used in settlements
eval(src);
ok(window.__settlementsFree1763.noInvisibleWall,'flag');
ok(Object.values(window.__settlementsFree1763.footprints).reduce((a,b)=>a+b,0)===16,'16 buildings footprints');
ok(index.includes('settlements-free-v1763.js?v=1763'),'index module');
ok(index.includes('preload-manifest-v1763.json?v=1763'),'index manifest');
ok(fs.readFileSync('assets/main.js','utf8').includes("BUILD='2026-12-29-etranom-v1763'"),'BUILD');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1763.json','utf8'));
ok(man.version==='v1763'&&man.count===man.files.length,'manifest version/count');
ok(man.files.some(f=>f.u==='assets/settlements-free-v1763.js'),'manifest module');
for(const f of man.files) ok(fs.existsSync(f.u),'exists '+f.u);
function bfs(sx,sy,tx,ty){
  const step=18,W=2550,H=1913,seen=new Set(),q=[[sx,sy]];
  const key=(x,y)=>Math.round(x/step)+','+Math.round(y/step);
  seen.add(key(sx,sy));
  while(q.length){const [x,y]=q.shift();
    if(Math.hypot(x-tx,y-ty)<30)return true;
    for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){
      const nx=x+dx,ny=y+dy;
      if(nx<40||ny<40||nx>W-40||ny>H-40)continue;
      const k=key(nx,ny);if(seen.has(k))continue;
      if(solidAt(nx,ny))continue;
      seen.add(k);q.push([nx,ny]);
    }}
  return false;
}
let oldTotal=0,oldFree=0;
for(const sid in BOX){
  scene=sid;
  cur=Object.keys(BOX[sid]).map(id=>({id}));
  const c=SETTLEMENTS[sid].center;
  ok(bfs(1275,1660,c[0],c[1]+130),sid+' spawn->centre');
  ok(bfs(1275,1660,1275,1745),sid+' spawn->gate');
  for(const id in BOX[sid]){
    const bx=BOX[sid][id],x0=bx[0]*2550,y0=bx[1]*1913,x1=bx[2]*2550,y1=bx[3]*1913;
    ok(bfs(1275,1660,bx[4]*2550,y1+40),sid+' '+id+' door reachable');
    ok(!solidAt(bx[4]*2550,y1-10),sid+' '+id+' door corridor free');
    // old invisible rectangle sample: most must now be free
    for(let x=x0+(x1-x0)*.15;x<x1-(x1-x0)*.15;x+=24)
      for(let y=y0+(y1-y0)*.25;y<y1-40;y+=24){oldTotal++;if(!solidAt(x,y))oldFree++;}
  }
}
ok(oldFree/oldTotal>0.82,'old invisible rect mostly free '+(oldFree/oldTotal).toFixed(3));
console.log('settlements-free-v1763',pass+'/'+pass,'oldRectFree',(oldFree/oldTotal).toFixed(3));
