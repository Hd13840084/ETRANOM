// ETRANOM V2247 — Special style, inspired by Avalim, owned by ETRANOM.
// Avalim inspiration: text card battle, guild life, companions, chests, events, housing.
// ETRANOM identity: ash oath, purple flame, dark castle, ten regions, forty specs.
export const STYLE_V2247 = Object.freeze({
  nameFa: 'سبک خاکستر ارغوانی',
  pillars: Object.freeze(['نبرد کادر کارتی متنی','جهان ایزومتریک زنده','انجمن و قلمرو','همراه و صندوق و رویداد','خانه و قصر بازیکن','قدرت مخفی و سوگند خاکستر']),
  colors: Object.freeze({ ash: '#1a1620', purpleFlame: '#8b5cf6', crimson: '#dc2645', gold: '#d4af37' }),
  battleFrame: 'text-card', worldCamera: 'fixed-orthographic-isometric',
});
export function auditStyleV2247() {
  return Object.freeze({ ok: STYLE_V2247.pillars.length === 6 && STYLE_V2247.battleFrame === 'text-card', pillars: STYLE_V2247.pillars.length });
}
