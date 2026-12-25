import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1088/);
assert.match(idx, /outside-city-v996\.js\?v=1088/);
for (const k of [
  'exactDoubleTapJoinsOneInstantAction1088:true',
  'homeGuildMailBossHouseDoubleTapOnce1088:true',
  'realRepeatAfterWindowStillInstant1088:true',
  'cancelSecondTapKept1088:true',
  'coinsOnce1088:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1088:true',
  "doubleTap1088('house:choose:'",
  "doubleTap1088('house:deliver:'",
  "doubleTap1088('house:build:'"])
  assert.ok(js.includes(k), k);
/* Cancel's second tap is its confirmation: never deduped. */
{
  const a = js.indexOf('window.cancelHouseBuild962');
  const b = js.indexOf('/* ---- market/echo:', a);
  assert.ok(a > 0 && b > a);
  assert.ok(!js.slice(a, b).includes('doubleTap1088'));
}

/* Behavioural: shipped home/guild/mail/world-boss instant
   wrappers, recording confirm, controllable clock. */
{
  const start = js.indexOf('  function bagAdd1045');
  const end = js.indexOf('  /* ---- house:', start);
  assert.ok(start > 0 && end > start, 'wrapper segment');
  const shown = [], confirms = [];
  const fields = {
    mailHero: { value: 'دوست' }, mailText: { value: 'سلام' },
    mailCoins: { value: '50' }, mailNamed: { value: '-1' },
    mailNamedQty: { value: '1' } };
  const c = {
    console, Promise, shown, confirms, now: 1000000,
    S: { coins: 10000, skin: 100, pot: 0, hp: 100, lv: 3,
      xp: 0, loot: { named: {} },
      ashHome: { lv: 1, ember: 100, used: 0, capacity: 20,
        storage: {}, trophies: {} },
      guildHall: { treasuryCoins: 10000, treasurySkin: 100,
        soulLink: 0, soldiers: 0, forge: 0 } },
    currentUser: { id: 'u1' }, profileName: 'Eron',
    fa: n => String(n), hud: () => {}, save: () => {},
    toast: t => { shown.push(t); return t; },
    $: id => fields[id] || null,
    snap1045: () => ({}),
    confirm1045: (key, fn, args) => {
      confirms.push([key, fn, args]);
      return Promise.resolve(true); },
    myGuild: () => ({ leaderId: 'u1', name: 'انجمن' }),
    ashHomeAct: () => {}, ashHomeApply: () => {},
    guildHallAct: () => {}, guildHallApply: () => {},
    sendMail: () => {}, claimMail: () => {},
    wbStrike: () => {}, wbClaim: async () => {},
    wbWeek: () => 7,
    heroStats: () => ({ derived: { physAtk: 10, magAtk: 10 } }),
    maxHp: () => 100, maxMp: () => 50, beep: () => {},
    window: {} };
  c.Date = class extends Date {
    static now() { return c.now; } };
  c.window.window = c.window;
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const run = code => vm.runInContext(code, c);
  const later = () => { c.now += 701; };

  /* Ash-home upgrade double tap: one level, 300 coins once,
     one confirm, one toast. Real repeat after window works. */
  await run("[ashHomeAct('etranom_ash_home_upgrade_v210',{},'ارتقا')," +
    "ashHomeAct('etranom_ash_home_upgrade_v210',{},'ارتقا')]");
  assert.equal(c.S.ashHome.lv, 2);
  assert.equal(c.S.coins, 9700);
  assert.equal(confirms.length, 1);
  assert.equal(shown.length, 1);
  later();
  await run("ashHomeAct('etranom_ash_home_upgrade_v210',{},'ارتقا')");
  assert.equal(c.S.ashHome.lv, 3);
  assert.equal(c.S.coins, 8500);
  assert.equal(confirms.length, 2);

  /* Feed double tap: 5 skin once; repeat after window again. */
  later(); shown.length = 0; confirms.length = 0;
  await run("[ashHomeAct('etranom_ash_home_feed_v210',{p_skin:5},'خوراندن')," +
    "ashHomeAct('etranom_ash_home_feed_v210',{p_skin:5},'خوراندن')]");
  assert.equal(c.S.skin, 95);
  assert.equal(confirms.length, 1);
  later();
  await run("ashHomeAct('etranom_ash_home_feed_v210',{p_skin:5},'خوراندن')");
  assert.equal(c.S.skin, 90);
  assert.equal(confirms.length, 2);

  /* Guild contribute + train double taps: once each. */
  later(); confirms.length = 0;
  const coins0 = c.S.coins, skin0 = c.S.skin;
  await run("[guildHallAct('etranom_guild_hall_contribute_v209'," +
    "{p_leader:'u1',p_coins:100,p_skin:2},'مشارکت')," +
    "guildHallAct('etranom_guild_hall_contribute_v209'," +
    "{p_leader:'u1',p_coins:100,p_skin:2},'مشارکت')]");
  assert.equal(c.S.coins, coins0 - 100);
  assert.equal(c.S.skin, skin0 - 2);
  assert.equal(confirms.length, 1);
  later();
  await run("[guildHallAct('etranom_guild_hall_train_v209'," +
    "{p_leader:'u1',p_count:1},'سرباز')," +
    "guildHallAct('etranom_guild_hall_train_v209'," +
    "{p_leader:'u1',p_count:1},'سرباز')]");
  assert.equal(c.S.guildHall.soldiers, 1);
  assert.equal(confirms.length, 2);
  later();
  await run("guildHallAct('etranom_guild_hall_train_v209'," +
    "{p_leader:'u1',p_count:1},'سرباز')");
  assert.equal(c.S.guildHall.soldiers, 2);
  assert.equal(confirms.length, 3);

  /* Mail send: same letter refilled inside window is one
     send / one 50-coin deduction; after window it sends. */
  later(); confirms.length = 0;
  const coins1 = c.S.coins;
  await run('sendMail()');
  fields.mailText.value = 'سلام'; fields.mailCoins.value = '50';
  await run('sendMail()');
  assert.equal(c.S.coins, coins1 - 50);
  assert.equal(confirms.length, 1);
  later();
  fields.mailText.value = 'سلام'; fields.mailCoins.value = '50';
  await run('sendMail()');
  assert.equal(c.S.coins, coins1 - 100);
  assert.equal(confirms.length, 2);

  /* World-boss strike double tap: HP cost + confirm once. */
  later(); confirms.length = 0;
  await run('[wbStrike(),wbStrike()]');
  assert.equal(c.S.hp, 96);
  assert.equal(confirms.length, 1);
  later();
  await run('wbStrike()');
  assert.equal(c.S.hp, 92);
  assert.equal(confirms.length, 2);
}

console.log('v1088 exact double tap once everywhere ok');
