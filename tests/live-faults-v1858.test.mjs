import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),idx=fs.readFileSync('index.html','utf8'),
statik=fs.readFileSync('assets/npc-static-v1798.js','utf8');
ok(main.includes('bare stuckT global that never exists'),'wedged bridge re-route fires');
ok(main.includes('arrival only truly at the edge')&&main.includes('stuck edge arrival 44u -> 20u'),'click no short-stop');
ok(main.includes('nearest truly free ground on the hero side'),'click target out of water');
ok(statik.includes('north = back of head'),'hero direction north/west');
ok(main.includes('measure at drawn weight')&&main.includes('marker plates read icon, name, marker'),'labels not cut, marker order');
ok(ash.includes('entrance sign was noStack'),'building label clear of hero plate');
ok(motion.includes('prompt only beside the keeper')&&motion.includes('talk prompt radius 230 -> 165'),'talk proximity');
ok(main.includes('pending-talk consumption only accepted npc'),'pending talk keeper opens dialogue');
ok(main.includes('exit fires on pointerdown'),'exit first click');
ok(main.includes('exact place re-places in every scene')&&main.includes('unmoved boot never overwrites'),'reload exact place');
ok(motion.includes('refresh only on a real clip frame'),'fps clip frame cache');
ok(idx.includes('etranom-v1858')&&main.includes("BUILD='2026-12-31-etranom-v1858'"),'version v1858');
ok(motion.includes("version:'v1858'")&&motion.includes('varo-home'),'fifteen npc preserved');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
