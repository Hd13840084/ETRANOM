import assert from 'node:assert';import fs from 'node:fs';
const idx=fs.readFileSync('index.html','utf8');
const anim=fs.readFileSync('assets/fullframe-animation-v229.js','utf8');
const env=fs.readFileSync('assets/env-entities-v230.js','utf8');
const house=fs.readFileSync('assets/house-build-v231.js','utf8');
const living=fs.readFileSync('assets/living-monsters-v227.js','utf8');
assert(idx.includes('fullframe-animation-v229')&&idx.includes('env-entities-v230')&&idx.includes('house-build-v231'));
assert(!anim.includes('hue-rotate')&&!anim.includes('clip()'),'no circle/filter in new monster draw');
assert(anim.includes('drawSpriteBands')&&anim.includes('fpsStats'));
assert(env.includes('envPropsAround')&&env.includes('solidAt')&&env.includes('findNear'));
assert(house.includes('مرحله')&&house.includes('houseStageMats')&&house.includes('showCarpenter'));
for(let r=1;r<=10;r++){assert(fs.existsSync(`assets/monsters-r${r}-fullframe-v229.webp`),`atlas r${r}`);
  assert(fs.existsSync(`assets/monsters-r${r}-variant-v229.webp`),`variant r${r}`)}
console.log('fullframe-env-house v229-v231 ok');
