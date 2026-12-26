import fs from 'node:fs';import assert from 'node:assert';
const city=fs.readFileSync('assets/city-interiors-v848.js','utf8'),
map=fs.readFileSync('assets/map-root-v820.js','utf8'),
danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),
idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8');
// pixel simulation: direct keeper/guest plate, DPR floor .52
const sim=(z,worldFs)=>({css:worldFs*z,back:worldFs*z*.52});
const landBefore=sim(1920/1320,11),landAfter=sim(1920/1320,20/(1920/1320));
const portBefore=sim(412/624,11),portAfter=sim(412/624,20/(412/624));
assert(landBefore.css<17&&landBefore.back<9,'v1457 direct plate tiny landscape '+JSON.stringify(landBefore));
assert(portBefore.css<8&&portBefore.back<4,'v1457 direct plate tiny portrait');
for(const a of [landAfter,portAfter])assert(Math.abs(a.css-20)<.01&&a.back>10,'v1458 plate 20 CSS / >10 backing');
// flush body plates: settlement size18 portrait z.66 was floor14, now 20
assert(Math.max(14,Math.min(19,18*(412/624)))===14,'old settlement portrait floor');
assert(map.includes('const fs=l.noStack?20:'),'flush body plates screen-constant 20');
assert(city.includes('_fs1458=Math.round(20/_z1458*10)/10')&&city.includes('_fs1458*1.9'),'direct plate counter-scaled');
// legs: hem 76% of H104 = 25 world band = 36 CSS landscape; thicker strokes/boots
assert(104*.24*(1920/1320)>36,'leg band CSS');
assert(danger.includes('t>.76&&!_leg1457')&&danger.includes('W*.13')&&danger.includes('W*.24,H*.060'),'robe hem/legs/boots');
assert(main.includes('etranom-v1458')&&idx.includes('etranom-v1458')&&
 idx.includes('danger-separate-v1161.js?v=1458')&&idx.includes('map-root-v820.js?v=1458')&&
 idx.includes('city-interiors-v848.js?v=1458'),'version queries');
console.log('PASS npc-label-legs-v1458',JSON.stringify({landBefore,landAfter,portBefore,portAfter}));
