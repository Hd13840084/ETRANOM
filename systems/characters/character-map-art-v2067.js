/** ETRANOM V2203: character map art is intentionally absent until the visual redesign. */
import { resolveMapSpecializationV2066 } from './character-map-binding-v2066.js?v=2129';
export function getMapCharacterArtV2067(player = {}) {
  const specializationId = resolveMapSpecializationV2066(player);
  return Object.freeze({ specializationId, src: null, width: 0, height: 0, anchor: 'feet_center', artTier: 'pending_visual_redesign' });
}
