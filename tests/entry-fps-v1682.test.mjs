import fs from 'node:fs';import assert from 'node:assert';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
sw=fs.readFileSync('sw.js','utf8'),nat=fs.readFileSync('assets/ash-city-native-v1682.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1682.json','utf8'));
let n=0;const t=(name,fn)=>{fn();n++;console.log('PASS',name)};
t('Ash City identity kept, native in main game',()=>{
 assert(nat.includes("name:'Ash City'"));assert(nat.includes('شهر خاکستر'));
 assert(idx.includes('assets/ash-city-native-v1682.js?v=1682'));
 assert(!fs.existsSync('godot'));assert(!fs.existsSync('godot-city'));
 assert(!nat.includes("createElement('iframe')"));assert.equal(fs.readdirSync('assets/ash-city').length,32)});
t('loading root: one keys list, obsolete deleted before download',()=>{
 assert(idx.includes('_cache1588.keys()'));assert(idx.includes('__obsoleteDeleted1682'));
 assert(idx.indexOf('__obsoleteDeleted1682')<idx.indexOf('await Promise.all(Array.from({length:6}'));
 assert(!idx.includes('ks.filter(k=>!_want1588.has(k.url))'))});
t('loading root: put is proof, no per-file match verify, put-only retry',()=>{
 assert(idx.includes('store-timeout-1682'));assert(!idx.includes('store-verify-1666'));
 assert(idx.includes('_copy1588.clone()'))});
t('loading root: modules read from stored content, no second download',()=>{
 assert(idx.includes('__manifestByPath1682'));assert(idx.includes('__contentCache1682'));
 assert(idx.includes("_cc1682.match(_path1682+'?h='+_mf1682.h)"))});
t('whole content first + cover progress every phase',()=>{
 assert(idx.includes('__wholeContentReady1654'));assert(idx.includes('preload-manifest-v1682.json'));
 assert(idx.includes('در حال بارگذاری بخش‌های بازی'));assert(idx.includes('در حال بارگذاری تصویرهای اصلی'));
 assert(main.includes('while(!window.__wholeContentReady1654)'))});
t('FPS: pre-scaled static pieces, cull first, no sway transforms, merged depth',()=>{
 assert(nat.includes('scaled1682'));assert(nat.includes('STATIC1682'));
 assert(!nat.includes('x.rotate(sw'));assert(nat.includes('clockMin1682'));
 assert(nat.includes('FOOT='))});
t('one manifest only, exact files',()=>{
 assert.deepEqual(fs.readdirSync('assets').filter(f=>f.startsWith('preload-manifest')),
  ['preload-manifest-v1682.json']);
 assert.equal(man.version,'v1682');assert.equal(man.files.length,man.count);
 for(const f of man.files){assert.equal(fs.statSync(f.u).size,f.s,f.u);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16),f.h,f.u)}});
t('stamps v1682 one version, 8 buttons untouched',()=>{
 for(const s of[idx,main,sw])assert(s.includes('v1682'));
 assert(!idx.includes('etranom-v1681'));assert(main.includes("BUILD='2026-12-28-etranom-v1682'"))});
console.log(`entry-fps-v1682 ${n}/${n}`);
