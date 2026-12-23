import fs from 'node:fs';
import assert from 'node:assert';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-[a-z0-9-]+-v3\d\d/);
assert.ok(!idx.includes('?v=315'),'stale v315 cache query');
assert.ok(!idx.includes('painted-npc-r'),'dead stage script tag returned');
for(const f of ['painted-npc-r3-v242.js','painted-npc-r4-v243.js',
  'painted-npc-r5-v244.js','painted-npc-r6-v245.js',
  'painted-npc-r7-v246.js','painted-npc-r8-v247.js',
  'painted-npc-r9-v248.js'])
  assert.ok(!fs.existsSync('assets/'+f),f+' dead stage file returned');

const registered=[],started=[];
const sheet=src=>({src,_started:false,_ready:false,
  removeAttribute(){this.src=''}});
const sandbox={
  console,window:{},BUILD:'2026-12-23-hero-registry-v316',
  Image:class{},S:{cls:'assassin'},oldHeroAnim:{id:'grounded'},
  paintedSheets:{warrior:sheet('w'),wizard:sheet('wz'),ranger:sheet('r')},
  loadPlate(im,src){registered.push(src);return sheet(src)},
  plateReady(im){if(!im._started){im._started=true;started.push(im.src)}
    return true}
};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(
  'assets/hero-painted-unified-v314.js','utf8'),sandbox);

// All ten classes registered, none started by registration alone.
assert.equal(Object.keys(sandbox.paintedSheets).length,10);
assert.equal(registered.length,7);
assert.equal(started.length,0,'sheet started before selection');

// Selecting a class starts only that sheet.
const img=sandbox.window.__heroPaintedSheet314();
assert.equal(started.length,1);
assert.match(started[0],/hero-assassin-painted-v242\.webp/);
assert.equal(img,sandbox.paintedSheets.assassin);
let report=sandbox.window.__heroPaintedReport();
assert.equal(report.classes,10);
assert.deepEqual(report.startedClasses,['assassin']);

// Class change starts the new sheet, retains at most two.
sandbox.S.cls='summoner';
sandbox.window.__heroPaintedSheet314();
sandbox.S.cls='monk';
sandbox.window.__heroPaintedSheet314();
report=sandbox.window.__heroPaintedReport();
assert.ok(report.retainedSheets<=2,'retained sheets unbounded');
assert.ok(report.startedClasses.includes('monk'));
console.log('hero-registry-v316 ok: 10 classes one registry, lazy selected only, max-2 retained');
