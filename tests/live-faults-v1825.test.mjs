import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8');
const src=main.match(/function snapHz1481\(iv,allowLow\)\{.*?\} \/\* v1825/)[0].replace(/ \/\* v1825$/,'');
const snapHz1481=eval('('+src.replace('function snapHz1481','function')+')');
const rep=(v,n)=>Array.from({length:n},()=>v);
// real caps from light cadence
ok(snapHz1481(rep(1000/144,60),1)===144,'144 cap');
ok(snapHz1481(rep(1000/120,60),1)===120,'120 cap');
ok(snapHz1481(rep(1000/90,60),1)===90,'90 cap');
ok(snapHz1481(rep(1000/60,60),0)===60,'60 phone cap in-game');
ok(snapHz1481(rep(1000/240,60),1)===240,'240 cap');
// v1824 root: one anomalously short interval vetoed every candidate
ok(snapHz1481([5,...rep(1000/120,59)],1)===120,'one short interval no veto (mixed cadence)');
ok(snapHz1481([1000/144,...rep(1000/120,59)],1)===120,'single 144 interval in 120 cadence');
// dropped frames mixed in still snap
ok(snapHz1481([...rep(1000/144,36),...rep(2000/144,24)],1)===144,'144 with dropped frames');
ok(snapHz1481([...rep(1000/120,42),...rep(2000/120,18)],1)===120,'preload 115fps mix snaps 120');
// no fake cap from heavy game frames
ok(snapHz1481(rep(50,60),0)===0,'heavy 20fps no fake cap');
ok(snapHz1481(rep(1000/30,60),0)===0,'heavy 30fps in-game no fake 30 cap');
ok(snapHz1481(rep(1000/30,60),1)===30,'light pre-entry 30 cadence is real 30 cap');
ok(snapHz1481(rep(27,60),0)===0,'inside 37fps cadence no fake cap');
ok(snapHz1481(rep(8.33,10),1)===0,'too few intervals dash');
// probe wiring
ok(main.includes('function probeDisp1825()'),'accumulating probe exists');
ok(main.includes('__dispBootIv1825')&&main.includes('__dispGameIv1825'),'boot/game interval accumulation');
ok(main.includes('probeDisp1825();addEventListener'),'boot probe at main exec');
ok(main.includes('now>(window.__dispNext1481||0))probeDisp1825()'),'frame loop shares probe');
ok(main.includes("hz||'\\u2014'"),'badge dash only until measured');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
