// v1395: live v1394 faults at root in the LIVE painters (traced load
// order: index -> v309 minimap / v744+v792 label painters -> map-root
// city/label queue -> danger NPC -> final hero/ring/minimap).
// (1) double hero label first frame: pre-map-root label painters
// v744/v792 painted world plate + index final screen plate.
// (2) minimap unreadable first frame: live city minimap is v309, its
// static cache baked tags pre-font, key never invalidated; font check
// used a latin sample. (3) behind gate: front-piece clip-rect redraw
// = green strands + grid panels + covered label + bright near ring.
// (4) FPS dips: piece raster, walk-frame LRU churn, label alloc.
// Executes real extracted/module paths with a recording ctx.
import {readFileSync} from 'node:fs';
import assert from 'node:assert';
const idx=readFileSync('index.html','utf8');
const mapRoot=readFileSync('assets/map-root-v820.js','utf8');
const fin=readFileSync('assets/final-draw-v1375.js','utf8');
const v309=readFileSync('assets/live-faults-v309.js','utf8');
const v744=readFileSync('assets/live-faults-v744.js','utf8');
const v792=readFileSync('assets/city-masterpiece-v792.js','utf8');
const danger=readFileSync('assets/danger-separate-v1161.js','utf8');
assert.ok(idx.includes("BUILD='2026-12-26-etranom-v1395'"));
assert.ok(idx.includes('content="2026-12-26-etranom-v1395"'));
for(const m of ['live-faults-v309','live-faults-v744',
  'city-masterpiece-v792','map-root-v820','danger-separate-v1161',
  'final-draw-v1375'])
  assert.ok(idx.includes(m+'.js?v=1395'),m+' cache-busted');
assert.ok(!mapRoot.includes('x.rect(hx1251-76'),
  'no clip-rect front piece redraw (panels/strands)');
assert.ok(!mapRoot.includes('front1245++'),'no front piece repaint');
assert.ok(idx.includes('window.__heroLabelFrame1350!==_frame919'),
  'direct plate stamp-guarded');
let inline=0;
for(const m of idx.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*text\/plain)[^>]*>([\s\S]*?)<\/script>/g)){
  new Function(m[1]);inline++}
assert.ok(inline>=8,'inline scripts '+inline);
for(const src of [mapRoot,fin,v309,v744,v792])new Function(src);

function extractFn(src,marker){
  const i=src.indexOf(marker);assert.ok(i>0,marker);
  let d=0,j=src.indexOf('{',i);
  for(let k=j;k<src.length;k++){if(src[k]==='{')d++;
    else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1)}}
  throw new Error(marker+' unbalanced')}
function recCtx(log){const c={globalAlpha:1,canvas:{width:300,height:232},
  save(){log.push(['save',c.globalAlpha])},restore(){log.push(['restore'])},
  beginPath(){},ellipse(...a){log.push(['ellipse',c.globalAlpha,...a])},
  stroke(){log.push(['stroke',c.globalAlpha,c.strokeStyle])},
  fill(){log.push(['fill',c.globalAlpha])},
  fillRect(){log.push(['fillRect',c.fillStyle])},strokeRect(){},
  arc(){},moveTo(){},lineTo(){},closePath(){},clip(){},rect(){},
  quadraticCurveTo(){},roundRect(){},setLineDash(){},translate(){},
  scale(){},rotate(){},setTransform(){},
  drawImage(...a){log.push(['drawImage',c.globalAlpha])},
  fillText(t){log.push(['fillText',t,c.font])},
  strokeText(t){log.push(['strokeText',t,c.font])},
  measureText:t=>({width:t.length*8}),
  createLinearGradient:()=>({addColorStop(){}}),
  createRadialGradient:()=>({addColorStop(){}})};
  return c}
const log=[];const ctx=recCtx(log);
globalThis.window=globalThis;globalThis.x=ctx;
globalThis.hero={x:1024,y:300,dir:1,moving:false,running:false,phase:0};
globalThis.scene='city';globalThis.S={cls:'gunner',lv:3,heroName:'Eron'};
globalThis.profileName='Eron';globalThis.T=1;globalThis.DPR=1;
globalThis.W=800;globalThis.H=600;
globalThis.camera=()=>({x:1024,y:300,z:1,viewW:800,viewH:600});

// --- v744 + v792 label painters extracted: single stamp frame one ---
for(const [name,src] of [['v744',v744],['v792',v792]]){
  eval('var x=globalThis.x,hero=globalThis.hero,profileName=globalThis.profileName,'+
   'S=globalThis.S,DPR=1,W=800,H=600,camera=globalThis.camera,window=globalThis;'+
   'globalThis.__lab1395='+extractFn(src,'label=function(px,py,text,acc,size,noStack)')
     .replace('label=function','function'));
  log.length=0;globalThis.__heroLabelScreen1332=false;
  assert.equal(globalThis.__lab1395(1024,180,'Eron','#ffd75e',17,true),true,
    name+' world hero plate swallowed');
  assert.equal(log.filter(e=>e[0]==='fillText').length,0,
    name+' world plate never painted (no double)');
  globalThis.__heroLabelScreen1332=true;
  assert.equal(globalThis.__lab1395(400,180,'Eron • سطح ۳','#ffd75e',16,true),false,
    name+' screen plate unqueued, index direct sole painter');
  assert.equal(log.filter(e=>e[0]==='fillText').length,0,
    name+' screen plate not painted here');
  globalThis.__heroLabelScreen1332=false;log.length=0;
  globalThis.__lab1395(1100,180,'آردن','#9ac9ff',19,true);
  assert.ok(log.some(e=>e[0]==='fillText'&&e[1]==='آردن'),
    name+' npc plate still paints');
}

