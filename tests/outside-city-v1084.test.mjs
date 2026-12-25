import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1084/);
assert.match(idx, /outside-city-v996\.js\?v=1084/);
for (const k of [
  'stampLessLowerLevelHeroClearsStamp1084:true',
  'stampIdentityMustBePresent1084:true',
  'sameNameClassLowerLevelNeverInheritsStamp1084:true',
  'coinsOnce1084:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1084:true'])
  assert.ok(js.includes(k), k);
assert.ok(idx.includes('stampLessLowerLevelHeroClearsStamp:true'));
assert.ok(idx.includes('stampIdentityMustBePresent:true'));
assert.ok(idx.includes('prevHeroLv1084=S.lv'));
assert.ok(idx.includes('profile.player_level<prevHeroLv1084'));

const T0 = new Date(Date.now() - 86400000).toISOString();
const T1 = new Date(Date.now() - 3600000).toISOString();

/* Stamp-less profile behavioural: v1083 matched name+class
   only, so a recreated hero with the SAME name+class at a
   lower level still inherited the deleted hero's stamp, and
   a missing local name/class counted as a match. Level never
   drops, so a lower profile level is a different hero. */
{
  const start = idx.indexOf('if(profile){const prevHeroName1083');
  const endMark = 'heroExists=true;S.heroCreated=1}}';
  const end = idx.indexOf(endMark, start);
  assert.ok(start > 0 && end > start);
  const src = idx.slice(start, end + endMark.length);
  const run = (profile, S) => {
    const c = { console, JSON, Date, Math, profile, S,
      profileName: '', profileLoadedName: '',
      profileHeroStamp1081: { uid: '', stamp: '' },
      uid494: 'u1', heroExists: false,
      validHeroName: v => typeof v === 'string' && v.trim().length >= 2,
      classIdFromValue: v =>
        ['warrior', 'ranger', 'wizard'].includes(v) ? v : '',
      SPEC_STATS: {},
      $: () => ({ textContent: '' }) };
    vm.createContext(c);
    vm.runInContext(src, c);
    return c;
  };
  let c = run(
    { display_name: 'Eron', player_class: 'warrior',
      player_level: 1, hero_created_at: null },
    { heroName: 'Eron', cls: 'warrior', lv: 3, heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, '',
    'same name+class lower level never inherits deleted stamp');
  assert.equal(c.profileHeroStamp1081.stamp, '');
  c = run(
    { display_name: 'Eron', player_class: 'warrior',
      player_level: 3, hero_created_at: null },
    { heroName: 'Eron', cls: 'warrior', lv: 3, heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T0,
    'stamp-less same hero same level keeps known stamp');
  assert.equal(c.profileHeroStamp1081.stamp, T0);
  c = run(
    { display_name: 'Eron', player_class: 'warrior',
      player_level: 5, hero_created_at: null },
    { heroName: 'Eron', cls: 'warrior', lv: 3, heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T0,
    'higher profile level is the same hero progressed elsewhere');
  c = run(
    { display_name: 'Eron', player_class: 'warrior',
      player_level: 3, hero_created_at: null },
    { heroName: '', cls: 'warrior', lv: 3, heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, '',
    'missing local name cannot prove identity, stamp cleared');
  c = run(
    { display_name: 'Eron', player_class: 'warrior',
      player_level: 1, hero_created_at: T1 },
    { heroName: 'Eron', cls: 'warrior', lv: 3, heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T1,
    'profile stamp still wins for the recreated hero');
}

console.log('v1084 stamp-less lower level hero ok');
