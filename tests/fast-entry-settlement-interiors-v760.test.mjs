import assert from 'node:assert';import fs from 'node:fs';
const s=fs.readFileSync('index.html','utf8'),j=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
// inline script must parse (v742 missing brace killed entry entirely)
const a=s.indexOf('<script>')+8,b=s.indexOf('</script><script defer');new Function(s.slice(a,b));
// fast entry: no serial chains before city
assert(!s.includes('supabase.auth.getUser'),'no getUser chain');
assert.equal((s.match(/getSession/g)||[]).length,1,'one getSession');
assert(s.includes('Promise.any'),'SDK CDNs race');
assert(s.includes('_saveP760'),'profile+save parallel');
assert(!s.includes('await startPresence'),'presence non-blocking');
assert.equal((s.match(/<script defer src=/g)||[]).length,72,'all scripts defer');
assert(!/\.js\?v=760/.test(s),'stable script cache');
assert(!s.includes("?v='+BUILD"),'stable image cache');
assert(!/authGate\{[^}]*url\(/.test(s),'no city photo before entry');
assert(s.includes('__entryTiming'),'entry timing marks');
assert(s.includes('v760'),'build v760');
// settlement interiors v721 applied, v291 not
assert(fs.statSync('assets/settlement-interiors-v721.webp').size>500000,'atlas real');
assert(!fs.existsSync('assets/settlements/interiors'),'flat interiors deleted');
assert(j.includes('richCityV291Applied:false'),'v291 not applied');
assert(j.includes('flatPhotosDeleted:true'),'flat deleted marker');
for(const id of ['grain-mill','root-herbalist','iron-smelter'])assert(j.includes(id)||s.includes(id),id);
console.log('fast-entry-settlement-interiors-v760 ok');
