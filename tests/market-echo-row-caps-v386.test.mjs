import assert from 'node:assert/strict';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert(/BUILD='2026-12-23-[^']+-v386'/.test(idx));
for(const x of ['v386 market/echo row caps','mktCap(unit*qty,999999999)','window.__echoIds',
'echoAcceptIdx','echoDeclineIdx','echoCancelIdx','echoLogIdx','mktCap(d.wager,100000)',
'mktCap(r.rating,10000)'])assert(idx.includes(x),x);
assert(!idx.includes("echoAccept(\\''+d.id"),'no raw duel id in onclick');
assert(!idx.includes("'es-'+d.id"),'stance select by index');
console.log('market-echo-row-caps-v386 ok');
