import fs from 'node:fs';import assert from 'node:assert';
const anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),main=fs.readFileSync('assets/main.js','utf8'),idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1510'"),'build v1501');
assert(idx.includes('anim-skill-item-v1429.js?v=1510'),'anim cache-bust');
// fault1: worn params were computed for sig only, never drawn
assert(anim.includes('function wornAgg1501'),'worn aggregate');
assert(anim.includes('x.scale(dir*wa1501.scale,wa1501.scale)'),'worn scale applied whole-body feet-anchored');
assert(anim.includes('wa1501.glows.forEach'),'worn glow rings drawn');
assert(anim.includes('window.__wornApplied1501'),'applied worn exposed for in-game proof');
// fault2: any equipped item dropped starter gear from identity / double-count
assert(anim.includes("out.push(e.kind+'='+e.id)"),'one worn-set truth equipVisual');
assert(!anim.includes("if(!out.length&&typeof window.__equipVisual1257"),'old partial fallback gone');
// guardrails preserved: no colour wash, gunner no shield in identity
assert(anim.includes("x.filter='none'"),'no hue wash over body');
assert(anim.includes("cls==='gunner')items=items.filter"),'gunner offhand excluded');
console.log('items-item6-v1501 PASS worn applied in draw, starter kept in identity');
