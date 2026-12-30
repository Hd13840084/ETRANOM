import fs from 'node:fs';import crypto from 'node:crypto';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),obj=fs.readFileSync('assets/interiors-objects-3d-v1766.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1815.json','utf8'));
ok(idx.includes('content="2026-12-30-etranom-v1815"')&&main.includes("BUILD='2026-12-30-etranom-v1815'")&&sw.includes("CACHE='etranom-assets-v1815'"),'version stamps v1815');
ok(idx.includes("fetch('assets/preload-manifest-v1815.json?v=1815")&&idx.includes("_j1657.version!=='v1815'")&&!idx.includes('preload-manifest-v1814'),'manifest fetch/expected v1815 no stale stamp');
ok(man.version==='v1815'&&man.count===man.files.length&&man.count===1174&&man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest v1815 count/total');
for(const f of man.files){const d=fs.readFileSync(f.u);ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u)}
/* depen root: centre free = no teleport across ingot/crystal/rack */
ok(main.includes('if(!solidAt(px,py))return null;')&&main.includes('st=Math.min(5,d)'),'depen centre-free null + 5u step, never jump across body');
ok(!main.includes('56*((ex-px)*ux'),'old r-56 alignment teleport deleted');
/* weapon rack + armour stands exact visible solid, lanes open */
{const m=obj.match(/const OBJECT1815=(\{.*?\});\n/);const op=JSON.parse(m[1]);
 const inside=(px,py,poly)=>{let ins=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if(((a[1]>py)!==(b[1]>py))&&(px<(b[0]-a[0])*(py-a[1])/(b[1]-a[1])+a[0]))ins=!ins}return ins};
 const smith=(x,y)=>op.smith.some(poly=>inside(x,y,poly));
 ok(smith(1080,450)&&smith(1230,480),'sword+spear rack bodies solid');
 ok(smith(1310,870)&&smith(1200,1070),'armour stands solid');
 ok(!smith(560,820)&&!smith(560,1000)&&!smith(704,1490)&&!smith(704,1600),'work/talk/exit lane open');
 const m4=obj.match(/const OBJECT1814=(\{.*?\});\n/);const o4=JSON.parse(m4[1]);
 const smith4=(x,y)=>o4.smith.some(poly=>inside(x,y,poly));
 ok(smith4(900,460)&&smith4(1000,700),'ingot crystal + grindstone solid kept');}
ok(obj.includes('function objectPolys1814(bid)'),'object bbox precomputed once (FPS)');
/* one exit button: act near-exit hidden inside, own exit button kept */
ok(main.includes("_dupExit1815=scene==='in'&&near&&near.type==='exit'"),'duplicate act exit hidden inside');
ok(idx.includes('id="exitBtn1814"')&&main.includes('window.exitBuilding1814=exitBuilding1814'),'own exit button kept');
/* initial interior exit lands front of same door: live building + door resolve by id */
ok(main.includes('B.find(v=>v.id===S.pbuilding)||ALL_B.find'),'restore live building object not stale ALL_B copy');
ok(ash.includes('B.find(v=>v.id===b.id)')&&ash.includes('_d1815[0]')&&ash.includes('_d1815[1]+14'),'entrance door resolved by id for restored copy');
console.log(total-fail+'/'+total);process.exit(fail?1:0);
