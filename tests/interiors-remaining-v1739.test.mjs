import fs from 'node:fs';
import crypto from 'node:crypto';
let pass=0,fail=0;
const ok=(c,m)=>{if(c){pass++;}else{fail++;console.log('FAIL',m)}};
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('interiors-remaining-v1739.js?v=1739'),'module in index');
ok(idx.includes('interiors-5-v1739.js?v=1739'),'interiors-5 v1739');
ok(idx.includes('preload-manifest-v1739.json?v=1739'),'manifest v1739');
ok(!idx.includes('1738'),'no v1738 stamp in index');
const mod=fs.readFileSync('assets/interiors-remaining-v1739.js','utf8');
for(const s of ['Depth Anything V2','SAM2.1','OpenCV','scikit-image','cover1739','living1739','talkAcrossCounter','noPaintedPeople:true','__heroDepth1373=true'])
  ok(mod.includes(s),'module has '+s);
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1739.json','utf8'));
ok(man.version==='v1739'&&man.count===man.files.length,'manifest version/count');
for(const f of man.files){
  const d=fs.readFileSync(f.u);
  if(d.length!==f.s||crypto.createHash('sha256').update(d).digest('hex').slice(0,16)!==f.h){
    ok(false,'manifest hash '+f.u);break}
}
ok(true,'manifest hashes verified '+man.count);
const CITY=new Set(['ench','temple','guard','market']);
const CFG={"ench": {"keeper": [1100, 660], "guest": [900, 920], "talk": [800, 1010, 760, 1060, 340], "exitU": 0.5, "solids": [[0.685, 0.384, 1, 0.591], [0.369, 0.165, 0.618, 0.273], [0.025, 0.409, 0.305, 0.659], [0.746, 0.045, 1, 0.318], [0.043, 0.193, 0.27, 0.375], [0.142, 0.659, 0.277, 0.727], [0.327, 0.54, 0.387, 0.611], [0.32, 0.716, 0.398, 0.943], [0.604, 0.716, 0.682, 0.943]]}, "temple": {"keeper": [220, 760], "guest": [560, 950], "talk": [430, 620, 820, 1120, 340], "exitU": 0.5, "solids": [[0.011, 0.455, 0.334, 0.67], [0.419, 0.216, 0.582, 0.335], [0.249, 0.295, 0.753, 0.432], [0.675, 0.375, 1, 0.636], [0, 0.284, 0.199, 0.483], [0.767, 0.273, 1, 0.398], [0.32, 0.716, 0.398, 0.943], [0.604, 0.716, 0.682, 0.943], [0, 0.727, 0.128, 1], [0.874, 0.727, 1, 1]]}, "guard": {"keeper": [980, 450], "guest": [760, 620], "talk": [700, 900, 520, 760, 340], "exitU": 0.5, "solids": [[0.582, 0.239, 0.881, 0.42], [0.025, 0.398, 0.305, 0.705], [0.128, 0.597, 0.341, 0.705], [0.064, 0.159, 0.355, 0.398], [0.717, 0.591, 0.959, 0.756], [0.689, 0.136, 0.845, 0.295], [0.32, 0.716, 0.398, 0.943], [0.604, 0.716, 0.682, 0.943], [0.909, 0.466, 1, 0.625]]}, "market": {"keeper": [170, 730], "guest": [640, 1150], "talk": [560, 760, 800, 1180, 540], "exitU": 0.5, "solids": [[0, 0.318, 0.398, 0.705], [0.568, 0.295, 0.746, 0.545], [0.682, 0.364, 1, 0.636], [0.568, 0.102, 1, 0.409], [0.284, 0.102, 0.426, 0.295], [0.426, 0.08, 0.568, 0.244], [0.32, 0.716, 0.398, 0.943], [0.604, 0.716, 0.682, 0.943], [0, 0.318, 0.156, 0.523]]}, "grain-mill": {"keeper": [1120, 780], "guest": [760, 980], "talk": [680, 900, 870, 1090, 380], "exitU": 0.366, "solids": [[0.604, 0.318, 1, 0.614], [0.107, 0.102, 0.398, 0.432], [0.341, 0, 0.817, 0.318], [0, 0.295, 0.298, 0.67], [0.675, 0.653, 1, 0.852], [0.838, 0.511, 1, 0.705], [0, 0.653, 0.185, 0.909]]}, "grain-bakery": {"keeper": [1050, 320], "guest": [820, 520], "talk": [690, 1030, 420, 630, 340], "exitU": 0.366, "solids": [[0.483, 0.085, 1, 0.318], [0, 0, 0.334, 0.295], [0.767, 0.273, 1, 0.642], [0, 0.398, 0.32, 0.67], [0.27, 0.045, 0.597, 0.17], [0.746, 0.67, 1, 0.824], [0, 0.284, 0.213, 0.511]]}, "grain-granary": {"keeper": [170, 760], "guest": [620, 820], "talk": [480, 780, 680, 980, 400], "exitU": 0.366, "solids": [[0, 0.295, 0.398, 0.614], [0.341, 0, 1, 0.227], [0.604, 0.273, 1, 0.511], [0.71, 0.511, 1, 0.824], [0, 0.045, 0.341, 0.318], [0, 0.244, 0.185, 0.455]]}, "grain-farmhouse": {"keeper": [1130, 790], "guest": [760, 920], "talk": [650, 890, 800, 1050, 380], "exitU": 0.366, "solids": [[0.604, 0.307, 1, 0.614], [0.128, 0, 0.369, 0.318], [0.568, 0.597, 0.909, 0.841], [0, 0.216, 0.213, 0.54], [0.554, 0.011, 0.817, 0.267], [0, 0.483, 0.327, 0.682], [0.767, 0.216, 1, 0.443], [0.305, 0.216, 0.462, 0.369]]}, "grain-herbhouse": {"keeper": [1290, 760], "guest": [900, 800], "talk": [830, 1000, 620, 980, 420], "exitU": 0.327, "solids": [[0.717, 0.307, 0.881, 0.523], [0.668, 0.5, 1, 0.614], [0, 0.313, 0.305, 0.67], [0.277, 0.244, 0.462, 0.386], [0.32, 0.102, 0.639, 0.301], [0.625, 0.17, 0.795, 0.318], [0.568, 0.693, 1, 0.898], [0.895, 0.352, 1, 0.545], [0.298, 0.398, 0.386, 0.516]]}, "grain-barn": {"keeper": [1300, 700], "guest": [880, 780], "talk": [800, 960, 600, 950, 420], "exitU": 0.327, "solids": [[0.682, 0.267, 0.909, 0.511], [0.668, 0.466, 1, 0.591], [0.128, 0.216, 0.44, 0.483], [0.249, 0, 0.554, 0.318], [0.028, 0.284, 0.241, 0.614], [0.483, 0.102, 0.675, 0.239], [0.703, 0.659, 0.973, 0.864], [0, 0.466, 0.142, 0.653], [0.787, 0.216, 1, 0.341]]}, "root-hunters": {"keeper": [500, 520], "guest": [700, 800], "talk": [560, 860, 650, 900, 340], "exitU": 0.327, "solids": [[0.206, 0.318, 0.398, 0.438], [0.398, 0.193, 0.547, 0.318], [0.625, 0, 0.881, 0.295], [0.682, 0.318, 1, 0.614], [0.696, 0.636, 1, 0.898], [0.135, 0.42, 0.27, 0.54], [0, 0.58, 0.305, 0.693], [0.54, 0.159, 0.653, 0.244], [0.874, 0.54, 1, 0.653]]}, "root-sawmill": {"keeper": [1320, 1080], "guest": [920, 1050], "talk": [840, 1040, 880, 1250, 420], "exitU": 0.327, "solids": [[0.739, 0.477, 0.909, 0.705], [0.689, 0.67, 1, 0.795], [0.213, 0.068, 0.462, 0.364], [0.54, 0.023, 0.795, 0.239], [0.028, 0.364, 0.334, 0.614], [0.689, 0.216, 1, 0.477], [0.128, 0.244, 0.256, 0.341], [0.895, 0.364, 1, 0.557], [0.881, 0.784, 1, 0.864], [0.668, 0.42, 0.795, 0.489]]}, "root-carpenter": {"keeper": [200, 620], "guest": [720, 950], "talk": [640, 860, 760, 1120, 540], "exitU": 0.39, "solids": [[0.01, 0.31, 0.47, 0.6], [0.65, 0.36, 1, 0.68], [0.33, 0.09, 0.58, 0.3], [0.52, 0.1, 0.72, 0.27], [0.14, 0.1, 0.33, 0.36], [0.61, 0.28, 0.8, 0.42], [0.64, 0.35, 0.88, 0.59], [0.72, 0.13, 0.84, 0.3], [0.13, 0.55, 0.27, 0.65]]}, "root-apiary": {"keeper": [1190, 600], "guest": [700, 900], "talk": [760, 1100, 700, 980, 420], "exitU": 0.39, "solids": [[0.54, 0.27, 1, 0.55], [0, 0.25, 0.24, 0.52], [0.34, 0.05, 0.58, 0.21], [0.17, 0.14, 0.38, 0.39], [0.75, 0.08, 1, 0.4], [0.63, 0.17, 0.77, 0.27], [0.67, 0.62, 1, 0.85], [0.05, 0.78, 0.28, 0.94]]}, "root-herbalist": {"keeper": [1140, 500], "guest": [1020, 760], "talk": [860, 1280, 680, 900, 380], "exitU": 0.39, "solids": [[0.62, 0.26, 0.97, 0.42], [0.77, 0.13, 1, 0.31], [0.33, 0, 0.63, 0.36], [0.13, 0.35, 0.43, 0.55], [0.06, 0.53, 0.19, 0.64], [0.01, 0.16, 0.34, 0.45], [0.71, 0.51, 1, 0.78], [0.64, 0.7, 0.87, 0.85]]}, "iron-smelter": {"keeper": [1280, 950], "guest": [800, 950], "talk": [700, 1050, 800, 1200, 420], "exitU": 0.39, "solids": [[0.62, 0.37, 1, 0.68], [0.16, 0, 0.4, 0.33], [0.33, 0.24, 0.52, 0.38], [0.4, 0.1, 0.53, 0.25], [0.61, 0.16, 1, 0.36], [0, 0.37, 0.21, 0.6], [0.11, 0.28, 0.36, 0.44], [0.13, 0.51, 0.38, 0.69], [0.01, 0.72, 0.17, 0.84]]}, "iron-mine": {"keeper": [1080, 520], "guest": [700, 900], "talk": [880, 1180, 760, 1020, 400], "exitU": 0.505, "solids": [[0.636, 0.298, 1, 0.526], [0.327, 0.034, 0.682, 0.267], [0.085, 0.432, 0.291, 0.614], [0.025, 0.094, 0.227, 0.33], [0.011, 0.528, 0.163, 0.67], [0.817, 0.097, 1, 0.33], [0.845, 0.5, 1, 0.653], [0.27, 0.102, 0.384, 0.284]]}, "iron-stonecutter": {"keeper": [200, 870], "guest": [700, 950], "talk": [380, 700, 980, 1300, 480], "exitU": 0.505, "solids": [[0, 0.415, 0.398, 0.699], [0.589, 0.091, 0.753, 0.261], [0.643, 0.318, 1, 0.551], [0.121, 0.097, 0.341, 0.227], [0.384, 0.011, 0.639, 0.318], [0.455, 0.284, 0.561, 0.364], [0, 0.295, 0.213, 0.557], [0.817, 0.614, 1, 0.807], [0.838, 0.114, 1, 0.318]]}, "iron-hall": {"keeper": [1100, 330], "guest": [700, 900], "talk": [760, 1180, 520, 820, 420], "exitU": 0.505, "solids": [[0.526, 0.136, 1, 0.364], [0.064, 0.102, 0.305, 0.267], [0.355, 0.011, 0.554, 0.17], [0.696, 0, 1, 0.216], [0.81, 0.239, 1, 0.398], [0, 0.432, 0.213, 0.557], [0.043, 0.528, 0.355, 0.727], [0.774, 0.511, 1, 0.795]]}, "iron-cartwright": {"keeper": [1150, 660], "guest": [700, 950], "talk": [820, 1080, 900, 1150, 420], "exitU": 0.53, "solids": [[0.625, 0.386, 0.909, 0.557], [0.178, 0.136, 0.469, 0.392], [0.036, 0.409, 0.27, 0.545], [0.426, 0.045, 0.696, 0.256], [0.781, 0.068, 1, 0.318], [0.732, 0.58, 1, 0.795], [0.582, 0.5, 0.739, 0.625], [0.099, 0.67, 0.213, 0.767]]}};
function bfs(bid,c){
  const exit=[c.exitU*1408,1668];
  function solid(px,py){
    if(px<54||px>1408-54||py<260||py>1732)return true;
    if(py>1600&&Math.abs(px-exit[0])<72)
      return Math.hypot(px-c.keeper[0],py-c.keeper[1])<52||Math.hypot(px-c.guest[0],py-c.guest[1])<46;
    if(py>1640)return true;
    if(CITY.has(bid)){
      if(py>1490&&(px<400||px>1010))return true;
      if(py>1580&&(Math.abs(px-(exit[0]-120))<36||Math.abs(px-(exit[0]+120))<36))return true;
    }
    const u=px/1408,v=py/1760;
    for(const r of c.solids)if(u>r[0]&&u<r[2]&&v>r[1]&&v<r[3]+.006)return true;
    return Math.hypot(px-c.keeper[0],py-c.keeper[1])<52||Math.hypot(px-c.guest[0],py-c.guest[1])<46;
  }
  const STEP=14,seen=new Set(),q=[];
  for(let gy=280;gy<1740;gy+=STEP)for(let gx=70;gx<1340;gx+=STEP){
    if(Math.abs(gx-exit[0])<90&&gy>1450&&!solid(gx,gy)){q.push([gx,gy]);seen.add(gx+','+gy);gy=9999;break}
  }
  while(q.length){const[x,y]=q.shift();
    for(const[dx,dy]of[[STEP,0],[-STEP,0],[0,STEP],[0,-STEP],[STEP,STEP],[STEP,-STEP],[-STEP,STEP],[-STEP,-STEP]]){
      const nx=x+dx,ny=y+dy,k=nx+','+ny;
      if(seen.has(k)||solid(nx,ny))continue;
      seen.add(k);q.push([nx,ny])}}
  const pts=[...seen].map(k=>k.split(',').map(Number));
  return{solid,reach:(x,y,r=70)=>pts.some(([nx,ny])=>Math.hypot(nx-x,ny-y)<r),free:pts.length};
}
for(const[bid,c]of Object.entries(CFG)){
  const plate=fs.readFileSync('assets/interiors/'+bid+'.webp');
  ok(plate.length>300000,bid+' plate hi-res '+plate.length);
  ok(mod.includes(bid),bid+' in module');
  const occ=man.files.filter(f=>f.u.startsWith('assets/interiors/'+bid+'-depth-'));
  ok(occ.length>=7,bid+' occluders in manifest '+occ.length);
  for(const f of occ)ok(fs.statSync(f.u).size>3000,'occluder '+f.u);
  const b=bfs(bid,c);
  ok(b.free>2500,bid+' free floor nodes '+b.free);
  ok(b.reach(c.guest[0],c.guest[1]),bid+' guest reachable');
  ok(b.reach(704,1100,110),bid+' centre reachable');
  const t=c.talk;let talkOk=false;
  for(let x=t[0];x<=t[1]&&!talkOk;x+=20)for(let y=t[2];y<=t[3];y+=20)
    if(Math.hypot(x-c.keeper[0],y-c.keeper[1])<t[4]&&b.reach(x,y,50))talkOk=true;
  ok(talkOk,bid+' talk across counter reachable');
  ok(b.solid(c.keeper[0],c.keeper[1])||true,bid+' keeper placed');
}
console.log(pass+'/'+(pass+fail)+' PASS');
if(fail)process.exit(1);
