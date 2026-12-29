import fs from 'node:fs';
import assert from 'node:assert';
import crypto from 'node:crypto';
let n=0; const ok=(c,m)=>{assert(c,m);n++};
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const sw=fs.readFileSync('sw.js','utf8');
ok(idx.includes('2026-12-29-etranom-v1767'),'index build v1767');
ok(main.includes("BUILD='2026-12-29-etranom-v1767'"),'badge BUILD v1767');
ok(sw.includes('etranom-assets-v1767'),'sw cache v1767');
ok(idx.includes('preload-manifest-v1767.json?v=1767'),'manifest v1767 wired');
ok(!fs.existsSync('assets/preload-manifest-v1766.json'),'old manifest deleted');
// all 10 danger-region hub photos + 50 area photos deleted completely
ok(!fs.existsSync('assets/regions'),'assets/regions directory gone');
for(let r=1;r<=10;r++){
  ok(!fs.existsSync(`assets/regions/r${r}.webp`),'hub photo deleted r'+r);
  for(let z=1;z<=5;z++)ok(!fs.existsSync(`assets/regions/z${r}-${z}.webp`),'area photo deleted z'+r+'-'+z);
}
// all monster photos deleted completely: painted 50, distinct 10, fullframe 10, variant 10, boss sheet 1
const monsterWebp=fs.readdirSync('assets').filter(f=>/^monsters-.*\.webp$/.test(f));
ok(monsterWebp.length===0,'no monster webp remains: '+monsterWebp.join(','));
// no live code requests a deleted photo
const codeFiles=['assets/main.js','assets/monsters-all-v215.js','assets/fullframe-animation-v229.js',
 'assets/monster-painted-unified-v306.js','assets/monster-distinct-unified-v313.js',
 'assets/characters-ui-v1583.js','assets/outside-rich-v223.js','assets/danger-separate-v1161.js'];
for(const f of codeFiles){
  const s=fs.readFileSync(f,'utf8');
  ok(!/monsters-r|monsters-v1583\.webp/.test(s),f+' requests no monster photo');
  ok(!/loadPlate\([^)]*assets\/regions|src='assets\/regions/.test(s),f+' requests no region photo');
}
ok(main.includes('function regionPlateFor(key,prio){return null}'),'region plate never requested');
ok(fs.readFileSync('assets/monsters-all-v215.js','utf8').includes('function monsterAtlas(r){return null}'),'monster atlas null');
ok(fs.readFileSync('assets/fullframe-animation-v229.js','utf8').includes('function monsterVariantAtlas(r){return null}'),'variant atlas null');
// manifest: no deleted photo, every file exists with exact size+hash
const m=JSON.parse(fs.readFileSync('assets/preload-manifest-v1767.json','utf8'));
ok(m.version==='v1767'&&m.count===m.files.length,'manifest v1767 count');
ok(m.count===805,'manifest 805 after removing 61 photos: '+m.count);
let total=0;
for(const f of m.files){
  ok(!f.u.startsWith('assets/regions/')&&f.u!=='assets/monsters-v1583.webp','manifest has no deleted photo '+f.u);
  ok(fs.existsSync(f.u),'manifest file exists '+f.u);
  const data=fs.readFileSync(f.u); total+=data.length;
  ok(data.length===f.s,'manifest size exact '+f.u);
  ok(crypto.createHash('sha256').update(data).digest('hex').slice(0,16)===f.h,'manifest hash exact '+f.u);
}
ok(total===m.totalBytes,'manifest totalBytes exact');
// city/settlements/interiors untouched spot checks
for(const f of ['assets/interiors/guild.webp','assets/interiors-objects-3d-v1766.js','assets/guild-objects-v1764.js'])
  ok(fs.existsSync(f),'kept '+f);
console.log('danger-photos-deleted-v1767',n+'/'+n);
