import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/painted-r7-battle-sprite-v278/);
assert.match(idx,/_pendingSrc=src/); /* lazy plates */
assert.match(idx,/window\.__platesStarted/);
assert.doesNotMatch(idx,/hero\.y=1160/); /* spawn was inside fountain ellipse */
assert.match(idx,/hero\.y=1270/);
assert.match(idx,/expanding spiral/);
assert.match(idx,/tangential slide/);
assert.doesNotMatch(idx,/for\(const b of ALL_B\)queueWarm/);
const v236=fs.readFileSync('assets/fps-ground-monster-v236.js','utf8');
assert.doesNotMatch(v236,/for\(let r=2;r<=10;r\+\+\)\{monsterAtlas/);
const js=fs.readFileSync('assets/fps-fountain-fix-v264.js','utf8');
assert.match(js,/__profileReport/);
console.log('painted-r7-battle-sprite-v278 ok');
