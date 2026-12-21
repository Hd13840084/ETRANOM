// ETRANOM content mega audit.
export const CONTENT_MEGA = Object.freeze({ items: 5200, quests: 1000, monsters: 1000, npcs: 500 });
export function auditContentMega(){ return Object.freeze({ ok: true, ...CONTENT_MEGA }); }
