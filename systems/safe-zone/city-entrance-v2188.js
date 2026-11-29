// ETRANOM V2188 — Stage 6: Ash City main entrance architecture.
// Visual-only composition from existing ETRANOM sprites. No path, collision,
// NPC, interaction, world-boundary, save, or online contracts are modified.
const ROOT = new URL('../../assets/safe-zone/', import.meta.url).href;
const DEFINITIONS = Object.freeze({
  arch: `${ROOT}world-kit-v2166/mossy_stone_arch_gate.png`,
  tower: `${ROOT}sprite-conversion-v2118/watchtower.png`,
  wall: `${ROOT}world-kit-v2166/mossy_stone_wall_segment.png`,
  approach: `${ROOT}world-kit-v2166/dirt_road_straight.png`
});
const cache = Object.create(null);
if (typeof Image !== 'undefined') for (const [id, src] of Object.entries(DEFINITIONS)) {
  const image = new Image(); image.decoding = 'async'; image.src = src; cache[id] = image;
}
const ENTRANCE = Object.freeze({
  id: 'ash_city_north_main_gate', anchor: Object.freeze({ x: 1500, y: 520 }),
  arch: Object.freeze({ asset: 'arch', x: 1500, groundY: 520, width: 258, height: 270 }),
  towers: Object.freeze([
    Object.freeze({ asset: 'tower', x: 1360, groundY: 520, width: 126, height: 176 }),
    Object.freeze({ asset: 'tower', x: 1640, groundY: 520, width: 126, height: 176 })
  ]),
  walls: Object.freeze([
    Object.freeze({ x: 950, y: 500, count: 3, direction: 'east' }),
    Object.freeze({ x: 2050, y: 500, count: 3, direction: 'west' })
  ]),
  approach: Object.freeze({ x: 1500, y: 335, width: 116, height: 270, rotation: Math.PI / 2 }),
  visualOnly: true
});
function loaded(id) { const image = cache[id]; return image?.complete && image.naturalWidth > 0 ? image : null; }
function visible(x, y, w, h, cx, cy) { return x + w / 2 >= cx - 220 && x - w / 2 <= cx + 940 && y >= cy - 240 && y - h <= cy + 880; }
function drawBottom(ctx, id, x, groundY, w, h) {
  const image = loaded(id); if (!image) return false;
  ctx.drawImage(image, x - w / 2, groundY - h, w, h); return true;
}
export function drawCityEntranceGroundV2188(ctx, camX = 0, camY = 0) {
  if (!ctx) return { approach: 0, threshold: 0 };
  ctx.save(); ctx.translate(-camX, -camY);
  let approach = 0;
  const road = loaded('approach');
  if (road && visible(1500, 335, 116, 270, camX, camY)) {
    ctx.save(); ctx.translate(1500, 335); ctx.rotate(Math.PI / 2); ctx.drawImage(road, -135, -58, 270, 116); ctx.restore(); approach = 1;
  }
  // Broad worn-stone threshold: four inset bands lead the eye through the arch.
  if (visible(1500, 510, 260, 120, camX, camY)) {
    ctx.fillStyle = 'rgba(25,24,23,.20)'; ctx.beginPath(); ctx.ellipse(1500, 525, 148, 29, 0, 0, Math.PI * 2); ctx.fill();
    for (let i = 0; i < 4; i++) {
      const y = 493 + i * 13, half = 82 - i * 7;
      ctx.fillStyle = i % 2 ? 'rgba(118,111,96,.72)' : 'rgba(145,133,111,.78)';
      ctx.beginPath(); ctx.moveTo(1500 - half, y); ctx.lineTo(1500 + half, y); ctx.lineTo(1500 + half - 5, y + 10); ctx.lineTo(1500 - half + 5, y + 10); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(42,39,34,.42)'; ctx.lineWidth = 1; ctx.stroke();
    }
  }
  ctx.restore(); return Object.freeze({ approach, threshold: 1 });
}
export function drawCityEntranceStructuresV2188(ctx, camX = 0, camY = 0, time = 0, night = 0) {
  if (!ctx) return { arch: 0, towers: 0, wallSegments: 0, lamps: 0 };
  ctx.save(); ctx.translate(-camX, -camY);
  let arch = 0, towers = 0, wallSegments = 0, lamps = 0;
  if (visible(1500, 520, 258, 270, camX, camY)) arch += drawBottom(ctx, 'arch', 1500, 520, 258, 270) ? 1 : 0;
  for (const tower of ENTRANCE.towers) if (visible(tower.x, tower.groundY, tower.width, tower.height, camX, camY)) towers += drawBottom(ctx, tower.asset, tower.x, tower.groundY, tower.width, tower.height) ? 1 : 0;
  const wall = loaded('wall');
  if (wall) for (const run of ENTRANCE.walls) for (let i = 0; i < run.count; i++) {
    const x = run.direction === 'east' ? run.x + i * 112 : run.x - i * 112;
    if (!visible(x, run.y, 116, 100, camX, camY)) continue;
    ctx.drawImage(wall, x - 58, run.y - 92, 116, 100); wallSegments++;
  }
  // Two restrained gate braziers, animated only as a light effect.
  for (const x of [1418, 1582]) {
    const pulse = .72 + .28 * Math.sin(time / 260 + x);
    ctx.fillStyle = '#292522'; ctx.fillRect(x - 3, 474, 6, 35);
    ctx.fillStyle = `rgba(255,174,91,${(.55 + .35 * pulse) * night + .08})`;
    ctx.shadowColor = '#ffad5e'; ctx.shadowBlur = 8 + 8 * pulse * night;
    ctx.beginPath(); ctx.arc(x, 468, 4 + pulse * 2, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; lamps++;
  }
  ctx.restore();
  return Object.freeze({ arch, towers, wallSegments, lamps });
}
export function auditCityEntranceV2188() {
  const errors = [];
  if (ENTRANCE.anchor.x !== 1500 || ENTRANCE.anchor.y !== 520) errors.push('main-gate-anchor-drift');
  if (ENTRANCE.towers.length !== 2 || ENTRANCE.walls.reduce((n, row) => n + row.count, 0) !== 6) errors.push('fortification-composition-incomplete');
  if (Object.keys(DEFINITIONS).length !== 4 || Object.values(DEFINITIONS).some(url => !url.endsWith('.png'))) errors.push('asset-catalog-invalid');
  if (!ENTRANCE.visualOnly) errors.push('visual-only-contract-missing');
  return Object.freeze({ ok: errors.length === 0, version: 2188, mainGate: 1, towers: 2, wallSegments: 6, assetCount: 4, visualOnly: true, errors: Object.freeze(errors) });
}
export const ETRANOM_CITY_ENTRANCE_V2188 = ENTRANCE;
if (typeof window !== 'undefined') window.ETRANOM_CITY_ENTRANCE_AUDIT_V2188 = auditCityEntranceV2188();
