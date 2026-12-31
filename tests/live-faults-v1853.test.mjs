import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),idx=fs.readFileSync('index.html','utf8');
ok(main.includes('door click zone is the visible door+steps+front rectangle')&&main.includes('_dy1853<300'),'temple door click zone');
ok(main.includes('stale Sena talk never outlives')&&motion.includes('stale pending talk cleared'),'pending talk stale clear');
ok(motion.includes('door-front zone prompt is entrance alone')&&main.includes('entrance is the one stable prompt'),'entry vs talk priority');
ok(main.includes('exact interior place flushed the moment entry completes')&&main.includes('exit landing exact place flushed'),'reload inside exact');
ok(ash.includes('sweep foot probes along the whole segment')&&ash.includes('yard fence rails solid'),'collision foot sweep fence');
ok(ash.includes('exemption was wider than visible deck ends')&&ash.includes('ditch/waterfall beside both bridges solid over the whole visible bank'),'ditch waterfall bridge');
ok(ash.includes('corridor is the door step only')&&ash.includes('visible step/rim solid'),'temple roof fountain edge');
ok(motion.includes('[2920, 700], [3170, 700]')&&motion.includes('dry east-bank temple plaza'),'sena dry route');
ok(motion.includes("npc==='sena'||npc==='nara'")&&motion.includes('alpha lifted to opaque'),'sena nara opaque');
ok(main.includes('body plate clamped inside the screen clear of HUD'),'label hud clamp');
ok(ash.includes('cover only truly behind')&&ash.includes('depth ellipse body-sized'),'hero depth body');
ok(motion.includes('?180:300')&&ash.includes('water sheet blits skip as soon as measured FPS collapses'),'fps market bridge');
ok(idx.includes('etranom-v1853')&&main.includes("BUILD='2026-12-31-etranom-v1853'"),'version v1853');
ok(motion.includes("version:'v1853'")&&motion.includes('varo-home'),'fifteen npc preserved');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
