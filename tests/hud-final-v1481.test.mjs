import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const hud=fs.readFileSync(new URL('../assets/portrait-body-hud-v1440.js',import.meta.url),'utf8');
// authoritative layer: last <style> in <head>, present from first paint
const head=index.slice(0,index.indexOf('</head>'));
const styles=[...head.matchAll(/<style[^>]*>/g)].map(m=>m[0]);
assert(styles[styles.length-1].includes('hudFinal1482'),'final HUD style is last in head: '+styles.join(','));
const css=(head.match(/<style id="hudFinal1482">([\s\S]*?)<\/style>/)||[])[1]||'';
assert(css.length>8000,'final css present');
// module no longer injects a diverging style layer
assert(!hud.includes("createElement('style')"),'portrait module style injection removed');
// parse actual CSS constants (model cannot diverge from stylesheet)
const num=(re)=>{const m=css.match(re);assert(m,'css '+re);return parseFloat(m[1])};
const uCap=num(/--hudU:clamp\(44px,min\(14svh,7\.5svw\),([\d.]+)px\)/);
const miniCap=num(/--hudMini:clamp\(88px,24svh,(128)px\)/);
const skillU=num(/#rtSkills\{[^}]*width:calc\(var\(--hudU\)\*([\d.]+)\)/);
const skillBottom=num(/#rtSkills\{[^}]*bottom:calc\(([\d.]+)px/);
const manual=num(/data-slot="manual"\]\{left:calc\(var\(--hudU\)\*([\d.]+)\)!important;top:calc\(var\(--hudU\)\*[\d.]+\)!important;bottom:auto!important;width:calc\(var\(--hudU\)\*([\d.]+)\)/);
assert(css.includes('body #toast{position:fixed!important;top:var(--toastTop)!important;bottom:var(--toastBottom)!important'),'toast pill');
assert(css.includes('max-height:46px!important'),'toast max-height');
assert((index.match(/id="toast"/g)||[]).length===1,'single toast element');
assert(main.includes('setTimeout(()=>e.style.opacity=0,2600)'),'toast auto-dismiss');
// rects computed from parsed CSS at required sizes
for(const [w,h] of [[1920,959],[1920,1080],[915,412],[915,342],[412,915]]){
  const u=h>w?Math.max(42,Math.min(50,w*.117)):h<400?Math.max(42,Math.min(50,h*.135)):Math.max(44,Math.min(uCap,h*.14,w*.075));
  const mini=h>w?Math.max(84,Math.min(96,w*.23)):h<400?Math.max(78,Math.min(92,h*.24)):Math.max(88,Math.min(miniCap,h*.24));
  const orb=h>w?Math.max(36,Math.min(42,w*.098)):h<400?Math.max(34,Math.min(40,h*.105)):Math.max(38,Math.min(48,h*.11)),skill=u*skillU,qb=h>w?Math.max(40,Math.min(46,w*.11)):h<400?Math.max(38,Math.min(46,h*.12)):Math.max(40,Math.min(50,h*.115)),joy=h>w?Math.max(92,Math.min(108,w*.26)):h<400?Math.max(88,Math.min(104,h*.28)):Math.max(92,Math.min(118,h*.27));
  const rects={mini:{x:w-6-mini,y:6,w:mini,h:mini},
    quick:{x:w-16-mini-(qb*2+5),y:8,w:qb*2+5,h:qb*2+5},
    orbs:{x:8,y:h>w?56:h<400?53:58,w:orb*3+10,h:orb},
    skills:{x:w-10-skill,y:h-skillBottom-u*4.36,w:skill,h:u*4.36},
    manual:{x:w-10-skill+u*2.92,y:h-skillBottom-u*4.36+u*2.92,w:u*1.34,h:u*1.34},
    joy:{x:12,y:h-12-joy,w:joy,h:joy}};
  if(h>w)rects.quick={x:w-8-(qb*2+5),y:14+mini,w:qb*2+5,h:qb*2+5};
  for(const [k,r] of Object.entries(rects))
    assert(r.x>=4&&r.y>=4&&r.x+r.w<=w-4&&r.y+r.h<=h-4,`${w}x${h} ${k} inside ${JSON.stringify(r)}`);
  assert(!(w/2>=rects.skills.x&&h/2>=rects.skills.y),'centre free '+w+'x'+h);
  if(w>=1920){assert(mini>=120,'desktop minimap readable '+mini);assert(orb>=46,'desktop orbs readable '+orb)}
  console.log(`${w}x${h} u=${u.toFixed(1)} mini=${mini.toFixed(0)} orb=${orb.toFixed(0)} skill=${skill.toFixed(0)} bottomMargin=${skillBottom}`);
}
// honest badge: served build shown, never want version
assert(!index.includes("+want[0]+' ⟳'")&&!index.includes("+w[0]+' ⟳'"),'index badge never claims want build');
assert(main.includes('badgeOlder1482(BUILD,window.__badgeWant1220)'),'frame badge older recomputed from BUILD');
// strict ceiling + median ms executed for real
const src=main.match(/function badgeText1481[\s\S]*?function smoothMs1481\(prev,raw\)\{[^}]*\}/)[0];
const {badgeText1481,snapHz1481,medianMs1481,smoothMs1481}=vm.runInNewContext(src+';({badgeText1481,snapHz1481,medianMs1481,smoothMs1481})');
assert.equal(badgeText1481(60,58,58,5.9,60,'v1481'),'FPS 60 ~58 ↓58\n5.9ms • توان 169 • سقف 60 • v1481');
const rep=(v,n)=>Array.from({length:n},()=>v);
assert.equal(snapHz1481(rep(16.7,120)),60);
assert.equal(snapHz1481(rep(8.33,120)),120);
for(const hz of [36,46,48,67,71])assert.equal(snapHz1481(rep(1000/hz,120)),0,'never false ceiling '+hz);
const slow=Array.from({length:120},(_,i)=>21+((i*37)%70));
assert.equal(snapHz1481(slow),0,'slow varied browser dash');
// busy phone: 55% vsync intervals, rest double -> still 60
const busy=Array.from({length:120},(_,i)=>i%20<11?16.7:33.4);
assert.equal(snapHz1481(busy),60,'busy phone ceiling 60');
const win=[];let med=0;for(const raw of [55,5.9,5.7,40,5.8,6.1,5.9,5.8])med=medianMs1481(win,raw);
assert(med>=5.7&&med<=6.1,'median ms stable '+med);
let ms=5.9;for(const raw of [55,1.9,40,2]){const n=smoothMs1481(ms,raw);assert(Math.abs(n-ms)/ms<.06,'bounded step');ms=n}
console.log('hud-final-v1481 PASS final-layer cascade, honest badge, strict ceiling, median ms');
