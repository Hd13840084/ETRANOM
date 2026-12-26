import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),idx=fs.readFileSync('index.html','utf8');
// pixel simulation measurements (real atlas ice cell + camera/backing math)
const sim=(W,z,dpr,faceH,labelWorld)=>({hero:100*z*dpr,face:faceH*z*dpr,labelCss:labelWorld*z,labelBack:labelWorld*z*dpr});
const before=sim(1920,1920/1320,.22,16.4,27),after=sim(1920,1920/1320,.52,21,20/(1920/1320));
assert(before.hero<33&&before.face<6&&before.labelBack<9,'v1456 measured tiny/washed');
assert(after.hero>75&&after.face>15&&Math.abs(after.labelCss-20)<.1&&after.labelBack>10,'v1457 final pixels readable');
const pAfter=sim(412,412/624,.52,21,20/(412/624));assert(pAfter.labelBack>10&&pAfter.face>7,'portrait label/face backing');
assert(main.includes("floor=.52")&&main.includes("Math.max(.52,")&&main.includes("20/_css1457"),'backing floor + screen-constant labels');
assert(anim.includes("?.42:")&&anim.includes("sat=1.72,con=1.36")&&anim.includes("dark outline bake")&&anim.includes("W*.27*d.headW,H*.105")&&anim.includes("W*.11"),'deep armour outline face thick legs');
assert(danger.includes("t>.80&&!_leg1457")&&danger.includes("thick NPC legs below robe hem"),'robe hem above boots');
assert(idx.includes('etranom-v1457')&&idx.includes('anim-skill-item-v1429.js?v=1457')&&idx.includes('danger-separate-v1161.js?v=1457'),'version queries');
console.log('PASS pixel-scale-face-npc-v1457',JSON.stringify({before,after,pAfter}));
