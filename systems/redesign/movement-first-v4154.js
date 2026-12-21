// V4154-V4162 movement-first: walk into gate/doors/settlements/exits, no travel buttons.
export const WALK_ZONES = [
  { id: 'gate', inside: null, test: (x, y) => y < 0.34 && x >= 0.38 && x <= 0.62, to: 'region' },
  { id: 'inn', inside: null, test: (x, y) => y < 0.34 && x < 0.35, to: 'inn' },
  { id: 'smith', inside: null, test: (x, y) => y < 0.34 && x > 0.65, to: 'smith' },
  { id: 'alchemy', inside: null, test: (x, y) => y >= 0.42 && y < 0.65 && x < 0.30, to: 'alchemy' },
  { id: 'settlement', inside: null, test: (x, y) => y > 0.84, to: 'settlement' },
  { id: 'exit', inside: '*', test: (x, y) => y > 0.84, to: null },
];
export function walkZone(pos) {
  if (!pos) return null;
  for (const z of WALK_ZONES) {
    const insideOk = z.inside === '*' ? !!pos.inside : (pos.inside || null) === z.inside;
    if (insideOk && z.test(pos.x, pos.y)) return z;
  }
  return null;
}
export function auditMovementFirstV4154() {
  const checks = [
    walkZone({ x: 0.5, y: 0.3, inside: null })?.to === 'region',
    walkZone({ x: 0.2, y: 0.3, inside: null })?.to === 'inn',
    walkZone({ x: 0.8, y: 0.3, inside: null })?.to === 'smith',
    walkZone({ x: 0.2, y: 0.55, inside: null })?.to === 'alchemy',
    walkZone({ x: 0.5, y: 0.85, inside: null })?.to === 'settlement',
    walkZone({ x: 0.5, y: 0.85, inside: 'region' })?.to === null,
    walkZone({ x: 0.5, y: 0.58, inside: null }) === null,
  ];
  return { ok: checks.every(Boolean), checks: checks.length, zones: WALK_ZONES.length };
}
if (typeof window !== 'undefined') window.ETRANOM_MOVEMENT_FIRST_V4154 = { walkZone, auditMovementFirstV4154 };
