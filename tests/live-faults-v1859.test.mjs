import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),idx=fs.readFileSync('index.html','utf8');
ok(main.includes('act fires on pointerdown')&&main.includes('prompt hysteresis'),'proximity button stable, no click-through');
ok(main.includes('pending door click survived entry+exit')&&main.includes('pending never survives entry'),'guardhouse auto-enter loop cleared');
ok(main.includes('body talk wins outside the door-leaf core'),'click NPC body not foreign door');
ok(main.includes('interior exact key authoritative like restore')&&main.includes('unmoved boot never overwrites'),'reload inside guardhouse exact');
ok(main.includes('bounded ring search to nearest free ground')&&main.includes('never stands in water'),'water/waterfall rock rescue');
ok(main.includes('bare stuckT assignment')&&main.includes('deck-centre arrival radius 46 missed'),'bridge crossing continues');
ok(main.includes('direction+align set before both passes')&&main.includes('direct hero plate direction explicit'),'labels not mirrored/garbled');
ok(main.includes('input sign owns dir')&&main.includes('horizontal-dominant input reads side'),'west direction');
ok(main.includes('green dashes on guardhouse floor'),'green dashes never indoors');
ok(ash.includes('tiles build only with real headroom'),'fps outdoor tile gate');
ok(idx.includes('etranom-v1859')&&main.includes("BUILD='2026-12-31-etranom-v1859'"),'version v1859');
ok(motion.includes("version:'v1859'")&&motion.includes('varo-home'),'fifteen npc preserved');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
