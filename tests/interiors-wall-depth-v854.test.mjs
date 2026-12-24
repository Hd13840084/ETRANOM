import assert from 'node:assert';import fs from 'node:fs';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const idx=read('index.html'),s=read('assets/settlement-interiors-v721.js'),d=read('assets/deep-gate-v846.js'),j=read('assets/job-tower-v844.js');
assert(idx.includes('2026-12-24-region-pieces-deep-boss-outside-v859'));
assert(s.includes('z.cx,660,z.w+80'));assert(s.includes('fullWallFloor854:true'));
assert(s.includes('drawHeroRing();drawHero(heroAlpha)'));
assert(d.includes('py>GY-72'));assert(d.includes('baseFootprint854:true'));
assert(j.includes('py>TY-112'));assert(j.includes('baseFootprint854:true'));
console.log('interiors-wall-depth-v854 ok');
