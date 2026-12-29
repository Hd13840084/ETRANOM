import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('interiors-redesign-v1741.js?v=1741'),'module in index');
ok(!idx.includes('guild-interior-v1739.js'),'old guild module removed');
ok(!idx.includes('interiors-remaining-v1739.js'),'old remaining module removed');
ok(idx.includes('preload-manifest-v1741.json?v=1741'),'manifest v1741');
ok(idx.includes('نسخه v1741'),'badge stamp v1741');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1741.json','utf8'));
ok(man.version==='v1741'&&man.count===man.files.length,'manifest version/count');
for(const f of man.files){const d=fs.readFileSync(f.u);
 if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h){ok(false,'hash '+f.u);break}}
ok(true,'manifest hashes '+man.count);
const mod=fs.readFileSync('assets/interiors-redesign-v1741.js','utf8');
const cfg=JSON.parse(mod.match(/const CFG1741=(\{.*?\});\n  const imgs/s)[1]);
const ids=Object.keys(cfg);
ok(ids.length===27,'27 buildings '+ids.length);
for(const id of ids){
 const c=cfg[id];
 ok(c.obj.length===4,id+' 4 occluders');
 for(const o of c.obj)ok(fs.existsSync(`assets/interiors/${id}-depth-v1741-${o[0]}.webp`),id+' '+o[0]+' file');
 ok(fs.existsSync(`assets/interiors/${id}.webp`),id+' plate');
 // keeper east behind counter, talk floor west of counter, aisle open
 ok(c.keeper[0]>1100&&c.talk[1]<=1010,id+' counter accessible keeper/talk');
 const solids=c.solids;
 ok(solids.every(r=>r[2]<=0.30||r[0]>=0.70||r[3]<=0.30),id+' no solid in central aisle');
 const solid=(px,py)=>{if(px<54||px>1354||py<260||py>1732)return true;
   if(py>1640&&Math.abs(px-704)>=70)return true;
   const u=px/1408,v=py/1760;
   return solids.some(r=>u>r[0]&&u<r[2]&&v>r[1]&&v<r[3]+.006)};
 const STEP=16,seen=new Set(['704,1616']),q=[[704,1616]];
 while(q.length){const[x,y]=q.shift();
  for(const[dx,dy]of[[STEP,0],[-STEP,0],[0,STEP],[0,-STEP],[STEP,STEP],[STEP,-STEP],[-STEP,STEP],[-STEP,-STEP]]){
   const nx=x+dx,ny=y+dy,k=nx+','+ny;
   if(seen.has(k)||solid(nx,ny))continue;seen.add(k);q.push([nx,ny])}}
 const pts=[...seen].map(k=>k.split(',').map(Number));
 const reach=(x,y,r=90)=>pts.some(([nx,ny])=>Math.hypot(nx-x,ny-y)<r);
 ok(reach(704,900,100),id+' centre reachable');
 ok(reach(704,420,120),id+' north reachable');
 ok(reach(880,1200,80),id+' talk spot reachable');
 ok(reach(500,980,80),id+' guest reachable');
}
console.log(pass+'/'+(pass+fail)+' PASS');if(fail)process.exit(1);
