import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const hud=fs.readFileSync(new URL('../assets/portrait-body-hud-v1440.js',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1517'"),'build v1481');
assert(index.includes('assets/main.js?v=1517'),'main v1481');
assert(index.includes('portrait-body-hud-v1440.js?v=1517'),'hud module v1481');
assert(index.includes('content="2026-12-27-etranom-v1517"'),'meta v1481');
// badge visible text: extract and execute the real formatter
const fnSrc=main.match(/function badgeText1481\([^)]*\)\{[^}]*\}/)[0];
const badgeText1481=vm.runInNewContext(fnSrc+';badgeText1481');
assert.equal(badgeText1481(60,58,58,5.9,60,'v1481'),
 'FPS 60 ~58 ↓58\n5.9ms • توان 169 • سقف 60 • v1481');
assert.equal(badgeText1481(12,11,7,2.4,0,'v1481'),
 'FPS 12 ~11 ↓7\n2.4ms • توان 417 • سقف — • v1481',
 'fields never omitted at low FPS before ceiling measured');
assert(main.includes('__dispProbe1479'),'ceiling rAF probe');
assert(main.includes('badgeText1481(f,'),'frame uses formatter');
// layout model: every rect + slot inside viewport with margin, zero overlap
let style=(index.match(/<style id="hudFinal1482">([\s\S]*?)<\/style>/)||[])[1]||'';
const ctx={console,setInterval:()=>0,addEventListener:()=>{},
 document:{createElement:()=>({set textContent(v){style=v},get textContent(){return style}}),
 head:{appendChild(){}},getElementById:()=>null,fullscreenElement:null,
 documentElement:{requestFullscreen:()=>Promise.reject(new Error('denied'))}},window:{}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(hud,ctx);
const sizes=[[915,412],[915,342],[844,390],[740,360],[412,915],[360,740],[1920,1080]];
for(const [w,h] of sizes){
 const m=ctx.__portraitBodyHud1440.hudModel(w,h);
 assert.deepEqual(m.overlaps,[],`${w}x${h} overlaps ${m.overlaps}`);
 assert.equal(m.centreFree,true,`${w}x${h} centre free`);
 for(const [k,r] of Object.entries({...m.rects,...Object.fromEntries(
   Object.entries(m.slots).map(([s,r])=>['slot:'+s,r]))})){
  assert(r.x>=4&&r.y>=4&&r.x+r.w<=w-4&&r.y+r.h<=h-4,
   `${w}x${h} ${k} inside with margin ${JSON.stringify(r)}`);
 }
 // slot pairwise zero overlap (mount/manual included)
 const sk=Object.entries(m.slots);
 for(let i=0;i<sk.length;i++)for(let j=i+1;j<sk.length;j++){
  const a=sk[i][1],b=sk[j][1];
  assert(Math.hypot(a.x+a.w/2-b.x-b.w/2,a.y+a.h/2-b.y-b.h/2)>=(a.w+b.w)/2-.5, /* v1517 circular buttons, clip-path touch */
   `${w}x${h} slots ${sk[i][0]}/${sk[j][0]} overlap`);
 }
 assert(m.slots.manual.w>m.slots.Q.w,'manual attack largest');
 assert(m.rects.mini.x+m.rects.mini.w>=w-12&&m.rects.mini.y<=8,'minimap top-right');
 console.log(`${w}x${h} unit=${m.unit} mini=${m.mini} skills=${m.skill} hud=${m.hudPct}% overlaps=[] allInside=true`);
}
for(const t of ['body #mini{display:block!important','white-space:pre!important',
 'max-width:var(--badgeW)!important','data-slot="mount"','data-slot="manual"',
 'body #pot{display:none!important}'])
 assert(style.includes(t),'css '+t);
assert(!style.includes('max-width:104px'),'portrait badge not truncated');
assert(main.includes('11*Math.sqrt'),'npc labels compact 11px');
console.log('hud-badge-v1481 PASS badge two-line exact, minimap top-right, cluster inside');
