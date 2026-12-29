import fs from 'node:fs';
import assert from 'node:assert';
import crypto from 'node:crypto';
let n=0; const ok=(c,m)=>{assert(c,m);n++};
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const mod=fs.readFileSync('assets/region1-main-field-v1768.js','utf8');
ok(idx.includes('2026-12-29-etranom-v1768'),'index build v1768');
ok(main.includes("BUILD='2026-12-29-etranom-v1768'"),'badge BUILD v1768');
ok(sw.includes('etranom-assets-v1768'),'sw cache v1768');
ok(idx.includes('preload-manifest-v1768.json?v=1768'),'manifest v1768 wired');
ok(idx.includes('assets/region1-main-field-v1768.js?v=1768'),'module wired');
ok(idx.indexOf('region1-main-field-v1768')>idx.indexOf('interiors-objects-3d-v1766'),'module loads last');
ok(!fs.existsSync('assets/preload-manifest-v1767.json'),'old manifest deleted');
// approved plate + exact-alpha depth layers exist
for(const f of ['r1-main-field-v1768.webp','r1-mother-tree-v1768.webp',
 'r1-ruined-tower-v1768.webp','r1-shrine-v1768.webp',
 'r1-root-tunnel-v1768.webp','r1-hollow-trunk-v1768.webp']){
  ok(fs.existsSync('assets/regions/'+f),'plate/layer exists '+f);
  ok(fs.statSync('assets/regions/'+f).size<1000000,'under server limit '+f);
}
// large world, exact entrance directions
ok(mod.includes('const W=3600,H=2025'),'large world 3600x2025');
const gates=[[1,211,1863,'جنوب‌غرب'],[2,79,1011,'غرب'],[3,378,264,'شمال‌غرب'],
             [4,1758,123,'شمال'],[5,3226,308,'شمال‌شرق']];
for(const [zi,x,y,fa] of gates)
  ok(mod.includes(`{zi:${zi},x:${x},y:${y}`)&&mod.includes(fa),'gate '+zi+' exact '+fa);
ok(mod.includes('cityGate')||mod.includes("dest:'city'"),'city south gate');
ok(mod.includes('noInvisibleWall:true'),'no invisible wall declared');
ok(mod.includes('rectangularLayer:false'),'no rectangular layer');
// path proof: replicate solids, BFS spawn -> every gate + centre
const K=3600/2048;
const SOLIDS=[[1024,690,110,45],[1135,790,55,28],[1290,735,70,32],
 [1245,825,75,34],[1680,510,115,85],[165,545,75,60],[505,205,85,45],
 [1500,160,140,65],[1245,185,55,40],[1700,165,35,60],[1960,140,95,85],
 [925,1025,28,20],[1125,1025,28,20],[820,585,20,12],[845,500,20,12],
 [805,660,20,12],[835,745,20,12],[925,765,20,12],[1185,530,20,12],
 [1265,590,20,12],[1285,650,20,12],[830,1035,80,22],[1220,1035,80,22]];
const solid=(px,py)=>{
  if(px<24||px>3576||py<24||py>2001)return true;
  for(const s of SOLIDS){
    const dx=(px-s[0]*K)/(s[2]*K),dy=(py-s[1]*K)/(s[3]*K);
    if(dx*dx+dy*dy<1)return true;
  }
  return false;
};
ok(!solid(1800,1880),'spawn free');
ok(solid(1800,1213),'mother tree trunk solid');
ok(solid(1996,1389),'campfire solid');
ok(solid(2953,897),'pond water solid');
for(const [zi,x,y] of gates)ok(!solid(x,y),'gate '+zi+' mouth open');
ok(!solid(1800,1775),'city gate mouth open');
const step=18,nx=Math.floor(3600/step),ny=Math.floor(2025/step);
const seen=new Uint8Array(nx*ny),q=[[Math.floor(1800/step),Math.floor(1880/step)]];
seen[q[0][1]*nx+q[0][0]]=1;let free=0;
while(q.length){
  const [i,j]=q.pop();free++;
  for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){
    const a=i+di,b=j+dj;
    if(a<0||b<0||a>=nx||b>=ny||seen[b*nx+a])continue;
    if(solid(a*step+9,b*step+9))continue;
    seen[b*nx+a]=1;q.push([a,b]);
  }
}
const reach=(x,y)=>seen[Math.floor(y/step)*nx+Math.floor(x/step)]===1;
for(const [zi,x,y] of gates)ok(reach(x,y),'path spawn->gate '+zi+' open');
ok(reach(1800,1400),'path spawn->centre open');
ok(reach(2700,1000),'path spawn->pond dock open');
ok(free/(nx*ny)>0.88,'map ~90% reachable free: '+(free/(nx*ny)).toFixed(3));
// manifest exact
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1768.json','utf8'));
ok(m.version==='v1768'&&m.count===m.files.length,'manifest v1768 count');
ok(m.count===812,'manifest 812: '+m.count);
let total=0;
for(const f of m.files){
  ok(fs.existsSync(f.u),'manifest file exists '+f.u);
  const data=fs.readFileSync(f.u);total+=data.length;
  ok(data.length===f.s,'manifest size exact '+f.u);
  ok(crypto.createHash('sha256').update(data).digest('hex').slice(0,16)===f.h,'manifest hash exact '+f.u);
}
ok(total===m.totalBytes,'manifest totalBytes exact');
ok(m.files.some(f=>f.u==='assets/regions/r1-main-field-v1768.webp'),'plate in download');
ok(m.files.some(f=>f.u==='assets/region1-main-field-v1768.js'),'module in download');
console.log('region1-main-field-v1768',n+'/'+n);
