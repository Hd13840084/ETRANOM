import fs from 'node:fs';
import crypto from 'node:crypto';
let pass=0,fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('FAIL',m)}};
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('battle-interior-v1735.js?v=1735'),'module in index');
ok(idx.includes('guild-interior-v1735.js?v=1735'),'guild module v1735');
ok(idx.includes('ash-city-native-v1735.js?v=1735'),'native v1735');
ok(idx.includes('preload-manifest-v1735.json?v=1735'),'manifest v1735');
ok(!idx.includes('1734'),'no v1734 stamp in index');
const mod=fs.readFileSync('assets/battle-interior-v1735.js','utf8');
for(const s of ['Depth Anything V2 Base','SAM2.1','cover1735','living1735','SOLIDS1735','__heroDepth1373=true','talkAcrossCounter'])
  ok(mod.includes(s),'module has '+s);
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1735.json','utf8'));
ok(man.version==='v1735'&&man.count===man.files.length,'manifest version/count');
for(const f of man.files){
  const d=fs.readFileSync(f.u);
  if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h){
    ok(false,'manifest hash '+f.u);break}
}
ok(true,'manifest hashes verified '+man.count);
const plate=fs.readFileSync('assets/interiors/pvp.webp');
ok(plate.length>500000,'battle plate hi-res '+plate.length);
const OBJ=['counter','rankwall','arch','entrance','benchw','balconye','dummyw','dummye','armourw','shelfw'];
for(const n of OBJ){
  const p='assets/interiors/battle-depth-'+n+'.webp';
  ok(fs.existsSync(p)&&fs.statSync(p).size>5000,'occluder '+n);
  ok(man.files.some(f=>f.u===p),'manifest occluder '+n);
}
/* BFS passability, exact solid862 rules + widened visible bodies */
function bfs(SOLIDS,keeper,guest){
  const exit=[704,1668];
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
  const STEP=14,seen=new Set(),q=[[704,1490]];seen.add('704,1490');
  while(q.length){const[x,y]=q.shift();
    for(const[dx,dy]of[[STEP,0],[-STEP,0],[0,STEP],[0,-STEP],[STEP,STEP],[STEP,-STEP],[-STEP,STEP],[-STEP,-STEP]]){
      const nx=x+dx,ny=y+dy,k=nx+','+ny;
      if(seen.has(k)||solid(nx,ny))continue;
      seen.add(k);q.push([nx,ny])}}
  const pts=[...seen].map(k=>k.split(',').map(Number));
  return{solid,reach:(x,y)=>pts.some(([nx,ny])=>Math.hypot(nx-x,ny-y)<60)};
}
const BATTLE=[[.07,.62,.25,.75],[.20,.55,.39,.66],[.60,.40,1,.70],[.15,.42,.30,.60],
 [0,.52,.12,.69],[.39,.45,.51,.56],[.37,.36,.45,.58],[.55,.36,.63,.58],
 [0,.17,.28,.39],[.76,.22,1,.44],[.13,.10,.30,.19],[.70,.10,.87,.19],
 [.19,.15,.35,.29],[.64,.15,.79,.29],[.39,.11,.48,.18],[.52,.11,.61,.18],
 [.33,.30,.40,.37],[.60,.30,.69,.37],[.31,.71,.40,.96],[.60,.71,.69,.96]];
const b=bfs(BATTLE,[282,1081],[957,1302]);
const PTS={'spawn carpet':[704,1490],'carpet stage1':[704,1100],
 'counter front talk':[600,1100],'rank wall front':[800,1250],
 'arch stairs':[704,850],'arch north':[704,700],
 'arena centre':[704,440],'arena west':[450,440],'arena east':[1000,540],
 'dummy front':[380,540],'bench front':[480,700],
 'arena south-east':[1000,620],'exit lane':[704,1640]};
for(const[n,[x,y]]of Object.entries(PTS))ok(b.reach(x,y),'reachable '+n);
for(const[n,[x,y]]of Object.entries({'counter body':[300,1150],'rank wall body':[1150,900],
 'dummy body':[380,400],'bench body':[150,500],'entrance pillar':[500,1450],
 'arch pillar':[580,850]}))ok(b.solid(x,y),'solid '+n);
/* guild widened bodies: no standing on counter/table, board aisle open */
const GUILD=[[.01,.20,.28,.39],[.54,.17,.72,.32],[.72,.10,.88,.36],[.88,0,1,.30],
 [.32,.30,.67,.48],[.01,.40,.30,.64],[.65,.40,.87,.54],[.84,.48,1,.61],
 [.61,.53,.80,.64],[.75,.59,.96,.72],[.64,.70,.84,.83],[.27,.50,.35,.57],
 [.54,.60,.62,.71],[.30,.72,.40,.94],[.60,.72,.70,.94]];
const g=bfs(GUILD,[1225,792],[366,1162]);
for(const[n,[x,y]]of Object.entries({'guild spawn':[704,1490],'board front aisle':[500,950],
 'counter front':[880,850],'table1 front':[970,1180],'map table west':[400,700]}))
  ok(g.reach(x,y),'guild reachable '+n);
for(const[n,[x,y]]of Object.entries({'guild counter west tip':[950,800],
 'guild table1 edge':[900,1000],'guild map table edge':[500,600]}))
  ok(g.solid(x,y),'guild solid '+n);
console.log(pass+'/'+(pass+fail)+' PASS');
if(fail)process.exit(1);
