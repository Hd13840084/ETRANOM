import fs from 'node:fs';import crypto from 'node:crypto';
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:fail++;console.log((c?'ok ':'FAIL ')+m)};
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8'),rem=fs.readFileSync('assets/interiors-remaining-v1739.js','utf8');
ok(main.includes("BUILD='2026-12-29-etranom-v1759'"),'badge v1759');
ok(idx.includes('2026-12-29-etranom-v1759')&&idx.includes('preload-manifest-v1759.json'),'index v1759');
ok(idx.includes('interiors-remaining-v1739.js?v=1759'),'temple geometry module cache-bust v1759');
ok(sw.includes("CACHE='etranom-assets-v1759'"),'sw v1759');
ok(main.includes("name:'معبد عناصر سنا'")&&main.includes("sec:['۱۶ عنصر','دعا','نذری']"),'temple identity 16 elements');
ok(main.includes('temple:{keeper:[950,1181],guest:[520,1208]}'),'Sena behind east counter, guest west aisle');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1759.json','utf8'));
ok(man.version==='v1759'&&man.count===531&&man.count===man.files.length,'manifest v1759 '+man.count);
for(const p of ['assets/interiors/temple.webp','assets/interiors-remaining-v1739.js','assets/main.js','index.html']){
 const b=fs.readFileSync(p),e=man.files.find(f=>f.u===p);
 if(e)ok(e.s===b.length&&e.h===crypto.createHash('sha256').update(b).digest('hex').slice(0,16),p+' in manifest exact');
 else ok(p==='index.html',p+' manifest entry presence');
}
const plate=fs.readFileSync('assets/interiors/temple.webp');
ok(plate.length>500000&&plate.length<1200000,'temple plate size sane '+plate.length);
// temple CFG geometry: keeper/guest/solids measured on the approved design
const m=rem.match(/temple:\{keeper:\[(\d+),(\d+)\],guest:\[(\d+),(\d+)\][\s\S]*?solids:(\[\[[\s\S]*?\]\]),/);
ok(!!m,'temple cfg parsed');
const keeper=[+m[1],+m[2]],guest=[+m[3],+m[4]],solids=JSON.parse(m[5]);
ok(keeper[0]===950&&keeper[1]===1181,'keeper behind east counter');
const solid=(x,y)=>{if(x<54||x>1354||y<260||y>1732)return true;const u=x/1408,v=y/1760;return solids.some(r=>u>r[0]&&u<r[2]&&v>r[1]&&v<r[3]+.006)};
const pts={landing:[704,1490],talk:[850,1450],guest,carpet:[704,1000],east:[1150,1050],west:[300,1050],exit:[704,1660]};
for(const k in pts)ok(!solid(...pts[k]),k+' open floor, no invisible wall');
ok(!solid(...keeper),'keeper standable behind counter');
ok(solid(950,1350),'counter body solid between hero and Sena');
ok(solid(704,800),'altar dais solid');
const bfs=(a,b)=>{const q=[a],seen=new Set([a.join(',')]);while(q.length){const[x,y]=q.shift();if(Math.abs(x-b[0])<=16&&Math.abs(y-b[1])<=16)return true;for(const[dx,dy]of[[16,0],[-16,0],[0,16],[0,-16]]){const n=[x+dx,y+dy],k=n.join(',');if(!seen.has(k)&&!solid(...n)){seen.add(k);q.push(n)}}}return false};
for(const k of['talk','guest','carpet','east','west','exit'])ok(bfs(pts.landing,pts[k]),'path landing -> '+k+' open');
ok(Math.hypot(850-keeper[0],1450-(keeper[1]+92))<230,'talk across counter in range');
console.log(`${pass}/${pass+fail}`);process.exit(fail?1:0);
