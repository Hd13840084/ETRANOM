import fs from 'node:fs';import assert from 'node:assert';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
sw=fs.readFileSync('sw.js','utf8'),nat=fs.readFileSync('assets/ash-city-native-v1683.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1683.json','utf8'));
let n=0;const t=(name,fn)=>{fn();n++;console.log('PASS',name)};
t('root: minimap/flush guards check the exact module they call',()=>{
 assert(!main.includes('window.__animFrames1369?window.__animFrames1373.'));
 assert.equal(main.split('window.__animFrames1373?window.__animFrames1373.').length-1,2)});
t('root: one pending frame only, fault cannot double the loop',()=>{
 assert(main.includes('function scheduleFrame1683()'));
 assert(main.includes('if(_framePending1683)return'));
 assert(!main.includes('requestAnimationFrame(frame)'));
 assert.equal(main.split('scheduleFrame1683()').length-1,5)});
t('badge: visible FPS/avg/worst never above ceiling, capacity separate',()=>{
 const a=main.indexOf('function badgeText1481'),b=main.indexOf('/* v1562 badge consistency',a);
 const badgeText1481=eval(main.slice(a,b)+';badgeText1481');
 const txt=badgeText1481(813,671,0,1.5,60,'v1683',0);
 assert(txt.startsWith('FPS 60 ~60 ↓0\n'),txt);
 assert(txt.includes('توان 667'),txt);assert(txt.includes('سقف 60'),txt);
 assert(txt.includes('1.5ms'),txt);
 const slow=badgeText1481(8,10,2,4,60,'v1683',0);
 assert(slow.startsWith('FPS 8 ~10 ↓2\n'),slow);assert(slow.includes('توان 10'),slow)});
t('Ash City native combined, whole content first, 8 buttons untouched',()=>{
 assert(nat.includes("name:'Ash City'"));assert(idx.includes('assets/ash-city-native-v1683.js?v=1683'));
 assert(!fs.existsSync('godot'));assert(!fs.existsSync('godot-city'));
 assert(idx.includes('__wholeContentReady1654'));assert(main.includes('while(!window.__wholeContentReady1654)'))});
t('one manifest only, exact files',()=>{
 assert.deepEqual(fs.readdirSync('assets').filter(f=>f.startsWith('preload-manifest')),
  ['preload-manifest-v1683.json']);
 assert.equal(man.version,'v1683');assert.equal(man.files.length,man.count);
 for(const f of man.files){assert.equal(fs.statSync(f.u).size,f.s,f.u);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16),f.h,f.u)}});
t('stamps v1683 one version',()=>{
 for(const s of[idx,main,sw])assert(s.includes('v1683'));
 assert(!idx.includes('etranom-v1682'));assert(main.includes("BUILD='2026-12-28-etranom-v1683'"));
 assert(idx.includes('assets/main.js?v=1683'))});
console.log(`entry-city-v1683 ${n}/${n}`);
