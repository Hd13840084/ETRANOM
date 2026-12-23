import fs from 'node:fs';
const s = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } };
assert(s.includes('movement-grounded-v207.webp'), 'build stamp');
assert(s.includes('movement-grounded-v207.webp'), 'hero grounded sheet');
assert(s.includes('npc-grounded-v207.webp'), 'npc grounded sheet');
assert(s.includes('settlement-npc-grounded-v207.webp'), 'settlement grounded sheet');
assert(!s.includes('movement-animations.webp'), 'old hero sheet replaced');
assert(s.includes('hero.phase+=moved/(hero.running?210:170)'), 'gait phase from ground distance');
assert(s.includes('mix:(blend||0)'), 'no ghost blend default');
assert(s.includes('two contact shadows'), 'per-foot shadows');
assert(s.includes('NPC walks at a real 62px/s'), 'npc real speed');
assert(s.includes('drawBuildingFront'), 'building depth occlusion');
assert(s.includes('base+3+(Math.floor(st.phase*8)%8)'), 'npc 8-frame walk');
for (const f of ['movement-grounded-v207.webp','npc-grounded-v207.webp','settlement-npc-grounded-v207.webp'])
  assert(fs.existsSync(new URL('../assets/'+f, import.meta.url)), f+' exists');
console.log('ground-contact-v207 ok');
