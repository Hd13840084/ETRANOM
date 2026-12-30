import fs from 'node:fs';import crypto from 'node:crypto';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),obj=fs.readFileSync('assets/interiors-objects-3d-v1766.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1816.json','utf8'));
ok(idx.includes('content="2026-12-30-etranom-v1816"')&&main.includes("BUILD='2026-12-30-etranom-v1816'")&&sw.includes("CACHE='etranom-assets-v1816'"),'version stamps v1816');
ok(idx.includes("fetch('assets/preload-manifest-v1816.json?v=1816")&&idx.includes("_j1657.version!=='v1816'")&&!idx.includes('preload-manifest-v1815'),'manifest fetch/expected v1816 no stale stamp');
ok(man.version==='v1816'&&man.count===man.files.length&&man.count===1174&&man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest v1816 count/total');
for(const f of man.files){const d=fs.readFileSync(f.u);ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u)}
/* armour base + east structure exact solid; furnace/ingot solid with
   accessible approach path (BFS footprint-free from exit) */
{const get=n=>JSON.parse(obj.match(new RegExp('const '+n+'=(\\{.*?\\});\\n'))[1]);
 const data=get('DATA1766').smith;
 const polys=[...get('COUNTER1812').smith,...get('OBJECT1813').smith,...get('OBJECT1814').smith,...get('OBJECT1815').smith,...get('OBJECT1816').smith,...(data.walls||[]),...(data.foot||[])];
 const inside=(px,py,poly)=>{let ins=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))ins=!ins}return ins};
 const solid=(x,y)=>x<64||x>1344||y<250||y>1748||polys.some(p=>inside(x,y,p))||data.layers.some(l=>/crystal/.test(l[6])&&x>l[1]+6&&x<l[1]+l[3]-6&&y>l[2]+l[4]*.42&&y<l[5]);
 const foot=(x,y)=>[[0,0],[-24,0],[24,0],[0,-12],[0,12],[-18,-9],[18,-9],[-18,9],[18,9]].some(([dx,dy])=>solid(x+dx,y+dy));
 ok(solid(1200,1210),'lower armour wooden base front solid (was standable from south)');
 ok(solid(1300,1030)&&solid(1330,1150),'between armours + east crates/lantern structure solid');
 ok(solid(500,450)&&solid(840,440)&&solid(670,680),'furnace + ingot pile + anvil bodies solid');
 ok(!foot(560,820)&&!foot(560,1000)&&!foot(704,1490)&&!foot(1200,1260),'work/talk/exit/south-of-base lanes open, no invisible wall');
 const seen=new Set(['704,1600']),q=[[704,1600]];
 while(q.length){const [x,y]=q.pop();for(const [dx,dy] of [[8,0],[-8,0],[0,8],[0,-8]]){const n=[x+dx,y+dy],k=n.join(',');
   if(!seen.has(k)&&n[0]>=64&&n[0]<=1344&&n[1]>=250&&n[1]<=1748&&!foot(n[0],n[1])){seen.add(k);q.push(n)}}}
 const reach=(x,y)=>[...seen].some(k=>{const [a,b]=k.split(',').map(Number);return Math.abs(a-x)<=8&&Math.abs(b-y)<=8});
 ok(reach(544,704),'accessible path exit -> furnace/anvil gap (direct collision testable)');
 ok(reach(840,584),'accessible path exit -> ingot pile south face');
 ok(reach(560,824)&&reach(560,1000)&&reach(704,1496),'work/talk/exit reachable');}
/* alpha-exact depth: cover only inside layer alpha, body visible in front/beside */
ok(obj.includes('function alphaAt1816')&&obj.includes('function behind1816'),'alpha mask depth gate');
ok(obj.includes('const behind=behind1816(bid,hero.x,hero.y)'),'no bbox-only cover hiding body under crystal/counter');
ok(!obj.includes('d.layers.some(l=>hero.y<l[5]-2'),'old bbox behind test deleted');
/* FPS: interior plate exact-camera cache like city, no giant fill under plate */
ok(main.includes('drawPlateView(im,{x:(viewBox.x0+viewBox.x1)/2'),'interior plate overscan cache 1:1 blit');
ok(main.includes("if(!plateReady(im)){x.fillStyle='#2a1c12'"),'no giant fill under ready interior plate');
console.log(total-fail+'/'+total);process.exit(fail?1:0);
