import fs from 'node:fs'; import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1689.json','utf8'));
const mod=fs.readFileSync('assets/ash-city-native-v1689.js','utf8');
let n=0; const t=(c,m)=>{assert(c,m);n++};
t(idx.includes('etranom-v1689')&&idx.includes('preload-manifest-v1689.json'),'stamp+manifest v1689');
t(idx.includes('ash-city-native-v1689.js'),'module wired');
t(!idx.includes('v1688'),'no v1688 refs');
t(man.version==='v1689'&&man.count===man.files.length,'manifest count');
t(man.files.every(f=>fs.existsSync(f.u)),'all manifest files exist');
t(!man.files.some(f=>/-day-closed|-night-open|wall_segment|turret-day/.test(f.u)),'v1688 pieces gone');
for(const id of['guild','pvp','ench','temple','clinic','guard','market','stable','inn','alch','smith'])
  t(fs.existsSync(`assets/ash-city/exact-${id}.webp`),id+' exact piece');
t(mod.includes('exactReference:true')&&mod.includes('gatesInWall:true'),'exact city flags');
const inter=fs.readFileSync('assets/city-interiors-v848.js','utf8');
t(inter.includes('giant 8-shape'),'interior door mirror fixed');
console.log('ash-city-exact-v1689',n+'/'+n,'PASS');
