// ETRANOM V2213 — Redesign integration loader.
// Imported by index.html BEFORE game.js. It registers the redesign on window
// (window.ETRANOM_REDESIGN_V2213) and runs the combined audit. It does NOT
// change auth, Supabase, online presence, or the existing game.js flow.
import { REDESIGN_ASSETS_V2213, auditRedesignAssetsV2213 } from './redesign-assets-v2213.js?v=2213';
import { CARD_BATTLE_ACTIONS_V2213, auditCardBattleV2213 } from './card-battle-v2213.js?v=2213';
import { REGION_ONE_ZONES_V2213, auditRegionOneFlowV2213 } from './region-one-flow-v2213.js?v=2213';
import { LIVE_INTERIOR_GRIDS_V2213, auditLiveInteriorsV2213 } from './live-interiors-v2213.js?v=2213';

export const REDESIGN_INTEGRATION_VERSION_V2213 = '2213.0.0';
export function auditRedesignIntegrationV2213() {
  const assets = auditRedesignAssetsV2213();
  const cardBattle = auditCardBattleV2213();
  const regionOne = auditRegionOneFlowV2213();
  const interiors = auditLiveInteriorsV2213();
  const ok = assets.ok && cardBattle.ok && regionOne.ok && interiors.ok;
  return Object.freeze({ ok, version: REDESIGN_INTEGRATION_VERSION_V2213, assets, cardBattle, regionOne, interiors });
}
export const REDESIGN_INTEGRATION_V2213 = Object.freeze({
  version: REDESIGN_INTEGRATION_VERSION_V2213,
  assets: REDESIGN_ASSETS_V2213,
  cardBattleActions: CARD_BATTLE_ACTIONS_V2213,
  regionOneZones: REGION_ONE_ZONES_V2213,
  liveInteriorGrids: LIVE_INTERIOR_GRIDS_V2213,
  audit: auditRedesignIntegrationV2213,
});
if (typeof window !== 'undefined') {
  window.ETRANOM_REDESIGN_V2213 = REDESIGN_INTEGRATION_V2213;
  window.ETRANOM_REDESIGN_AUDIT_V2213 = auditRedesignIntegrationV2213();
  if (!window.ETRANOM_REDESIGN_AUDIT_V2213.ok) console.error('[ETRANOM] Redesign integration audit failed:', window.ETRANOM_REDESIGN_AUDIT_V2213);
  else console.info('[ETRANOM] Redesign V2213 integrated: 58 assets, card battle, Region 1 flow, 27 live interiors.');
}

// V2240 live wiring: expose all new systems audit on window for the live game.
try {
  const { auditAllSystemsV2232 } = await import('./all-systems-v2232.js');
  if (typeof window !== 'undefined') window.ETRANOM_ALL_SYSTEMS_AUDIT_V2240 = auditAllSystemsV2232;
} catch (e) { /* game continues with V2203 world */ }

// V2242 playable core: battle card frame + unified stats + rewards, on window.
try {
  const playable = await import('./playable-core-v2242.js');
  if (typeof window !== 'undefined') {
    window.ETRANOM_PLAYABLE_CORE_V2242 = playable;
    window.ETRANOM_PLAYABLE_CORE_AUDIT_V2242 = playable.auditPlayableCoreV2242();
  }
} catch (e) { /* game continues with V2203 world */ }

// V2243 live UI: battle card frame overlay + inventory/shop/craft/save.
try {
  const liveUi = await import('./live-ui-v2243.js');
  if (typeof window !== 'undefined') {
    window.ETRANOM_LIVE_UI_V2243 = liveUi;
    window.ETRANOM_LIVE_UI_AUDIT_V2243 = liveUi.auditLiveUiV2243();
    liveUi.mountLiveUiV2243();
  }
} catch (e) { /* game continues with V2203 world */ }

// V2244 adventure runs: dungeons (6 waves), tower (20 floors), chests, companions.
try {
  const adventure = await import('./adventure-v2244.js');
  if (typeof window !== 'undefined') {
    window.ETRANOM_ADVENTURE_V2244 = adventure;
    window.ETRANOM_ADVENTURE_AUDIT_V2244 = adventure.auditAdventureV2244();
  }
} catch (e) { /* game continues with V2203 world */ }

// V2250 spec runtime: all 52 specs / 520 menu skills execute through one engine.
try {
  const specRuntime = await import('./spec-runtime-v2250.js');
  const catalog = await (await fetch('content/packs/complete-systems/skills.json')).json().catch(() => ({ skills: [] }));
  if (typeof window !== 'undefined') {
    window.ETRANOM_SPEC_RUNTIME_V2250 = specRuntime;
    window.ETRANOM_SPEC_RUNTIME_AUDIT_V2250 = specRuntime.auditSpecRuntimeV2250(catalog.skills);
  }
} catch (e) { /* game continues with V2203 world */ }
