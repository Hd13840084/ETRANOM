// v1393: live v1392 faults at root — keyboard tap displacement
// (stale-gate heal at listener + input-aligned depenetration),
// ring depth-fade + no second NPC ring, FPS per-frame costs
// (glow sprite, minimap bg cache, plate smoothing), exact ellipse
// prop collision for all 16 props, warm full-viewBox interior
// ground, atlas fringe inset. Executes real module/helper paths.
import {readFileSync} from 'node:fs';
import assert from 'node:assert';
const idx=readFileSync('index.html','utf8');
const world=readFileSync('assets/world-ash-v1392.js','utf8');
const fin=readFileSync('assets/final-draw-v1375.js','utf8');
const city=readFileSync('assets/city-interiors-v848.js','utf8');
assert.ok(idx.includes("BUILD='2026-12-26-etranom-v1393'"));
assert.ok(idx.includes('world-ash-v1392.js?v=1393'));
assert.ok(!idx.includes("fillStyle='#1b122b'"),'navy interior fill gone');
assert.ok(city.includes("x.fillRect(vb.x0-2,vb.y0-2"),'warm full viewBox');
assert.ok(idx.includes('p=null} /* v1393 ring1393'),'no NPC second ring');
assert.ok(idx.includes('__worldProps1393'),'props depth-sorted in city pass');
// inline scripts parse
let inline=0;
for(const m of idx.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*text\/plain)[^>]*>([\s\S]*?)<\/script>/g)){
 new Function(m[1]);inline++}
assert.ok(inline>=8,'inline scripts '+inline);

// --- extract real helpers from index and execute them ---
function extract(name){
 const i=idx.indexOf('window.'+name+'=function');
 assert.ok(i>0,name+' present');
 let d=0,j=idx.indexOf('{',i);
 for(let k=j;k<idx.length;k++){if(idx[k]==='{')d++;else if(idx[k]==='}'){d--;if(!d)return idx.slice(i,k+1)}}
 throw new Error(name+' unbalanced')}
globalThis.window=globalThis;
// input gate: stale panelOpen (display '') + stale authOpen heal
globalThis.panelOpen=true;globalThis.authOpen=true;globalThis.heroExists=true;
globalThis.document={body:{classList:{remove(){}}},
 getElementById:()=>null,createElement:()=>({getContext:()=>ctxStub})};
globalThis.$=id=>id==='panelWrap'?{style:{display:''}}
 :id==='authGate'?{classList:{contains:c=>c==='hidden'}}:null;
eval(extract('__inputGate1393'));
assert.equal(globalThis.__inputGate1393(),false,'stale gates heal');
assert.equal(globalThis.panelOpen,false);assert.equal(globalThis.authOpen,false);
// real open panel still gates
globalThis.panelOpen=true;
globalThis.$=id=>id==='panelWrap'?{style:{display:'flex'}}:null;
assert.equal(globalThis.__inputGate1393(),true,'open panel gates');
// depenetration: hero wedged inside fence ellipse, ArrowLeft input
eval(extract('__depen1393'));
const fenceSolid=(px,py)=>{const ex=(px-640)/57,ey=(py-1180)/24;
 return ex*ex+ey*ey<1};
assert.ok(fenceSolid(640,1180));
const west=globalThis.__depen1393(640,1180,-1,0,fenceSolid);
assert.ok(west&&west[0]<640-18&&Math.abs(west[1]-1180)<=32,'west tap exits westward (diagonal slide around prop ok), displacement '+(west&&west[0]-640));
assert.ok(!fenceSolid(west[0],west[1]),'exit is open ground');
const south=globalThis.__depen1393(640,1180,0,1,fenceSolid);
assert.ok(south&&south[1]>1180,'south input exits south');
// tap simulation: 22 pulse steps west from wedged start displaces
let hx=west[0],hy=west[1];
for(let st=0;st<22;st++){const nx=hx-292/60;if(!fenceSolid(nx,hy))hx=nx}
assert.ok(hx<west[0]-80,'held/tap west keeps displacing: '+hx);

// --- execute world module with recording ctx ---
let grads=0,draws=[],alphas=[];
const ctxStub={save(){},restore(){},beginPath(){},ellipse(){},fill(){},
 arc(){},fillRect(){},stroke(){},fillText(){},strokeText(){},moveTo(){},lineTo(){},strokeRect(){},setLineDash(){},translate(){},scale(){},rotate(){},clip(){},rect(){},closePath(){},quadraticCurveTo(){},
 createRadialGradient:()=>{grads++;return{addColorStop(){}}},
 drawImage(...a){draws.push(a)},
 set fillStyle(v){},set strokeStyle(v){},set lineWidth(v){},
 set globalCompositeOperation(v){},set imageSmoothingEnabled(v){},
 set imageSmoothingQuality(v){},set font(v){},set textAlign(v){},
 set direction(v){},set textBaseline(v){},set lineCap(v){},set lineJoin(v){},set shadowBlur(v){}};
