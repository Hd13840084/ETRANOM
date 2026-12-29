import fs from 'node:fs';
import assert from 'node:assert';
import crypto from 'node:crypto';
const src=fs.readFileSync('assets/settlements-free-v1765.js','utf8');
const half=fs.readFileSync('assets/settlements-half-city-v1755.js','utf8');
const native=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const index=fs.readFileSync('index.html','utf8');
let pass=0; const ok=(c,m)=>{assert(c,m);pass++};
ok(!half.includes('bw*.12'),'old rectangle building collision deleted');
ok(main.includes("scene==='grainfield'||scene==='rootwood'||scene==='ironhollow')return solidAt(px,py)||solidAt(px-6,py)"),'narrow footprint probes settlements');
ok(main.includes('x1=2510;y1=1873'),'full settlement path bounds, east not cut');
ok(native.includes('south:[1625,1285]'),'Grainfield gate exact place');
ok(!native.includes('1328,1232'),'old gate-on-wall point deleted');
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
globalThis.solidAt=()=>true;
eval(src);
const F=window.__settlementsFree1765;
ok(F.oldInvisibleWallsDeleted&&F.everythingFree&&F.passable&&F.noInvisibleWall,'flags');
ok(F.band===18&&F.edge===24,'exact base band/edge');
function bfs(sx,sy,tx,ty){const step=18,seen=new Set(),q=[[sx,sy]];
  const key=(x,y)=>Math.round(x/step)+','+Math.round(y/step);seen.add(key(sx,sy));
  while(q.length){const [x,y]=q.shift();
    if(Math.hypot(x-tx,y-ty)<34)return true;
    for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){
      const nx=x+dx,ny=y+dy;if(nx<30||ny<30||nx>2520||ny>1900)continue;
      const k=key(nx,ny);if(seen.has(k)||solidAt(nx,ny))continue;
      seen.add(k);q.push([nx,ny]);}}
  return false;}
for(const sid of Object.keys(BOX)){
  scene=sid;cur=Object.keys(BOX[sid]).map(id=>({id}));
  const c=SETTLEMENTS[sid].center;
  ok(bfs(1275,1660,c[0],c[1]+150),sid+' spawn->centre');
  ok(bfs(1275,1660,1275,1860),sid+' spawn->south gate out');
  ok(bfs(1275,1660,2400,300),sid+' spawn->far east (old 1968 cut gone)');
  ok(bfs(1275,1660,150,200),sid+' spawn->far northwest');
  for(const id of Object.keys(BOX[sid])){
    const bx=BOX[sid][id];
    ok(bfs(1275,1660,bx[4]*2550,bx[3]*1913+60),sid+' spawn->door '+id);
  }
  // free fraction of whole map
  let free=0,tot=0;
  for(let y=60;y<1880;y+=24)for(let x=60;x<2500;x+=24){tot++;if(!solidAt(x,y))free++;}
  ok(free/tot>0.93,sid+' map >93% free '+(free/tot).toFixed(3));
}
ok(index.includes('settlements-free-v1765.js?v=1765'),'index module');
ok(index.includes('preload-manifest-v1765.json?v=1765'),'index manifest');
ok(main.includes("BUILD='2026-12-29-etranom-v1765'"),'BUILD');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1765.json','utf8'));
ok(man.version==='v1765'&&man.count===man.files.length,'manifest version/count');
for(const f of man.files){const b=fs.readFileSync(f.u);
  ok(b.length===f.s&&crypto.createHash('sha256').update(b).digest('hex').slice(0,16)===f.h,'hash '+f.u);}
console.log(`settlements-free-v1765 ${pass}/${pass} PASS manifest ${man.count}`);
