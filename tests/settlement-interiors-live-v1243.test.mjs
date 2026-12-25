import fs from 'node:fs';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8');
const src=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
const region=fs.readFileSync('assets/region-masterpiece-v809.js','utf8');
const mapRoot=fs.readFileSync('assets/map-root-v820.js','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const IDS=['grain-mill','grain-bakery','grain-granary','grain-farmhouse','grain-herbhouse','grain-barn','root-hunters','root-sawmill','root-carpenter','root-apiary','root-herbalist','iron-smelter','iron-mine','iron-stonecutter','iron-hall','iron-cartwright'];
const hashes=new Set();
for(const id of IDS){const f='assets/interiors/'+id+'.webp';
  ok(fs.existsSync(f)&&fs.statSync(f).size>50000,id+' own plate');
  hashes.add(crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex'));
  const m=idx.match(new RegExp("id:'"+id+"'[^}]*"));
  ok(!!m&&/npc:'[^']+'/.test(m[0])&&/svc:'[^']+'/.test(m[0])&&/quest:'[^']+'/.test(m[0]),id+' own npc/service/quest');}
ok(hashes.size===16,'16 distinct interiors, no same template');
ok(idx.includes("interior:'assets/interiors/'+b.id+'.webp'"),'own plate before module loads');
ok(!idx.includes("interior:'assets/settlement-interiors-v721.webp'"),'shared interior atlas deleted');
for(const [id,u] of [['iron-stonecutter','.30'],['iron-hall','.72'],['iron-cartwright','.68']])
  ok(idx.includes("{id:'"+id+"',exitU:"+u+","),id+' own exit in base data');
ok(idx.includes('exitX:(curB.exitU||.5)*1408'),'spawn/exit at own door');
/* geometry + alive routes, simulated with shipped footprints */
const geoSrc=src.match(/const GEO16=\{([\s\S]*?)\n  \};/)[1];
const entries=[...geoSrc.matchAll(/'([\w-]+)':\{keeper:\[([\d.]+),([\d.]+)\],guest:\[([\d.]+),([\d.]+)\](?:,exitU:([\d.]+))?[\s\S]*?solids:\[(.*?)\]\}/g)];
ok(entries.length===16,'GEO16 16 buildings');
for(const e of entries){
  const [,id,kx0,ky0,gx0,gy0,exitU,sol]=e;
  const kx=+kx0*1408,ky=+ky0*1760,gx=+gx0*1408,gy=+gy0*1760;
  const exitx=(exitU?+exitU:.5)*1408;
  const g=[...sol.matchAll(/\[([\d.]+),([\d.]+),([\d.]+),([\d.]+)\]/g)].map(m=>m.slice(1).map(Number));
  const solid=(px,py)=>{
    if(px<54||px>1354||py<260||py>1732)return true;
    if(py>1600&&Math.abs(px-exitx)<72)return false;
    if(py>1640)return true;
    const u=px/1408,v=py/1760;
    for(const r of g){const fy=r[3]-(r[3]-r[1])*.42;
      if(u>r[0]+.012&&u<r[2]-.012&&v>fy&&v<r[3]+.012)return true}
    return false};
  const routeSolid=(px,py)=>{
    if(px<70||px>1338||py<290||py>1640)return true;
    if(py>1620&&Math.abs(px-exitx)<84)return true;
    const u=px/1408,v=py/1760;
    for(const r of g){const fy=r[3]-(r[3]-r[1])*.42;
      if(u>r[0]+.02&&u<r[2]-.02&&v>fy&&v<r[3]+.02)return true}
    return false};
  const route=(base,mx,my)=>{let best=[0,0];
    for(const ax of[mx,mx*.75,mx*.5,mx*.3,0])
      for(const ay of[my,my*.6,my*.3,0]){
        let good=true;
        for(let k=0;k<32&&good;k++){const a=k/32*Math.PI*2;
          if(routeSolid(base[0]+Math.cos(a)*ax,base[1]+Math.sin(a)*ay))good=false}
        if(good&&ax+ay>best[0]+best[1])best=[ax,ay]}
    return best};
  const ka=route([kx,ky],84,36),ga=route([gx,gy],150,54);
  ok(ka[0]>=60,id+' keeper alive route '+ka.join('x'));
  ok(ga[0]>=60,id+' guest alive route '+ga.join('x'));
  ok(g.length>=3,id+' furniture solids '+g.length);
  const step=16,start=[Math.round(exitx/step)*step,1680];
  const seen=new Set([start.join(',')]);const q=[start];
  while(q.length){const[x,y]=q.shift();
    for(const[dx,dy]of[[step,0],[-step,0],[0,step],[0,-step]]){
      const n=[x+dx,y+dy],k=n.join(',');
      if(!seen.has(k)&&!solid(n[0],n[1])){seen.add(k);q.push(n)}}}
  const reach=(x,y,r=56)=>[...seen].some(k=>{const[a,b]=k.split(',').map(Number);return Math.hypot(x-a,y-b)<=r});
  ok(reach(kx,ky+92),id+' spawn reaches keeper service/quest');
  ok(reach(gx,gy),id+' spawn reaches guest');
  ok(reach(704,360,140),id+' large room north walkable');
  ok(reach(exitx,1660,40),id+' exit reachable');
}
ok(src.includes('keeperPos1243')&&src.includes('route1243'),'alive keeper/guest routes shipped');
ok(!src.includes("fillRect(-520,-520,2448,2800)"),'no huge dark interior fill');
ok(src.includes('backdrop covers the whole camera view'),'interior edge backdrop');
/* live v1241/v1242 faults */
ok(idx.includes('__frameProfile1231=window.__frameProfile1231||{totalMs:0,gapMs:0}'),'badge profile from first frame');
ok(!idx.includes(":'-')+' u'"),'badge t/u/e no placeholders');
ok(idx.includes("ahead1243"),'module fetch ahead, exact order');
ok(!idx.includes("x.fillStyle='#4a7a5a';x.fillRect(0,0,W,H)"),'no full-screen base fill FPS');
ok(!idx.includes("linear-gradient(160deg,#79b84a"),'no flat-green boot transition');
ok(idx.includes('etranom-pos1243')&&idx.includes('__flushPos1243'),'exact place survives version reload');
ok(fs.readFileSync('assets/live-faults-v318.js','utf8').includes('__flushPos1243'),'flush before version reload');
ok(region.includes('edge pixels stretched'),'region margins edge-stretched, no dark band');
ok(mapRoot.includes('edge-stretched ground'),'city/settlement margins edge-stretched');
/* plate collision simulated from shipped DEPTH table */
const SX=2048/1440,SY=2027/1424;
const depthSrc=region.match(/const DEPTH=\{([\s\S]*?)\};/)[1];
const parseKind=k=>{const part=k==='hub'?depthSrc.split('hub:[')[1].split('zone:[')[0]:depthSrc.split('zone:[')[1];
  return [...part.matchAll(/\[([\d.]+),([\d.]+),([\d.]+),([\d.]+),([\d.]+),'(\w+)'\]/g)]
    .map(m=>[+m[1],+m[2],+m[3],+m[4],+m[5],m[6]])};
const plateSolid=(px,py,kind)=>{
  for(const p of parseKind(kind)){
    const dx=p[0]*SX,dy=p[1]*SY,dw=(p[2]-p[0])*SX,dh=(p[3]-p[1])*SY,base=p[4];
    if(p[5]==='arch'){const pw=dw*.24;
      if(py>base-dh*.38&&py<base+6&&((px>dx&&px<dx+pw)||(px>dx+dw-pw&&px<dx+dw)))return true}
    else if(p[5]==='tent'){
      if(px>dx+dw*.16&&px<dx+dw*.84&&py>base-dh*.34&&py<base+6)return true}
    else if(Math.abs(px-(dx+dw/2))<dw*.13&&py>base-dh*.30&&py<base+6)return true}
  const fy=kind==='hub'?933:911;
  return ((px-1024)/104)**2+((py-fy)/58)**2<1};
ok(plateSolid(1024,933,'hub'),'centre fire basin solid');
ok(!plateSolid(1024,1100,'hub'),'path south of fire open');
ok(plateSolid(100,1000,'hub'),'west root pillar solid');
ok(!plateSolid(256,1000,'hub'),'west arch opening open');
ok(!plateSolid(1024,1700,'hub'),'south gate opening open');
ok(plateSolid(760,1750,'hub'),'south root pillar solid');
ok(fs.readFileSync('assets/danger-separate-v1161.js','utf8').includes('__plateSolid1243'),'zone plate collision wired');
/* version sync */
const assets=[...idx.matchAll(/\?v=(\d+)/g)].map(m=>m[1]);
ok(idx.includes('etranom-build" content="2026-12-25-etranom-v1243"'),'meta v1243');
ok(idx.includes("BUILD='2026-12-25-etranom-v1243'"),'BUILD v1243');
ok(assets.filter(v=>v==='1243').length===142,'all 142 assets ?v=1243');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
