import fs from 'node:fs'; import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const mod=fs.readFileSync('assets/ash-city-native-v1692.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1692.json','utf8'));
let n=0; const t=(c,m)=>{assert(c,m);n++};
t(main.includes("BUILD='2026-12-28-etranom-v1692'"),'badge stamp v1692');
t(idx.includes('etranom-v1692')&&idx.includes('preload-manifest-v1692.json'),'index stamp+manifest');
t(!idx.includes('v1691'),'no stale v1691 refs in index');
t(man.version==='v1692'&&man.count===man.files.length,'manifest count');
t(man.files.every(f=>fs.existsSync(f.u)&&fs.statSync(f.u).size===f.s),'manifest files exist+sizes');
t(!fs.existsSync('assets/ash-city-native-v1691.js')&&!fs.existsSync('assets/preload-manifest-v1691.json'),'old module/manifest deleted');
for(const id of['guild','pvp','ench','temple','clinic','guard','market','stable','inn','alch','smith']){
  t(fs.existsSync(`assets/ash-city/px-${id}.webp`),id+' pixel base');
  for(const st of['closed','half','open'])
    t(fs.existsSync(`assets/ash-city/px-${id}-door-${st}.webp`),id+' door '+st);
  t(mod.includes(`px-${id}.webp`)||mod.includes(`"base":"px-${id}.webp"`),id+' wired in module');}
for(const p of['gate-open','turret-purple-roof','bridge-arched','fountain-basin','fountain-crystal-main','waterfall','tree-purple','tree-green','bush-flowers','rock-crystal','lamp','bench','barrel','crate-sack','cart','signpost','flag-banner','fence','hay-bale','crystal-cluster'])
  t(fs.existsSync(`assets/ash-city/pxd-${p}.webp`)&&mod.includes(p),p+' detail piece wired');
t(!fs.existsSync('assets/ash-city/exact-guild.webp')&&!mod.includes('exact-guild'),'old exact building pieces removed');
t(mod.includes("doorState=entranceAnim"),'door closed/half/open by entrance');
t(mod.includes('crystal-floating-'),'floating crystals bob');
t(mod.includes('scaled1690')&&mod.includes('_view1690'),'prescaled blits + culling kept for FPS');
t(mod.includes('onBridge=((px-1330)/88)'),'river solid except bridge+culvert kept');
console.log('ash-city-pixel-v1692',n+'/'+n,'PASS');
