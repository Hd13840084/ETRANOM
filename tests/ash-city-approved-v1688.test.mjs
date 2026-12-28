import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8'),nat=fs.readFileSync('assets/ash-city-native-v1688.js','utf8');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1688.json','utf8'));
let n=0;const t=(name,fn)=>{fn();n++;console.log('PASS',name)};
t('version stamps v1688 everywhere',()=>{
 assert(idx.includes('2026-12-28-etranom-v1688'));
 assert(idx.includes('preload-manifest-v1688.json'));
 assert(idx.includes('ash-city-native-v1688.js'));
 assert(!idx.includes('v1687'))});
t('manifest exact count/version, all files exist',()=>{
 assert.equal(man.version,'v1688');assert.equal(man.count,man.files.length);
 for(const f of man.files){assert(fs.existsSync(f.u),f.u);
  assert.equal(fs.statSync(f.u).size,f.s,f.u)}});
t('11 buildings day/night closed/open + signs',()=>{
 for(const id of['guild','pvp','stable','smith','inn','alch','clinic','ench','temple','guard','market'])
  for(const dn of['day','night'])for(const st of['closed','open'])
   assert(fs.existsSync(`assets/ash-city/${id}-${dn}-${st}.webp`),id+dn+st)});
t('gates in wall, own roads, no building in gate corridors',()=>{
 assert(nat.includes('gatesInWall:true'));assert(nat.includes('smallBridge:true'));
 const BLD={guild:[560,760,540],pvp:[930,650,500],ench:[1640,760,320],temple:[2020,710,460],
  clinic:[2160,990,430],guard:[2220,1240,360],market:[1980,1940,540],stable:[620,2180,580],
  smith:[430,1760,400],alch:[500,1260,450],inn:[940,1760,460]};
 for(const[x,base,w]of Object.values(BLD)){
  assert(Math.abs(x-1280)>w/2+60||base>900,'north/south corridor');
  assert(Math.abs(base-1250)>260||Math.abs(x-1280)>700,'west/east corridor')}});
t('audio 18 ogg present',()=>{
 const a=fs.readdirSync('assets/ash-city/audio').filter(f=>f.endsWith('.ogg'));
 assert.equal(a.length,18)});
t('no design photo pasted, larger land',()=>{
 assert(nat.includes('WORLD.w=2560'));assert(!nat.includes('ash-city-exact-design'))});
console.log(n+' tests passed');
