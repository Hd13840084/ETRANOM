import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1087/);
assert.match(idx, /outside-city-v996\.js\?v=1087/);
for (const k of [
  'instantSuccessOnlyWhenPossible1087:true',
  'ashHomeGuildImpossibleTapAnswersInstantly1087:true',
  'noSessionNeverToastsSuccess1087:true',
  'coinsOnce1087:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1087:true'])
  assert.ok(js.includes(k), k);

/* Behavioural: run the shipped ash-home/guild/mail/world-boss
   instant wrappers with a recording confirm. */
{
  const start = js.indexOf('  function bagAdd1045');
  const end = js.indexOf('  /* ---- house:', start);
  assert.ok(start > 0 && end > start, 'wrapper segment');
  const shown = [], confirms = [], wbCalls = [];
  const c = {
    console, Promise, shown, confirms, wbCalls,
    S: { coins: 100, skin: 2, pot: 0, hp: 50, lv: 3, xp: 0,
      loot: { r1: 2, named: {} }, ashHome: null,
      guildHall: { treasuryCoins: 10, treasurySkin: 0,
        soulLink: 0, soldiers: 0, echo: 0, forge: 0 } },
    currentUser: { id: 'u1' },
    profileName: 'Eron',
    fa: n => String(n),
    hud: () => {}, save: () => {},
    toast: t => { shown.push(t); return t; },
    snap1045: () => ({}),
    confirm1045: (key, fn, args) => {
      confirms.push([key, fn, args]);
      return Promise.resolve(true); },
    myGuild: () => ({ leaderId: 'u1', name: 'انجمن' }),
    ashHomeAct: () => {}, ashHomeApply: () => {},
    guildHallAct: () => {}, guildHallApply: () => {},
    sendMail: () => {}, claimMail: () => {},
    wbStrike: () => {},
    wbClaim: async week => { wbCalls.push(week); },
    wbWeek: () => 7,
    heroStats: () => ({ derived: { physAtk: 10, magAtk: 10 } }),
    maxHp: () => 100, maxMp: () => 50, beep: () => {},
    window: {} };
  c.window.window = c.window;
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const run = code => vm.runInContext(code, c);

  /* Buy ash home with 100 of 500 coins: honest instant
     answer, no home granted, no journal/confirm, coins kept. */
  await run("ashHomeAct('etranom_ash_home_get_v210'," +
    "{p_buy:true},'🔥 خانه خاکستر بنیان گرفت.')");
  assert.deepEqual(shown,
    ['سکه‌ات برای بنیان خانهٔ خاکستر کافی نیست؛ 🪙 ۵۰۰ لازم است.']);
  assert.equal(c.S.coins, 100);
  assert.equal(c.S.ashHome, null);
  assert.equal(confirms.length, 0);

  /* Upgrade without ember, feed without skin, deposit
     without items: all answered on the tap, nothing moves. */
  c.S.coins = 10000;
  c.S.ashHome = { lv: 2, ember: 5, used: 0, capacity: 20,
    storage: {}, trophies: {} };
  shown.length = 0;
  await run("ashHomeAct('etranom_ash_home_upgrade_v210',{},'ارتقا')");
  await run("ashHomeAct('etranom_ash_home_feed_v210',{p_skin:5},'خوراندن')");
  await run("ashHomeAct('etranom_ash_home_move_v210'," +
    "{p_item:'r1',p_qty:5,p_deposit:true},'انبار')");
  await run("ashHomeAct('etranom_ash_home_move_v210'," +
    "{p_item:'r1',p_qty:1,p_deposit:false},'برگشت')");
  assert.equal(shown.length, 4);
  assert.match(shown[0], /اخگر آتشدان برای ارتقا کافی نیست/);
  assert.match(shown[1], /پوست خاکستر کافی نداری/);
  assert.match(shown[2], /این تعداد کالا در کیفت نداری/);
  assert.match(shown[3], /در انبار روح نیست/);
  assert.equal(c.S.ashHome.lv, 2);
  assert.equal(c.S.skin, 2);
  assert.equal(c.S.loot.r1, 2);
  assert.equal(confirms.length, 0);

  /* Valid buy still instant: coins once, home granted,
     success on the tap, one background confirm. */
  c.S.ashHome = null; c.S.coins = 506; shown.length = 0;
  await run("ashHomeAct('etranom_ash_home_get_v210'," +
    "{p_buy:true},'🔥 خانه خاکستر بنیان گرفت.')");
  assert.deepEqual(shown, ['🔥 خانه خاکستر بنیان گرفت.']);
  assert.equal(c.S.coins, 6);
  assert.equal(c.S.ashHome.lv, 1);
  assert.equal(confirms.length, 1);

  /* Guild: contribute beyond coins, upgrade/train beyond
     treasury, non-leader upgrade: answered on the tap. */
  shown.length = 0; confirms.length = 0;
  await run("guildHallAct('etranom_guild_hall_contribute_v209'," +
    "{p_leader:'u1',p_coins:100,p_skin:0},'مشارکت')");
  await run("guildHallAct('etranom_guild_hall_upgrade_v209'," +
    "{p_leader:'u1',p_hall:'forge'},'ارتقا')");
  await run("guildHallAct('etranom_guild_hall_train_v209'," +
    "{p_leader:'u1',p_count:1},'سرباز')");
  c.myGuild = () => ({ leaderId: 'other', name: 'انجمن' });
  c.S.guildHall.treasuryCoins = 99999;
  c.S.guildHall.treasurySkin = 999;
  await run("guildHallAct('etranom_guild_hall_upgrade_v209'," +
    "{p_leader:'other',p_hall:'forge'},'ارتقا')");
  assert.equal(shown.length, 4);
  assert.match(shown[0], /سکه کافی نداری/);
  assert.match(shown[1], /خزانهٔ انجمن برای ارتقا/);
  assert.match(shown[2], /خزانهٔ انجمن برای ساخت سرباز/);
  assert.match(shown[3], /با رهبر انجمن است/);
  assert.equal(c.S.coins, 6);
  assert.equal(c.S.guildHall.forge, 0);
  assert.equal(c.S.guildHall.soldiers, 0);
  assert.equal(confirms.length, 0);

  /* World boss claim: wrong week never toasts success;
     valid week claims once even on double tap. */
  shown.length = 0;
  await run('wbClaim(3)');
  assert.deepEqual(shown, ['سهم این هفته قابل گرفتن نیست.']);
  assert.equal(wbCalls.length, 0);
  shown.length = 0;
  await run('[wbClaim(7),wbClaim(7)]');
  assert.deepEqual(shown, ['🎁 سهمت از تایتان گرفته شد.']);
  assert.deepEqual(wbCalls, [7]);

  /* No live session: mail, claim, strike, home and guild
     taps answer login, never success, send nothing. */
  c.currentUser = null;
  shown.length = 0; confirms.length = 0;
  await run('sendMail()');
  await run("claimMail('m1')");
  await run('wbStrike()');
  await run("ashHomeAct('etranom_ash_home_feed_v210',{p_skin:5},'خوراندن')");
  c.myGuild = () => ({ leaderId: 'u1', name: 'انجمن' });
  await run("guildHallAct('etranom_guild_hall_contribute_v209'," +
    "{p_leader:'u1',p_coins:0,p_skin:5},'مشارکت')");
  assert.equal(shown.length, 5);
  for (const t of shown) assert.match(t, /آنلاین و وارد حساب باشی/);
  assert.equal(confirms.length, 0);
  assert.equal(c.S.coins, 6);
  assert.equal(c.S.hp, 50);
}

console.log('v1087 instant success possible everywhere ok');
