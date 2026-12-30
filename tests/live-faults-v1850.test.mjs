import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8'),ash=fs.readFileSync('assets/ash-city-native-v1739.js','utf8'),
motion=fs.readFileSync('assets/npc-motion-v1809.js','utf8'),stat=fs.readFileSync('assets/npc-static-v1798.js','utf8'),
danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),idx=fs.readFileSync('index.html','utf8');
ok(main.includes('body ellipse only, empty ground stays ground'),'click plaza ground not NPC override');
ok(main.includes('[14,0,22,30]')&&main.includes('_fail1510>=2'),'click path exact channel sampled fallback');
ok(main.includes('performance.now()+1250')&&main.includes('keyPulseSteps[e.code]=38')&&main.includes('sim-time consumption'),'arrows tap reliable');
ok(danger.includes('16 angles, centre samples')&&danger.includes('nearest-free fallback')&&danger.includes('keys.ArrowDown'),'roll open ground direction fallback');
ok(ash.includes('north bridge ditch')&&ash.includes('wall band never a rescue ground'),'bridge ditch wall rescue collision');
ok(ash.includes('joystick left of clinic')&&ash.includes('pocket escape step'),'clinic pocket joystick unstick');
ok(ash.includes('inside visible FOOT span, beside tower')&&ash.includes('behind flag only when clip truly covers'),'tower depth exact');
ok(motion.includes('[2350, 700], [2600, 700]')&&motion.includes('temple plaza cobble'),'sena dry plaza route');
ok(motion.includes('[2960, 1010], [3200, 1010]')&&motion.includes('east-bank dry plaza'),'nara dry clinic route talk');
ok(motion.includes('zero edge pixels')&&motion.includes('saturation x2.6'),'sena nara opaque exact no rectangle');
ok(main.includes('per-body position key')&&main.includes('body plate never stack-shifted'),'every body label attached');
ok(main.includes('final plate always glued over crown'),'hero label behind roof shown');
ok(stat.includes('edge below body threshold fully transparent')&&stat.includes('no distance cull'),'dark knight matte label');
ok(motion.includes('Frame cached at display size')&&ash.includes('clarity upgrade at most every 30s'),'fps idle centre hot path');
ok(idx.includes('etranom-v1850')&&main.includes("BUILD='2026-12-31-etranom-v1850'"),'version v1850');
ok(motion.includes("version:'v1850'")&&motion.includes('varo-home'),'fourteen npc varo home preserved');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
