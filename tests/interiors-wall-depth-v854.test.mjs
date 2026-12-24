import assert from 'node:assert';import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const idx=read('index.html'),s=read('assets/settlement-interiors-v721.js'),d=read('assets/deep-gate-v846.js'),j=read('assets/job-tower-v844.js');
assert(/2026-12-24-[a-z0-9-]+-v86[123]/.test(idx));
assert(s.includes('g.drawImage(im,0,0,z.w,1760)')); /* v863 full-room own plate */assert(s.includes('fullWallFloor854:true'));
assert(s.includes('drawHeroRing();drawHero(heroAlpha)'));
assert(d.includes('GX=1024,GY=1013'));
assert(j.includes('py>TY-112'));assert(j.includes('baseFootprint854:true'));
console.log('interiors-wall-depth-v854 ok');
