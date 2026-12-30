/* v1798 rejected NPC animation deleted; interim whole static sprite. */
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
let fail=0,total=0;
const ok=(c,m)=>{total++;if(!c){fail++;console.log('FAIL '+m)}};
const idx=fs.readFileSync('index.html','utf8');
const main=fs.readFileSync('assets/main.js','utf8');
const src=fs.readFileSync('assets/npc-static-v1798.js','utf8');
const react=fs.readFileSync('assets/npc-companion-reactions-v1778.js','utf8');

ok(!fs.existsSync('assets/npc-anime-motion-v1791.js'),'rejected module deleted');
ok(!idx.includes('npc-anime-motion'),'index has no rejected module reference');
ok(idx.includes('assets/npc-static-v1798.js?v=1798'),'index loads static module');
ok(idx.indexOf('npc-static-v1798')<idx.indexOf('npc-companion-reactions-v1778'),
 'static module before reactions');
ok(idx.includes("'assets/npc-static-v1798.js','assets/npc-anime-v1788/guild.webp'"),
 'entry check uses real static module and sprites');
for(const bad of ['poseFor','drawMesh','displace','drawParticles','function tri(',
 'blink','mouth','strikeCycle','drawSprite'])
 ok(!src.includes(bad),'static source has no '+bad);
ok((src.match(/drawImage\(im,-W\/2,-H,W,H\)/g)||[]).length===1,
 'exactly one whole-sprite drawImage');
for(const bad of ['greetPose','startlePose','griefPose','startleNear',
 "typeof drawNpc==='function'"])
 ok(!react.includes(bad),'reactions NPC overlay removed: '+bad);
ok(react.includes('companionLunge:true'),'companion behaviour preserved');
ok(react.includes('npcStopsAndTalks:true'),'NPC interaction hold preserved');

/* synthetic renderer: disposable state only */
const draws=[],labels=[];
const ctx={console,performance};
ctx.window=ctx;
ctx.Image=class{constructor(){this.complete=true;this.naturalWidth=512;this.naturalHeight=512}};
ctx.x={save(){},restore(){},translate(){},scale(){},
 drawImage(...a){draws.push(a)}};
ctx.hero={x:100,y:100,dir:1,phase:0,moving:false};
ctx.S={quests:{smith:{state:'ready'}},heroName:'Test'};
ctx.scene='city';ctx.profileName='Test';
ctx.dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
ctx.label=(...a)=>labels.push(a);
ctx.npcState=()=>({mode:'work',x:140,y:160,dir:-1,phase:.5});
ctx.drawNpc=()=>{};ctx.drawHero=()=>{};ctx.drawCompanion=()=>{};
vm.createContext(ctx);
vm.runInContext(src,ctx);
const api=ctx.window.__npcStatic1798;
ok(api&&api.designs===49&&api.wholeSprite&&api.static,'49 whole static designs');
ok(new Set(api.designsList.map(d=>d[0])).size===49,'49 unique NPC ids');
for(const d of api.designsList)
 ok(fs.existsSync('assets/npc-anime-v1788/'+d[0]+'.webp'),'sprite '+d[0]);
ok(api.designFor('smith','برام')[0]==='smith','Bram mapping');
ok(api.designFor('outside-stall-3','')[0]==='stall-tools','stall mapping');
ok(api.designFor('region-guard-2','')[0]==='region-guard','region guard mapping');
ok(api.designFor('','بانو مهتاب')[0]==='sky-alchemy','name mapping');

const bram=api.designFor('smith','برام');
ok(api.drawWhole(ctx.x,bram,200,300,108,1)===true,'whole draw succeeds');
ok(api.drawWhole(ctx.x,bram,200,300,108,1)===true,'whole draw repeats');
ok(draws.length===2&&JSON.stringify(draws[0].slice(1))===JSON.stringify(draws[1].slice(1)),
 'repeated draw identical/static');
ok(draws[0].length===5&&draws[0][4]===108,'whole image, no source crop');
draws.length=0;labels.length=0;
ctx.drawNpc({b:{id:'smith',npc:'برام',icon:'🔨',acc:'#fff'}});
ok(draws.length===1,'drawNpc one whole sprite');
ok(labels.length===1&&labels[0][2].includes('برام ?'),'label and quest marker kept');
draws.length=0;labels.length=0;
ok(ctx.window.__drawMatureInteriorNpc1297(50,60,'alch','لیورا',1,true,.7)===true,
 'interior hook kept');
ok(draws.length===1&&labels.length===1,'interior one whole sprite and label');

/* identities/services/quests in main untouched */
ok(main.includes("{id:'smith'")&&main.includes("svc:'smith'"),'Bram service intact');
ok(main.includes('function npcPanel(b)')&&main.includes('function acceptQuest(id)'),
 'NPC panel and quests intact');
ok(main.includes("BUILD='2026-12-30-etranom-v1798'"),'main BUILD v1798');
ok(idx.includes('2026-12-30-etranom-v1798'),'index meta v1798');
ok(idx.includes('assets/preload-manifest-v1798.json?v=1798'),'index manifest v1798');
ok(fs.readFileSync('sw.js','utf8').includes("CACHE='etranom-assets-v1798'"),'sw v1798');
ok(!fs.existsSync('assets/preload-manifest-v1797.json'),'old manifest deleted');
const man=JSON.parse(fs.readFileSync('assets/preload-manifest-v1798.json','utf8'));
ok(man.version==='v1798'&&man.count===man.files.length,'manifest version/count');
ok(man.files.some(f=>f.u==='assets/npc-static-v1798.js'),'manifest static module');
ok(!man.files.some(f=>f.u.includes('npc-anime-motion')),'manifest no rejected module');
let bytes=0;
for(const f of man.files){const d=fs.readFileSync(f.u);bytes+=d.length;
 ok(d.length===f.s&&crypto.createHash('sha256').update(d).digest('hex').slice(0,16)===f.h,
  'hash+size '+f.u)}
ok(bytes===man.totalBytes,'manifest totalBytes exact');
console.log(`npc-static-v1798: ${total-fail}/${total}`+(fail?` (${fail} FAIL)`:''));
process.exit(fail?1:0);
