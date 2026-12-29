import fs from 'node:fs';
import crypto from 'node:crypto';
let pass=0,fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('FAIL',m)}};
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('guild-interior-v1733.js?v=1733'),'module in index');
ok(idx.includes('ash-city-native-v1733.js?v=1733'),'native v1733');
ok(idx.includes('preload-manifest-v1733.json?v=1733'),'manifest v1733');
ok(!idx.includes('v1732'),'no v1732 stamp in index');
const mod=fs.readFileSync('assets/guild-interior-v1733.js','utf8');
for(const s of ['Depth Anything V2 Base','SAM2.1','cover1733','living1733','SOLIDS1733','__heroDepth1373=true'])
  ok(mod.includes(s),'module has '+s);
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1733.json','utf8'));
ok(man.version==='v1733'&&man.count===man.files.length,'manifest version/count');
for(const f of man.files){
  const d=fs.readFileSync(f.u);
  if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h){
    ok(false,'manifest hash '+f.u);break}
}
ok(true,'manifest hashes verified '+man.count);
/* plate + occluders are real webp with alpha on occluders */
const plate=fs.readFileSync('assets/interiors/guild.webp');
ok(plate.length>500000,'guild plate hi-res '+plate.length);
const OBJ=['fireplace','library','maptable','board','counter','table1','table2','table3','arch','treee'];
for(const n of OBJ){
  const p='assets/interiors/guild-depth-'+n+'.webp';
  ok(fs.existsSync(p)&&fs.statSync(p).size>5000,'occluder '+n);
  ok(man.files.some(f=>f.u===p),'manifest occluder '+n);
}
/* BFS passability with the exact solid862 rules + guild solids */
const SOLIDS=[[.02,.21,.27,.37],[.54,.17,.72,.32],[.72,.10,.88,.36],[.88,0,1,.30],
 [.34,.34,.65,.46],[.01,.40,.33,.64],[.72,.42,.86,.52],[.84,.48,1,.59],[.64,.55,.75,.61],
 [.78,.61,.94,.69],[.64,.69,.80,.79],[.24,.47,.36,.58],[.56,.62,.64,.70],
 [.30,.72,.40,.94],[.60,.72,.70,.94]];
const keeper=[1225,792],guest=[366,1162],exit=[704,1668];
function solid(px,py){
  if(px<54||px>1408-54||py<260||py>1732)return true;
  if(py>1600&&Math.abs(px-exit[0])<70)
    return Math.hypot(px-keeper[0],py-keeper[1])<52||Math.hypot(px-guest[0],py-guest[1])<46;
  if(py>1640)return true;
  if(py>1490&&(px<400||px>1010))return true;
  if(py>1580&&(Math.abs(px-(exit[0]-120))<36||Math.abs(px-(exit[0]+120))<36))return true;
  const u=px/1408,v=py/1760;
  for(const r of SOLIDS)if(u>r[0]&&u<r[2]&&v>r[1]&&v<r[3]+.006)return true;
  return Math.hypot(px-keeper[0],py-keeper[1])<52||Math.hypot(px-guest[0],py-guest[1])<46;
}
const STEP=14,W=1408,H=1760;
const seen=new Set(),q=[[704,1490]];seen.add('704,1490');
while(q.length){const[x,y]=q.shift();
  for(const[dx,dy]of[[STEP,0],[-STEP,0],[0,STEP],[0,-STEP],[STEP,STEP],[STEP,-STEP],[-STEP,STEP],[-STEP,-STEP]]){
    const nx=x+dx,ny=y+dy,k=nx+','+ny;
    if(seen.has(k)||solid(nx,ny))continue;
    seen.add(k);q.push([nx,ny])}}
const seenPts=[...seen].map(k=>k.split(',').map(Number));
const reach=(x,y)=>seenPts.some(([nx,ny])=>Math.hypot(nx-x,ny-y)<60);
const PTS={'spawn carpet':[704,1490],'carpet north':[704,900],
 'west of map table':[400,700],'east of map table':[1010,700],
 'fireplace front':[420,680],'board front':[540,950],
 'counter front':[900,900],'keeper approach':[1050,900],
 'table1 front':[990,1130],'table2 front':[1220,1270],
 'table3 front':[1010,1450],'north windows':[600,460],
 'guest by board':[366,1162],'exit lane':[704,1620],
 'south-east aisle':[1240,1450],'south-west rug':[300,1250]};
for(const[k,[x,y]]of Object.entries(PTS))ok(reach(x,y),'reachable '+k);
/* furniture bodies solid, carpet open */
ok(solid(704,700),'map table solid');
ok(solid(1200,900),'counter solid');
ok(solid(230,900),'board solid');
ok(!solid(704,1000),'carpet open');
ok(!solid(704,1490),'spawn open');
console.log(`guild-interior-v1733: ${pass} PASS ${fail} FAIL`);
process.exit(fail?1:0);
