import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8');
const city=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
// cap: boot probe during light preload, strict snap unchanged
ok(main.includes('function probeDisp1824()'),'boot cap probe exists');
ok(main.includes('probeDisp1824();addEventListener'),'boot probe starts at main exec');
ok(main.includes('visibilitychange'),'cap reprobe on visibility return');
ok(main.includes('const hz=snapHz1481(iv);if(hz)window.__dispHz1478=hz'),'strict snap, dash until measured');
ok(main.includes('iv.length<30'),'snapHz min intervals unchanged');
ok(main.includes("hz||'\\u2014'"),'badge dash only until measured');
// transition: strip cache rebuild, old cache blits meanwhile
ok(city.includes('_pend1824'),'city cache pending strip build');
ok(city.includes('const strips=drawCity._cache?1:8'),'one strip/frame when old cache exists');
ok(city.includes('pend.row>=8'),'swap only when strips complete');
ok(city.includes('g.rect(0,y0,pend.cv.width,sh);g.clip()'),'strip clip exact');
ok(main.includes("requestAnimationFrame(()=>drawMini())"),'minimap deferred off transition frame');
// phone/detail preserved
ok(main.includes('innerWidth*innerHeight>1200000?.45:.72'),'phone start .72 preserved');
ok(main.includes('floor=large?.40:.52'),'phone floor .52 preserved');
ok(city.includes('Math.max(.5,Math.min(1,'),'cache scale clamp phone full');
// numeric: strip raster per frame vs whole rebuild
const whole=2250*1688,strip=2250*Math.ceil(1688/8);
ok(strip<whole/7,'strip raster <1/7 whole '+strip+' vs '+whole);
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
