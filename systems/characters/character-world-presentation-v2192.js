/**
 * ETRANOM V2192 — canonical world-space presentation for map actors.
 * All actors use their visible foot-contact point for isometric depth and
 * ground shadows. Logical movement/collision coordinates remain untouched.
 */
export const ETRANOM_CHARACTER_WORLD_PRESENTATION_V2192 = Object.freeze({
  version: 2192,
  stage: 48,
  coordinateContract: 'logical actor origin + authored sprite foot offset; depth uses foot-contact anchor',
  sprite: Object.freeze({ width: 48, height: 64, anchorX: 0.5, anchorY: 1 }),
  footOffsets: Object.freeze({ local: 16, remote: 16, npc: 17 }),
  shadow: Object.freeze({ local: [10.2, 3.4], remote: [10.8, 3.6], npc: [14, 6], yOffset: 1 }),
  rules: Object.freeze([
    'Do not mutate logical position, movement velocity, collision body, or server presence coordinates.',
    'Use the visible foot-contact anchor, not sprite top-left, for x+y painter depth.',
    'Local and remote player sprites share the same 48x64 authored map scale.',
    'Contact shadows sit immediately below the foot anchor and do not scale with the sprite body.',
    'Nameplates remain upright screen-facing overlays and are excluded from world-depth sorting.'
  ])
});

const finite = (value, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback;

export function getWorldActorGroundAnchorV2192(actor, kind = 'local') {
  const offset = ETRANOM_CHARACTER_WORLD_PRESENTATION_V2192.footOffsets[kind] ?? 16;
  return Object.freeze({
    x: finite(actor?.x),
    y: finite(actor?.y) + offset,
    depth: finite(actor?.x) + finite(actor?.y) + offset,
    kind
  });
}

export function getWorldActorShadowV2192(anchor, kind = 'local', pose = {}) {
  const shape = ETRANOM_CHARACTER_WORLD_PRESENTATION_V2192.shadow[kind] || ETRANOM_CHARACTER_WORLD_PRESENTATION_V2192.shadow.local;
  const scale = Math.max(0.8, Math.min(1.25, finite(pose.shadowScaleX, 1)));
  return Object.freeze({
    x: finite(anchor?.x),
    y: finite(anchor?.y) + ETRANOM_CHARACTER_WORLD_PRESENTATION_V2192.shadow.yOffset,
    radiusX: shape[0] * scale,
    radiusY: shape[1],
    alpha: kind === 'remote' ? 0.42 : kind === 'npc' ? 0.48 : 0.56
  });
}

export function getWorldActorSpriteRectV2192(anchor, width = 48, height = 64, scaleX = 1, scaleY = 1) {
  const w = Math.max(1, finite(width, 48));
  const h = Math.max(1, finite(height, 64));
  const sx = Math.max(0.85, Math.min(1.2, finite(scaleX, 1)));
  const sy = Math.max(0.85, Math.min(1.2, finite(scaleY, 1)));
  const drawWidth = w * sx;
  const drawHeight = h * sy;
  const x = finite(anchor?.x) - drawWidth / 2;
  const y = finite(anchor?.y) - drawHeight;
  return Object.freeze({ x, y, width: drawWidth, height: drawHeight, footX: finite(anchor?.x), footY: finite(anchor?.y) });
}

export function splitWorldActorsAtDepthV2192(actors, actorAnchor, getKind = () => 'npc') {
  const depth = finite(actorAnchor?.depth, finite(actorAnchor?.x) + finite(actorAnchor?.y));
  const far = [], near = [];
  for (const actor of Array.isArray(actors) ? actors : []) {
    const anchor = getWorldActorGroundAnchorV2192(actor, getKind(actor));
    (anchor.depth <= depth ? far : near).push(actor);
  }
  far.sort((a, b) => getWorldActorGroundAnchorV2192(a, getKind(a)).depth - getWorldActorGroundAnchorV2192(b, getKind(b)).depth);
  near.sort((a, b) => getWorldActorGroundAnchorV2192(a, getKind(a)).depth - getWorldActorGroundAnchorV2192(b, getKind(b)).depth);
  return Object.freeze({ far: Object.freeze(far), near: Object.freeze(near), actorDepth: depth });
}

export function auditCharacterWorldPresentationV2192() {
  const local = getWorldActorGroundAnchorV2192({ x: 100, y: 200 }, 'local');
  const remote = getWorldActorGroundAnchorV2192({ x: 100, y: 200 }, 'remote');
  const npc = getWorldActorGroundAnchorV2192({ x: 100, y: 200 }, 'npc');
  const rect = getWorldActorSpriteRectV2192(local);
  const shadow = getWorldActorShadowV2192(local, 'local');
  const ok = local.depth === 316 && remote.depth === 316 && npc.depth === 317 &&
    rect.x === 76 && rect.y === 152 && rect.width === 48 && rect.height === 64 &&
    shadow.y === 217 && shadow.radiusX > 0 && shadow.radiusY > 0;
  return Object.freeze({ ok, version: 2192, canonicalSprite: '48x64', localDepth: local.depth, remoteDepth: remote.depth, npcDepth: npc.depth, groundAnchorDepth: true, logicalCoordinatesUntouched: true });
}
