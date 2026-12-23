import assert from 'node:assert';import fs from 'node:fs';
const s=fs.readFileSync('index.html','utf8'),
 j=fs.readFileSync('assets/audit-fixes-v776.js','utf8'),
 q=fs.readFileSync('database/etranom-escrow-claim-v776.sql','utf8');
const a=s.indexOf("<script>\n'use strict'")+8,b=s.indexOf('</script><script defer');
new Function(s.slice(a,b));new Function(j);
assert(/BUILD='2026-12-24-[a-z-]+v\d+'/.test(s),'build present');
assert(s.includes('assets/audit-fixes-v776.js?v=776'),'script loaded');
// house offline never advances locally
assert(j.includes("missing:false,offline:true"),'offline not missing');
assert(!j.includes('missing:true'),'no missing fallback');
// already_chosen no double charge
assert(j.includes('already_chosen')&&j.includes('r.data.coin_cost=0'));
// server-paid claim + idempotent retry
assert(j.includes('r.already_owned')&&j.includes('isFinite(r.coins)'));
assert(q.includes('already_owned')&&q.includes('etranom_house_cost_v256(1)'));
assert(q.includes('insufficient coins in cloud save'));
// fresh start escrow-safe, no direct delete fallback in wrapper
assert(j.includes("rpc('etranom_fresh_start_v776')"));
assert(!j.includes(".from('game_saves').delete()"));
assert(q.includes('etranom_fresh_start_v776')&&q.includes('escrow_returned'));
assert(q.includes('highest_bidder = uid'),'bidder block');
assert(q.includes("status = 'cancelled'"),'pact escrow returned');
// expire isolation + caller scope
assert(q.includes('exception when others'),'poison row isolation');
assert(q.includes('proposer_id = uid or receiver_id = uid'));
// coalesced load + shared flush + price cap
assert(j.includes('loadFlight776'));
for(const n of ['guildHallRpc','ashHomeRpc','sendMail','claimMail','mktDiag'])
  assert(j.includes(n+'=flushWrap776'),n+' flush');
assert(j.includes('10000000'),'price cap 10m');
assert(j.includes('richCityV291Applied:false'),'v291 not applied');
console.log('escrow-claim-v776 ok');
