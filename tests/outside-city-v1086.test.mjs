import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1086/);
assert.match(idx, /outside-city-v996\.js\?v=1086/);
for (const k of [
  'instantSuccessOnlyWhenPossible1086:true',
  'confirmNeverRepeatsInstantSuccess1086:true',
  'exactDoubleTapJoinsOneConfirm1086:true',
  'insufficientMarketAnswersInstantly1086:true',
  'coinsOnce1086:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1086:true'])
  assert.ok(js.includes(k), k);
assert.ok(!js.includes(
  'suppressToast1050.set(ok,Date.now()+20000)'),
  'no 20s-only duplicate suppression');
assert.ok(js.includes('prevMkt1050(name,args,null)'));
assert.ok(js.includes('prevEcho1050(name,args,null)'));
assert.ok(idx.includes('else if(ok)toast(ok)'),
  'base market confirm never toasts blank/repeat');

/* Behavioural: run the shipped market/echo instant wrappers. */
{
  const start = js.indexOf('  const mktPending1050=[];');
  const end = js.indexOf(
    "  for(const fn1050 of['adminGrant','adminBan'])", start);
  assert.ok(start > 0 && end > start, 'wrapper segment');
  const shown = [], calls = [], journal = [];
  const c = {
    console, Promise, shown, calls, journal,
    clone1050: v => v == null ? v :
      JSON.parse(JSON.stringify(v)),
    S: { coins: 506, skin: 0, pot: 3, ashBond: 0,
      loot: { r1: 2 } },
    currentUser: { id: 'u1' },
    hud: () => {}, save: () => {},
    toast: t => { shown.push(t); },
    mktApply: () => {},
    window: {
      __mktRows1050: [
        { id: 'expensive', price: 900, quantity: 1,
          item_key: 'r1' },
        { id: 'cheap', price: 200, quantity: 1,
          item_key: 'r1' }],
      __mktTrades1050: { incoming: [
        { id: 'offer1', proposer_assets: { item_key: 'r1',
            quantity: 1 },
          receiver_assets: { coins: 900 } }] },
      __pending1062: {
        add: rec => { journal.push(rec);
          return { id: 'j' + journal.length }; },
        register: () => {}, remove: () => {} } },
    mktRpc: async (name, args, ok) => {
      calls.push(['market', name, args, ok]); return true; },
    echoRpc: async (name, args, ok) => {
      calls.push(['echo', name, args, ok]);
      return { ok: true }; } };
  c.window.window = c.window;
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);

  /* Insufficient market buy: instant honest answer, no
     success toast, no journal, no server tap, coins intact. */
  let out = await vm.runInContext(
    "mktRpc('etranom_v203_market_buy'," +
    "{p_listing_id:'expensive'},'🏺 خرید کامل شد.')", c);
  assert.equal(out, false);
  assert.deepEqual(shown, ['سکه‌ات برای این خرید کافی نیست.']);
  assert.equal(calls.length, 0);
  assert.equal(journal.length, 0);
  assert.equal(c.S.coins, 506);

  /* Insufficient trade accept likewise. */
  shown.length = 0;
  out = await vm.runInContext(
    "mktRpc('etranom_v203_trade_respond'," +
    "{p_offer_id:'offer1',p_accept:true},'🤝 پیمان پذیرفته شد.')", c);
  assert.equal(out, false);
  assert.deepEqual(shown,
    ['سکه‌ات برای پذیرفتن این پیمان کافی نیست.']);
  assert.equal(calls.length, 0);
  assert.equal(journal.length, 0);

  /* Valid buy double tap: one optimistic deduction, one
     journal record, one confirm, confirm gets ok=null so it
     can never repeat the instant success however late the
     busy server answers. */
  shown.length = 0;
  const pair = vm.runInContext(
    "[mktRpc('etranom_v203_market_buy'," +
    "{p_listing_id:'cheap'},'🏺 خرید کامل شد.')," +
    "mktRpc('etranom_v203_market_buy'," +
    "{p_listing_id:'cheap'},'🏺 خرید کامل شد.')]", c);
  assert.equal(pair[0], pair[1], 'double tap joins one tap');
  assert.equal(await pair[0], true);
  assert.deepEqual(shown, ['🏺 خرید کامل شد.']);
  assert.equal(c.S.coins, 306, 'coins deducted once');
  assert.equal(c.S.loot.r1, 3, 'item granted once');
  assert.equal(journal.length, 1);
  assert.equal(JSON.stringify(calls), JSON.stringify(
    [['market', 'etranom_v203_market_buy',
      { p_listing_id: 'cheap' }, null]]));

  /* Echo: insufficient wager and exact double tap. */
  shown.length = 0; calls.length = 0; journal.length = 0;
  out = await vm.runInContext(
    "echoRpc('etranom_v206_create'," +
    "{p_hero_name:'',p_wager:900,p_stance:'flame'}," +
    "'🌀 چالش نشست.')", c);
  assert.equal(out, null);
  assert.deepEqual(shown, ['سکه‌ات برای این شرط کافی نیست.']);
  assert.equal(calls.length, 0);
  assert.equal(journal.length, 0);
  shown.length = 0;
  const epair = vm.runInContext(
    "[echoRpc('etranom_v206_create'," +
    "{p_hero_name:'',p_wager:100,p_stance:'flame'}," +
    "'🌀 چالش نشست.')," +
    "echoRpc('etranom_v206_create'," +
    "{p_hero_name:'',p_wager:100,p_stance:'flame'}," +
    "'🌀 چالش نشست.')]", c);
  assert.equal(epair[0], epair[1]);
  await epair[0];
  assert.deepEqual(shown, ['🌀 چالش نشست.']);
  assert.equal(journal.length, 1);
  assert.equal(JSON.stringify(calls), JSON.stringify(
    [['echo', 'etranom_v206_create',
      { p_hero_name: '', p_wager: 100, p_stance: 'flame' },
      null]]));

  /* No live session: no false instant success. */
  c.currentUser = null;
  shown.length = 0; calls.length = 0; journal.length = 0;
  out = await vm.runInContext(
    "mktRpc('etranom_v203_market_buy'," +
    "{p_listing_id:'cheap'},'🏺 خرید کامل شد.')", c);
  assert.equal(out, false);
  out = await vm.runInContext(
    "echoRpc('etranom_v206_create'," +
    "{p_hero_name:'',p_wager:0,p_stance:'flame'}," +
    "'🌀 چالش نشست.')", c);
  assert.equal(out, null);
  assert.deepEqual(shown, [
    'برای بازار خاکستر باید آنلاین و وارد حساب باشی.',
    'برای نبرد پژواک باید آنلاین و وارد حساب باشی.']);
  assert.equal(calls.length, 0);
  assert.equal(journal.length, 0);
  assert.equal(c.S.coins, 306);
}

console.log('v1086 instant success possible/once ok');
