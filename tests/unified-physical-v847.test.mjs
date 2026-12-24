import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const map=fs.readFileSync('assets/map-root-v820.js','utf8');
const inter=fs.readFileSync('assets/settlement-interiors-v721.js','utf8');
const uni=fs.readFileSync('assets/unified-physical-v847.js','utf8');
const phys=fs.readFileSync('assets/physical-systems-v842.js','utf8');
const tower=fs.readFileSync('assets/job-tower-v844.js','utf8');
const gate=fs.readFileSync('assets/deep-gate-v846.js','utf8');
assert(/2026-12-24-[a-z0-9-]+-v8[0-9][0-9]/.test(idx));
assert(idx.includes('unified-physical-v847.js?v=847'));
/* one body/entrance table for all 27 buildings */
assert(map.includes('ENTRANCE847')&&map.includes('__physicalTable847'));
assert.equal([...map.matchAll(/'(grain|root|iron)-[a-z]+':\.\d+/g)].length,16);
for(const id of ['guild','pvp','smith','inn','alch','ench','temple',
  'clinic','stable','guard','market'])
  assert(map.includes(id+':.'),'entrance fraction '+id);
assert(idx.includes('entranceY(b)'),'index reads table entrance');
assert(!idx.includes('b.y+34'),'old entrance coordinate gone');
/* menu essential only; audio lives at Ella inn */
const menu=idx.slice(idx.indexOf("if(p==='menu')"),idx.indexOf('function drink()'));
for(const keep of ['showSkills()','showSpec()','toggleHeroStyle()',
  'cycleZoom()','toggleSound()','signOutAccount()','resetSave()'])
  assert(menu.includes(keep),'menu essential '+keep);
for(const gone of ['showAudio()','showTower()','showDeep()','showCraft()',
  'showMarket()','showMissions()','showMap()','showQuests()','goFountain()'])
  assert(!menu.includes(gone),'menu system gone '+gone);
assert(phys.includes("['showAudio()','🎵 صدای زنده خاکستر پیش الا']"));
/* 28 systems inventory, 6 always-on, nothing removed without a place */
assert(uni.includes('menuSystemsBefore:28'));
assert.equal([...uni.matchAll(/^\s+\['/gm)].length>=28,true);
assert(uni.includes('noSystemRemovedBeforePlace:true'));
/* one anime v207 family, one scale */
assert(uni.includes('settlementNpcAnim:npcGrounded'));
assert(uni.includes('__heroPaintedSheet314=function(){return heroAnim}'));
assert(idx.includes(',148,hero.dir'));
assert(!inter.includes(',164,')&&!inter.includes(',154,'));
/* clean 16 interiors: extraction, no rug/section labels/double ring */
assert(inter.includes('cleanPiece721')&&inter.includes('cleanExtraction847'));
assert(!inter.includes('id.rug,z.cx'));
assert(!inter.includes('b.sec.forEach'));
assert.equal([...inter.matchAll(/'(grain|root|iron)-[a-z]+':\[\[/g)].length,16);
/* tower + deep gate actual pieces, solid pillars, open doorway */
assert(tower.includes('drawImage(img,55,0,350,520'));
assert(tower.includes('cleanExtraction847'));
assert(gate.includes('actualCentreFirePiece859')&&gate.includes('duplicateCityArchDeleted859:true'));
assert(!gate.includes('ash-city-wall-gates.webp')); /* v859 duplicate city arch deleted */
console.log('unified-physical-v847 ok');
