import assert from 'node:assert';import fs from 'node:fs';
const main=fs.readFileSync('assets/main.js','utf8');
const ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
const idx=fs.readFileSync('index.html','utf8');
const sw=fs.readFileSync('sw.js','utf8');
// badge math: extract and run the real function
const m=main.match(/function badgeText1481[\s\S]*?\n/);
assert(m,'badge fn');
const badgeText1481=eval('('+m[0].replace('function badgeText1481','function')+')');
// frame-bound lag: FPS2 avg7 worst1, JS work small -> busy=interval, capacity reconciles
let t=badgeText1481(2,7,1,1.1,60,'v1562',140);
assert(t.includes('FPS 2 ~7 ↓1'),t);
assert(t.includes('142.9ms'),t);
assert(/توان 7 /.test(t),t);
// at ceiling: headroom from JS work
t=badgeText1481(60,60,58,1.1,60,'v1562',15);
assert(t.includes('1.1ms')&&/توان 909 /.test(t),t);
// mid: avg41 ceiling144 -> busy=24.4 capacity41, never 920
t=badgeText1481(41,41,36,1.1,144,'v1562',23);
assert(t.includes('24.4ms')&&/توان 41 /.test(t),t);
// fps ring resets on entry/scene, loading gap excluded
assert(main.includes('__fpsKey1562'),'fps ring reset');
// strip rebuild both plate and interior backdrop
assert(main.includes('_clip1562')&&main.includes("globalCompositeOperation='copy'"),'plate strip rebuild');
assert(ci.includes('_clip1562')&&ci.includes("globalCompositeOperation='copy'"),'interior strip rebuild');
// rebuild smoothing capped medium, no high full-overscan resample
assert(!main.includes(">=55?'high'"),'plate smoothing cap');
assert(!ci.includes(">=47?'high'"),'interior smoothing cap');
// one version everywhere: loading meta, BUILD, main tag, module tag, SW cache
assert(idx.includes('content="2026-12-27-etranom-v1562"'),'meta v1562');
assert(idx.includes('assets/main.js?v=1562'),'main tag v1562');
assert(idx.includes('city-interiors-v848.js?v=1562'),'interiors tag v1562');
assert(main.includes("BUILD='2026-12-27-etranom-v1562'"),'BUILD v1562');
assert(sw.includes('etranom-assets-v1562'),'sw cache v1562');
assert(!idx.includes('v1561'),'no stale v1561 in index');
// login/signup as before
assert(idx.includes('id="authEmail"')&&idx.includes('id="signupBtn"'),'entry form as before');
console.log('live-faults-v1562 PASS badge',badgeText1481(2,7,1,1.1,60,'v1562',140).replace('\n',' | '));
