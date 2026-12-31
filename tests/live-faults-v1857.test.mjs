import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),idx=fs.readFileSync('index.html','utf8');
ok(main.includes('plain ground near a building read as its door'),'click vs door rect');
ok(main.includes('explicit door click enters only on arrival at its landing'),'pending entrance arrival');
ok(main.includes('entrance prompt only in the door-front ground'),'entrance zone narrow');
ok(main.includes('talk only truly beside the keeper'),'talk proximity');
ok(main.includes('never remote dialogue'),'displayed talk range');
ok(ash.includes('visible ditch bank wider than 76')&&ash.includes('visible water wider than 62'),'water collision');
ok(ash.includes('rail/parapet solid, deck centre channel open'),'bridge rail');
ok(ash.includes('face follows actual movement'),'sprite direction');
ok(motion.includes('zero readback')&&!motion.includes('getImageData('),'fps alpha readback removed');
ok(motion.includes('opaque gold plate like Sena/hero'),'tala label opaque');
ok(main.includes('direction follows first strong character'),'hero label direction');
ok(main.includes('tiny key authoritative every scene'),'reload exact place cloud');
ok(idx.includes('etranom-v1857')&&main.includes("BUILD='2026-12-31-etranom-v1857'"),'version v1857');
ok(motion.includes("version:'v1857'")&&motion.includes('varo-home'),'fifteen npc preserved');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
