import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),v309=read('assets/live-faults-v309.js'),
v318=read('assets/live-faults-v318.js'),night=read('assets/night-overlay-v323.js'),
deep=read('assets/deep-content-v220.js'),living=read('assets/living-monsters-v227.js'),
npc=read('assets/npc-painted-unified-v312.js'),env=read('assets/env-props-v235.js');
// v462 real-time movement at low FPS
for(const x of ['v462 simulate real elapsed time','if(dt>.5)dt=.5','acc=Math.min(acc+dt,.5)',
'const simStep=acc>.18?1/30:1/60','steps<16','v462 camera follows in real time',
'v462 companion keeps up at low FPS'])assert(idx.includes(x),x);
assert(!idx.includes('if(dt>.12)dt=.12'),'old slow-motion cap gone');
// v463 FPS budget/adaptation
for(const x of ['v463 large/cloud starts lighter','budget=W*H>1200000?180000:320000',
'perfScale>.14'])assert(idx.includes(x),x);
assert(env.includes('perfScale<.45'),'props thin sooner');
// v464 real night
assert(night.includes("rgba(10,14,54,.46)"),'deep Tehran night');
// v465 anchored near labels
for(const x of ['v465 label stays anchored','Math.abs(_px-px)>72',
'v465 near NPC plate only','v465 cat named when near'])assert(idx.includes(x),x);
assert(npc.includes('v465 near NPC plate only'));
// v466 minimap/world map readable
for(const x of ['v466 minimap uses full frame',"900 14px Vazirmatn",
'v466 tags reserve space','v466 least-overlap fallback','SAFE_ICON',
'max-height:62dvh','v466 zone cards grid'])assert(v309.includes(x),x);
// v467 badge reload auth-safe
for(const x of ['v467 never reload during auto-login','auth-checking',
'etranom-reload-v','checks<36'])assert(v318.includes(x),x);
// v468 battle cannot be closed/teleported away
for(const x of ['v468 battle panel cannot be closed away','v468 no travel out of battle',
'v468 no free potion turn','v468 no fountain bypass'])assert(idx.includes(x),x);
assert(!idx.includes('panelOpen=false;battle=null'),'closePanel no longer cancels battle');
// v469 honest capped amounts
for(const x of ['function coinGot','v469 honest daily reward','v469 honest quest reward',
'v469 honest loot cap','v469 honest battle reward','rewardGot','xpGot'])assert(idx.includes(x),x);
assert(deep.includes('v469 honest hidden reward')&&deep.includes('depthGot'));
assert(living.includes('v469 honest chest')&&living.includes('shardGot'));
assert(/live-faults-honest-v469|battle-panel-trap-v477/.test(idx));
assert(!idx.includes('?v=461')&&!idx.includes('?v=469'),'stale script cache');
assert((idx.match(/\?v=477/g)||[]).length>=60,'script cache current');
console.log('live-faults-honest-v469 ok');