let curAlpha=1;
Object.defineProperty(ctxStub,'globalAlpha',
 {get:()=>curAlpha,set:v=>{curAlpha=v;alphas.push(v)}});
globalThis.x=ctxStub;globalThis.T=1;globalThis.scene='city';
globalThis.hero={x:1024,y:1270};
globalThis.B=[{id:'market',x:700,y:600,fp:[550,850,400]}];
globalThis.Image=class{constructor(){this.complete=true;this.naturalWidth=2048}};
globalThis.document.createElement=()=>({width:0,height:0,
 getContext:()=>ctxStub});
let ringDrawn=0;
globalThis.drawHeroRing=()=>{ringDrawn++};
globalThis.drawBuildingFront=()=>{throw new Error('old front in city')};
globalThis.solidAt=()=>false;
eval(world);
assert.equal(globalThis.__worldAsh1393.propCollision,'ellipse');
assert.equal(globalThis.__worldProps1393.length,16,'16 props exported');
// exact ellipse collision for every prop: centre solid, beside open,
// north behind-lane open for wide props, south stop beside body
for(const p of globalThis.__worldProps1393){
 assert.equal(globalThis.solidAt(p.x,p.y),true,p.name+' centre solid');
 assert.equal(globalThis.solidAt(p.x+90,p.y),false,p.name+' east open');
 assert.equal(globalThis.solidAt(p.x,p.y+44),false,p.name+' south beside open');
 assert.equal(globalThis.solidAt(p.x,p.y-44),false,p.name+' north behind open');
}
// fence/planter: feet just south of visible base stop, never on top
assert.equal(globalThis.solidAt(640,1180+20),true,'fence base solid');
assert.equal(globalThis.solidAt(640,1180+30),false,'fence south stop open');
assert.equal(globalThis.solidAt(760,1010+22),true,'planter base solid');
// props draw: one sprite each + fringe inset source
draws=[];
for(const p of globalThis.__worldProps1393)globalThis.__drawWorldProp1393(p);
const sprites=draws.filter(a=>a.length===9);
assert.equal(sprites.length,16,'one drawImage per prop');
assert.ok(sprites.every(a=>a[1]%1===0&&a[3]>0),'inset source rects');
// building draw + glow: gradient created once ever, then sprite only
globalThis.hero={x:700,y:640};
globalThis.drawBuildingFront({id:'market',x:700,y:600,fp:[550,850,400]});
const gradsAfterWarm=grads;
globalThis.drawBuildingFront({id:'market',x:700,y:600,fp:[550,850,400]});
for(const p of globalThis.__worldProps1393)globalThis.__drawWorldProp1393(p);
assert.equal(grads,gradsAfterWarm,'no per-frame gradients');
// ring fade behind building vs full in open
alphas=[];globalThis.hero={x:700,y:600}; // behind market front
globalThis.drawHeroRing();
assert.equal(globalThis.__heroBehind1393,true);
assert.ok(alphas.includes(.30),'ring fades with hero behind building');
alphas=[];globalThis.hero={x:1024,y:1270};
globalThis.drawHeroRing();
assert.equal(globalThis.__heroBehind1393,false);
assert.ok(!alphas.includes(.30),'ring full bright in open');
assert.ok(ringDrawn>=2);

// --- final-draw interior minimap bg cache ---
let fills=0;
const miniCtx={...ctxStub,fillRect(){fills++},drawImage(){},
 measureText:()=>({width:40})};
Object.defineProperty(miniCtx,'globalAlpha',{get:()=>1,set(){}});
const miniEl={width:300,height:232,getContext:()=>miniCtx};
globalThis.document.getElementById=id=>id==='miniCv'?miniEl:null;
globalThis.document.createElement=()=>({width:0,height:0,
 getContext:()=>miniCtx});
globalThis.scene='in';globalThis.curB={id:'market',name:'بازار',npc:'رن'};
globalThis.S={miniClosed1247:false};
globalThis.hero={x:704,y:1500};
globalThis.indoorSize=()=>({w:1408,cx:704,keeper:[704,900],guest:[520,1200]});
globalThis.drawHero=()=>true;globalThis.drawNpc=()=>{};
globalThis.drawMini=()=>{};globalThis.label=()=>true;
eval(fin);
fills=0;globalThis.drawMini();const firstFills=fills;
fills=0;globalThis.drawMini();const secondFills=fills;
assert.ok(secondFills<firstFills,
 'minimap bg cached: '+firstFills+' -> '+secondFills+' fillRects');
console.log('v1393 PASS inline='+inline+' minimapFills='+firstFills+'->'+secondFills);
