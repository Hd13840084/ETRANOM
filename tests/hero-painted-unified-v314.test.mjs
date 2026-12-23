import fs from 'node:fs';
import assert from 'node:assert';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-hero-painted-unified-v314/);
assert.ok(!idx.includes('?v=313'),'stale v313 cache query');
assert.equal([...idx.matchAll(/assets\/[^"]+\.js\?v=314/g)].length,70);
assert.match(idx,/hero-painted-unified-v314\.js\?v=314/);
assert.ok(idx.includes('window.__heroPaintedSheet314()'),
  'base drawHero must draw the decoded painted sheet directly');
for(const f of fs.readdirSync('assets').filter(f=>f.endsWith('.js'))){
  const s=fs.readFileSync('assets/'+f,'utf8');
  assert.ok(!s.includes('heroAnim.src'),f+' duplicate hero decode returned');
}

const classes=['warrior','wizard','ranger','assassin','gunner','monk',
  'paladin','priest','shaman','summoner'];
const paintedSheets={};
for(const cls of classes)paintedSheets[cls]={cls,_started:false,
  _ready:false,_decoded:false,_tries:0,src:'x',
  removeAttribute(){this.src=''}};
const oldHeroAnim={cls:'grounded-v207'};
const sandbox={console,window:{},S:{cls:'warrior'},paintedSheets,
  oldHeroAnim,
  plateReady(im){if(!im._started){im._started=true;im._ready=true;
    im._decoded=true}return im._ready}};
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(
  'assets/hero-painted-unified-v314.js','utf8'),sandbox);

assert.equal(sandbox.window.__heroPaintedSheet314(),paintedSheets.warrior);
let report=sandbox.window.__heroPaintedReport();
assert.equal(report.classes,10);
assert.deepEqual(report.startedClasses,['warrior'],
  'unselected class sheets must not start');
assert.equal(report.duplicateDecode,false);

// Class changes retain at most current + previous decoded sheet.
sandbox.S.cls='wizard';
assert.equal(sandbox.window.__heroPaintedSheet314(),paintedSheets.wizard);
sandbox.S.cls='summoner';
assert.equal(sandbox.window.__heroPaintedSheet314(),paintedSheets.summoner);
report=sandbox.window.__heroPaintedReport();
assert.deepEqual(report.startedClasses,['wizard','summoner']);
assert.equal(report.retainedSheets,2);
assert.equal(paintedSheets.warrior._started,false,'old sheet not evicted');

// Unknown class falls back to grounded sheet, never a wrong class sheet.
sandbox.S.cls='unknown';
assert.equal(sandbox.window.__heroPaintedSheet314(),oldHeroAnim);

const info=sandbox.window.__heroPaintedUnified314;
assert.equal(info.classes,10);
assert.equal(info.lazySelectedOnly,true);
assert.equal(info.maxRetained,2);
assert.equal(info.duplicateDecode,false);
assert.equal(info.richCityDesignApplied,false);
assert.equal(info.newSql,false);
assert.equal(info.extraButton,false);
console.log('hero-painted-unified-v314 ok: 10 classes, lazy selected, max-2, no duplicate decode');
