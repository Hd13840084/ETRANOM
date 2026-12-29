import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('interiors-open-v1740.js?v=1740'),'module in index');
ok(idx.includes('preload-manifest-v1740.json?v=1740'),'manifest v1740');
ok(idx.includes('نسخه v1740'),'badge stamp v1740');
const city=fs.readFileSync('assets/city-interiors-v848.js','utf8');
ok(!city.includes('py>1490&&(px<400'),'invisible bottom bands removed');
ok(!city.includes('arch pillars at the drawn'),'invisible arch pillars removed');
ok(city.includes('prop collision = visible base only'),'props base only');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1740.json','utf8'));
ok(man.version==='v1740'&&man.count===man.files.length,'manifest version/count');
for(const f of man.files){const d=fs.readFileSync(f.u);
 if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h){ok(false,'hash '+f.u);break}}
ok(true,'manifest hashes '+man.count);
// load shrink + all solids from source modules
const mod=fs.readFileSync('assets/interiors-open-v1740.js','utf8');
const shrink=new Function(mod.match(/function shrink1740\(r\)\{[\s\S]*?\n  \}/)[0]+';return shrink1740')();
function solidsOf(file){const s=fs.readFileSync(file,'utf8');const out={};
 for(const m of s.matchAll(/(\w[\w-]*|'[\w-]+'):\{[^}]*?solids:\[(\[[^\]]*\](?:,\[[^\]]*\])*)\]/g))
   out[m[1].replace(/'/g,'')]=eval('['+m[2]+']');
 return out}
let all={};
Object.assign(all,solidsOf('assets/interiors-5-v1739.js'));
Object.assign(all,solidsOf('assets/interiors-remaining-v1739.js'));
// guild + battle arrays
for(const [id,file] of [['guild','assets/guild-interior-v1739.js'],['pvp','assets/battle-interior-v1739.js']]){
 const s=fs.readFileSync(file,'utf8');
 const arr=s.match(/SOLIDS\d+=\[([\s\S]*?)\];/)[1].replace(/\/\*[\s\S]*?\*\//g,'');
 all[id]=eval('['+arr.replace(/,\s*$/,'')+']');
}
const ids=Object.keys(all);
ok(ids.length>=27,'buildings covered '+ids.length+' '+ids.join(','));
for(const id of ids){
 const solids=all[id].map(shrink);
 // area shrunk a lot vs whole bbox
 const before=all[id].reduce((a,r)=>a+(r[2]-r[0])*(r[3]-r[1]),0);
 const after=solids.reduce((a,r)=>a+(r[2]-r[0])*(r[3]-r[1]),0);
 ok(after<before*0.35,id+' invisible area removed '+Math.round(after/before*100)+'% left');
 // BFS from exit lane centre-south to north/centre/east/west open floor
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
 ok(seen.size>3500,id+' open floor nodes '+seen.size);
 ok(reach(704,900,140),id+' centre reachable');
 ok(reach(704,420,160),id+' north reachable');
 ok(reach(220,1100,160),id+' west reachable');
 ok(reach(1180,1100,160),id+' east reachable');
}
console.log(pass+'/'+(pass+fail)+' PASS');if(fail)process.exit(1);
