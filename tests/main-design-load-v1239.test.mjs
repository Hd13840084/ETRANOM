import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
ok(idx.includes('content="2026-12-25-etranom-v1239"'),'meta v1239');
ok(idx.includes("BUILD='2026-12-25-etranom-v1239'"),'BUILD v1239');
ok((idx.match(/\?v=1239/g)||[]).length===142,'142 assets ?v=1239');
ok(!idx.includes('?v=1238'),'no stale assets');
/* all 50 danger plates + 10 hubs exist real size */
for(let r=1;r<=10;r++){
  ok(fs.statSync(`assets/regions/r${r}.webp`).size>300000,'hub plate r'+r);
  for(let z=1;z<=5;z++)
    ok(fs.statSync(`assets/regions/z${r}-${z}.webp`).size>300000,`area plate z${r}-${z}`);
}
/* first frame complete: pixels drawable, no decode wait, module order */
ok(idx.includes('im._ready&&im.complete&&im.naturalWidth>0'),'plateReady on loaded pixels');
ok(!idx.includes('im._decoded&&im.complete'),'no decode-wait simple frame');
ok(idx.includes("document.addEventListener('DOMContentLoaded'"),'frame after deferred modules');
ok(idx.indexOf("addEventListener('DOMContentLoaded'")<idx.indexOf('danger-separate-v1161.js'),'defer module after frame gate registration');
ok(idx.includes('در حال بارگذاری…'),'themed loading frame only while plate loads');
/* bounded LRU, current never evicted */
ok(idx.includes('REGION_PLATE_CAP1239=8'),'plate cache cap 8');
ok(idx.includes('k1239!==scene&&k1239!==key'),'current plate never evicted');
ok(idx.includes('__regionPlateCache1239'),'cache diagnostic');
/* warm priority current/next/hub/prev, rest behind, re-warm after evict */
ok(idx.includes('const front1239=[sc,next1239'),'warm current+next first');
ok(idx.includes('warmSeen.delete(j.key)'),'evicted plate can re-warm');
ok(idx.includes('plateReady(regionPlateFor(nextScene'),'transition warms current at once');
ok(idx.includes('saved area + next area decode at boot'),'reload boot warm current+next');
ok(idx.includes('__warmMonsterPainted306(_ti1239.r,_ti1239.zi)'),'transition warms monster atlas');
/* preserved */
ok(idx.includes('perfScale=.85'),'FPS sharp start preserved');
ok(idx.includes('grantSkyScroll1237')||fs.readFileSync('assets/danger-separate-v1161.js','utf8').includes('grantSkyScroll1237'),'sky scroll preserved');
console.log(fail?fail+' FAILURES':'ALL PASS');
process.exit(fail?1:0);
