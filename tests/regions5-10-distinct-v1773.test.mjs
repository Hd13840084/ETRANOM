import fs from 'node:fs';
import assert from 'node:assert';
import crypto from 'node:crypto';
let n=0; const ok=(c,m)=>{assert(c,m);n++};
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const mod=fs.readFileSync('assets/regions5-10-distinct-v1773.js','utf8');
ok(idx.includes('2026-12-30-etranom-v1773'),'index v1773');
ok(main.includes("BUILD='2026-12-30-etranom-v1773'"),'badge v1773');
ok(sw.includes('etranom-assets-v1773'),'sw v1773');
ok(idx.includes('preload-manifest-v1773.json?v=1773'),'manifest wired');
ok(idx.includes('assets/regions5-10-distinct-v1773.js?v=1773'),'module wired');
ok(idx.indexOf('regions5-10-distinct-v1773')>idx.indexOf('region4-distinct-v1772'),'loads after region4');
ok(!fs.existsSync('assets/preload-manifest-v1772.json'),'old manifest deleted');
const REG=JSON.parse(mod.match(/const REG=(\{.*?\});\n  const PREVS/s)[1]);
ok(Object.keys(REG).length===6,'6 regions');
const keys=['main','z1','z2','z3','z4','z5','mini1','mini2','mini3','mini4','mini5','boss'];
let layers=0,scenes=0;const names=[];
for(let r=5;r<=10;r++){
  ok(main.includes(REG[r].name),'main identity r'+r);
  names.push(REG[r].name);
  for(const k of keys){
    scenes++;const d=REG[r].SC[k];names.push(d.name);
    ok(fs.existsSync(d.plate),'plate r'+r+k);
    ok(fs.statSync(d.plate).size<1000000,'plate under limit r'+r+k);
    for(const L of d.layers){layers++;
      ok(fs.existsSync(L.f),'layer exists '+L.f);
      ok(L.b[2]>L.b[0]&&L.b[3]>L.b[1],'layer bbox '+L.f);}
  }
  const g=Object.fromEntries(REG[r].SC.main.gates.map(x=>[x.zi,x.fa]));
  ok(g[1]==='جنوب‌غرب'&&g[2]==='غرب'&&g[3]==='شمال‌غرب'&&g[4]==='شمال'&&g[5]==='شمال‌شرق','main gate dirs r'+r);
  if(r<10)ok(REG[r].SC.boss.gateNext[0]>1400&&REG[r].SC.boss.gateNext[1]<500,'next gate NE r'+r);
  else ok(!REG[r].SC.boss.gateNext,'final boss no next gate');
}
ok(scenes===72,'72 scenes');
ok(layers>=72,'SAM depth layers: '+layers);
ok(mod.includes('noInvisibleWall:true')&&mod.includes('rectangularLayer:false'),'honest flags');
// no shared word among all 78 names
const words=names.flatMap(s=>s.replace(/ٔ/g,'').split(/\s+/).filter(Boolean));
ok(new Set(words).size===words.length,'no shared word: '+words.filter((w,i)=>words.indexOf(w)!==i).join('|'));
// BFS every scene
const K=3600/2048,step=18,nx=Math.floor(3600/step),ny=Math.floor(2025/step);
for(let r=5;r<=10;r++)for(const k of keys){
  const d=REG[r].SC[k];
  const solid=(px,py)=>{
    if(px<24||px>3576||py<24||py>2001)return true;
    for(const s of d.solids){const dx=(px-s[0]*K)/(s[2]*K),dy=(py-s[1]*K)/(s[3]*K);
      if(dx*dx+dy*dy<1)return true;}
    return false};
  const sp=[d.spawn[0]*K,d.spawn[1]*K];
  ok(!solid(sp[0],sp[1]),`r${r}${k} spawn free`);
  const seen=new Uint8Array(nx*ny),q=[[Math.floor(sp[0]/step),Math.floor(sp[1]/step)]];
  seen[q[0][1]*nx+q[0][0]]=1;let free=0;
  while(q.length){const [i,j]=q.pop();free++;
    for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const a=i+di,b=j+dj;
      if(a<0||b<0||a>=nx||b>=ny||seen[b*nx+a])continue;
      if(solid(a*step+9,b*step+9))continue;
      seen[b*nx+a]=1;q.push([a,b]);}}
  const reach=(x,y)=>seen[Math.floor(y*K/step)*nx+Math.floor(x*K/step)]===1;
  const targets=[['centre',[1024,620]]];
  if(d.gates)for(const gt of d.gates)targets.push(['gate'+gt.zi,[gt.x,gt.y]]);
  if(d.ret)targets.push(['return',d.ret]);
  if(d.mini)targets.push(['mini',d.miniFront]);
  if(d.boss)targets.push(['bossGate',d.bossFront]);
  if(d.exit)targets.push(['exit',d.exit]);
  if(d.bossPos)targets.push(['bossFront',[d.bossPos[0],d.bossPos[1]+130]]);
  if(d.gateNext)targets.push(['gateNext',[d.gateNext[0]-60,d.gateNext[1]+90]]);
  for(const [t,p] of targets){
    ok(!solid(p[0]*K,p[1]*K),`r${r}${k} ${t} mouth open`);
    ok(reach(p[0],p[1]),`r${r}${k} path spawn->${t} open`);
  }
  ok(free/(nx*ny)>0.90,`r${r}${k} >90% free`);
}
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1773.json','utf8'));
ok(m.version==='v1773'&&m.count===m.files.length,'manifest v1773');
let total=0;
for(const f of m.files){
  ok(fs.existsSync(f.u),'manifest exists '+f.u);
  const data=fs.readFileSync(f.u);total+=data.length;
  ok(data.length===f.s,'manifest size '+f.u);
  ok(crypto.createHash('sha256').update(data).digest('hex').slice(0,16)===f.h,'manifest hash '+f.u);
}
ok(total===m.totalBytes,'manifest totalBytes');
ok(m.files.some(f=>f.u==='assets/regions5-10-distinct-v1773.js'),'module in download');
ok(m.files.filter(f=>f.u.includes('-v1773.webp')).length===72+layers,'all new photos in download');
console.log('regions5-10-distinct-v1773',n+'/'+n,'manifest',m.count,'layers',layers);
