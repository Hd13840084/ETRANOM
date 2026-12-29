import fs from 'node:fs';
import assert from 'node:assert';
import crypto from 'node:crypto';
const src=fs.readFileSync('assets/guild-objects-v1764.js','utf8');
const index=fs.readFileSync('index.html','utf8');
let pass=0; const ok=(c,m)=>{assert(c,m);pass++};
ok(!src.includes('Math.max(ex-40')&&!src.includes('Math.max(ey-124'),'no rectangular entity clip');
ok(src.includes('x.drawImage(im,l[1],l[2],l[3],l[4])'),'whole exact object redraw');
ok(src.includes('ex<l[1]||ex>l[1]+l[3]'),'trigger only inside object bbox, not beside');
globalThis.window=globalThis;
globalThis.scene='in'; globalThis.curB={id:'guild'};
globalThis.hero={x:670,y:760};
globalThis.solidAt=()=>true;
globalThis.drawInterior=()=>{};
globalThis.drawHero=()=>{}; globalThis.drawHeroRing=()=>{};
let draws=[];
globalThis.x={drawImage:(...a)=>draws.push(a)};
globalThis.Image=class{constructor(){this.complete=true;this.naturalWidth=10}};
window.__cityInteriors862={layout:()=>({keeper:[1225,792]}),guestPos:()=>({x:300,y:1200})};
eval(src);
const G=window.__guildObjects1764;
ok(G.objects===21&&G.noRectangularClip&&G.exactPlatePixels,'flags');
ok(G.wallsImpassable&&G.pathCompletelyFree&&G.noInvisibleWall,'walls/path flags');
// behind map table (base 795): whole object drawn, no clip args
draws=[]; hero.x=670; hero.y=760; drawInterior();
ok(draws.some(a=>a.length===5&&a[1]===446&&a[2]===559&&a[3]===450&&a[4]===236),'behind map table whole object');
// in front of map table: nothing over hero
draws=[]; hero.x=670; hero.y=830; drawInterior();
ok(!draws.some(a=>a[1]===446),'front of map table no cover');
// beside map table (east, within old +40 trigger): no cover
draws=[]; hero.x=920; hero.y=760; drawInterior();
ok(!draws.some(a=>a[1]===446),'beside map table no cover');
// walls impassable, floor free except real collision
ok(G.solid(700,100),'north wall impassable');
ok(G.solid(60,800),'west wall impassable');
ok(!G.solid(704,1100),'carpet centre free');
ok(!G.solid(900,1100),'counter front free');
// BFS entrance -> counter front / centre / north aisle
function bfs(sx,sy,tx,ty){const step=16,seen=new Set(),q=[[sx,sy]];
  const key=(x,y)=>Math.round(x/step)+','+Math.round(y/step);seen.add(key(sx,sy));
  while(q.length){const [x,y]=q.shift();
    if(Math.hypot(x-tx,y-ty)<28)return true;
    for(const [dx,dy] of [[step,0],[-step,0],[0,step],[0,-step]]){
      const nx=x+dx,ny=y+dy;if(nx<40||ny<40||nx>1368||ny>1740)continue;
      const k=key(nx,ny);if(seen.has(k)||G.solid(nx,ny))continue;
      seen.add(k);q.push([nx,ny]);}}
  return false;}
ok(bfs(704,1620,900,1100),'entrance->counter front');
ok(bfs(704,1620,704,1100),'entrance->centre');
ok(bfs(704,1620,704,860),'entrance->north aisle');
// version + manifest
ok(index.includes('guild-objects-v1764.js?v=1764'),'index module');
ok(index.includes('preload-manifest-v1764.json?v=1764'),'index manifest');
ok(fs.readFileSync('assets/main.js','utf8').includes("BUILD='2026-12-29-etranom-v1764'"),'BUILD');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1764.json','utf8'));
ok(man.version==='v1764'&&man.count===man.files.length,'manifest version/count');
for(const f of man.files){const b=fs.readFileSync(f.u);
  ok(b.length===f.s&&crypto.createHash('sha256').update(b).digest('hex').slice(0,16)===f.h,'hash '+f.u);}
console.log(`guild-near-object-v1764 ${pass}/${pass} PASS manifest ${man.count}`);
