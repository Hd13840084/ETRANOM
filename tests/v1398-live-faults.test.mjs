// v1398 live v1397 faults + approved settlements section.
import {readFileSync} from 'node:fs';import assert from 'node:assert';
const idx=readFileSync('index.html','utf8');
const danger=readFileSync('assets/danger-separate-v1161.js','utf8');
const interiors=readFileSync('assets/city-interiors-v848.js','utf8');
const settle=readFileSync('assets/settlement-masterpiece-v800.js','utf8');
const props=readFileSync('assets/world-settlements-v1398.js','utf8');
const sw=readFileSync('sw.js','utf8');
assert.ok(idx.includes("BUILD='2026-12-26-etranom-v1398'"));
for(const m of ['settlement-masterpiece-v800','city-interiors-v848','danger-separate-v1161','world-ash-v1392','world-settlements-v1398'])
  assert.ok(idx.includes(m+'.js?v=1398'),m+' cache-busted');
let inline=0;
for(const m of idx.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*text\/plain)[^>]*>([\s\S]*?)<\/script>/g)){new Function(m[1]);inline++}
for(const src of [danger,interiors,settle,props,sw])new Function(src);
// NPC atomic body/shadow/label
assert.ok(idx.includes('if(!plateReady(img))return false'),'no shadow without body');
assert.ok(interiors.includes('if(!body1398)continue'),'no label without body');
assert.ok(danger.includes("npc-'+_k+'-v1370.webp?v=1378'"),'shared NPC sheet URL');
// FPS loader + SW
assert.ok(idx.includes('k<4;k++)pool.push'),'fetch pool 4');
assert.ok(idx.includes("serviceWorker.register('sw.js')"),'SW registered');
assert.ok(sw.includes("u.search.includes('v=')"),'SW versioned assets only');
// cage: one upper piece
assert.ok(!idx.includes('y0,y1,off'),'torso bands deleted');
// click + collision
assert.ok(idx.includes('clickMove1231(e,src1231){window.__inputGate1393()'),'click heals gates');
assert.ok(idx.includes('__solidFoot1396(px,py))return{x:px'),'footprint click target');
assert.ok(idx.includes('px-26,py'),'wide footprint');
assert.ok(!idx.includes('_wasSolid1393&&'),'no tunnelling step');
assert.ok(idx.includes('solidFoot1396((hero.x+sx)/2'),'slide midpoint');
assert.ok(!idx.includes('else{hero.x=1024;hero.y=1270}'),'no city teleport wedge');
// brown strip mirrored
assert.ok(interiors.includes('strip1398'),'mirrored bottom strip');
// settlements approved section
assert.ok(settle.includes('__settlementProps1398'),'props in depth pass');
assert.ok(props.includes('exact ellipse = visible prop body'));
for(const s of ['grainfield','rootwood','ironhollow'])assert.ok(props.includes(s+':[['),s+' props');
console.log('v1398 PASS inline',inline);
