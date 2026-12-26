import fs from 'node:fs';import assert from 'node:assert';
const m=fs.readFileSync('assets/main.js','utf8'),a=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(fs.existsSync('assets/hero-gunner-brute-v1469.webp'),'brute asset');
for(const s of [m,a]){assert(s.includes('hero-gunner-brute-v1469.webp?v=1469'),'brute loaded both paths');assert(s.includes('bbox')||s.includes('_bx0'),'bbox normalize')}
assert(a.includes('?112:108)*Math.max(.97'),'NPC-equal H clamp');
assert(m.includes("scene==='in'?112:108"),'main H');
assert(idx.includes('etranom-v1469')&&idx.includes('anim-skill-item-v1429.js?v=1469'),'version');
console.log('hero-npc-equal-armoured-v1469 PASS');
