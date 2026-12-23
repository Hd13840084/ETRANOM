import assert from 'node:assert';
import fs from 'node:fs';
import vm from 'node:vm';

const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/2026-12-23-remaining-write-drain-v301/);
assert.match(idx,/assets\/market-house-proof-v292\.js\?v=301/);
assert.ok(!idx.includes('?v=296'),'stale script cache query remains');

const src=fs.readFileSync('assets/market-house-proof-v292.js','utf8');
let flushes=0,marketCalls=0,claimCalls=0,saves=0;
const sandbox={console,window:{},setTimeout,clearTimeout,
  S:{coins:500,plot:{district:1,plot:7,type:0},
     houseBuild:{district:1,plot:7,type:0,stage:5,delivered:{},complete:true}},
  outsidePlots:[],legacySave:{ashCityV150:{}},
  cloudSaveTimer:null,cloudSaving:false,
  houseFlush255:async()=>{flushes++},
  houseSyncLegacy255(){},
  save(){saves++},
  myPlot(){return sandbox.S.plot},
  loadOutsidePlots:async()=>{
    sandbox.outsidePlots=[{district:1,plot:7,house_type:1,mine:true}];
    sandbox.S.plot={district:1,plot:7,type:1}; /* server default */
  },
  claimPlot:async(d,p)=>{claimCalls++;
    sandbox.S.coins-=200;sandbox.S.plot={district:d,plot:p,type:0}},
  mktRpc:async()=>{marketCalls++;return 'ok'}};
vm.createContext(sandbox);
vm.runInContext(src,sandbox);

await sandbox.loadOutsidePlots();
assert.equal(sandbox.S.plot.type,0,'empty claimed plot became a finished cabin');
assert.equal(sandbox.S.houseBuild.type,0);
assert.ok(saves>0,'corrected empty plot was not saved');

sandbox.S.plot={district:1,plot:7,type:3};
sandbox.S.houseBuild={district:1,plot:7,type:4,stage:2,delivered:{},complete:false};
await sandbox.loadOutsidePlots();
assert.equal(sandbox.S.plot.type,3,'upgrade in progress lost completed type');

const beforeFlush=flushes;
assert.equal(await sandbox.mktRpc('etranom_v203_market_buy',{},'ok'),'ok');
assert.equal(marketCalls,1);
assert.ok(flushes>beforeFlush,'market RPC ran without cloud-save flush');

sandbox.S.plot=null;
const beforeClaimFlush=flushes;
await sandbox.claimPlot(2,9);
assert.equal(claimCalls,1);
assert.equal(sandbox.S.plot.type,0);
assert.ok(flushes>=beforeClaimFlush+2,'claim did not flush before and after');
assert.equal(sandbox.legacySave.ashCityV150.coins,sandbox.S.coins);
assert.equal(sandbox.window.__marketHouseProof292.newSql,false);
console.log('market-house-proof-v292 ok: empty plot stays empty, upgrade type kept, market/claim flush');
