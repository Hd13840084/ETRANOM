import fs from 'node:fs';import crypto from 'node:crypto';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),obj=fs.readFileSync('assets/interiors-objects-3d-v1766.js','utf8'),city=fs.readFileSync('assets/city-interiors-v848.js','utf8'),settle=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1814.json','utf8'));
ok(idx.includes('content="2026-12-30-etranom-v1814"')&&main.includes("BUILD='2026-12-30-etranom-v1814'")&&sw.includes("CACHE='etranom-assets-v1814'"),'version stamps v1814');
ok(idx.includes("fetch('assets/preload-manifest-v1814.json?v=1814")&&idx.includes("_j1657.version!=='v1814'")&&!idx.includes('preload-manifest-v1813'),'manifest fetch/expected v1814 no stale stamp');
ok(man.version==='v1814'&&man.count===man.files.length&&man.count===1174&&man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest v1814 count/total');
for(const f of man.files){const d=fs.readFileSync(f.u);ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u)}
{const m=obj.match(/const OBJECT1814=(\{.*?\});\n/);const op=JSON.parse(m[1]);
 const inside=(px,py,poly)=>{let ins=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))ins=!ins}return ins};
 const smith=(x,y)=>op.smith.some(poly=>inside(x,y,poly));
 ok(smith(1000,700)&&smith(950,760)&&smith(900,830),'painted grindstone wheel/bench/stool solid');
 ok(smith(1350,650)&&smith(900,460)&&smith(470,520),'east/north/furnace crystal clusters solid');
 ok(smith(825,1430)&&smith(1330,1400),'south crystals exact solid');
 ok(!smith(560,820)&&!smith(560,1000)&&!smith(704,1490)&&!smith(704,1600),'work/talk/exit lane open');
 const m3=obj.match(/const OBJECT1813=(\{.*?\});\n/);const o3=JSON.parse(m3[1]);
 const bb=p=>[Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1]))];
 ok(!o3.smith.some(p=>bb(p)[0]===860||bb(p)[0]===1192),'misplaced smith layer polys removed (no invisible wall east floor)');}
ok(idx.includes('id="exitBtn1814"')&&main.includes('window.exitBuilding1814=exitBuilding1814'),'exit own always-available button');
ok(!city.includes('far.far=true')&&!settle.includes('far.far=true'),'no far go-to replacing exit/talk');
ok(main.includes('moveTarget=null;holdTarget=null;camX=hero.x'),'landing front door no stale route camera snap');
ok(main.includes('clearExitSpot(near.b)'),'exit spot precomputed on entry not exit frame');
ok(city.includes('const PAD1420=192')&&settle.includes("shadowBlur=(window.__fpsNow1373||60)>=25?18:0"),'fps backdrop overscan + shadow gate');
ok(main.includes('_fpsRing1527.filter(t=>t>now-1000).length'),'badge instant from same ring');
console.log(total-fail+'/'+total);process.exit(fail?1:0);
