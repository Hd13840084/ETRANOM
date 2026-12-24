import assert from 'node:assert/strict';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const mod=fs.readFileSync(new URL('../assets/outside-natural-v902.js',import.meta.url),'utf8');
const rich=fs.readFileSync(new URL('../assets/outside-rich-v223.js',import.meta.url),'utf8');
assert.match(idx,/2026-12-24-outside-reset-clash-v995/);
assert.match(idx,/<div id="fps" style="visibility:hidden"><\/div>/);
assert.match(idx,/outside-natural-v902\.js\?v=975/);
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
/* clean audited crops: no ghost person/fence/hive/barrel tiled,
   no district tint wash, chunk cache + visible road segment FPS */
for(const c of ['[920,650,960,690]','[665,300,725,390]']) /* v903 pure lawn, former hedge/path crops deleted */
  assert.ok(mod.includes(c),c);
for(const ghost of ['[520,430,610,520]','[790,285,880,375]',
 '[760,760,920,900]','[850,760,1010,900]'])
  assert.ok(!mod.includes(ghost),ghost);
assert.match(mod,/cleanCrops:true/);
assert.match(mod,/chunkCache:true/);
assert.match(mod,/globalAlpha=\.07/); /* v950 yard ghost fainter */
assert.match(mod,/fill only the visible segment/);
assert.match(mod,/readySig902/);
assert.match(mod,/drawRichPlotGround900=function/);
assert.match(mod,/roadStrip902\(true,r\.x\+r\.w\/2,y,r\.w,78,vx0,vy0,vx1,vy1\)/);
assert.match(mod,/extraButton:false,newSql:false/);
assert.match(mod,/richCityV291Applied:false/);
/* building/house/landmark depth fade exactly city/settlement .42 */
assert.ok((rich.match(/globalAlpha=\.72/g)||[]).length>=3) /* v975 readable fade */; /* v903 house fade in v903 module */
assert.doesNotMatch(rich,/globalAlpha=\.55/);
new Function(mod);
const inline=[...idx.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(m=>m[1]).join('\n');
new Function(inline);
/* live v902 faults: badge first paint, tall hero, Grainfield baked
   fence/garden/pen/barrel collision+depth, roof/gate fade, entry
   FPS preloads, garden panel reach, natural minimap */
const mapRoot=fs.readFileSync(new URL('../assets/map-root-v820.js',import.meta.url),'utf8');
const unified=fs.readFileSync(new URL('../assets/unified-physical-v847.js',import.meta.url),'utf8');
const gardens=fs.readFileSync(new URL('../assets/outside-gardens-v901.js',import.meta.url),'utf8');
const render=fs.readFileSync(new URL('../assets/outside-render-root-v900.js',import.meta.url),'utf8');
const headers=fs.readFileSync(new URL('../_headers',import.meta.url),'utf8');
assert.ok(idx.includes("badge.textContent='FPS — • '+(want?want[0]:v)"));
assert.match(headers,/\/\*\.html[\s\S]*Cloudflare-CDN-Cache-Control: no-store/);
assert.match(idx,/hero\.x,hero\.y,96,hero\.dir/); /* v903 live scale */
assert.match(unified,/heroVisibleScale902:96,npcVisibleScale902:108/);
assert.match(mapRoot,/bakedBodies902:true,roofGateFade902:\.42/);
assert.match(mapRoot,/bakedSolid902\(scene,px,py,sx,sy\)/);
assert.match(mapRoot,/strip\.noFade902=true/);
assert.doesNotMatch(mapRoot,/globalAlpha=\.55/);
assert.match(idx,/only Ash City pair preloads/);
assert.doesNotMatch(idx,/rel="preload" as="image" href="assets\/settlement-interiors/);
assert.match(mapRoot,/15000\+i\*7000/);
assert.match(gardens,/bd>=195/);
assert.match(gardens,/shrine labelled, panel findable/);
assert.match(render,/naturalPlateMinimap902:true/);
assert.match(render,/actual city\/settlement plate as the/);
for(const f of [mapRoot,unified,gardens,render])new Function(f);
console.log('outside-natural-v902 ok');
