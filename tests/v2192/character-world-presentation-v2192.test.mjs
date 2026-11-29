import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ETRANOM_CHARACTER_WORLD_PRESENTATION_V2192,
  getWorldActorGroundAnchorV2192,
  getWorldActorShadowV2192,
  getWorldActorSpriteRectV2192,
  splitWorldActorsAtDepthV2192,
  auditCharacterWorldPresentationV2192
} from '../../systems/characters/character-world-presentation-v2192.js';

test('local and remote avatars share the canonical foot anchor', () => {
  assert.deepEqual(getWorldActorGroundAnchorV2192({x:12,y:20},'local'), {x:12,y:36,depth:48,kind:'local'});
  assert.deepEqual(getWorldActorGroundAnchorV2192({x:12,y:20},'remote'), {x:12,y:36,depth:48,kind:'remote'});
});

test('NPC anchor includes its authored 17-unit foot contact', () => {
  assert.equal(getWorldActorGroundAnchorV2192({x:4,y:9},'npc').depth, 30);
});

test('sprite rectangle scales around the ground-contact point', () => {
  const rect = getWorldActorSpriteRectV2192({x:50,y:100},48,64,1.1,.9);
  assert.ok(Math.abs(rect.x - 23.6) < 1e-9);
  assert.ok(Math.abs(rect.y - 42.4) < 1e-9);
  assert.ok(Math.abs(rect.width - 52.8) < 1e-9);
  assert.equal(rect.height,57.6);
  assert.equal(rect.footX,50);
  assert.equal(rect.footY,100);
});

test('contact shadow remains at the foot anchor and independent of body scale', () => {
  const shadow = getWorldActorShadowV2192({x:8,y:30},'local',{shadowScaleX:1.1});
  assert.equal(shadow.y,31);
  assert.equal(shadow.radiusY,3.4);
  assert.ok(shadow.radiusX > 10.2);
});

test('NPCs are partitioned by foot-contact depth rather than sprite origin', () => {
  const actors = [{id:'back',x:0,y:0},{id:'front',x:0,y:30},{id:'same',x:0,y:18}];
  const split = splitWorldActorsAtDepthV2192(actors,{x:0,y:35,depth:35});
  assert.deepEqual(split.far.map(a=>a.id),['back','same']);
  assert.deepEqual(split.near.map(a=>a.id),['front']);
});

test('presentation audit and explicit safety contract pass', () => {
  assert.equal(ETRANOM_CHARACTER_WORLD_PRESENTATION_V2192.sprite.width,48);
  assert.equal(auditCharacterWorldPresentationV2192().ok,true);
  assert.equal(auditCharacterWorldPresentationV2192().logicalCoordinatesUntouched,true);
});
