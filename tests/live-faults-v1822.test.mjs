import fs from 'node:fs';
let pass=0,fail=0;const ok=(c,n)=>{c?pass++:(fail++,console.log('FAIL',n))};
const main=fs.readFileSync('assets/main.js','utf8');
const inn=fs.readFileSync('assets/interiors-new-v1622.js','utf8');
const city=fs.readFileSync('assets/ash-city-native-v1739.js','utf8');
const ci=fs.readFileSync('assets/city-interiors-v848.js','utf8');
// profile1821: JS 0.85ms/frame city, raster-bound; interior glow 773k dest px
ok(main.includes('floor=large?.40:.52'),'large collapse floor .40, phone .52');
ok(main.includes('Math.max(W*H>1200000?.40:.52'),'rs DPR floor matches');
ok(main.includes('frame._rec1822'),'clarity recovery step-up present');
ok(main.includes('perfScale<.55&&f>=32&&perfEma1121>=34'),'recovery gate f>=32 EMA>=34');
ok(main.includes('__dispTries1481||0)<12'),'cap reprobe up to 12');
ok(main.includes('__dispNext1481=performance.now()+15000'),'cap reprobe spacing 15s');
ok(!inn.includes("globalCompositeOperation='lighter'"),'interior glow no lighter');
ok(inn.includes('viewBox.x0')&&inn.includes('gx0'),'interior glow viewBox crop/cull');
ok(inn.includes('r=300*pulse')&&inn.includes('x.globalAlpha=.30*pulse'),'interior glow radius/alpha unchanged');
ok(!city.includes("globalCompositeOperation='lighter'"),'city glow/fireflies no lighter');
ok(city.includes('X(520)>vx0-220'),'fountain glow culled off-view');
ok(city.includes('X(1168)>vx0-180'),'crystal glow culled off-view');
ok(!ci.includes("globalCompositeOperation='lighter'"),'lantern glow no lighter');
// numeric: desktop backing at floor .52 vs .40
const px=s=>Math.round(1920*s)*Math.round(959*s);
ok(px(.40)<px(.52)*0.62,'desktop backing px -41% at collapse floor '+px(.52)+'->'+px(.40));
// sim perfAdapt recovery hysteresis: extract function, stub globals
const src=main.slice(main.indexOf('function perfAdapt1121'),main.indexOf('function paintBoot1236'));
const sim=new Function('window','W','H','perfScale','perfEma1121','perfT','_budgetTier1416','_perfCeil1704','_perfLastRealloc1704','_perfLastTier1704','_perfUpAt1704','_perfUpFrom1704','_perfLastUp1704','perfGood871','frame',
 src+';return{adapt:perfAdapt1121,get:()=>({perfScale,perfEma1121})}');
function makeSim(scale){const r=sim({__entered1272:false},1920,959,scale,0,0,1,9,-1e9,-1e9,-1e9,0,-1e9,0,{});return r}
let r=makeSim(.40),ups=0;for(let t=0;t<90000;t+=500){if(r.adapt(40,t))ups++}
ok(r.get().perfScale<=.55&&r.get().perfScale>.40,'recovery steps up capped .55 got '+r.get().perfScale+' ups '+ups);
r=makeSim(.55);for(let t=0;t<180000;t+=500)r.adapt(12,t);
ok(r.get().perfScale>=.40&&r.get().perfScale<.55,'collapse drops toward .40 floor got '+r.get().perfScale);
console.log(pass+'/'+(pass+fail));process.exit(fail?1:0);
