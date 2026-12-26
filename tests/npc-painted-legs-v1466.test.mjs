import fs from 'node:fs';import assert from 'node:assert';
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8');
const a=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8');
const m=fs.readFileSync('assets/main.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
// live v1465 fault: NPC shins flat navy rectangles, boots huge black paddles.
// Pixel sim: Ren cell bw385 bh432 -> W=85.5 at H96; old boot ellipse
// diameter .48W = 41 world px per boot (60 CSS px landscape z1.455),
// leg stroke W*.145 = 12.4 world px navy. Painted boot ~15 world px.
assert(Math.abs(385*96/432*.48-41)<1,'old paddle diameter sim');
assert(!d.includes("x.strokeStyle='#1b2942'"),'no synthetic navy leg strokes');
assert(!d.includes('W*.24,H*.060'),'no paddle boot ellipses');
assert(!d.includes('_leg1457'),'no robe V-carve / navy darkening');
assert(d.includes('v1466 no synthetic navy leg strokes'),'v1466 marker');
assert(d.includes('x.drawImage(cell,bb.x0,bb.y0,bw,bh,-W/2,-H,W,H)'),'one unified painted cell');
// hero NPC-equal height all paths
assert(a.includes("scene==='in')?104:100"),'anim hero 100/104');
assert((m.match(/scene==='in'\?104:100/g)||[]).length>=2,'main hero 100/104 both paths');
assert(d.includes("scene==='in'?104:100"),'danger gunner bypass 100/104');
assert(idx.includes('etranom-v1466')&&idx.includes('danger-separate-v1161.js?v=1466')&&idx.includes('anim-skill-item-v1429.js?v=1466'),'version queries');
console.log('npc-painted-legs-v1466 PASS');
