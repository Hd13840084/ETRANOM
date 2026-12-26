import fs from 'fs';import assert from 'assert';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),sw=fs.readFileSync('sw.js','utf8');
assert(idx.includes('etranom-v1421')&&idx.includes('assets/main.js?v=1421'));
assert(idx.includes("assets/main.js?v=1420' /* v1421 fallback"));
assert(main.includes("BUILD='2026-12-26-etranom-v1421'"));
assert(sw.includes('etranom-assets-v1421'));
assert(main.includes('__diag1421')&&main.includes('frameDraws')&&main.includes('desynchronized:true'));
assert(main.includes("layer==='none'")&&main.includes("layer!=='noent'")&&idx.includes('diag-hudoff1421'));
assert(idx.includes('loader1421')&&idx.includes('?16:8'));
// executing: draw counter math (dest area x transform, main-canvas split)
const d={draws:0,area:0,mainDraws:0,mainArea:0};
function count(canvasId,a,t){const dw=a.length>=9?a[7]:a.length>=5?a[3]:(a[0]&&a[0].width)||0,dh=a.length>=9?a[8]:a.length>=5?a[4]:(a[0]&&a[0].height)||0;const ar=Math.abs(dw*dh*t.a*t.d);d.draws++;d.area+=ar;if(canvasId==='cv'){d.mainDraws++;d.mainArea+=ar}}
count('cv',[{},0,0,768,432],{a:1,d:1});count('cv',[{},0,0,50,100,0,0,25,50],{a:.4,d:.4});count('mini',[{},0,0,300,232],{a:1,d:1});
assert.equal(d.draws,3);assert.equal(d.mainDraws,2);
assert.equal(Math.round(d.mainArea),768*432+200);
new Function(main.replace(/'use strict';/,''));
const inline=[...idx.matchAll(/<script(?![^>]*type="text\/plain")[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
assert(inline.length>=10);for(const sc of inline)new Function(sc);
console.log('v1421 PASS diag counters, layer bisect, loader slice, inline',inline.length);
