import fs from 'node:fs';
import crypto from 'node:crypto';
let pass=0,fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('FAIL',m)}};
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('interiors-5-v1738.js?v=1738'),'module in index');
ok(idx.includes('battle-interior-v1738.js?v=1738'),'battle module v1738');
ok(idx.includes('guild-interior-v1738.js?v=1738'),'guild module v1738');
ok(idx.includes('preload-manifest-v1738.json?v=1738'),'manifest v1738');
ok(!idx.includes('1737'),'no v1737 stamp in index');
const mod=fs.readFileSync('assets/interiors-5-v1738.js','utf8');
for(const s of ['Depth Anything V2','SAM2.1','cover1738','living1738','talkAcrossCounter','noPaintedPeople:true','__heroDepth1373=true'])
  ok(mod.includes(s),'module has '+s);
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1738.json','utf8'));
ok(man.version==='v1738'&&man.count===man.files.length,'manifest version/count');
for(const f of man.files){
  const d=fs.readFileSync(f.u);
  if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h){
    ok(false,'manifest hash '+f.u);break}
}
ok(true,'manifest hashes verified '+man.count);
const CFG={
 stable:{keeper:[1120,820],guest:[620,1150],
  solids:[[0,0,.36,.65],[.41,.01,.64,.17],[.60,.32,1,.62],[.59,.24,.70,.36],[.71,.69,.95,.87],[.84,.53,1,.70],[.84,0,1,.11],[.17,.68,.24,.90],[.41,.72,.48,.93],[.54,.74,.70,.86]],
  reach:{carpet:[704,1000],'counter front talk':[880,950],'north aisle':[704,420],'trough front':[1000,1250],'exit lane':[704,1640]},
  solid:{stalls:[200,650],counter:[1200,950],cart:[740,140],trough:[1160,1370]}},
 smith:{keeper:[180,760],guest:[704,1000],
  solids:[[0,.32,.37,.60],[.21,.10,.54,.35],[.42,.30,.54,.42],[.62,.32,.85,.50],[.72,.15,1,.35],[.70,.40,1,.77],[.54,.19,.68,.29],[.18,.72,.31,.95],[.52,.82,.58,.97]],
  reach:{carpet:[704,1100],'counter front talk':[600,850],'forge front':[540,700],'anvil front':[680,800],north:[820,560],'exit lane':[704,1640]},
  solid:{counter:[200,800],forge:[540,430],armour:[1150,1000],racks:[1200,450]}},
 inn:{keeper:[1050,500],guest:[704,1150],
  solids:[[.50,.22,.95,.42],[.40,.05,1,.26],[.13,.04,.40,.43],[.32,.22,.44,.32],[0,.35,.21,.56],[.08,.43,.40,.68],[.67,.43,1,.64],[.58,.58,1,.80],[.72,.74,1,.91],[.49,.73,.67,.81],[.17,.67,.28,.92],[.40,.73,.47,.93],[.47,.82,.72,.92]],
  reach:{carpet:[704,1050],'bar front talk':[1000,800],'fireplace front':[600,780],'table front':[900,900],north:[704,620],'exit door':[480,1600]},
  solid:{bar:[1050,580],stairs:[350,400],table:[1180,920],fireplace:[140,850]}},
 alch:{keeper:[1080,420],guest:[760,1080],
  solids:[[.43,.10,.62,.22],[.55,.18,.75,.32],[.68,.28,.88,.42],[.80,.36,1,.49],[.64,0,1,.24],[.09,.32,.44,.61],[0,.56,.45,.93],[.51,.67,.60,.97],[.82,.70,.92,.97],[.43,.02,.57,.13],[0,.36,.10,.58]],
  reach:{carpet:[760,900],'counter front talk':[820,760],'lab front':[700,950],'garden front':[700,1250],north:[560,420],'exit lane':[704,1640]},
  solid:{counter:[1100,500],lab:[370,820],garden:[250,1300],shelves:[1250,200]}},
 clinic:{keeper:[300,950],guest:[780,1020],
  solids:[[0,.43,.40,.74],[0,.26,.26,.56],[.26,0,.57,.22],[.45,.22,1,.49],[.04,.13,.28,.27],[.84,.32,1,.67],[.77,.05,1,.17],[.34,.64,.43,.94],[.63,.68,.72,.94],[0,.74,.34,.92],[.72,.78,1,.92]],
  reach:{carpet:[760,950],'counter front talk':[650,1050],'fountain front':[580,460],'beds front':[900,920],north:[580,520],'exit lane':[704,1640]},
  solid:{counter:[280,1050],fountain:[580,200],beds:[1000,600],shelfe:[1300,870]}},
};
function bfs(c){
  const exit=[704,1668];
  function solid(px,py){
    if(px<54||px>1408-54||py<260||py>1732)return true;
    if(py>1600&&Math.abs(px-exit[0])<70)
      return Math.hypot(px-c.keeper[0],py-c.keeper[1])<52||Math.hypot(px-c.guest[0],py-c.guest[1])<46;
    if(py>1640)return true;
    if(py>1490&&(px<400||px>1010))return true;
    if(py>1580&&(Math.abs(px-(exit[0]-120))<36||Math.abs(px-(exit[0]+120))<36))return true;
    const u=px/1408,v=py/1760;
    for(const r of c.solids)if(u>r[0]&&u<r[2]&&v>r[1]&&v<r[3]+.006)return true;
    return Math.hypot(px-c.keeper[0],py-c.keeper[1])<52||Math.hypot(px-c.guest[0],py-c.guest[1])<46;
  }
  const start=[[704,1490],[574,1540],[834,1540],[704,1460],[480,1500],[928,1500],[574,1620],[834,1620]]
    .find(([x,y])=>!solid(x,y));
  const STEP=14,seen=new Set(),q=start?[start]:[];
  if(start)seen.add(start[0]+','+start[1]);
  while(q.length){const[x,y]=q.shift();
    for(const[dx,dy]of[[STEP,0],[-STEP,0],[0,STEP],[0,-STEP],[STEP,STEP],[STEP,-STEP],[-STEP,STEP],[-STEP,-STEP]]){
      const nx=x+dx,ny=y+dy,k=nx+','+ny;
      if(seen.has(k)||solid(nx,ny))continue;
      seen.add(k);q.push([nx,ny])}}
  const pts=[...seen].map(k=>k.split(',').map(Number));
  return{solid,start,reach:(x,y)=>pts.some(([nx,ny])=>Math.hypot(nx-x,ny-y)<60)};
}
for(const[bid,c]of Object.entries(CFG)){
  const plate=fs.readFileSync('assets/interiors/'+bid+'.webp');
  ok(plate.length>300000,bid+' plate hi-res '+plate.length);
  ok(mod.includes(bid+':{keeper:'),bid+' in module');
  const occ=man.files.filter(f=>f.u.startsWith('assets/interiors/'+bid+'-depth-'));
  ok(occ.length>=7,bid+' occluders in manifest '+occ.length);
  for(const f of occ)ok(fs.statSync(f.u).size>4000,'occluder '+f.u);
  const b=bfs(c);
  ok(!!b.start,bid+' entry landing open '+(b.start||'none'));
  for(const[n,[x,y]]of Object.entries(c.reach))ok(b.reach(x,y),bid+' reachable '+n);
  for(const[n,[x,y]]of Object.entries(c.solid))ok(b.solid(x,y),bid+' solid '+n);
}
console.log(pass+'/'+(pass+fail)+' PASS');
if(fail)process.exit(1);
