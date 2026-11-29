import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { selectLatestWorldPresenceMetaV2198, auditWorldPresenceIntegrityV2198 } from '../../systems/online/world-presence-integrity-v2198.js';
import { ETRANOMWorldPresence } from '../../systems/online/world-presence.js';

test('newest valid session wins even when Supabase returns sessions out of order', () => {
  const selected = selectLatestWorldPresenceMetaV2198([
    { region_id:'starting_region', world_id:'starting_world', x:10, y:20, display_name:'Old', last_seen:'2026-11-29T10:00:00Z' },
    { region_id:'burnt_forest', world_id:'starting_world', x:90, y:120, display_name:'Newest', last_seen:'2026-11-29T10:00:05Z' }
  ]);
  assert.equal(selected.display_name, 'Newest');
  assert.equal(selected.x, 90);
});

test('malformed newest session does not hide an older valid location', () => {
  const selected = selectLatestWorldPresenceMetaV2198([
    { region_id:'starting_region', world_id:'starting_world', x:10, y:20, last_seen:'2026-11-29T10:00:00Z' },
    { region_id:'starting_region', world_id:'starting_world', x:NaN, y:20, last_seen:'2026-11-29T10:00:10Z' }
  ]);
  assert.equal(selected.x, 10);
});


test('null and empty-string coordinates are rejected instead of becoming world origin zero', () => {
  const selected = selectLatestWorldPresenceMetaV2198([
    { region_id:'starting_region', x:null, y:0, last_seen:'2026-11-29T10:00:20Z' },
    { region_id:'starting_region', x:'', y:'', last_seen:'2026-11-29T10:00:30Z' },
    { region_id:'starting_region', x:12, y:34, last_seen:'2026-11-29T10:00:00Z' }
  ]);
  assert.equal(selected.x, 12);
  assert.equal(selected.y, 34);
});

test('one account produces one avatar and the Presence channel remains shared', async () => {
  const handlers = {};
  const presenceState = {
    'remote-account': [
      { region_id:'starting_region', world_id:'starting_world', x:100, y:100, display_name:'Old device', last_seen:'2026-11-29T10:00:00Z' },
      { region_id:'burnt_forest', world_id:'starting_world', x:250, y:350, display_name:'New device', last_seen:'2026-11-29T10:00:10Z' }
    ],
    'self': [{ region_id:'starting_region', world_id:'starting_world', x:0, y:0 }]
  };
  const channel = { on(_type, filter, fn) { handlers[filter.event] = fn; return this; }, subscribe(fn) { queueMicrotask(() => fn('SUBSCRIBED')); return this; }, presenceState() { return presenceState; } };
  const supabase = { __etranomPresenceChannel:channel, channel() { throw new Error('must not open a second channel'); }, from(table) { return { select() { const result={data:[],error:null}; return { or:async()=>result, then:(resolve,reject)=>Promise.resolve(result).then(resolve,reject) }; } }; } };
  globalThis.window = new EventTarget();
  const world = new ETRANOMWorldPresence({ supabase, user:{id:'self'} });
  await world.start();
  const rows = world.getPlayers('starting_world');
  assert.equal(rows.length, 1);
  assert.equal(rows[0].user_id, 'remote-account');
  assert.equal(rows[0].x, 250);
  assert.equal(rows[0].name, 'New device');
  assert.equal(world.channel, channel);
  assert.equal(world.integrityAudit.version, 2198);
  await world.stop();
});


test('unrelated Presence events do not restart stationary avatars interpolation clocks', async () => {
  const state = {
    'moving-player': [{ region_id:'starting_region', world_id:'starting_world', x:100, y:100, display_name:'A', last_seen:'2026-11-29T10:00:00Z' }],
    'other-player': [{ region_id:'starting_region', world_id:'starting_world', x:300, y:300, display_name:'B', last_seen:'2026-11-29T10:00:00Z' }]
  };
  const channel = { on(_type, _filter, _fn) { return this; }, subscribe(fn) { queueMicrotask(() => fn('SUBSCRIBED')); return this; }, presenceState() { return state; } };
  const supabase = { __etranomPresenceChannel:channel, channel() { return channel; }, from(table) { return { select() { const result={data:[],error:null}; return { or:async()=>result, then:(resolve,reject)=>Promise.resolve(result).then(resolve,reject) }; } }; } };
  globalThis.window = new EventTarget();
  const world = new ETRANOMWorldPresence({ supabase, user:{id:'self'} });
  await world.start();
  const before = world.positionCache.get('moving-player').updatedAt;
  state['other-player'][0] = { ...state['other-player'][0], x:320, last_seen:'2026-11-29T10:00:02Z' };
  window.dispatchEvent(new Event('etranom:presence-state'));
  assert.equal(world.positionCache.get('moving-player').updatedAt, before);
  assert.ok(world.positionCache.get('other-player').updatedAt >= before);
  await world.stop();
});

test('integrity audit explicitly keeps presence non-authoritative', () => {
  const audit = auditWorldPresenceIntegrityV2198();
  assert.equal(audit.ok, true);
  assert.equal(audit.authority, 'display-only');
  assert.equal(audit.duplicateSessionPolicy, 'one-avatar-per-account');
});

test('game build, online loader and camera transform remain wired without world-coordinate mutation', async () => {
  const root = new URL('../../', import.meta.url);
  const game = await fs.readFile(new URL('game.js', root), 'utf8');
  const html = await fs.readFile(new URL('index.html', root), 'utf8');
  assert.match(game, /2201-phase17-terrain-road-integration-repair/);
  assert.match(html, /world-presence\.js\?v=2198-phase15-online-integrity/);
  assert.match(game, /createCameraMotionV2197\(cameraBaseRig\)/);
  assert.match(game, /window\.etranomWorldPresence\.updateLocation\(/);
  assert.match(game, /ctx\.translate\(-cameraPosition\.x, -cameraPosition\.y\)/);
  assert.doesNotMatch(game, /other\.x\s*=|other\.y\s*=/);
});
