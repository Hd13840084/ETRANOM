import fs from 'node:fs';
import assert from 'node:assert';
import crypto from 'node:crypto';
let n=0; const ok=(c,m)=>{assert(c,m);n++};
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const mod=fs.readFileSync('assets/region1-areas-v1769.js','utf8');
ok(idx.includes('2026-12-29-etranom-v1769'),'index v1769');
ok(main.includes("BUILD='2026-12-29-etranom-v1769'"),'badge v1769');
ok(sw.includes('etranom-assets-v1769'),'sw v1769');
ok(idx.includes('preload-manifest-v1769.json?v=1769'),'manifest wired');
ok(idx.includes('assets/region1-areas-v1769.js?v=1769'),'module wired');
ok(idx.indexOf('region1-areas-v1769')>idx.indexOf('region1-main-field-v1768'),'loads after main field');
ok(!fs.existsSync('assets/preload-manifest-v1768.json'),'old manifest deleted');
const SC=JSON.parse(mod.match(/const SC=(\{.*?\});\n  const HOMES/s)[1]);
const keys=['z1','z2','z3','z4','z5','mini1','mini2','mini3','mini4','mini5','boss'];
ok(Object.keys(SC).length===11,'11 scenes');
let layers=0;
for(const k of keys){
  ok(fs.existsSync(SC[k].plate),'plate '+k);
  ok(fs.statSync(SC[k].plate).size<1000000,'plate under limit '+k);
  ok(SC[k].layers.length>=1,'depth layers '+k);
  for(const L of SC[k].layers){layers++;
    ok(fs.existsSync(L.f),'layer exists '+L.f);
    ok(L.b[2]>L.b[0]&&L.b[3]>L.b[1],'layer bbox '+L.f);}
}
ok(layers===21,'21 SAM depth layers: '+layers);
ok(mod.includes('noInvisibleWall:true')&&mod.includes('rectangularLayer:false'),'honest flags');
ok(mod.includes('region2GateNE:true'),'region2 gate NE');
// exact directions
ok(SC.z1.retDir.includes('شرق')&&SC.z1.miniDir.includes('شمال‌غرب'),'z1 dirs');
ok(SC.z2.retDir.includes('شرق')&&SC.z2.miniDir.includes('شمال‌شرق'),'z2 dirs');
ok(SC.z3.retDir.includes('جنوب‌شرق')&&SC.z3.miniDir.includes('شمال'),'z3 dirs');
ok(SC.z4.retDir.includes('جنوب')&&SC.z4.miniDir.includes('شمال'),'z4 dirs');
ok(SC.z5.retDir.includes('جنوب‌غرب')&&SC.z5.bossDir.includes('شمال‌شرق'),'z5 dirs');
ok(SC.boss.gate2[0]>1400&&SC.boss.gate2[1]<500,'boss region2 gate NE coords');
// BFS path proof every scene spawn -> gates/centre/boss
const K=3600/2048,step=18,nx=Math.floor(3600/step),ny=Math.floor(2025/step);
for(const k of keys){
  const d=SC[k];
  const solid=(px,py)=>{
    if(px<24||px>3576||py<24||py>2001)return true;
    for(const s of d.solids){
      const dx=(px-s[0]*K)/(s[2]*K),dy=(py-s[1]*K)/(s[3]*K);
      if(dx*dx+dy*dy<1)return true;
    }return false};
  const sp=[d.spawn[0]*K,d.spawn[1]*K];
  ok(!solid(sp[0],sp[1]),k+' spawn free');
  const seen=new Uint8Array(nx*ny),q=[[Math.floor(sp[0]/step),Math.floor(sp[1]/step)]];
  seen[q[0][1]*nx+q[0][0]]=1;let free=0;
  while(q.length){const [i,j]=q.pop();free++;
    for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const a=i+di,b=j+dj;
      if(a<0||b<0||a>=nx||b>=ny||seen[b*nx+a])continue;
      if(solid(a*step+9,b*step+9))continue;
      seen[b*nx+a]=1;q.push([a,b]);}}
  const reach=(x,y)=>seen[Math.floor(y*K/step)*nx+Math.floor(x*K/step)]===1;
  const targets=[];
  if(d.ret)targets.push(['return',d.ret]);
  if(d.mini)targets.push(['mini',d.miniFront]);
  if(d.boss)targets.push(['bossGate',d.bossFront]);
  if(d.exit)targets.push(['exit',d.exit]);
  if(d.bossPos)targets.push(['bossFront',[d.bossPos[0],d.bossPos[1]+130]]);
  if(d.gate2)targets.push(['gate2',[d.gate2[0]-60,d.gate2[1]+90]]);
  targets.push(['centre',[1024,620]]);
  for(const [t,p] of targets){
    ok(!solid(p[0]*K,p[1]*K),k+' '+t+' mouth open');
    ok(reach(p[0],p[1]),k+' path spawn->'+t+' open');
  }
  ok(free/(nx*ny)>0.90,k+' >90% free: '+(free/(nx*ny)).toFixed(3));
}
// manifest exact
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1769.json','utf8'));
ok(m.version==='v1769'&&m.count===m.files.length,'manifest v1769');
ok(m.count===845,'manifest 845: '+m.count);
let total=0;
for(const f of m.files){
  ok(fs.existsSync(f.u),'manifest exists '+f.u);
  const data=fs.readFileSync(f.u);total+=data.length;
  ok(data.length===f.s,'manifest size '+f.u);
  ok(crypto.createHash('sha256').update(data).digest('hex').slice(0,16)===f.h,'manifest hash '+f.u);
}
ok(total===m.totalBytes,'manifest totalBytes');
ok(m.files.some(f=>f.u==='assets/region1-areas-v1769.js'),'module in download');
ok(m.files.filter(f=>f.u.includes('v1769.webp')).length===32,'32 new photos in download');
console.log('region1-areas-v1769',n+'/'+n);
