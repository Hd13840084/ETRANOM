import assert from 'node:assert';
import fs from 'node:fs';
const idx=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
// v478 typing never drives the hero
assert(idx.includes('v478 typing in chat/mail/market/auth/hero-name never moves the hero'));
assert(idx.includes("tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'"));
assert(idx.includes('t.isContentEditable'));
// v479 no stale movement queue behind panel/auth/battle + frame drain
assert(idx.includes('v479 no movement queue behind panel/auth/battle'));
assert(idx.includes('v479 drain stale input while a panel/auth gate is up'));
assert(idx.includes('if(panelOpen||authOpen){for(const k in keys)keys[k]=false'));
// v480 focused button native Enter/Space, no double interact
assert(idx.includes('v480 focused button keeps native Enter/Space'));
assert(idx.includes("(tag==='BUTTON'||tag==='A')&&(e.code==='Enter'||e.code==='Space')"));
// v481 held E/Enter interacts once; Escape not repeated
assert(idx.includes('v481 held E/Enter interacts once'));
assert(idx.includes("if((e.code==='KeyE'||e.code==='Enter')&&!e.repeat)interact()"));
// panel paging + escape still reachable behind panel
assert(idx.includes("e.code==='PageDown'||e.code==='PageUp'"));
assert(/v4\d\d/.test(idx));
assert(!idx.includes('?v=477')&&!idx.includes('?v=481'),'stale script cache');
console.log('input-focus-v481 ok');
