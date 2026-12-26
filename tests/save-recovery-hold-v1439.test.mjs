import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(idx.includes('etranom-v1439'));assert(main.includes("BUILD='2026-12-26-etranom-v1439'"));
assert(main.includes('__saveRegressionHold1439'));assert(main.includes('__saveBlocked1439'));
// execute real syncProfileLevel: regressed hero must not overwrite higher profile level
const i=main.indexOf("let _lbSynced=''"),j=main.indexOf('function lbRows',i);
let updates=0;
const ctx={console,S:{lv:1,cls:'wizard'},currentUser:{id:'u1'},heroExists:true,
 supabase:{from:()=>({update:()=>{updates++;return{eq:()=>Promise.resolve({error:null})}}})}};
ctx.window={__saveRegressionHold1439:{profileLv:3,heroLv:1}};
vm.createContext(ctx);vm.runInContext(main.slice(i,j),ctx);
ctx.syncProfileLevel();assert.equal(updates,0,'profile level overwrite blocked');
// recovered hero at profile level syncs normally
ctx.window.__saveRegressionHold1439=null;ctx.S.lv=3;ctx.syncProfileLevel();assert.equal(updates,1);
console.log('v1439 PASS regression hold blocks profile overwrite, recovered sync ok');
