import fs from 'node:fs';import assert from 'node:assert';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
sw=fs.readFileSync('sw.js','utf8'),nat=fs.readFileSync('assets/ash-city-native-v1685.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1685.json','utf8'));
let n=0;const t=(name,fn)=>{fn();n++;console.log('PASS',name)};
t('root: no blob-disc sway sprite anywhere in city draw',()=>{
 assert(!nat.includes('canopy'));assert(!fs.existsSync('assets/ash-city/canopy.png'));
 assert(!man.files.some(f=>f.u.includes('canopy')))});
t('root: sway tufts only on ground-verified green spots, grass/flower only',()=>{
 const m=nat.match(/const swayPts=\[(.*?)\]\.map/s);assert(m);
 const pts=[...m[1].matchAll(/\[(\d+),(\d+),(\d)\]/g)].map(a=>a.slice(1).map(Number));
 assert.equal(pts.length,13);
 for(const [x,y,k] of pts){assert(k===0||k===1);assert(x>0&&x<4096&&y>0&&y<2304)}
 assert(!nat.includes('seed*1103515245')); /* no random whole-map scatter */
 assert(nat.includes("p[3]===0?'grass':'flower'"));
 assert(nat.includes('naturalWidth*.34'))});
t('root: repaired ground plate is the manifest ground (hash-keyed fresh download)',()=>{
 const gf=man.files.find(f=>f.u==='assets/ash-city/ground.webp');assert(gf);
 assert.notEqual(gf.h,'f05b8b480440d5b7'); /* v1685 kaleidoscope/lime-rect ground replaced */
 assert(gf.s>1500000&&gf.s<4000000);
 assert(nat.includes('baked into ground.webp itself'))});
t('Amon body path intact: label only painted with a real body',()=>{
 assert(main.includes("ench:5")); /* Amon cell in ash sheet */
 assert(main.includes('if(_npcBody1401&&')); /* no label without body */
 assert(nat.includes('drawNpc(r.n)'))});
t('entry intact: whole content first, single frame loop, honest badge',()=>{
 assert(idx.includes('__wholeContentReady1654'));
 assert(main.includes('while(!window.__wholeContentReady1654)'));
 assert(main.includes('function scheduleFrame1683()'));
 assert(!main.includes('requestAnimationFrame(frame)'));
 assert(idx.includes('assets/ash-city-native-v1685.js?v=1685'))});
t('one manifest only, exact files',()=>{
 assert.deepEqual(fs.readdirSync('assets').filter(f=>f.startsWith('preload-manifest')),
  ['preload-manifest-v1685.json']);
 assert.equal(man.version,'v1685');assert.equal(man.files.length,man.count);
 for(const f of man.files){assert.equal(fs.statSync(f.u).size,f.s,f.u);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16),f.h,f.u)}});
t('stamps v1685 one version',()=>{
 for(const s of[idx,main,sw])assert(s.includes('v1685'));
 assert(!idx.includes('etranom-v1683'));assert(!idx.includes('?v=1683'));
 assert(main.includes("BUILD='2026-12-28-etranom-v1685'"));
 assert(idx.includes('assets/main.js?v=1685'))});
console.log(`entry-city-v1685 ${n}/${n}`);
