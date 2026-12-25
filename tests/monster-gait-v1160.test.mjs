import fs from 'node:fs';const s=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const fn=s.slice(s.indexOf('function bodyGait1180'),s.indexOf('function drawBodyBandsCore1180'));
const bodyGait1180=eval('('+fn.replace('function bodyGait1180','function')+')');
const fn2=s.slice(s.indexOf('function monsterGait1160'),s.indexOf('function drawMonsterBands1160'));
const monsterGait1160=eval('('+fn2.replace('function monsterGait1160','function')+')');
let fail=0;const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)fail++};
for(const ph of[0,.125,.25,.375,.5,.75]){const g=monsterGait1160(ph,true,160);
 ok(g.left.planted!==g.right.planted||Math.abs(g.left.lift-g.right.lift)<.01,'one stance foot ph'+ph);
 ok((g.left.planted?g.left.lift:g.right.lift)===0,'stance foot lift 0 ph'+ph);
 ok(Math.sign(g.left.dx)===-Math.sign(g.right.dx)||g.left.dx===0,'feet opposite stride ph'+ph);
 ok(Math.sign(g.hip)===-Math.sign(g.chest)||g.hip===0,'hip/chest counter-sway ph'+ph);}
const idle=monsterGait1160(.3,false,160);
ok(idle.left.lift===0&&idle.right.lift===0&&idle.bob===0,'idle feet planted no bob');
ok(s.includes('drawMonsterBands1160(img,rc.x'),'monster draw uses leg bands');
ok(s.includes('f.planted?.5:.26'),'foot contact shadow planted/swing');
console.log(fail?'FAILURES '+fail:'ALL PASS');process.exit(fail?1:0);
