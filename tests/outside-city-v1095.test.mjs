import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = p => fs.readFileSync(p, 'utf8');
const idx = read('index.html');
const js = read('assets/outside-city-v996.js');

assert.match(idx, /2026-12-24-outside-reset-clash-v1095/);
assert.match(idx, /outside-city-v996\.js\?v=1095/);
assert.match(idx, /outside-reset-clash-v959\.js\?v=1095/);
for (const k of [
  'ashHomeMoveShiftedRowOnce1095:true',
  'feedNamedNextCheapestOnce1095:true',
  'guildNamedNextCheapestOnce1095:true',
  'realRepeatAfterWindowStillInstant1095:true',
  'coinsOnce1095:true', 'bridges50:true',
  'approvedNew20x5:true', 'plotsPerDistrict:10',
  'extraButton:false', 'newSql:false',
  'richCityV291Applied:false', 'v1095:true',
  "wrapShared1092('moveAshHome','ashHomeMove1095:')",
  "wrapLocal1089('feedAshHomeNamed',()=>'')",
  "wrapLocal1089('contributeGuildNamed',()=>'')"])
  assert.ok(js.includes(k), k);

/* Behavioural: shipped tap guards, stub actions, fake clock.
   The ash-home panel re-renders instantly after a move, so
   the second half of one double tap lands on the next row
   (a different item); the cheapest-named buttons would
   burn the next-cheapest loot. One per window each. */
{
  const start = js.indexOf('  const recentTaps1088');
  const end = js.indexOf('  const owned1087', start);
  assert.ok(start > 0 && end > start, 'tap guard segment');
  const moves = [], feeds = [], guild = [];
  const c = { console, now: 7000000,
    window: {
      moveAshHome: (...a) => moves.push(a),
      feedAshHomeNamed: () => feeds.push(1),
      contributeGuildNamed: () => guild.push(1),
    } };
  c.Date = class extends Date { static now() { return c.now; } };
  vm.createContext(c);
  vm.runInContext(js.slice(start, end), c);

  /* First move lands; the shifted next row inside the
     same double tap does not move a different item. */
  c.window.moveAshHome('skin', 1, false);
  c.now += 120;
  c.window.moveAshHome('pot', 10, false);
  c.window.moveAshHome('r1', 1, true);
  assert.deepEqual(moves, [['skin', 1, false]]);

  /* A deliberate move after the window still works. */
  c.now += 581;
  c.window.moveAshHome('pot', 10, false);
  assert.deepEqual(moves,
    [['skin', 1, false], ['pot', 10, false]]);

  /* Cheapest-named buttons: one burn per window, the
     next-cheapest loot is never burned by a double tap. */
  c.window.feedAshHomeNamed();
  c.now += 120;
  c.window.feedAshHomeNamed();
  assert.equal(feeds.length, 1);
  c.window.contributeGuildNamed();
  c.now += 120;
  c.window.contributeGuildNamed();
  assert.equal(guild.length, 1);

  /* Deliberate repeats after the window still work. */
  c.now += 581;
  c.window.feedAshHomeNamed();
  c.window.contributeGuildNamed();
  assert.equal(feeds.length, 2);
  assert.equal(guild.length, 2);
}

console.log('v1095 shifted-row/next-cheapest double tap once ok');
