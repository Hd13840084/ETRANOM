import fs from 'node:fs';
import assert from 'node:assert';
const idx=fs.readFileSync('index.html','utf8');
assert.match(idx,/live-faults-v3\d\d/);
assert.ok(!idx.includes('?v=317'),'stale v317 cache query');
assert.ok(/assets\/live-faults-v318\.js\?v=3\d\d/.test(idx));
// no login-form flash while auto-login is checked
assert.match(idx,/body\.auth-checking #authCard label[^{]*\{visibility:hidden!important\}/); /* v389 */
// FPS pill shows average + worst, status box opens hero sheet
assert.ok(idx.includes("~'+_fs.avg+' ↓'+_fs.worst"));
assert.ok(idx.includes("data-p=menu"));
// appearance label must not contradict class
assert.ok(!idx.includes('کماندار زن'),'class-contradicting appearance label');
assert.ok(idx.includes('ظاهر قهرمان'));
// panel paging + bigger key tap + stronger joystick snap + slide
assert.ok(idx.includes('PageDown'));
assert.ok(idx.includes('keyPulseSteps[e.code]=26'));
assert.ok(idx.includes('Math.abs(dy)*.62'));
assert.ok(idx.includes('v318 tangential slide'));
const v309=fs.readFileSync('assets/live-faults-v309.js','utf8');
assert.ok(v309.includes('node(380,628'),'map bottom note clear');
assert.ok(v309.includes('minimap frame'),'red dot clamped');
assert.ok(v309.includes('every minimap square named'));
assert.ok(v309.includes('stone rim'),'well rim');
assert.ok(v309.includes("st.center[1]+30"),'well basin aligned');
const col=fs.readFileSync('assets/collision-precise-v274.js','utf8');
assert.ok(col.includes('colEllipse(px,py,st.center[0],st.center[1]+30,134,60)')); /* v389 footprint */
const npc=fs.readFileSync('assets/npc-painted-unified-v312.js','utf8');
assert.ok(npc.includes('every NPC named'));
assert.ok(npc.includes('quest marker on the same')); /* v389 attached marker */
const v318=fs.readFileSync('assets/live-faults-v318.js','utf8');
assert.ok(v318.includes('st.y=n.b.y+86'),'NPC in front of building');
assert.ok(v318.includes('no-store'),'stale badge server check');
assert.ok(v318.includes('richCityDesignApplied:false'));
console.log('live-faults-v318 ok');
