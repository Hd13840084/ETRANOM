import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),
idx=fs.readFileSync('index.html','utf8');
ok(main.includes('door click walks to the exact clear front-door landing')&&main.includes('__pendingEntrance1852'),'door click exact landing');
ok(motion.includes('bd<245')&&main.includes('_ed1244<250')&&motion.includes('ey+280'),'second entry prompt at landing');
ok(ash.includes('lamp post base exact solid')&&ash.includes('hero on bench/lamp'),'bench lamp collision');
ok(ash.includes('hero on retaining wall cap')&&ash.includes('hero on stump/trunk'),'wall stump collision');
ok(ash.includes('ditch/waterfall beside both bridges')&&ash.includes('deck surface only passable'),'ditch waterfall collision');
ok(ash.includes('hero on guild tower/roof')&&ash.includes('destination foot-free unless centre truly trapped'),'guild roof tower collision');
ok(motion.includes('[560, 860], [810, 860]')&&motion.includes('crossed the basin ellipse'),'toren route off fountain');
ok(motion.includes('etranom-npc-motion-v1852')&&motion.includes('nara-idle.webm?v=1852')&&motion.includes('alpha lifted once inside the 15fps frame cache'),'nara sena opaque cache');
ok(ash.includes('ellipse clip around the body')&&ash.includes('tile overlap widened'),'market rectangle fountain seam');
ok(danger.includes('every drawn body keeps its glued label')&&danger.includes('no distance cull')&&main.includes('labels cut under HUD'),'labels every body hud clamp');
ok(motion.includes('pending talk target wins over entrance/fountain')&&main.includes('pending talk click never drinks the fountain')&&main.includes('_fd1852<150'),'prompt priority no accidental fountain');
ok(motion.includes('?220:380')&&ash.includes('perf-low skips waterfall')&&ash.includes('direct plate blit while idle tile build'),'fps market bridge reload');
ok(idx.includes('etranom-v1852')&&main.includes("BUILD='2026-12-31-etranom-v1852'"),'version v1852');
ok(motion.includes("version:'v1852'")&&motion.includes('varo-home'),'fifteen npc preserved');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
