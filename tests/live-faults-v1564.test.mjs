import assert from 'node:assert';import fs from 'node:fs';
const main=fs.readFileSync('assets/main.js','utf8');
const ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
const m=main.match(/function badgeText1481[\s\S]*?\n/);
assert(m,'badge fn');
const badgeText1481=eval('('+m[0].replace('function badgeText1481','function')+')');
// live v1562: avg~10 worst1, capacity 999/833/769 fake -> capacity never above avg
let t=badgeText1481(10,10,1,0.1,144,'v1564',717);
assert(t.includes('100.0ms')&&/توان 10 /.test(t),t);
t=badgeText1481(60,60,58,0.1,60,'v1564',15);
assert(t.includes('16.7ms')&&/توان 60 /.test(t)&&!t.includes('999'),t);
t=badgeText1481(2,7,1,1.1,60,'v1564',140);
assert(t.includes('142.9ms')&&/توان 7 /.test(t),t);
// exact viewport source-rect blits, smaller overscan
assert(main.includes('PAD1420=96')&&main.includes('_plateCache1415,PAD1420+'),'plate exact blit');
assert(ci.includes('PAD1420=96')&&ci.includes('_backCache1414,PAD1420+'),'interior exact blit');
// paint interval follows measured gap, no raster queue collapse
assert(main.includes('Math.min(100,Math.max(33,_gap1427))'),'gap-paced paint');
// loading badge requested version from first paint
assert(idx.includes('shown=older?want[0]:v'),'loading badge want version');
// one version everywhere
assert(idx.includes('content="2026-12-27-etranom-v1564"'),'meta v1564');
assert(idx.includes('assets/main.js?v=1564'),'main tag v1564');
assert(idx.includes('city-interiors-v848.js?v=1564'),'interiors tag v1564');
assert(main.includes("BUILD='2026-12-27-etranom-v1564'"),'BUILD v1564');
assert(sw.includes('etranom-assets-v1564'),'sw cache v1564');
assert(idx.includes('id="authEmail"')&&idx.includes('id="signupBtn"'),'entry form as before');
console.log('live-faults-v1564 PASS badge',badgeText1481(10,10,1,0.1,144,'v1564',717).replace('\n',' | '));
