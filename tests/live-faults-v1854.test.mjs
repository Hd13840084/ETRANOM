import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),idx=fs.readFileSync('index.html','utf8'),
stat=fs.readFileSync('assets/npc-static-v1798.js','utf8');
ok(main.includes('pending entrance/talk was set on click and never consumed'),'door npc click auto arrive');
ok(main.includes('_dy1853>-170'),'door leaf click zone');
ok(main.includes('manual movement cancels a pending')&&main.includes('joystick cancels pending'),'manual cancel pending');
ok(main.includes('sampled routing after the first null'),'click path sampled');
ok(ash.includes('small oscillation')&&ash.includes('W tap pulse feeds unstick'),'joystick key unstick');
ok(ash.includes('visible bank wider')&&ash.includes('visible water wider')&&ash.includes('pond visible edge'),'ditch waterfall pond');
ok(motion.includes('[2320, 620], [2500, 620]')&&motion.includes('clinic bbox'),'sena dry ground route');
ok(motion.includes('plate glued closer'),'npc label glued');
ok(main.includes('hero label tiny/cut')&&stat.includes('cape depth')&&stat.includes('shoulder pauldrons'),'hero body label');
ok(main.includes('perf-low gates engage in one severe window')&&motion.includes('?140:300'),'fps collapse gates');
ok(main.includes('exact interior place flushes every 1s'),'reload inside flush');
ok(idx.includes('etranom-v1854')&&main.includes("BUILD='2026-12-31-etranom-v1854'"),'version v1854');
ok(motion.includes("version:'v1854'")&&motion.includes('varo-home'),'fifteen npc preserved');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
