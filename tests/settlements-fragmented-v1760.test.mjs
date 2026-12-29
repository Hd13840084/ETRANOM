import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,n)=>{if(c){pass++;console.log('ok',n)}else{fail++;console.log('FAIL',n)}};
const mod=fs.readFileSync('assets/settlements-half-city-v1755.js','utf8');
ok(mod.includes("'-front'"),'front alpha plate used for depth');
ok(!mod.includes('x.drawImage(plate,bx[0]/K'),'no rectangular plate crop over hero');
ok(mod.includes('x.drawImage(front,bx[0]/K'),'depth cover is exact alpha building body');
ok(mod.includes('n.range=Math.min'),'NPC wander clamped south of door');
for(const sid of ['grainfield','rootwood','ironhollow'])
 for(const suf of ['-front.webp','-front-night.webp']){
  const p=`assets/settlements/${sid}${suf}`;
  ok(fs.existsSync(p)&&fs.statSync(p).size>50000,'front plate '+p);
 }
const idx=fs.readFileSync('index.html','utf8');
ok(idx.includes('etranom-build" content="2026-12-29-etranom-v1760"'),'index build v1760');
ok(idx.includes('assets/preload-manifest-v1760.json?v=1760'),'manifest fetch v1760');
ok(fs.readFileSync('assets/main.js','utf8').includes("BUILD='2026-12-29-etranom-v1760'"),'main BUILD v1760');
ok(fs.readFileSync('sw.js','utf8').includes('etranom-assets-v1760'),'sw cache v1760');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1760.json','utf8'));
ok(man.version==='v1760'&&man.count===man.files.length&&man.count===537,'manifest v1760 count 537');
ok(man.files.every(f=>fs.existsSync(f.u)),'every manifest file exists');
for(const p of ['assets/main.js','assets/settlements-half-city-v1755.js','assets/settlements/grainfield-front.webp','assets/settlements/rootwood-front-night.webp','assets/settlements/ironhollow-front.webp']){
 const f=man.files.find(x=>x.u===p),d=fs.readFileSync(p);
 ok(f&&f.s===d.length&&f.h===crypto.createHash('sha256').update(d).digest('hex').slice(0,16),'manifest hash '+p);
}
// BFS: replicate solidAt from module BOX fractions
const BOX={
 grainfield:{center:[.5,.4],b:{'grain-mill':[.245,.03,.365,.27,.325],'grain-bakery':[.43,.035,.575,.225,.485],'grain-granary':[.645,.06,.79,.27,.695],'grain-farmhouse':[.035,.27,.175,.47,.145],'grain-herbhouse':[.145,.52,.315,.75,.255],'grain-barn':[.63,.48,.845,.71,.665]}},
 rootwood:{center:[.5,.41],b:{'root-hunters':[.155,.04,.34,.3,.285],'root-sawmill':[.615,.05,.865,.27,.765],'root-carpenter':[.02,.27,.205,.5,.145],'root-apiary':[.155,.56,.335,.84,.285],'root-herbalist':[.675,.5,.885,.74,.725]}},
 ironhollow:{center:[.5,.45],b:{'iron-smelter':[.155,.045,.375,.3,.305],'iron-mine':[.645,.07,.865,.3,.745],'iron-stonecutter':[.03,.3,.225,.55,.165],'iron-hall':[.125,.57,.375,.85,.305],'iron-cartwright':[.685,.47,.905,.73,.765]}}};
const W=2550,H=1913;
for(const sid in BOX){
 const doors={};const boxes=Object.entries(BOX[sid].b).map(([id,v])=>{doors[id]=[v[4]*W,v[3]*H];return[id,v[0]*W,v[1]*H,v[2]*W,v[3]*H]});
 const center=[BOX[sid].center[0]*W,BOX[sid].center[1]*H];
 const solid=(px,py)=>{const lane=Math.abs(px-1275)<95&&py>1500;
  if(px<70||px>W-70||py<70||(py>H-70&&!lane))return true;
  for(const[id,x0,y0,x1,y1]of boxes){const bw=x1-x0;
   if(px<x0+bw*.12||px>x1-bw*.12||py<y0+(y1-y0)*.22||py>y1+2)continue;
   if(Math.abs(px-doors[id][0])<46&&py>y1-70)continue;return true}
  return ((px-center[0])/120)**2+((py-(center[1]+25))/55)**2<1};
 const step=25,gw=Math.ceil(W/step),gh=Math.ceil(H/step),seen=new Uint8Array(gw*gh),q=[[1275,1660]];
 seen[Math.floor(1660/step)*gw+Math.floor(1275/step)]=1;
 while(q.length){const[px,py]=q.pop();
  for(const[dx,dy]of[[step,0],[-step,0],[0,step],[0,-step]]){const nx=px+dx,ny=py+dy;
   if(nx<0||ny<0||nx>=W||ny>=H)continue;const i=Math.floor(ny/step)*gw+Math.floor(nx/step);
   if(seen[i]||solid(nx,ny))continue;seen[i]=1;q.push([nx,ny])}}
 const reach=(px,py)=>{for(let r=0;r<4;r++)for(let a=0;a<8;a++){
   const nx=px+Math.cos(a/8*6.283)*r*step,ny=py+Math.sin(a/8*6.283)*r*step;
   if(nx>=0&&ny>=0&&nx<W&&ny<H&&seen[Math.floor(ny/step)*gw+Math.floor(nx/step)])return true}return false};
 for(const id in doors)ok(reach(doors[id][0],doors[id][1]+40),sid+' door reachable '+id);
 ok(reach(center[0],center[1]+150),sid+' centre reachable');
 ok(reach(1275,1800),sid+' south gate reachable');
}
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
