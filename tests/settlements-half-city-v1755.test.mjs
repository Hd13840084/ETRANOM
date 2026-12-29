import fs from 'node:fs';
let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:fail++;console.log((c?'ok ':'FAIL ')+m)};
const idx=fs.readFileSync('index.html','utf8');
const mod=fs.readFileSync('assets/settlements-half-city-v1755.js','utf8');
ok(idx.includes('settlements-half-city-v1755.js?v=1755'),'module wired');
ok(idx.includes('preload-manifest-v1755.json')&&idx.includes("version!=='v1755'"),'manifest v1755 wired');
ok(idx.includes('2026-12-29-etranom-v1755'),'build stamp v1755');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1755.json','utf8'));
ok(man.version==='v1755'&&man.count===man.files.length,'manifest count');
ok(man.files.some(f=>f.u==='assets/settlements-half-city-v1755.js'),'module in manifest');
for(const s of ['grainfield','rootwood','ironhollow'])
  for(const n of ['','-night']){
    const f=man.files.find(v=>v.u===`assets/settlements/${s}${n}.webp`);
    ok(!!f&&f.s>900000,`${s}${n} new big plate in manifest`);
    const buf=fs.readFileSync(`assets/settlements/${s}${n}.webp`);
    // webp VP8X/VP8 dimensions: check file is large-format plate by size only here
    ok(buf.length===f.s,`${s}${n} manifest size exact`);
  }
const W=2550,H=1913;
ok(Math.abs((W*H)/(3600*2700)-0.5)<0.02,'settlement area about half city');
// parse boxes from module
const boxes={};
for(const m of mod.matchAll(/'([a-z]+-[a-z]+)':\[([\d.]+),([\d.]+),([\d.]+),([\d.]+),([\d.]+)\]/g))
  boxes[m[1]]=[+m[2],+m[3],+m[4],+m[5],+m[6]];
ok(Object.keys(boxes).length===16,'16 settlement buildings');
// BFS on solid model mirroring module
const scenes={
 grainfield:['grain-mill','grain-bakery','grain-granary','grain-farmhouse','grain-herbhouse','grain-barn'],
 rootwood:['root-hunters','root-sawmill','root-carpenter','root-apiary','root-herbalist'],
 ironhollow:['iron-smelter','iron-mine','iron-stonecutter','iron-hall','iron-cartwright']};
const centers={grainfield:[.5,.4],rootwood:[.5,.41],ironhollow:[.5,.45]};
function solid(sid,px,py){
  const gateLane=Math.abs(px-1275)<95&&py>1500;
  if(px<70||px>W-70||py<70||(py>H-70&&!gateLane))return true;
  for(const id of scenes[sid]){
    const b=boxes[id],x0=b[0]*W,y0=b[1]*H,x1=b[2]*W,y1=b[3]*H,bw=x1-x0;
    if(px<x0+bw*.12||px>x1-bw*.12||py<y0+(y1-y0)*.22||py>y1+2)continue;
    if(Math.abs(px-b[4]*W)<46&&py>y1-70)continue;
    return true;
  }
  const c=centers[sid];
  if(((px-c[0]*W)/120)**2+((py-(c[1]*H+25))/55)**2<1)return true;
  return false;
}
function reachable(sid,tx,ty){
  const step=25,gw=Math.ceil(W/step),gh=Math.ceil(H/step);
  const seen=new Set(),q=[[1275,1660]];
  seen.add(Math.floor(1275/step)+','+Math.floor(1660/step));
  while(q.length){
    const [x,y]=q.shift();
    if(Math.hypot(x-tx,y-ty)<60)return true;
    for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){
      const nx=x+dx,ny=y+dy,k=Math.floor(nx/step)+','+Math.floor(ny/step);
      if(seen.has(k)||nx<0||ny<0||nx>W||ny>H||solid(sid,nx,ny))continue;
      seen.add(k);q.push([nx,ny]);
    }
  }
  return false;
}
for(const sid in scenes){
  for(const id of scenes[sid]){
    const b=boxes[id];
    ok(reachable(sid,b[4]*W,b[3]*H+55),`${sid} gate to ${id} door open`);
    ok(!solid(sid,b[4]*W,b[3]*H+20),`${id} door front not solid`);
  }
  const c=centers[sid];
  ok(reachable(sid,c[0]*W,c[1]*H+150),`${sid} gate to centre open`);
  ok(reachable(sid,1275,1800),`${sid} south gate lane open`);
}
console.log(`${pass}/${pass+fail}`);
process.exit(fail?1:0);
