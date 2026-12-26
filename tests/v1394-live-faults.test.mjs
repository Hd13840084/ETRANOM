// v1394: live v1393 faults at root — detached bright ring (map-root
// front-piece redraw repainted ring full-bright above faded roof/arch,
// final ring reset globalAlpha=1, live nearRing still drew NPC ring),
// double hero label (label queue returned undefined so index also
// direct-painted), green/red panels + fragmented body (35% low-res
// front piece over static layer), FPS worst included warmup, minimap
// tofu (bg cache baked before font ready), stacked NPC foot shadows.
// Executes real module/helper paths with a recording ctx.
import {readFileSync} from 'node:fs';
import assert from 'node:assert';
const idx=readFileSync('index.html','utf8');
const mapRoot=readFileSync('assets/map-root-v820.js','utf8');
const fin=readFileSync('assets/final-draw-v1375.js','utf8');
const world=readFileSync('assets/world-ash-v1392.js','utf8');
const v229=readFileSync('assets/fullframe-animation-v229.js','utf8');
assert.ok(idx.includes("BUILD='2026-12-26-etranom-v1394'"));
for(const m of ['map-root-v820','final-draw-v1375','world-ash-v1392',
  'fullframe-animation-v229','fps-ground-monster-v236'])
  assert.ok(idx.includes(m+'.js?v=1394'),m+' cache-busted');
// ring audit: no bright repaint after front piece, no NPC near ring,
// settlement nearRing once, world-ash alpha wrapper gone
assert.ok(!mapRoot.includes('if(front1245)drawHeroRing()'),
  'no ring repaint above front piece');
assert.ok(mapRoot.includes("else if(near.type==='npc')return; /* v1394"),
  'live nearRing NPC ring removed');
assert.equal((mapRoot.match(/nearRing\(\);/g)||[]).length,2,
  'nearRing once city + once settlement');
assert.ok(!world.includes('prevRing'),'world-ash ring wrapper removed');
assert.ok(mapRoot.includes('frontExact1394=true')&&
  mapRoot.includes('x.rect(hx1251-76,hy1251-142,152,160);x.clip()'),
  'front piece exact + clipped to hero bounds');
assert.equal((idx.match(/f:\(\)=>\{drawHeroRing\(\);drawHero\(heroAlpha\)\}/g)||[]).length,3,
  'ring+body same depth pass city/settlement/region');
// inline + changed modules parse
let inline=0;
for(const m of idx.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*text\/plain)[^>]*>([\s\S]*?)<\/script>/g)){
  new Function(m[1]);inline++}
assert.ok(inline>=8,'inline scripts '+inline);
for(const src of [mapRoot,fin,world,v229,
  readFileSync('assets/fps-ground-monster-v236.js','utf8')])
  new Function(src);

// --- recording ctx + final-draw module execution ---
function recCtx(log){const c={globalAlpha:1,canvas:{width:300,height:232},
  save(){log.push(['save',c.globalAlpha])},restore(){log.push(['restore'])},
  beginPath(){},ellipse(...a){log.push(['ellipse',c.globalAlpha,...a])},
  stroke(){log.push(['stroke',c.globalAlpha,c.strokeStyle])},
  fill(){log.push(['fill',c.globalAlpha])},fillRect(){log.push(['fillRect',c.fillStyle])},
  strokeRect(){},arc(){},moveTo(){},lineTo(){},closePath(){},clip(){},
  rect(){},setLineDash(){},translate(){},scale(){},rotate(){},
  setTransform(){},drawImage(...a){log.push(['drawImage',c.globalAlpha])},
  fillText(t){log.push(['fillText',t,c.font])},strokeText(){},
  measureText:t=>({width:t.length*8}),createLinearGradient:()=>({addColorStop(){}}),
  createRadialGradient:()=>({addColorStop(){}})};
  return c}
const log=[];const ctx=recCtx(log);
globalThis.window=globalThis;globalThis.x=ctx;
globalThis.hero={x:500,y:600,dir:1,moving:false,running:false,phase:0};
globalThis.scene='city';globalThis.S={cls:'gunner',lv:3,heroName:'Eron'};
globalThis.profileName='Eron';globalThis.T=1;
globalThis.drawHero=()=>true;globalThis.drawNpc=()=>true;
globalThis.drawMini=()=>{};globalThis.label=(px,py,t)=>{log.push(['prevLabel',t]);return true};
let fontOk=false,bgBuilds=0;
globalThis.document={fonts:{check:()=>fontOk},
  getElementById:()=>({width:300,height:232,getContext:()=>ctx}),
  createElement:()=>{bgBuilds++;return{width:0,height:0,getContext:()=>ctx}}};
globalThis.curB={id:'guard',name:'نگهبانی آردن',npc:'آردن'};
eval('var drawHeroRing,drawHero=globalThis.drawHero,drawNpc=globalThis.drawNpc,'+
 'drawMini=globalThis.drawMini,label=globalThis.label,x=globalThis.x,'+
 'hero=globalThis.hero,scene=globalThis.scene,S=globalThis.S,T=globalThis.T,'+
 'profileName=globalThis.profileName,curB=globalThis.curB;'+fin+
 ';globalThis.drawHeroRing=drawHeroRing;globalThis.drawMini=drawMini;'+
 'globalThis.label=label;globalThis.__setScene1394=v=>{scene=v}');
