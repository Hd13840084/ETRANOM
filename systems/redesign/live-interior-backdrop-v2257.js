// ETRANOM V2257 — live interior backdrops + visible world backdrop fix.
// World/movement stays isometric; battle stays the text card frame (V2226).
// Pure data + selection logic, shared by game.js interior view and Node audit.
export const INTERIOR_BACKDROPS_V2257 = Object.freeze([
  [/smith|blacksmith|آهنگر|برام/, './assets/redesign/ash-city/interiors/blacksmith-interior-bram.webp'],
  [/inn|مهمان|الا/, './assets/redesign/ash-city/video-style/inn-interior-topdown-ella.webp'],
  [/alchem|کیمیا|لیورا/, './assets/redesign/ash-city/interiors/alchemy-interior-liora.webp'],
  [/guild|انجمن|تورن/, './assets/redesign/ash-city/video-style/guild-interior-topdown-toren.webp'],
  [/clinic|درمان|نارا/, './assets/redesign/ash-city/video-style/clinic-interior-topdown-nara.webp'],
  [/enchant|افسون|آمون/, './assets/redesign/ash-city/video-style/enchanter-interior-topdown-amon.webp'],
  [/temple|shrine|معبد|سنا/, './assets/redesign/ash-city/video-style/shrine-interior-topdown-sena.webp'],
  [/guard|نگهبان|آردن/, './assets/redesign/ash-city/video-style/guardhouse-interior-topdown-arden.webp'],
  [/market|بازار|رن/, './assets/redesign/ash-city/video-style/market-interior-topdown-ren.webp'],
  [/pvp|نبرد|میدان/, './assets/redesign/ash-city/video-style/pvp-interior-topdown.webp'],
  [/stable|اصطبل|میرا/, './assets/redesign/ash-city/video-style/stable-interior-topdown-mira.webp'],
  [/grain|mill|آسیاب|نانوایی/, './assets/redesign/settlements/grainfield-interior-mill-bakery.webp'],
  [/rootwood|hunter|شکار/, './assets/redesign/settlements/rootwood-interior-hunters-lodge.webp'],
  [/ironhollow|smelt|ذوب|معدن/, './assets/redesign/settlements/ironhollow-interior-smelter-mine.webp'],
]);
export const INTERIOR_FALLBACK_V2257 = './assets/redesign/live/live-interior.webp';
export function interiorBackdropV2257({ id = '', kind = '', name = '', title = '' } = {}) {
  const key = `${id} ${kind} ${name} ${title}`.toLowerCase();
  const hit = INTERIOR_BACKDROPS_V2257.find(([re]) => re.test(key));
  return hit ? hit[1] : INTERIOR_FALLBACK_V2257;
}
export function auditLiveInteriorBackdropV2257(exists) {
  const paths = [...INTERIOR_BACKDROPS_V2257.map(([, p]) => p), INTERIOR_FALLBACK_V2257];
  const missing = paths.filter(p => !exists(p.replace('./', '')));
  const selectionOk =
    interiorBackdropV2257({ name: 'آهنگری برام' }).includes('blacksmith') &&
    interiorBackdropV2257({ kind: 'guild' }).includes('guild') &&
    interiorBackdropV2257({ name: 'اصطبل میرا' }).includes('stable') &&
    interiorBackdropV2257({ name: 'unknown' }) === INTERIOR_FALLBACK_V2257;
  return { ok: missing.length === 0 && selectionOk, interiors: paths.length, missing, selectionOk };
}
if (typeof window !== 'undefined') window.ETRANOM_LIVE_INTERIOR_BACKDROP_V2257 = { INTERIOR_BACKDROPS_V2257, interiorBackdropV2257, auditLiveInteriorBackdropV2257 };
