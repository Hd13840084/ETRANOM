import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8');
const city=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const inn=fs.readFileSync('assets/interiors-new-v1622.js','utf8');
const ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
// profile1823 desktop 1920x959: JS1.17ms, draw901k world, cache blit766k source
ok(main.includes('innerWidth*innerHeight>1200000?.45:.72'),'large start .45 phone .72 preserved');
ok(main.includes('W*H>1200000?1200:3500'),'entry grace large 1.2s phone 3.5s');
ok(main.includes('perfScale<.55&&f>=32'),'clarity recovery to .55 kept');
ok(main.includes('floor=large?.40:.52'),'collapse floor large .40 phone .52');
ok(city.includes('Math.ceil(cam.z*DPR*8)/8'),'city cache backing-matched bucket');
ok(city.includes('Math.max(.5,Math.min(1,'),'cache scale clamp .5..1 phone full');
ok(city.includes('_sx*_csB1823'),'cache blit source scaled');
ok(city.includes('function spr1823'),'sprite prescale helper');
ok(city.includes("spr1823(img('sprite-smoke.png'),64)"),'smoke prescaled 64');
ok(city.includes('spr1823(glow,64)'),'lamp glow prescaled 64');
ok(city.includes("perf-low1422')?2000:1000"),'minimap 2s under collapse');
ok(inn.includes('sprite.width=sprite.height=128'),'interior glow source 128');
ok(inn.includes('r=300*pulse')&&inn.includes('x.globalAlpha=.30*pulse'),'interior glow radius/alpha unchanged');
ok(ci.includes('glow1397.width=glow1397.height=64'),'lantern glow source 64');
ok(main.includes('_pn1479<45'),'cap probe 45 intervals');
ok(main.includes('__dispTries1481||0)<20'),'cap reprobe 20 tries');
ok(main.includes('iv.length<30'),'snapHz min 30 intervals');
// numeric: desktop entry backing .55 vs .45; cache source at collapse
const px=s=>Math.round(1920*s)*Math.round(959*s);
ok(px(.45)<px(.55)*0.7,'entry backing px -33% '+px(.55)+'->'+px(.45));
const srcOld=1240*620,srcNew=Math.round(1240*.625)*Math.round(620*.625);
ok(srcNew<srcOld*0.42,'cache source px -61% '+srcOld+'->'+srcNew);
const dest=px(.40);
ok(Math.abs(srcNew-dest)/dest<0.05,'cache source ~1:1 dest '+srcNew+' vs '+dest);
// phone backing scale >1 keeps cache scale 1
const phoneScale=Math.max(.5,Math.min(1,Math.ceil(0.85*1.62*8)/8));
ok(phoneScale===1,'phone cache scale full 1.0');
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
