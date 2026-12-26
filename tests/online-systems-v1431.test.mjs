import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
const mod=fs.readFileSync('assets/online-systems-v1431.js','utf8');
const tg=fs.readFileSync('functions/telegram.js','utf8');
assert(idx.includes('etranom-v1431')&&idx.includes('assets/main.js?v=1431'));
assert(idx.includes("main.js?v=1430'")); /* fallback previous main */
assert(idx.includes('online-systems-v1431.js?v=1431'));
assert(main.includes("BUILD='2026-12-26-etranom-v1431'"));
assert(tg.includes('etranom-v1431&tg=1'));
assert(!/TELEGRAM_BOT_TOKEN\s*=\s*['"][^'"]+['"]/.test(tg)); /* no token in repo */
/* execute module with stubs: cached panel paints before refresh */
let panel={innerHTML:''};let opened=[];
globalThis.window=globalThis;
globalThis.document={getElementById:id=>id==='panel'?panel:null};
globalThis.openPanel=(html,kind)=>{opened.push([html,kind]);panel.innerHTML=html};
globalThis.panelKind486='market';
let calls=0;
globalThis.showMarket=async()=>{calls++;panel.innerHTML='fresh'+calls};
globalThis.showOnline=async()=>{panel.innerHTML='online'};
globalThis.showEcho=async()=>{panel.innerHTML='pvp'};
globalThis.showMailMountStory=async()=>{panel.innerHTML='mail'};
globalThis.saveCloudNow=async()=>true;
globalThis.__legacy1246={a:'x',b:'y',c:'x'};
eval(mod);
await showMarket();assert.equal(panel.innerHTML,'fresh1');
panel.innerHTML='other';await showMarket();
assert.equal(opened[0][0],'fresh1'); /* instant cached paint first */
assert.equal(panel.innerHTML,'fresh2'); /* then refreshed */
const info=globalThis.__online1431;
assert(info.market&&info.mail&&info.friends&&info.party&&info.guild&&info.leaderboard&&info.pvp);
assert.equal(info.namesAudit().duplicates,1);
await saveCloudNow();assert(typeof info.saveMs==='number');
console.log('online-systems-v1431 PASS');
