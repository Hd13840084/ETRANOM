import assert from 'node:assert';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const idx=read('index.html');
assert(idx.includes('2026-12-24-live-faults-v557'));
assert(idx.includes('assets/live-faults-v557.js?v=557'));
assert(!idx.includes('?v='+'549'),'stale script cache');
assert(!idx.includes('returnIT'),'chat returnIT crash');
assert(idx.includes('return IT+'),'chat rows render');
assert(!idx.includes('body.auth-pending #fps'),'badge hidden on auth');
assert(idx.includes('v550 badge visible on auth-checking screen'));
assert(idx.includes('v551 close always visible'));
assert(idx.includes('v551 no interact peeking behind panel'));
assert(idx.includes('v552 click into fountain/wall retargets nearest free ground'));
assert(idx.includes('v553 hero name plate'));
assert(idx.includes('v554 exit wins near door'));
assert(idx.includes('v555 adapt with cooldown'));
for(const f of ['assets/mail-mount-story-v222.js','assets/admin-v224.js',
 'assets/ach-prof-v221.js','assets/deep-content-v220.js'])
  assert(!read(f).includes('window.currentUser'),f+' window.currentUser');
const mini=read('assets/live-faults-v309.js');
assert(mini.includes('v554 interior schematic'));
assert(mini.includes('v554 duplicate Varo disambiguated'));
assert(mini.includes('v554 well tag below centre'));
assert(read('assets/night-overlay-v323.js').includes('v556 interior warm night wash'));
assert(read('assets/audio-v225.js').includes('v557 resume first'));
assert(read('assets/live-faults-v557.js').includes('richCityDesignApplied:false'));
console.log('live-faults-v557 ok');
