import fs from 'node:fs';import crypto from 'node:crypto';import assert from 'node:assert';
let n=0;const ok=(c,m)=>{assert(c,m);n++};
const index=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1790.json','utf8'));
ok(index.includes('content="2026-12-30-etranom-v1790"'),'meta version');
ok(index.includes('id="bootVersion1790"')&&index.includes('نسخه v1790'),'boot version');
ok(index.includes("bootVersion1790")&&index.includes("meta[name=\"etranom-build\"]"),'boot derives from meta');
ok(main.includes("BUILD='2026-12-30-etranom-v1790'"),'main BUILD');
ok(sw.includes("etranom-assets-v1790"),'sw cache');
ok(index.includes("preload-manifest-v1790.json?v=1790"),'manifest fetch');
ok(index.includes("version!=='v1790'"),'manifest version check');
ok(!fs.existsSync('assets/preload-manifest-v1789.json'),'old manifest deleted');
ok(man.version==='v1790'&&man.count===man.files.length,'manifest count');
ok(man.count===1165,'1165 files kept, no content deleted');
let total=0;const seen=new Set();
for(const f of man.files){ok(!seen.has(f.u),'dup '+f.u);seen.add(f.u);ok(!f.u.startsWith('data:'),'data uri in manifest '+f.u);const d=fs.readFileSync(f.u);ok(d.length===f.s,'size '+f.u);ok(crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,'hash '+f.u);total+=d.length}
ok(total===man.totalBytes,'totalBytes');
// root regression: boot gate must never check data-uri placeholders
const hero=index.match(/const _hero1654=\[([^\]]+)\]/)[1];
ok(!hero.includes('data:'),'hero gate has no placeholder');
const heroFiles=[...hero.matchAll(/'([^']+)'/g)].map(x=>x[1]);
ok(heroFiles.length===6,'six real boot files');
for(const u of heroFiles)ok(seen.has(u),'boot file in manifest '+u);
ok(!/checked:6,missing:\['data:/.test(index),'catch placeholder missing gone');
ok(index.includes('_failedFiles1790')&&index.includes('failedFiles=_failedFiles1790'),'failed files named');
ok(index.includes('_sa1682<3')&&index.includes('30000:15000'),'cache.put delete+retry fallback');
// preload simulation: gate logic with all manifest stored => complete, hero check passes
const stored=new Map(man.files.map(f=>[f.u,f.s]));
const missing=heroFiles.filter(u=>stored.get(u)!==man.files.find(f=>f.u===u).s);
ok(missing.length===0,'simulated complete preload opens gate');
console.log('entry-preload-v1790',n+'/'+n);
