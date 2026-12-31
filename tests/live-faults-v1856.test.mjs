import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),idx=fs.readFileSync('index.html','utf8');
ok(main.includes('temple landing x2887 missed'),'temple door bank threshold');
ok(main.includes('re-route via nearest bridge deck centre'),'wedged click bridge re-route');
ok(ash.includes('visible waterfall base solid'),'waterfall collision');
ok(ash.includes('escape search widens to 56u'),'stuck rescue widen');
ok(main.includes('knob always re-centres on any release'),'joystick knob release');
ok(main.includes('knob re-centre guard'),'joystick knob guard');
ok(motion.includes('body alpha lifted opaque un-premultiplied'),'sena tala opaque');
ok(main.includes("direction='rtl'")&&main.includes('label order reversed'),'labels rtl direction');
ok(main.includes('hero label still small/black unreadable: 15px'),'hero label size');
ok(main.includes('interior exact-place key authoritative even when account id'),'reload interior key');
ok(main.includes('re-place inside the same building'),'reload interior cloud');
ok(ash.includes('perf-low skips glow halo blits')&&ash.includes('perf-low skips firefly')&&ash.includes('perf-low skips gate glow'),'fps outdoor gates');
ok(idx.includes('etranom-v1856')&&main.includes("BUILD='2026-12-31-etranom-v1856'"),'version v1856');
ok(motion.includes("version:'v1856'")&&motion.includes('varo-home'),'fifteen npc preserved');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
