import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/market-house-race-v293\.js\?v=301/);
assert.ok(!idx.includes('?v=296'),'stale v295 script cache query remains');
assert.ok(!idx.includes('ash-city-rich-separate-entities-design-v291'),
  'unapproved rich-city design v291 was applied');

const src=fs.readFileSync('assets/market-house-race-v293.js','utf8');
let marketCalls=0,claimCalls=0,saves=0,releaseClaim;
const sandbox={console,window:{},mktBusy:true,
  S:{plot:null,houseBuild:{district:2,plot:9,type:0,stage:5,delivered:{},complete:true}},
  outsidePlots:[],houseSyncLegacy255(){},save(){saves++},
  mktRpc:async()=>{marketCalls++;return 'ok'},
  claimPlot:async()=>{claimCalls++;
    await new Promise(r=>{releaseClaim=r});return 'claimed'},
  loadOutsidePlots:async()=>{
    sandbox.outsidePlots=[{district:2,plot:9,house_type:1,mine:true}];
    sandbox.S.plot={district:2,plot:9,type:1}; /* server row default */
  }};
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

/* Busy market: second click must not reach the v292 flush/RPC wrapper. */
assert.equal(await sandbox.mktRpc('etranom_v203_market_buy',{},'ok'),undefined);
assert.equal(marketCalls,0,'busy market click raced the running trade');
sandbox.mktBusy=false;
assert.equal(await sandbox.mktRpc('etranom_v203_market_buy',{},'ok'),'ok');
assert.equal(marketCalls,1);

/* Claim double tap: only one claim/flush sequence runs. */
const first=sandbox.claimPlot(2,9);
const second=sandbox.claimPlot(2,9);
assert.equal(await second,undefined);
assert.equal(claimCalls,1,'claim double tap ran two sequences');
releaseClaim();
assert.equal(await first,'claimed');
const third=sandbox.claimPlot(2,9);
assert.equal(claimCalls,2,'claim guard did not reset');
releaseClaim();
await third;

/* Fresh device: houseBuild restored, plot absent, empty claim stays empty. */
sandbox.S.plot=null;
sandbox.S.houseBuild={district:2,plot:9,type:0,stage:5,delivered:{},complete:true};
await sandbox.loadOutsidePlots();
assert.equal(sandbox.S.plot.type,0,'fresh-device empty plot became a cabin');
assert.ok(saves>0,'corrected empty plot was not saved');

/* First build still running: default house_type=1 is not finished. */
sandbox.S.plot=null;
sandbox.S.houseBuild={district:2,plot:9,type:1,stage:2,delivered:{},complete:false};
await sandbox.loadOutsidePlots();
assert.equal(sandbox.S.plot.type,0,'unfinished first build became a cabin');

assert.equal(sandbox.window.__marketHouseRace293.newSql,false);
assert.equal(sandbox.window.__marketHouseRace293.richCityDesignApplied,false);
console.log('market-house-race-v293 ok: busy market/claim guards, fresh-device empty plot');
