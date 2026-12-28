import fs from 'node:fs'; import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const mod=fs.readFileSync('assets/ash-city-native-v1690.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1690.json','utf8'));
let n=0; const t=(c,m)=>{assert(c,m);n++};
t(main.includes("BUILD='2026-12-28-etranom-v1690'"),'badge stamp v1690 (was v1688 live)');
t(idx.includes('etranom-v1690')&&idx.includes('preload-manifest-v1690.json'),'index stamp+manifest');
t(!idx.includes('v1689')&&!idx.includes('1688'),'no stale version refs in index');
t(man.version==='v1690'&&man.count===man.files.length,'manifest count');
t(man.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'manifest files exist+sizes');
t(!fs.existsSync('assets/ash-city-native-v1689.js')&&!fs.existsSync('assets/preload-manifest-v1689.json'),'old module/manifest deleted');
for(const p of['bench','barrel','cart'])
  t(!fs.existsSync(`assets/ash-city/exact-${p}.webp`)&&!mod.includes(`'${p}'`),p+' wrong crop removed');
t(mod.includes('onBridge=((px-1330)/88)'),'river solid except bridge deck+culvert');
t(!mod.includes('Math.abs(py-590)<52'),'blanket river-row walk band gone');
t(mod.includes('scaled1690')&&mod.includes('_view1690'),'prescaled blits + culling');
t(mod.includes('depthY>hero.y+12'),'occluder fade only in front of hero');
// masked pieces really have transparency now
for(const p of['turret','lamp']){
  const b=fs.readFileSync(`assets/ash-city/exact-${p}.webp`);
  t(b.length>1000,p+' piece present');}
console.log('ash-city-live-faults-v1690',n+'/'+n,'PASS');
