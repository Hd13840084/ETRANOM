import fs from 'fs';import assert from 'assert';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
sw=fs.readFileSync('sw.js','utf8'),danger=fs.readFileSync('assets/danger-separate-v1161.js','utf8'),
interior=fs.readFileSync('assets/city-interiors-v848.js','utf8');
assert(idx.includes('etranom-v1419')&&idx.includes('assets/main.js?v=1419'));
assert(idx.includes('__mainFallback1419')&&idx.includes('main-v1418.js?v=1418'));
assert(idx.includes('150*Math.pow(1.8'));
assert(idx.includes('requestAnimationFrame(()=>setTimeout(go,0))')&&idx.includes('setTimeout(go,50)'));
assert(main.includes("BUILD='2026-12-26-etranom-v1419'"));
assert(main.includes('innerWidth*innerHeight>1200000?.40:.72'));
assert(main.includes('__frameCost1419')&&main.includes('backingPx'));
assert(main.includes("if((window.__fpsNow1373||60)<40){setTimeout(_warmGate1418,15000);return}"));
assert(sw.includes('etranom-assets-v1419')&&sw.includes('180000'));
assert(danger.includes('_idle1419')&&danger.includes('__overlayHidden1419'));
assert(danger.includes('requestAnimationFrame(tick1255);return'));
assert(interior.includes('Math.round(vb.x0/2)'));
new Function(main.replace(/'use strict';/,''));
new Function(danger);new Function(interior);new Function(sw);
// perfScale start math: large backing at .40 vs .72
const px=s=>1920*1080*s*s;assert(px(.40)<350000&&px(.72)>1000000);
console.log('v1419 PASS largeBacking',Math.round(px(.40)),'was',Math.round(px(.72)));
