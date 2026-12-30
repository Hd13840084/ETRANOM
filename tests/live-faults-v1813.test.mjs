import fs from 'node:fs';import crypto from 'node:crypto';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),obj=fs.readFileSync('assets/interiors-objects-3d-v1766.js','utf8'),guild=fs.readFileSync('assets/guild-objects-v1764.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1813.json','utf8'));
ok(idx.includes('content="2026-12-30-etranom-v1813"')&&main.includes("BUILD='2026-12-30-etranom-v1813'")&&sw.includes("CACHE='etranom-assets-v1813'"),'version stamps v1813');
ok(idx.includes("fetch('assets/preload-manifest-v1813.json?v=1813")&&idx.includes("_j1657.version!=='v1813'")&&!idx.includes('preload-manifest-v1812'),'manifest fetch/expected v1813 no stale stamp');
ok(man.version==='v1813'&&man.count===man.files.length&&man.count===1174&&man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest v1813 count/total');
for(const f of man.files){const d=fs.readFileSync(f.u);ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u)}
ok(obj.includes('OBJECT1813')&&obj.includes('objectPolys1813'),'object exact silhouette solid all interiors');
ok(guild.includes('OBJECT1813'),'guild tables/counter silhouette solid');
{const m=obj.match(/const OBJECT1813=(\{.*?\});\n/);const op=JSON.parse(m[1]);
 const inside=(px,py,poly)=>{let ins=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))ins=!ins}return ins};
 const smith=(x,y)=>op.smith.some(poly=>inside(x,y,poly));
 ok(smith(500,450)&&smith(500,600),'smith painted furnace solid');
 ok(smith(670,660)&&smith(670,720),'smith painted anvil/stump solid');
 ok(!smith(560,820)&&!smith(560,1000)&&!smith(704,1490)&&!smith(704,1600),'smith work/talk/exit lane open');
 ok(Object.keys(op).length>=25&&Object.values(op).reduce((a,v)=>a+v.length,0)>=150,'object silhouettes 25 interiors 150+ objects');
 const sm=op['iron-smelter'];ok(sm.some(p=>inside(380,300,p)),'iron-smelter furnace solid');}
ok(!main.includes("hero.y>=1600&&Math.abs(hero.x-(indoorSize().exitX||704))<66"),'no walk-south auto-exit');
ok(main.includes("near.type==='exit'){entranceAnim={b:curB,mode:'exit'"),'exit only by interact button');
ok(main.includes('_exitSpot1813')&&main.includes('[ex,ey+78]'),'exit front-door point first + cached');
ok(obj.includes('new Uint8Array(352*440)'),'fps typed-array solid cache');
ok(guild.includes('ex-72')&&guild.includes('ey-152'),'guild cover hero-box crop fps');
ok(main.includes('_fpsRing1527.filter(t=>t>now-1000).length'),'badge instant from same ring');
console.log(total-fail+'/'+total);process.exit(fail?1:0);
