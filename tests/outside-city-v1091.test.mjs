import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1091/);
assert.match(idx, /outside-city-v996\.js\?v=1091/);
for (const k of [
  'exactDoubleTapOnceChoicesClaimsQuests1091:true',
  'successToastNotOverwrittenBySecondTap1091:true',
  'nextPendingChoiceNeverConsumed1091:true',
  'shiftedIndexOnePerWindow1091:true',
  'socialInviteOnce1091:true',
  'settingsToggleNotUndone1091:true',
  'realRepeatAfterWindowStillInstant1091:true',
  'coinsOnce1091:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1091:true',
  "wrapLocal1089('turnQuest'",
  "wrapLocal1089('claimMission'",
  "wrapLocal1089('chooseDungeonBlessing884'",
  "wrapLocal1089('claimMailIdx'",
  "wrapLocal1089('inviteGrp'",
  "wrapLocal1089('sourceRuins830'",
  "wrapLocal1089('toggleSound'",
  "wrapLocal1089('interact'"])
  assert.ok(js.includes(k), k);

/* Behavioural: shipped wrappers with stub taps and a
   controllable clock. */
{
  const start = js.indexOf('  const recentTaps1088');
  const end = js.indexOf('  const owned1087', start);
  assert.ok(start > 0 && end > start, 'wrapper segment');
  const calls = [];
  const names = [
    'acceptQuest','turnQuest','acceptGuestErrand729',
    'turnGuestErrand729','acceptOutsideErrand899',
    'turnOutsideErrand899','acceptRegionChain867',
    'turnRegionChain867','acceptSourceQuest830',
    'turnSourceQuest830','claimAch','claimMission',
    'claimDeepEvent869','claimMailIdx','echoAcceptIdx',
    'echoDeclineIdx','echoCancelIdx','mountAshHomeTrophy',
    'towerPick','chooseBossOath887',
    'chooseCompanionPath888','chooseDungeonBlessing884',
    'chooseMountTraining889','chooseOutsideGarden901',
    'chooseProfessionPath890','chooseRuinBoon886',
    'chooseTowerRelic885','storyChoose','pickSpec',
    'towerChangeJob','createGuild','inviteGrp','acceptGrp',
    'declineGrp','kickGrp','leaveGrp','deepStart','deepWave',
    'deepAbandon','deepHidden','sourceDungeonStart830',
    'sourceDungeonWave830','sourceDungeonAbandon830',
    'sourceRuins830','sourceTower830','mirrorFight',
    'towerFight','startTraining','trainEchoSoldiers',
    'guildHallDefense','gardenAshHome','restAshHome',
    'equipMount','equipSourceItem828','upgradeHouse',
    'renameCompanion','setDifficulty','toggleHeroStyle',
    'toggleSound','toggleAudioMusic','toggleAudioSfx',
    'setAudioVolume','audioPreview','cycleZoom','interact',
    'enterBossRoom','enterOwnHouse894'];
  const c = { console, calls, now: 3000000, window: {},
    document: { addEventListener: () => {} } };
  c.Date = class extends Date { static now() { return c.now; } };
  for (const n of names)
    c.window[n] = (...a) => { calls.push([n, ...a]); };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);
  const later = () => { c.now += 701; };
  const count = n => calls.filter(x => x[0] === n).length;

  /* Quest / claim exact double tap is one tap, so the
     second tap cannot overwrite the success toast with
     an already-active / not-ready error; a different
     quest or claim still works at once. */
  c.window.turnQuest('q1'); c.window.turnQuest('q1');
  c.window.turnQuest('q2');
  assert.deepEqual(calls.filter(x => x[0] === 'turnQuest'),
    [['turnQuest', 'q1'], ['turnQuest', 'q2']]);
  later();
  c.window.claimMission('daily', false);
  c.window.claimMission('daily', false);
  c.window.claimMission('daily', true);
  assert.equal(count('claimMission'), 2);
  later(); c.window.claimMission('daily', false);
  assert.equal(count('claimMission'), 3);

  /* One pending choice per window: a fast second tap on
     a DIFFERENT blessing/boon/relic/path cannot consume
     the next pending choice or overwrite the first. */
  for (const n of ['chooseDungeonBlessing884',
    'chooseRuinBoon886', 'chooseTowerRelic885',
    'chooseBossOath887', 'chooseCompanionPath888',
    'chooseMountTraining889', 'chooseProfessionPath890']) {
    later();
    c.window[n]('first'); c.window[n]('second');
    assert.equal(count(n), 1, n);
    later(); c.window[n]('second');
    assert.equal(count(n), 2, n + ' repeat');
  }
  later();
  c.window.storyChoose(2, 0); c.window.storyChoose(2, 1);
  c.window.storyChoose(3, 1);
  assert.equal(count('storyChoose'), 2);

  /* Shifted list index: one mail claim / echo accept /
     trophy mount / tower pick per window, so the second
     tap cannot act on the next row. */
  for (const n of ['claimMailIdx', 'echoAcceptIdx',
    'echoDeclineIdx', 'echoCancelIdx', 'mountAshHomeTrophy',
    'towerPick']) {
    later();
    c.window[n](0); c.window[n](0);
    assert.equal(count(n), 1, n);
    later(); c.window[n](0);
    assert.equal(count(n), 2, n + ' repeat');
  }

  /* Social: exact invite once, another person at once;
     accept/leave exact double once. */
  later();
  c.window.inviteGrp('party', 'p1');
  c.window.inviteGrp('party', 'p1');
  c.window.inviteGrp('party', 'p2');
  assert.equal(count('inviteGrp'), 2);
  later();
  c.window.acceptGrp('guild'); c.window.acceptGrp('guild');
  c.window.acceptGrp('party');
  assert.equal(count('acceptGrp'), 2);

  /* Repeatable ruins / settings toggles / interact:
     exact double once, real repeat after window. */
  for (const [n, ...a] of [['sourceRuins830'],
    ['toggleSound'], ['toggleAudioMusic'], ['cycleZoom'],
    ['toggleHeroStyle'], ['interact'], ['deepWave'],
    ['sourceTower830'], ['upgradeHouse'], ['audioPreview'],
    ['setAudioVolume', 0.1], ['enterOwnHouse894']]) {
    later();
    c.window[n](...a); c.window[n](...a);
    assert.equal(count(n), 1, n);
    later(); c.window[n](...a);
    assert.equal(count(n), 2, n + ' repeat');
  }
}

console.log('v1091 exact double tap once choices claims quests ok');
