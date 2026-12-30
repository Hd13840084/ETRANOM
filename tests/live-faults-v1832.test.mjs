import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const npc=fs.readFileSync('assets/npc-motion-v1809.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
// collision: full visible building bbox incl roof rows
ok(ash.includes('py>o[2]+4&&py<d.base+3'),'building full bbox solid');
ok(!ash.includes('py>d.base-d.h+36'),'old roof-open band gone');
ok(ash.includes('wallDist1750(px,py)<60'),'wall band 60');
ok(ash.includes('Math.hypot(px-g[0],py-g[1])<27'),'gate corridor 27');
ok(ash.includes('RIVER[i+1])<43'),'river full width');
ok(ash.includes('BARREL1829[(i+1)%BARREL1829.length])<12'),'barrel edge margin');
ok(ash.includes('Math.abs(px-1160)<22'),'canopy door corridor narrow');
// unstick all inputs
ok(ash.includes('_ix1832')&&ash.includes('keys.ArrowLeft')&&ash.includes('moveTarget.x-ox'),'unstick joy+keys+click');
ok(ash.includes('!solidAt(_nx1730,_ny1730)'),'escape centre-free only');
// inputs
ok(main.indexOf('joyMove(e);try{joy.setPointerCapture')>0,'joyMove before capture');
ok(main.includes("if(battle){const _pw2=$('panelWrap')"),'stale battle healed');
ok(main.includes('t.blur()'),'focused button blur on movement key');
// cap persistence real measurement
ok(main.includes('etranom-disp-hz-')&&main.includes('localStorage.setItem(_dispKey1832(),hz)'),'measured cap persists per display');
ok(main.includes('hz>=window.__dispHz1478'),'heavy cadence never lowers cap');
ok(idx.includes('__dispBootIv1825=[]'),'head cap probe');
ok(idx.includes('ash-city-native-v1739.js?v=1832'),'ash cache-bust v1832');
// Kai one outside front of battle hall, one inside def
ok(npc.includes('"out": [[1260, 610], [1510, 610]]'),'Kai outside battle hall ground');
ok((npc.match(/"npc": "kai"/g)||[]).length===1,'one Kai def no duplicate');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
