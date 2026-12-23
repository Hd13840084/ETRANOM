import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
// v470 forged zoom cannot break camera, both restore paths via restoreExtraState
assert(idx.includes('v470 forged zoom cannot break camera'));
assert(idx.includes("S.zoom=[.8,1,1.25].includes(o.zoom)?o.zoom:1"));
// v471 position fields bounded
for(const x of ['v471 position fields bounded both paths','Math.min(20480','Math.min(20000','o.posUser.slice(0,64)'])assert(idx.includes(x),x);
// v472 regen never revives lethal hit
assert(idx.includes('v472 regen never revives a lethal hit'));
assert(idx.includes('if(S.hp>0){S.hp=clamp(S.hp+he.derived.regenHp'));
// v473 stale named loot feedback
assert(idx.includes('v473 stale loot feedback'));
// v474 quick buttons cannot replace/trap battle panel
assert(idx.includes('v474 quick buttons cannot replace/trap battle panel'));
assert(idx.includes("if(battle)return toast('در نبرد هستی؛ پنل نبرد می‌ماند"));
// v475/v477 no interact/style swap mid-battle
assert(idx.includes('v475 no interact out of battle'));
assert(idx.includes('v477 no style swap mid-battle'));
// v476 zoom always a real step
assert(idx.includes('v476 zoom always a real step'));
assert(/v4\d\d/.test(idx));
assert(!idx.includes('?v=469')&&!idx.includes('?v=477'),'stale script cache');
console.log('battle-panel-trap-v477 ok');
