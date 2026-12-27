import assert from 'node:assert';import fs from 'node:fs';
const d=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),main=fs.readFileSync('assets/main.js','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1536'"));
assert(d.includes('v1536 roll collision')&&d.includes('__solidFoot1396(nx,ny)'),'roll sampled collision');
assert(d.includes('if(RT.cast)return; /* v1536'),'cast guard before mana');
assert(d.indexOf('if(RT.cast)return; /* v1536')<d.indexOf('S.mp-=sk.mana;RT.cd[key]'),'guard before burn');
assert(d.includes('v1536 HUD party/guild/shard'),'hud key');
assert(d.includes('_prevName1536')&&d.includes('_prevScroll1536'),'custom preserve');
console.log('full-check-v1536 PASS');
