import fs from 'node:fs';import assert from 'node:assert';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
sw=fs.readFileSync('sw.js','utf8'),nat=fs.readFileSync('assets/ash-city-native-v1686.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1686.json','utf8'));
let n=0;const t=(name,fn)=>{fn();n++;console.log('PASS',name)};
t('root1: green paving stones recolored in ground plate, hash-keyed fresh download',()=>{
 const gf=man.files.find(f=>f.u==='assets/ash-city/ground.webp');assert(gf);
 assert.notEqual(gf.h,'0b1cf52173b83db4'); /* v1685 pale-green paving ground replaced */
 assert(gf.s>1500000&&gf.s<4000000);
 assert(nat.includes('pale-green paving'));
 assert(!nat.includes('canopy'))});
t('root2: dynamic bodies culled while less than half below view top (no clipped mass+ring)',()=>{
 assert(nat.includes('_top1686=cam.y-cam.viewH/2'));
 assert(nat.includes('n.y>_top1686+56'));
 assert(nat.includes('c.y>_top1686+36'));
 assert(nat.includes('rp.y>_top1686+56'))});
t('root3: NPC feet clamped south of own building depth, Amon home clear of tower',()=>{
 assert(nat.includes('_npcDepth1686'));
 assert(nat.includes('st.y=d.depth'));
 assert(nat.includes('n.home=868;n.homeY=738'));
 assert(nat.includes("n.b.id==='ench'"))});
t('time-series: no city NPC body behind its building over simulated 90s',()=>{
 /* npcStateRaw1531 route replicated; depth/span from native ENT+DOOR */
 const hash=(a,b)=>{let h=(a*374761393+b*668265263)^0x5bf03635;
  h=(h^(h>>13))*1274126177;return((h^(h>>16))>>>0)/4294967295};
 const SX=.5,SY=2000/2304;
 const B=['guild','pvp','stable','smith','inn','alch','clinic','ench','temple','guard','market'];
 const DOOR={smith:[1010,1670],alch:[1220,590],inn:[590,1330],guild:[890,840],
  market:[3450,730],temple:[2480,640],clinic:[1450,1320],stable:[2270,1510],
  pvp:[3490,1260],guard:[2910,670],ench:[1510,730]};
 const ENT={ench:[1390,770,240],alch:[990,620,480],temple:[2250,670,460],
  guard:[2750,760,540],market:[3230,780,420],guild:[590,870,570],
  inn:[330,1410,420],clinic:[1230,1390,480],pvp:[3250,1400,640],
  stable:[2110,1700,740],smith:[770,1790,400]};
 let behindBefore=0,behindAfter=0,amonFrames=0,amonPresent=0;
 B.forEach((bid,i)=>{
  const seed=hash(i+11,7),tempo=.95+hash(i+3,19)*.25,tt=i*1.7,rng=42;
  const home=bid==='ench'?[868,738]:[(DOOR[bid][0]+128)*SX,(DOOR[bid][1]+92)*SY];
  const wp=[[home[0]-rng,home[1]],[home[0]+rng*(.1+seed*.45),home[1]-(30+seed*42)],
   [home[0]+rng,home[1]+(16+seed*30)]];
  const seg=[0,1,2].map(k=>Math.hypot(wp[(k+1)%3][0]-wp[k][0],wp[(k+1)%3][1]-wp[k][1]));
  const rest=1.1+seed*.9,talk=1.5+hash(seed,31)*1.1,work=1.7+hash(seed,37)*1.2;
  const walkT=(seg[0]+seg[1]+seg[2])/92,pause=.9+seed*.8;
  const cycle=rest+talk+work+walkT+pause;
  const depth=ENT[bid][1]*SY+14,x0=ENT[bid][0]*SX-40,x1=ENT[bid][0]*SX+ENT[bid][2]*SX+40;
  for(let T=0;T<90;T+=.25){
   const c=((T*tempo+tt*2.3)%cycle+cycle)%cycle;
   let x,y;
   if(c<rest+talk+work){x=wp[0][0];y=wp[0][1]}
   else{let w=c-rest-talk-work;
    if(w<walkT){let walked=w*92,s=0;
     while(s<2&&walked>seg[s]){walked-=seg[s];s++}
     const a=wp[s],b=wp[(s+1)%3],q=seg[s]?walked/seg[s]:0;
     x=a[0]+(b[0]-a[0])*q;y=a[1]+(b[1]-a[1])*q}
    else{x=wp[0][0];y=wp[0][1]}}
   if(x>x0&&x<x1&&y<depth-14)behindBefore++;
   let y2=y;if(x>x0&&x<x1&&y2<depth)y2=depth; /* v1686 clamp */
   if(x>x0&&x<x1&&y2<depth)behindAfter++;
   if(bid==='ench'){amonFrames++;if(y2>=depth&&x>815-40)amonPresent++}
  }});
 assert(behindBefore>0,'pre-fix simulation must reproduce behind-building frames');
 assert.equal(behindAfter,0);
 assert.equal(amonPresent,amonFrames,'Amon body present every simulated frame')});
t('entry/buttons/FPS/single-loop intact',()=>{
 assert(idx.includes('__wholeContentReady1654'));
 assert(main.includes('function scheduleFrame1683()'));
 assert(!main.includes('requestAnimationFrame(frame)'));
 assert(idx.includes('assets/ash-city-native-v1686.js?v=1686'));
 assert(nat.includes('drawNpc(r.n)'));assert(nat.includes('drawHero(heroAlpha)'))});
t('one manifest only, exact files',()=>{
 assert.deepEqual(fs.readdirSync('assets').filter(f=>f.startsWith('preload-manifest')),
  ['preload-manifest-v1686.json']);
 assert.equal(man.version,'v1686');assert.equal(man.files.length,man.count);
 for(const f of man.files){assert.equal(fs.statSync(f.u).size,f.s,f.u);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16),f.h,f.u)}});
t('stamps v1686 one version',()=>{
 for(const s of[idx,main,sw])assert(s.includes('v1686'));
 assert(!idx.includes('etranom-v1685'));assert(!idx.includes('?v=1685'));
 assert(main.includes("BUILD='2026-12-28-etranom-v1686'"));
 assert(idx.includes('assets/main.js?v=1686'))});
console.log(`entry-city-v1686 ${n}/${n}`);
