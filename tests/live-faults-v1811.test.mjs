import fs from 'node:fs';import crypto from 'node:crypto';
let fail=0,total=0;const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),obj=fs.readFileSync('assets/interiors-objects-3d-v1766.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1811.json','utf8'));
ok(idx.includes('content="2026-12-30-etranom-v1811"')&&main.includes("BUILD='2026-12-30-etranom-v1811'")&&sw.includes("CACHE='etranom-assets-v1811'"),'version stamps v1811');
ok(idx.includes("fetch('assets/preload-manifest-v1811.json?v=1811")&&idx.includes("_j1657.version!=='v1811'")&&!idx.includes('v1810'),'manifest fetch/expected v1811 no stale stamp');
ok(man.version==='v1811'&&man.count===man.files.length&&man.count===1174&&man.totalBytes===man.files.reduce((a,f)=>a+f.s,0),'manifest v1811 count/total');
for(const f of man.files){const d=fs.readFileSync(f.u);ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u)}
ok(idx.includes('body.perf-low1422:not(.panel-open) #panelWrap{content-visibility:hidden}'),'dialogue panel never hidden by perf-low');
ok(!idx.includes('body.perf-low1422 #panelWrap{content-visibility:hidden}'),'old open-panel hiding rule gone');
ok(main.includes("e.code==='KeyM'")&&main.includes("classList.remove('miniBig1583')")&&main.includes("classList.add('miniBig1583')"),'map Escape/M close, M open');
ok(main.includes("scene==='in'&&hero.y<1250")&&main.includes('hero.y=1490'),'spawn visible exit floor');
ok(obj.includes('/counter|crystal/.test(l[6])')&&obj.includes('py>l[2]+l[4]*.42'),'counter/crystal body solid');
ok(obj.includes('polys1766')&&obj.includes('crop depth redraw'),'fps bbox reject + cropped depth redraw');
ok(main.includes('_fpsRing1527.filter(t=>t>now-1000).length'),'badge instant from same ring');
console.log(total-fail+'/'+total);process.exit(fail?1:0);
