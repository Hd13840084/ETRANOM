import assert from 'node:assert';import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html'),reg=read('assets/region-ground-v251.js'),
set=read('assets/settlement-ground-v250.js'),out=read('assets/outside-rich-v223.js');
assert(/2026-12-24-[a-z-]+-v\d+/.test(idx));

assert(reg.includes('v576 screenshot standard: circular feathered plaza'));
assert(!reg.includes('for(let ty=760;ty<1272'),'square region plaza remains');
assert(reg.includes('v577 boss hall floor is a soft oval arena'));
assert(!reg.includes("x.strokeRect(150,330"),'boss rectangle remains');
assert(set.includes('v577 identity field feathered oval'));
assert(!set.includes('g.roundRect(fb[0]'),'settlement field rectangle remains');
assert(out.includes('v578 district lanes feathered like screenshot paths'));
console.log('soft-plazas-lanes-v578 ok');
const liv=read('assets/living-monsters-v227.js');
assert(liv.includes('v579 integrated stone arch entrance'));
assert(!liv.includes("x.fillRect(-86,-190"),'rectangular boss door remains');
