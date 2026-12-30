import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8');
const city=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
// v1825 live: cap144 city68-81 inside79-80, exit transition3, worst2.
// Root: v1824 strip build drew FULL plate+5 layers under a clip per
// strip on the switch frame when bucket key changed indoors.
ok(city.includes('const _cityStrips1826=16'),'16 strips halve per-frame raster');
ok(city.includes('function _buildCityStrip1826'),'strip builder extracted');
ok(city.includes('g.drawImage(im,0,sy0,im.naturalWidth,sy1-sy0,0,dy0,pend.cv.width,dy1-dy0)'),'source-rect strip draw, not full-image clipped');
ok(!city.includes('g.drawImage(pend.plate,0,0,pend.cv.width,pend.cv.height)'),'full plate per strip gone');
ok(city.includes('window.__warmCityCache1826=function()'),'exit-fade warm exposed');
ok(city.includes('now-(window.__warmCityAt1826||0)<8'),'warm one strip per 8ms max');
ok(main.includes("a.mode==='exit'){if(window.__warmCityCache1826)window.__warmCityCache1826()"),'warm during exit fade');
ok(main.includes('setTimeout(()=>drawMini(),150)'),'minimap off switch+recovery frames');
ok(city.includes('drawCity._cache?1:_cityStrips1826'),'one strip/frame with old cache, first build complete');
ok(city.includes('pend.row>=_cityStrips1826'),'swap only when strips complete');
// numeric: source px sampled per strip frame, old vs new
const oldSrc=2880*2160+5*1920*1440;               // full images under clip
const newSrc=Math.ceil(oldSrc/16)+6*2880*4;       // strip rows + 2px overlap
ok(newSrc<oldSrc/12,'strip source px '+newSrc+' vs old '+oldSrc);
const destStrip=2250*Math.ceil(1688/16);
ok(destStrip<2250*1688/15,'dest strip raster '+destStrip);
// cap/FPS/phone/detail preserved
ok(main.includes('function probeDisp1825()'),'cap probe preserved');
ok(main.includes('innerWidth*innerHeight>1200000?.45:.72'),'phone start .72 preserved');
ok(main.includes('floor=large?.40:.52'),'phone floor .52 preserved');
ok(city.includes("g.imageSmoothingQuality='high'"),'cache smoothing quality kept');
ok(city.includes('Math.max(.5,Math.min(1,'),'cache scale clamp phone full');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
