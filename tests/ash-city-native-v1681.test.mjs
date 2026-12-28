import fs from 'node:fs';import assert from 'node:assert';import crypto from 'node:crypto';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
sw=fs.readFileSync('sw.js','utf8'),nat=fs.readFileSync('assets/ash-city-native-v1681.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1681.json','utf8'));
let n=0;const t=(name,fn)=>{fn();n++;console.log('PASS',name)};
t('Ash City name/identity kept',()=>{assert(nat.includes("name:'Ash City'"));assert(nat.includes('شهر خاکستر'));
 for(const b of['آهنگری برام','کیمیاگری لیورا','مسافرخانه الا','انجمن ماجراجویان','بازار رن','معبد آتش سنا','درمانگاه نارا','اصطبل میرا','تالار نبرد','نگهبانی آردن','افسونگر آمون'])
  assert(main.includes(b),b)});
t('no engine/frame layer in runtime',()=>{for(const s of[idx,main,sw,nat])
  assert(!/godot/i.test(s));assert(!fs.existsSync('godot'));assert(!fs.existsSync('godot-city'));
  assert(!fs.existsSync('assets/godot-city-entry-v1569.js'));assert(!nat.includes("createElement('iframe')"));assert(nat.includes('iframe:false'))});
t('city pieces native in main game',()=>{assert(idx.includes('assets/ash-city-native-v1681.js?v=1681'));
 assert(nat.includes('drawCity=function'));assert(nat.includes('assets/ash-city/'));
 assert.equal(fs.readdirSync('assets/ash-city').length,32)});
t('whole content first kept',()=>{assert(idx.includes('__wholeContentReady1654'));
 assert(idx.includes('preload-manifest-v1681.json'))});
t('one manifest only, exact files',()=>{assert.deepEqual(
 fs.readdirSync('assets').filter(f=>f.startsWith('preload-manifest')),['preload-manifest-v1681.json']);
 assert.equal(man.version,'v1681');assert.equal(man.files.length,man.count);
 for(const f of man.files){assert.equal(fs.statSync(f.u).size,f.s,f.u);
  assert.equal(crypto.createHash('sha256').update(fs.readFileSync(f.u)).digest('hex').slice(0,16),f.h,f.u)}
 assert(!man.files.some(f=>/godot/i.test(f.u)))});
t('stamps v1681 one version',()=>{for(const s of[idx,main,sw])assert(s.includes('v1681'));
 assert(!idx.includes('etranom-v1680'))});
t('doors/gates/clock/living native',()=>{for(const k of['DOOR','GATE1681','hour1681','placeNpcs','solidAt','entranceX'])
  assert(nat.includes(k),k)});
console.log(`ash-city-native-v1681 ${n}/${n}`);
