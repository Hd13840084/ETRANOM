import fs from 'node:fs';import assert from 'node:assert';import vm from 'node:vm';
const idx=fs.readFileSync('index.html','utf8'),main=fs.readFileSync('assets/main.js','utf8'),
 anim=fs.readFileSync('assets/anim-skill-item-v1429.js','utf8'),
 mod=fs.readFileSync('assets/portrait-body-hud-v1440.js','utf8');
assert(idx.includes('etranom-v1440')&&main.includes("BUILD='2026-12-26-etranom-v1440'"));
assert(idx.includes('portrait-body-hud-v1440.js?v=1440'));
assert(idx.includes("rtManual1268"),'manual attack in hydrate');
// root: stale S.race must never win over race1257
assert(anim.includes('S.race1257||S.race')&&!anim.includes("S.race)||'human'"));
assert(anim.includes('scene===\'in\')?112:104'),'interior hero=NPC scale');
assert(anim.includes('x.globalAlpha=(alpha==null?1:alpha)'));
assert(main.includes('S.race=o.race1257'));
// execute real module with stubs
const labels=[];let manualBtn=null;
const skills={children:[],querySelector:s=>manualBtn&&s.includes('manual')?manualBtn:null,
 appendChild:b=>{manualBtn=b;skills.children.push(b)}};
const ctx={console,setInterval:()=>0,scene:'in',_frame919:7,profileName:'Hero',
 S:{race1257:'orc',race:'ice',heroName:'Hero'},
 label:(px,py,t)=>{labels.push([px,py,t]);return true},
 solidAt:()=>true,
 indoorSize:()=>({w:2048,cx:1024,exitX:1024,keeper:[1010,1120],guest:[520,1240]}),
 document:{createElement:()=>({style:{},dataset:{}}),
  head:{appendChild:()=>{}},getElementById:id=>id==='rtSkills'?skills:null},
 uiIcon1259:()=>'sword'};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(mod,ctx);
assert.equal(ctx.S.race,'orc','race identity synced, no ice switch');
assert.equal(ctx.__raceIdentity1440(),'orc');
// labels: second same-spot plate shifted up, no overlap
ctx.label(500,400,'Ren','',17,true);ctx.label(500,400,'Darya','',17,true);
assert(labels[1][1]<labels[0][1]-10,'label shifted: '+JSON.stringify(labels));
// collision: beside keeper (50px) open, on keeper solid, counter core solid, aisle open
assert.equal(ctx.solidAt(1060,1120),false,'no invisible wall beside keeper');
assert.equal(ctx.solidAt(1010,1120),true,'keeper body solid');
assert.equal(ctx.solidAt(1024,1072),true,'counter body solid');
assert.equal(ctx.solidAt(1024,1200),false,'aisle open');
assert.equal(ctx.solidAt(200,400),false,'room open');
// manual attack ensured
assert(manualBtn&&manualBtn.title==='حمله دستی');
// portrait model
const m=ctx.__portraitBodyHud1440.portraitModel(412,915);
assert.deepEqual(m.overlaps,[]);assert(m.hudPct<25,'hud '+m.hudPct);
assert(m.heroPx>55&&m.heroPx<75,'heroPx '+m.heroPx);
assert.equal(m.heroPx,m.npcPx);
console.log('v1440 PASS race identity, label shift, exact interior collision, manual attack, portrait model',JSON.stringify(m));
