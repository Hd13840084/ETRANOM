import assert from 'node:assert/strict';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const mod=fs.readFileSync(new URL('../assets/outside-natural-v902.js',import.meta.url),'utf8');
const rich=fs.readFileSync(new URL('../assets/outside-rich-v223.js',import.meta.url),'utf8');
assert.match(idx,/2026-12-24-outside-natural-v902/);
assert.match(idx,/FPS — • v902/);
assert.match(idx,/outside-natural-v902\.js\?v=902/);
/* black-screen root: deferred scripts ready, auth always released,
   scene/minimap/findNear faults isolated from the FPS-only page */
assert.match(idx,/document\.readyState==='loading'.*DOMContentLoaded/s);
assert.match(idx,/try\{restorePosition303\(\)\}catch\(e\)\{scene='city'/);
assert.match(idx,/finally\{authOpen=false;.*classList\.remove\('auth-pending','auth-checking'\)/s);
assert.match(idx,/scene fault never black-only-FPS/);
assert.match(idx,/try\{drawMini\(\)\}catch\(e\)\{\}/);
assert.match(idx,/try\{near=findNear\(\)\}catch\(e\)\{near=null\}/);
assert.match(idx,/else\{\$\('authGate'\)\.classList\.remove\('hidden'\)/);
/* outside camera exactly city/settlement scale */
assert.match(idx,/const base=scene==='in'\?\(W<H\?1020:1320\):\(W<H\?880:1240\)/);
assert.doesNotMatch(idx,/scene==='outside'\?\(W<H\?1040:1400\)/);
/* same plate method: actual crops, no whole-plate ghost tiling */
for(const f of ['ash-city-ground-masterpiece-v792.webp',
 'grainfield-ground-masterpiece-v800.webp',
 'rootwood-ground-masterpiece-v800.webp',
 'ironhollow-ground-masterpiece-v800.webp'])
  assert.ok(mod.includes(f),f);
assert.match(mod,/actualPlateGround:true/);
assert.match(mod,/actualStoneRoads:true/);
assert.match(mod,/actualPlotYards:true/);
assert.match(mod,/wholePlateTiled:false,ghostBuildings:false/);
assert.match(mod,/cameraBase:\[880,1240\]/);
assert.match(mod,/cachedTiles:true/);
assert.match(mod,/mirroredSeams:true/);
assert.match(mod,/drawGround=function/);
assert.match(mod,/drawRoads=function/);
assert.match(mod,/drawRichPlotGround900=function/);
assert.match(mod,/roadStrip902\(true,r\.x\+r\.w\/2,y,r\.w,92\)/);
assert.match(mod,/extraButton:false,newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
/* building/house/landmark depth fade exactly city/settlement .42 */
assert.ok((rich.match(/globalAlpha=\.42/g)||[]).length>=4);
assert.doesNotMatch(rich,/globalAlpha=\.55/);
new Function(mod);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
console.log('outside-natural-v902 ok');
