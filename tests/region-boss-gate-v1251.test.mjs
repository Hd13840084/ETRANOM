import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const idx=readFileSync('index.html','utf8');
const danger=readFileSync('assets/danger-separate-v1161.js','utf8');
const living=readFileSync('assets/living-monsters-v227.js','utf8');
const map309=readFileSync('assets/live-faults-v309.js','utf8');
const root=readFileSync('assets/map-root-v820.js','utf8');
// version sync
assert.match(idx,/etranom-build" content="2026-12-25-etranom-v1251"/);
assert.match(idx,/const BUILD='2026-12-25-etranom-v1251'/);
assert.equal((idx.match(/\?v=1251/g)||[]).length,142);
// permanent per-player state + sanitized restore + grandfather
assert.match(idx,/regionGate1251:\{unlocked:\[\],defeatedAt:\{\}\}/);
assert.match(idx,/function regionGateDefeat1251\(r\)/);
assert.match(idx,/grandfather: a hero saved inside a later region/);
assert.match(idx,/live final-boss cooldown proves a recent defeat/);
// central no-bypass guard
assert.match(idx,/_destRegion1251>1&&!regionGateCanEnter1251/);
assert.match(idx,/no menu\/map\/atlas\/direct-call bypass/);
assert.doesNotMatch(idx,/travelTo\('r'\+ \(near\.r\+1\)|travelTo\('r'\+near/);
assert.doesNotMatch(idx,/else if\(near\.r<10\)\{travelTo/);
// area5 north is guidance, not entrance
assert.match(idx,/دروازه داخل تالار باس نهایی شمال‌غرب است/);
// boss room gate physical, locked/open, to next area 1
assert.match(living,/type:'regionBossGate1251'/);
assert.match(living,/travelTo\('z'\+\(near\.r\+1\)\+'_1'/);
assert.match(living,/regionGateDefeat1251\(mob\.bossRoom\.r\)/);
assert.match(living,/stay in the final-boss room beside the now-open gate/);
assert.match(living,/open gate stays reachable during boss respawn/);
assert.match(danger,/drawArch1251\(1024,470,open/);
assert.match(danger,/پس از شکست '\+b\.def\.name\+' برای همیشه باز می‌شود/);
// return route area1 -> boss room
assert.match(danger,/regionReturnGate1251/);
assert.match(danger,/drawArch1251\(360,1520,true/);
// minimap + map guidance clean
assert.match(danger,/minimapGuidance:true/);
assert.match(map309,/locked1251/);
assert.match(map309,/ورودی: دروازه داخل تالار باس نهایی/);
// live faults chain
assert.match(root,/clipped alpha redraw painted a rectangle/);
assert.doesNotMatch(root,/x\.rect\(hero\.x-78,hero\.y-150,156,168\);x\.clip\(\)/);
assert.match(idx,/depenetration exits south\/front first, never teleports north onto a shrine dome/);
assert.match(idx,/wedged at a stall corner/);
assert.match(idx,/scene change redraws minimap same frame/);
assert.match(idx,/severe FPS adapts in ~1s windows/);
console.log('region-boss-gate-v1251 ok');
