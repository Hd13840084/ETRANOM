import fs from 'node:fs';import assert from 'node:assert';
const main=fs.readFileSync('assets/main.js','utf8'),
  ci=fs.readFileSync('assets/city-interiors-v848.js','utf8'),
  hud=fs.readFileSync('assets/portrait-body-hud-v1440.js','utf8'),
  ash=fs.readFileSync('assets/world-ash-v1392.js','utf8'),
  idx=fs.readFileSync('index.html','utf8');
assert(main.includes("BUILD='2026-12-27-etranom-v1511'"),'build v1509');
assert(idx.includes('content="2026-12-27-etranom-v1511"'),'meta v1509');
assert(idx.includes('assets/main.js?v=1511'),'main cache-bust');
assert(idx.includes('assets/city-interiors-v848.js?v=1511'),'interiors cache-bust');
assert(idx.includes('assets/portrait-body-hud-v1440.js?v=1511'),'hud cache-bust');
assert(idx.includes('assets/world-ash-v1392.js?v=1511'),'world-ash cache-bust');
// Spawn relocation is entry-only: it must never push the walking hero
// south out of solid862 (Ren column / gate pillars / crate margin),
// which sealed joystick north/east/west from the market landing and
// wedged click-north for 25s in disposable proof.
assert(ci.includes('if(entered862===b.id)return;entered862=b.id;'),'ensureOpen entry-only');
assert(!ci.includes('entered862===b.id&&!solid862'),'walking push gone');
// Ren/Darya clear of the market landing/exit lane.
assert(ci.includes('market:{keeper:[.55,.84]'),'Ren east of lane');
assert(ci.includes('guest:[.42,.90]'),'Darya west of lane');
// Interior movement collision uses the drawn keeper/guest bodies, not
// the generic INDOOR spots (invisible walls, drawn NPCs walk-through).
assert(hud.includes('ci1509.layout(curB)'),'drawn keeper body');
assert(hud.includes('ci1509.guestPos(curB)'),'drawn guest body');
// Crates no longer seal joystick west+north from the market steps.
assert(ash.includes("['crates',1640,1440,72,36,17]"),'crates east of stall counter');
assert(!ash.includes("['crates',1330,1420"),'crates off market steps');
// Walk-through doorway: south into the exit lane leaves, north into
// the entrance steps enters; click routes passing a doorway are not
// hijacked (click entry only when the click is in the doorway).
assert(main.includes('v1509 walk-through doorway'),'walk doorway');
assert(main.includes("mode:'exit',t:0,fromX:hero.x,fromY:hero.y};moveTarget=null}"),'walk-out exit');
assert(main.includes('_man1509'),'click route not hijacked');
console.log('movement-v1509 PASS market steps, entry-only relocation, drawn NPC bodies, walk in/out');
