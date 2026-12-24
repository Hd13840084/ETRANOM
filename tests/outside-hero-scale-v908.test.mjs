import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const rich=read('assets/outside-rich-v223.js');
const env=read('assets/env-props-v235.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-music-v926/);
assert.match(idx,/<div id="fps" style="visibility:hidden"><\/div>/);
assert.match(idx,/outside-rich-v223\.js\?v=911/);
assert.match(idx,/env-props-v235\.js\?v=911/);
/* hero readable behind bush/tree/lantern/bench, city .42 method */
assert.match(env,/hero readable behind bush\/tree\/lantern\/bench/);
assert.match(env,/hero\.y>py-size\*\.95&&Math\.abs\(hero\.x-px\)<size\*\.40/);
assert.match(env,/propFade42:true/);
/* front fence/prop band fades while hero is inside the yard */
assert.match(rich,/hero inside the yard stays readable/);
assert.match(rich,/frontBandFade908:true/);
assert.match(rich,/heroReadableInYard:true/);
/* landmark/gate/fountain scale coordinated with 300px houses */
assert.doesNotMatch(rich,/py\+150,980\)/);
assert.doesNotMatch(rich,/py\+150,1120\)/);
assert.doesNotMatch(rich,/gx-280,gy-488,560,508/);
assert.match(rich,/landmarkScaleCoordinated:true/);
assert.match(rich,/gateScaleCoordinated:true/);
assert.match(rich,/fountainBasinMatchesDrawn:true/);
/* collision follows the drawn smaller pieces, no invisible wall */
assert.match(rich,/OUT_W\/2\)\/132\)\*\*2/);
assert.match(rich,/for\(const s of\[-99,99\]\)/);
assert.match(rich,/extraButton:false/);
assert.match(rich,/newSql:false/);
assert.match(rich,/richCityV291Applied:false/);
new Function(rich);
new Function(env);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-hero-scale-v908 ok: prop fade .42, yard front band fade, landmark/gate/fountain scale coordinated, collision matches drawn, no button/SQL');
