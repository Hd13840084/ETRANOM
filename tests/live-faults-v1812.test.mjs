import fs from 'node:fs';import crypto from 'node:crypto';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),obj=fs.readFileSync('assets/interiors-objects-3d-v1766.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1812.json','utf8'));
ok(idx.includes('content="2026-12-30-etranom-v1812"')&&main.includes("BUILD='2026-12-30-etranom-v1812'")&&sw.includes("CACHE='etranom-assets-v1812'"),'version stamps v1812');
ok(idx.includes("fetch('assets/preload-manifest-v1812.json?v=1812")&&idx.includes("_j1657.version!=='v1812'")&&!idx.includes('preload-manifest-v1811'),'manifest fetch/expected v1812 no stale stamp');
ok(man.version==='v1812'&&man.count===man.files.length&&man.count===1174&&man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest v1812 count/total');
for(const f of man.files){const d=fs.readFileSync(f.u);ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u)}
ok(idx.includes('body.perf-low1422:not(.panel-open) #panelWrap{content-visibility:hidden}'),'dialogue panel never hidden by perf-low');
ok(!idx.includes('body.perf-low1422 #panelWrap{content-visibility:hidden}'),'old open-panel hiding rule gone');
ok(main.includes("e.code==='KeyM'")&&main.includes("classList.remove('miniBig1583')")&&main.includes("classList.add('miniBig1583')"),'map Escape/M close, M open');
ok(main.includes("scene==='in'&&hero.y<1250")&&main.includes('hero.y=1490'),'spawn visible exit floor');
ok(obj.includes('COUNTER1812')&&obj.includes('counterPolys1812'),'counter exact silhouette solid');
ok(obj.includes('/crystal/.test(l[6])')&&obj.includes('py>l[2]+l[4]*.42'),'crystal body solid kept');
ok(obj.includes('_solidCache1812')&&obj.includes('ex-72')&&obj.includes('ey-152'),'fps solid cache + hero-box depth crop');
{const m=obj.match(/const COUNTER1812=(\{.*?\});/s);const cp=JSON.parse(m[1]);
 const inside=(px,py,poly)=>{let ins=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))ins=!ins}return ins};
 const smith=(x,y)=>cp.smith.some(poly=>inside(x,y,poly));
 ok(smith(300,760)&&smith(300,700)&&smith(450,720),'smith counter top surface solid');
 ok(!smith(560,1000)&&!smith(520,820)&&!smith(704,1490),'smith talk side + exit lane open');
 ok(Object.keys(cp).length>=25,'counter silhouette all interiors');}
ok(obj.includes('polys1766')&&obj.includes('depth cover cropped to the hero body box'),'fps bbox reject + hero-box depth crop');
ok(main.includes('_fpsRing1527.filter(t=>t>now-1000).length'),'badge instant from same ring');
console.log(total-fail+'/'+total);process.exit(fail?1:0);
