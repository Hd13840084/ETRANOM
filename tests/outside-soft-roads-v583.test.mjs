import fs from 'node:fs';import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
const liv=fs.readFileSync('assets/living-monsters-v227.js','utf8');
const out=fs.readFileSync('assets/outside-rich-v223.js','utf8');
assert.match(idx,/etranom-build/);

assert.match(liv,/v580 dead boss-room rectangle\/photo layer deleted/);
assert.ok(!liv.includes("x.fillRect(120,300,1808,1500)"),'dead boss rect gone');
assert.ok(!liv.includes("x.strokeRect(150,330,1748,1440)"),'dead boss frame gone');
assert.match(out,/v581 main cross roads wavy feathered/);
assert.ok(!out.includes('x.fillRect(OUT_W/2-105'),'hard main road gone');
assert.match(out,/v582 sea coast wavy/);
assert.ok(!out.includes("x.fillStyle='#2e7ab8';x.fillRect(w.x,w.y,w.w,w.h)"),'hard sea rect gone');
assert.match(out,/v583 plot yard soft oval apron/);
assert.ok(!out.includes('x.fillRect(q.x-185,q.y-165,370,330)'),'hard plot yard gone');
console.log('outside-soft-roads-v583 ok');
