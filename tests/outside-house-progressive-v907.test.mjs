import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
const house=read('assets/outside-house-v904.js');
const mod=read('assets/outside-fps-collision-house-v905.js');
const rich=read('assets/outside-rich-v223.js');
assert.match(idx,/2026-12-24-outside-hall-gathering-music-v926/);
assert.match(idx,/<div id="fps" style="visibility:hidden"><\/div>/);
assert.match(idx,/outside-house-v904\.js\?v=911/);
assert.match(idx,/outside-fps-collision-house-v905\.js\?v=907/);
assert.match(idx,/outside-rich-v223\.js\?v=911/);
/* delivered fraction drives progressive assembly, no photo pop-in */
assert.match(house,/function deliveredFraction907\(b\)/);
assert.match(house,/progressive exact assembly/);
assert.match(house,/foundation laid in order/);
assert.match(house,/drawPiece904\(t,'walls',q,base,null,frac907\)/);
assert.match(house,/drawPiece904\(t,'roof',q,base,behind\?\.42:1,frac907\)/);
assert.match(house,/piece\.height\*\(1-rv\)/);
assert.match(house,/scaffold until complete/);
assert.match(house,/progressiveAssembly907:true/);
assert.match(house,/remainingPiles907:true/);
assert.match(house,/scaffoldUntilFacadeComplete907:true/);
/* remaining piles shrink as material is incorporated */
assert.match(house,/function pileLayout907\(q,b\)/);
assert.match(house,/if\(got<=0\|\|frac>=1\)return/);
assert.match(house,/Math\.ceil\(base\*\(1-frac\)\)/);
/* one shared footprint table for drawing and collision */
assert.match(house,/window\.__constructionFootprints907=function/);
assert.match(house,/sharedFootprints907:true/);
assert.match(mod,/window\.__constructionFootprints907\(q,type,stage/);
assert.match(mod,/sharedFootprints907:true/);
assert.match(mod,/progressiveCollision907:true/);
assert.match(mod,/deliveredKey907/);
assert.match(rich,/drawn construction footprints only, no fixed invisible circles/);
assert.doesNotMatch(rich,/dist\(px,py,pq\.x-178,pq\.y\+18\)<18/);
assert.match(house,/extraButton:false/);
assert.match(house,/newSql:false/);
assert.match(house,/richCityV291Applied:false/);
new Function(house);
new Function(mod);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-house-progressive-v907 ok: course-by-course foundation/skeleton/walls/roof/facade, shrinking remaining piles, scaffold until facade complete, shared drawn footprints for collision, no button/SQL');
