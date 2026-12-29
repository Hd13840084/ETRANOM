import fs from 'node:fs';
import crypto from 'node:crypto';
let pass=0,fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('FAIL',m)}};
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('battle-interior-v1737.js?v=1737'),'module in index');
ok(idx.includes('guild-interior-v1737.js?v=1737'),'guild module v1737');
ok(idx.includes('ash-city-native-v1737.js?v=1737'),'native v1737');
ok(idx.includes('preload-manifest-v1737.json?v=1737'),'manifest v1737');
ok(!idx.includes('1736'),'no v1736 stamp in index');
const mod=fs.readFileSync('assets/battle-interior-v1737.js','utf8');
for(const s of ['Depth Anything V2 Base','SAM2.1','cover1737','living1737','SOLIDS1737','__heroDepth1373=true','talkAcrossCounter','noPaintedPeople:true','wideArchChannel:true','counterFrontNoCover:true','talkOnlyAtCounter:true'])
  ok(mod.includes(s),'module has '+s);
/* Eron live faults: arch channel must be wide, notice board off stairs */
ok(mod.includes('[.30,.47,.40,.55]'),'notice board solid west of stairs');
ok(mod.includes('[.37,.36,.41,.58]')&&mod.includes('[.59,.36,.63,.58]'),'arch pillars narrow, stairs .41-.59 open');
ok(!mod.includes('[.39,.45,.51,.56]'),'old stairs-sealing notice solid gone');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1737.json','utf8'));
ok(man.version==='v1737'&&man.count===man.files.length,'manifest version/count');
for(const f of man.files){
  const d=fs.readFileSync(f.u);
  if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h){
    ok(false,'manifest hash '+f.u);break}
}
ok(true,'manifest hashes verified '+man.count);
const plate=fs.readFileSync('assets/interiors/pvp.webp');
ok(plate.length>500000,'battle plate hi-res no-people '+plate.length);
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
  return{solid,reach:(x,y)=>pts.some(([nx,ny])=>Math.hypot(nx-x,ny-y)<60),
    channel:(y)=>{let w=0,best=0;for(let x=54;x<1354;x+=7){if(!solid(x,y)){w+=7;best=Math.max(best,w)}else w=0}return best}};
}
const BATTLE=[[.07,.62,.25,.75],[.20,.55,.39,.66],[.60,.40,1,.70],[.15,.42,.30,.60],
 [0,.52,.12,.69],[.30,.47,.40,.55],[.37,.36,.41,.58],[.59,.36,.63,.58],
 [0,.17,.28,.39],[.76,.22,1,.44],[.13,.10,.30,.19],[.70,.10,.87,.19],
 [.19,.15,.35,.29],[.64,.15,.79,.29],[.39,.11,.48,.18],[.52,.11,.61,.18],
 [.33,.30,.40,.37],[.60,.30,.69,.37],[.31,.71,.40,.96],[.60,.71,.69,.96],
 [.365,.56,.41,.605],[.59,.56,.635,.605],[.815,.38,.85,.425]];
const b=bfs(BATTLE,[282,1081],[957,1302]);
const PTS={'spawn carpet':[704,1490],'carpet stage1 middle path clear':[704,1210],
 'counter front talk':[600,1100],'rank wall front':[800,1250],
 'arch stairs low':[704,960],'arch stairs':[704,850],'arch north':[704,700],
 'arena south carpet left figure gone':[590,620],'arena south carpet right figure gone':[810,620],
 'arena centre':[704,440],'arena west':[450,440],'arena east':[1000,540],
 'dummy front':[380,540],'bench front':[480,700],
 'arena south-east':[1000,620],'exit lane':[704,1640]};
for(const[n,[x,y]]of Object.entries(PTS))ok(b.reach(x,y),'reachable '+n);
for(const[n,[x,y]]of Object.entries({'counter body':[300,1150],'rank wall body':[1150,900],
 'dummy body':[380,400],'bench body':[150,500],'entrance pillar':[500,1450],
 'arch west pillar':[550,850],'arch east pillar':[860,850],'notice board':[490,900],'stair pot west':[545,1025],'stair pot east':[865,1025],'arena barrel':[1170,710]}))
  ok(b.solid(x,y),'solid '+n);
/* stage-2 channel widths: stairs rows must be comfortably wide */
for(const y of [700,800,900,960])ok(b.channel(y)>=200,'arch channel width y'+y+' = '+b.channel(y));
ok(b.channel(620)>=240,'arena south channel width = '+b.channel(620));
console.log(pass+'/'+(pass+fail)+' PASS');
if(fail)process.exit(1);