globalThis.scene='in';
// behind-building scenario: caller alpha .38 (front fade) — ring strokes
// must carry .38, exactly one ring (2 strokes), never reset to 1
ctx.globalAlpha=.38;log.length=0;globalThis.drawHeroRing();
const strokes=log.filter(e=>e[0]==='stroke');
assert.equal(strokes.length,2,'exactly one hero ring (dark+gold)');
assert.ok(strokes.every(e=>e[1]===.38),'ring faded exactly with body: '+strokes);
ctx.globalAlpha=1;log.length=0;globalThis.drawHeroRing();
assert.ok(log.filter(e=>e[0]==='stroke').every(e=>e[1]===1),'open-ground ring bright');
// label single stamp: world swallowed, screen unqueued(false), npc passes
log.length=0;globalThis.__heroLabelScreen1332=false;
assert.equal(globalThis.label(500,480,'Eron'),true,'world hero plate swallowed');
globalThis.__heroLabelScreen1332=true;
assert.equal(globalThis.label(400,300,'Eron • سطح ۳'),false,'screen plate sole direct painter');
globalThis.__heroLabelScreen1332=false;
assert.equal(globalThis.label(600,480,'آردن'),true,'npc label passes');
assert.deepEqual(log.filter(e=>e[0]==='prevLabel').map(e=>e[1]),['آردن'],
  'only npc reached queue: no double hero label');
// minimap tofu: font not ready -> Tahoma, font ready -> bg rebuild Vazirmatn
globalThis.__setScene1394('in');log.length=0;globalThis.drawMini();
assert.ok(log.some(e=>e[0]==='fillText'&&/Tahoma/.test(e[2])&&!/Vazirmatn/.test(e[2])),
  'readable Tahoma before font ready, never tofu');
const buildsBefore=bgBuilds;fontOk=true;log.length=0;globalThis.drawMini();
assert.ok(bgBuilds>buildsBefore,'bg rebuilt when font ready');
assert.ok(log.some(e=>e[0]==='fillText'&&/Vazirmatn/.test(e[2])),
  'Vazirmatn after ready');

// --- map-root label queue extracted + executed ---
function extractFn(src,marker){
  const i=src.indexOf(marker);assert.ok(i>0,marker);
  let d=0,j=src.indexOf('{',i);
  for(let k=j;k<src.length;k++){if(src[k]==='{')d++;
    else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1)}}
  throw new Error(marker+' unbalanced')}
const queue=[];globalThis.labelQueue=queue;globalThis.labelPool1041=[];
globalThis.dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
globalThis.__heroLabelScreen1332=false;
eval('var labelQueue=globalThis.labelQueue,labelPool1041=globalThis.labelPool1041,'+
 'hero=globalThis.hero,profileName=globalThis.profileName,S=globalThis.S,'+
 'dist=globalThis.dist,window=globalThis;globalThis.__qLabel='+
 extractFn(mapRoot,'label=function(px,py,text,acc,size,noStack)').replace('label=function','function'));
assert.equal(globalThis.__qLabel(500,480,'Eron','#ffd75e',17,true),true);
assert.equal(queue.length,0,'world hero plate never queued');
globalThis.__heroLabelScreen1332=true;
assert.equal(globalThis.__qLabel(400,300,'Eron • سطح ۳','#ffd75e',16,true),false);
assert.equal(queue.length,0,'screen hero plate never queued (no double)');
globalThis.__heroLabelScreen1332=false;
globalThis.__qLabel(600,480,'آردن','#9ac9ff',19,true);
assert.equal(queue.length,1,'npc plate queued once');
// nearRing extracted: npc draws nothing, entrance draws one ring
globalThis.near={type:'npc',b:{id:'guard'}};globalThis.placeNpcs=()=>[{b:{id:'guard'},x:520,y:610}];
globalThis.entranceX=b=>b.x;globalThis.WORLD={w:2048,h:2027};
eval('var near=globalThis.near,hero=globalThis.hero,scene="city",'+
 'placeNpcs=globalThis.placeNpcs,entranceX=globalThis.entranceX,'+
 'WORLD=globalThis.WORLD,x=globalThis.x,dist=globalThis.dist,'+
 'SETTLEMENTS={},SETTLE={scenes:{}};'+
 extractFn(mapRoot,'function nearRing()')+
 ';globalThis.nearRing=nearRing;globalThis.__setNear1394=v=>{near=v}');
log.length=0;globalThis.nearRing();
assert.equal(log.filter(e=>e[0]==='stroke').length,0,'no second ring at Arden feet');
globalThis.__setNear1394({type:'gate',g:{x:520,y:560}});globalThis.hero.moving=false;
log.length=0;globalThis.nearRing();
assert.ok(log.filter(e=>e[0]==='stroke').length>=1,'gate target ring kept');

// --- fpsStats extracted: warmup excluded, real dips count ---
const fpsSrc=extractFn(v229,'function fpsStats()');
let nowMs=0;const samples=[];
globalThis.performance={now:()=>nowMs};
eval('globalThis.__fpsStats1394='+fpsSrc.replace('function fpsStats','function')
  .replace(/fpsSamples/g,'samples').replace(',scene}',",scene:'city'}"));
for(let i=0;i<29;i++)samples.push({t:i*100,dt:100,scene:'city'}); // warmup 10fps
nowMs=2800;assert.equal(globalThis.__fpsStats1394(),null,'no worst during warmup');
for(let i=0;i<240;i++)samples.push({t:6000+i*16.7,dt:i%40===0?17.5:16.7,scene:'city'});
nowMs=6000+240*16.7;
const st=globalThis.__fpsStats1394();
assert.ok(st&&st.worst>=55&&st.avg>=58,'sustained stats honest: '+JSON.stringify(st));
console.log('v1394 PASS inline',inline,'fps',JSON.stringify(st));
