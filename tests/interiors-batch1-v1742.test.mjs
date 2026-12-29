import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('preload-manifest-v1742.json?v=1742'),'manifest v1742 in index');
ok(idx.includes('نسخه v1742'),'badge v1742');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1742.json','utf8'));
ok(man.version==='v1742'&&man.count===man.files.length,'manifest version/count '+man.count);
for(const f of man.files){const d=fs.readFileSync(f.u);
 if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h){ok(false,'hash '+f.u);break}}
ok(true,'manifest hashes');
const mod=fs.readFileSync('assets/interiors-redesign-v1741.js','utf8');
const cfg=JSON.parse(mod.match(/const CFG1741=(\{.*?\});\n  const imgs/s)[1]);
ok(Object.keys(cfg).length===27,'27 buildings');
const batch1=['guild','pvp','stable','smith','inn'];
for(const id of batch1){
 const c=cfg[id];
 ok(c.obj.length>=8,id+' detailed occluders '+c.obj.length);
 for(const o of c.obj)ok(fs.existsSync(`assets/interiors/${id}-depth-v1742-${o[0]}.webp`),id+' '+o[0]);
 ok(fs.existsSync(`assets/interiors/${id}.webp`),id+' plate');
 const solid=(px,py)=>{if(px<54||px>1354||py<260||py>1732)return true;
  const u=px/1408,v=py/1760;
  return c.solids.some(r=>u>r[0]&&u<r[2]&&v>r[1]&&v<r[3]+.006)};
 const STEP=16,start=[c.exit,1616],seen=new Set([start.join(',')]),q=[start];
 while(q.length){const[x,y]=q.shift();
  for(const[dx,dy]of[[STEP,0],[-STEP,0],[0,STEP],[0,-STEP],[STEP,STEP],[STEP,-STEP],[-STEP,STEP],[-STEP,-STEP]]){
   const nx=x+dx,ny=y+dy,k=nx+','+ny;
   if(seen.has(k)||solid(nx,ny))continue;seen.add(k);q.push([nx,ny])}}
 const pts=[...seen].map(k=>k.split(',').map(Number));
 const reach=(x,y,r=100)=>pts.some(([nx,ny])=>Math.hypot(nx-x,ny-y)<r);
 const talkSpot=[(c.talk[0]+c.talk[1])/2,(c.talk[2]+c.talk[3])/2];
 ok(reach(talkSpot[0],talkSpot[1],110),id+' talk spot reachable');
 ok(Math.hypot(talkSpot[0]-c.keeper[0],talkSpot[1]-c.keeper[1])<c.talk[4]+120,id+' keeper talk distance');
 ok(reach(c.guest[0],c.guest[1],110),id+' guest reachable');
 ok(reach(704,900,130),id+' centre reachable');
 ok(reach(704,420,160),id+' north reachable');
}
console.log(pass+'/'+(pass+fail)+' PASS');if(fail)process.exit(1);
