import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const phys=fs.readFileSync('assets/physical-systems-v842.js','utf8');
const map=fs.readFileSync('assets/map-root-v820.js','utf8');
const inter=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
assert(idx.includes('2026-12-24-physical-systems-v842'));
assert(idx.includes('physical-systems-v842.js?v=842'));
const menu=idx.slice(idx.indexOf("if(p==='menu')"),idx.indexOf('function drink()'));
for(const gone of ['showMarket()','showCompanion()','showEcho()','showGuildHalls()',
  'showAshHome()','showWear()','showWorldBoss()','showMissions()',
  'showDifficulty()','showCraft()','showTower()','showDeep()',
  'showAchProf()','showMailMountStory()','showAdmin()','showBalance()',
  'goFountain()','showQuests()','showMap()'])
  assert(!menu.includes(gone),'menu still has '+gone);
for(const keep of ['showSkills()','showSpec()','toggleHeroStyle()',
  'cycleZoom()','toggleSound()','showAudio()','signOutAccount()','resetSave()'])
  assert(menu.includes(keep),'menu lost essential '+keep);
for(const fn of ['showMissions()','showGuildHalls()','showAchProf()',
  'showMarket()','showMailMountStory()','showCompanion()','showEcho()',
  'showWear()','showWorldBoss()','showDifficulty()','showBalance()',
  'showAdmin()','showOnline()','showAshHome()','showTower()','showDeep()'])
  assert(phys.includes(fn),'physical missing '+fn);
assert(phys.includes('jobTowerApplied:false'));
assert(idx.includes("scene==='in'?164:154"),'hero anime scale');
assert(map.includes('box[0]*sx+8')&&map.includes('Math.abs(px-ex)<28'));
assert(inter.includes('LAYOUT16'));
assert(!inter.includes('for(let row=0;row<4;row++)'),'floor tiling gone');
assert(inter.includes("readyKey=b.id+'|'"));
const layouts=[...inter.matchAll(/'(grain|root|iron)-[a-z]+':\[\[/g)];
assert.equal(layouts.length,16,'16 explicit layouts');
console.log('physical-systems-v842 ok');
