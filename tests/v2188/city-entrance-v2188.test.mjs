import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { auditCityEntranceV2188, ETRANOM_CITY_ENTRANCE_V2188 } from '../../systems/safe-zone/city-entrance-v2188.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
test('V2188 city entrance composition is complete and visual-only', () => {
  const audit = auditCityEntranceV2188(); assert.equal(audit.ok, true); assert.equal(audit.mainGate, 1); assert.equal(audit.towers, 2); assert.equal(audit.wallSegments, 6); assert.equal(audit.visualOnly, true);
});
test('main entrance remains aligned with canonical north wall opening', () => {
  assert.deepEqual(ETRANOM_CITY_ENTRANCE_V2188.anchor, { x: 1500, y: 520 });
  assert.equal(ETRANOM_CITY_ENTRANCE_V2188.towers[0].x, 1360); assert.equal(ETRANOM_CITY_ENTRANCE_V2188.towers[1].x, 1640);
});
test('all entrance art references resolve to existing ETRANOM assets', () => {
  for (const f of ['assets/safe-zone/world-kit-v2166/mossy_stone_arch_gate.png','assets/safe-zone/sprite-conversion-v2118/watchtower.png','assets/safe-zone/world-kit-v2166/mossy_stone_wall_segment.png','assets/safe-zone/world-kit-v2166/dirt_road_straight.png']) assert.ok(fs.existsSync(path.join(root, f)), f);
});
test('game renderer wires both entrance passes and updates cache-busted build', () => {
  const game = fs.readFileSync(path.join(root,'game.js'),'utf8'), html = fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.match(game,/drawCityEntranceCorrectionGroundV2189\(ctx, camX, camY\)/); assert.match(game,/drawCityEntranceCorrectionStructuresV2189\(ctx, camX, camY, t, entranceNight\)/); assert.match(game,/2201-phase17-terrain-road-integration-repair/); assert.match(html,/game\.js\?v=2201-phase17-terrain-road-integration-repair/);
});
test('phase 6 does not alter world movement, collision, or canonical perimeter gate data', () => {
  const game = fs.readFileSync(path.join(root,'game.js'),'utf8'), structure = fs.readFileSync(path.join(root,'systems/world/world-structure-v2138.js'),'utf8');
  assert.match(game,/buildWorldPhysicsWorldV2161/); assert.match(game,/resolveWorldMovementV2161/); assert.match(structure,/perimeterGates:\s*\[/);
  assert.equal(ETRANOM_CITY_ENTRANCE_V2188.visualOnly, true);
});