// --- v309 live city minimap extracted: font gate + rebuild ---
let fontOk=false;const fontChecks=[];
globalThis.document={fonts:{check:(f,t)=>{fontChecks.push([f,t]);return fontOk}},
  getElementById:id=>id==='miniCv'?{width:300,height:232,getContext:()=>ctx}
    :{classList:{add(){}},style:{}},
  createElement:()=>({width:0,height:0,getContext:()=>ctx})};
globalThis.sceneSize=()=>({w:2048,h:2027});
globalThis.sceneInfo=()=>null;globalThis.SETTLEMENTS={};
globalThis.WALL_POLY=[[100,100],[1900,100],[1900,1900],[100,1900]];
globalThis.FOUNTAIN={x:1024,y:988};
globalThis.GATES=[{x:1024,y:340},{x:1024,y:1680}];
globalThis.placeBuildings=()=>[{id:'guard',npc:'آردن',x:1214,y:1500,roof:'#c9a86a'}];
globalThis.fa=n=>String(n);globalThis.innerHeight=800;globalThis.curB=null;
eval('var document=globalThis.document,scene="city",hero=globalThis.hero,'+
 'sceneSize=globalThis.sceneSize,sceneInfo=globalThis.sceneInfo,'+
 'SETTLEMENTS=globalThis.SETTLEMENTS,WALL_POLY=globalThis.WALL_POLY,'+
 'FOUNTAIN=globalThis.FOUNTAIN,GATES=globalThis.GATES,'+
 'placeBuildings=globalThis.placeBuildings,fa=globalThis.fa,curB=null,S=globalThis.S;'+
 'let _miniStatic389=null,_miniStaticKey389="";'+
 'globalThis.__mini1395='+extractFn(v309,'drawMini=function()')
   .replace('drawMini=function','function'));
log.length=0;globalThis.__mini1395();
assert.ok(fontChecks.some(c=>/[\u0600-\u06FF]/.test(c[1]||'')),
  'font check uses Persian sample: '+JSON.stringify(fontChecks));
const tags1=log.filter(e=>e[0]==='fillText');
assert.ok(tags1.length>=4,'minimap place labels painted frame one: '+tags1.length);
assert.ok(tags1.every(e=>!/Vazirmatn/.test(e[2])),
  'readable Tahoma before Persian subset ready: '+JSON.stringify(tags1));
fontOk=true;log.length=0;globalThis.__mini1395();
const tags2=log.filter(e=>e[0]==='fillText');
assert.ok(tags2.some(e=>/Vazirmatn/.test(e[2])),
  'static cache rebuilt with Vazirmatn when ready: '+JSON.stringify(tags2));

// --- final hero/ring ghost alpha + label stamp ---
globalThis.drawHero=()=>true;globalThis.drawNpc=()=>true;
globalThis.drawMini=()=>{};globalThis.label=(px,py,t)=>true;
globalThis.__drawDetailedHero1372=()=>true;
eval('var drawHeroRing,drawHero=globalThis.drawHero,drawNpc=globalThis.drawNpc,'+
 'drawMini=globalThis.drawMini,label=globalThis.label,x=globalThis.x,'+
 'hero=globalThis.hero,scene=globalThis.scene,S=globalThis.S,T=globalThis.T,'+
 'profileName=globalThis.profileName,curB=null,document=globalThis.document;'+fin+
 ';globalThis.drawHeroRing=drawHeroRing;globalThis.drawHeroFinal=drawHero');
ctx.globalAlpha=.55;log.length=0;
globalThis.drawHeroRing();globalThis.drawHeroFinal(1);
assert.ok(log.filter(e=>e[0]==='stroke').every(e=>e[1]===.55),
  'ring ghosts with body behind gate, never bright detached');
assert.equal(ctx.globalAlpha,.55,'final drawHero respects caller ghost alpha');
ctx.globalAlpha=1;

// --- map-root heroEnt ghost + nearRing suppression extracted ---
assert.ok(mapRoot.includes('heroBehind1395=true;break'),
  'behind computed before living pass');
assert.ok(mapRoot.includes('x.globalAlpha=.55'),'hero ghost alpha');
assert.ok(danger.includes('x.ellipse(nx,ny-1.5,19,4'),
  'npc code shadow narrowed to feet (Mira blob stack)');
console.log('v1395 PASS inline',inline,'minimap tags',tags1.length);
