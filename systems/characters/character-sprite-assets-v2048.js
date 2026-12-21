/** V2203: legacy SVG avatar art removed. Keep the identity-only API stable. */
import { CHARACTER_IDENTITY_ROSTER_V2047 } from './character-identity-roster-v2047.js?v=2203';
export const CHARACTER_SPRITE_ASSETS_V2048 = Object.freeze(CHARACTER_IDENTITY_ROSTER_V2047.map(item => Object.freeze({
  specializationId: item.specializationId,
  specializationNameFa: item.specializationNameFa,
  spriteUrl: null,
  width: 0,
  height: 0,
  gameplayMutation: false,
  visualAssetsStatus: 'retired_pending_redesign'
})));
export function getCharacterSpriteAssetV2048(specializationId) {
  return CHARACTER_SPRITE_ASSETS_V2048.find(item => item.specializationId === String(specializationId || '').trim()) || null;
}
export function auditCharacterSpriteAssetsV2048() {
  const ids = CHARACTER_SPRITE_ASSETS_V2048.map(item => item.specializationId);
  return Object.freeze({ complete: ids.length === 40 && new Set(ids).size === 40, count: ids.length, imageAssetCount: 0, visualAssetsStatus: 'retired_pending_redesign', errors: Object.freeze([]) });
}
