import fs from 'node:fs';import assert from 'node:assert';
const src=fs.readFileSync(new URL('../assets/online-systems-v1431.js',import.meta.url),'utf8');
let panel={innerHTML:''};let painted=[];
globalThis.window=globalThis;globalThis.document={getElementById:()=>panel};
globalThis.currentUser={id:'userA'};globalThis.panelSeq486=0;globalThis.panelKind486='';
globalThis.openPanel=(html,kind)=>{panelSeq486++;panelKind486=kind;panel.innerHTML=html;painted.push(html)};
globalThis.showMarket=async()=>{openPanel('<h3>بازار A</h3>','market')};
globalThis.saveCloudNow=async()=>true;
eval(src);
await showMarket();
assert(painted[0].includes('در حال بارگذاری'),'first open instant skeleton');
assert(window.__online1449.cacheKeys()[0].startsWith('userA|market'),'cache keyed by account');
painted=[];await showMarket();
assert(painted[0].includes('بازار A'),'reopen paints cached instantly');
/* account switch: previous account HTML must never paint */
currentUser={id:'userB'};painted=[];
globalThis.showMarket=window.__online1449&&showMarket; /* wrapped fn retained */
await showMarket();
assert(!painted[0].includes('بازار A'),'no cross-account panel leak');
assert(painted[0].includes('در حال بارگذاری'),'new account gets skeleton');
assert(window.__online1449.accountIsolatedCache&&window.__online1449.instantSkeleton);
console.log('online-systems-v1449 PASS account-isolated cache, instant skeleton, no leak');
