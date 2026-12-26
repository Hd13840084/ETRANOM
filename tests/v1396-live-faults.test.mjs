// v1396 live v1395 faults: FPS avg33, giant dark Darya panel/purple
// strands, Ren missing body/separate shadow/label one letter, W no
// move, stuck gate pillar, ring on gate/crate/planter, collision.
import {readFileSync} from 'node:fs';
import assert from 'node:assert';
const idx=readFileSync('index.html','utf8');
const danger=readFileSync('assets/danger-separate-v1161.js','utf8');
const interiors=readFileSync('assets/city-interiors-v848.js','utf8');
const mapRoot=readFileSync('assets/map-root-v820.js','utf8');
const world=readFileSync('assets/world-ash-v1392.js','utf8');
assert.ok(idx.includes("BUILD='2026-12-26-etranom-v1396'"));
for(const m of ['map-root-v820','city-interiors-v848','danger-separate-v1161','world-ash-v1392'])
  assert.ok(idx.includes(m+'.js?v=1396'),m+' cache-busted');
let inline=0;
for(const m of idx.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*text\/plain)[^>]*>([\s\S]*?)<\/script>/g)){new Function(m[1]);inline++}
for(const src of [danger,interiors,mapRoot,world])new Function(src);

// footprint: centre open, foot point in crate/pillar solid
globalThis.window=globalThis;
globalThis.solidAt=(px,py)=>px>100&&px<160&&py>100&&py<160;
const helper=idx.match(/window\.__solidFoot1396=function[\s\S]*?;\n/)[0];
eval(helper);
assert.equal(window.__solidFoot1396(90,130),true,'foot enters crate');
assert.equal(window.__solidFoot1396(70,130),false,'clear beside crate');
assert.ok(idx.includes('solidFoot1396(hero.x,hero.y)'),'moveHero footprint');
assert.ok(!idx.slice(idx.indexOf('function moveHero'),idx.indexOf('function findNear')).includes('solidAt('),'no centre-only move probes');

// NPC: no cell -> false, no shadow painted; wrapper returns !!H
function extractFn(src,marker){const i=src.indexOf(marker);assert.ok(i>0,marker);
 let d=0,j=src.indexOf('{',i);for(let k=j;k<src.length;k++){if(src[k]==='{')d++;else if(src[k]==='}'){d--;if(!d)return src.slice(i,k+1)}}throw new Error(marker)}
const log=[];const ctx={globalAlpha:1,save(){},restore(){},beginPath(){},ellipse(...a){log.push(['ellipse',...a])},fill(){log.push(['fill'])},translate(){},rotate(){},scale(){},drawImage(){log.push(['drawImage'])}};
globalThis.x=ctx;globalThis.S={custom1257:{}};globalThis.T=1;
eval('var x=globalThis.x,S=globalThis.S,T=1,window=globalThis;'+
 'function npcDesign1370(){return["ash",8]}function npcCell1370(){return null}'+
 'globalThis.__drawNpc1396='+extractFn(danger,'function drawNpc1370').replace('function drawNpc1370','function'));
assert.equal(globalThis.__drawNpc1396(100,100,'market','رن',1,'interact',0,104),false);
assert.equal(log.length,0,'no separate shadow without body');
assert.ok(danger.includes('return !!H'),'interior NPC fallback on missing cell');
assert.ok(danger.includes('largest alpha component'),'detached panel/strands cleared');
assert.ok(danger.includes('__npcPoseCache1396'),'pose cache FPS');

// W is movement in safe scenes; combat keys only combat scenes
assert.ok(danger.includes("if(!(/^z/.test(scene)||scene==='bossroom'||scene==='sky'))return;"),'W safe-scene guard');

// interiors: stale ext invalidated, no radial depth piece, ghost hero, lane south
assert.ok(interiors.includes('backCanvas862.__ext1386=null'),'stale backdrop ext cleared');
assert.ok(!interiors.includes('depthPiece862(b,r)'),'no rectangular depth panel');
assert.ok(interiors.includes('x.globalAlpha=.55'),'ghost hero+ring');
assert.ok(interiors.includes('py>1510'),'exit lane south of furniture');
assert.ok(interiors.includes('Math.max(34,x.measureText(nt).width+16)'),'full NPC label width');

// city props visible = collision; gate pillar footprint
assert.ok(mapRoot.includes('__worldProps1393'),'props drawn depth-sorted');
assert.ok(mapRoot.includes('dist(px,py,gx,gy)<38'),'gate pillar body');
assert.ok(world.includes('(p[4]+16)'),'prop footprint margin');
console.log('v1396 PASS inline',inline);
