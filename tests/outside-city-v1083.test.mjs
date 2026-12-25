import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1083/);
assert.match(idx, /outside-city-v996\.js\?v=1083/);
for (const k of [
  'stampLessProfileOtherHeroClearsStamp1083:true',
  'stampCaptureGenerationBound1083:true',
  'lateCaptureNeverStampsRecreatedHero1083:true',
  'pendingGuardLiftsWhenStampLands1083:true',
  'coinsOnce1083:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1083:true'])
  assert.ok(js.includes(k), k);
assert.ok(idx.includes(
  'stampLessProfileOtherHeroClearsStamp:true'));
assert.ok(idx.includes('stampCaptureGenerationBound:true'));
assert.ok(idx.includes('const stampGuard1083=profileHeroStamp1081'));
assert.ok(idx.includes('profileHeroStamp1081!==stampGuard1083'));

const T0 = new Date(Date.now() - 86400000).toISOString();
const T1 = new Date(Date.now() - 3600000).toISOString();

/* Stamp-less profile behavioural: the known persisted stamp
   is kept only for the SAME hero identity. A stamp-less
   profile for a different hero (fresh-started elsewhere and
   recreated) must not inherit the deleted hero's stamp. */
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
    { display_name: 'NewHero', player_class: 'ranger',
      hero_created_at: null },
    { heroName: 'OldHero', cls: 'warrior', heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, '',
    'stamp-less other hero never inherits deleted stamp');
  assert.equal(c.profileHeroStamp1081.stamp, '');
  c = run(
    { display_name: 'Eron', player_class: 'ranger',
      hero_created_at: null },
    { heroName: 'Eron', cls: 'warrior', heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, '',
    'same name but different class is a different hero');
  c = run(
    { display_name: 'Eron', player_class: 'warrior',
      hero_created_at: null },
    { heroName: 'Eron', cls: 'warrior', heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T0,
    'stamp-less same hero keeps known stamp (v1082)');
  assert.equal(c.profileHeroStamp1081.stamp, T0);
  c = run(
    { display_name: 'NewHero', player_class: 'ranger',
      hero_created_at: T1 },
    { heroName: 'OldHero', cls: 'warrior', heroCreatedAt: T0 });
  assert.equal(c.S.heroCreatedAt, T1,
    'profile stamp still wins for the new hero');
}

/* RPC-create stamp capture is generation-bound: a late
   capture reply for the deleted hero must never stamp the
   recreated same-name hero, and the pending guard lifts
   when the stamp lands another way. */
{
  const start = idx.indexOf(
    'profileHeroStamp1081={uid:uid497,stamp:createdStamp1080');
  const end = idx.indexOf("\nscene='city'", start);
  assert.ok(start > 0 && end > start);
  const src = idx.slice(start, end);
  const tick = () => new Promise(r => setTimeout(r, 10));

  let resolveRows;
  const c = { console, JSON, Date, Math, Promise, setTimeout,
    profileHeroStamp1081: { uid: '', stamp: '' },
    uid497: 'u1', createdStamp1080: '', serverDone: true,
    currentUser: { id: 'u1' }, name: 'Eron',
    S: { heroName: 'Eron', heroCreatedAt: '' },
    supabase: null, saved: 0,
    save() { this.saved++; },
    wait1028: async () => {},
    cachedSession1030: () => ({
      access_token: 'tok', user: { id: 'u1' },
      expires_at: Date.now() / 1000 + 3600 }),
    directRows1038: () =>
      new Promise(r => { resolveRows = r; }) };
  vm.createContext(c);
  vm.runInContext(src, c);
  await tick();
  assert.equal(c.profileHeroStamp1081.pending1082, true,
    'pending capture guard armed');
  /* fresh start + recreate same name replaces the guard */
  const newGuard = { uid: 'u1', stamp: '', pending1082: true };
  c.profileHeroStamp1081 = newGuard;
  resolveRows({ data: { display_name: 'Eron',
    hero_created_at: T0 }, error: null });
  await tick(); await tick();
  assert.equal(c.S.heroCreatedAt, '',
    'late capture never stamps recreated same-name hero');
  assert.equal(c.profileHeroStamp1081, newGuard,
    'recreated hero guard untouched by stale capture');
  assert.equal(c.saved, 0);

  const c2 = { console, JSON, Date, Math, Promise, setTimeout,
    profileHeroStamp1081: { uid: '', stamp: '' },
    uid497: 'u1', createdStamp1080: '', serverDone: true,
    currentUser: { id: 'u1' }, name: 'Eron',
    S: { heroName: 'Eron', heroCreatedAt: T1 },
    supabase: null, saved: 0,
    save() { this.saved++; },
    wait1028: async () => {},
    cachedSession1030: () => ({
      access_token: 'tok', user: { id: 'u1' },
      expires_at: Date.now() / 1000 + 3600 }),
    directRows1038: async () => {
      throw new Error('must not read'); } };
  vm.createContext(c2);
  vm.runInContext(src, c2);
  await tick(); await tick();
  assert.equal(c2.profileHeroStamp1081.stamp, T1,
    'pending guard adopts landed stamp');
  assert.ok(!c2.profileHeroStamp1081.pending1082,
    'pending guard lifts when stamp already landed');
}

console.log('v1083 stamp generation bound ok');
