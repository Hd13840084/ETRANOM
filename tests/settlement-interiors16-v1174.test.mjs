import fs from 'node:fs';import crypto from 'node:crypto';
const src=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
const IDS=['grain-mill','grain-bakery','grain-granary','grain-farmhouse','grain-herbhouse','grain-barn','root-hunters','root-sawmill','root-carpenter','root-apiary','root-herbalist','iron-smelter','iron-mine','iron-stonecutter','iron-hall','iron-cartwright'];
/* every building own distinct plate file */
const hashes=new Set();
for(const id of IDS){const f='assets/interiors/'+id+'.webp';
  ok(fs.existsSync(f)&&fs.statSync(f).size>50000,id+' own plate exists');
  hashes.add(crypto.createHash('md5').update(fs.readFileSync(f)).digest('hex'));}
ok(hashes.size===16,'16 plates all distinct (no same template)');
/* own NPC/service/quest in source data */
for(const id of IDS){const m=idx.match(new RegExp("id:'"+id+"'[^}]*"));
  ok(!!m&&/npc:'[^']+'/.test(m[0])&&/svc:'[^']+'/.test(m[0])&&/quest:'[^']+'/.test(m[0]),id+' own npc+service+quest');}
/* geometry: keeper/guest open, guest travel open, BFS spawn->keeper front/guest/north */
const geoSrc=src.match(/const GEO16=\{([\s\S]*?)\n  \};/)[1];
const entries=[...geoSrc.matchAll(/'([\w-]+)':\{keeper:\[([\d.]+),([\d.]+)\],guest:\[([\d.]+),([\d.]+)\](?:,exitU:([\d.]+))?[\s\S]*?solids:\[(.*?)\]\}/g)];
ok(entries.length===16,'GEO16 has 16 buildings');
const solid=(px,py,g,exitx)=>{
  if(px<54||px>1354||py<260||py>1732)return true;
  if(py>1600&&Math.abs(px-exitx)<72)return false;
  if(py>1640)return true;
  const u=px/1408,v=py/1760;
  for(const r of g){const fy=r[3]-(r[3]-r[1])*.42;
    if(u>r[0]+.012&&u<r[2]-.012&&v>fy&&v<r[3]+.012)return true;}
  return false;};
for(const e of entries){
  const [,id,kx0,ky0,gx0,gy0,exitU,sol]=e;
  const kx=+kx0*1408,ky=+ky0*1760,gx=+gx0*1408,gy=+gy0*1760;
  const exitx=(exitU?+exitU:.5)*1408;
  const g=[...sol.matchAll(/\[([\d.]+),([\d.]+),([\d.]+),([\d.]+)\]/g)].map(m=>m.slice(1).map(Number));
  ok(g.length>=3,id+' own furniture solids '+g.length);
  ok(!solid(kx,ky,g,exitx),id+' keeper on open floor');
  ok(!solid(gx,gy,g,exitx),id+' guest on open floor');
  let travel=true;for(let d=-55;d<=55;d+=11)if(solid(gx+d,gy,g,exitx))travel=false;
  ok(travel,id+' guest walk path open (never on furniture)');
  const step=16,start=[Math.round(exitx/step)*step,1680];
  const seen=new Set([start.join(',')]);const q=[start];
  while(q.length){const[x,y]=q.shift();
    for(const[dx,dy]of[[step,0],[-step,0],[0,step],[0,-step]]){
      const n=[x+dx,y+dy],k=n.join(',');
      if(!seen.has(k)&&!solid(n[0],n[1],g,exitx)){seen.add(k);q.push(n);}}}
  const reach=(x,y,r=56)=>[...seen].some(k=>{const[a,b]=k.split(',').map(Number);return Math.hypot(x-a,y-b)<=r});
  ok(reach(kx,ky+92),id+' spawn reaches keeper front (service/quest beside)');
  ok(reach(gx,gy),id+' spawn reaches guest');
  ok(reach(704,360,140),id+' spawn reaches north room (walkable, no void wall)');
  ok(ky-162>200&&gy-162>200,id+' labels above heads inside room');
}
/* v1174 fixes present, city interiors untouched */
ok(src.includes('SCALE861=148'),'scale 148 near city 152');
ok(src.includes('return roomImg1174(b)'),'entrance warm loads own plate, not shared atlas');
ok(!src.includes('return atlas;'),'shared atlas fallback deleted');
ok(src.includes('3000+i*400'),'paced preload one plate per 400ms from 3s');
ok(!src.includes('},16000)'),'16s all-at-once preload deleted');
ok(src.includes('backdrop1174'),'own-room backdrop fills void corners');
ok((src.match(/'(grain|root|iron)-[\w-]+':\[[\d.]+,[\d.]+,'/g)||[]).length===16,'living feature for all 16');
ok(src.includes("hero.y>1580&&Math.abs(hero.x-L.exit[0])<240"),'south keeper/guest talk wins over exit');
ok(fs.readFileSync('assets/city-interiors-v848.js','utf8').includes('SCALE862=152'),'city interiors preserved');
/* version sync */
const assets=[...idx.matchAll(/\?v=(\d+)/g)].map(m=>m[1]);
ok(idx.includes('etranom-build" content="2026-12-24-outside-reset-clash-v1174"'),'meta v1174');
ok(idx.includes("BUILD='2026-12-24-outside-reset-clash-v1174'"),'BUILD v1174');
ok(assets.filter(v=>v==='1174').length===142,'all 142 assets ?v=1174');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
