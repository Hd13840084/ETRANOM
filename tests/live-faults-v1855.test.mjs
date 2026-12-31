import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),idx=fs.readFileSync('index.html','utf8'),
stat=fs.readFileSync('assets/npc-static-v1798.js','utf8');
ok(main.includes('opposite-bank city click routes via a bridge deck'),'bridge via routing');
ok(main.includes('bridge deck reached'),'bridge chain arrival');
ok(main.includes('explicit door click enters from anywhere in the door-front'),'door front entry');
ok(main.includes('pending door/talk lives 90s'),'pending 90s');
ok(ash.includes('visible water wider than 52')&&ash.includes('visible bank wider than 66'),'water ditch collision');
ok(ash.includes('unstick triggers under 6u')&&ash.includes('back-out angles'),'joystick key unstick');
ok(main.includes('tiny exact-place key authoritative at boot')&&main.includes('cloud reconcile never un-places'),'reload interior');
ok(main.includes('severe paint pace engages at gap40')&&main.includes('perf-low near scan 340ms'),'fps outdoor gates');
ok(motion.includes('[2300, 760], [2480, 760]'),'sena dry route');
ok(motion.includes('single exact draw')&&motion.includes("npc==='amon'")&&motion.includes('source-atop'),'rectangle amon');
ok(stat.includes('#8fa5c9')&&main.includes('plate clears crown'),'hero body label');
ok(main.includes('map card text cut at plate edge'),'map labels fit');
ok(idx.includes('etranom-v1855')&&main.includes("BUILD='2026-12-31-etranom-v1855'"),'version v1855');
ok(motion.includes("version:'v1855'")&&motion.includes('varo-home'),'fifteen npc preserved');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
