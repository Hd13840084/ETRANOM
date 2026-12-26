import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const hud=fs.readFileSync(new URL('../assets/portrait-body-hud-v1440.js',import.meta.url),'utf8');
const main=fs.readFileSync(new URL('../assets/main.js',import.meta.url),'utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1472'"),'build v1472');
assert(main.includes('hero-gunner-brute-v1471.webp'),'item1 sprite preserved');
let style='';
const ctx={console,setInterval:()=>0,document:{createElement:()=>({set textContent(v){style=v},get textContent(){return style}}),
 head:{appendChild(){}},getElementById:()=>null},window:{}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(hud,ctx);
const m=ctx.__portraitBodyHud1440.portraitModel(412,915);
assert.deepEqual(m.overlaps,[],'no HUD overlaps '+m.overlaps);
assert.equal(m.centreFree,true,'centre free');
assert(m.heroPx>88&&m.heroPx<100,'hero readable not giant '+m.heroPx);
assert(m.hudPct<18,'hud footprint '+m.hudPct);
for(const t of ['#fps{top:calc(100px','#placePill{top:calc(38px','#onlineBadge{top:calc(64px',
 '#questTrack{top:calc(154px','#skyPill1434{top:calc(226px','#pot{width:40px',
 'right:calc(142px','#act{right:calc(14px','bottom:calc(132px','#mini canvas{width:56px',
 '#quick .qb{width:32px','#joy{width:72px','scale(.60)'])
 assert(style.includes(t),'css '+t);
console.log('portrait-hud-v1472 PASS hero='+m.heroPx+' npc='+m.npcPx+' hud='+m.hudPct+'% overlaps=[] centreFree=true');
